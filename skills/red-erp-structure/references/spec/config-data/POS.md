# ค่าตั้งค่า (config data) — POS

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `coupontypecoupontype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | NAME_EN | ORDERNO | SEQNO | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | Free | ฟรี | release |  | Free | 0 | 0 | 1 | GGW | GGW  |
| 2 |  |  |  |  | CT137 | CT137 | release |  |  | 0 | 0 | 1 | GGW | GGW  |
| 3 |  |  |  |  | ERP233 | ERP233 | release | ERP233 |  | 0 | 0 | 1 | GGW | GGW  |
| 4 |  |  |  |  | AA233AA | AA233AA | release | AA233AA |  | 0 | 0 | 1 | GGW | GGW  |

(4 แถว)

## `membertypemembertype`

| id | STATUS | LOCKSTATUS | TXTYPE | CODE | NAME | DESCRIPTION | USAGESTATUS | REMOVESTATUS | CUSTOMERLEVEL | POINT_LEVEL | PRIVILEGE | NAME_EN | MEMBERTYPE_IMAGE | DOWNLOADMEMBERTYPE_IMAGE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000004 |  |  |  | Classic | เริ่มต้น |  | release |  | 0 | 0.00000 | null |  |  |  | 1 | GGW | GGW  |
| 1000005 |  |  |  | Silver | เงิน |  | release |  | 1 | 0.00000 | null |  |  |  | 1 | GGW | GGW  |
| 1000006 |  |  |  | Gold | สูงสุด |  | release |  | 2 | 0.00000 | null |  |  |  | 1 | GGW | GGW  |
| 1000007 |  |  |  | MBT137 | MBT137 | MBT137 | release |  |  | 0.00000 |  | MBT137 |  |  | 1 | GGW | GGW  |
| 1000008 |  |  |  | ERP233 | ERP233 | ERP233 | release |  |  | 0.00000 |  | ERP233 |  |  | 1 | GGW | GGW  |
| 1000009 |  |  |  | AA233AA | AA233AA | AA233AA | release |  |  | 0.00000 | AA233AA | AA233AA |  |  | 1 | GGW | GGW  |

(6 แถว)

## `promotionpromotion`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | HAVE_VALID_TO | VALID_TO | FREE_GIFT_QUANTITY | specialconditionid | specialconditioncode | specialconditionname | share_expense | settle_method | ratio_expense | AGREEMENTMASTERNAME | AGREEMENTTYPENAME | AGREEMENTGROUPID | AGREEMENTGROUPNAME | SPECIALCONDITION_CHECK | AGREEMENTMASTERID | AGREEMENTTYPEID | AGREEMENTGROUPCODE | AGREEMENTTYPECODE | AGREEMENTMASTERCODE | WARRANTYPROFILECODE | CHECK_MATERIAL_CONDITION | WARRANTYPROFILENAME | PROMOTIONTYPE | WARRANTYPROFILEID | PROMOTIONTYPECODE | PROMOTIONTYPEID | PROMOTIONTYPENAME | CALCULATION_TYPE | MIN_SALE_QUANTITY | MIN_SALE_AMOUNT | BAHT_EQUAL_1POINT | POINT_EQUAL_1BAHT | OUTLET_CHECK | MEMBERTYPE_CHECK | CUSTOMERGROUP_CHECK | MEMBERTYPEID | MEMBERTYPECODE | MEMBERTYPENAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 80800046 |  |  |  |  | Promotionid101 | โปรใช้บัตรเครดิต 0 % 10 เดือน บัตร SCB | release |  | 2023-12-08 | N | 2023-12-08 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Discount | 1001800003 | Promotion Total Discount | N | 78800003 | 1001800003 | AG03 | AT02 | AM03 |  |  |  |  | 0 | 101 | 1 | ส่วนลดมูลค่าทั้งใบตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800047 |  |  |  |  | Promotionid201 | ค่ากำเหน็จ โปรบัตรเครดิต 3000 | release |  | 2023-12-11 | N | 2023-12-11 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Price | 1001800001 | Promotion Price | N | 78800003 | 1001800002 | AG01 | AT01 | AM03 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800048 |  |  |  |  | PRO-201Jew | โปรลดราคาสินค้าเพชร เหลือ 15000 | release |  | 2023-12-11 | N | 2023-12-11 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Price | 1001800001 | Promotion Price | N | 78800003 | 1001800002 | AG01 | AT01 | AM03 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800049 |  |  |  |  | Voucher150 | โปรโมชั่นพิเศษ รับส่วนลด Voucher มูลค่า 150 บาท | release |  | 2024-06-01 | N | 2024-07-31 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Price | 1001800001 | Promotion Price | N | 78800003 | 1001800002 | AG01 | AT01 | AM03 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 1 | 1.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800050 |  |  |  |  | Voucher200 | -200 | release |  | 2022-08-25 | N | 2025-01-31 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Price | 6 | Promotion Price | N | 78800003 | 1001800002 | AG01 | AT01 | AM03 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800051 |  |  |  |  | Testt | test | release |  | 2024-06-01 | N | 2022-08-31 | 0 | 0 |  |  | N | 0 | 0.00000 | Material | Promotion Discount | 10 | Promotion Item Discount | N | 78800002 | 1001800003 | AG02 | AT02 | AM01 |  |  |  |  | 0 | 401 | 10 | ส่วนลดมูลค่ารายการย่อยตามจำนวน | all | 1 | 1.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800052 |  |  |  |  | 01012025 | ปีใหม่ | release |  | 2024-11-26 | Y | 2025-01-05 | 0 | 0 |  |  | N | 0 | 0.00000 | Material | Promotion Discount | 5 | Promotion Total Discount | N | 78800002 | 1001800003 | AG03 | AT02 | AM01 |  |  |  |  | 0 | 105 | 5 | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | all | 0 | 1000.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800053 |  |  |  |  | Christmas | Christmas ลด 50% | release |  | 2024-11-28 | Y | 2025-01-31 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Discount | 1001800003 | Promotion Total Discount | N | 78800003 | 1001800003 | AG03 | AT02 | AM03 |  |  |  |  | 0 | 105 | 5 | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800054 |  |  |  |  | 123456 | Christmas | release |  | 2024-11-28 | Y | 2025-01-31 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialGroup | Promotion Discount | 10 | Promotion Item Discount | N | 78800003 | 1001800003 | AG02 | AT02 | AM03 |  |  |  |  | 0 | 401 | 10 | ส่วนลดมูลค่ารายการย่อยตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800055 |  |  |  |  | Happy_New_Year | ปีใหม่ลด 60% | release |  | 2024-11-28 | Y | 2025-01-31 | 0 | 0 |  |  | N | 0 | 0.00000 | Material | Promotion Discount | 8 | Promotion Item Discount | N | 78800002 | 1001800003 | AG02 | AT02 | AM01 |  |  |  |  | 0 | 301 | 8 | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800056 |  |  |  |  | PMT137 | PMT137 | release | PMT137 | 1483-04-24 | N | 1483-04-24 | 0 | 0 |  |  | N | 0 | 0.00000 | Material | Promotion Price | 1001800001 | Promotion Price | N | 78800002 | 1001800002 | AG01 | AT01 | AM01 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800057 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 2026-08-18 | N | 2026-08-18 | 0 | 0 |  |  | N | 0 | 0.00000 | MaterialView | Promotion Price | 1001800001 | Promotion Price | N | 78800001 | 1001800002 | AG01 | AT01 | AM02 |  |  |  |  | 0 | 201 | 6 | ราคาตามจำนวน | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 80800058 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 2026-09-23 | N | 2026-09-23 | 0 | 0 |  |  | N | 0 | 0.00000 | AA233AA | AA233AA | 1001800013 | AA233AA | N | 78800023 | 1001800007 | AA233AA | AA233AA | AA233AA |  |  |  |  | 0 |  | 0 |  | all | 0 | 0.00000 | 0 | 0 | N | N | N | 0 |  |  | 1 | GGW | GGW  |

(13 แถว)

## `promotionpromotionmaterialconditionitem`

| PROMOTIONID | DETAILORDERNO | REMARK | MATERIALVIEWID | MATERIALVIEWCODE | MATERIALVIEWNAME | MATERIALID | MATERIALCODE | MATERIALNAME | MATERIALGROUPCODE | MATERIALGROUPID | MATERIALGROUPNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 80800047 | 100 |  | 0 |  |  | 0 |  |  | SMG40-0101 | 1002327 | ค่ากำเหน็จต่อชิ้น | 2024-11-29 17:18:36  |
| 80800046 | 200 |  | 0 |  |  | 0 |  |  | GMG01-001 | 1002334 | จิวเวลรี่ | 0000-00-00 00:00:00  |
| 80800046 | 300 |  | 0 |  |  | 0 |  |  | SMG40-0102 | 1002328 | ค่ากำเหน็จต่อบาททอง | 2024-11-29 17:18:57  |
| 80800048 | 100 |  | 0 |  |  | 0 |  |  | GMG01-001 | 1002334 | จิวเวลรี่ | 0000-00-00 00:00:00  |
| 80800046 | 100 |  | 0 |  |  | 0 |  |  | SMG40-0101 | 1002327 | ค่ากำเหน็จต่อชิ้น | 2024-11-29 17:18:36  |
| 80800049 | 200 |  | 0 |  |  | 0 |  |  | GMG46-109 | 1001955 | เครื่องประดับอื่นๆ ทอง 96.5 | 0000-00-00 00:00:00  |
| 80800049 | 100 |  | 0 |  |  | 0 |  |  | SMG48-965B | 1001933 | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 80800050 | 100 |  | 0 |  |  | 0 |  |  | GMG36-001 | 1001913 | สร้อยข้อมือทอง 96.5 | 0000-00-00 00:00:00  |
| 80800050 | 200 |  | 0 |  |  | 0 |  |  | GMG01-006 | 1001917 | สินค้าอุปโภค | 2026-05-29 17:48:37  |
| 80800050 | 300 |  | 0 |  |  | 0 |  |  | SMG67-965 | 1001918 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 80800050 | 400 |  | 0 |  |  | 0 |  |  | SMG48-965B | 1001933 | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 80800050 | 500 |  | 0 |  |  | 0 |  |  | SMG67-965B | 1001939 | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 80800050 | 600 |  | 0 |  |  | 0 |  |  | SMG48-090 | 1001941 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 80800050 | 700 |  | 0 |  |  | 0 |  |  | GMG36-002 | 1001981 | สร้อยคอทอง 96.5 | 0000-00-00 00:00:00  |
| 80800051 | 100 |  | 0 |  |  | 1695724 | CON-A36-11 | ขายฝากทอง 96.5 |  | 0 |  | 0000-00-00 00:00:00  |
| 80800051 | 200 |  | 0 |  |  | 1695725 | BU-BG36-001 | รับซื้อทองเก่า 96.5 |  | 0 |  | 0000-00-00 00:00:00  |
| 80800051 | 300 |  | 0 |  |  | 1695737 | SO-BG965-004 | รับสั่งทำสร้อยคอ 1 บาท ทอง96.5 |  | 0 |  | 0000-00-00 00:00:00  |
| 80800051 | 400 |  | 0 |  |  | 1695752 | GMG01-001-001 | test |  | 0 |  | 0000-00-00 00:00:00  |
| 80800051 | 500 |  | 0 |  |  | 1695783 | 01-GGW-SO-001-001 | มัดจำ POS Gold Package A (ระยะเวลาสัญญา 2 Yrs) (มัดจำได้คืนเมื่อ |  | 0 |  | 0000-00-00 00:00:00  |
| 80800051 | 600 |  | 0 |  |  | 1695784 | 01-GGW-SW-001-001 | ค่าบริการรายเดือน POS Gold Package A ต่อ User |  | 0 |  | 0000-00-00 00:00:00  |
| 80800046 | 400 |  | 0 |  |  | 0 |  |  | SMG40-0102 | 1002328 | ค่ากำเหน็จต่อบาททอง | 2024-11-29 17:18:57  |
| 80800047 | 200 |  | 0 |  |  | 0 |  |  | SMG40-0102 | 1002328 | ค่ากำเหน็จต่อบาททอง | 2024-11-29 17:18:57  |
| 80800047 | 300 |  | 0 |  |  | 0 |  |  | SMG40-0103 | 1002329 | ค่าบล็อค | 2024-11-29 17:19:28  |
| 80800047 | 400 |  | 0 |  |  | 0 |  |  | GMG01-001 | 1002334 | จิวเวลรี่ | 0000-00-00 00:00:00  |
| 80800052 | 100 |  | 0 |  |  | 1696196 | BU-BG36-001 | รับซื้อกำไลทอง 96.5 นน. 1 บาท |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 200 |  | 0 |  |  | 1696197 | CON-A36-1 | ขายฝากกรอบพระ |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 300 |  | 0 |  |  | 1696198 | CON-A36-2 | ขายฝากทอง 96.5 |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 400 |  | 0 |  |  | 1696199 | BU-BG36-002 | รับซื้อทอง 96.5 |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 500 |  | 0 |  |  | 1696200 | SO-BG965-001 | รับสั่งทำทองรูปพรรณ 96.5 1 บาท |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 600 |  | 0 |  |  | 1696201 | SO-BG965-002 | รับสั่งทำทองรูปพรรณ 96.5 2 บาท |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 700 |  | 0 |  |  | 1696241 | 01-GGW-SO-001-002 | บริการด้านโฆษณา |  | 0 |  | 0000-00-00 00:00:00  |
| 80800052 | 800 |  | 0 |  |  | 1696242 | 01-GGW-SW-001-002 | บริการด้านโฆษณา 2 |  | 0 |  | 0000-00-00 00:00:00  |

(32 แถว)

## `promotionpromotiontotaldiscountamountbyquantityitem`

| PROMOTIONID | DETAILORDERNO | SALE_QUANTITY | CALCULATION_TYPE | EXTRA_DISCOUNT_AMOUNT | MAX_EXTRA_DISCOUNT_AMOUNT | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 80800046 | 100 | 1.00000 |  | 100.00000 | 0.00000 | 0000-00-00 00:00:00  |

(1 แถว)

## `promotionpromotiontotaldiscountratebyvalueitem`

| PROMOTIONID | DETAILORDERNO | SALE_AMOUNT | DISCOUNT_RATE | max_extra_discount_amount
 |
|---|---|---|---|---|
| 80800053 | 100 | 0.00000 | 50.00000 | 0.000000  |

(1 แถว)

## `promotionpromotionpricebyquantityitem`

| PROMOTIONID | DETAILORDERNO | SALE_QUANTITY | CALCULATION_TYPE | DISCOUNT_QUANTITY | MAX_DISCOUNT_QUANTITY | PRICE_PER_UNIT | PRICE_CONDITIONDATAID | PRICE_CONDITIONDATACODE | PRICE_CONDITIONDATANAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|
| 80800047 | 100 | 1.00000 |  | 0.00000 | 0.00000 | 3000.00000 | 0 |  |  | 0000-00-00 00:00:00  |
| 80800048 | 100 | 1.00000 |  | 0.00000 | 0.00000 | 15000.00000 | 0 |  |  | 0000-00-00 00:00:00  |
| 80800049 | 100 | 1.00000 |  | 1.00000 | 1.00000 | 41850.00000 | 0 |  |  | 0000-00-00 00:00:00  |

(3 แถว)

## `promotionpromotionitemdiscountratebyquantityitem`

| PROMOTIONID | DETAILORDERNO | SALE_QUANTITY | CALCULATION_TYPE | DISCOUNT_QUANTITY | MAX_DISCOUNT_QUANTITY | DISCOUNT_RATE | PRICE_CONDITIONDATAID | PRICE_CONDITIONDATACODE | PRICE_CONDITIONDATANAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|
| 80800055 | 100 | 1.00000 |  | 5.00000 | 0.00000 | 60.00000 | 0 |  |  | 0000-00-00 00:00:00  |

(1 แถว)

## `promotionpromotionitemdiscountamountbyquantityitem`

| PROMOTIONID | DETAILORDERNO | SALE_QUANTITY | CALCULATION_TYPE | DISCOUNT_QUANTITY | DISCOUNT_SET | MAX_DISCOUNT_QUANTITY | DISCOUNT_AMOUNT | DISCOUNT_UNIT | PRICE_CONDITIONDATAID | PRICE_CONDITIONDATACODE | PRICE_CONDITIONDATANAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 80800051 | 100 | 1.00000 |  | 1.00000 | 1.00000 | 1.00000 | 200.00000 | 200.00000 | 0 |  |  | 0000-00-00 00:00:00  |
| 80800054 | 100 | 0.00000 |  | 0.00000 | 0.00000 | 0.00000 | 500.00000 | 0.00000 | 0 |  |  | 0000-00-00 00:00:00  |

(2 แถว)

## `promotiontypepromotiontype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | EXTRA_DISCOUNT_CASH_BY_QTY | EXTRA_DISCOUNT_CASH_BY_AMOUNT | EXTRA_DISCOUNT_UNIT_BY_QTY | EXTRA_DISCOUNT_RATE_BY_QTY | PRICE_BY_QTY | PRICE_BY_AMOUNT | ITEM_DISCOUNT_RATE_BY_QTY | ITEM_DISCOUNT_RATE_BY_AMOUNT | ITEM_DISCOUNT_CASH_BY_QTY | ITEM_DISCOUNT_CASH_BY_AMOUNT | FREEGIFT_BY_QTY | FREEGIFT_BY_AMOUNT | WARANTY | EXTRA_DISCOUNT_RATE_BY_AMOUNT | AGREEMENTGROUPID | AGREEMENTGROUPCODE | AGREEMENTGROUPNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | 101 | ส่วนลดมูลค่าทั้งใบตามจำนวน | release | ส่วนลดมูลค่าทั้งใบตามจำนวน | Y | N | N | N | N | N | N | N | N | N | N | N | N | N | 1001800003 | AG03 | Promotion Total Discount | 1 | GGW | GGW  |
| 2 |  |  |  |  | 102 | ส่วนลดมูลค่าทั้งใบตามมูลค่า | release | ส่วนลดมูลค่าทั้งใบตามมูลค่า | N | Y | N | N | N | N | N | N | N | N | N | N | N | N | 1001800003 | AG03 | Promotion Total Discount | 1 | GGW | GGW  |
| 3 |  |  |  |  | 103 | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน | release | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน | N | N | Y | N | N | N | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 4 |  |  |  |  | 104 | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน | release | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน | N | N | N | Y | N | N | N | N | N | N | N | N | N | N | 1001800003 | AG03 | Promotion Total Discount | 1 | GGW | GGW  |
| 5 |  |  |  |  | 105 | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | release | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | N | N | N | N | N | N | N | N | N | N | N | N | N | Y | 1001800003 | AG03 | Promotion Total Discount | 1 | GGW | GGW  |
| 6 |  |  |  |  | 201 | ราคาตามจำนวน | release | ราคาตามจำนวน | N | N | N | N | Y | N | N | N | N | N | N | N | N | N | 1001800001 | AG01 | Promotion Price | 1 | GGW | GGW  |
| 7 |  |  |  |  | 202 | ราคาตามมูลค่า | release | ราคาตามมูลค่า | N | N | N | N | N | Y | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 8 |  |  |  |  | 301 | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน | release | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน | N | N | N | N | N | N | Y | N | N | N | N | N | N | N | 1001800002 | AG02 | Promotion Item Discount | 1 | GGW | GGW  |
| 9 |  |  |  |  | 302 | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า | release | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า | N | N | N | N | N | N | N | Y | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 10 |  |  |  |  | 401 | ส่วนลดมูลค่ารายการย่อยตามจำนวน | release | ส่วนลดมูลค่ารายการย่อยตามจำนวน | N | N | N | N | N | N | N | N | Y | N | N | N | N | N | 1001800002 | AG02 | Promotion Item Discount | 1 | GGW | GGW  |
| 11 |  |  |  |  | 402 | ส่วนลดมูลค่ารายการย่อยตามมูลค่า | release | ส่วนลดมูลค่ารายการย่อยตามมูลค่า | N | N | N | N | N | N | N | N | N | Y | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 12 |  |  |  |  | 501 | ของแถมตามจำนวนชิ้น | release | ของแถมตามจำนวนชิ้น | N | N | N | N | N | N | N | N | N | N | Y | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 13 |  |  |  |  | 502 | ของแถมตามมูลค่า | release | ของแถมตามมูลค่า | N | N | N | N | N | N | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 14 |  |  |  |  | 601 | การรับประกัน | release | การรับประกัน | N | N | N | N | N | N | N | N | N | N | N | N | Y | N | 0 |  |  | 1 | GGW | GGW  |
| 15 |  |  |  |  | 701 | ส่วนลดมูลค่าทั้งใบตามจำนวน และ ของแถมตามมูลค่า | release | ส่วนลดมูลค่าทั้งใบตามจำนวน และ ของแถมตามมูลค่า | Y | N | N | N | N | N | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 16 |  |  |  |  | 702 | ส่วนลดมูลค่าทั้งใบตามมูลค่า และ ของแถมตามมูลค่า | release | ส่วนลดมูลค่าทั้งใบตามมูลค่า และ ของแถมตามมูลค่า | N | Y | N | N | N | N | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 17 |  |  |  |  | 703 | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน และ ของแถมตามมูลค่า | release | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน และ ของแถมตามมูลค่า | N | N | Y | N | N | N | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 18 |  |  |  |  | 704 | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน และ ของแถมตามมูลค่า | release | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน และ ของแถมตามมูลค่า | N | N | N | Y | N | N | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 19 |  |  |  |  | 705 | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า และ ของแถมตามมูลค่า | release | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า และ ของแถมตามมูลค่า | N | N | N | N | Y | N | N | N | N | N | N | Y | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 20 |  |  |  |  | 706 | ราคาตามจำนวน และ ของแถมตามมูลค่า | release | ราคาตามจำนวน และ ของแถมตามมูลค่า | N | N | N | N | N | Y | N | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 21 |  |  |  |  | 707 | ราคาตามมูลค่า และ ของแถมตามมูลค่า | release | ราคาตามมูลค่า และ ของแถมตามมูลค่า | N | N | N | N | N | N | Y | N | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 22 |  |  |  |  | 708 | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ของแถมตามมูลค่า | release | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ของแถมตามมูลค่า | N | N | N | N | N | N | N | Y | N | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 23 |  |  |  |  | 709 | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ของแถมตามมูลค่า | release | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ของแถมตามมูลค่า | N | N | N | N | N | N | N | N | Y | N | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 24 |  |  |  |  | 710 | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ของแถมตามมูลค่า | release | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ของแถมตามมูลค่า | N | N | N | N | N | N | N | N | N | Y | N | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 25 |  |  |  |  | 711 | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ของแถมตามมูลค่า | release | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ของแถมตามมูลค่า | N | N | N | N | N | N | N | N | N | N | Y | Y | N | N | 0 |  |  | 1 | GGW | GGW  |
| 26 |  |  |  |  | 712 | ราคาตามจำนวน และ ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | release | ราคาตามจำนวน และ ส่วนลดมูลค่าทั้งใบตามมูลค่า | N | N | N | N | Y | N | N | N | N | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 27 |  |  |  |  | 713 | ราคาตามมูลค่า และ ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า | release | ราคาตามมูลค่า และ ส่วนลดมูลค่าทั้งใบตามมูลค่า | N | N | N | N | N | Y | N | N | N | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 28 |  |  |  |  | 714 | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ส่วนลดเปอร์เซ็นทั้งใบตามมู | release | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ส่วนลดมูลค่าทั้งใบตามมูลค่ | N | N | N | N | N | N | Y | N | N | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 29 |  |  |  |  | 715 | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ส่วนลดเปอร์เซ็นทั้งใบตามม | release | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ส่วนลดมูลค่าทั้งใบตามมูลค | N | N | N | N | N | N | N | Y | N | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 30 |  |  |  |  | 716 | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่ | release | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ส่วนลดมูลค่าทั้งใบตามมูลค่า | N | N | N | N | N | N | N | N | Y | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 31 |  |  |  |  | 717 | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ส่วนลดเปอร์เซ็นทั้งใบตามมูลค | release | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ส่วนลดมูลค่าทั้งใบตามมูลค่า | N | N | N | N | N | N | N | N | N | Y | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 32 |  |  |  |  | 718 | ส่วนลดมูลค่าทั้งใบตามจำนวน และ ราคาตามมูลค่า | release | ส่วนลดมูลค่าทั้งใบตามจำนวน และ ราคาตามมูลค่า | Y | N | N | N | N | Y | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 33 |  |  |  |  | 719 | ส่วนลดมูลค่าทั้งใบตามมูลค่า และ ราคาตามมูลค่า | release | ส่วนลดมูลค่าทั้งใบตามมูลค่า และ ราคาตามมูลค่า | N | Y | N | N | N | Y | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 34 |  |  |  |  | 720 | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน และ ราคาตามมูลค่า | release | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน และ ราคาตามมูลค่า | N | N | Y | N | N | Y | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 35 |  |  |  |  | 721 | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน และ ราคาตามมูลค่า | release | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน และ ราคาตามมูลค่า | N | N | N | Y | N | Y | N | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 36 |  |  |  |  | 722 | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า และ ราคาตามมูลค่า | release | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า และ ราคาตามมูลค่า | N | N | N | N | N | Y | N | N | N | N | N | N | N | Y | 0 |  |  | 1 | GGW | GGW  |
| 37 |  |  |  |  | 723 | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ราคาตามมูลค่า | release | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน และ ราคาตามมูลค่า | N | N | N | N | N | Y | Y | N | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 38 |  |  |  |  | 724 | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ราคาตามมูลค่า | release | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า และ ราคาตามมูลค่า | N | N | N | N | N | Y | N | Y | N | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 39 |  |  |  |  | 725 | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ราคาตามมูลค่า | release | ส่วนลดมูลค่ารายการย่อยตามจำนวน และ ราคาตามมูลค่า | N | N | N | N | N | Y | N | N | Y | N | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 40 |  |  |  |  | 726 | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ราคาตามมูลค่า | release | ส่วนลดมูลค่ารายการย่อยตามมูลค่า และ ราคาตามมูลค่า | N | N | N | N | N | Y | N | N | N | Y | N | N | N | N | 0 |  |  | 1 | GGW | GGW  |
| 41 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | N | N | N | N | N | N | N | N | N | N | N | N | N | N | 1001800002 | AG02 | Promotion Item Discount | 1 | GGW | GGW  |
| 42 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | Y | N | N | N | N | N | N | N | N | N | N | N | N | N | 1001800013 | AA233AA | AA233AA | 1 | GGW | GGW  |

(42 แถว)

## `promotioncreditcardpromotioncreditcard`

| ID | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | INTEREST_CUSTOMER | INTEREST_SHOP | INSTALLMENT_MONTH | MIN_CREDITCARD_SWIPE | STARTDATE | ENDDATE | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 |  |  |  |  | AA233AA | AA233AA | release | 0.00000 | 0.00000 | 0 | 0.00000 | 2026-09-23 | 2026-09-23 |  | 1 | GGW | GGW  |

(1 แถว)

