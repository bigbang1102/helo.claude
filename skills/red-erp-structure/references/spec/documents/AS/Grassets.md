# Grassets — as-GRAsset / ใบรับสินทรัพย์ (ASP)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GrassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `grassetsgrassets` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASP,GA,Grassets |
| ใช้ใน BP | GEN_AS_001, GEN_AS_001_grassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `grassetsgrassets` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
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
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล (ระบุ) / extra_discount_value | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / businesspartner_name | text |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_address | textarea |  |  |
| contract_city | String | varchar(64) | NO |  |  | จังหวัด / contract_city | text |  |  |
| contract_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / contract_zipcode | text |  |  |
| contract_country | String | varchar(64) | NO |  |  | ประเทศ / contract_country | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | คู่ค้า / businesspartner | text | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  | MUL | คู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(50) | NO |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · grassets_refdocno_idx(REFDOCNO
) · grassets_status_idx(STATUS
) · grassets_txdate_idx(TXDATE
) · grassets_txtype_idx(TXTYPE
) · grassets_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE grassetsgrassets_UIL(TXNO
)

### MaterialItem — `grassetsgrassetsmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| serialno | String | varchar(64) | NO |  |  | Serial No. / serialno | labelText |  |  |
| parent_serialno | String | varchar(64) | NO |  |  | serial อ้างอิง / parent_serialno | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| pictrue_assets | String | varchar(64) | NO |  |  | รูปสินทรัพย์ / pictrue_assets | upload |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_rate | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(50) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| assetsclassCode | String | varchar(50) | NO |  |  | Assets Class / Assets Class | labelText | Y |  |
| assetsclassName | String | varchar(64) | NO |  |  |  |  | Y |  |
| depreciationkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| depreciationkeyCode | String | varchar(50) | NO |  |  | Depreciation Key / Depreciation Key | labelText |  |  |
| depreciationkeyName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  |  | สถานที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(50) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GRASSETS_UIL(GRASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRASSETSID
,DETAILORDERNO
)

### InbouddeliveryItem — `grassetsgrassetsinbouddeliveryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| is_asset | String | varchar(64) | NO |  |  | สินทรัพย์ / is_asset | select |  | opt: is_asset |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price | eba_labelNumber2pR |  |  |
| discount_value | String | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | labelNumber2pR |  |  |
| vat_value | String | decimal(21,5) | NO | 0.00000 |  | ภาษี / vat_rate | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(50) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsclassCode | String | varchar(50) | NO |  |  | Assets Class / Assets Class | labelText | Y |  |
| assetsclassName | String | varchar(64) | NO |  |  |  |  |  |  |
| depreciationkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| depreciationkeyCode | String | varchar(50) | NO |  |  | Depreciation Key / Depreciation Key | labelText |  |  |
| depreciationkeyName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRASSETSID` decimal(10,0), `STORAGELOCTIONID` decimal(10,0), `STORAGELOCTIONCODE` varchar(50), `STORAGELOCTIONNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GRASSETS_UIL(GRASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRASSETSID
,DETAILORDERNO
)

### AttachItem — `grassetsgrassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GRASSETS_UIL(GRASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Grassetsextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Grassetsamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Grassetsvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Grassetsnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)));}

/*calculate*/function Grassetsnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*calculate*/function GrassetsMaterialItemGrassetsMaterialItemextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number((_getValue_From_Field('amount')*1.0)-((_get_Round_Number((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)));}

/*calculate*/function GrassetsMaterialItemGrassetsMaterialItemdiscount_value(){_setValue_From_Field('discount_value', _get_Round_Number((((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).indexOf("%"))<0?((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0):((((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).substr(0,((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function GrassetsMaterialItemGrassetsMaterialItemvat_value(){_setValue_From_Field('vat_value', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:((((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).indexOf("%")<0)?((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?(((((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).substr(0,((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*((((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).substr(0,((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).indexOf("%")))*1.0)/(100+(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).substr(0,((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))).indexOf("%"))*1.0)))))));}

/*calculate*/function GrassetsMaterialItemGrassetsMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0))))*1.0))));}

/*calculate*/function GrassetsMaterialItemGrassetsMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-(_getValue_From_Field('discount_amount')*1.0)))*1.0)));}

/*calculate*/function GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

/*calculate*/function GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Grassetsnetamount_after_vat(); }catch(Exception){}try {Grassetsvat_amount(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemvat_amount(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemvat_value(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemdiscount_value(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat(); }catch(Exception){}try {Grassetsnetamount_before_vat(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemextra_discount_amount(); }catch(Exception){}try {Grassetsextra_discount_amount(); }catch(Exception){}try {Grassetsamount(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemdiscount_amount(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Grassetsnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){GrassetsMaterialItemGrassetsMaterialItemdiscount_value();GrassetsMaterialItemGrassetsMaterialItemdiscount_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Grassetsextra_discount_amount();Grassetsamount();Grassetsnetamount_before_vat();Grassetsnetamount_after_vat();GrassetsMaterialItemGrassetsMaterialItemextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){GrassetsMaterialItemGrassetsMaterialItemdiscount_value();GrassetsMaterialItemGrassetsMaterialItemdiscount_amount();}if(field == 'DeleteItemFormInbouddeliveryItem.price_per_unit'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'DeleteItemFormInbouddeliveryItem.discount_value'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'DeleteItemFormInbouddeliveryItem.vat_value'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_value'){Grassetsextra_discount_amount();Grassetsnetamount_before_vat();Grassetsnetamount_after_vat();}if(field == 'DeleteItemFormInbouddeliveryItem.quantity'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'DeleteItemFormInbouddeliveryItem.extra_discount_amount'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){GrassetsMaterialItemGrassetsMaterialItemvat_value();GrassetsMaterialItemGrassetsMaterialItemvat_amount();Grassetsvat_amount();Grassetsnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormInbouddeliveryItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInbouddeliveryItem'); } catch (Exception){ } 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {GrassetsMaterialItemGrassetsMaterialItemvat_value(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemdiscount_value(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemvat_amount(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemextra_discount_amount(); }catch(Exception){}try {GrassetsMaterialItemGrassetsMaterialItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.amount'){GrassetsMaterialItemGrassetsMaterialItemextra_discount_amount();}if(field == 'updateMaster.quantity'){GrassetsMaterialItemGrassetsMaterialItemdiscount_value();GrassetsMaterialItemGrassetsMaterialItemdiscount_amount();}if(field == 'updateMaster.price_per_unit'){GrassetsMaterialItemGrassetsMaterialItemdiscount_value();GrassetsMaterialItemGrassetsMaterialItemdiscount_amount();}if(field == 'updateMaster.netamount_before_vat'){GrassetsMaterialItemGrassetsMaterialItemvat_value();GrassetsMaterialItemGrassetsMaterialItemvat_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount(); }catch(Exception){}try {GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemamount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemdiscount_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemvat_amount();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_before_vat();GrassetsInbouddeliveryItemGrassetsInbouddeliveryItemnetamount_after_vat();} 
 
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
business-documents type=Grassets
  standard
    states
    task-list
  business-document name=Grassets type=Grassets version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      init-attribute-member businessdocument-from=Inbounddelivery data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ MM_Create_Gr_Assets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=INBD001 data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=warehouseCode data-to=default_employeeCode data-type=java.lang.String isGroup=false
        attribute data-from=warehouseName data-to=default_employeeName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ AA_P_001_Create_GrAssets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=is_asset data-to=is_asset data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-from=warehouseCode data-to=warehouseCode data-type=java.lang.String isGroup=false
          attribute data-from=warehouseName data-to=warehouseName data-type=java.lang.String isGroup=false
  business-document name=GA type=GA version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      init-attribute-member businessdocument-from=Inbounddelivery data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ MM_Create_Gr_Assets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=INBD001 data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=warehouseCode data-to=default_employeeCode data-type=java.lang.String isGroup=false
        attribute data-from=warehouseName data-to=default_employeeName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ AA_P_001_Create_GrAssets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=is_asset data-to=is_asset data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-from=warehouseCode data-to=warehouseCode data-type=java.lang.String isGroup=false
          attribute data-from=warehouseName data-to=warehouseName data-type=java.lang.String isGroup=false
  business-document name=ASP type=ASP version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      init-attribute-member businessdocument-from=Inbounddelivery data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ MM_Create_Gr_Assets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=INBD001 data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=warehouseCode data-to=default_employeeCode data-type=java.lang.String isGroup=false
        attribute data-from=warehouseName data-to=default_employeeName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ AA_P_001_Create_GrAssets_By_Inbounddelivery
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=status data-to=status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=parent_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=parent_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=is_asset data-to=is_asset data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-from=warehouseCode data-to=warehouseCode data-type=java.lang.String isGroup=false
          attribute data-from=warehouseName data-to=warehouseName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.grassets.grassets.GrassetsMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel name=InbouddeliveryItem
        attributes class-name=red.inf.grassets.grassets.GrassetsAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.grassets.grassets.GrassetsModel documenttype-from=Inbounddelivery item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ AA_P_019_Initial_GrAssets_Form_Inbounddelivery
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=สาขา fieldname=branchName
          attribute caption=รหัสหน่วยงาน fieldname=departmentCode
          attribute caption=ชื่อหน่วยงาน fieldname=departmentName
          attributes filter-field=is_asset filter-field_1=status_asset filter-value=Y filter-value_1=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=มูลค่าก่อนภาษี fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.grassets.grassets.GrassetsMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=request_personCode data-to=employeeCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=InbouddeliveryItem data-type=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-to=storagelocationCode data-type=java.lang.String isGroup=false
          attribute data-from=request_personCode data-to=employeeCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.grassets.grassets.GrassetsModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
        predefine-mappings
          predefine-mapping ⇒ GEN_AS_INITIAL_GRASSETS
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Grassets_ProjectNo.xml

```
lookup name=Grassets
  sent
    attribute-member data-type=red.inf.grassets.grassets.GrassetsModel
      attributes class-name=red.inf.grassets.grassets.GrassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel fill-type=append name=InbouddeliveryItem
      attributes class-name=red.inf.grassets.grassets.GrassetsMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.grassets.grassets.GrassetsModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' ","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.grassets.grassets.GrassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.grassets.grassets.GrassetsInbouddeliveryItemModel fill-type=append name=InbouddeliveryItem
      attributes class-name=red.inf.grassets.grassets.GrassetsMaterialItemModel fill-type=append name=MaterialItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_001_Create_GrAssets_By_Inbounddelivery`, `AA_P_004_Update_Default_Location_In_GrAssets`, `AA_P_005_Update_Default_Employee_In_GrAssets`, `AA_P_019_Initial_GrAssets_Form_Inbounddelivery`, `AA_Update_Grassets_ReminderItem_Status`, `AS_P_001_Create_GrAssets_By_AST`, `AS_P_001_Create_GrAssets_By_Inbounddelivery`, `AS_P_002_Create_GrAssets_By_Inbounddelivery`, `F_66_01_01_Create_GrAssets_From_IB`, `GEN_AS_INITIAL_GRASSETS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOW_REFDOCTYPE,A.FLOW_REFDOCNO,A.FLOW_REFDOCDATE FROM  grassetsgrassets A , employeeemployee C, businesspartnerbusinesspartner D, locationlocation B, businesspartnerbusinesspartner E WHERE  A.VENDORID = D.ID AND  A.DEFAULT_EMPLOYEEID = C.ID AND  A.DEFAULT_LOCATIONID = B.ID AND  A.PAYEEID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassets_L.jrxml`

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetschangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grassetsID  FROM  grassetsgrassetschangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetschangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetschangestateitem_L.jrxml`

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsinbouddeliveryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grassetsID  FROM  grassetsgrassetsinbouddeliveryitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsinbouddeliveryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsinbouddeliveryitem_L.jrxml`

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grassetsID  FROM  grassetsgrassetsmaterialitem A , employeeemployee E, materialmaterial B, locationlocation D, unitofmeasureunitofmeasure C WHERE  A.LOCATIONID = D.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.EMPLOYEEID = E.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsmaterialitem_L.jrxml`

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grassetsID  FROM  grassetsgrassetsprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetsprintitem_L.jrxml`

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetstransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grassetsID  FROM  grassetsgrassetstransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetstransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassetstransportitem_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassets_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/grassets/form/grassets/grassets/grassetsgrassets_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetschangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRASSETSID  FROM  grassetsgrassetschangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetschangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetschangestateitem_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsinbouddeliveryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRASSETSID  FROM  grassetsgrassetsinbouddeliveryitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsinbouddeliveryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsinbouddeliveryitem_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRASSETSID  FROM  grassetsgrassetsmaterialitem A , employeeemployee E, materialmaterial B, locationlocation D, unitofmeasureunitofmeasure C WHERE  A.LOCATIONID = D.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.EMPLOYEEID = E.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsmaterialitem_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRASSETSID  FROM  grassetsgrassetsprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetsprintitem_L.jrxml`

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetstransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRASSETSID  FROM  grassetsgrassetstransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GRASSETSID=$P{masterid}
```

### `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetstransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/grassets/report/grassets/grassets/grassetsgrassetstransportitem_L.jrxml`

