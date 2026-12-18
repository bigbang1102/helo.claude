# Promotion — promotion / โปรโมชั่นส่งเสริมการขาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PromotionFacade |
| โมดูล | POS |
| ตารางหลัก | `promotionpromotion` (UAT ~13 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `promotionpromotion` (UAT ~13 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | labelDate |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| specialcondition_check | Boolean | char(1) | NO | N |  | เช็คเงื่อนไขโปรโมชั่น / specialcondition_check | boolean |  |  |
| free_gift_quantity | Integer | decimal(10,0) | NO | 0 |  | จำนวนของแถมที่ได้ / free_gift_quantity | textNumber |  |  |
| check_material_condition | String | varchar(64) | NO |  |  | ตรวจสอบสินค้าที่ร่วมโปรโมชั่น / check_material_condition | select |  | opt: check_material_condition |
| calculation_type | String | varchar(64) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| min_sale_quantity | Integer | decimal(10,0) | NO | 0 |  | เงื่อนไขยอดขายจำนวนชิ้นขั้นต่ำ / min_sale_quantity | textNumber |  |  |
| min_sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขายมูลค่าขั้นต่ำ / min_sale_amount | textNumber2p |  |  |
| baht_equal_1point | Integer | decimal(10,0) | NO | 0 |  | กี่บาท เท่ากับ 1 แต้ม / baht_equal_1point | textNumber |  |  |
| point_equal_1baht | Integer | decimal(10,0) | NO | 0 |  | กี่แต้ม เท่ากับ ส่วนลด 1 บาท / point_equal_1baht | textNumber |  |  |
| share_expense | Boolean | char(1) | NO | 0 |  | แชร์ค่าใช้จ่ายส่งเสริมการขายหรือไม่ / share_expense | boolean |  |  |
| ratio_expense | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ค่าใช้จ่าย / ratio_expense | textNumber2p |  |  |
| settle_method | String | varchar(64) | NO | 0 |  | วิธีการ Settle / settle_method | select |  | opt: settle_method |
| agreementgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementgroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มโปรโมชั่น / agreementgroupCode | labelTextL |  |  |
| agreementgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มโปรโมชั่น / agreementgroupName | labelTextL |  |  |
| agreementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทโปรโมชั่น / agreementtypeCode | labelTextL |  |  |
| agreementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทโปรโมชั่น / agreementtypeName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| warrantyprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warrantyprofileCode | String | varchar(64) | NO |  |  | เงื่อนไขการรับประกัน / warrantyprofile | text |  |  |
| warrantyprofileName | String | varchar(64) | NO |  |  |  |  |  |  |
| agreementmasterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementmasterCode | String | varchar(64) | NO |  |  | รหัสหลักเกณฑ์โปรโมชั่น / agreementmasterCode | labelTextL |  |  |
| agreementmasterName | String | varchar(64) | NO |  |  | ชื่อหลักเกณฑ์โปรโมชั่น / agreementmasterName | labelTextL |  |  |
| promotiontypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotiontypeCode | String | varchar(64) | NO |  |  | รหัสรูปแบบโปรโมชั่น / promotiontypeCode | labelTextL |  |  |
| promotiontypeName | String | varchar(64) | NO |  |  | ชื่อรูปแบบโปรโมชั่น / promotiontypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `specialconditionid` decimal(10,0), `specialconditioncode` varchar(64), `specialconditionname` varchar(64), `PROMOTIONTYPE` varchar(64), `OUTLET_CHECK` char(1), `MEMBERTYPE_CHECK` char(1), `CUSTOMERGROUP_CHECK` char(1), `MEMBERTYPEID` decimal(10,0), `MEMBERTYPECODE` varchar(50), `MEMBERTYPENAME` varchar(64)

index: UNIQUE PRIMARY(id
) · UNIQUE promotionpromotion_UIL(CODE
)

### MaterialConditionItem — `promotionpromotionmaterialconditionitem` (UAT ~32 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### OutletConditionItem — `promotionpromotionoutletconditionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | กลุ่มจุดขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างหน่วยงานขาย / saleorghierarchy | labelText |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### TotalDiscountAmountByQuantityItem — `promotionpromotiontotaldiscountamountbyquantityitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับ / extra_discount_amount | eba_labelNumber2pR |  |  |
| max_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดสูงสุดที่ได้ / max_extra_discount_amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### TotalDiscountAmountByValueItem — `promotionpromotiontotaldiscountamountbyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับ / extra_discount_amount | eba_labelNumber2pR |  |  |
| max_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดสูงสุดที่ได้ / max_extra_discount_amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### TotalUnitDiscountByQuantityItem — `promotionpromotiontotalunitdiscountbyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| extra_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / extra_discount_quantity | eba_labelNumber2pR |  |  |
| max_extra_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_extra_discount_quantity | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### TotalDiscountRateByQuantityItem — `promotionpromotiontotaldiscountratebyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `SALE_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `max_extra_discount_amount` decimal(21,6)

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### TotalDiscountRateByValueItem — `promotionpromotiontotaldiscountratebyvalueitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `max_extra_discount_amount` decimal(21,6)

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### PriceByQuantityItem — `promotionpromotionpricebyquantityitem` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วยพิเศษ priority1 / price_per_unit | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority2 / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### PriceByValueItem — `promotionpromotionpricebyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วยพิเศษ priority1 / price_per_unit | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority2 / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### ItemDiscountRateByQuantityItem — `promotionpromotionitemdiscountratebyquantityitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority2 / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### ItemDiscountRateByValueItem — `promotionpromotionitemdiscountratebyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |
| discount_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| discount_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority1 / discount_conditiondata | labelText |  |  |
| discount_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### ItemDiscountAmountByQuantityItem — `promotionpromotionitemdiscountamountbyquantityitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| discount_set | Double | decimal(21,5) | NO | 0.00000 |  | กลุ่มส่วนลด / discount_set | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับเป็นจำนวนเงิน / discount_amount | eba_labelNumber2pR |  |  |
| discount_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับตามจำนวนชิ้น / discount_unit | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority2 / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### ItemDiscountAmountByValueItem — `promotionpromotionitemdiscountamountbyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับเป็นจำนวนเงิน / discount_amount | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| discount_conditiondataCode | String | varchar(64) | NO |  |  | ข้อมูลราคาและเงื่อนไข priority1 / discount_conditiondata | labelText |  |  |
| discount_conditiondataName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### FreeGiftByQuantityItem — `promotionpromotionfreegiftbyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขจำนวนชิ้นที่ขาย / sale_quantity | eba_labelNumber2pR |  |  |
| free_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ได้รับ / free_quantity | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### FreeGiftByAmountItem — `promotionpromotionfreegiftbyamountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงื่อนไขยอดขาย / sale_amount | eba_labelNumber2pR |  |  |
| free_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ได้รับ / free_quantity | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `CALCULATION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### ConditionItem — `promotionpromotionconditionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(64) | NO |  |  | เงื่อนไข / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `BRANCHID` decimal(10,0), `BRANCHCODE` varchar(64), `BRANCHNAME` varchar(64), `CUSTOMERGROUPID` decimal(10,0), `CUSTOMERGROUPCODE` varchar(64), `CUSTOMERGROUPNAME` varchar(64), `MEMBERTYPEID` decimal(10,0), `MEMBERTYPECODE` varchar(64), `MEMBERTYPENAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(64), `MATERIALGROUPNAME` varchar(64), `DISTRIBUTIONCHANNELID` decimal(10,0), `DISTRIBUTIONCHANNELCODE` varchar(64), `DISTRIBUTIONCHANNELNAME` varchar(64), `SALEORGANIZATIONID` decimal(10,0), `SALEORGANIZATIONCODE` varchar(64), `SALEORGANIZATIONNAME` varchar(64), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64), `CUSTOMERID` decimal(10,0), `CUSTOMERCODE` varchar(64), `CUSTOMERNAME` varchar(64), `OUTLETID` decimal(10,0), `OUTLETCODE` varchar(64), `OUTLETNAME` varchar(64), `MATERIALVIEWNAME` varchar(64), `REMARK` varchar(64), `MATERIALVIEWCODE` varchar(64), `MATERIALVIEWID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DESCRIPTION` varchar(250)

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
,DETAILORDERNO
)

### PlanningItem — `promotionpromotionplanningitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plantype | String | varchar(64) | NO |  |  | รูปแบบการประมาณการ / plantype | select |  | opt: plantype |
| sale_plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายประมาณการ (ปริมาณ) / sale_plan_quantity | eba_labelNumber2pR |  |  |
| sale_actual_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายจริง (ปริมาณ) / sale_actual_quantity | eba_labelNumber2pR |  |  |
| sale_diff_quantity | Double | varchar(64) | NO |  |  | ผลต่างจากยอดประมาณการ (ปริมาณ) / sale_diff_quantity | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | กลุ่มจุดขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONID
,DETAILORDERNO
) · UNIQUE PROMOTION_UIL(PROMOTIONID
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
business-documents type=Promotion
  standard
    states
    task-list
  business-document name=Promotion type=Promotion version=1
    states
    validation enable=true end-date=unbound start-date=03/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.promotion.promotion.PromotionModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_PROMOTION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_PROMOTION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

