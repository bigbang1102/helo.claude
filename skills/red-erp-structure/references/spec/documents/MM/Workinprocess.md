# Workinprocess — ใบสั่งการแปรรูป (WIP) / ใบสั่งการแปรรูป (WIP)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | WorkinprocessFacade |
| โมดูล | MM |
| ตารางหลัก | `workinprocessworkinprocess` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | WIP,WIP2,Workinprocess |
| ใช้ใน BP | GEN_MM_016_Work_In_Process, GEN_MM_016_Work_In_Process_customize, GEN_MM_016_Work_In_Process_standard |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `workinprocessworkinprocess` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| plan_txdate | Date | date | YES |  |  | วันที่ยืนยันPlan / plan_txdate | labelDate |  |  |
| rm_issue_txdate | Date | date | YES |  |  | วันที่โอนR/Mออก / rm_issue_txdate | labelDate |  |  |
| fg_issue_txdate | Date | date | YES |  |  | วันที่รับF/G / fg_issue_txdate | labelDate |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| plan_issue_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ประมาณการต้นทุนวัตถุดิบ / plan_issue_cost_amount | textNumber2p |  |  |
| plan_receive_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ประมาณการต้นทุนสินค้า / plan_receive_cost_amount | textNumber2p |  |  |
| plan_expense_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ประมาณการค่าใช้จ่ายในการผลิต / plan_expense_cost_amount | textNumber2p |  |  |
| plan_outsource_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ประมาณการค่าใช้จ่าย Out Source / plan_outsource_cost_amount | textNumber2p |  |  |
| actual_issue_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบตามจริง / actual_issue_cost_amount | textNumber2p |  |  |
| actual_receive_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนสินค้าตามจริง / actual_receive_cost_amount | textNumber2p |  |  |
| actual_expense_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายในการผลิตตามจริง / actual_expense_cost_amount | textNumber2p |  |  |
| actual_outsource_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่าย Out Source ตามจริง / actual_outsource_cost_amount | textNumber2p |  |  |
| diff_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างต้นทุนสินค้า / diff_cost_amount | textNumber2p |  |  |
| actual_receive_overhead_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนค่าใช้จ่ายในการผลิตตามจริง / actual_receive_overhead_amount | textNumber2p |  |  |
| actual_receive_expense_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนค่าใช้จ่าย Out Source ตามจริง / actual_receive_expense_amount | textNumber2p |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | labelTextL |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| workinprocesslistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| workinprocesslistCode | String | varchar(64) | NO |  |  | สูตรการแปรรูป / workinprocesslist | text |  |  |
| workinprocesslistName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_fromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_fromCode | String | varchar(64) | NO |  |  | คลังสินค้าต้นทาง / storagelocation_from | text |  |  |
| storagelocation_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_toCode | String | varchar(64) | NO |  |  | คลังสินค้าปลายทาง / storagelocation_to | text |  |  |
| storagelocation_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | จุดรับ-จ่ายสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `ACTUAL_TXDATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · workinprocess_txdate_idx(TXDATE
) · UNIQUE workinprocessworkinprocess_UIL(TXNO
)

### IssueItem — `workinprocessworkinprocessissueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้ารอง / quantity2 | eba_labelNumber2pR |  |  |
| actual_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกตามจริง / actual_quantity | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกวัตถุดิบ / delivery_unit | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวัตถุดิบ / cost_amount | eba_labelNumber2pR |  |  |
| standard_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐานต่อหน่วย / standard_cost_per_unit | eba_labelNumber2pR |  |  |
| standard_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนมาตรฐาน / standard_cost_amount | eba_labelNumber2pR |  |  |
| actual_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย ตามจริง / actual_cost_per_unit | eba_labelNumber2pR |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน ตามจริง / actual_cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| waste_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสูญเสีย / waste_quantity | eba_labelNumber2pR |  |  |
| net_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสุทธิหักสูญเสีย / net_quantity | eba_labelNumber2pR |  |  |
| actual_waste_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสูญเสียตามจริง / actual_waste_quantity | eba_labelNumber2pR |  |  |
| actual_net_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสุทธิหักสูญเสียตามจริง / actual_net_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| is_outsource | String | varchar(64) | NO |  |  | เป็น Outsource/Insource / is_outsource | select |  | opt: is_outsource |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_fromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_fromCode | String | varchar(64) | NO |  |  | คลังสินค้าต้นทาง / storagelocation_from | text |  |  |
| storagelocation_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_toCode | String | varchar(64) | NO |  |  | คลังสินค้าปลายทาง / storagelocation_to | text |  |  |
| storagelocation_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### ReceiveItem — `workinprocessworkinprocessreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| actual_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกตามจริง / actual_quantity | eba_labelNumber2pR |  |  |
| output_type | String | varchar(64) | NO |  |  | ประเภทการแปรรูป / output_type | select |  | opt: output_type |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | %ต้นทุนวัตถุดิบที่คำนวณ / cost_ratio | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวัตถุดิบ / cost_amount | eba_labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าผลต่าง / diff_amount | eba_labelNumber2pR |  |  |
| overhead_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายในการผลิตต่อหน่วย / overhead_per_unit | eba_labelNumber2pR |  |  |
| overhead_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายในการผลิต / overhead_amount | eba_labelNumber2pR |  |  |
| expense_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่าย OutSourceต่อหน่วย / expense_per_unit | eba_labelNumber2pR |  |  |
| expense_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่าย OutSource / expense_amount | eba_labelNumber2pR |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน ตามจริง / actual_cost_amount | eba_labelNumber2pR |  |  |
| standard_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐานต่อหน่วย / standard_cost_per_unit | eba_labelNumber2pR |  |  |
| standard_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนมาตรฐาน / standard_cost_amount | eba_labelNumber2pR |  |  |
| labor_outsource_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Labor Outsource ต่อหน่วย / labor_outsource_per_unit | eba_labelNumber2pR |  |  |
| labor_outsource_amount | Double | decimal(21,5) | NO | 0.00000 |  | Labor Outsource / labor_outsource_amount | eba_labelNumber2pR |  |  |
| setting_outsource_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Setting Outsource ต่อหน่วย / setting_outsource_per_unit | eba_labelNumber2pR |  |  |
| setting_outsource_amount | Double | decimal(21,5) | NO | 0.00000 |  | Setting Outsource / setting_outsource_amount | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้ารอง / quantity2 | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกวัตถุดิบ / delivery_unit | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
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
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### ActualIssueItem — `workinprocessworkinprocessactualissueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| waste_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสูญเสีย / waste_quantity | eba_labelNumber2pR |  |  |
| net_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสุทธิหักสูญเสีย / net_quantity | eba_labelNumber2pR |  |  |
| actual_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกตามจริง / actual_quantity | eba_labelNumber2pR |  |  |
| actual_waste_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสูญเสียตามจริง / actual_waste_quantity | eba_labelNumber2pR |  |  |
| actual_net_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสุทธิหักสูญเสียตามจริง / actual_net_quantity | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวัตถุดิบ / cost_amount | eba_labelNumber2pR |  |  |
| standard_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐานต่อหน่วย / standard_cost_per_unit | eba_labelNumber2pR |  |  |
| standard_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนมาตรฐาน / standard_cost_amount | eba_labelNumber2pR |  |  |
| actual_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย ตามจริง / actual_cost_per_unit | eba_labelNumber2pR |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน ตามจริง / actual_cost_amount | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้ารอง / quantity2 | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกวัตถุดิบ / delivery_unit | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| is_outsource | String | varchar(64) | NO |  |  | เป็น Outsource/Insource / is_outsource | select |  | opt: is_outsource |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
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
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `STORAGELOCATION` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### ActualReceiveItem — `workinprocessworkinprocessactualreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | %ต้นทุนวัตถุดิบที่คำนวณ / cost_ratio | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวัตถุดิบ / cost_amount | eba_labelNumber2pR |  |  |
| output_type | String | varchar(64) | NO |  |  | ประเภทการแปรรูป / output_type | select |  | opt: output_type |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าผลต่าง / diff_amount | eba_labelNumber2pR |  |  |
| overhead_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายในการผลิตต่อหน่วย / overhead_per_unit | eba_labelNumber2pR |  |  |
| overhead_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายในการผลิต / overhead_amount | eba_labelNumber2pR |  |  |
| expense_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่าย OutSourceต่อหน่วย / expense_per_unit | eba_labelNumber2pR |  |  |
| expense_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่าย OutSource / expense_amount | eba_labelNumber2pR |  |  |
| standard_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐานต่อหน่วย / standard_cost_per_unit | eba_labelNumber2pR |  |  |
| standard_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนมาตรฐาน / standard_cost_amount | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้ารอง / quantity2 | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเบิกวัตถุดิบ / delivery_unit | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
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
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### InboundOutsourceItem — `workinprocessworkinprocessinboundoutsourceitem` (UAT ~13 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิรวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัตถุดิบต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวัตถุดิบ / cost_amount | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้ารอง / quantity2 | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### AP7OutsourceItem — `workinprocessworkinprocessap7outsourceitem` (UAT ~41 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิรวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### OverheadExpenseItem — `workinprocessworkinprocessoverheadexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | (ไม่มีคอลัมน์) |  |  |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิรวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| actual_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วยตามจริง / actual_price_per_unit | eba_labelNumber2pR |  |  |
| actual_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าตามจริง / actual_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| vendorID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `OUTSTANDING_EXPENSE` decimal(21,5), `ACTUAL_QUANTITY` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### OutsourceExpenseItem — `workinprocessworkinprocessoutsourceexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าหลัก / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิรวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| outstanding_expense | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดค่าใช้จ่าย / outstanding_expense | eba_labelNumber2pR |  |  |
| actual_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าตามจริง / actual_netamount_before_vat | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับหลัก / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

### AttachItem — `workinprocessworkinprocessattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WORKINPROCESSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WORKINPROCESSID
,DETAILORDERNO
) · UNIQUE WORKINPROCESS_UIL(WORKINPROCESSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Workinprocessplan_outsource_cost_amount(){_setValue_From_Field('plan_outsource_cost_amount', _get_Round_Number(_get_Summation_Field('amount_before_vat','DeleteItemFormOutsourceExpenseItem')));}

/*calculate*/function Workinprocessplan_issue_cost_amount(){_setValue_From_Field('plan_issue_cost_amount', _get_Round_Number(_get_Summation_Field('standard_cost_amount','DeleteItemFormIssueItem')));}

/*calculate*/function Workinprocessplan_receive_cost_amount(){_setValue_From_Field('plan_receive_cost_amount', _get_Round_Number(_get_Summation_Field('standard_cost_amount','DeleteItemFormReceiveItem')));}

/*calculate*/function Workinprocessactual_receive_overhead_amount(){_setValue_From_Field('actual_receive_overhead_amount', _get_Round_Number(_get_Summation_Field('overhead_amount','DeleteItemFormActualReceiveItem')));}

/*calculate*/function Workinprocessactual_receive_cost_amount(){_setValue_From_Field('actual_receive_cost_amount', _get_Round_Number(_get_Summation_Field('cost_amount','DeleteItemFormActualReceiveItem')));}

/*calculate*/function Workinprocessactual_outsource_cost_amount(){_setValue_From_Field('actual_outsource_cost_amount', _get_Round_Number(_get_Summation_Field('actual_amount_before_vat','DeleteItemFormOutsourceExpenseItem')));}

/*calculate*/function Workinprocessplan_expense_cost_amount(){_setValue_From_Field('plan_expense_cost_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormOverheadExpenseItem')));}

/*calculate*/function Workinprocessactual_expense_cost_amount(){_setValue_From_Field('actual_expense_cost_amount', _get_Round_Number(_get_Summation_Field('actual_amount','DeleteItemFormOverheadExpenseItem')));}

/*calculate*/function Workinprocessactual_receive_expense_amount(){_setValue_From_Field('actual_receive_expense_amount', _get_Round_Number(_get_Summation_Field('expense_amount','DeleteItemFormActualReceiveItem')));}

/*calculate*/function Workinprocessactual_issue_cost_amount(){_setValue_From_Field('actual_issue_cost_amount', _get_Round_Number(_get_Summation_Field('cost_amount','DeleteItemFormActualIssueItem')));}

/*calculate*/function WorkinprocessIssueItemWorkinprocessIssueItemcost_amount(){_setValue_From_Field('cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('cost_per_unit')*1.0)));}

/*calculate*/function WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity(){_setValue_From_Field('net_quantity', _get_Round_Number((_getValue_From_Field('quantity')*1.0)-(_getValue_From_Field('waste_quantity')*1.0)));}

/*calculate*/function WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount(){_setValue_From_Field('standard_cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('standard_cost_per_unit')*1.0)));}

/*constrain*/function WorkinprocessIssueItemWorkinprocessIssueItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('IssueItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('IssueItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount(){_setValue_From_Field('expense_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('expense_per_unit')*1.0)));}

/*calculate*/function WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount(){_setValue_From_Field('overhead_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('overhead_per_unit')*1.0)));}

/*calculate*/function WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount(){_setValue_From_Field('diff_amount', _get_Round_Number((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('cost_amount')*1.0)));}

/*calculate*/function WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount(){_setValue_From_Field('standard_cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('standard_cost_per_unit')*1.0)));}

/*constrain*/function WorkinprocessReceiveItemWorkinprocessReceiveItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('ReceiveItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('ReceiveItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount(){_setValue_From_Field('cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('cost_per_unit')*1.0)));}

/*calculate*/function WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount(){_setValue_From_Field('standard_cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('standard_cost_per_unit')*1.0)));}

/*calculate*/function WorkinprocessActualIssueItemWorkinprocessActualIssueItemwaste_quantity(){_setValue_From_Field('waste_quantity', _get_Round_Number((_getValue_From_Field('quantity')*1.0)-((_get_Round_Number((_getValue_From_Field('quantity')*1.0)-(_getValue_From_Field('waste_quantity')*1.0)))*1.0)));}

/*constrain*/function WorkinprocessActualIssueItemWorkinprocessActualIssueItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('ActualIssueItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('ActualIssueItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount(){_setValue_From_Field('expense_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('expense_per_unit')*1.0)));}

/*calculate*/function WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount(){_setValue_From_Field('overhead_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('overhead_per_unit')*1.0)));}

/*calculate*/function WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount(){_setValue_From_Field('diff_amount', _get_Round_Number((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('cost_amount')*1.0)));}

/*calculate*/function WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount(){_setValue_From_Field('standard_cost_amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('standard_cost_per_unit')*1.0)));}

/*constrain*/function WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('ActualReceiveItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('ActualReceiveItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('vat_type'))=="0")?0:(((_getValue_From_Field('vat_type'))=="1")?((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))):(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*(_getValue_From_Field('vat_rate')*0.01)))));}

/*calculate*/function WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((((_getValue_From_Field('vat_type'))=="0") || ((_getValue_From_Field('vat_type'))=="2"))?((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0):(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*100/(100+(_getValue_From_Field('vat_rate')*1.0)))));}

/*calculate*/function WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number((((_getValue_From_Field('vat_type'))=="0") || ((_getValue_From_Field('vat_type'))=="2"))?((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0):(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*100/(100+(_getValue_From_Field('vat_rate')*1.0)))))*1.0)+((_get_Round_Number(((_getValue_From_Field('vat_type'))=="0")?0:(((_getValue_From_Field('vat_type'))=="1")?((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))):(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)*(_getValue_From_Field('vat_rate')*0.01)))))*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Workinprocessplan_expense_cost_amount(); }catch(Exception){}try {Workinprocessactual_receive_expense_amount(); }catch(Exception){}try {Workinprocessplan_receive_cost_amount(); }catch(Exception){}try {Workinprocessactual_issue_cost_amount(); }catch(Exception){}try {Workinprocessplan_issue_cost_amount(); }catch(Exception){}try {Workinprocessactual_receive_overhead_amount(); }catch(Exception){}try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount(); }catch(Exception){}try {WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount(); }catch(Exception){}try {Workinprocessactual_expense_cost_amount(); }catch(Exception){}try {WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount(); }catch(Exception){}try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemwaste_quantity(); }catch(Exception){}try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount(); }catch(Exception){}try {Workinprocessactual_outsource_cost_amount(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount(); }catch(Exception){}try {WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount(); }catch(Exception){}try {Workinprocessplan_outsource_cost_amount(); }catch(Exception){}try {WorkinprocessIssueItemWorkinprocessIssueItemcost_amount(); }catch(Exception){}try {Workinprocessactual_receive_cost_amount(); }catch(Exception){}}if(field == 'DeleteItemFormIssueItem.standard_cost_per_unit'){WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount();Workinprocessplan_issue_cost_amount();}if(field == 'DeleteItemFormReceiveItem.expense_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount();}if(field == 'DeleteItemFormActualReceiveItem.standard_cost_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount();}if(field == 'DeleteItemFormOutsourceExpenseItem.vat_type'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'DeleteItemFormReceiveItem.cost_amount'){WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount();}if(field == 'DeleteItemFormActualReceiveItem.amount'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount();}if(field == 'DeleteItemFormActualReceiveItem.expense_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount();Workinprocessactual_receive_expense_amount();}if(field == 'DeleteItemFormOutsourceExpenseItem.vat_rate'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'DeleteItemFormOutsourceExpenseItem.quantity'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'DeleteItemFormIssueItem.waste_quantity'){WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity();}if(field == 'DeleteItemFormOutsourceExpenseItem.actual_amount_before_vat'){Workinprocessactual_outsource_cost_amount();}if(field == 'DeleteItemFormIssueItem.cost_per_unit'){WorkinprocessIssueItemWorkinprocessIssueItemcost_amount();}if(field == 'DeleteItemFormActualIssueItem.standard_cost_per_unit'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount();}if(field == 'DeleteItemFormIssueItem.quantity'){WorkinprocessIssueItemWorkinprocessIssueItemcost_amount();WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity();WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount();Workinprocessplan_issue_cost_amount();}if(field == 'DeleteItemFormActualReceiveItem.cost_amount'){Workinprocessactual_receive_cost_amount();WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount();}if(field == 'DeleteItemFormReceiveItem.quantity'){WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount();WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount();WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount();Workinprocessplan_receive_cost_amount();}if(field == 'DeleteItemFormActualIssueItem.cost_per_unit'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount();Workinprocessactual_issue_cost_amount();}if(field == 'DeleteItemFormActualReceiveItem.quantity'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount();WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount();WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount();Workinprocessactual_receive_expense_amount();Workinprocessactual_receive_overhead_amount();}if(field == 'DeleteItemFormOverheadExpenseItem.quantity'){WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount();Workinprocessplan_expense_cost_amount();}if(field == 'DeleteItemFormOverheadExpenseItem.price_per_unit'){WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount();Workinprocessplan_expense_cost_amount();}if(field == 'DeleteItemFormOutsourceExpenseItem.price_per_unit'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'DeleteItemFormActualReceiveItem.overhead_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount();Workinprocessactual_receive_overhead_amount();}if(field == 'DeleteItemFormReceiveItem.overhead_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount();}if(field == 'DeleteItemFormOverheadExpenseItem.actual_amount'){Workinprocessactual_expense_cost_amount();}if(field == 'DeleteItemFormActualIssueItem.quantity'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount();WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount();WorkinprocessActualIssueItemWorkinprocessActualIssueItemwaste_quantity();Workinprocessactual_issue_cost_amount();}if(field == 'DeleteItemFormReceiveItem.standard_cost_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount();Workinprocessplan_receive_cost_amount();}if(field == 'DeleteItemFormReceiveItem.amount'){WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount();}if(field == 'DeleteItemFormOutsourceExpenseItem.amount_before_vat'){Workinprocessplan_outsource_cost_amount();} 
 
 try { flushAllField('DeleteItemFormOverheadExpenseItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormActualIssueItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormOutsourceExpenseItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormActualReceiveItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormIssueItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOverheadExpenseItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormActualIssueItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOutsourceExpenseItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormActualReceiveItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormIssueItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormIssueItem.quantity') {
  WorkinprocessIssueItemWorkinprocessIssueItemquantityconstrain();
}if(field == 'DeleteItemFormReceiveItem.quantity') {
  WorkinprocessReceiveItemWorkinprocessReceiveItemquantityconstrain();
}if(field == 'DeleteItemFormActualIssueItem.quantity') {
  WorkinprocessActualIssueItemWorkinprocessActualIssueItemquantityconstrain();
}if(field == 'DeleteItemFormActualReceiveItem.quantity') {
  WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
WorkinprocessIssueItemWorkinprocessIssueItemquantityconstrain();/*validate*/WorkinprocessReceiveItemWorkinprocessReceiveItemquantityconstrain();/*validate*/WorkinprocessActualIssueItemWorkinprocessActualIssueItemquantityconstrain();/*validate*/WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount(); }catch(Exception){}try {WorkinprocessIssueItemWorkinprocessIssueItemcost_amount(); }catch(Exception){}try {WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity(); }catch(Exception){}}if(field == 'updateMaster.standard_cost_per_unit'){WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount();}if(field == 'updateMaster.waste_quantity'){WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity();}if(field == 'updateMaster.quantity'){WorkinprocessIssueItemWorkinprocessIssueItemcost_amount();WorkinprocessIssueItemWorkinprocessIssueItemnet_quantity();WorkinprocessIssueItemWorkinprocessIssueItemstandard_cost_amount();}if(field == 'updateMaster.cost_per_unit'){WorkinprocessIssueItemWorkinprocessIssueItemcost_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  WorkinprocessIssueItemWorkinprocessIssueItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
WorkinprocessIssueItemWorkinprocessIssueItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount(); }catch(Exception){}try {WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount(); }catch(Exception){}}if(field == 'updateMaster.standard_cost_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount();}if(field == 'updateMaster.cost_amount'){WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount();}if(field == 'updateMaster.amount'){WorkinprocessReceiveItemWorkinprocessReceiveItemdiff_amount();}if(field == 'updateMaster.overhead_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount();}if(field == 'updateMaster.expense_per_unit'){WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount();}if(field == 'updateMaster.quantity'){WorkinprocessReceiveItemWorkinprocessReceiveItemexpense_amount();WorkinprocessReceiveItemWorkinprocessReceiveItemoverhead_amount();WorkinprocessReceiveItemWorkinprocessReceiveItemstandard_cost_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  WorkinprocessReceiveItemWorkinprocessReceiveItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
WorkinprocessReceiveItemWorkinprocessReceiveItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount(); }catch(Exception){}try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemwaste_quantity(); }catch(Exception){}try {WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount(); }catch(Exception){}}if(field == 'updateMaster.standard_cost_per_unit'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount();}if(field == 'updateMaster.quantity'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount();WorkinprocessActualIssueItemWorkinprocessActualIssueItemstandard_cost_amount();WorkinprocessActualIssueItemWorkinprocessActualIssueItemwaste_quantity();}if(field == 'updateMaster.cost_per_unit'){WorkinprocessActualIssueItemWorkinprocessActualIssueItemcost_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  WorkinprocessActualIssueItemWorkinprocessActualIssueItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
WorkinprocessActualIssueItemWorkinprocessActualIssueItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount(); }catch(Exception){}try {WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount(); }catch(Exception){}}if(field == 'updateMaster.standard_cost_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount();}if(field == 'updateMaster.cost_amount'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount();}if(field == 'updateMaster.amount'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemdiff_amount();}if(field == 'updateMaster.overhead_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount();}if(field == 'updateMaster.expense_per_unit'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount();}if(field == 'updateMaster.quantity'){WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemexpense_amount();WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemoverhead_amount();WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemstandard_cost_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
WorkinprocessActualReceiveItemWorkinprocessActualReceiveItemquantityconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount(); }catch(Exception){}}if(field == 'updateMaster.quantity'){WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount();}if(field == 'updateMaster.price_per_unit'){WorkinprocessOverheadExpenseItemWorkinprocessOverheadExpenseItemamount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount(); }catch(Exception){}try {WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'updateMaster.vat_type'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemamount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemvat_amount();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_before_vat();WorkinprocessOutsourceExpenseItemWorkinprocessOutsourceExpenseItemnetamount_after_vat();} 
 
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
business-documents type=Workinprocess
  standard
    states
    task-list
  business-document name=Workinprocess type=Workinprocess version=1
    states
    validation enable=true end-date=unbound start-date=24/06/2019 suspend=false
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
  business-document name=WIP type=WIP version=1
    validation enable=true end-date=unbound start-date=24/06/2019 suspend=false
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
      init-attribute-member data-type=red.inf.workinprocess.workinprocess.WorkinprocessModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_WIP
    init-value
      init-attribute-member
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessIssueItemModel name=IssueItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessReceiveItemModel name=ReceiveItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualIssueItemModel name=ActualIssueItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualReceiveItemModel name=ActualReceiveItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOverheadExpenseItemModel name=OverheadExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOutsourceExpenseItemModel name=OutsourceExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.workinprocess.workinprocess.WorkinprocessModel
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessIssueItemModel name=IssueItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualIssueItemModel name=ActualIssueItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualReceiveItemModel name=ActualReceiveItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOverheadExpenseItemModel name=OverheadExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOutsourceExpenseItemModel name=OutsourceExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessAttachItemModel name=AttachItem
  business-document name=WIP2 type=WIP2 version=1
    validation enable=true end-date=unbound start-date=24/06/2019 suspend=false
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
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessIssueItemModel name=IssueItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessReceiveItemModel name=ReceiveItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualIssueItemModel name=ActualIssueItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualReceiveItemModel name=ActualReceiveItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOverheadExpenseItemModel name=OverheadExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOutsourceExpenseItemModel name=OutsourceExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.workinprocess.workinprocess.WorkinprocessModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_WIP
    states
    hidden
      attribute-member data-type=red.inf.workinprocess.workinprocess.WorkinprocessModel
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessIssueItemModel name=IssueItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualIssueItemModel name=ActualIssueItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessActualReceiveItemModel name=ActualReceiveItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessInboundOutsourceItemModel name=InboundOutsourceItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessAP7OutsourceItemModel name=AP7OutsourceItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOverheadExpenseItemModel name=OverheadExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessOutsourceExpenseItemModel name=OutsourceExpenseItem
        attributes class-name=red.inf.workinprocess.workinprocess.WorkinprocessAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_69_02_Update_WIP_BY_GI`, `F_69_02_Update_WIP_BY_GI2`, `F_69_02_Update_WIP_BY_GI2_undo`, `F_69_02_Update_WIP_BY_GI_standard`, `F_69_03_Update_WIP_BY_GR`, `F_69_03_Update_WIP_BY_GR_standard`, `F_69_05_Update_WIP_BY_GRReturnRM`, `GEN_MM_016_WIP_afterCreate`, `GEN_MM_016_WIP_afterEditPlan`, `GEN_MM_016_WIP_setPlanRM`, `GEN_MM_016_Work_In_Process_Sumvalue`, `GEN_MM_016_Work_In_Process_Sumvalue_standard`, `GEN_MM_016_Work_In_Process_Update_ActualReceiveItem`, `GEN_MM_016_Work_In_Process_Update_ActualReceiveItem_manualCloseWIP`, `GEN_MM_LOAD_WIP_standard`, `GEN_MM_UpdateWIP_AP7Item`, `GEN_MM_UpdateWIP_FromGR2`, `GEN_MM_UpdateWIP_FromGR35_SumFG`, `GEN_MM_UpdateWIP_IBItem`, `GEN_PC_INITIAL_WIP`, `updateWorkinprocessActualReceiveitem2`, `updateWorkinprocessActualReceiveitem2_standard`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

