# ค่าตั้งค่า (config data) — PC

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `purchasegrouppurchasegroup`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | DESCRIPTION | USAGESTATUS | STANDARD_CATALOG | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000006 |  |  |  |  | PCG001 | Trade | xxx | release | Y | 1 | GGW | GGW  |
| 1000007 |  |  |  |  | PCG002 | Non-Trade |  | release | Y | 1 | GGW | GGW  |
| 1000008 |  |  | remove |  | PCG137 | PCG137 | PCG137 | release | N | 1 | GGW | GGW  |
| 1000009 |  |  | remove |  | PCG-01 | PCG-01 | PCG-01 | release | N | 1 | GGW | GGW  |
| 1000010 |  |  |  |  | ERP233 | ERP233 | ERP233 | release | N | 1 | GGW | GGW  |
| 1000011 |  |  |  |  | AA233AA | AA233AA | AA233AA | release | N | 1 | GGW | GGW  |

(6 แถว)

## `purchasegrouppurchasegroupmaterialgroupitem`

| PURCHASEGROUPID | DETAILORDERNO | DESCRIPTION | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALGROUPNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 1000007 | 500 |  | 1001945 | SMG09-0000 | Spare Part  | 2026-06-01 10:47:20  |
| 1000007 | 400 |  | 1001937 | SMG03-0000 | Semi-finished Goods | 2026-06-01 10:47:20  |
| 1000007 | 300 |  | 1001936 | SMG02-0000 | Raw Material | 2026-06-01 10:47:20  |
| 1000006 | 200 |  | 1002089 | SMG20-0810 | ค่าวารสาร สื่อสิ่งพิมพ์ | 2026-09-18 13:49:47  |
| 1000006 | 100 |  | 1001937 | SMG03-0000 | Semi-finished Goods | 2026-09-18 13:49:47  |
| 1000010 | 100 |  | 1001919 | GMG36-001 | สร้อยข้อมือทอง 96.5 | 2026-08-18 10:16:31  |
| 1000007 | 600 |  | 1002007 | SMG20-0000 | ค่าใช้จ่ายต่างๆ | 2026-06-01 10:47:20  |
| 1000007 | 200 |  | 1001935 | SMG01-0000 | Trading Goods | 2026-06-01 10:47:20  |
| 1000007 | 100 |  | 1001934 | SMG00 | ทั้งหมด | 2026-06-01 10:47:20  |
| 1000007 | 700 |  | 1001967 | SMG13-0000 | เครื่องจักร | 2026-06-01 10:47:20  |
| 1000006 | 300 |  | 1002271 | SMG43-0000 | ทองแท่ง 96.5% | 2026-09-18 13:49:47  |
| 1000006 | 400 |  | 1002382 | CLOTH001 | เสื้อผ้า | 2026-09-18 13:49:47  |
| 1000011 | 100 |  | 1002384 | AA233AA | AA233AA | 2026-09-23 14:06:25  |

(13 แถว)

## `purchasegrouppurchasegrouppurchasepersonitem`

| PURCHASEGROUPID | DETAILORDERNO | DESCRIPTION | PURCHASEPERSONID | PURCHASEPERSONCODE | PURCHASEPERSONNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 1000006 | 100 |  | 76500003 | PCP001 | Trading Goods Purchase | 2026-09-18 13:49:47  |
| 1000007 | 100 |  | 76500004 | PCP002 | Non-Trading Goods Purchase | 2026-06-01 10:47:20  |
| 1000011 | 100 |  | 76500005 | PCP137 | PCP137 | 2026-09-23 14:06:25  |

(3 แถว)

## `purchasegrouppurchasegroupbranchitem`

| PURCHASEGROUPID | DETAILORDERNO | DESCRIPTION | BRANCHID | BRANCHCODE | BRANCHNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 1000006 | 100 |  | 1000947 | BR-01 | สำนักงานใหญ่ | 2026-09-18 13:49:47  |
| 1000007 | 300 |  | 1000949 | BR-03 | สาขาของมัย | 2026-06-01 10:47:20  |
| 1000007 | 200 |  | 1000948 | BR-02 | สำนักงานใหญ่0000 | 2026-06-01 10:47:20  |
| 1000009 | 100 |  | 1000947 | BR-01 | สำนักงานใหญ่ | 2026-06-29 13:23:45  |
| 1000007 | 100 |  | 1000947 | BR-01 | สำนักงานใหญ่ | 2026-06-29 13:23:45  |
| 1000007 | 400 |  | 1000950 | BR-04 | สาขา TradeX | 2026-06-01 10:47:20  |
| 1000011 | 100 |  | 1000953 | AA233AA | AA233AA | 2026-09-23 14:06:25  |

(7 แถว)

