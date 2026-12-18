# ค่าตั้งค่า (config data) — SD

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `agreementgroupagreementgroup`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | AGREEMENTTYPEID | AGREEMENTTYPECODE | AGREEMENTTYPENAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1001800001 |  |  |  |  | AG01 | Promotion Price | release | ราคาขายตามโปรโมชั่น | 1001800002 | AT01 | Promotion Price | 1 | GGW | GGW  |
| 1001800002 |  |  |  |  | AG02 | Promotion Item Discount | release | ส่วนลดรายการตามโปรโมชั่น | 1001800003 | AT02 | Promotion Discount | 1 | GGW | GGW  |
| 1001800003 |  |  |  |  | AG03 | Promotion Total Discount | release | ส่วนลดรวมตามโปรโมชั่น | 1001800003 | AT02 | Promotion Discount | 1 | GGW | GGW  |
| 1001800004 |  |  |  |  | AG04 | Rebate Promotion | release | คะแนนสะสมตามโปรโมชั่น | 1001800004 | AT03 | Rebate | 1 | GGW | GGW  |
| 1001800006 |  |  |  |  | AG05 | GP SellOut | release | GP SellOut | 1001800003 | AT02 | Promotion Discount | 1 | GGW | GGW  |
| 1001800009 |  |  |  |  | AG07 | Rebate Redeempoint | release | สะสมแต้ม | 1001800004 | AT03 | Rebate | 1 | GGW | GGW  |
| 1001800010 |  |  |  |  | AG06 | Rebate Gainpoint | release | สะสมแต้ม | 1001800004 | AT03 | Rebate | 1 | GGW | GGW  |
| 1001800011 |  |  |  |  | AG137 | AG137 | release | AG137 | 1001800002 | AT01 | Promotion Price | 1 | GGW | GGW  |
| 1001800012 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1001800006 | ERP233 | ERP233 | 1 | GGW | GGW  |
| 1001800013 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1001800007 | AA233AA | AA233AA | 1 | GGW | GGW  |

(10 แถว)

## `agreementgroupagreementgroupsequenceitem`

| AGREEMENTGROUPID | DETAILORDERNO | REMARK | AGREEMENTMASTERID | AGREEMENTMASTERCODE | AGREEMENTMASTERNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 1001800004 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800004 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800003 | 2000 |  | 78800019 | 19 PartnerView | PartnerView | 0000-00-00 00:00:00  |
| 1001800003 | 1900 |  | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 0000-00-00 00:00:00  |
| 1001800003 | 1800 |  | 78800001 | AM02 | MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 1700 |  | 78800002 | AM01 | Material | 0000-00-00 00:00:00  |
| 1001800003 | 1600 |  | 78800003 | AM03 | MaterialGroup | 0000-00-00 00:00:00  |
| 1001800003 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 0000-00-00 00:00:00  |
| 1001800003 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 0000-00-00 00:00:00  |
| 1001800003 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 0000-00-00 00:00:00  |
| 1001800003 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 0000-00-00 00:00:00  |
| 1001800003 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 0000-00-00 00:00:00  |
| 1001800003 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 0000-00-00 00:00:00  |
| 1001800003 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800003 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800003 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800002 | 2000 |  | 78800019 | 19 PartnerView | PartnerView | 0000-00-00 00:00:00  |
| 1001800002 | 1900 |  | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 0000-00-00 00:00:00  |
| 1001800002 | 1800 |  | 78800001 | AM02 | MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 1600 |  | 78800003 | AM03 | MaterialGroup | 0000-00-00 00:00:00  |
| 1001800002 | 1700 |  | 78800002 | AM01 | Material | 0000-00-00 00:00:00  |
| 1001800002 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 0000-00-00 00:00:00  |
| 1001800002 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 0000-00-00 00:00:00  |
| 1001800002 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 0000-00-00 00:00:00  |
| 1001800002 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 0000-00-00 00:00:00  |
| 1001800002 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 0000-00-00 00:00:00  |
| 1001800002 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 0000-00-00 00:00:00  |
| 1001800002 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800002 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800002 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800001 | 2000 |  | 78800019 | 19 PartnerView | PartnerView | 0000-00-00 00:00:00  |
| 1001800001 | 1900 |  | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 0000-00-00 00:00:00  |
| 1001800001 | 1800 |  | 78800001 | AM02 | MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 1600 |  | 78800003 | AM03 | MaterialGroup | 0000-00-00 00:00:00  |
| 1001800001 | 1700 |  | 78800002 | AM01 | Material | 0000-00-00 00:00:00  |
| 1001800001 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 0000-00-00 00:00:00  |
| 1001800001 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 0000-00-00 00:00:00  |
| 1001800001 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 0000-00-00 00:00:00  |
| 1001800001 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 0000-00-00 00:00:00  |
| 1001800001 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 0000-00-00 00:00:00  |
| 1001800001 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 0000-00-00 00:00:00  |
| 1001800001 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800001 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800001 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 0000-00-00 00:00:00  |
| 1001800004 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 0000-00-00 00:00:00  |
| 1001800004 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 0000-00-00 00:00:00  |
| 1001800004 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 0000-00-00 00:00:00  |
| 1001800004 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 0000-00-00 00:00:00  |
| 1001800004 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 0000-00-00 00:00:00  |
| 1001800004 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 0000-00-00 00:00:00  |
| 1001800004 | 1600 |  | 78800003 | AM03 | MaterialGroup | 0000-00-00 00:00:00  |
| 1001800004 | 1700 |  | 78800002 | AM01 | Material | 0000-00-00 00:00:00  |
| 1001800004 | 1800 |  | 78800001 | AM02 | MaterialView | 0000-00-00 00:00:00  |
| 1001800004 | 1900 |  | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 0000-00-00 00:00:00  |
| 1001800004 | 2000 |  | 78800019 | 19 PartnerView | PartnerView | 0000-00-00 00:00:00  |
| 1001800006 | 1600 |  | 78800003 | AM03 | MaterialGroup | 0000-00-00 00:00:00  |
| 1001800006 | 1700 |  | 78800002 | AM01 | Material | 0000-00-00 00:00:00  |
| 1001800006 | 1800 |  | 78800001 | AM02 | MaterialView | 0000-00-00 00:00:00  |

(83 แถว)

## `agreementmasteragreementmaster`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | SPECIALCONDITION_CHECK | CONDITIONMASTERID | CONDITIONMASTERCODE | CONDITIONMASTERNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78800001 |  |  |  |  | AM02 | MaterialView | release |  | Y | 78800001 | 01 MaterialView | MaterialView | 1 | GGW | GGW  |
| 78800002 |  |  |  |  | AM01 | Material | release |  | Y | 78800002 | 02 Material | Material | 1 | GGW | GGW  |
| 78800003 |  |  |  |  | AM03 | MaterialGroup | release |  | Y | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 1 | GGW | GGW  |
| 78800004 |  |  | remove |  | 04 Branch / Material | Branch / Material | block |  | Y | 78800004 | 04 Branch / Material | Branch / Material | 1 | GGW | GGW  |
| 78800005 |  |  | remove |  | 05 Outlet / MaterialView | Outlet / MaterialView | block |  | Y | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 1 | GGW | GGW  |
| 78800006 |  |  | remove |  | 06 Outlet / Material | Outlet / Material | block |  | Y | 78800006 | 06 Outlet / Material | Outlet / Material | 1 | GGW | GGW  |
| 78800007 |  |  | remove |  | 07 PartnerView / MaterialView | PartnerView / MaterialView | block |  | Y | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 1 | GGW | GGW  |
| 78800008 |  |  | remove |  | 08 PartnerView / Material | PartnerView / Material | block |  | Y | 78800008 | 08 PartnerView / Material | PartnerView / Material | 1 | GGW | GGW  |
| 78800009 |  |  | remove |  | 09 Partner / MaterialView | Partner / MaterialView | block |  | Y | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 1 | GGW | GGW  |
| 78800010 |  |  | remove |  | 10 Partner / Material | Partner / Material | block |  | Y | 78800010 | 10 Partner / Material | Partner / Material | 1 | GGW | GGW  |
| 78800011 |  |  | remove |  | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | block |  | Y | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 1 | GGW | GGW  |
| 78800012 |  |  | remove |  | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | block |  | Y | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 1 | GGW | GGW  |
| 78800013 |  |  | remove |  | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | block |  | Y | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 1 | GGW | GGW  |
| 78800014 |  |  | remove |  | 14 Partner / Branch / Material | Partner / Branch / Material | block |  | Y | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 1 | GGW | GGW  |
| 78800015 |  |  | remove |  | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | block |  | Y | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 1 | GGW | GGW  |
| 78800016 |  |  | remove |  | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | block |  | Y | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 1 | GGW | GGW  |
| 78800017 |  |  | remove |  | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | block |  | Y | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 1 | GGW | GGW  |
| 78800018 |  |  | remove |  | 18 Partner / Outlet / Material | Partner / Outlet / Material | block |  | Y | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 1 | GGW | GGW  |
| 78800019 |  |  | remove |  | 19 PartnerView | PartnerView | block |  | Y | 78800019 | 19 PartnerView | PartnerView | 1 | GGW | GGW  |
| 78800020 |  |  | remove |  | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | block |  | Y | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 1 | GGW | GGW  |
| 78800021 |  |  |  |  | AM137 | AM137 | release | AM137 | Y | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 1 | GGW | GGW  |
| 78800022 |  |  |  |  | ERP233 | ERP233 | release |  | N | 78800004 | 04 Branch / Material | Branch / Material | 1 | GGW | GGW  |
| 78800023 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | Y | 78800029 | AA233AA | AA233AA | 1 | GGW | GGW  |

(23 แถว)

## `agreementprocedureagreementprocedure`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1001900002 |  |  |  |  | AGP01 | POS_Price_Promotion | release | ราคาขายและส่วนลดจากโปรโมชั่น | 1 | GGW | GGW  |
| 1001900003 |  |  |  |  | AGP02 | POS_Discount_Promotion | release | ส่วนลดรายการจากโปรโมชั่น | 1 | GGW | GGW  |
| 1001900004 |  |  |  |  | AGP03 | Pos_All_Promotion | release | ราคาขายและส่วนลดจากโปรโมชั่น | 1 | GGW | GGW  |
| 1001900005 |  |  |  |  | AGP04 | Rebate | release | คะแนนสะสมจากโปรโมชั่น | 1 | GGW | GGW  |
| 1001900006 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1 | GGW | GGW  |
| 1001900007 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(6 แถว)

## `agreementprocedureagreementprocedurecalculationtypeitem`

| AGREEMENTPROCEDUREID | DETAILORDERNO | FIELD_NAME | REMARK | AGREEMENTGROUPID | AGREEMENTGROUPCODE | AGREEMENTGROUPNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|
| 1001900002 | 100 | price_per_unit |  | 1001800001 | AG01 | Promotion Price | 0000-00-00 00:00:00  |
| 1001900003 | 100 | discount_value |  | 1001800002 | AG02 | Promotion Item Discount | 0000-00-00 00:00:00  |
| 1001900004 | 100 | price_per_unit |  | 1001800001 | AG01 | Promotion Price | 0000-00-00 00:00:00  |
| 1001900005 | 100 | gain_point |  | 1001800004 | AG04 | Rebate Promotion | 0000-00-00 00:00:00  |
| 1001900002 | 200 | extra_discount_value |  | 1001800003 | AG03 | Promotion Total Discount | 0000-00-00 00:00:00  |
| 1001900002 | 300 | gain_point |  | 1001800004 | AG04 | Rebate Promotion | 0000-00-00 00:00:00  |
| 1001900003 | 200 | extra_discount_value |  | 1001800003 | AG03 | Promotion Total Discount | 0000-00-00 00:00:00  |
| 1001900003 | 300 | gain_point |  | 1001800004 | AG04 | Rebate Promotion | 0000-00-00 00:00:00  |
| 1001900004 | 200 | discount_value |  | 1001800002 | AG02 | Promotion Item Discount | 0000-00-00 00:00:00  |
| 1001900004 | 300 | extra_discount_value |  | 1001800003 | AG03 | Promotion Total Discount | 0000-00-00 00:00:00  |
| 1001900004 | 400 | gain_point |  | 1001800004 | AG04 | Rebate Promotion | 0000-00-00 00:00:00  |
| 1001900007 | 100 | AA233AA | AA233AA | 1001800013 | AA233AA | AA233AA | 2026-09-23 14:26:37  |

(12 แถว)

## `agreementtypeagreementtype`

| id | CODE | NAME | TXTYPE | USAGESTATUS | REMOVESTATUS | STATUS | LOCKSTATUS | DESCRIPTION | CALCULATION_TYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1001800002 | AT01 | Promotion Price |  | release |  |  |  | ราคาขายตามโปรโมชั่น | promotion | 1 | GGW | GGW  |
| 1001800003 | AT02 | Promotion Discount |  | release |  |  |  | ส่วนลดตามโปรโมชั่น | promotion | 1 | GGW | GGW  |
| 1001800004 | AT03 | Rebate |  | release |  |  |  | คะแนนสะสมตามโปรโมชั่น | rebate | 1 | GGW | GGW  |
| 1001800005 | AT137 | AT137 |  | release |  |  |  | AT137 | promotion | 1 | GGW | GGW  |
| 1001800006 | ERP233 | ERP233 |  | release |  |  |  | ERP233 | promotion | 1 | GGW | GGW  |
| 1001800007 | AA233AA | AA233AA |  | release |  |  |  | AA233AA | promotion | 1 | GGW | GGW  |

(6 แถว)

## `conditiondataconditiondata`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | HAVE_VALID_TO | VALID_TO | BRANCHID | BRANCHCODE | BRANCHNAME | CONDITIONTYPEID | CONDITIONTYPECODE | CONDITIONTYPENAME | CONDITIONGROUPID | CONDITIONGROUPCODE | CONDITIONGROUPNAME | DISTRIBUTIONCHANNELID | DISTRIBUTIONCHANNELCODE | DISTRIBUTIONCHANNELNAME | SALEORGANIZATIONID | SALEORGANIZATIONCODE | SALEORGANIZATIONNAME | CONDITIONMASTERID | CONDITIONMASTERCODE | CONDITIONMASTERNAME | PURCHASEGROUPID | PURCHASEGROUPCODE | OUTLETCODE | PURCHASEGROUPNAME | OUTLETID | OUTLETNAME | DIVISIONCODE | DIVISIONID | DIVISIONNAME | CHECK_BRANCH | CHECK_BUSINESSPARTNER | CALCULATION_TYPE | CHECK_OUTLET | UOMID | UOMNAME | CHECK_CONDITION | UOMCODE | FIX_DISCOUNT | VAT_TYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2033870 |  |  |  |  | GainPointPos | สะสมแต้มแบบไม่ระบุสินค้า pos | release |  | 2023-12-16 | N | 2023-12-16 | 0 |  |  | 78600009 | CT09 | Point Rebate | 78700011 | CG010 | Gainpoint Rebate | 0 |  |  | 0 |  |  | 78800027 | 00AllMaterial | AllMaterial | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | N | SA4-24 | F | 0 | 1 | GGW | GGW  |
| 2033871 |  |  |  |  | RedeemPointPos | ใช้แต้มแบบไม่ระบุสินค้า pos | release |  | 2023-12-16 | N | 2023-12-16 | 0 |  |  | 78600009 | CT09 | Point Rebate | 78700012 | CG011 | RedeemPoint Rebate | 0 |  |  | 0 |  |  | 78800027 | 00AllMaterial | AllMaterial | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | N | SA4-24 | F | 0 | 1 | GGW | GGW  |
| 2033872 |  |  |  |  | J17313223408690-SellPrice | J17313223408690-SellPrice | release |  | 2024-01-15 | N | 2024-01-15 | 0 |  |  | 78600001 | CT01 | Pricing | 78700002 | CG02 | Sell_Price | 0 |  |  | 0 |  |  | 78800002 | 02 Material | Material | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | N | SA4-24 | F | 1 | 1 | GGW | GGW  |
| 2033873 |  |  |  |  | J17313223408690-PurchasePrice | J17313223408690-PurchasePrice | release |  | 2024-01-15 | N | 2024-01-15 | 0 |  |  | 78600004 | CT04 | Purchaseprice | 78700007 | CG07 | Purchase_Price | 0 |  |  | 0 |  |  | 78800002 | 02 Material | Material | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | N | SA4-24 | F | 1 | 1 | GGW | GGW  |
| 2033874 |  |  |  |  | Consign-CDS | Jew_Central_Consignment | release |  | 2024-01-15 | N | 2024-01-15 | 0 |  |  | 78600002 | CT02 | Discount | 78700005 | CG05 | Consignment_GP | 0 |  |  | 0 |  |  | 78800021 | 21 Partner / MaterialGroup | Partner / MaterialGroup | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | P | SA4-24 | P | 1 | 1 | GGW | GGW  |
| 2033875 |  |  |  |  | CD137 | CD137 | release | CD137 | 1483-04-24 | N | 1483-04-24 | 0 |  |  | 0 | CTTEST137 | CTTEST137 | 0 | CG137 | CG137 | 0 |  |  | 0 |  |  | 0 | CDTM137 | CDTM137 | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 312 | BG | N | BG | F | 0 | 1 | GGW | GGW  |
| 2033876 |  |  |  |  | consign | consign | release |  | 2026-05-27 | N | 2026-05-27 | 0 |  |  | 78600002 | CT02 | Discount | 78700005 | CG05 | Consignment_GP | 0 |  |  | 0 |  |  | 78800002 | 02 Material | Material | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | P | SA4-24 | P | 1 | 1 | GGW | GGW  |
| 2033877 |  |  |  |  | consign-01 | consign | release |  | 2024-01-15 | N | 2024-01-15 | 0 |  |  | 78600001 | CT01 | Pricing | 78700002 | CG02 | Sell_Price | 0 |  |  | 0 |  |  | 78800002 | 02 Material | Material | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 256 | ชิ้น | N | SA4-24 | F | 1 | 1 | GGW | GGW  |
| 2033878 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 2026-09-23 | N | 2026-09-23 | 0 |  |  | 78600011 | AA233AA | AA233AA | 78700014 | AA233AA | AA233AA | 0 |  |  | 0 |  |  | 78800029 | AA233AA | AA233AA | 0 |  |  |  | 0 |  |  | 0 |  | N | N | fix | N | 0 |  | N |  | F | 0 | 1 | GGW | GGW  |

(9 แถว)

## `conditiondataconditiondatabusinesspartneritem`

| CONDITIONDATAID | DETAILORDERNO | DESCRIPTION | BUSINESSPARTNERVIEWID | BUSINESSPARTNERVIEWCODE | BUSINESSPARTNERVIEWNAME | BUSINESSPARTNERID | BUSINESSPARTNERCODE | BUSINESSPARTNERNAME | CUSTOMERGROUPID | CUSTOMERGROUPCODE | CUSTOMERGROUPNAME
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2033874 | 300 |  | 0 |  |  | 1003146 | S000 | บริษัท เอ บี ซี จำกัด สำนักงานใหญ่ | 0 |  |   |
| 2033874 | 100 |  | 0 |  |  | 1004666 | 1004666 | เฮียทดสอบ | 0 |  |   |
| 2033874 | 200 |  | 0 |  |  | 1004679 | GS_0000008 | ศุภชัย ใจกล้า | 0 |  |   |
| 2033878 | 100 |  | 4 | AA233AA | AA233AA | 1004708 | BP001 | ซื้อขายเสื้อผ้า (จดภาษี) | 1000084 | AA233AA | AA233AA  |

(4 แถว)

## `conditiondataconditiondatapriceitem`

| CONDITIONDATAID | DETAILORDERNO | INITIAL_VALUE | MATERIALVIEWID | MATERIALVIEWCODE | MATERIALVIEWNAME | MATERIALNAME | MATERIALID | MATERIALCODE | SCALE_BASE_VALUE | PERCENT | FIX_AMOUNT | REFERENCE_CODE | BASE_VALUE_MAX | SPECIAL_CONDITIONNAME | CONDITION_INITIAL2 | CONDITION_FUNCTION | SPECIAL_CONDITIONID | CONDITION_VALUE_MAX | CONDITION_VALUE_MIN | BASE_VALUE_MIN | SPECIAL_CONDITIONCODE | CONDITION_INITIAL1 | MATERIALGROUPNAME | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALTYPENAME | MATERIALTYPEID | MATERIALTYPECODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2033871 | 100 | price_per_unit | 0 |  |  |  | 0 |  | item_quantity | 0.00000 | 100.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |
| 2033872 | 100 | price_per_unit | 0 |  |  | แหวนเพชร mai | 1696195 | J17313223408690 | item_quantity | 0.00000 | 50000.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |
| 2033873 | 100 | price_per_unit | 0 |  |  | แหวนเพชร mai | 1696195 | J17313223408690 | item_quantity | 0.00000 | 1000.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |
| 2033870 | 100 | price_per_unit | 0 |  |  | แหวนเพชร mai | 0 |  | item_quantity | 0.00000 | 50.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |
| 2033874 | 100 | price_per_unit | 0 |  |  | แหวนเพชร mai | 1696195 | J17313223408690 | item_quantity | 0.00000 | 1000.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |
| 2033877 | 100 | price_per_unit | 0 |  |  | ทองรูปพรรณ 96.5% | 1696205 | 965-01 | item_quantity | 0.00000 | 50000.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  |  | 0 |   |

(6 แถว)

## `conditiondataconditiondatadiscountitem`

| CONDITIONDATAID | DETAILORDERNO | INITIAL_VALUE | MATERIALVIEWID | MATERIALVIEWCODE | MATERIALVIEWNAME | MATERIALNAME | MATERIALID | MATERIALCODE | SCALE_BASE_VALUE | PERCENT | FIX_AMOUNT | REFERENCE_CODE | BASE_VALUE_MAX | SPECIAL_CONDITIONNAME | CONDITION_INITIAL2 | CONDITION_FUNCTION | SPECIAL_CONDITIONID | CONDITION_VALUE_MAX | CONDITION_VALUE_MIN | BASE_VALUE_MIN | SPECIAL_CONDITIONCODE | CONDITION_INITIAL1 | MATERIALGROUPNAME | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALTYPEID | MATERIALTYPECODE | MATERIALTYPENAME
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2033874 | 100 | amount | 0 |  |  |  | 0 |  | item_quantity | 0.00000 | 12.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | tag_price | สร้อยข้อมือจิวเวลรี่ | 1001913 | GMG01-001 | 0 |  |   |
| 2033874 | 200 | amount | 0 |  |  |  | 0 |  | item_quantity | 0.00000 | 12.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | tag_price | สร้อยข้อมือทอง 96.5 | 1001919 | GMG36-001 | 0 |  |   |
| 2033874 | 300 | amount | 0 |  |  |  | 0 |  | item_quantity | 0.00000 | 12.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | tag_price | กำไลทอง 96.5 | 1001920 | GMG36-002 | 0 |  |   |
| 2033874 | 400 | amount | 0 |  |  |  | 0 |  | item_quantity | 0.00000 | 12.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | tag_price | สร้อยคอทอง 96.5 | 1001921 | GMG36-003 | 0 |  |   |
| 2033876 | 100 | amount | 0 |  |  | ทองรูปพรรณ 96.5% | 1696205 | 965-01 | item_quantity | 0.00000 | 12.00000 |  | 0.00000 |  | price_per_unit | DP | 0 | 0.00000 | 0.00000 | 0.00000 |  | price_per_unit |  | 0 |  | 0 |  |   |

(5 แถว)

## `conditiongroupconditiongroup`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | CONDITIONTYPEID | CONDITIONTYPECODE | CONDITIONTYPENAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78700001 |  |  |  |  | CG01 | PriceTag | release | ราคาป้าย | 78600001 | CT01 | Pricing | 1 | GGW | GGW  |
| 78700002 |  |  |  |  | CG02 | Sell_Price | release | ราคาขายสินค้า | 78600001 | CT01 | Pricing | 1 | GGW | GGW  |
| 78700003 |  |  |  |  | CG03 | Consigment_Price | release | ราคาขาย Consignment | 78600001 | CT01 | Pricing | 1 | GGW | GGW  |
| 78700004 |  |  |  |  | CG04 | Sell_Discount | release | Net Price | 78600002 | CT02 | Discount | 1 | GGW | GGW  |
| 78700005 |  |  |  |  | CG05 | Consignment_GP | release | ส่วนลด GP | 78600002 | CT02 | Discount | 1 | GGW | GGW  |
| 78700006 |  |  |  |  | CG06 | Consignment_NetPrice | release | Net Price | 78600001 | CT01 | Pricing | 1 | GGW | GGW  |
| 78700007 |  |  |  |  | CG07 | Purchase_Price | release |  | 78600004 | CT04 | Purchaseprice | 1 | GGW | GGW  |
| 78700009 |  |  |  |  | CG08 | Production_Cost | release | ต้นทุนการผลิต | 78600007 | CT07 | Production_Cost | 1 | GGW | GGW  |
| 78700010 |  |  |  |  | CG09 | Gold_Redemption_Price | release | ราคารับซื้อคืนทองคำ | 78600008 | CT08 | Gold_Redemption_Price | 1 | GGW | GGW  |
| 78700011 |  |  |  |  | CG010 | Gainpoint Rebate | release | คำนวณยอดสะสมแต้ม | 78600009 | CT09 | Point Rebate | 1 | GGW | GGW  |
| 78700012 |  |  |  |  | CG011 | RedeemPoint Rebate | release | คำนวณใช้คะแนน | 78600009 | CT09 | Point Rebate | 1 | GGW | GGW  |
| 78700013 |  |  |  |  | CG137 | CG137 | release | CG137 | 78600001 | CT01 | Pricing | 1 | GGW | GGW  |
| 78700014 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 78600011 | AA233AA | AA233AA | 1 | GGW | GGW  |

(13 แถว)

## `conditiongroupconditiongroupsequenceitem`

| CONDITIONGROUPID | DETAILORDERNO | REMARK | CONDITIONMASTERID | CONDITIONMASTERCODE | CONDITIONMASTERNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 78700003 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 78700005 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 2026-05-27 16:44:04  |
| 78700003 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 0000-00-00 00:00:00  |
| 78700003 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 0000-00-00 00:00:00  |
| 78700003 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 0000-00-00 00:00:00  |
| 78700003 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 0000-00-00 00:00:00  |
| 78700003 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 0000-00-00 00:00:00  |
| 78700003 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 0000-00-00 00:00:00  |
| 78700003 | 1600 |  | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 1700 |  | 78800002 | 02 Material | Material | 0000-00-00 00:00:00  |
| 78700003 | 1800 |  | 78800001 | 01 MaterialView | MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 1900 |  | 78800019 | 19 PartnerView | PartnerView | 0000-00-00 00:00:00  |
| 78700003 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 0000-00-00 00:00:00  |
| 78700003 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 0000-00-00 00:00:00  |
| 78700003 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 0000-00-00 00:00:00  |
| 78700002 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 2017-11-23 19:15:16  |
| 78700001 | 1800 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2017-08-29 12:42:16  |
| 78700001 | 1900 |  | 78800002 | 02 Material | Material | 2017-08-29 12:42:16  |
| 78700005 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2026-05-27 16:44:04  |
| 78700005 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 2026-05-27 16:44:04  |
| 78700005 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 2026-05-27 16:44:04  |
| 78700001 | 1700 |  | 78800010 | 10 Partner / Material | Partner / Material | 2017-08-29 12:42:16  |
| 78700004 | 1800 |  | 78800002 | 02 Material | Material | 2017-08-11 12:13:05  |
| 78700005 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 2026-05-27 16:44:04  |
| 78700002 | 1700 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2017-11-23 19:15:16  |
| 78700002 | 1600 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2017-11-23 19:15:16  |
| 78700004 | 1500 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2017-08-11 12:13:05  |
| 78700004 | 1400 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2017-08-11 12:13:05  |
| 78700004 | 1300 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 2017-08-11 12:13:05  |
| 78700004 | 1200 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2017-08-11 12:13:05  |
| 78700006 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 2016-11-14 14:11:05  |
| 78700006 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 2016-11-14 14:11:05  |
| 78700006 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 2016-11-14 14:11:05  |
| 78700006 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 2016-11-14 14:11:05  |
| 78700006 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 2016-11-14 14:11:05  |
| 78700006 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2016-11-14 14:11:05  |
| 78700006 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2016-11-14 14:11:05  |
| 78700006 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 2016-11-14 14:11:05  |
| 78700006 | 1600 |  | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 1700 |  | 78800002 | 02 Material | Material | 2016-11-14 14:11:05  |
| 78700006 | 1800 |  | 78800001 | 01 MaterialView | MaterialView | 2016-11-14 14:11:05  |
| 78700006 | 1900 |  | 78800019 | 19 PartnerView | PartnerView | 2016-11-14 14:11:05  |
| 78700005 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2026-05-27 16:44:04  |
| 78700005 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2026-05-27 16:44:04  |
| 78700007 | 1700 |  | 78800002 | 02 Material | Material | 2017-08-02 17:13:14  |
| 78700002 | 1800 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2017-11-23 19:15:16  |
| 78700002 | 1900 |  | 78800002 | 02 Material | Material | 2017-11-23 19:15:16  |
| 78700009 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 2019-07-15 16:14:59  |
| 78700009 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 2019-07-15 16:14:59  |
| 78700009 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 2019-07-15 16:14:59  |
| 78700009 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 2019-07-15 16:14:59  |
| 78700009 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 2019-07-15 16:14:59  |
| 78700009 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2019-07-15 16:14:59  |
| 78700009 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2019-07-15 16:14:59  |
| 78700009 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 2019-07-15 16:14:59  |
| 78700009 | 1600 |  | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 2019-07-15 16:14:59  |
| 78700009 | 1700 |  | 78800002 | 02 Material | Material | 2019-07-15 16:14:59  |
| 78700009 | 1800 |  | 78800001 | 01 MaterialView | MaterialView | 2019-07-15 16:14:59  |
| 78700010 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 2021-09-30 17:52:26  |
| 78700010 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 2021-09-30 17:52:26  |
| 78700010 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 500 |  | 78800014 | 14 Partner / Branch / Material | Partner / Branch / Material | 2021-09-30 17:52:26  |
| 78700010 | 600 |  | 78800013 | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 700 |  | 78800012 | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | 2021-09-30 17:52:26  |
| 78700010 | 800 |  | 78800011 | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 900 |  | 78800010 | 10 Partner / Material | Partner / Material | 2021-09-30 17:52:26  |
| 78700010 | 1000 |  | 78800009 | 09 Partner / MaterialView | Partner / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 1100 |  | 78800008 | 08 PartnerView / Material | PartnerView / Material | 2021-09-30 17:52:26  |
| 78700010 | 1200 |  | 78800007 | 07 PartnerView / MaterialView | PartnerView / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 1300 |  | 78800006 | 06 Outlet / Material | Outlet / Material | 2021-09-30 17:52:26  |
| 78700010 | 1400 |  | 78800005 | 05 Outlet / MaterialView | Outlet / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 2021-09-30 17:52:26  |
| 78700010 | 1600 |  | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 2021-09-30 17:52:26  |
| 78700010 | 1700 |  | 78800002 | 02 Material | Material | 2021-09-30 17:52:26  |
| 78700010 | 1800 |  | 78800001 | 01 MaterialView | MaterialView | 2021-09-30 17:52:26  |
| 78700012 | 300 |  | 78800001 | 01 MaterialView | MaterialView | 2023-12-20 11:29:03  |
| 78700012 | 200 |  | 78800002 | 02 Material | Material | 2023-12-20 11:29:03  |
| 78700012 | 100 |  | 78800027 | 00AllMaterial | AllMaterial | 2023-12-20 11:29:03  |
| 78700011 | 100 |  | 78800027 | 00AllMaterial | AllMaterial | 2023-12-20 11:26:46  |
| 78700011 | 200 |  | 78800002 | 02 Material | Material | 2023-12-20 11:26:46  |
| 78700011 | 300 |  | 78800001 | 01 MaterialView | MaterialView | 2023-12-20 11:26:46  |
| 78700005 | 400 |  | 78800015 | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 300 |  | 78800016 | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | 2026-05-27 16:44:04  |
| 78700005 | 200 |  | 78800017 | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 100 |  | 78800018 | 18 Partner / Outlet / Material | Partner / Outlet / Material | 2026-05-27 16:44:04  |
| 78700005 | 1500 |  | 78800004 | 04 Branch / Material | Branch / Material | 2026-05-27 16:44:04  |
| 78700005 | 1600 |  | 78800003 | 03 Branch / MaterialView | Branch / MaterialView | 2026-05-27 16:44:04  |
| 78700005 | 1900 |  | 78800020 | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | 2026-05-27 16:44:04  |
| 78700005 | 2000 |  | 78800019 | 19 PartnerView | PartnerView | 2026-05-27 16:44:04  |
| 78700005 | 2100 |  | 78800021 | 21 Partner / MaterialGroup | Partner / MaterialGroup | 2026-05-27 16:44:04  |
| 78700005 | 2200 |  | 78800002 | 02 Material | Material | 2026-05-27 16:44:04  |
| 78700014 | 100 |  | 78800029 | AA233AA | AA233AA | 2026-09-23 12:56:39  |

(115 แถว)

## `conditionmasterconditionmaster`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSPARTNERVIEW_CHECK | MATERIAL_CHECK | OUTLET_CHECK | BRANCH_CHECK | MATERIALVIEW_CHECK | BUSINESSPARTNER_CHECK | MATERIALGROUP_CHECK | CUSTOMERGROUP_CHECK | STORAGELOCATION_CHECK | MATERIALTYPE_CHECK | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78800001 |  |  |  |  | 01 MaterialView | MaterialView | release |  | N | N | N | N | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800002 |  |  |  |  | 02 Material | Material | release |  | N | Y | N | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800003 |  |  |  |  | 03 Branch / MaterialView | Branch / MaterialView | release |  | N | N | N | Y | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800004 |  |  |  |  | 04 Branch / Material | Branch / Material | release |  | N | Y | N | Y | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800005 |  |  |  |  | 05 Outlet / MaterialView | Outlet / MaterialView | release |  | N | N | N | Y | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800006 |  |  |  |  | 06 Outlet / Material | Outlet / Material | release |  | N | Y | Y | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800007 |  |  |  |  | 07 PartnerView / MaterialView | PartnerView / MaterialView | release |  | Y | N | N | N | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800008 |  |  |  |  | 08 PartnerView / Material | PartnerView / Material | release |  | Y | Y | N | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800009 |  |  |  |  | 09 Partner / MaterialView | Partner / MaterialView | release |  | N | N | N | N | Y | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800010 |  |  |  |  | 10 Partner / Material | Partner / Material | release |  | N | Y | N | N | N | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800011 |  |  |  |  | 11 PartnerView / Branch / MaterialView | PartnerView / Branch / MaterialView | release |  | Y | N | N | Y | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800012 |  |  |  |  | 12 PartnerView / Branch / Material | PartnerView / Branch / Material | release |  | Y | Y | N | Y | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800013 |  |  |  |  | 13 Partner / Branch / MaterialView | Partner / Branch / MaterialView | release |  | N | N | N | Y | Y | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800014 |  |  |  |  | 14 Partner / Branch / Material | Partner / Branch / Material | release |  | N | Y | N | Y | N | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800015 |  |  |  |  | 15 PartnerView / Outlet / MaterialView | PartnerView / Outlet / MaterialView | release |  | Y | N | Y | N | Y | N | N | N | N | N | 1 | GGW | GGW  |
| 78800016 |  |  |  |  | 16 PartnerView / Outlet / Material | PartnerView / Outlet / Material | release |  | Y | Y | Y | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800017 |  |  |  |  | 17 Partner / Outlet / MaterialView | Partner / Outlet / MaterialView | release |  | N | N | Y | N | Y | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800018 |  |  |  |  | 18 Partner / Outlet / Material | Partner / Outlet / Material | release |  | N | Y | Y | N | N | Y | N | N | N | N | 1 | GGW | GGW  |
| 78800019 |  |  |  |  | 19 PartnerView | PartnerView | release |  | Y | N | N | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800020 |  |  |  |  | 20 PartnerView / MaterialGroup | PartnerView / MaterialGroup | release |  | Y | N | N | N | N | N | Y | N | N | N | 1 | GGW | GGW  |
| 78800021 |  |  |  |  | 21 Partner / MaterialGroup | Partner / MaterialGroup | release |  | N | N | N | N | N | Y | Y | N | N | N | 1 | GGW | GGW  |
| 78800022 |  |  |  |  | 22 PartnerView / Storagelocation / Material | PartnerView / Storagelocation / Material | release |  | Y | Y | N | N | N | N | N | N | Y | N | 1 | GGW | GGW  |
| 78800023 |  |  |  |  | 23 PartnerView / Storagelocation / MaterialView | PartnerView / Storagelocation / MaterialView | release |  | Y | N | N | N | Y | N | N | N | Y | N | 1 | GGW | GGW  |
| 78800024 |  |  |  |  | 24 PartnerView / Storagelocation / MaterialGroup | PartnerView / Storagelocation / MaterialGroup | release |  | Y | N | N | N | N | N | Y | N | Y | N | 1 | GGW | GGW  |
| 78800025 |  |  |  |  | 25 PartnerView / Outlet / MaterialGroup | PartnerView / Outlet / MaterialGroup | release |  | Y | N | Y | N | N | N | Y | N | N | N | 1 | GGW | GGW  |
| 78800026 |  |  |  |  | 26 Partner / Outlet / MaterialGroup | Partner / Outlet / MaterialGroup | release |  | N | N | Y | N | N | Y | Y | N | N | N | 1 | GGW | GGW  |
| 78800027 |  |  |  |  | 00AllMaterial | AllMaterial | release |  | N | N | N | N | N | N | N | N | N | N | 1 | GGW | GGW  |
| 78800028 |  |  |  |  | CDTM137 | CDTM137 | release | CDTM137 | N | N | N | N | N | N | Y | N | N | Y | 1 | GGW | GGW  |
| 78800029 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | N | N | N | N | Y | N | Y | N | N | N | 1 | GGW | GGW  |

(29 แถว)

## `conditiontypeconditiontype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | CALCULATION_TYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78600001 |  |  |  |  | CT01 | Pricing | release | ราคาสินค้า | price | 1 | GGW | GGW  |
| 78600002 |  |  |  |  | CT02 | Discount | release | ส่วนลด | discount | 1 | GGW | GGW  |
| 78600003 |  |  |  |  | CT03 | Tag Price | release |  | price | 1 | GGW | GGW  |
| 78600004 |  |  |  |  | CT04 | Purchaseprice | release |  | price | 1 | GGW | GGW  |
| 78600005 |  |  |  |  | CT05 | Promotion_Price | release | ราคาขายตามโปรโมชั่น | price | 1 | GGW | GGW  |
| 78600006 |  |  |  |  | CT06 | Promotion_ItemDiscount | release | ส่วนลดการขายตามโปรโมชั่นระดับรายการ | discount | 1 | GGW | GGW  |
| 78600007 |  |  |  |  | CT07 | Production_Cost | release | ต้นทุนการผลิต | price | 1 | GGW | GGW  |
| 78600008 |  |  |  |  | CT08 | Gold_Redemption_Price | release | ราคารับซือคืนทองคำ | price | 1 | GGW | GGW  |
| 78600009 |  |  |  |  | CT09 | Point Rebate | release | แต้มสะสม | price | 1 | GGW | GGW  |
| 78600010 |  |  |  |  | CTTEST137 | CTTEST137 | release | CTTEST137 | price | 1 | GGW | GGW  |
| 78600011 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | price | 1 | GGW | GGW  |

(11 แถว)

## `discountformuladiscountformula`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | FREE_GIFT_QUANTITY | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | DF137 | DF137 | 0 | release | DF137 | 1 | GGW | GGW  |

(1 แถว)

## `discounttypediscounttype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | ADDITIONAL | USE_FOR | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | DT137 | DT137 | release | DT137 | customer | 1 | GGW | GGW  |

(1 แถว)

## `distributionchanneldistributionchannel`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | AGENTID | AGENTCODE | AGENTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 74100043 |  |  |  |  | DC-001 | Own Shop - Channel | release | ช่องทาง - ร้านค้าบริษัท | 0 |  |  | 1 | GGW | GGW  |
| 74100044 |  |  |  |  | DC137 | DC137 | release | DC137 | 1004666 | 1004666 | เฮียทดสอบ | 1 | GGW | GGW  |
| 74100045 |  |  |  |  | ERP233 | ERP233 | release |  | 1004666 | 1004666 | เฮียทดสอบ | 1 | GGW | GGW  |
| 74100046 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1004713 | AA233AA | AA233AA | 1 | GGW | GGW  |

(4 แถว)

## `distributionchanneldistributionchannelcustomeritem`

| DISTRIBUTIONCHANNELID | DETAILORDERNO | DESCRIPTION | CUSTOMERID | CUSTOMERCODE | CUSTOMERNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 74100045 | 100 |  | 1004666 | 1004666 | เฮียทดสอบ | 2026-08-18 10:22:09  |
| 74100046 | 100 | AA233AA | 1004713 | AA233AA | AA233AA | 2026-09-23 14:11:39  |

(2 แถว)

## `pricingprocedurepricingprocedure`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PRICE_CONDITIONID | PRICE_CONDITIONCODE | PRICE_CONDITIONNAME | DISCOUNT_CONDITIONID | DISCOUNT_CONDITIONCODE | DISCOUNT_CONDITIONNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78900001 |  |  |  |  | PRC01 | ราคาขายปลีกสินค้า | release | ราคาขาย Own Shop | 78700002 | CG02 | Consumer_Price | 78700004 | CG04 | Sale_Discount | 1 | GGW | GGW  |
| 78900002 |  |  |  |  | PRC02 | ราคาขายห้าง (Sell In) | release | ราคาขายห้าง (Sell In) | 78700002 | CG02 | Consumer_Price | 78700005 | CG05 | GP_Discount | 1 | GGW | GGW  |
| 78900003 |  |  | remove |  | DIS01 | ส่วนลดขายห้าง | release | ส่วนลดขายห้าง | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900004 |  |  |  |  | PRC03 | ราคาขายห้าง (Sell Out) | release | ราคาขายห้าง (Sell Out) | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900005 |  |  | remove |  | __NEW | ราคาซื้อ (Purchase_price) | release | ราคาซื้อ (Purchase_price) | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900006 |  |  |  |  | PRC04 | ราคาซื้อ (Purchase_price) | release | ราคาซื้อ (Purchase_price) | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900007 |  |  |  |  | PRC05 | ต้นทุนการผลิต (Production Cost) | release | ต้นทุนการผลิต | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900008 |  |  |  |  | PRC137 | PRC137 | release | PRC137 | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 78900009 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |

(9 แถว)

## `pricingprocedurepricingprocedurecalculationtypeitem`

| PRICINGPROCEDUREID | DETAILORDERNO | FIELD_NAME | REMARK | CONDITIONGROUPID | CONDITIONGROUPCODE | CONDITIONGROUPNAME | UOM_TYPE | VAT_TYPE | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|
| 78900001 | 500 | policy_discount |  | 78700004 | CG04 | Sell_Discount | N | 2 | 2023-12-16 13:35:54  |
| 78900001 | 400 | discount_value |  | 78700005 | CG05 | Consignment_GP | N | 2 | 2023-12-16 13:35:54  |
| 78900001 | 300 | policy_price |  | 78700002 | CG02 | Sell_Price | T | 2 | 2023-12-16 13:35:54  |
| 78900004 | 400 | discount_value |  | 78700005 | CG05 | Consignment_GP | T | 2 | 2018-09-14 15:42:22  |
| 78900004 | 300 | policy_price |  | 78700002 | CG02 | Sell_Price | T | 2 | 2018-09-14 15:42:22  |
| 78900004 | 200 | price_per_unit |  | 78700002 | CG02 | Sell_Price | T | 2 | 2018-09-14 15:42:22  |
| 78900004 | 100 | tag_price |  | 78700001 | CG01 | PriceTag | T | 2 | 2018-09-14 15:42:22  |
| 78900002 | 400 | discount_value |  | 78700005 | CG05 | Consignment_GP | N | 2 | 2017-11-22 12:47:05  |
| 78900002 | 200 | price_per_unit |  | 78700002 | CG02 | Sell_Price | T | 2 | 2017-11-22 12:47:05  |
| 78900002 | 300 | policy_price |  | 78700002 | CG02 | Sell_Price | T | 2 | 2017-11-22 12:47:05  |
| 78900002 | 100 | tag_price |  | 78700001 | CG01 | PriceTag | T | 2 | 2017-11-22 12:47:05  |
| 78900005 | 100 | tag_price |  | 78700001 | CG01 | PriceTag | T | 2 | 2017-03-13 17:51:58  |
| 78900005 | 200 | price_per_unit |  | 78700002 | CG02 | Sell_Price | T | 2 | 2017-03-13 17:51:58  |
| 78900005 | 300 | policy_price |  | 78700002 | CG02 | Sell_Price | T | 2 | 2017-03-13 17:51:58  |
| 78900005 | 400 | discount_value |  | 78700005 | CG05 | Consignment_GP | T | 2 | 2017-03-13 17:51:58  |
| 78900005 | 500 | policy_discount |  | 78700005 | CG05 | Consignment_GP | T | 2 | 2017-03-13 17:51:58  |
| 78900006 | 200 | price_per_unit |  | 78700007 | CG07 | Purchase_Price | T | 2 | 2017-03-20 12:06:47  |
| 78900002 | 500 | policy_discount |  | 78700005 | CG05 | Consignment_GP | N | 2 | 2017-11-22 12:47:05  |
| 78900002 | 600 | reference_price |  | 78700006 | CG06 | Consignment_NetPrice | N | 2 | 2017-11-22 12:47:05  |
| 78900004 | 500 | policy_discount |  | 78700005 | CG05 | Consignment_GP | T | 2 | 2018-09-14 15:42:22  |
| 78900007 | 100 | gi_cost_per_unit |  | 78700009 | CG08 | Production_Cost | T | 2 | 2019-07-15 16:16:04  |
| 78900007 | 200 | gr_cost_per_unit |  | 78700009 | CG08 | Production_Cost | T | 2 | 2019-07-15 16:16:04  |
| 78900001 | 600 | redemption_price |  | 78700010 | CG09 | Gold_Redemption_Price | T | 2 | 2023-12-16 13:35:54  |
| 78900001 | 700 | point |  | 78700011 | CG010 | Gainpoint Rebate | N | 2 | 2023-12-16 13:35:54  |
| 78900001 | 200 | price_per_unit |  | 78700002 | CG02 | Sell_Price | T | 2 | 2023-12-16 13:35:54  |
| 78900001 | 100 | tag_price |  | 78700001 | CG01 | PriceTag | T | 2 | 2023-12-16 13:35:54  |
| 78900001 | 800 | redeempoint |  | 78700012 | CG011 | RedeemPoint Rebate | N | 2 | 2023-12-16 13:35:54  |
| 78900009 | 100 | 1 | 100 | 78700014 | AA233AA | AA233AA |  | 0 | 2026-09-23 13:57:25  |

(28 แถว)

## `rebaterebate`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | HAVE_VALID_TO | VALID_TO | REBATE_TYPE | MAXIMUM_AMOUNT | STEP_AMOUNT | LIMIT_MAXIMUM | POINT_COUNT | MINIMUN_AMOUNT | ROUND_METHOD | AGREEMENTMASTERNAME | AGREEMENTTYPENAME | AGREEMENTGROUPID | AGREEMENTGROUPNAME | AGREEMENTMASTERID | AGREEMENTTYPEID | AGREEMENTGROUPCODE | AGREEMENTTYPECODE | AGREEMENTMASTERCODE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | RB137 | RB137 | release | RB137 | 1483-05-05 | N | 1483-05-05 |  | 0 | 0 | N | 0 | 0 | floor | MaterialGroup | Promotion Discount | 1001800002 | Promotion Item Discount | 78800003 | 1001800003 | AG02 | AT02 | AM03 | 1 | GGW | GGW  |

(1 แถว)

## `salegroupsalegroup`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 74200085 |  |  |  |  | SG001 | HQ สำนักงานใหญ่ | release |  | 1 | GGW | GGW  |
| 74200086 |  |  |  |  | T-A | ทีมขายA | release |  | 1 | GGW | GGW  |
| 74200087 |  |  |  |  | T-B | ทีมขายB | release |  | 1 | GGW | GGW  |
| 74200088 |  |  |  |  | T-C | ทีมขายC | release |  | 1 | GGW | GGW  |
| 74200089 |  |  |  |  | T-D | ทีมขายD | release |  | 1 | GGW | GGW  |
| 74200090 |  |  |  |  | SG137 | SG137 | release | SG137 | 1 | GGW | GGW  |
| 74200091 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1 | GGW | GGW  |
| 74200092 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(8 แถว)

## `saleorganizationsaleorganization`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 79600093 |  |  |  |  | OG-001 | HQ | release | กลุ่มจุดขาย - HQ | 1 | GGW | GGW  |
| 79600094 |  |  |  |  | OG-002 | Others | release |  | 1 | GGW | GGW  |
| 79600095 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1 | GGW | GGW  |
| 79600096 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(4 แถว)

## `saleorghierarchysaleorghierarchy`

| id | code | name | IS_TERMINATE | TXTYPE | SALEORGHIERARCHY_PARENTID | USAGESTATUS | REMOVESTATUS | SALEORGHIERARCHY_PARENTNAME | STATUS | LOCKSTATUS | SALEORGHIERARCHY_PARENTCODE | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000109 | 001 | ร้านค้า | N |  | 0 | release |  |  |  |  |  |  | 1 | GGW | GGW  |
| 1000110 | SOC137 | SOC137 | Y |  | 1000109 | release |  | ร้านค้า |  |  | 001 |  | 1 | GGW | GGW  |
| 1000111 | ERP233 | ERP233 | Y |  | 1000110 | release |  | SOC137 |  |  | SOC137 |  | 1 | GGW | GGW  |
| 1000112 | AA233AA | AA233AA | Y |  | 1000110 | release |  | SOC137 |  |  | SOC137 |  | 1 | GGW | GGW  |

(4 แถว)

## `specialconditionspecialcondition`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | SETTLE_METHOD | VATTYPE_EXPENSE | SHARE_EXPENSE | RATIO_EXPENSE | VOUCHER_RECEIVEMETHODNAME | VOUCHER_MAX_AMOUNT | MEMBER_CHECK | VOUCHER_RECEIVEMETHODCODE | VOUCHER_RECEIVEMETHODID | VOUCHER_MAX_QTY | VOUCHER_VALIDATE | VOUCHER_CHECK | PAYMENTCARD_CHECK | MEMBERTYPE_CHECK | REBATE_CHECK | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000100002 |  |  |  |  | 01 | คูปองส่วนลด ไม่ระบุ | release |  | 0 | 2 | N | 0.00000 |  | 0.00000 | N |  | 0 | 0 | N | N | N | N | N | 1 | GGW | GGW  |
| 1000100003 |  |  |  |  | 02 | คูปองส่วนลด ตีเข้าตีออก | release |  | 1 | 2 | N | 0.00000 |  | 0.00000 | N |  | 0 | 0 | N | N | N | N | N | 1 | GGW | GGW  |
| 1000100004 |  |  |  |  | 03 | คูปองส่วนลด แชร์ค่าใช้จ่าย | release |  | 2 | 2 | Y | 0.50000 |  | 0.00000 | N |  | 0 | 0 | N | N | N | N | N | 1 | GGW | GGW  |
| 1000100005 |  |  |  |  | SCDT137 | SCDT137 | release | SCDT137 |  |  | N | 0.00000 |  | 0.00000 | Y |  | 0 | 0 | N | N | N | Y | N | 1 | GGW | GGW  |
| 1000100006 |  |  |  |  | ERP233 | ERP233 | release | ERP233 |  |  | N | 0.00000 |  | 0.00000 | N |  | 0 | 0 | N | N | N | N | N | 1 | GGW | GGW  |
| 1000100007 |  |  |  |  | AA233AA | AA233AA | release | AA233AA |  |  | N | 0.00000 |  | 0.00000 | N |  | 0 | 0 | N | N | N | N | N | 1 | GGW | GGW  |

(6 แถว)

## `specialconditionspecialconditionmembertypeitem`

| SPECIALCONDITIONID | DETAILORDERNO | DESCRIPTION | MEMBERTYPEID | MEMBERTYPECODE | MEMBERTYPENAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 1000100007 | 100 | AA233AA | 1000009 | AA233AA | AA233AA | 2026-09-23 14:37:09  |

(1 แถว)

## `tolerancetolerance`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | EFFECTIVEDATE | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | 1 | 1 | 0000-00-00 |  | 1 | GGW | GGW  |
| 2 |  |  |  |  | TL137 | TL137 | 1483-04-29 | release | 1 | GGW | GGW  |

(2 แถว)

