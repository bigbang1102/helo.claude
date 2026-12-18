# ค่าตั้งค่า (config data) — GOLD

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `configfeedpriceconfigfeedprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | MATERIALTYPEID | MATERIALTYPECODE | MATERIALTYPENAME | PRODUCTID | PRODUCTCODE | PRODUCTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | CFP137 | CFP137 | release | Gold is real never fake | 158 | SMT00 | ทั่วไป | 0 |  |  | 1 | GGW | GGW  |

(1 แถว)

## `consignmentgoldconfigconsignmentgoldconfig`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | EFFECTIVEDATE | INTEREST_RATE | INTEREST_MIN | DESCRIPTION | REMARK | GRACE_PERIOD | PENALTY_RATE | GRACE_PERIOD_INSTALLMENT | FORFEIT_STORAGELOCATIONCODE | FORFEIT_STORAGELOCATIONNAME | FORFEIT_STORAGELOCATIONID | INTEREST_LAW | MATERIAL_FEEID | MATERIAL_FEECODE | MATERIAL_FEENAME | CAL_FRACTION | INSTALLMENT_PERIOD | CAL_FRACTION_OF_DAY | CAL_FRANTION_INTEREST | CAL_FRANTION_INTEREST_OF_DAY | CONSIGNMENT_PERIOD | CAN_EDIT_INTEREST_RATE | CAN_CHOOSE_RETRO_DAY | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | ERP233 | ERP233 | release | 2026-08-17 | 0.00000 | 0.00000 |  |  | 0 | 0.00000 | 0 |  |  | 0 | 0.00000 | 0 |  |  | 1 | 0 | 0 | N | N | 0 | N | N | 1 | GGW | GGW  |
| 2 |  |  |  |  | AA233AA | AA233AA | release | 2026-09-23 | 0.00000 | 0.00000 | AA233AA |  | 0 | 0.00000 | 0 |  |  | 0 | 0.00000 | 0 |  |  | 1 | 0 | 0 | N | N | 0 | N | N | 1 | GGW | GGW  |

(2 แถว)

## `consignmentgoldconfigconsignmentgoldconfiginterestitem`

| CONSIGNMENTGOLDCONFIGID | DETAILORDERNO | AMOUNT | INTEREST_RATE | DESCRIPTION
 |
|---|---|---|---|---|
| 1005800017 | 100 | 20000.00000 | 3.00000 |   |
| 2 | 100 | 11.00000 | 1.00000 |   |

(2 แถว)

## `consignmentgoldconfigconsignmentgoldconfiginterestfractionitem`

| CONSIGNMENTGOLDCONFIGID | DETAILORDERNO | AMOUNT | FROMDATE | TODATE | INTEREST_RATE | DESCRIPTION
 |
|---|---|---|---|---|---|---|
| 1005800017 | 100 | 3000000.00000 | 1 | 15 | 1.25000 |   |
| 1005800017 | 200 | 3000000.00000 | 16 | 30 | 2.50000 |   |

(2 แถว)

## `goldinstallmentconfiggoldinstallmentconfig`

| ID | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | EFFECTIVEDATE | DESCRIPTION | USE_GOLDX | OPEN_CONTRACT_FEE | MAX_DURATION_MONTHS | MIN_PAY_PERCENT | LATE_PENALTY_PERCENT_MONTH
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | test |  | release | 2026-08-03 |  | N | 0.00000 | 0 | 0.00000 | 0.00000  |
| 2 |  |  |  |  | AA233AA | AA233AA | release | 2026-09-23 | AA233AA | N | 0.00000 | 0 | 0.00000 | 0.00000  |

(2 แถว)

## `markupfeedpricemarkupfeedprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | EFFECTIVEDATE | VERSION | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | MFP137 | MFP137 | release | 1483-04-24 | 0 | MFP137 | 1 | GGW | GGW  |
| 2 |  |  |  |  | AA233AA | AA233AA | release | 2026-09-23 | 0 | AA233AA | 1 | GGW | GGW  |

(2 แถว)

## `posdiscounttypeposdiscounttype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | DISCOUNTRATE | DISCOUNTAMOUNT | ISACTIVE | STARTDATE | ENDDATE | AMOUNT_FROM | AMOUNT_TO | MEMBER_ONLY | BANKID | BANKCODE | BANKNAME | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALGROUPNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | POSDCT137 | POSDCT137 | release | POSDCT137 | 0.00000 | 0.00000 | Y | 1483-05-05 | 1483-05-05 | 0.00000 | 0.00000 | N | 0 | BANK137 | BANK137 | 0 |  |  | 1 | GGW | GGW  |

(1 แถว)

## `associatefeedpriceassociatefeedprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | UPDATETIME | BUY | SELL | TIMES | CHANNEL | DESCRIPTION | PRODUCTID | PRODUCTCODE | PRODUCTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | AFP137 | AFP137 | release | 2026-04-24 13:46:00 | 0.00000 | 0.00000 | 0 | M |  | 0 |  |  | 1 | GGW | GGW  |
| 2 |  |  |  |  | AA233AA | AA233AA | release | 2026-09-23 13:58:20 | 0.00000 | 0.00000 | 0 | M |  | 0 |  |  | 1 | GGW | GGW  |

(2 แถว)

## `goldassociationpricegoldassociationprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | GOLDBAR_BUYPRICE | GOLDBAR_SELLPRICE | GOLDORNAMENT_BUYPRICE | GOLDORNAMENT_SELLPRICE | GOLDBAR_WEIGHTUNITID | GOLDBAR_WEIGHTUNITCODE | GOLDBAR_WEIGHTUNITNAME | CREATEBYID | CREATEBYCODE | CREATEBYNAME | GOLDORNAMENT_WEIGHTUNITID | GOLDORNAMENT_WEIGHTUNITCODE | GOLDORNAMENT_WEIGHTUNITNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | GAP137 | GAP137 | release | GAP137 | 2026-05-05 09:40:30 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 232 | SA4-01 | นิ้ว | 1000699 | _SYSTEM | ระบบ | 0 |  |  | 1 | GGW | GGW  |

(1 แถว)

## `goldtraderpricegoldtraderprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | CREATEBYID | CREATEBYCODE | CREATEBYNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | GTP137 | GTP137 | release | GTP137 | 2026-05-05 10:21:39 | 0 |  |  | 1 | GGW | GGW  |

(1 แถว)

## `companypricecompanyprice`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VALID_FROM | PRICE_TYPE | CREATEBYID | CREATEBYCODE | CREATEBYNAME | VAT_TYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | CPP137 | CPP137 | release | CPP137 | 2026-04-24 13:44:08 | materialtype | 1000700 | _S000 | S000 | 1 | 1 | GGW | GGW  |
| 164 |  |  |  |  | 20231208-194700-sell | Date : 08/12/2023 19:47 | release |  | 2023-12-08 19:47:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 165 |  |  |  |  | 20231208-194700-buy | Date : 08/12/2023 19:47 | release |  | 2023-12-08 19:47:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 166 |  |  |  |  | 20231208-194700-so | Date : 08/12/2023 19:47 | release |  | 2023-12-08 19:47:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 167 |  |  |  |  | 20231208-194700-goldsaving | Date : 08/12/2023 19:47 | release |  | 2023-12-08 19:47:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 168 |  |  |  |  | 20231211-071659-sell | Date : 11/12/2023 07:16 | release |  | 2023-12-11 07:16:59 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 169 |  |  |  |  | 20231211-071659-buy | Date : 11/12/2023 07:16 | release |  | 2023-12-11 07:16:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 170 |  |  |  |  | 20231211-071659-so | Date : 11/12/2023 07:16 | release |  | 2023-12-11 07:16:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 171 |  |  |  |  | 20231211-071659-goldsaving | Date : 11/12/2023 07:16 | release |  | 2023-12-11 07:16:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 172 |  |  |  |  | 20231211-102217-sell | Date : 11/12/2023 10:22 | release |  | 2023-12-11 10:22:17 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 173 |  |  |  |  | 20231211-102217-buy | Date : 11/12/2023 10:22 | release |  | 2023-12-11 10:22:17 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 174 |  |  |  |  | 20231211-102217-so | Date : 11/12/2023 10:22 | release |  | 2023-12-11 10:22:17 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 175 |  |  |  |  | 20231211-102217-goldsaving | Date : 11/12/2023 10:22 | release |  | 2023-12-11 10:22:17 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 176 |  |  |  |  | 20231211-134448-sell | Date : 11/12/2023 13:44 | release |  | 2023-12-11 13:44:48 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 177 |  |  |  |  | 20231211-134448-buy | Date : 11/12/2023 13:44 | release |  | 2023-12-11 13:44:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 178 |  |  |  |  | 20231211-134448-so | Date : 11/12/2023 13:44 | release |  | 2023-12-11 13:44:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 179 |  |  |  |  | 20231211-134448-goldsaving | Date : 11/12/2023 13:44 | release |  | 2023-12-11 13:44:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 180 |  |  |  |  | 20231211-134933-sell | Date : 11/12/2023 13:49 | release |  | 2023-12-11 13:49:33 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 181 |  |  |  |  | 20231211-134933-buy | Date : 11/12/2023 13:49 | release |  | 2023-12-11 13:49:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 182 |  |  |  |  | 20231211-134933-so | Date : 11/12/2023 13:49 | release |  | 2023-12-11 13:49:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 183 |  |  |  |  | 20231211-134933-goldsaving | Date : 11/12/2023 13:49 | release |  | 2023-12-11 13:49:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 184 |  |  |  |  | 20231216-173819-sell | Date : 16/12/2023 17:38 | release |  | 2023-12-16 17:38:19 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 185 |  |  |  |  | 20231216-173819-buy | Date : 16/12/2023 17:38 | release |  | 2023-12-16 17:38:19 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 186 |  |  |  |  | 20231216-173819-so | Date : 16/12/2023 17:38 | release |  | 2023-12-16 17:38:19 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 187 |  |  |  |  | 20231216-173819-goldsaving | Date : 16/12/2023 17:38 | release |  | 2023-12-16 17:38:19 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 188 |  |  |  |  | 20231217-085455-sell | Date : 17/12/2023 08:54 | release |  | 2023-12-17 08:54:55 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 189 |  |  |  |  | 20231217-085455-buy | Date : 17/12/2023 08:54 | release |  | 2023-12-17 08:54:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 190 |  |  |  |  | 20231217-085455-so | Date : 17/12/2023 08:54 | release |  | 2023-12-17 08:54:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 191 |  |  |  |  | 20231217-085455-goldsaving | Date : 17/12/2023 08:54 | release |  | 2023-12-17 08:54:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 192 |  |  |  |  | 20240223-094636-sell | Date : 23/02/2024 09:46 | release |  | 2024-02-23 09:46:36 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 193 |  |  |  |  | 20240223-094636-buy | Date : 23/02/2024 09:46 | release |  | 2024-02-23 09:46:36 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 194 |  |  |  |  | 20240223-094636-so | Date : 23/02/2024 09:46 | release |  | 2024-02-23 09:46:36 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 195 |  |  |  |  | 20240223-094636-goldsaving | Date : 23/02/2024 09:46 | release |  | 2024-02-23 09:46:36 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 196 |  |  |  |  | 20240422-153118-sell | Date : 22/04/2024 15:31 | release |  | 2024-04-22 15:31:18 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 197 |  |  |  |  | 20240422-153118-buy | Date : 22/04/2024 15:31 | release |  | 2024-04-22 15:31:18 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 198 |  |  |  |  | 20240422-153118-so | Date : 22/04/2024 15:31 | release |  | 2024-04-22 15:31:18 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 199 |  |  |  |  | 20240422-153118-goldsaving | Date : 22/04/2024 15:31 | release |  | 2024-04-22 15:31:18 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 200 |  |  |  |  | 20240502-163546-sell | Date : 02/05/2024 16:35 | release |  | 2024-05-02 16:35:46 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 201 |  |  |  |  | 20240502-163546-buy | Date : 02/05/2024 16:35 | release |  | 2024-05-02 16:35:46 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 202 |  |  |  |  | 20240502-163546-so | Date : 02/05/2024 16:35 | release |  | 2024-05-02 16:35:46 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 203 |  |  |  |  | 20240502-163546-goldsaving | Date : 02/05/2024 16:35 | release |  | 2024-05-02 16:35:46 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 204 |  |  |  |  | 20240508-092829-sell | Date : 08/05/2024 09:28 | release |  | 2024-05-08 09:28:29 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 205 |  |  |  |  | 20240508-092829-buy | Date : 08/05/2024 09:28 | release |  | 2024-05-08 09:28:29 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 206 |  |  |  |  | 20240508-092829-so | Date : 08/05/2024 09:28 | release |  | 2024-05-08 09:28:29 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 207 |  |  |  |  | 20240508-092829-goldsaving | Date : 08/05/2024 09:28 | release |  | 2024-05-08 09:28:29 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 208 |  |  |  |  | 20240508-103154-sell | Date : 08/05/2024 10:31 | release |  | 2024-05-08 10:31:54 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 209 |  |  |  |  | 20240508-103154-buy | Date : 08/05/2024 10:31 | release |  | 2024-05-08 10:31:54 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 210 |  |  |  |  | 20240508-103154-so | Date : 08/05/2024 10:31 | release |  | 2024-05-08 10:31:54 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 211 |  |  |  |  | 20240508-103154-goldsaving | Date : 08/05/2024 10:31 | release |  | 2024-05-08 10:31:54 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 212 |  |  |  |  | 20240510-185553-sell | Date : 10/05/2024 18:55 | release |  | 2024-05-10 18:55:53 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 213 |  |  |  |  | 20240510-185553-buy | Date : 10/05/2024 18:55 | release |  | 2024-05-10 18:55:53 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 214 |  |  |  |  | 20240510-185553-so | Date : 10/05/2024 18:55 | release |  | 2024-05-10 18:55:53 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 215 |  |  |  |  | 20240510-185553-goldsaving | Date : 10/05/2024 18:55 | release |  | 2024-05-10 18:55:53 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 216 |  |  |  |  | 20240617-150311-sell | Date : 17/06/2024 15:03 | release |  | 2024-06-17 15:03:11 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 217 |  |  |  |  | 20240617-150311-buy | Date : 17/06/2024 15:03 | release |  | 2024-06-17 15:03:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 218 |  |  |  |  | 20240617-150311-so | Date : 17/06/2024 15:03 | release |  | 2024-06-17 15:03:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 219 |  |  |  |  | 20240617-150311-goldsaving | Date : 17/06/2024 15:03 | release |  | 2024-06-17 15:03:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 220 |  |  |  |  | 20240620-094938-sell | Date : 20/06/2024 09:49 | release |  | 2024-06-20 09:49:38 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 221 |  |  |  |  | 20240620-094938-buy | Date : 20/06/2024 09:49 | release |  | 2024-06-20 09:49:38 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 222 |  |  |  |  | 20240620-094938-so | Date : 20/06/2024 09:49 | release |  | 2024-06-20 09:49:38 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 223 |  |  |  |  | 20240620-094938-goldsaving | Date : 20/06/2024 09:49 | release |  | 2024-06-20 09:49:38 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 224 |  |  |  |  | 20240704-121413-sell | Date : 04/07/2024 12:14 | release |  | 2024-07-04 12:14:13 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 225 |  |  |  |  | 20240704-121413-buy | Date : 04/07/2024 12:14 | release |  | 2024-07-04 12:14:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 226 |  |  |  |  | 20240704-121413-so | Date : 04/07/2024 12:14 | release |  | 2024-07-04 12:14:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 227 |  |  |  |  | 20240704-121413-goldsaving | Date : 04/07/2024 12:14 | release |  | 2024-07-04 12:14:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 228 |  |  |  |  | 20240826-154422-sell | Date : 26/08/2024 15:44 | release |  | 2024-08-26 15:44:22 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 229 |  |  |  |  | 20240826-154422-buy | Date : 26/08/2024 15:44 | release |  | 2024-08-26 15:44:22 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 230 |  |  |  |  | 20240826-154422-so | Date : 26/08/2024 15:44 | release |  | 2024-08-26 15:44:22 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 231 |  |  |  |  | 20240826-154422-goldsaving | Date : 26/08/2024 15:44 | release |  | 2024-08-26 15:44:22 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 232 |  |  |  |  | 20240910-160440-sell | Date : 10/09/2024 16:04 | release |  | 2024-09-10 16:04:40 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 233 |  |  |  |  | 20240910-160440-buy | Date : 10/09/2024 16:04 | release |  | 2024-09-10 16:04:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 234 |  |  |  |  | 20240910-160440-so | Date : 10/09/2024 16:04 | release |  | 2024-09-10 16:04:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 235 |  |  |  |  | 20240910-160440-goldsaving | Date : 10/09/2024 16:04 | release |  | 2024-09-10 16:04:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 236 |  |  |  |  | 20240926-173533-sell | Date : 26/09/2024 17:35 | release |  | 2024-09-26 17:35:33 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 237 |  |  |  |  | 20240926-173533-buy | Date : 26/09/2024 17:35 | release |  | 2024-09-26 17:35:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 238 |  |  |  |  | 20240926-173533-so | Date : 26/09/2024 17:35 | release |  | 2024-09-26 17:35:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 239 |  |  |  |  | 20240926-173533-goldsaving | Date : 26/09/2024 17:35 | release |  | 2024-09-26 17:35:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 240 |  |  |  |  | 20241003-102316-sell | Date : 03/10/2024 10:23 | release |  | 2024-10-03 10:23:16 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 241 |  |  |  |  | 20241003-102316-buy | Date : 03/10/2024 10:23 | release |  | 2024-10-03 10:23:16 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 242 |  |  |  |  | 20241003-102316-so | Date : 03/10/2024 10:23 | release |  | 2024-10-03 10:23:16 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 243 |  |  |  |  | 20241003-102316-goldsaving | Date : 03/10/2024 10:23 | release |  | 2024-10-03 10:23:16 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 244 |  |  |  |  | 20241008-115400-sell | Date : 08/10/2024 11:54 | release |  | 2024-10-08 11:54:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 245 |  |  |  |  | 20241008-115400-buy | Date : 08/10/2024 11:54 | release |  | 2024-10-08 11:54:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 246 |  |  |  |  | 20241008-115400-so | Date : 08/10/2024 11:54 | release |  | 2024-10-08 11:54:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 247 |  |  |  |  | 20241008-115400-goldsaving | Date : 08/10/2024 11:54 | release |  | 2024-10-08 11:54:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 248 |  |  |  |  | 20241008-135249-sell | Date : 08/10/2024 13:52 | release |  | 2024-10-08 13:52:49 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 249 |  |  |  |  | 20241008-135249-buy | Date : 08/10/2024 13:52 | release |  | 2024-10-08 13:52:49 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 250 |  |  |  |  | 20241008-135249-so | Date : 08/10/2024 13:52 | release |  | 2024-10-08 13:52:49 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 251 |  |  |  |  | 20241008-135249-goldsaving | Date : 08/10/2024 13:52 | release |  | 2024-10-08 13:52:49 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 252 |  |  |  |  | 20241009-140715-sell | Date : 09/10/2024 14:07 | release |  | 2024-10-09 14:07:15 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 253 |  |  |  |  | 20241009-140715-buy | Date : 09/10/2024 14:07 | release |  | 2024-10-09 14:07:15 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 254 |  |  |  |  | 20241009-140715-so | Date : 09/10/2024 14:07 | release |  | 2024-10-09 14:07:15 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 255 |  |  |  |  | 20241009-140715-goldsaving | Date : 09/10/2024 14:07 | release |  | 2024-10-09 14:07:15 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 256 |  |  |  |  | 20241104-135203-sell | Date : 04/11/2024 13:52 | release |  | 2024-11-04 13:52:03 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 257 |  |  |  |  | 20241104-135203-buy | Date : 04/11/2024 13:52 | release |  | 2024-11-04 13:52:03 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 258 |  |  |  |  | 20241104-135203-so | Date : 04/11/2024 13:52 | release |  | 2024-11-04 13:52:03 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 259 |  |  |  |  | 20241104-135203-goldsaving | Date : 04/11/2024 13:52 | release |  | 2024-11-04 13:52:03 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 260 |  |  |  |  | 20241112-105505-sell | Date : 12/11/2024 10:55 | release |  | 2024-11-12 10:55:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 261 |  |  |  |  | 20241112-105505-buy | Date : 12/11/2024 10:55 | release |  | 2024-11-12 10:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 262 |  |  |  |  | 20241112-105505-so | Date : 12/11/2024 10:55 | release |  | 2024-11-12 10:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 263 |  |  |  |  | 20241112-105505-goldsaving | Date : 12/11/2024 10:55 | release |  | 2024-11-12 10:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 264 |  |  |  |  | 20241114-112559-sell | Date : 14/11/2024 11:25 | release |  | 2024-11-14 11:25:59 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 265 |  |  |  |  | 20241114-112559-buy | Date : 14/11/2024 11:25 | release |  | 2024-11-14 11:25:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 266 |  |  |  |  | 20241114-112559-so | Date : 14/11/2024 11:25 | release |  | 2024-11-14 11:25:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 267 |  |  |  |  | 20241114-112559-goldsaving | Date : 14/11/2024 11:25 | release |  | 2024-11-14 11:25:59 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 268 |  |  |  |  | 20241114-162855-sell | Date : 14/11/2024 16:28 | release |  | 2024-11-14 16:28:55 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 269 |  |  |  |  | 20241114-162855-buy | Date : 14/11/2024 16:28 | release |  | 2024-11-14 16:28:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 270 |  |  |  |  | 20241114-162855-so | Date : 14/11/2024 16:28 | release |  | 2024-11-14 16:28:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 271 |  |  |  |  | 20241114-162855-goldsaving | Date : 14/11/2024 16:28 | release |  | 2024-11-14 16:28:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 272 |  |  |  |  | 20241115-111911-sell | Date : 15/11/2024 11:19 | release |  | 2024-11-15 11:19:11 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 273 |  |  |  |  | 20241115-111911-buy | Date : 15/11/2024 11:19 | release |  | 2024-11-15 11:19:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 274 |  |  |  |  | 20241115-111911-so | Date : 15/11/2024 11:19 | release |  | 2024-11-15 11:19:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 275 |  |  |  |  | 20241115-111911-goldsaving | Date : 15/11/2024 11:19 | release |  | 2024-11-15 11:19:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 276 |  |  |  |  | 20241119-151048-sell | Date : 19/11/2024 15:10 | release |  | 2024-11-19 15:10:48 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 277 |  |  |  |  | 20241119-151048-buy | Date : 19/11/2024 15:10 | release |  | 2024-11-19 15:10:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 278 |  |  |  |  | 20241119-151048-so | Date : 19/11/2024 15:10 | release |  | 2024-11-19 15:10:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 279 |  |  |  |  | 20241119-151048-goldsaving | Date : 19/11/2024 15:10 | release |  | 2024-11-19 15:10:48 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 280 |  |  |  |  | 20241119-151106-sell | Date : 19/11/2024 15:11 | release |  | 2024-11-19 15:11:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 281 |  |  |  |  | 20241119-151106-buy | Date : 19/11/2024 15:11 | release |  | 2024-11-19 15:11:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 282 |  |  |  |  | 20241119-151106-so | Date : 19/11/2024 15:11 | release |  | 2024-11-19 15:11:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 283 |  |  |  |  | 20241119-151106-goldsaving | Date : 19/11/2024 15:11 | release |  | 2024-11-19 15:11:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 284 |  |  |  |  | 20241119-151550-sell | Date : 19/11/2024 15:15 | release |  | 2024-11-19 15:15:50 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 285 |  |  |  |  | 20241119-151550-buy | Date : 19/11/2024 15:15 | release |  | 2024-11-19 15:15:50 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 286 |  |  |  |  | 20241119-151550-so | Date : 19/11/2024 15:15 | release |  | 2024-11-19 15:15:50 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 287 |  |  |  |  | 20241119-151550-goldsaving | Date : 19/11/2024 15:15 | release |  | 2024-11-19 15:15:50 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 288 |  |  |  |  | 20241122-163335-sell | Date : 22/11/2024 16:33 | release |  | 2024-11-22 16:33:35 | materialtype | 1001180 | 10003 | Sale3 |  | 1 | GGW | GGW  |
| 289 |  |  |  |  | 20241122-163335-buy | Date : 22/11/2024 16:33 | release |  | 2024-11-22 16:33:35 | materialgroup | 1001180 | 10003 | Sale3 |  | 1 | GGW | GGW  |
| 290 |  |  |  |  | 20241122-163335-so | Date : 22/11/2024 16:33 | release |  | 2024-11-22 16:33:35 | materialgroup | 1001180 | 10003 | Sale3 |  | 1 | GGW | GGW  |
| 291 |  |  |  |  | 20241122-163335-goldsaving | Date : 22/11/2024 16:33 | release |  | 2024-11-22 16:33:35 | materialgroup | 1001180 | 10003 | Sale3 |  | 1 | GGW | GGW  |
| 292 |  |  |  |  | 20241126-095042-sell | Date : 26/11/2024 09:50 | release |  | 2024-11-26 09:50:42 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 293 |  |  |  |  | 20241126-095042-buy | Date : 26/11/2024 09:50 | release |  | 2024-11-26 09:50:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 294 |  |  |  |  | 20241126-095042-so | Date : 26/11/2024 09:50 | release |  | 2024-11-26 09:50:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 295 |  |  |  |  | 20241126-095042-goldsaving | Date : 26/11/2024 09:50 | release |  | 2024-11-26 09:50:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 296 |  |  |  |  | 20241126-164626-sell | Date : 26/11/2024 16:46 | release |  | 2024-11-26 16:46:26 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 297 |  |  |  |  | 20241126-164626-buy | Date : 26/11/2024 16:46 | release |  | 2024-11-26 16:46:26 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 298 |  |  |  |  | 20241126-164626-so | Date : 26/11/2024 16:46 | release |  | 2024-11-26 16:46:26 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 299 |  |  |  |  | 20241126-164626-goldsaving | Date : 26/11/2024 16:46 | release |  | 2024-11-26 16:46:26 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 300 |  |  |  |  | 20241128-140902-sell | Date : 28/11/2024 14:09 | release |  | 2024-11-28 14:09:02 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 301 |  |  |  |  | 20241128-140902-buy | Date : 28/11/2024 14:09 | release |  | 2024-11-28 14:09:02 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 302 |  |  |  |  | 20241128-140902-so | Date : 28/11/2024 14:09 | release |  | 2024-11-28 14:09:02 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 303 |  |  |  |  | 20241128-140902-goldsaving | Date : 28/11/2024 14:09 | release |  | 2024-11-28 14:09:02 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 304 |  |  |  |  | 20241129-151842-sell | Date : 29/11/2024 15:18 | release |  | 2024-11-29 15:18:42 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 305 |  |  |  |  | 20241129-151842-buy | Date : 29/11/2024 15:18 | release |  | 2024-11-29 15:18:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 306 |  |  |  |  | 20241129-151842-so | Date : 29/11/2024 15:18 | release |  | 2024-11-29 15:18:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 307 |  |  |  |  | 20241129-151842-goldsaving | Date : 29/11/2024 15:18 | release |  | 2024-11-29 15:18:42 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 308 |  |  |  |  | 20241130-122832-sell | Date : 30/11/2024 12:28 | release |  | 2024-11-30 12:28:32 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 309 |  |  |  |  | 20241130-122832-buy | Date : 30/11/2024 12:28 | release |  | 2024-11-30 12:28:32 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 310 |  |  |  |  | 20241130-122832-so | Date : 30/11/2024 12:28 | release |  | 2024-11-30 12:28:32 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 311 |  |  |  |  | 20241130-122832-goldsaving | Date : 30/11/2024 12:28 | release |  | 2024-11-30 12:28:32 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 312 |  |  |  |  | 20241202-111833-sell | Date : 02/12/2024 11:18 | release |  | 2024-12-02 11:18:33 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 313 |  |  |  |  | 20241202-111833-buy | Date : 02/12/2024 11:18 | release |  | 2024-12-02 11:18:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 314 |  |  |  |  | 20241202-111833-so | Date : 02/12/2024 11:18 | release |  | 2024-12-02 11:18:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 315 |  |  |  |  | 20241202-111833-goldsaving | Date : 02/12/2024 11:18 | release |  | 2024-12-02 11:18:33 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 316 |  |  |  |  | 20241202-114155-sell | Date : 02/12/2024 11:41 | release |  | 2024-12-02 11:41:55 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 317 |  |  |  |  | 20241202-114155-buy | Date : 02/12/2024 11:41 | release |  | 2024-12-02 11:41:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 318 |  |  |  |  | 20241202-114155-so | Date : 02/12/2024 11:41 | release |  | 2024-12-02 11:41:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 319 |  |  |  |  | 20241202-114155-goldsaving | Date : 02/12/2024 11:41 | release |  | 2024-12-02 11:41:55 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 320 |  |  |  |  | 20241202-165546-sell | Date : 02/12/2024 16:55 | release |  | 2024-12-02 16:55:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 321 |  |  |  |  | 20241202-165546-buy | Date : 02/12/2024 16:55 | release |  | 2024-12-02 16:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 322 |  |  |  |  | 20241202-165546-so | Date : 02/12/2024 16:55 | release |  | 2024-12-02 16:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 323 |  |  |  |  | 20241202-165546-goldsaving | Date : 02/12/2024 16:55 | release |  | 2024-12-02 16:55:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 324 |  |  |  |  | 20241216-144324-sell | Date : 16/12/2024 14:43 | release |  | 2024-12-16 14:43:24 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 325 |  |  |  |  | 20241216-144324-buy | Date : 16/12/2024 14:43 | release |  | 2024-12-16 14:43:24 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 326 |  |  |  |  | 20241216-144324-so | Date : 16/12/2024 14:43 | release |  | 2024-12-16 14:43:24 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 327 |  |  |  |  | 20241216-144324-goldsaving | Date : 16/12/2024 14:43 | release |  | 2024-12-16 14:43:24 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 328 |  |  |  |  | 20241225-154040-sell | Date : 25/12/2024 15:40 | release |  | 2024-12-25 15:40:40 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 329 |  |  |  |  | 20241225-154040-buy | Date : 25/12/2024 15:40 | release |  | 2024-12-25 15:40:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 330 |  |  |  |  | 20241225-154040-so | Date : 25/12/2024 15:40 | release |  | 2024-12-25 15:40:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 331 |  |  |  |  | 20241225-154040-goldsaving | Date : 25/12/2024 15:40 | release |  | 2024-12-25 15:40:40 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 332 |  |  |  |  | 20250219-171055-sell | Date : 19/02/2025 17:10 | release |  | 2025-02-19 17:10:00 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 333 |  |  |  |  | 20250219-171055-buy | Date : 19/02/2025 17:10 | release |  | 2025-02-19 17:10:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 334 |  |  |  |  | 20250219-171055-so | Date : 19/02/2025 17:10 | release |  | 2025-02-19 17:10:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 335 |  |  |  |  | 20250219-171055-goldsaving | Date : 19/02/2025 17:10 | release |  | 2025-02-19 17:10:00 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 336 |  |  |  |  | 20250219-172011-sell | Date : 19/02/2025 17:20 | release |  | 2025-02-19 17:20:11 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 337 |  |  |  |  | 20250219-172011-buy | Date : 19/02/2025 17:20 | release |  | 2025-02-19 17:20:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 338 |  |  |  |  | 20250219-172011-so | Date : 19/02/2025 17:20 | release |  | 2025-02-19 17:20:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 339 |  |  |  |  | 20250219-172011-goldsaving | Date : 19/02/2025 17:20 | release |  | 2025-02-19 17:20:11 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 340 |  |  |  |  | 20250304-162413-sell | Date : 04/03/2025 16:24 | release |  | 2025-03-04 16:24:13 | materialtype | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 341 |  |  |  |  | 20250304-162413-buy | Date : 04/03/2025 16:24 | release |  | 2025-03-04 16:24:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 342 |  |  |  |  | 20250304-162413-so | Date : 04/03/2025 16:24 | release |  | 2025-03-04 16:24:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 343 |  |  |  |  | 20250304-162413-goldsaving | Date : 04/03/2025 16:24 | release |  | 2025-03-04 16:24:13 | materialgroup | 1000700 | _S000 | S000 |  | 1 | GGW | GGW  |
| 344 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 2026-09-23 13:57:34 | materialtype | 1000700 | _S000 | S000 | 1 | 1 | GGW | GGW  |

(182 แถว)

## `companypricecompanypricematerialtypepriceitem`

| COMPANYPRICEID | DETAILORDERNO | COMPANY_SELLPRICE | COMPANY_REDEMPTION_PRICE | ASSOCIATION_SELLPRICE | ASSOCIATION_REDEMPTION_PRICE | MATERIALTYPEID | MATERIALTYPECODE | MATERIALTYPENAME | WEIGHT_UNITID | WEIGHT_UNITCODE | WEIGHT_UNITNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 164 | 100 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 200 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 300 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 164 | 400 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 164 | 500 | 35125.72000 | 34382.88000 | 35125.72000 | 34382.88000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 600 | 35125.72000 | 34382.88000 | 35125.72000 | 34382.88000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 700 | 30507.98400 | 29866.71600 | 30507.98400 | 29866.71600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 800 | 30507.98400 | 29866.71600 | 30507.98400 | 29866.71600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 900 | 27118.20800 | 26548.19200 | 27118.20800 | 26548.19200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 1000 | 27118.20800 | 26548.19200 | 27118.20800 | 26548.19200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 1100 | 15250.96000 | 14932.60000 | 15250.96000 | 14932.60000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 1200 | 15250.96000 | 14932.60000 | 15250.96000 | 14932.60000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 1300 | 11870.28000 | 11612.56000 | 11870.28000 | 11612.56000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 164 | 1400 | 11870.28000 | 11612.56000 | 11870.28000 | 11612.56000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 168 | 400 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 168 | 500 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 600 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 700 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 800 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 900 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 1000 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 1100 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 1200 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 1300 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 168 | 1400 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 100 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 200 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 300 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 172 | 400 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 172 | 500 | 35034.76000 | 34291.92000 | 35034.76000 | 34291.92000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 600 | 35034.76000 | 34291.92000 | 35034.76000 | 34291.92000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 700 | 30426.12000 | 29784.85200 | 30426.12000 | 29784.85200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 800 | 30426.12000 | 29784.85200 | 30426.12000 | 29784.85200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 900 | 27045.44000 | 26475.42400 | 27045.44000 | 26475.42400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 1000 | 27045.44000 | 26475.42400 | 27045.44000 | 26475.42400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 1100 | 15220.64000 | 14887.12000 | 15220.64000 | 14887.12000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 1200 | 15220.64000 | 14887.12000 | 15220.64000 | 14887.12000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 1300 | 11839.96000 | 11582.24000 | 11839.96000 | 11582.24000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 172 | 1400 | 11839.96000 | 11582.24000 | 11839.96000 | 11582.24000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 176 | 400 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 176 | 500 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 600 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 700 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 800 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 900 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 1000 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 1100 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 1200 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 1300 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 176 | 1400 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 180 | 400 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 180 | 500 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 600 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 700 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 800 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 900 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 1000 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 1100 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 1200 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 1300 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 180 | 1400 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 200 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 300 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 184 | 400 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 184 | 500 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 600 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 700 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 800 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 900 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 1000 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 1100 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 1200 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 1300 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 184 | 1400 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 200 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 300 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 188 | 400 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 188 | 500 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 600 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 700 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 800 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 900 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 1000 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 1100 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 1200 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 1300 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 188 | 1400 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 100 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 200 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 300 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 192 | 400 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 192 | 500 | 35686.64000 | 34958.96000 | 35686.64000 | 34958.96000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 600 | 35686.64000 | 34958.96000 | 35686.64000 | 34958.96000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 700 | 30999.16800 | 30357.90000 | 30999.16800 | 30357.90000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 800 | 30999.16800 | 30357.90000 | 30999.16800 | 30357.90000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 900 | 27554.81600 | 26984.80000 | 27554.81600 | 26984.80000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 1000 | 27554.81600 | 26984.80000 | 27554.81600 | 26984.80000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 1100 | 15493.52000 | 15175.16000 | 15493.52000 | 15175.16000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 1200 | 15493.52000 | 15175.16000 | 15493.52000 | 15175.16000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 1300 | 12052.20000 | 11809.64000 | 12052.20000 | 11809.64000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 192 | 1400 | 12052.20000 | 11809.64000 | 12052.20000 | 11809.64000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 200 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 300 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 196 | 400 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 196 | 500 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 600 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 700 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 800 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 900 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 1000 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 1100 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 1200 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 1300 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 196 | 1400 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 100 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 200 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 300 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 200 | 400 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 200 | 500 | 41750.64000 | 40901.68000 | 41750.64000 | 40901.68000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 600 | 41750.64000 | 40901.68000 | 41750.64000 | 40901.68000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 700 | 36265.75200 | 35528.97600 | 36265.75200 | 35528.97600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 800 | 36265.75200 | 35528.97600 | 36265.75200 | 35528.97600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 900 | 32236.22400 | 31581.31200 | 32236.22400 | 31581.31200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 1000 | 32236.22400 | 31581.31200 | 32236.22400 | 31581.31200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 1100 | 18131.36000 | 17767.52000 | 18131.36000 | 17767.52000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 1200 | 18131.36000 | 17767.52000 | 18131.36000 | 17767.52000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 1300 | 14098.80000 | 13810.76000 | 14098.80000 | 13810.76000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 200 | 1400 | 14098.80000 | 13810.76000 | 14098.80000 | 13810.76000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 100 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 200 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 300 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 204 | 400 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 204 | 500 | 41917.40000 | 41068.44000 | 41917.40000 | 41068.44000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 600 | 41917.40000 | 41068.44000 | 41917.40000 | 41068.44000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 700 | 36402.19200 | 35665.41600 | 36402.19200 | 35665.41600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 800 | 36402.19200 | 35665.41600 | 36402.19200 | 35665.41600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 900 | 32357.50400 | 31702.59200 | 32357.50400 | 31702.59200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 1000 | 32357.50400 | 31702.59200 | 32357.50400 | 31702.59200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 1100 | 18207.16000 | 17828.16000 | 18207.16000 | 17828.16000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 1200 | 18207.16000 | 17828.16000 | 18207.16000 | 17828.16000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 1300 | 14159.44000 | 13871.40000 | 14159.44000 | 13871.40000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 204 | 1400 | 14159.44000 | 13871.40000 | 14159.44000 | 13871.40000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 100 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 200 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 300 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 208 | 400 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 208 | 500 | 41978.04000 | 41113.92000 | 41978.04000 | 41113.92000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 600 | 41978.04000 | 41113.92000 | 41978.04000 | 41113.92000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 700 | 36456.76800 | 35706.34800 | 36456.76800 | 35706.34800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 800 | 36456.76800 | 35706.34800 | 36456.76800 | 35706.34800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 900 | 32406.01600 | 31738.97600 | 32406.01600 | 31738.97600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 1000 | 32406.01600 | 31738.97600 | 32406.01600 | 31738.97600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 1100 | 18222.32000 | 17858.48000 | 18222.32000 | 17858.48000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 1200 | 18222.32000 | 17858.48000 | 18222.32000 | 17858.48000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 1300 | 14174.60000 | 13886.56000 | 14174.60000 | 13886.56000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 208 | 1400 | 14174.60000 | 13886.56000 | 14174.60000 | 13886.56000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 100 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 200 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 300 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 212 | 400 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 212 | 500 | 42629.92000 | 41765.80000 | 42629.92000 | 41765.80000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 600 | 42629.92000 | 41765.80000 | 42629.92000 | 41765.80000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 700 | 37029.81600 | 36279.39600 | 37029.81600 | 36279.39600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 800 | 37029.81600 | 36279.39600 | 37029.81600 | 36279.39600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 900 | 32915.39200 | 32248.35200 | 32915.39200 | 32248.35200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 1000 | 32915.39200 | 32248.35200 | 32915.39200 | 32248.35200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 1100 | 18510.36000 | 18146.52000 | 18510.36000 | 18146.52000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 1200 | 18510.36000 | 18146.52000 | 18510.36000 | 18146.52000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 1300 | 14402.00000 | 14113.96000 | 14402.00000 | 14113.96000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 212 | 1400 | 14402.00000 | 14113.96000 | 14402.00000 | 14113.96000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 100 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 200 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 300 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 216 | 400 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 216 | 500 | 41871.92000 | 41007.80000 | 41871.92000 | 41007.80000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 600 | 41871.92000 | 41007.80000 | 41871.92000 | 41007.80000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 700 | 36361.26000 | 35610.84000 | 36361.26000 | 35610.84000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 800 | 36361.26000 | 35610.84000 | 36361.26000 | 35610.84000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 900 | 32321.12000 | 31654.08000 | 32321.12000 | 31654.08000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 1000 | 32321.12000 | 31654.08000 | 32321.12000 | 31654.08000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 1100 | 18176.84000 | 17813.00000 | 18176.84000 | 17813.00000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 1200 | 18176.84000 | 17813.00000 | 18176.84000 | 17813.00000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 1300 | 14144.28000 | 13841.08000 | 14144.28000 | 13841.08000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 216 | 1400 | 14144.28000 | 13841.08000 | 14144.28000 | 13841.08000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 100 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 200 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 300 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 220 | 400 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 220 | 500 | 42023.52000 | 41159.40000 | 42023.52000 | 41159.40000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 600 | 42023.52000 | 41159.40000 | 42023.52000 | 41159.40000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 700 | 36497.70000 | 35747.28000 | 36497.70000 | 35747.28000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 800 | 36497.70000 | 35747.28000 | 36497.70000 | 35747.28000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 900 | 32442.40000 | 31775.36000 | 32442.40000 | 31775.36000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 1000 | 32442.40000 | 31775.36000 | 32442.40000 | 31775.36000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 1100 | 18252.64000 | 17873.64000 | 18252.64000 | 17873.64000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 1200 | 18252.64000 | 17873.64000 | 18252.64000 | 17873.64000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 1300 | 14189.76000 | 13901.72000 | 14189.76000 | 13901.72000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 220 | 1400 | 14189.76000 | 13901.72000 | 14189.76000 | 13901.72000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 100 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 200 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 300 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 224 | 400 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 224 | 500 | 42478.32000 | 41614.20000 | 42341.88000 | 41477.76000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 600 | 42478.32000 | 41614.20000 | 42341.88000 | 41477.76000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 700 | 36893.37600 | 36142.95600 | 36770.58000 | 36020.16000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 800 | 36893.37600 | 36142.95600 | 36770.58000 | 36020.16000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 900 | 32794.11200 | 32127.07200 | 32684.96000 | 32017.92000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 1000 | 32794.11200 | 32127.07200 | 32684.96000 | 32017.92000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 1100 | 18449.72000 | 18070.72000 | 18389.08000 | 18010.08000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 1200 | 18449.72000 | 18070.72000 | 18389.08000 | 18010.08000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 1300 | 14341.36000 | 14053.32000 | 14295.88000 | 14007.84000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 224 | 1400 | 14341.36000 | 14053.32000 | 14295.88000 | 14007.84000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 100 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 200 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 300 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 228 | 400 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 228 | 500 | 42069.00000 | 41204.88000 | 42069.00000 | 41204.88000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 600 | 42069.00000 | 41204.88000 | 42069.00000 | 41204.88000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 700 | 36538.63200 | 35788.21200 | 36538.63200 | 35788.21200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 800 | 36538.63200 | 35788.21200 | 36538.63200 | 35788.21200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 900 | 32478.78400 | 31811.74400 | 32478.78400 | 31811.74400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 1000 | 32478.78400 | 31811.74400 | 32478.78400 | 31811.74400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 1100 | 18267.80000 | 17888.80000 | 18267.80000 | 17888.80000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 1200 | 18267.80000 | 17888.80000 | 18267.80000 | 17888.80000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 1300 | 14204.92000 | 13916.88000 | 14204.92000 | 13916.88000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 228 | 1400 | 14204.92000 | 13916.88000 | 14204.92000 | 13916.88000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 100 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 200 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 300 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 232 | 400 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 232 | 500 | 41553.56000 | 40704.60000 | 41553.56000 | 40704.60000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 600 | 41553.56000 | 40704.60000 | 41553.56000 | 40704.60000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 700 | 36088.38000 | 35351.60400 | 36088.38000 | 35351.60400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 800 | 36088.38000 | 35351.60400 | 36088.38000 | 35351.60400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 900 | 32078.56000 | 31423.64800 | 32078.56000 | 31423.64800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 1000 | 32078.56000 | 31423.64800 | 32078.56000 | 31423.64800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 1100 | 18040.40000 | 17676.56000 | 18040.40000 | 17676.56000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 1200 | 18040.40000 | 17676.56000 | 18040.40000 | 17676.56000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 1300 | 14038.16000 | 13750.12000 | 14038.16000 | 13750.12000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 232 | 1400 | 14038.16000 | 13750.12000 | 14038.16000 | 13750.12000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 100 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 200 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 300 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 236 | 400 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 236 | 500 | 43509.20000 | 41720.32000 | 42629.92000 | 41765.80000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 600 | 43509.20000 | 41720.32000 | 42629.92000 | 41765.80000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 700 | 37793.88000 | 36238.46400 | 37029.81600 | 36279.39600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 800 | 37793.88000 | 36238.46400 | 37029.81600 | 36279.39600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 900 | 33594.56000 | 32211.96800 | 32915.39200 | 32248.35200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 1000 | 33594.56000 | 32211.96800 | 32915.39200 | 32248.35200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 1100 | 18904.52000 | 18116.20000 | 18510.36000 | 18146.52000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 1200 | 18904.52000 | 18116.20000 | 18510.36000 | 18146.52000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 1300 | 14690.04000 | 14098.80000 | 14402.00000 | 14113.96000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 236 | 1400 | 14690.04000 | 14098.80000 | 14402.00000 | 14113.96000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 200 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 300 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 240 | 400 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 240 | 500 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 600 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 700 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 800 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 900 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 1000 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 1100 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 1200 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 1300 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 240 | 1400 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 100 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 200 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 300 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 244 | 400 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 244 | 500 | 42478.32000 | 41204.88000 | 43418.24000 | 42538.96000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 600 | 42478.32000 | 41204.88000 | 43418.24000 | 42538.96000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 700 | 36893.37600 | 35788.21200 | 37712.01600 | 36947.95200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 800 | 36893.37600 | 35788.21200 | 37712.01600 | 36947.95200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 900 | 32794.11200 | 31811.74400 | 33521.79200 | 32842.62400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 1000 | 32794.11200 | 31811.74400 | 33521.79200 | 32842.62400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 1100 | 18449.72000 | 17888.80000 | 18859.04000 | 18480.04000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 1200 | 18449.72000 | 17888.80000 | 18859.04000 | 18480.04000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 1300 | 14341.36000 | 13916.88000 | 14659.72000 | 14371.68000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 244 | 1400 | 14341.36000 | 13916.88000 | 14659.72000 | 14371.68000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 100 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 200 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 300 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 248 | 400 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 248 | 500 | 43418.24000 | 42538.96000 | 43418.24000 | 42538.96000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 600 | 43418.24000 | 42538.96000 | 43418.24000 | 42538.96000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 700 | 37712.01600 | 36947.95200 | 37712.01600 | 36947.95200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 800 | 37712.01600 | 36947.95200 | 37712.01600 | 36947.95200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 900 | 33521.79200 | 32842.62400 | 33521.79200 | 32842.62400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 1000 | 33521.79200 | 32842.62400 | 33521.79200 | 32842.62400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 1100 | 18859.04000 | 18480.04000 | 18859.04000 | 18480.04000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 1200 | 18859.04000 | 18480.04000 | 18859.04000 | 18480.04000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 1300 | 14659.72000 | 14371.68000 | 14659.72000 | 14371.68000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 248 | 1400 | 14659.72000 | 14371.68000 | 14659.72000 | 14371.68000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 100 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 200 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 300 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 252 | 400 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 252 | 500 | 42902.80000 | 42023.52000 | 42902.80000 | 42023.52000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 600 | 42902.80000 | 42023.52000 | 42902.80000 | 42023.52000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 700 | 37261.76400 | 36497.70000 | 37261.76400 | 36497.70000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 800 | 37261.76400 | 36497.70000 | 37261.76400 | 36497.70000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 900 | 33121.56800 | 32442.40000 | 33121.56800 | 32442.40000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 1000 | 33121.56800 | 32442.40000 | 33121.56800 | 32442.40000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 1100 | 18631.64000 | 18252.64000 | 18631.64000 | 18252.64000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 1200 | 18631.64000 | 18252.64000 | 18631.64000 | 18252.64000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 1300 | 14492.96000 | 14189.76000 | 14492.96000 | 14189.76000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 252 | 1400 | 14492.96000 | 14189.76000 | 14492.96000 | 14189.76000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 100 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 200 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 300 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 200 | SMT43 | ทองแท่ง 96.5% | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 256 | 400 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 256 | 500 | 45389.04000 | 44479.44000 | 45389.04000 | 44479.44000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 600 | 45389.04000 | 44479.44000 | 45389.04000 | 44479.44000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 700 | 39417.51600 | 38626.16400 | 39417.51600 | 38626.16400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 800 | 39417.51600 | 38626.16400 | 39417.51600 | 38626.16400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 900 | 35037.79200 | 34334.36800 | 35037.79200 | 34334.36800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 1000 | 35037.79200 | 34334.36800 | 35037.79200 | 34334.36800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 1100 | 19708.00000 | 19313.84000 | 19708.00000 | 19313.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 1200 | 19708.00000 | 19313.84000 | 19708.00000 | 19313.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 1300 | 15326.76000 | 15023.56000 | 15326.76000 | 15023.56000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 256 | 1400 | 15326.76000 | 15023.56000 | 15326.76000 | 15023.56000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 100 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 200 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 300 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 260 | 400 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 260 | 500 | 44615.88000 | 43706.28000 | 44615.88000 | 43706.28000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 600 | 44615.88000 | 43706.28000 | 44615.88000 | 43706.28000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 700 | 38748.96000 | 37957.61000 | 38748.96000 | 37957.60800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 800 | 38748.96000 | 37957.61000 | 38748.96000 | 37957.60800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 900 | 34443.52000 | 33740.10000 | 34443.52000 | 33740.09600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 1000 | 34443.52000 | 33740.10000 | 34443.52000 | 33740.09600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 1100 | 19374.48000 | 18980.32000 | 19374.48000 | 18980.32000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 1200 | 19374.48000 | 18980.32000 | 19374.48000 | 18980.32000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 1300 | 15069.04000 | 14765.84000 | 15069.04000 | 14765.84000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 260 | 1400 | 15069.04000 | 14765.84000 | 15069.04000 | 14765.84000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 100 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 200 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 300 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 264 | 400 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 264 | 500 | 43994.32000 | 43084.72000 | 43994.32000 | 43084.72000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 600 | 43994.32000 | 43084.72000 | 43994.32000 | 43084.72000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 700 | 38203.20000 | 37425.49200 | 38203.20000 | 37425.49200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 800 | 38203.20000 | 37425.49200 | 38203.20000 | 37425.49200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 900 | 33958.40000 | 33267.10400 | 33958.40000 | 33267.10400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 1000 | 33958.40000 | 33267.10400 | 33958.40000 | 33267.10400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 1100 | 19101.60000 | 18707.44000 | 19101.60000 | 18707.44000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 1200 | 19101.60000 | 18707.44000 | 19101.60000 | 18707.44000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 1300 | 14856.80000 | 14553.60000 | 14856.80000 | 14553.60000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 264 | 1400 | 14856.80000 | 14553.60000 | 14856.80000 | 14553.60000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 100 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 200 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 300 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 268 | 400 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 268 | 500 | 43888.20000 | 42993.76000 | 43888.20000 | 42993.76000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 600 | 43888.20000 | 42993.76000 | 43888.20000 | 42993.76000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 700 | 38121.33600 | 37343.62800 | 38121.33600 | 37343.62800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 800 | 38121.33600 | 37343.62800 | 38121.33600 | 37343.62800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 900 | 33885.63200 | 33194.33600 | 33885.63200 | 33194.33600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 1000 | 33885.63200 | 33194.33600 | 33885.63200 | 33194.33600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 1100 | 19056.12000 | 18677.12000 | 19056.12000 | 18677.12000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 1200 | 19056.12000 | 18677.12000 | 19056.12000 | 18677.12000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 1300 | 14826.48000 | 14523.28000 | 14826.48000 | 14523.28000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 268 | 1400 | 14826.48000 | 14523.28000 | 14826.48000 | 14523.28000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 100 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 200 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 300 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 272 | 400 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 272 | 500 | 44039.80000 | 43039.24000 | 43994.32000 | 43084.72000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 600 | 44039.80000 | 43039.24000 | 43994.32000 | 43084.72000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 700 | 38244.13200 | 37384.56000 | 38203.20000 | 37425.49200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 800 | 38244.13200 | 37384.56000 | 38203.20000 | 37425.49200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 900 | 33994.78400 | 33230.72000 | 33958.40000 | 33267.10400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 1000 | 33994.78400 | 33230.72000 | 33958.40000 | 33267.10400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 1100 | 19116.76000 | 18692.28000 | 19101.60000 | 18707.44000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 1200 | 19116.76000 | 18692.28000 | 19101.60000 | 18707.44000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 1300 | 14871.96000 | 14538.44000 | 14856.80000 | 14553.60000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 272 | 1400 | 14871.96000 | 14538.44000 | 14856.80000 | 14553.60000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 200 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 276 | 400 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 276 | 500 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 600 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 700 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 800 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 900 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 1000 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 1100 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 1200 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 1300 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 276 | 1400 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 100 | 43050.00000 | 42700.00000 | 43450.00000 | 42084.16000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 200 | 43050.00000 | 42700.00000 | 43450.00000 | 42084.16000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 280 | 400 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 280 | 500 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 600 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 700 | 38694.38000 | 37821.17000 | 38653.45200 | 37875.74400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 800 | 38694.38000 | 37821.17000 | 38653.45200 | 37875.74400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 900 | 34395.01000 | 33618.82000 | 34358.62400 | 33667.32800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 1000 | 34395.01000 | 33618.82000 | 34358.62400 | 33667.32800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 1100 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 1200 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 1300 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 280 | 1400 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 200 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 284 | 400 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 284 | 500 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 600 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 700 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 800 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 900 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 1000 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 1100 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 1200 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 1300 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 284 | 1400 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 100 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 200 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 300 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 288 | 400 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 288 | 500 | 45752.88000 | 44812.96000 | 45752.88000 | 44812.96000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 600 | 45752.88000 | 44812.96000 | 45752.88000 | 44812.96000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 700 | 39731.32800 | 38926.33200 | 39731.32800 | 38926.33200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 800 | 39731.32800 | 38926.33200 | 39731.32800 | 38926.33200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 900 | 35316.73600 | 34601.18400 | 35316.73600 | 34601.18400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 1000 | 35316.73600 | 34601.18400 | 35316.73600 | 34601.18400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 1100 | 19859.60000 | 19465.44000 | 19859.60000 | 19465.44000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 1200 | 19859.60000 | 19465.44000 | 19859.60000 | 19465.44000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 1300 | 15448.04000 | 15144.84000 | 15448.04000 | 15144.84000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 288 | 1400 | 15448.04000 | 15144.84000 | 15448.04000 | 15144.84000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 100 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 200 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 300 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 292 | 400 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 292 | 500 | 44767.48000 | 43857.88000 | 44873.60000 | 43948.84000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 600 | 44767.48000 | 43857.88000 | 44873.60000 | 43948.84000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 700 | 38885.40000 | 38094.04800 | 38967.26400 | 38175.91200 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 800 | 38885.40000 | 38094.04800 | 38967.26400 | 38175.91200 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 900 | 34564.80000 | 33861.37600 | 34637.56800 | 33934.14400 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 1000 | 34564.80000 | 33861.37600 | 34637.56800 | 33934.14400 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 1100 | 19450.28000 | 19040.96000 | 19480.60000 | 19086.44000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 1200 | 19450.28000 | 19040.96000 | 19480.60000 | 19086.44000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 1300 | 15114.52000 | 14811.32000 | 15160.00000 | 14841.64000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 292 | 1400 | 15114.52000 | 14811.32000 | 15160.00000 | 14841.64000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 100 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 200 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 300 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 296 | 400 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 296 | 500 | 44767.48000 | 43857.88000 | 44767.48000 | 43857.88000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 600 | 44767.48000 | 43857.88000 | 44767.48000 | 43857.88000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 700 | 38885.40000 | 38094.04800 | 38885.40000 | 38094.04800 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 800 | 38885.40000 | 38094.04800 | 38885.40000 | 38094.04800 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 900 | 34564.80000 | 33861.37600 | 34564.80000 | 33861.37600 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 1000 | 34564.80000 | 33861.37600 | 34564.80000 | 33861.37600 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 1100 | 19450.28000 | 19040.96000 | 19450.28000 | 19040.96000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 1200 | 19450.28000 | 19040.96000 | 19450.28000 | 19040.96000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 1300 | 15114.52000 | 14811.32000 | 15114.52000 | 14811.32000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 296 | 1400 | 15114.52000 | 14811.32000 | 15114.52000 | 14811.32000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 100 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 200 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 300 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 300 | 400 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 300 | 500 | 44555.24000 | 43660.80000 | 44555.24000 | 43660.80000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 600 | 44555.24000 | 43660.80000 | 44555.24000 | 43660.80000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 700 | 38694.38400 | 37916.67600 | 38694.38400 | 37916.67600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 800 | 38694.38400 | 37916.67600 | 38694.38400 | 37916.67600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 900 | 34395.00800 | 33703.71200 | 34395.00800 | 33703.71200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 1000 | 34395.00800 | 33703.71200 | 34395.00800 | 33703.71200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 1100 | 19344.16000 | 18965.16000 | 19344.16000 | 18965.16000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 1200 | 19344.16000 | 18965.16000 | 19344.16000 | 18965.16000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 1300 | 15053.88000 | 14750.68000 | 15053.88000 | 14750.68000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 300 | 1400 | 15053.88000 | 14750.68000 | 15053.88000 | 14750.68000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 200 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 300 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 304 | 400 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 304 | 500 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 600 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 700 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 800 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 900 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 1000 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 1100 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 1200 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 1300 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 304 | 1400 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 200 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 300 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 308 | 400 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 308 | 500 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 600 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 700 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 800 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 900 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 1000 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 1100 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 1200 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 1300 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 308 | 1400 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 100 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 200 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 300 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 312 | 400 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 312 | 500 | 44509.76000 | 43615.32000 | 44509.76000 | 43615.32000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 600 | 44509.76000 | 43615.32000 | 44509.76000 | 43615.32000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 700 | 38653.45200 | 37875.74400 | 38653.45200 | 37875.74400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 800 | 38653.45200 | 37875.74400 | 38653.45200 | 37875.74400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 900 | 34358.62400 | 33667.32800 | 34358.62400 | 33667.32800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 1000 | 34358.62400 | 33667.32800 | 34358.62400 | 33667.32800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 1100 | 19329.00000 | 18934.84000 | 19329.00000 | 18934.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 1200 | 19329.00000 | 18934.84000 | 19329.00000 | 18934.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 1300 | 15038.72000 | 14735.52000 | 15038.72000 | 14735.52000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 312 | 1400 | 15038.72000 | 14735.52000 | 15038.72000 | 14735.52000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 100 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 200 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 300 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 316 | 400 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 316 | 500 | 44464.28000 | 43554.68000 | 44509.76000 | 43615.32000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 600 | 44464.28000 | 43554.68000 | 44509.76000 | 43615.32000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 700 | 38612.52000 | 37821.16800 | 38653.45200 | 37875.74400 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 800 | 38612.52000 | 37821.16800 | 38653.45200 | 37875.74400 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 900 | 34322.24000 | 33618.81600 | 34358.62400 | 33667.32800 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 1000 | 34322.24000 | 33618.81600 | 34358.62400 | 33667.32800 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 1100 | 19313.84000 | 18904.52000 | 19329.00000 | 18934.84000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 1200 | 19313.84000 | 18904.52000 | 19329.00000 | 18934.84000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 1300 | 15008.40000 | 14705.20000 | 15038.72000 | 14735.52000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 316 | 1400 | 15008.40000 | 14705.20000 | 15038.72000 | 14735.52000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 100 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 200 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 300 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 320 | 400 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 320 | 500 | 44661.36000 | 43706.28000 | 44555.24000 | 43660.80000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 600 | 44661.36000 | 43706.28000 | 44555.24000 | 43660.80000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 700 | 38789.89000 | 37957.61000 | 38694.38400 | 37916.67600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 800 | 38789.89000 | 37957.61000 | 38694.38400 | 37916.67600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 900 | 34479.90000 | 33740.10000 | 34395.00800 | 33703.71200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 1000 | 34479.90000 | 33740.10000 | 34395.00800 | 33703.71200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 1100 | 19389.64000 | 18980.32000 | 19344.16000 | 18965.16000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 1200 | 19389.64000 | 18980.32000 | 19344.16000 | 18965.16000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 1300 | 15084.20000 | 14765.84000 | 15053.88000 | 14750.68000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 320 | 1400 | 15084.20000 | 14765.84000 | 15053.88000 | 14750.68000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 100 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 200 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 300 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 324 | 400 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 324 | 500 | 44464.28000 | 43448.56000 | 44418.80000 | 43494.04000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 600 | 44464.28000 | 43448.56000 | 44418.80000 | 43494.04000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 700 | 38612.52000 | 37739.30400 | 38571.58800 | 37780.23600 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 800 | 38612.52000 | 37739.30400 | 38571.58800 | 37780.23600 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 900 | 34322.24000 | 33546.04800 | 34285.85600 | 33582.43200 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 1000 | 34322.24000 | 33546.04800 | 34285.85600 | 33582.43200 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 1100 | 19313.84000 | 18874.20000 | 19283.52000 | 18889.36000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 1200 | 19313.84000 | 18874.20000 | 19283.52000 | 18889.36000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 1300 | 15008.40000 | 14674.88000 | 14993.24000 | 14690.04000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 324 | 1400 | 15008.40000 | 14674.88000 | 14993.24000 | 14690.04000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 100 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 200 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 300 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 328 | 400 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 328 | 500 | 44145.92000 | 43251.48000 | 43933.68000 | 43039.24000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 600 | 44145.92000 | 43251.48000 | 43933.68000 | 43039.24000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 700 | 38339.64000 | 37561.93200 | 38162.26800 | 37384.56000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 800 | 38339.64000 | 37561.93200 | 38162.26800 | 37384.56000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 900 | 34079.68000 | 33388.38400 | 33922.01600 | 33230.72000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 1000 | 34079.68000 | 33388.38400 | 33922.01600 | 33230.72000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 1100 | 19177.40000 | 18783.24000 | 19086.44000 | 18692.28000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 1200 | 19177.40000 | 18783.24000 | 19086.44000 | 18692.28000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 1300 | 14902.28000 | 14614.24000 | 14841.64000 | 14538.44000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 328 | 1400 | 14902.28000 | 14614.24000 | 14841.64000 | 14538.44000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 100 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 200 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 300 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 332 | 400 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 332 | 500 | 45070.68000 | 43342.44000 | 48648.44000 | 47678.20000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 600 | 45070.68000 | 43342.44000 | 48648.44000 | 47678.20000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 700 | 39144.64000 | 37643.80000 | 42255.46800 | 41409.54000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 800 | 39144.64000 | 37643.80000 | 42255.46800 | 41409.54000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 900 | 34795.23000 | 33461.15000 | 37560.41600 | 36808.48000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 1000 | 34795.23000 | 33461.15000 | 37560.41600 | 36808.48000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 1100 | 19571.56000 | 18828.72000 | 21133.04000 | 20708.56000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 1200 | 19571.56000 | 18828.72000 | 21133.04000 | 20708.56000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 1300 | 15220.64000 | 14644.56000 | 16433.44000 | 16099.92000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 332 | 1400 | 15220.64000 | 14644.56000 | 16433.44000 | 16099.92000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 100 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 200 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 205 | SMT46 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 300 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 336 | 400 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 336 | 500 | 41978.04000 | 40704.60000 | 48648.44000 | 47678.20000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 600 | 41978.04000 | 40704.60000 | 48648.44000 | 47678.20000 | 203 | SMT44-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 700 | 36456.76800 | 35351.60400 | 42255.46800 | 41409.54000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 800 | 36456.76800 | 35351.60400 | 42255.46800 | 41409.54000 | 223 | SMT63-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 900 | 32406.01600 | 31423.64800 | 37560.41600 | 36808.48000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 1000 | 32406.01600 | 31423.64800 | 37560.41600 | 36808.48000 | 225 | SMT64-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 1100 | 18222.32000 | 17676.56000 | 21133.04000 | 20708.56000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 1200 | 18222.32000 | 17676.56000 | 21133.04000 | 20708.56000 | 227 | SMT65-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 1300 | 14174.60000 | 13750.12000 | 16433.44000 | 16099.92000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 336 | 1400 | 14174.60000 | 13750.12000 | 16433.44000 | 16099.92000 | 229 | SMT66-1 | ราคาทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 100 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 193 | SMT36 | ทองรูปพรรณ 96.5 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 200 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 205 | SMT46 | ทองรูปพรรณ รวมค่ากำเหน็จ | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 300 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 200 | SMT43 | ทองแท่ง | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 340 | 400 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 201 | SMT43-1 | ทองแท่งรวมค่าบล็อค | 310 | SA4-103 | บาท (ทองแท่ง) | 0000-00-00 00:00:00  |
| 340 | 500 | 48345.24000 | 47359.84000 | 48345.24000 | 47359.84000 | 202 | SMT44 | ทองรูปพรรณ 99.9 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 600 | 48345.24000 | 47359.84000 | 48345.24000 | 47359.84000 | 203 | SMT44-1 | ทองรูปพรรณ รวมค่ากำเหน็จ 99.99 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 700 | 41982.58800 | 41136.66000 | 41982.58800 | 41136.66000 | 222 | SMT63 | ทองรูปพรรณ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 800 | 41982.58800 | 41136.66000 | 41982.58800 | 41136.66000 | 223 | SMT63-1 | ทองรูปพรรณ รวมค่ากำเหน็จ 90 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 900 | 37317.85600 | 36565.92000 | 37317.85600 | 36565.92000 | 224 | SMT64 | ทองรูปพรรณ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 1000 | 37317.85600 | 36565.92000 | 37317.85600 | 36565.92000 | 225 | SMT64-1 | ทองรูปพรรณ รวมค่ากำเหน็จ 80 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 1100 | 20996.60000 | 20572.12000 | 20996.60000 | 20572.12000 | 226 | SMT65 | ทองรูปพรรณ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 1200 | 20996.60000 | 20572.12000 | 20996.60000 | 20572.12000 | 227 | SMT65-1 | ทองรูปพรรณ รวมค่ากำเหน็จ 50 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 1300 | 16327.32000 | 15993.80000 | 16327.32000 | 15993.80000 | 228 | SMT66 | ทองรูปพรรณ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 340 | 1400 | 16327.32000 | 15993.80000 | 16327.32000 | 15993.80000 | 229 | SMT66-1 | ทองรูปพรรณ รวมค่ากำเหน็จ 40 | 308 | SA4-83 | บาท | 0000-00-00 00:00:00  |
| 344 | 100 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 252 | AA233AA | AA233AA | 317 | AA233AA | AA233AA | 2026-09-23 13:57:57  |

(631 แถว)

## `companypricecompanypricematerialgrouppriceitem`

| COMPANYPRICEID | DETAILORDERNO | COMPANY_SELLPRICE | COMPANY_REDEMPTION_PRICE | ASSOCIATION_SELLPRICE | ASSOCIATION_REDEMPTION_PRICE | WEIGHT_UNITID | WEIGHT_UNITCODE | WEIGHT_UNITNAME | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALGROUPNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 165 | 100 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 200 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 300 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 400 | 35125.72000 | 34382.88000 | 35125.72000 | 34382.88000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 500 | 30507.98400 | 29866.71600 | 30507.98400 | 29866.71600 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 600 | 27118.20800 | 26548.19200 | 27118.20800 | 26548.19200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 700 | 15250.96000 | 14932.60000 | 15250.96000 | 14932.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 165 | 800 | 11870.28000 | 11612.56000 | 11870.28000 | 11612.56000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 100 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 200 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 300 | 35125.72000 | 34382.88000 | 35125.72000 | 34382.88000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 400 | 30507.98400 | 29866.71600 | 30507.98400 | 29866.71600 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 500 | 27118.20800 | 26548.19200 | 27118.20800 | 26548.19200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 600 | 15250.96000 | 14932.60000 | 15250.96000 | 14932.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 166 | 700 | 11870.28000 | 11612.56000 | 11870.28000 | 11612.56000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 167 | 100 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 167 | 200 | 33900.00000 | 33800.00000 | 33900.00000 | 33800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 167 | 300 | 33900.00000 | 33800.00000 | 34400.00000 | 33185.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 167 | 400 | 35125.72000 | 34382.88000 | 35125.72000 | 34382.88000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 169 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 500 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 600 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 700 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 169 | 800 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 300 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 400 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 500 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 600 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 170 | 700 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 171 | 100 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 171 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 171 | 300 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 171 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 100 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 173 | 200 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 300 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 400 | 35034.76000 | 34291.92000 | 35034.76000 | 34291.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 500 | 30426.12000 | 29784.85200 | 30426.12000 | 29784.85200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 600 | 27045.44000 | 26475.42400 | 27045.44000 | 26475.42400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 700 | 15220.64000 | 14887.12000 | 15220.64000 | 14887.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 173 | 800 | 11839.96000 | 11582.24000 | 11839.96000 | 11582.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 100 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 174 | 200 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 300 | 35034.76000 | 34291.92000 | 35034.76000 | 34291.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 400 | 30426.12000 | 29784.85200 | 30426.12000 | 29784.85200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 500 | 27045.44000 | 26475.42400 | 27045.44000 | 26475.42400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 600 | 15220.64000 | 14887.12000 | 15220.64000 | 14887.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 174 | 700 | 11839.96000 | 11582.24000 | 11839.96000 | 11582.24000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 175 | 100 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 175 | 200 | 33800.00000 | 33700.00000 | 33800.00000 | 33700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 175 | 300 | 33800.00000 | 33700.00000 | 34300.00000 | 33094.28000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 175 | 400 | 35034.76000 | 34291.92000 | 35034.76000 | 34291.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 177 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 177 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 177 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 177 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 177 | 500 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 177 | 600 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 177 | 700 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 177 | 800 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 178 | 300 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 400 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 500 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 600 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 178 | 700 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 179 | 100 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 179 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 179 | 300 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 179 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 181 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 181 | 200 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 181 | 300 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 181 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 181 | 500 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 181 | 600 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 181 | 700 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 181 | 800 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 100 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 182 | 300 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 400 | 30371.54400 | 29743.92000 | 30371.54400 | 29743.92000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 500 | 26996.92800 | 26439.04000 | 26996.92800 | 26439.04000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 600 | 15190.32000 | 14871.96000 | 15190.32000 | 14871.96000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 182 | 700 | 11809.64000 | 11567.08000 | 11809.64000 | 11567.08000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 183 | 100 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 183 | 200 | 33750.00000 | 33650.00000 | 33750.00000 | 33650.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 183 | 300 | 33750.00000 | 33650.00000 | 34250.00000 | 33048.80000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 183 | 400 | 34974.12000 | 34246.44000 | 34974.12000 | 34246.44000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 185 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 185 | 200 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 185 | 300 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 185 | 400 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 185 | 500 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 185 | 600 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 185 | 700 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 185 | 800 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 200 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 186 | 300 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 400 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 500 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 600 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 186 | 700 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 187 | 100 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 187 | 200 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 187 | 300 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 187 | 400 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 189 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 189 | 200 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 189 | 300 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 189 | 400 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 189 | 500 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 189 | 600 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 189 | 700 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 189 | 800 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 100 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 200 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 190 | 300 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 400 | 30057.73200 | 29430.10800 | 30057.73200 | 29430.10800 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 500 | 26717.98400 | 26160.09600 | 26717.98400 | 26160.09600 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 600 | 15023.56000 | 14720.36000 | 15023.56000 | 14720.36000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 190 | 700 | 11688.36000 | 11445.80000 | 11688.36000 | 11445.80000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 191 | 100 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 191 | 200 | 33400.00000 | 33300.00000 | 33400.00000 | 33300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 191 | 300 | 33400.00000 | 33300.00000 | 33900.00000 | 32700.12000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 191 | 400 | 34610.28000 | 33882.60000 | 34610.28000 | 33882.60000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 193 | 100 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 193 | 200 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 193 | 300 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 193 | 400 | 35686.64000 | 34958.96000 | 35686.64000 | 34958.96000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 193 | 500 | 30999.16800 | 30357.90000 | 30999.16800 | 30357.90000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 193 | 600 | 27554.81600 | 26984.80000 | 27554.81600 | 26984.80000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 193 | 700 | 15493.52000 | 15175.16000 | 15493.52000 | 15175.16000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 193 | 800 | 12052.20000 | 11809.64000 | 12052.20000 | 11809.64000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 100 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 200 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 194 | 300 | 35686.64000 | 34958.96000 | 35686.64000 | 34958.96000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 400 | 30999.16800 | 30357.90000 | 30999.16800 | 30357.90000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 500 | 27554.81600 | 26984.80000 | 27554.81600 | 26984.80000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 600 | 15493.52000 | 15175.16000 | 15493.52000 | 15175.16000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 194 | 700 | 12052.20000 | 11809.64000 | 12052.20000 | 11809.64000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 195 | 100 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 195 | 200 | 34450.00000 | 34350.00000 | 34450.00000 | 34350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 195 | 300 | 34450.00000 | 34350.00000 | 34950.00000 | 33731.00000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 195 | 400 | 35686.64000 | 34958.96000 | 35686.64000 | 34958.96000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 197 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 197 | 200 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 197 | 300 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 197 | 400 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 197 | 500 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 197 | 600 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 197 | 700 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 197 | 800 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 200 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 198 | 300 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 400 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 500 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 600 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 198 | 700 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 199 | 100 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 199 | 200 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 199 | 300 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 199 | 400 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 201 | 100 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 201 | 200 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 201 | 300 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 201 | 400 | 41750.64000 | 40901.68000 | 41750.64000 | 40901.68000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 201 | 500 | 36265.75200 | 35528.97600 | 36265.75200 | 35528.97600 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 201 | 600 | 32236.22400 | 31581.31200 | 32236.22400 | 31581.31200 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 201 | 700 | 18131.36000 | 17767.52000 | 18131.36000 | 17767.52000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 201 | 800 | 14098.80000 | 13810.76000 | 14098.80000 | 13810.76000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 100 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 200 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 202 | 300 | 41750.64000 | 40901.68000 | 41750.64000 | 40901.68000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 400 | 36265.75200 | 35528.97600 | 36265.75200 | 35528.97600 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 500 | 32236.22400 | 31581.31200 | 32236.22400 | 31581.31200 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 600 | 18131.36000 | 17767.52000 | 18131.36000 | 17767.52000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 202 | 700 | 14098.80000 | 13810.76000 | 14098.80000 | 13810.76000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 203 | 100 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 203 | 200 | 40300.00000 | 40200.00000 | 40300.00000 | 40200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 203 | 300 | 40300.00000 | 40200.00000 | 40800.00000 | 39476.64000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 203 | 400 | 41750.64000 | 40901.68000 | 41750.64000 | 40901.68000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 205 | 100 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 205 | 200 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 205 | 300 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 205 | 400 | 41917.40000 | 41068.44000 | 41917.40000 | 41068.44000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 205 | 500 | 36402.19200 | 35665.41600 | 36402.19200 | 35665.41600 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 205 | 600 | 32357.50400 | 31702.59200 | 32357.50400 | 31702.59200 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 205 | 700 | 18207.16000 | 17828.16000 | 18207.16000 | 17828.16000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 205 | 800 | 14159.44000 | 13871.40000 | 14159.44000 | 13871.40000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 100 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 200 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 206 | 300 | 41917.40000 | 41068.44000 | 41917.40000 | 41068.44000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 400 | 36402.19200 | 35665.41600 | 36402.19200 | 35665.41600 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 500 | 32357.50400 | 31702.59200 | 32357.50400 | 31702.59200 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 600 | 18207.16000 | 17828.16000 | 18207.16000 | 17828.16000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 206 | 700 | 14159.44000 | 13871.40000 | 14159.44000 | 13871.40000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 207 | 100 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 207 | 200 | 40450.00000 | 40350.00000 | 40450.00000 | 40350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 207 | 300 | 40450.00000 | 40350.00000 | 40950.00000 | 39628.24000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 207 | 400 | 41917.40000 | 41068.44000 | 41917.40000 | 41068.44000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 209 | 100 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 209 | 200 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 209 | 300 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 209 | 400 | 41978.04000 | 41113.92000 | 41978.04000 | 41113.92000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 209 | 500 | 36456.76800 | 35706.34800 | 36456.76800 | 35706.34800 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 209 | 600 | 32406.01600 | 31738.97600 | 32406.01600 | 31738.97600 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 209 | 700 | 18222.32000 | 17858.48000 | 18222.32000 | 17858.48000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 209 | 800 | 14174.60000 | 13886.56000 | 14174.60000 | 13886.56000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 100 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 200 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 210 | 300 | 41978.04000 | 41113.92000 | 41978.04000 | 41113.92000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 400 | 36456.76800 | 35706.34800 | 36456.76800 | 35706.34800 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 500 | 32406.01600 | 31738.97600 | 32406.01600 | 31738.97600 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 600 | 18222.32000 | 17858.48000 | 18222.32000 | 17858.48000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 210 | 700 | 14174.60000 | 13886.56000 | 14174.60000 | 13886.56000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 211 | 100 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 211 | 200 | 40500.00000 | 40400.00000 | 40500.00000 | 40400.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 211 | 300 | 40500.00000 | 40400.00000 | 41000.00000 | 39673.72000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 211 | 400 | 41978.04000 | 41113.92000 | 41978.04000 | 41113.92000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 213 | 100 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 213 | 200 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 213 | 300 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 213 | 400 | 42629.92000 | 41765.80000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 213 | 500 | 37029.81600 | 36279.39600 | 37029.81600 | 36279.39600 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 213 | 600 | 32915.39200 | 32248.35200 | 32915.39200 | 32248.35200 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 213 | 700 | 18510.36000 | 18146.52000 | 18510.36000 | 18146.52000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 213 | 800 | 14402.00000 | 14113.96000 | 14402.00000 | 14113.96000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 100 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 200 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 214 | 300 | 42629.92000 | 41765.80000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 400 | 37029.81600 | 36279.39600 | 37029.81600 | 36279.39600 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 500 | 32915.39200 | 32248.35200 | 32915.39200 | 32248.35200 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 600 | 18510.36000 | 18146.52000 | 18510.36000 | 18146.52000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 214 | 700 | 14402.00000 | 14113.96000 | 14402.00000 | 14113.96000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 215 | 100 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 215 | 200 | 41150.00000 | 41050.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 215 | 300 | 41150.00000 | 41050.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 215 | 400 | 42629.92000 | 41765.80000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 217 | 100 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 217 | 200 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 217 | 300 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 217 | 400 | 41871.92000 | 41007.80000 | 41871.92000 | 41007.80000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 217 | 500 | 36361.26000 | 35610.84000 | 36361.26000 | 35610.84000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 217 | 600 | 32321.12000 | 31654.08000 | 32321.12000 | 31654.08000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 217 | 700 | 18176.84000 | 17813.00000 | 18176.84000 | 17813.00000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 217 | 800 | 14144.28000 | 13841.08000 | 14144.28000 | 13841.08000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 100 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 200 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 218 | 300 | 41871.92000 | 41007.80000 | 41871.92000 | 41007.80000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 400 | 36361.26000 | 35610.84000 | 36361.26000 | 35610.84000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 500 | 32321.12000 | 31654.08000 | 32321.12000 | 31654.08000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 600 | 18176.84000 | 17813.00000 | 18176.84000 | 17813.00000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 218 | 700 | 14144.28000 | 13841.08000 | 14144.28000 | 13841.08000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 219 | 100 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 219 | 200 | 40400.00000 | 40300.00000 | 40400.00000 | 40300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 219 | 300 | 40400.00000 | 40300.00000 | 40900.00000 | 39567.60000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 219 | 400 | 41871.92000 | 41007.80000 | 41871.92000 | 41007.80000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 221 | 100 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 221 | 200 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 221 | 300 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 221 | 400 | 42023.52000 | 41159.40000 | 42023.52000 | 41159.40000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 221 | 500 | 36497.70000 | 35747.28000 | 36497.70000 | 35747.28000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 221 | 600 | 32442.40000 | 31775.36000 | 32442.40000 | 31775.36000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 221 | 700 | 18252.64000 | 17873.64000 | 18252.64000 | 17873.64000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 221 | 800 | 14189.76000 | 13901.72000 | 14189.76000 | 13901.72000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 100 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 200 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 222 | 300 | 42023.52000 | 41159.40000 | 42023.52000 | 41159.40000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 400 | 36497.70000 | 35747.28000 | 36497.70000 | 35747.28000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 500 | 32442.40000 | 31775.36000 | 32442.40000 | 31775.36000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 600 | 18252.64000 | 17873.64000 | 18252.64000 | 17873.64000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 222 | 700 | 14189.76000 | 13901.72000 | 14189.76000 | 13901.72000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 223 | 100 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 223 | 200 | 40550.00000 | 40450.00000 | 40550.00000 | 40450.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 223 | 300 | 40550.00000 | 40450.00000 | 41050.00000 | 39719.20000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 223 | 400 | 42023.52000 | 41159.40000 | 42023.52000 | 41159.40000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 225 | 100 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 225 | 200 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 225 | 300 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 225 | 400 | 42478.32000 | 41614.20000 | 42341.88000 | 41477.76000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 225 | 500 | 36893.37600 | 36142.95600 | 36770.58000 | 36020.16000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 225 | 600 | 32794.11200 | 32127.07200 | 32684.96000 | 32017.92000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 225 | 700 | 18449.72000 | 18070.72000 | 18389.08000 | 18010.08000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 225 | 800 | 14341.36000 | 14053.32000 | 14295.88000 | 14007.84000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 100 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 200 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 226 | 300 | 42478.32000 | 41614.20000 | 42341.88000 | 41477.76000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 400 | 36893.37600 | 36142.95600 | 36770.58000 | 36020.16000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 500 | 32794.11200 | 32127.07200 | 32684.96000 | 32017.92000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 600 | 18449.72000 | 18070.72000 | 18389.08000 | 18010.08000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 226 | 700 | 14341.36000 | 14053.32000 | 14295.88000 | 14007.84000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 227 | 100 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 227 | 200 | 41000.00000 | 40900.00000 | 40850.00000 | 40750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 227 | 300 | 41000.00000 | 40900.00000 | 41350.00000 | 40022.40000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 227 | 400 | 42478.32000 | 41614.20000 | 42341.88000 | 41477.76000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 229 | 100 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 229 | 200 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 229 | 300 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 229 | 400 | 42069.00000 | 41204.88000 | 42069.00000 | 41204.88000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 229 | 500 | 36538.63200 | 35788.21200 | 36538.63200 | 35788.21200 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 229 | 600 | 32478.78400 | 31811.74400 | 32478.78400 | 31811.74400 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 229 | 700 | 18267.80000 | 17888.80000 | 18267.80000 | 17888.80000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 229 | 800 | 14204.92000 | 13916.88000 | 14204.92000 | 13916.88000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 100 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 200 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 230 | 300 | 42069.00000 | 41204.88000 | 42069.00000 | 41204.88000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 400 | 36538.63200 | 35788.21200 | 36538.63200 | 35788.21200 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 500 | 32478.78400 | 31811.74400 | 32478.78400 | 31811.74400 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 600 | 18267.80000 | 17888.80000 | 18267.80000 | 17888.80000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 230 | 700 | 14204.92000 | 13916.88000 | 14204.92000 | 13916.88000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 231 | 100 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 231 | 200 | 40600.00000 | 40500.00000 | 40600.00000 | 40500.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 231 | 300 | 40600.00000 | 40500.00000 | 41100.00000 | 39764.68000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 231 | 400 | 42069.00000 | 41204.88000 | 42069.00000 | 41204.88000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 233 | 100 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 233 | 200 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 233 | 300 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 233 | 400 | 41553.56000 | 40704.60000 | 41553.56000 | 40704.60000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 233 | 500 | 36088.38000 | 35351.60400 | 36088.38000 | 35351.60400 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 233 | 600 | 32078.56000 | 31423.64800 | 32078.56000 | 31423.64800 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 233 | 700 | 18040.40000 | 17676.56000 | 18040.40000 | 17676.56000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 233 | 800 | 14038.16000 | 13750.12000 | 14038.16000 | 13750.12000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 100 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 200 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 234 | 300 | 41553.56000 | 40704.60000 | 41553.56000 | 40704.60000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 400 | 36088.38000 | 35351.60400 | 36088.38000 | 35351.60400 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 500 | 32078.56000 | 31423.64800 | 32078.56000 | 31423.64800 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 600 | 18040.40000 | 17676.56000 | 18040.40000 | 17676.56000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 234 | 700 | 14038.16000 | 13750.12000 | 14038.16000 | 13750.12000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 235 | 100 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 235 | 200 | 40100.00000 | 40000.00000 | 40100.00000 | 40000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 235 | 300 | 40100.00000 | 40000.00000 | 40600.00000 | 39279.56000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 235 | 400 | 41553.56000 | 40704.60000 | 41553.56000 | 40704.60000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 237 | 100 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 237 | 200 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 237 | 300 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 237 | 400 | 43509.20000 | 41720.32000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 237 | 500 | 37793.88000 | 36238.46400 | 37029.81600 | 36279.39600 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 237 | 600 | 33594.56000 | 32211.96800 | 32915.39200 | 32248.35200 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 237 | 700 | 18904.52000 | 18116.20000 | 18510.36000 | 18146.52000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 237 | 800 | 14690.04000 | 14098.80000 | 14402.00000 | 14113.96000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 100 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 200 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 238 | 300 | 43509.20000 | 41720.32000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 400 | 37793.88000 | 36238.46400 | 37029.81600 | 36279.39600 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 500 | 33594.56000 | 32211.96800 | 32915.39200 | 32248.35200 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 600 | 18904.52000 | 18116.20000 | 18510.36000 | 18146.52000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 238 | 700 | 14690.04000 | 14098.80000 | 14402.00000 | 14113.96000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 239 | 100 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 239 | 200 | 42000.00000 | 41000.00000 | 41150.00000 | 41050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 239 | 300 | 42000.00000 | 41000.00000 | 41650.00000 | 40310.44000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 239 | 400 | 43509.20000 | 41720.32000 | 42629.92000 | 41765.80000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 241 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 241 | 200 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 241 | 300 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 241 | 400 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 241 | 500 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 241 | 600 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 241 | 700 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 241 | 800 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 100 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 200 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 242 | 300 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 400 | 37302.69600 | 36538.63200 | 37302.69600 | 36538.63200 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 500 | 33157.95200 | 32478.78400 | 33157.95200 | 32478.78400 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 600 | 18646.80000 | 18267.80000 | 18646.80000 | 18267.80000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 242 | 700 | 14508.12000 | 14204.92000 | 14508.12000 | 14204.92000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 243 | 100 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 243 | 200 | 41450.00000 | 41350.00000 | 41450.00000 | 41350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 243 | 300 | 41450.00000 | 41350.00000 | 41950.00000 | 40598.48000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 243 | 400 | 42948.28000 | 42069.00000 | 42948.28000 | 42069.00000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 245 | 100 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 245 | 200 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 245 | 300 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 245 | 400 | 42478.32000 | 41204.88000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 245 | 500 | 36893.37600 | 35788.21200 | 37712.01600 | 36947.95200 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 245 | 600 | 32794.11200 | 31811.74400 | 33521.79200 | 32842.62400 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 245 | 700 | 18449.72000 | 17888.80000 | 18859.04000 | 18480.04000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 245 | 800 | 14341.36000 | 13916.88000 | 14659.72000 | 14371.68000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 100 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 200 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 246 | 300 | 42478.32000 | 41204.88000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 400 | 36893.37600 | 35788.21200 | 37712.01600 | 36947.95200 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 500 | 32794.11200 | 31811.74400 | 33521.79200 | 32842.62400 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 600 | 18449.72000 | 17888.80000 | 18859.04000 | 18480.04000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 246 | 700 | 14341.36000 | 13916.88000 | 14659.72000 | 14371.68000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 247 | 100 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 247 | 200 | 41000.00000 | 40500.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 247 | 300 | 41000.00000 | 40500.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 247 | 400 | 42478.32000 | 41204.88000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 249 | 100 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 249 | 200 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 249 | 300 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 249 | 400 | 43418.24000 | 42538.96000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 249 | 500 | 37712.01600 | 36947.95200 | 37712.01600 | 36947.95200 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 249 | 600 | 33521.79200 | 32842.62400 | 33521.79200 | 32842.62400 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 249 | 700 | 18859.04000 | 18480.04000 | 18859.04000 | 18480.04000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 249 | 800 | 14659.72000 | 14371.68000 | 14659.72000 | 14371.68000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 100 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 200 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 250 | 300 | 43418.24000 | 42538.96000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 400 | 37712.01600 | 36947.95200 | 37712.01600 | 36947.95200 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 500 | 33521.79200 | 32842.62400 | 33521.79200 | 32842.62400 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 600 | 18859.04000 | 18480.04000 | 18859.04000 | 18480.04000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 250 | 700 | 14659.72000 | 14371.68000 | 14659.72000 | 14371.68000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 251 | 100 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 251 | 200 | 41900.00000 | 41800.00000 | 41900.00000 | 41800.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 251 | 300 | 41900.00000 | 41800.00000 | 42400.00000 | 41053.28000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 251 | 400 | 43418.24000 | 42538.96000 | 43418.24000 | 42538.96000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 253 | 100 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 253 | 200 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 253 | 300 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 253 | 400 | 42902.80000 | 42023.52000 | 42902.80000 | 42023.52000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 253 | 500 | 37261.76400 | 36497.70000 | 37261.76400 | 36497.70000 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 253 | 600 | 33121.56800 | 32442.40000 | 33121.56800 | 32442.40000 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 253 | 700 | 18631.64000 | 18252.64000 | 18631.64000 | 18252.64000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 253 | 800 | 14492.96000 | 14189.76000 | 14492.96000 | 14189.76000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 100 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 200 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 254 | 300 | 42902.80000 | 42023.52000 | 42902.80000 | 42023.52000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 400 | 37261.76400 | 36497.70000 | 37261.76400 | 36497.70000 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 500 | 33121.56800 | 32442.40000 | 33121.56800 | 32442.40000 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 600 | 18631.64000 | 18252.64000 | 18631.64000 | 18252.64000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 254 | 700 | 14492.96000 | 14189.76000 | 14492.96000 | 14189.76000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 255 | 100 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 255 | 200 | 41400.00000 | 41300.00000 | 41400.00000 | 41300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 255 | 300 | 41400.00000 | 41300.00000 | 41900.00000 | 40553.00000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 255 | 400 | 42902.80000 | 42023.52000 | 42902.80000 | 42023.52000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 257 | 100 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 308 | SA4-83 | บาท | 1001915 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 257 | 200 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 308 | SA4-83 | บาท | 1001942 | SMG36-03 | สินค้าทองเก่า | 0000-00-00 00:00:00  |
| 257 | 300 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001933 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 257 | 400 | 45389.04000 | 44479.44000 | 45389.04000 | 44479.44000 | 308 | SA4-83 | บาท | 1001934 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 257 | 500 | 39417.51600 | 38626.16400 | 39417.51600 | 38626.16400 | 308 | SA4-83 | บาท | 1001941 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 257 | 600 | 35037.79200 | 34334.36800 | 35037.79200 | 34334.36800 | 308 | SA4-83 | บาท | 1001932 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 257 | 700 | 19708.00000 | 19313.84000 | 19708.00000 | 19313.84000 | 308 | SA4-83 | บาท | 1001931 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 257 | 800 | 15326.76000 | 15023.56000 | 15326.76000 | 15023.56000 | 308 | SA4-83 | บาท | 1001930 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 100 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 308 | SA4-83 | บาท | 1001918 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 200 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001939 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 258 | 300 | 45389.04000 | 44479.44000 | 45389.04000 | 44479.44000 | 308 | SA4-83 | บาท | 1001940 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 400 | 39417.51600 | 38626.16400 | 39417.51600 | 38626.16400 | 308 | SA4-83 | บาท | 1001938 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 500 | 35037.79200 | 34334.36800 | 35037.79200 | 34334.36800 | 308 | SA4-83 | บาท | 1001937 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 600 | 19708.00000 | 19313.84000 | 19708.00000 | 19313.84000 | 308 | SA4-83 | บาท | 1001936 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 258 | 700 | 15326.76000 | 15023.56000 | 15326.76000 | 15023.56000 | 308 | SA4-83 | บาท | 1001935 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 259 | 100 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001920 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 259 | 200 | 43800.00000 | 43700.00000 | 43800.00000 | 43700.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1001928 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 259 | 300 | 43800.00000 | 43700.00000 | 44300.00000 | 42917.96000 | 308 | SA4-83 | บาท | 1001921 | SMG70-04 | ออมทองทองรูปพรรณ 96.5 | 0000-00-00 00:00:00  |
| 259 | 400 | 45389.04000 | 44479.44000 | 45389.04000 | 44479.44000 | 308 | SA4-83 | บาท | 1001929 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 261 | 100 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 261 | 200 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 261 | 300 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 261 | 400 | 44615.88000 | 43706.28000 | 44615.88000 | 43706.28000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 261 | 500 | 38748.96000 | 37957.61000 | 38748.96000 | 37957.60800 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 261 | 600 | 34443.52000 | 33740.10000 | 34443.52000 | 33740.09600 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 261 | 700 | 19374.48000 | 18980.32000 | 19374.48000 | 18980.32000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 261 | 800 | 15069.04000 | 14765.84000 | 15069.04000 | 14765.84000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 262 | 100 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 200 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 300 | 43050.00000 | 42950.00000 | 44615.88000 | 43706.28000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 400 | 44615.88000 | 43706.28000 | 38748.96000 | 37957.60800 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 500 | 38748.96000 | 37957.61000 | 34443.52000 | 33740.09600 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 600 | 34443.52000 | 33740.10000 | 19374.48000 | 18980.32000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 262 | 700 | 19374.48000 | 18980.32000 | 15069.04000 | 14765.84000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 263 | 100 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 263 | 200 | 43050.00000 | 42950.00000 | 43050.00000 | 42950.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 263 | 300 | 43050.00000 | 42950.00000 | 43550.00000 | 42175.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 263 | 400 | 44615.88000 | 43706.28000 | 44615.88000 | 43706.28000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 265 | 100 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 265 | 200 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 265 | 300 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 265 | 400 | 43994.32000 | 43084.72000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 265 | 500 | 38203.20000 | 37425.49200 | 38203.20000 | 37425.49200 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 265 | 600 | 33958.40000 | 33267.10400 | 33958.40000 | 33267.10400 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 265 | 700 | 19101.60000 | 18707.44000 | 19101.60000 | 18707.44000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 265 | 800 | 14856.80000 | 14553.60000 | 14856.80000 | 14553.60000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 266 | 100 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 266 | 200 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 266 | 300 | 43994.32000 | 43084.72000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 266 | 400 | 38203.20000 | 37425.49200 | 38203.20000 | 37425.49200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 266 | 500 | 33958.40000 | 33267.10400 | 33958.40000 | 33267.10400 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 266 | 600 | 19101.60000 | 18707.44000 | 19101.60000 | 18707.44000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 266 | 700 | 14856.80000 | 14553.60000 | 14856.80000 | 14553.60000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 267 | 100 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 267 | 200 | 42450.00000 | 42350.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 267 | 300 | 42450.00000 | 42350.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 267 | 400 | 43994.32000 | 43084.72000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 269 | 100 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 269 | 200 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 269 | 300 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 269 | 400 | 43888.20000 | 42993.76000 | 43888.20000 | 42993.76000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 269 | 500 | 38121.33600 | 37343.62800 | 38121.33600 | 37343.62800 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 269 | 600 | 33885.63200 | 33194.33600 | 33885.63200 | 33194.33600 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 269 | 700 | 19056.12000 | 18677.12000 | 19056.12000 | 18677.12000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 269 | 800 | 14826.48000 | 14523.28000 | 14826.48000 | 14523.28000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 270 | 100 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 270 | 200 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 270 | 300 | 43888.20000 | 42993.76000 | 43888.20000 | 42993.76000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 270 | 400 | 38121.33600 | 37343.62800 | 38121.33600 | 37343.62800 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 270 | 500 | 33885.63200 | 33194.33600 | 33885.63200 | 33194.33600 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 270 | 600 | 19056.12000 | 18677.12000 | 19056.12000 | 18677.12000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 270 | 700 | 14826.48000 | 14523.28000 | 14826.48000 | 14523.28000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 271 | 100 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 271 | 200 | 42350.00000 | 42250.00000 | 42350.00000 | 42250.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 271 | 300 | 42350.00000 | 42250.00000 | 42850.00000 | 41492.92000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 271 | 400 | 43888.20000 | 42993.76000 | 43888.20000 | 42993.76000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 273 | 100 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 273 | 200 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 273 | 300 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 273 | 400 | 44039.80000 | 43039.24000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 273 | 500 | 38244.13200 | 37384.56000 | 38203.20000 | 37425.49200 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 273 | 600 | 33994.78400 | 33230.72000 | 33958.40000 | 33267.10400 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 273 | 700 | 19116.76000 | 18692.28000 | 19101.60000 | 18707.44000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 273 | 800 | 14871.96000 | 14538.44000 | 14856.80000 | 14553.60000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 274 | 100 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 274 | 200 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 274 | 300 | 44039.80000 | 43039.24000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 274 | 400 | 38244.13200 | 37384.56000 | 38203.20000 | 37425.49200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 274 | 500 | 33994.78400 | 33230.72000 | 33958.40000 | 33267.10400 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 274 | 600 | 19116.76000 | 18692.28000 | 19101.60000 | 18707.44000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 274 | 700 | 14871.96000 | 14538.44000 | 14856.80000 | 14553.60000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 275 | 100 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 275 | 200 | 42500.00000 | 42300.00000 | 42450.00000 | 42350.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 275 | 300 | 42500.00000 | 42300.00000 | 42950.00000 | 41583.88000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 275 | 400 | 44039.80000 | 43039.24000 | 43994.32000 | 43084.72000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 277 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 277 | 200 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 277 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 277 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 277 | 500 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 277 | 600 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 277 | 700 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 277 | 800 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 278 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 278 | 200 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 278 | 300 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 278 | 400 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 278 | 500 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 278 | 600 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 278 | 700 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 279 | 100 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 279 | 200 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 279 | 300 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 279 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 281 | 100 | 43050.00000 | 42700.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 281 | 200 | 43050.00000 | 42700.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 281 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 281 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 281 | 500 | 38694.38000 | 37821.17000 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 281 | 600 | 34395.01000 | 33618.82000 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 281 | 700 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 281 | 800 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 282 | 100 | 43050.00000 | 42700.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 282 | 200 | 43050.00000 | 42700.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 282 | 300 | 43000.00000 | 42800.00000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 282 | 400 | 44555.24000 | 43554.68000 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 282 | 500 | 38694.38000 | 37821.17000 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 282 | 600 | 34395.01000 | 33618.82000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 282 | 700 | 19344.16000 | 18904.52000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 283 | 100 | 43050.00000 | 42700.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 283 | 200 | 43050.00000 | 42700.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 283 | 300 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 283 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 285 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 285 | 200 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 285 | 300 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 285 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 285 | 500 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 285 | 600 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 285 | 700 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 285 | 800 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 286 | 100 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 286 | 200 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 286 | 300 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 286 | 400 | 38694.38400 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 286 | 500 | 34395.00800 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 286 | 600 | 19344.16000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 286 | 700 | 15053.88000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 287 | 100 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 287 | 200 | 43000.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 287 | 300 | 43000.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 287 | 400 | 44555.24000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 289 | 100 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 289 | 200 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 289 | 300 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 289 | 400 | 45752.88000 | 44812.96000 | 45752.88000 | 44812.96000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 289 | 500 | 39731.32800 | 38926.33200 | 39731.32800 | 38926.33200 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 289 | 600 | 35316.73600 | 34601.18400 | 35316.73600 | 34601.18400 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 289 | 700 | 19859.60000 | 19465.44000 | 19859.60000 | 19465.44000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 289 | 800 | 15448.04000 | 15144.84000 | 15448.04000 | 15144.84000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 290 | 100 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 290 | 200 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 290 | 300 | 45752.88000 | 44812.96000 | 45752.88000 | 44812.96000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 290 | 400 | 39731.32800 | 38926.33200 | 39731.32800 | 38926.33200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 290 | 500 | 35316.73600 | 34601.18400 | 35316.73600 | 34601.18400 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 290 | 600 | 19859.60000 | 19465.44000 | 19859.60000 | 19465.44000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 290 | 700 | 15448.04000 | 15144.84000 | 15448.04000 | 15144.84000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 291 | 100 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 291 | 200 | 44150.00000 | 44050.00000 | 44150.00000 | 44050.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 291 | 300 | 44150.00000 | 44050.00000 | 44650.00000 | 43251.48000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 291 | 400 | 45752.88000 | 44812.96000 | 45752.88000 | 44812.96000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 293 | 100 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 293 | 200 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 293 | 300 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 293 | 400 | 44767.48000 | 43857.88000 | 44873.60000 | 43948.84000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 293 | 500 | 38885.40000 | 38094.04800 | 38967.26400 | 38175.91200 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 293 | 600 | 34564.80000 | 33861.37600 | 34637.56800 | 33934.14400 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 293 | 700 | 19450.28000 | 19040.96000 | 19480.60000 | 19086.44000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 293 | 800 | 15114.52000 | 14811.32000 | 15160.00000 | 14841.64000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 294 | 100 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 294 | 200 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 294 | 300 | 44767.48000 | 43857.88000 | 44873.60000 | 43948.84000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 294 | 400 | 38885.40000 | 38094.04800 | 38967.26400 | 38175.91200 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 294 | 500 | 34564.80000 | 33861.37600 | 34637.56800 | 33934.14400 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 294 | 600 | 19450.28000 | 19040.96000 | 19480.60000 | 19086.44000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 294 | 700 | 15114.52000 | 14811.32000 | 15160.00000 | 14841.64000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 295 | 100 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 295 | 200 | 43200.00000 | 43100.00000 | 43300.00000 | 43200.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 295 | 300 | 43200.00000 | 43100.00000 | 43800.00000 | 42417.68000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 295 | 400 | 44767.48000 | 43857.88000 | 44873.60000 | 43948.84000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 297 | 100 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 297 | 200 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 297 | 300 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 297 | 400 | 44767.48000 | 43857.88000 | 44767.48000 | 43857.88000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 297 | 500 | 38885.40000 | 38094.04800 | 38885.40000 | 38094.04800 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 297 | 600 | 34564.80000 | 33861.37600 | 34564.80000 | 33861.37600 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 297 | 700 | 19450.28000 | 19040.96000 | 19450.28000 | 19040.96000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 297 | 800 | 15114.52000 | 14811.32000 | 15114.52000 | 14811.32000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 298 | 100 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 298 | 200 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 298 | 300 | 44767.48000 | 43857.88000 | 44767.48000 | 43857.88000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 298 | 400 | 38885.40000 | 38094.04800 | 38885.40000 | 38094.04800 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 298 | 500 | 34564.80000 | 33861.37600 | 34564.80000 | 33861.37600 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 298 | 600 | 19450.28000 | 19040.96000 | 19450.28000 | 19040.96000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 298 | 700 | 15114.52000 | 14811.32000 | 15114.52000 | 14811.32000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 299 | 100 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 299 | 200 | 43200.00000 | 43100.00000 | 43200.00000 | 43100.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 299 | 300 | 43200.00000 | 43100.00000 | 43700.00000 | 42326.72000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 299 | 400 | 44767.48000 | 43857.88000 | 44767.48000 | 43857.88000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 301 | 100 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 301 | 200 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 301 | 300 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 301 | 400 | 44555.24000 | 43660.80000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 301 | 500 | 38694.38400 | 37916.67600 | 38694.38400 | 37916.67600 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 301 | 600 | 34395.00800 | 33703.71200 | 34395.00800 | 33703.71200 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 301 | 700 | 19344.16000 | 18965.16000 | 19344.16000 | 18965.16000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 301 | 800 | 15053.88000 | 14750.68000 | 15053.88000 | 14750.68000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 302 | 100 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 302 | 200 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 302 | 300 | 44555.24000 | 43660.80000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 302 | 400 | 38694.38400 | 37916.67600 | 38694.38400 | 37916.67600 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 302 | 500 | 34395.00800 | 33703.71200 | 34395.00800 | 33703.71200 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 302 | 600 | 19344.16000 | 18965.16000 | 19344.16000 | 18965.16000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 302 | 700 | 15053.88000 | 14750.68000 | 15053.88000 | 14750.68000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 303 | 100 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 2024-12-02 16:24:55  |
| 303 | 200 | 43000.00000 | 42900.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 2024-12-02 16:25:11  |
| 303 | 300 | 43000.00000 | 42900.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 303 | 400 | 44555.24000 | 43660.80000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 2024-12-02 16:25:40  |
| 305 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 305 | 200 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 305 | 300 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 305 | 400 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 305 | 500 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 305 | 600 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 305 | 700 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 305 | 800 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 306 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 306 | 200 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 306 | 300 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 306 | 400 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 306 | 500 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 306 | 600 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 306 | 700 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 307 | 100 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 307 | 200 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 307 | 300 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 307 | 400 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 309 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 309 | 200 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 309 | 300 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 309 | 400 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 309 | 500 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 309 | 600 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 309 | 700 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 309 | 800 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 310 | 100 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 310 | 200 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 310 | 300 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 310 | 400 | 38789.89200 | 37998.54000 | 38789.89200 | 37998.54000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 310 | 500 | 34479.90400 | 33776.48000 | 34479.90400 | 33776.48000 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 310 | 600 | 19389.64000 | 18995.48000 | 19389.64000 | 18995.48000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 310 | 700 | 15084.20000 | 14781.00000 | 15084.20000 | 14781.00000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 311 | 100 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 311 | 200 | 43100.00000 | 43000.00000 | 43100.00000 | 43000.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 311 | 300 | 43100.00000 | 43000.00000 | 43600.00000 | 42220.60000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 311 | 400 | 44661.36000 | 43751.76000 | 44661.36000 | 43751.76000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 313 | 100 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 313 | 200 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 313 | 300 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 313 | 400 | 44509.76000 | 43615.32000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 313 | 500 | 38653.45200 | 37875.74400 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 313 | 600 | 34358.62400 | 33667.32800 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 313 | 700 | 19329.00000 | 18934.84000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 313 | 800 | 15038.72000 | 14735.52000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 314 | 100 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 314 | 200 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 314 | 300 | 44509.76000 | 43615.32000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 314 | 400 | 38653.45200 | 37875.74400 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 314 | 500 | 34358.62400 | 33667.32800 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 314 | 600 | 19329.00000 | 18934.84000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 314 | 700 | 15038.72000 | 14735.52000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 315 | 100 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 315 | 200 | 42950.00000 | 42850.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 315 | 300 | 42950.00000 | 42850.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 315 | 400 | 44509.76000 | 43615.32000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 317 | 100 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 317 | 200 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 317 | 300 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 317 | 400 | 44464.28000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 317 | 500 | 38612.52000 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 317 | 600 | 34322.24000 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 317 | 700 | 19313.84000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 317 | 800 | 15008.40000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 318 | 100 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 318 | 200 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 318 | 300 | 44464.28000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 318 | 400 | 38612.52000 | 37821.16800 | 38653.45200 | 37875.74400 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 318 | 500 | 34322.24000 | 33618.81600 | 34358.62400 | 33667.32800 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 318 | 600 | 19313.84000 | 18904.52000 | 19329.00000 | 18934.84000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 318 | 700 | 15008.40000 | 14705.20000 | 15038.72000 | 14735.52000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 319 | 100 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 319 | 200 | 42900.00000 | 42800.00000 | 42950.00000 | 42850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 319 | 300 | 42900.00000 | 42800.00000 | 43450.00000 | 42084.16000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 319 | 400 | 44464.28000 | 43554.68000 | 44509.76000 | 43615.32000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 321 | 100 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 321 | 200 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 321 | 300 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 321 | 400 | 44661.36000 | 43706.28000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 321 | 500 | 38789.89000 | 37957.61000 | 38694.38400 | 37916.67600 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 321 | 600 | 34479.90000 | 33740.10000 | 34395.00800 | 33703.71200 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 321 | 700 | 19389.64000 | 18980.32000 | 19344.16000 | 18965.16000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 321 | 800 | 15084.20000 | 14765.84000 | 15053.88000 | 14750.68000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 322 | 100 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 322 | 200 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 322 | 300 | 43100.00000 | 42950.00000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 322 | 400 | 44661.36000 | 43706.28000 | 38694.38400 | 37916.67600 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 322 | 500 | 38789.89000 | 37957.61000 | 34395.00800 | 33703.71200 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 322 | 600 | 34479.90000 | 33740.10000 | 19344.16000 | 18965.16000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 322 | 700 | 19389.64000 | 18980.32000 | 15053.88000 | 14750.68000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 323 | 100 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 323 | 200 | 43100.00000 | 42950.00000 | 43000.00000 | 42900.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 323 | 300 | 43100.00000 | 42950.00000 | 43500.00000 | 42129.64000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 323 | 400 | 44661.36000 | 43706.28000 | 44555.24000 | 43660.80000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 325 | 100 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 325 | 200 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 308 | SA4-83 | บาท | 1002370 | SMG36-03 | Gold 96.5 Inbound | 0000-00-00 00:00:00  |
| 325 | 300 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 325 | 400 | 44464.28000 | 43448.56000 | 44418.80000 | 43494.04000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 325 | 500 | 38612.52000 | 37739.30400 | 38571.58800 | 37780.23600 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 325 | 600 | 34322.24000 | 33546.04800 | 34285.85600 | 33582.43200 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 325 | 700 | 19313.84000 | 18874.20000 | 19283.52000 | 18889.36000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 325 | 800 | 15008.40000 | 14674.88000 | 14993.24000 | 14690.04000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 100 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 200 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 326 | 300 | 44464.28000 | 43448.56000 | 44418.80000 | 43494.04000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 400 | 38612.52000 | 37739.30400 | 38571.58800 | 37780.23600 | 308 | SA4-83 | บาท | 1002369 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 500 | 34322.24000 | 33546.04800 | 34285.85600 | 33582.43200 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 600 | 19313.84000 | 18874.20000 | 19283.52000 | 18889.36000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 326 | 700 | 15008.40000 | 14674.88000 | 14993.24000 | 14690.04000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 327 | 100 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 327 | 200 | 42900.00000 | 42700.00000 | 42850.00000 | 42750.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 327 | 300 | 42900.00000 | 42700.00000 | 43350.00000 | 41978.04000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 327 | 400 | 44464.28000 | 43448.56000 | 44418.80000 | 43494.04000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 329 | 100 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 329 | 200 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 308 | SA4-83 | บาท | 1002370 | SMG36-03 | Gold 96.5 Inbound | 0000-00-00 00:00:00  |
| 329 | 300 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 329 | 400 | 44145.92000 | 43251.48000 | 43933.68000 | 43039.24000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 329 | 500 | 38339.64000 | 37561.93200 | 38162.26800 | 37384.56000 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 329 | 600 | 34079.68000 | 33388.38400 | 33922.01600 | 33230.72000 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 329 | 700 | 19177.40000 | 18783.24000 | 19086.44000 | 18692.28000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 329 | 800 | 14902.28000 | 14614.24000 | 14841.64000 | 14538.44000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 100 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 200 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 330 | 300 | 44145.92000 | 43251.48000 | 43933.68000 | 43039.24000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 400 | 38339.64000 | 37561.93200 | 38162.26800 | 37384.56000 | 308 | SA4-83 | บาท | 1002369 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 500 | 34079.68000 | 33388.38400 | 33922.01600 | 33230.72000 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 600 | 19177.40000 | 18783.24000 | 19086.44000 | 18692.28000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 330 | 700 | 14902.28000 | 14614.24000 | 14841.64000 | 14538.44000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 331 | 100 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 331 | 200 | 42600.00000 | 42500.00000 | 42400.00000 | 42300.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 331 | 300 | 42600.00000 | 42500.00000 | 42900.00000 | 41538.40000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 331 | 400 | 44145.92000 | 43251.48000 | 43933.68000 | 43039.24000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 333 | 100 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 333 | 200 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002370 | SMG36-03 | Gold 96.5 Inbound | 0000-00-00 00:00:00  |
| 333 | 300 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 333 | 400 | 45070.68000 | 43342.44000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 333 | 500 | 39144.64000 | 37643.80000 | 42255.46800 | 41409.54000 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 333 | 600 | 34795.23000 | 33461.15000 | 37560.41600 | 36808.48000 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 333 | 700 | 19571.56000 | 18828.72000 | 21133.04000 | 20708.56000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 333 | 800 | 15220.64000 | 14644.56000 | 16433.44000 | 16099.92000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 100 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 200 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 334 | 300 | 43500.00000 | 42600.00000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 400 | 45070.68000 | 43342.44000 | 42255.46800 | 41409.54000 | 308 | SA4-83 | บาท | 1002369 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 500 | 39144.64000 | 37643.80000 | 37560.41600 | 36808.48000 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 600 | 34795.23000 | 33461.15000 | 21133.04000 | 20708.56000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 334 | 700 | 19571.56000 | 18828.72000 | 16433.44000 | 16099.92000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 335 | 100 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 335 | 200 | 43500.00000 | 42600.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 335 | 300 | 43500.00000 | 42600.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 335 | 400 | 45070.68000 | 43342.44000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 337 | 100 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002254 | SMG48-965 | 96.5% รับซื้อทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 337 | 200 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002370 | SMG36-03 | Gold 96.5 Inbound | 0000-00-00 00:00:00  |
| 337 | 300 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002255 | SMG48-965B | 96.5% รับซื้อทองแท่ง | 0000-00-00 00:00:00  |
| 337 | 400 | 41978.04000 | 40704.60000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002256 | SMG48-999 | 99.99% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 337 | 500 | 36456.76800 | 35351.60400 | 42255.46800 | 41409.54000 | 308 | SA4-83 | บาท | 1002253 | SMG48-090 | 90% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 337 | 600 | 32406.01600 | 31423.64800 | 37560.41600 | 36808.48000 | 308 | SA4-83 | บาท | 1002252 | SMG48-080 | 80% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 337 | 700 | 18222.32000 | 17676.56000 | 21133.04000 | 20708.56000 | 308 | SA4-83 | บาท | 1002251 | SMG48-050 | 50% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 337 | 800 | 14174.60000 | 13750.12000 | 16433.44000 | 16099.92000 | 308 | SA4-83 | บาท | 1002250 | SMG48-040 | 40% รับซื้อทองรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 100 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002339 | SMG67-965 | 96.5% รับสั่งทำทองคำรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 200 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002350 | SMG67-965B | 96.5% รับสั่งทำทองแท่ง | 0000-00-00 00:00:00  |
| 338 | 300 | 41978.04000 | 40704.60000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002351 | SMG67-999 | 99.99% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 400 | 36456.76800 | 35351.60400 | 42255.46800 | 41409.54000 | 308 | SA4-83 | บาท | 1002369 | SMG67-090 | 90% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 500 | 32406.01600 | 31423.64800 | 37560.41600 | 36808.48000 | 308 | SA4-83 | บาท | 1002349 | SMG67-080 | 80% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 600 | 18222.32000 | 17676.56000 | 21133.04000 | 20708.56000 | 308 | SA4-83 | บาท | 1002348 | SMG67-050 | 50% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 338 | 700 | 14174.60000 | 13750.12000 | 16433.44000 | 16099.92000 | 308 | SA4-83 | บาท | 1002347 | SMG67-040 | 40% รับสั่งทำทองรูปพรรณ | 0000-00-00 00:00:00  |
| 339 | 100 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-01 | ออมทองแท่ง96.5 | 0000-00-00 00:00:00  |
| 339 | 200 | 40500.00000 | 40000.00000 | 46950.00000 | 46850.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-02 | ออมทองแท่ง99.99 | 0000-00-00 00:00:00  |
| 339 | 300 | 40500.00000 | 40000.00000 | 47450.00000 | 46010.60000 | 308 | SA4-83 | บาท | 1002344 | SMG70-0104 | ออมทองรูปพรรณ 96.5 | 2025-03-20 12:29:08  |
| 339 | 400 | 41978.04000 | 40704.60000 | 48648.44000 | 47678.20000 | 308 | SA4-83 | บาท | 1002345 | SMG70-05 | ออมทองทองรูปพรรณ 99.99 | 0000-00-00 00:00:00  |
| 341 | 100 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 200 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 300 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 400 | 48345.24000 | 47359.84000 | 48345.24000 | 47359.84000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 500 | 41982.58800 | 41136.66000 | 41982.58800 | 41136.66000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 600 | 37317.85600 | 36565.92000 | 37317.85600 | 36565.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 700 | 20996.60000 | 20572.12000 | 20996.60000 | 20572.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 341 | 800 | 16327.32000 | 15993.80000 | 16327.32000 | 15993.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 100 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 200 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 300 | 48345.24000 | 47359.84000 | 48345.24000 | 47359.84000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 400 | 41982.58800 | 41136.66000 | 41982.58800 | 41136.66000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 500 | 37317.85600 | 36565.92000 | 37317.85600 | 36565.92000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 600 | 20996.60000 | 20572.12000 | 20996.60000 | 20572.12000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 342 | 700 | 16327.32000 | 15993.80000 | 16327.32000 | 15993.80000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 343 | 100 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002342 | SMG70-0102 | ออมทองแท่ง99.99 | 2025-03-19 18:00:15  |
| 343 | 200 | 46650.00000 | 46550.00000 | 46650.00000 | 46550.00000 | 310 | SA4-103 | บาท (ทองแท่ง) | 1002341 | SMG70-0101 | ออมทองแท่ง96.5 | 2025-03-19 18:00:09  |
| 343 | 300 | 46650.00000 | 46550.00000 | 47150.00000 | 45707.40000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |
| 343 | 400 | 48345.24000 | 47359.84000 | 48345.24000 | 47359.84000 | 308 | SA4-83 | บาท | 0 |  |  | 0000-00-00 00:00:00  |

(855 แถว)

