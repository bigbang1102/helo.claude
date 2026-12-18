# Salepromotion — SalePromotion / SalePromotion

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SalepromotionFacade |
| โมดูล | SD |
| ตารางหลัก | `salepromotionsalepromotion` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `salepromotionsalepromotion` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | รหัส / code | labelTextLH |  | opt: code |
| name | String | varchar(250) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | textDate |  |  |
| have_valid_to | String | varchar(20) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | labelDate |  |  |
| specialcondition_check | Boolean | char(1) | NO | N |  | เช็คเงื่อนไขโปรโมชั่น / specialcondition_check | boolean |  |  |
| free_gift_quantity | Integer | decimal(10,0) | NO | 0 |  | จำนวนของแถมที่ได้ / free_gift_quantity | textNumber |  |  |
| share_expense | Boolean | char(1) | NO | N |  | แชร์ค่าใช้จ่ายส่งเสริมการขายหรือไม่ / share_expense | boolean |  |  |
| ratio_expense | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ค่าใช้จ่าย / ratio_expense | textNumber2p |  |  |
| settle_method | String | varchar(20) | NO |  |  | วิธีการ Settle / settle_method | select |  | opt: settle_method |
| sale_amount | String | varchar(250) | NO |  |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| sale_quantity | String | varchar(250) | NO |  |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| freegift_type | String | varchar(20) | NO |  |  | ประเภทของแถมที่ได้รับ | select |  | opt: freegift_type |
| agreementgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementgroupCode | String | varchar(250) | NO |  |  | รหัสกลุ่มโปรโมชั่นส่งเสริมการขาย / agreementgroupCode | labelTextL |  |  |
| agreementgroupName | String | varchar(250) | NO |  |  | ชื่อกลุ่มโปรโมชั่นส่งเสริมการขาย / agreementgroupName | labelTextL |  |  |
| agreementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementtypeCode | String | varchar(250) | NO |  |  | รหัสประเภทโปรโมชั่นส่งเสริมการขาย / agreementtypeCode | labelTextL |  |  |
| agreementtypeName | String | varchar(250) | NO |  |  | ชื่อประเภทโปรโมชั่นส่งเสริมการขาย / agreementtypeName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| agreementmasterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementmasterCode | String | varchar(250) | NO |  |  | หลักเกณฑ์โปรโมชั่นส่งเสริมการขาย / agreementmaster | text |  |  |
| agreementmasterName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE salepromotionsalepromotion_UIL(CODE
)

### ConditionItem — `salepromotionsalepromotionconditionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(250) | NO |  |  | เงื่อนไข / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### TotalDiscountAmountByQuantityItem — `salepromotionsalepromotiontotaldiscountamountbyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับ / extra_discount_amount | eba_labelNumber2pR |  |  |
| max_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดสูงสุดที่ได้ / max_extra_discount_amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### TotalDiscountAmountByValueItem — `salepromotionsalepromotiontotaldiscountamountbyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับ / extra_discount_amount | eba_labelNumber2pR |  |  |
| max_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดสูงสุดที่ได้ / max_extra_discount_amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### TotalUnitDiscountByQuantityItem — `salepromotionsalepromotiontotalunitdiscountbyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| extra_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / extra_discount_quantity | eba_labelNumber2pR |  |  |
| max_extra_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_extra_discount_quantity | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### TotalDiscountRateByQuantityItem — `salepromotionsalepromotiontotaldiscountratebyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### PriceByQuantityItem — `salepromotionsalepromotionpricebyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วยพิเศษ / price_per_unit | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### PriceByValueItem — `salepromotionsalepromotionpricebyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วยพิเศษ / price_per_unit | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### ItemDiscountRateByQuantityItem — `salepromotionsalepromotionitemdiscountratebyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### ItemDiscountRateByValueItem — `salepromotionsalepromotionitemdiscountratebyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ส่วนลดที่ได้รับ / discount_rate | eba_labelNumber2pR |  |  |
| discount_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| discount_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / discount_conditiondata | labelText |  |  |
| discount_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### ItemDiscountAmountByQuantityItem — `salepromotionsalepromotionitemdiscountamountbyquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลด / discount_quantity | eba_labelNumber2pR |  |  |
| discount_set | Double | decimal(21,5) | NO | 0.00000 |  | กลุ่มส่วนลด / discount_set | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับเป็นจำนวนเงิน / discount_amount | eba_labelNumber2pR |  |  |
| price_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / price_conditiondata | labelText |  |  |
| price_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### ItemDiscountAmountByValueItem — `salepromotionsalepromotionitemdiscountamountbyvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายขั้นต่ำ / sale_amount | text |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดที่ได้รับเป็นจำนวนเงิน / discount_amount | eba_labelNumber2pR |  |  |
| max_discount_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ได้รับส่วนลดสูงสุด / max_discount_quantity | eba_labelNumber2pR |  |  |
| discount_conditiondataID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| discount_conditiondataCode | String | varchar(250) | NO |  |  | ข้อมูลราคาและเงื่อนไข / discount_conditiondata | labelText |  |  |
| discount_conditiondataName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### FreeGiftItem — `salepromotionsalepromotionfreegiftitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชิ้นที่ขายขั้นต่ำ / sale_quantity | text |  |  |
| free_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ได้รับ / free_quantity | eba_labelNumber2pR |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคิด / calculation_type | select |  | opt: calculation_type |
| remark | String | text | NO |  |  | เงื่อนไขการได้รับของแถม / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้าของแถม / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### MaterialConditionItem — `salepromotionsalepromotionmaterialconditionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | text | NO |  |  | เงื่อนไขการได้รับของแถม / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้าของแถม / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(250) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
,DETAILORDERNO
)

### MaterialFreeGiftItem — `salepromotionsalepromotionmaterialfreegiftitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| freegift_number | String | varchar(50) | NO |  |  | รหัสกลุ่มของแถม / freegift_number | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้าของแถม / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEPROMOTIONID` decimal(10,0)

index: UNIQUE PRIMARY(SALEPROMOTIONID
,DETAILORDERNO
) · UNIQUE SALEPROMOTION_UIL(SALEPROMOTIONID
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

