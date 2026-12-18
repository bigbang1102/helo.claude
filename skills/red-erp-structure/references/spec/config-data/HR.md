# ค่าตั้งค่า (config data) — HR

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `holidaytypeholidaytype`

| id | STATUS | LOCKSTATUS | TXTYPE | CODE | NAME | DESCRIPTION | REMARK | REMOVESTATUS | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 55600004 |  |  |  | DFT001 | Days Off |  |  |  | release | 1 | GGW | GGW  |
| 55600005 |  |  |  | DFT002 | Week End |  |  |  | release | 1 | GGW | GGW  |
| 55600006 |  |  |  | DFT003 | Holiday |  |  |  | release | 1 | GGW | GGW  |
| 55600007 |  |  |  | HDT137 | HDT137 | HDT137 | HDT137 |  | release | 1 | GGW | GGW  |
| 55600008 |  |  |  | ERP233 | ERP233 |  |  |  | release | 1 | GGW | GGW  |
| 55600009 |  |  |  | AA233AA | AA233AA | AA233AA | AA233AA |  | release | 1 | GGW | GGW  |

(6 แถว)

## `leavetypeleavetype`

| id | STATUS | LOCKSTATUS | TXTYPE | CODE | NAME | NOTICE | DESCRIPTION | REMARK | REMOVESTATUS | WITHOUTPAY | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 56000014 |  |  |  | LT137 | LT137 | 3.00000 | LT137 | LT137 |  |  |  | 1 | GGW | GGW  |
| 56000015 |  |  |  | ERP233 | ERP233 | 0.00000 | ERP233 | ERP233 |  | 1 | release | 1 | GGW | GGW  |
| 56000016 |  |  |  | AA233AA | AA233AA | 0.00000 | AA233AA | AA233AA |  | 1 | release | 1 | GGW | GGW  |

(3 แถว)

## `leaveprofileleaveprofile`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | CODE | NAME | DESCRIPTION | VACATION | CASUAL | SICK | STERILIZATION | MATERNIT | MARRIAGE | MILITARY | ORDINATE | FUNERAL | TRAIN | OTHER1 | OTHER2 | OTHER3 | VACATION_DOC | CASUAL_DOC | SICK_DOC | STERILIZATION_DOC | MATERNIT_DOC | MARRIAGE_DOC | MILITARY_DOC | ORDINATE_DOC | FUNERAL_DOC | TRAIN_DOC | OTHER1_DOC | OTHER2_DOC | OTHER3_DOC | VACATION_NOTICE | CASUAL_NOTICE | SICK_NOTICE | STERILIZATION_NOTICE | MATERNIT_NOTICE | MARRIAGE_NOTICE | MILITARY_NOTICE | ORDINATE_NOTICE | FUNERAL_NOTICE | TRAIN_NOTICE | OTHER1_NOTICE | OTHER2_NOTICE | OTHER3_NOTICE | TXTYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  | LP137 | LP137 | LP137 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 2 |  |  |  | ERP233 | ERP233 |  | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 3 |  |  |  | AA233AA | AA233AA | AA233AA | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |

(3 แถว)

## `incometypeincometype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | CODE | NAME | DESCRIPTION | TXTYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  | ICTY137 | ICTY137 | ICTY137 |  | 1 | GGW | GGW  |

(1 แถว)

## `socialsecuritysocialsecurity`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | CODE | NAME | EFFECTIVEDATE | DESCRIPTION | SOCIAL_BOOKBANK | SOCIAL_BRANCHBANK | SOCIAL_BRANCHNO | MIN_AMOUNT | MAX_AMOUNT | RATE_EMPLOYEE | REATE_COMPANY | SOCIAL_BANKID | SOCIAL_BANKCODE | SOCIAL_BANKNAME | TXTYPE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  | SS137 | SS137 | 1483-04-29 | SS137 | SS137 | SS137 | SS137 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0 |  |  |  | 1 | GGW | GGW  |

(1 แถว)

## `payrollareapayrollarea`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | SOCIAL_SECURITY_ID | SOCIAL_SECURITY_BRANCH_NO | WORKMEN_COMPENSATION_FUND_NO | COMPANYID | COMPANYCODE | COMPANYNAME | EMPLOYER_AUTHORIZE_POSITIONID | EMPLOYER_AUTHORIZE_POSITIONCODE | EMPLOYER_AUTHORIZE_POSITIONNAME | EMPLOYER_AUTHORIZE_NAMEID | EMPLOYER_AUTHORIZE_NAMECODE | EMPLOYER_AUTHORIZE_NAMENAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | PRA137 | PRA137 | PRA137 | PRA137 | PRA137 | 1004666 | 1004666 | เฮียทดสอบ | 1000492 | AC-001 | พนักงานบัญชี | 1001152 | _standardreport | standardreport | 1 | GGW | GGW  |

(1 แถว)

## `payrollperiodpayrollperiod`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | YEAR | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | PRP137 | PRP137 | PRP137 | PRP137 | 1 | GGW | GGW  |

(1 แถว)

## `welfarewelfare`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | CONDITIONS | WELFARETYPE | DESCRIPTION | DATE_RECORD | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | WF137 | WF137 | WF137 | money | WF137 | 0000-00-00 | 1 | GGW | GGW  |

(1 แถว)

## `timeattendanceconfigtimeattendanceconfig`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | EFFECTIVEDATE | DESCRIPTION | CHECKINTIME1 | CHECKINTIME2 | CHECKOUTTIME1 | CHECKOUTTIME2 | LATE | LATE_HOUR | LATE_TIME | EARLY | EARLY_HOUR | EARLY_TIME | WITHOUTPAY_METHOD | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | TDC137 | TDC137 | 1483-04-29 | TDC137 | 11:34:43 | 11:34:43 | 11:34:43 | 11:34:43 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | GGW | GGW  |

(1 แถว)

## `patternworkdaypatternworkday`

| id | STATUS | LOCKSTATUS | TXTYPE | CODE | NAME | WORKDAYTYPE | SUN | MON | TUE | WED | THU | FRI | SAT | REMARK | REMOVESTATUS | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  | PWD137 | PWD137 | 2 | [REDACTED] | [REDACTED] | [REDACTED] | [REDACTED] | [REDACTED] | [REDACTED] | [REDACTED] |  |  |  | 1 | GGW | [REDACTED] |

(1 แถว)

## `employeetypeemployeetype`

| id | STATUS | LOCKSTATUS | TXTYPE | CODE | NAME | DESCRIPTION | REMOVESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  | ET137 | ET137 | ET137 |  | 1 | GGW | GGW  |

(1 แถว)

