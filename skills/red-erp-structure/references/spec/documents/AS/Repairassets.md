# Repairassets — as-RepairAsset / ใบซ่อมสินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | RepairassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `repairassetsrepairassets` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASW,Repairassets |
| ใช้ใน BP | AA_007_RepairOrderAssets, GEN_AS_006, GEN_AS_006_repairassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `repairassetsrepairassets` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | labelTextL |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | labelTextL |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | labelTextL |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / amount | text |  |  |
| caller | String | varchar(64) | NO |  |  | ชื่อ-นามสกุลผู้แจ้ง / caller | text |  |  |
| callback | String | varchar(64) | NO |  |  | เบอร์ติดต่อกลับ / callback | text |  |  |
| calldate | Date | date | NO |  |  | วันที่ติดต่อ / calldate | textDate |  |  |
| calltime | Time | time | NO |  |  | เวลาที่ติดต่อ / calltime | textTimeHMS |  |  |
| comment_bad | String | varchar(64) | NO |  |  | อาการเสียเบื้องต้น / comment_bad | text |  |  |
| priority_work | Integer | decimal(10,0) | NO | 0 |  | ระดับความรุนแรง / priority_work | radio |  | opt: priority_work |
| appoint_date | Date | date | NO |  |  | วันที่นัดหมาย / appoint_date | textDate |  |  |
| appoint_time | Time | time | NO |  |  | เวลานัดหมาย / appoint_time | textTimeHMS |  |  |
| employee_pattern | String | varchar(64) | NO |  |  | รูปแบบผู้รับผิดชอบ / employee_pattern | select |  | opt: employee_pattern |
| employee_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ / employee_tel | text |  |  |
| ex_employee_name | String | varchar(64) | NO |  |  | ชื่อ - นามสกุล / ex_employee_name | text |  |  |
| ex_employee_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ / ex_employee_tel | text |  |  |
| cause | String | varchar(64) | NO |  |  | สาเหตุ / cause | text |  |  |
| solution | String | varchar(64) | NO |  |  | แนวทางแก้ไขเบื้องต้น / solution | text |  |  |
| recommended | String | varchar(64) | NO |  |  | คำแนะนำเบื้องต้น / recommended | text |  |  |
| expect_time | Integer | decimal(10,0) | NO | 0 |  | เวลามาตรฐาน(นาที) / expect_time | textNumber |  |  |
| problemlist_remark | String | varchar(64) | NO |  |  | หมายเหตุอาการเสียเพิ่มเติม / problemlist_remark | text |  |  |
| status_repair | String | varchar(64) | NO |  |  | สถานะการซ่อม / status_repair | radio |  | opt: status_repair |
| repair_type | String | varchar(64) | NO |  |  | ประเภทการซ่อม / repair_type | radio |  | opt: repair_type |
| other_repair_type | String | varchar(64) | NO |  |  | ระบุ / other_repair_type | text |  |  |
| repair_pattern | String | varchar(64) | NO |  |  | ลักษณะการซ่อม / repair_pattern | radio |  | opt: repair_pattern |
| detail_process | String | varchar(64) | NO |  |  | รายละเอียดการดำเนินงาน / detail_process | text |  |  |
| work_date | Date | date | NO |  |  | วันที่เริ่มปฏิบัติ / work_date | textDate |  |  |
| work_time | Time | time | NO |  |  | เวลาเริ่มปฏิบัติ / work_time | textTimeHMS |  |  |
| finish_date | Date | date | NO |  |  | วันที่ปิดงาน / finish_date | textDate |  |  |
| finish_time | Time | time | NO |  |  | เวลาปิดงาน / finish_time | textTimeHMS |  |  |
| problem_find | String | varchar(64) | NO |  |  | ปัญหาที่พบในการดำเนินงาน / problem_find | text |  |  |
| cost_service | Boolean | char(1) | NO | N |  | ค่าบริการ / cost_service | boolean |  |  |
| cost_parts | Boolean | char(1) | NO | N |  | ค่าอะไหล่ / cost_parts | boolean |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| extra_discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| repair_result | String | varchar(64) | NO |  |  | ผลการซ่อม / repair_result | radio |  | opt: repair_result |
| repair_score | Integer | decimal(10,0) | NO | 0 |  | คะแนนความพึงพอใจ / repair_score | radio |  | opt: repair_score |
| endorsee_repair | String | varchar(64) | NO |  |  | ผู้รับรองการซ่อม / endorsee_repair | text |  |  |
| tel_endorsee_repair | String | varchar(64) | NO |  |  | หมายเลขติดต่อ / tel_endorsee_repair | text |  |  |
| problemlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| problemlistCode | String | varchar(50) | NO |  |  | อาการเบื้องต้น / problemlist | text |  |  |
| problemlistName | String | varchar(64) | NO |  |  |  |  |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขาที่ถือสินทรัพย์ / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairorderCode | String | varchar(50) | NO |  |  | ผู้รับเรื่อง / employee_repairorder | text |  |  |
| employee_repairorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairCode | String | varchar(50) | NO |  |  | ผู้รับผิดชอบ / employee_repair | text |  |  |
| employee_repairName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | ผู้ที่ติดต่อ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| ex_employee_repairID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ex_employee_repairCode | String | varchar(50) | NO |  |  | ผู้รับผิดชอบภายนอก / ex_employee_repair | text |  |  |
| ex_employee_repairName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(50) | NO |  |  | สินทรัพย์ / assets | text |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  |  | สถานที่จัดเก็บสินทรัพย์ / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · repairassets_refdocno_idx(REFDOCNO
) · repairassets_status_idx(STATUS
) · repairassets_txdate_idx(TXDATE
) · repairassets_txno_idx(TXNO
) · repairassets_txtype_idx(TXTYPE
) · UNIQUE repairassetsrepairassets_UIL(TXNO
)

### MaterialItem — `repairassetsrepairassetsmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่รับ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_rate | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REPAIRASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REPAIRASSETSID
,DETAILORDERNO
) · UNIQUE REPAIRASSETS_UIL(REPAIRASSETSID
,DETAILORDERNO
)

### AttachItem — `repairassetsrepairassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / amount | text |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REPAIRASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REPAIRASSETSID
,DETAILORDERNO
) · UNIQUE REPAIRASSETS_UIL(REPAIRASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Repairassetsextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Repairassetsamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Repairassetsvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Repairassetsnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)));}

/*calculate*/function Repairassetsnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*calculate*/function RepairassetsMaterialItemRepairassetsMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

/*calculate*/function RepairassetsMaterialItemRepairassetsMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RepairassetsMaterialItemRepairassetsMaterialItemamount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemvat_amount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat(); }catch(Exception){}try {Repairassetsamount(); }catch(Exception){}try {Repairassetsvat_amount(); }catch(Exception){}try {Repairassetsnetamount_before_vat(); }catch(Exception){}try {Repairassetsextra_discount_amount(); }catch(Exception){}try {Repairassetsnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Repairassetsnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();Repairassetsvat_amount();Repairassetsnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();Repairassetsextra_discount_amount();Repairassetsamount();Repairassetsnetamount_before_vat();Repairassetsnetamount_after_vat();Repairassetsvat_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();Repairassetsextra_discount_amount();Repairassetsamount();Repairassetsnetamount_before_vat();Repairassetsnetamount_after_vat();Repairassetsvat_amount();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();Repairassetsvat_amount();Repairassetsnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();Repairassetsextra_discount_amount();Repairassetsamount();Repairassetsnetamount_before_vat();Repairassetsnetamount_after_vat();Repairassetsvat_amount();}if(field == 'updateMaster.extra_discount_value'){Repairassetsextra_discount_amount();Repairassetsnetamount_before_vat();Repairassetsnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {RepairassetsMaterialItemRepairassetsMaterialItemamount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemvat_amount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount(); }catch(Exception){}try {RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){RepairassetsMaterialItemRepairassetsMaterialItemamount();RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemdiscount_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){RepairassetsMaterialItemRepairassetsMaterialItemvat_amount();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_before_vat();RepairassetsMaterialItemRepairassetsMaterialItemnetamount_after_vat();} 
 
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
business-documents type=Repairassets
  standard
    states
    task-list
  business-document name=Repairassets type=Repairassets version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      init-attribute-member businessdocument-from=Repairrequestassets data-type=red.inf.repairassets.repairassets.RepairassetsModel documenttype-from=Repairrequestassets item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=assetsCode data-to=assetsCode data-type=java.lang.String isGroup=false
  business-document name=ASW type=ASW version=1
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      init-attribute-member businessdocument-from=Repairrequestassets data-type=red.inf.repairassets.repairassets.RepairassetsModel documenttype-from=Repairrequestassets item-from=Master
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=problem_request data-to=description data-type=java.lang.String isGroup=false
        attribute data-from=employee_requestCode data-to=employee_requestCode data-type=java.lang.String isGroup=false
        attribute data-from=assetsCode data-to=assetsCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=ASQ data-type=red.inf.repairassets.repairassets.RepairassetsModel documenttype-from=Repairrequestassets item-from=Master
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=assetsCode data-to=assetsCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.repairassets.repairassets.RepairassetsModel
        attributes class-name=red.inf.repairassets.repairassets.RepairassetsMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.repairassets.repairassets.RepairassetsAttachItemModel name=AttachItem
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Repairassets_ProjectNo.xml

```
lookup name=Repairassets
  sent
    attribute-member data-type=red.inf.repairassets.repairassets.RepairassetsModel
      attributes class-name=red.inf.repairassets.repairassets.RepairassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.repairassets.repairassets.RepairassetsMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.repairassets.repairassets.RepairassetsModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' ","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.repairassets.repairassets.RepairassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.repairassets.repairassets.RepairassetsMaterialItemModel fill-type=append name=MaterialItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`PM_Create_RepairAssets_From_WOA`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  repairassetsrepairassets A , employeeemployee B, assetsassets C, employeeemployee D WHERE  A.EMPLOYEE_REPAIRORDERID = D.ID AND  A.ASSETSID = C.ID AND  A.EMPLOYEE_REQUESTID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassets_L.jrxml`

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.repairassetsID  FROM  repairassetsrepairassetsgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsgiitem_L.jrxml`

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetspritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.repairassetsID  FROM  repairassetsrepairassetspritem A , businesspartnerbusinesspartner C, materialmaterial B, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetspritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetspritem_L.jrxml`

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsproblemitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.repairassetsID  FROM  repairassetsrepairassetsproblemitem A  WHERE REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsproblemitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassetsproblemitem_L.jrxml`

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassets_L.jrxml`

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/repairassets/form/repairassets/repairassets/repairassetsrepairassets_L.jrxml`

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.REPAIRASSETSID  FROM  repairassetsrepairassetsgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsgiitem_L.jrxml`

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetspritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.REPAIRASSETSID  FROM  repairassetsrepairassetspritem A , businesspartnerbusinesspartner C, materialmaterial B, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetspritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetspritem_L.jrxml`

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsproblemitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.REPAIRASSETSID  FROM  repairassetsrepairassetsproblemitem A  WHERE REPAIRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsproblemitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/repairassets/report/repairassets/repairassets/repairassetsrepairassetsproblemitem_L.jrxml`

