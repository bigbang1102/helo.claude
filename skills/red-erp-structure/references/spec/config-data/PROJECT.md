# ค่าตั้งค่า (config data) — PROJECT

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `projecttypeprojecttype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  | remove |  | TP000 | test_type_project | release | test type project | 1 | GGW | GGW  |
| 2 |  |  |  |  | TP_001 | Design | release | งานกลุ่ม ออกแบบ | 1 | GGW | GGW  |
| 3 |  |  |  |  | TP_002 | Production | release | กลุ่มงานเกี่ยวกับสินค้า | 1 | GGW | GGW  |
| 4 |  |  |  |  | TP_003 | Manufacturing | release | กลุ่มงานด้านการผลิต | 1 | GGW | GGW  |
| 5 |  |  |  |  | TP_004 | Graphics | release |  | 1 | GGW | GGW  |
| 6 |  |  |  |  | TP_005 | NGG Gold Online | release | NGG Gold Online | 1 | GGW | GGW  |
| 7 |  |  |  |  | NIO-001 | NIO | release |  | 1 | GGW | GGW  |
| 8 |  |  |  |  | PT137 | PT137 | release | PT137 | 1 | GGW | GGW  |
| 9 |  |  |  |  | ERP233 | ERP233 | release |  | 1 | GGW | GGW  |
| 10 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(10 แถว)

## `tasktypetasktype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PERCENT_PROGRESS | POINT_FACTOR | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 |  |  |  |  | GPTW_001 | Shooting | release | Photo product with prop | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 6 |  |  |  |  | GPTW_002 | Photo Processing | release | Photo Processing | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 7 |  |  |  |  | GPTW_003 | Retouch | release | Retouch | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 8 |  |  | remove |  | 001 | xxx | block |  | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 9 |  |  |  |  | GP_Lv_S_2H | Level_S_2H | release | ระดับง่ายใช้เวลาประมาณ 2 ชม. | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 10 |  |  |  |  | GP_Lv_M_4H | Level_M_4H | release | ระดับปลานกลาง ใช้เวลาประมาณ 4 ชม. | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 11 |  |  |  |  | GP_Lv_L_1D | Level_L_1D | release | ระดับยาก ใช้เวลาประมาณ 1 วัน | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 12 |  |  |  |  | GP_Lv_XL_1D4H | Level_XL_1D4H | release | ระดับยากมาก ใช้เวลาประมาณ 1วัน 4 ชม. | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 13 |  |  |  |  | GP_001 | Graphic | release | งานด้าน Graphic | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 14 |  |  |  |  | NIO-TW-001 | Get Req | release |  | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 15 |  |  |  |  | NIO-TW-002 | In Progress Process | release | In progress process by vendor | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 16 |  |  |  |  | NIO-TW-003 | UAT | release | Test by End-User | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 17 |  |  |  |  | NIO-TW-004 | Tester | release | Test Function and Feature | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 18 |  |  |  |  | TT137 | TT137 | release | TT137 | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 19 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 20 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 0.00000 | 0.00000 | 1 | GGW | GGW  |

(16 แถว)

## `testtypetesttype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PERCENT_PROGRESS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | test | test | release |  | 0.00000 | 1 | GGW | GGW  |
| 2 |  |  |  |  | TESTTY137 | TESTTY137 | release | TESTTY137 | 0.00000 | 1 | GGW | GGW  |
| 3 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 0.00000 | 1 | GGW | GGW  |
| 4 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1.00000 | 1 | GGW | GGW  |

(4 แถว)

