# ค่าตั้งค่า (config data) — CRM

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `activityconfigactivityconfig`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | ACTIVITYGROUPCODE | ACTIVITYINAPPNAME | ACTIVITYINAPPCODE | ACTIVITYINAPPID | ACTIVITYGROUPNAME | ACTIVITYGROUPID | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000006 |  |  |  |  | AC-001 | ปิด Lead 1 | release | ปิด Lead |  |  |  | 0 |  | 0 | 1 | GGW | GGW  |
| 1000007 |  |  |  |  | AC-002 | สร้าง Task | release |  |  |  |  | 0 |  | 0 | 1 | GGW | GGW  |
| 1000008 |  |  |  |  | AC137 | AC137 | release |  | AG-0001 |  |  | 0 | ฝ่ายขาย | 1000002 | 1 | GGW | GGW  |
| 1000009 |  |  |  |  | ERP233 | ERP233 | release |  | ERP233 |  |  | 0 | ERP233 | 1000009 | 1 | GGW | GGW  |
| 1000010 |  |  |  |  | AA233AA | AA233AA | release |  | AA233AA |  |  | 0 | AA233AA | 1000011 | 1 | GGW | GGW  |

(5 แถว)

## `activityconfigactivityconfigconfigitem`

| ACTIVITYCONFIGID | DETAILORDERNO | ACTIVITYGROUP_TOID | ACTIVITYGROUP_TOCODE | ACTIVITYGROUP_TONAME | ACTIVITYSTEP_FROMID | ACTIVITYSTEP_FROMCODE | ACTIVITYSTEP_FROMNAME | ACTIVITYGROUP_FROMID | ACTIVITYGROUP_FROMCODE | ACTIVITYGROUP_FROMNAME | ACTIVITYSTEP_TOID | ACTIVITYSTEP_TOCODE | ACTIVITYSTEP_TONAME
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000006 | 200 | 1000004 | AG-0004 | ฝ่ายบัญชี | 1000003 | SA-02 | สร้างใบเสนอราคา | 1000002 | AG-0001 | ฝ่ายขาย | 1000010 | FA-03 | สิ้นสุดการขาย  |
| 1000007 | 100 | 1000006 | MKT | MKT | 1000011 | LE01 | ลูกค้าสะดวกให้สัมภาษณ์ | 1000005 | LE | LE | 1000013 | MKT01 | คอนเฟิร์มวัน / เวลานัดสัมภาษณ์แล้ว  |

(2 แถว)

## `activitystepactivitystep`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DEPARTMENTID | DEPARTMENTCODE | DEPARTMENTNAME | ACTIVITYGROUPID | ACTIVITYGROUPCODE | ACTIVITYGROUPNAME | STEPCHANGE_DATE | SPECIAL_CONDITION | CONDITIONVALUEID | CONDITIONVALUECODE | CONDITIONVALUENAME | ACTIVITYINAPPNAME | ACTIVITYINAPPCODE | ACTIVITYINAPPID | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000002 |  |  |  |  | ST01 | ติดต่อกลับลูกค้า | release | 0 |  |  | 1000002 | AG-0001 | ฝ่ายขาย | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000003 |  |  |  |  | SA-02 | สร้างใบเสนอราคา | release | 0 |  |  | 1000002 | AG-0001 | ฝ่ายขาย | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000004 |  |  |  |  | SA-03 | สร้างใบจองสินค้า | release | 0 |  |  | 1000002 | AG-0001 | ฝ่ายขาย | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000005 |  |  |  |  | SA-04 | สร้างใบขายสินค้า | release | 0 |  |  | 1000002 | AG-0001 | ฝ่ายขาย | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000006 |  |  |  |  | CS-01 | รับผิดชอบบริการหลังการขาย | release | 0 |  |  | 1000003 | SU | Sales support | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000007 |  |  |  |  | CS-02 | หมดอายุสัญญา | release | 0 |  |  | 1000003 | SU | Sales support | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000008 |  |  |  |  | FA-01 | ชำระค่าบริการแล้ว | release | 0 |  |  | 1000004 | AG-0004 | ฝ่ายบัญชี | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000009 |  |  |  |  | FA-02 | คืนเงินมัดจำ | release | 0 |  |  | 1000004 | AG-0004 | ฝ่ายบัญชี | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000010 |  |  |  |  | FA-03 | สิ้นสุดการขาย | release | 0 |  |  | 1000004 | AG-0004 | ฝ่ายบัญชี | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000011 |  |  |  |  | LE01 | ลูกค้าสะดวกให้สัมภาษณ์ | release | 0 |  |  | 1000005 | LE | LE | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000012 |  |  |  |  | LE02 | ลูกค้าไม่สะดวกให้สัมภาษณ์ | release | 0 |  |  | 1000005 | LE | LE | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000013 |  |  |  |  | MKT01 | คอนเฟิร์มวัน / เวลานัดสัมภาษณ์แล้ว | release | 0 |  |  | 1000006 | MKT | MKT | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000014 |  |  |  |  | MKT02 | สอบถามข้อมูลลูกค้าจากทีม LS แล้ว | release | 0 |  |  | 1000006 | MKT | MKT | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000015 |  |  |  |  | MKT03 | กำลังเรียบเรียงบทสัมภาษณ์ | release | 0 |  |  | 1000006 | MKT | MKT | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000016 |  |  |  |  | SU-01 | นัดหมายลูกค้า Demo แล้ว | release | 0 |  |  | 1000003 | SU | Sales support | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000017 |  |  |  |  | SU-11 | ลูกค้าขอใบเสนอราคา | release | 0 |  |  | 1000003 | SU | Sales support | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000018 |  |  |  |  | SU-12 | ทำการนัดหมายลูกค้า Demo | release | 0 |  |  | 1000003 | SU | Sales support | 0000-00-00 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000019 |  |  |  |  | AS137 | AS137 | release | 0 |  |  | 1000004 | AG-0004 | ฝ่ายบัญชี | 1483-04-29 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000020 |  |  |  |  | duplicate data | duplicate data | release | 0 |  |  | 1000004 | AG-0004 | ฝ่ายบัญชี | 2026-08-17 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000021 |  |  |  |  | ERP233 | ERP233 | release | 0 |  |  | 1000006 | MKT | MKT | 2026-08-17 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |
| 1000022 |  |  |  |  | AA233AA | AA233AA | release | 0 |  |  | 1000011 | AA233AA | AA233AA | 2026-09-23 |  | 0 |  |  |  |  | 0 | 1 | GGW | GGW  |

(21 แถว)

## `activitygroupactivitygroup`

| id | CODE | NAME | USAGESTATUS | DEPARTMENTID | DEPARTMENTCODE | DEPARTMENTNAME | STATUS | TXTYPE | LOCKSTATUS | REMOVESTATUS | CONDITIONVALUECODE | SPECIAL_CONDITION | CONDITIONVALUEID | CONDITIONVALUENAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000002 | AG-0001 | ฝ่ายขาย | release | 1000009 | DE-02 | ฝ่ายขาย |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000003 | SU | Sales support | release | 1000010 | DE-10 | Sales support |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000004 | AG-0004 | ฝ่ายบัญชี | release | 1000014 | DE-05 | ฝ่ายบัญชี |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000005 | LE | LE | release | 1002012 | LE | LE |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000006 | MKT | MKT | release | 1002013 | MKT | MKT |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000007 | ST | ฝ่ายขาย | release | 1000009 | DE-02 | ฝ่ายขาย |  |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 1000008 | AG137 | AG137 | release | 1000015 | DE-06 | ฝ่าย IT |  |  |  |  | CS-01 | n | 1000006 | รับผิดชอบบริการหลังการขาย | 1 | GGW | GGW  |
| 1000009 | ERP233 | ERP233 | release | 0 |  |  |  |  |  |  |  | n | 0 |  | 1 | GGW | GGW  |
| 1000010 | ERP233s | ERP233s | release | 0 |  |  |  |  |  |  |  | n | 0 |  | 1 | GGW | GGW  |
| 1000011 | AA233AA | AA233AA | release | 1000008 | DE-01 | ฝ่ายบริหาร |  |  |  |  |  | n | 0 |  | 1 | GGW | GGW  |

(10 แถว)

## `activitystatusactivitystatus`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DEPARTMENTID | DEPARTMENTCODE | DEPARTMENTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | AS137 | AS137 | release | 1000008 | DE-01 | ฝ่ายบริหาร | 1 | GGW | GGW  |

(1 แถว)

## `communicationtypecommunicationtype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000001 |  |  |  |  | COM-001 | answer_call | release |  | 1 | GGW | GGW  |
| 1000002 |  |  |  |  | COM-002 | make_call | release |  | 1 | GGW | GGW  |
| 1000003 |  |  |  |  | COM-003 | line | release |  | 1 | GGW | GGW  |
| 1000004 |  |  |  |  | COM-004 | facebook | release |  | 1 | GGW | GGW  |
| 1000005 |  |  |  |  | COM-005 | note | release |  | 1 | GGW | GGW  |
| 1000006 |  |  |  |  | COM-006 | sms | release |  | 1 | GGW | GGW  |
| 1000007 |  |  |  |  | COM-007 | e_mail | release |  | 1 | GGW | GGW  |
| 1000008 |  |  |  |  | COM-008 | อื่นๆ | release |  | 1 | GGW | GGW  |
| 1000009 |  |  |  |  | COM-009 | visit | release |  | 1 | GGW | GGW  |
| 1000010 |  |  |  |  | COM137 | COM137 | release | COM137 | 1 | GGW | GGW  |

(10 แถว)

## `contacttypecontacttype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 100004 |  |  |  |  | CAG-04 | Bug Program | release |  | 1 | GGW | GGW  |
| 100003 |  |  |  |  | CAG-03 | Enhancement Form | release |  | 1 | GGW | GGW  |
| 100002 |  |  |  |  | CAG-02 | Enhancement Report | release |  | 1 | GGW | GGW  |
| 100001 |  |  |  |  | CAG-01 | Enhancement Program | release |  | 1 | GGW | GGW  |
| 100005 |  |  |  |  | CAG-05 | Bug Report | release |  | 1 | GGW | GGW  |
| 100006 |  |  |  |  | CAG-06 | Bug Form | release |  | 1 | GGW | GGW  |
| 100007 |  |  |  |  | CAG-07 | Other | release |  | 1 | GGW | GGW  |
| 100008 |  |  |  |  | CAG-08 | Data Migration | release |  | 1 | GGW | GGW  |
| 100009 |  |  | remove |  | Complain | ร้องเรียนพนักงาน | release |  | 1 | GGW | GGW  |
| 100010 |  |  | remove |  | Not_Identify | ไม่ระบุ | release |  | 1 | GGW | GGW  |
| 100011 |  |  | remove |  | Product_Issue | ปัญหาผลิตภัณฑ์ | release |  | 1 | GGW | GGW  |
| 100012 |  |  | remove |  | QA | Q&A | release |  | 1 | GGW | GGW  |
| 100013 |  |  | remove |  | Training | การใช้งานผลิตภัณฑ์ | release |  | 1 | GGW | GGW  |
| 1011500002 |  |  | remove |  | test01 | test01 | release |  | 1 | GGW | GGW  |
| 1011500003 |  |  |  |  | CTT137 | CTT137 | release | CTT137 | 1 | GGW | GGW  |
| 1011500004 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(16 แถว)

## `loantypeloantype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1006400003 |  |  |  |  | floorplan | Floor Plan | release |  | 1 | GGW | GGW  |
| 1006400004 |  |  |  |  | hire_purchase | เช่าซื้อ | release |  | 1 | GGW | GGW  |
| 1006400005 |  |  |  |  | Leasing | ลีสซิ่ง | release |  | 1 | GGW | GGW  |
| 1006400006 |  |  |  |  | LT137 | LT137 | release | LT137 | 1 | GGW | GGW  |
| 1006400007 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1 | GGW | GGW  |
| 1006400008 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(6 แถว)

## `insurancetypeinsurancetype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | SHORT_NAME | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1006400003 |  |  |  |  | firstclass | ประกันรถยนต์ ชั้น 1 | release |  |  | 1 | GGW | GGW  |
| 1006400004 |  |  |  |  | secondclass | ประกันรถยนต์ ชั้น 2 | release |  |  | 1 | GGW | GGW  |
| 1006400005 |  |  |  |  | thirdclass | ประกันรถยนต์ ชั้น 3 | release |  |  | 1 | GGW | GGW  |
| 1006400006 |  |  |  |  | IT137 | IT137 | release | IT137 | IT137 | 1 | GGW | GGW  |
| 1006400007 |  |  |  |  | ERP233 | ERP233 | release |  |  | 1 | GGW | GGW  |
| 1006400008 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | AA233AA | 1 | GGW | GGW  |

(6 แถว)

## `marketingchanelmarketingchanel`

| ID | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | SHORT_NAME | DESCRIPTION | MARKETINGGROUPID | MARKETINGGROUPCODE | MARKETINGGROUPNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1006300003 |  |  |  |  | MKC-001 | Call In | release |  |  | 1006200005 | MKG-002 | มีคนแนะนำ | 1 | GGW | GGW  |
| 1006300004 |  |  |  |  | MKC-002 | Walk In | release |  |  | 1006200005 | MKG-002 | มีคนแนะนำ | 1 | GGW | GGW  |
| 1006300005 |  |  |  |  | MKC-003 | ads FB รถคันแรก | release |  |  | 1006200004 | MKG-001 | online | 1 | GGW | GGW  |
| 1006300006 |  |  |  |  | MKC-004 | Line | release |  |  | 1006200004 | MKG-001 | online | 1 | GGW | GGW  |
| 1006300007 |  |  |  |  | MKC-005 | Website | release |  |  | 1006200004 | MKG-001 | online | 1 | GGW | GGW  |
| 1006300008 |  |  |  |  | MKC-006 | Event motor show 2024 | release |  |  | 1006200006 | MKG-003 | event | 1 | GGW | GGW  |
| 1006300009 |  |  |  |  | MKC-007 | Event motor expo 2024 | release |  |  | 1006200006 | MKG-003 | event | 1 | GGW | GGW  |
| 1006300010 |  |  |  |  | MKC-008 | ads FB 5.5 | release |  |  | 1006200004 | MKG-001 | online | 1 | GGW | GGW  |
| 1006300011 |  |  |  |  | MKC-009 | ads FB ดอกเบี้ย 0% ปีแรก | release |  |  | 1006200004 | MKG-001 | online | 1 | GGW | GGW  |
| 0 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | AA233AA | 1006200009 | AA233AA | AA233AA | 1 | GGW | GGW  |

(10 แถว)

## `satisfactionsatisfaction`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | CUSTOMER_GENDER | CUSTOMER_AGE | CUSTOMER_STATUS | CUSTOMER_STATUS_OTHER | CUSTOMER_COUNTRY | CUSTOMER_JOB | CUSTOMER_MARKETING_CHANNEL_1 | CUSTOMER_MARKETING_CHANNEL_2 | CUSTOMER_MARKETING_CHANNEL_3 | CUSTOMER_MARKETING_CHANNEL_4 | CUSTOMER_MARKETING_CHANNEL_5 | CUSTOMER_MARKETING_CHANNEL_6 | CUSTOMER_MARKETING_CHANNEL_7 | CUSTOMER_MARKETING_OTHER | CUSTOMER_REASON_1 | CUSTOMER_REASON_2 | CUSTOMER_REASON_3 | CUSTOMER_REASON_4 | CUSTOMER_REASON_5 | CUSTOMER_REASON_6 | CUSTOMER_REASON_OTHER | SATISFACTION_SUGGESTION | SATISFACTION_MARKETING | SATISFACTION_DOCUMENT | SATISFACTION_CONTACT | SATISFACTION_FEE | SATISFACTION_PAYMENT_SERVICE | SATISFACTION_MANNERS | SATISFACTION_SERVICE_MIND | SATISFACTION_KNOWLEDGE | SATISFACTION_SERVICE_STANDARD | SATISFACTION_HONEST | SATISFACTION_CUSTOMER_TRACKING | SATISFACTION_PUBLIC_RELATIONS | SATISFACTION_COMMENT | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | test_vote1 | test_vote1 | release | female | 41 - 50 years | other | test | ไทย | นักวิชาการอาหารและยา | Y | N | N | N | N | N | Y | tesst | N | N | N | N | N | Y | test | 4 | 3 | 2 | 1 | 3 | 3 | 4 | 3 | 2 | 1 | 2 | 3 | 4 | testt | 1 | GGW | GGW  |
| 1000055 |  |  |  |  | P25-00002 | Test-01 |  |  |  |  |  |  |  | N | N | N | N | N | N | N |  | N | N | N | N | N | N |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 1000056 |  |  |  |  | P25-00003 | Super Bank Bass |  |  |  |  |  |  |  | N | N | N | N | N | N | N |  | N | N | N | N | N | N |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 1000057 |  |  |  |  | STFTEST137 | STFTEST137 | release | male | 20 - 30 years | single |  |  |  | N | N | N | N | N | N | N |  | N | N | N | N | N | N |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 1000058 |  |  |  |  | ERP233 | ERP233 | release | male | 20 - 30 years | single |  |  |  | N | N | N | N | N | N | N |  | N | N | N | N | N | N |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |
| 1000059 |  |  |  |  | AA233AA | AA233AA | release | male | 20 - 30 years | single |  |  |  | N | N | N | N | N | N | N |  | N | N | N | N | N | N |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 1 | GGW | GGW  |

(6 แถว)

## `slatermsslaterms`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PROCEDUREGROUPID | PROCEDUREGROUPCODE | PROCEDUREGROUPNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | SLAT137 | SLAT137 | release | SLAT137 | 0 | AG137 | AG137 | 1 | GGW | GGW  |

(1 แถว)

## `slatopicslatopic`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | SLAT137 | SLAT137 | release | SLAT137 | 1 | GGW | GGW  |

(1 แถว)

## `slavalueslavalue`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | SLAV137 | SLAV137 | release | SLAV137 | 1 | GGW | GGW  |

(1 แถว)

