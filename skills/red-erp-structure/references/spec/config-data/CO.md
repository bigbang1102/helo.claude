# ค่าตั้งค่า (config data) — CO

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `bankreconcileconfigbankreconcileconfig`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | FIELDSEARCH1 | FIELDSEARCH2 | FIELDSEARCH3 | FIELDSEARCH4 | FIELDSEARCHQP1 | FIELDSEARCHQP2 | FIELDSEARCHQP3 | FIELDSEARCHQP4 | FIELDSEARCHQR4 | FIELDSEARCHQR3 | FIELDSEARCHQR2 | FIELDSEARCHQR1 | FIELDSEARCHAPM1 | FIELDSEARCHAPM2 | FIELDSEARCHAPM3 | FIELDSEARCHAPM4 | FIELDSEARCHARM4 | FIELDSEARCHARM3 | FIELDSEARCHARM2 | FIELDSEARCHARM1 | BUSINESSENTITYCODE | BUSINESSENTITYID | BUSINESSENTITYNAME | EFFECTIVEDATE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000000001 |  |  |  |  | 001 | 001 | release |  |  |  |  |  | txno | remark |  |  | outletname |  | outletcode | txno | txno | businesspartnerName |  | paymentmethodCode | receivemethodCode | flow_refdocno | businesspartnerName | txno | GGW | 1 | GGW | 0000-00-00  |
| 1000000002 |  |  | remove |  | BCC137 | BCC137 | release | BCC137 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | GGW | 1 | GGW | 0000-00-00  |
| 1000000003 |  |  |  |  | _SYSTEM | ระบบ | release | 1234567 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | GGW | 1 | GGW | 0000-00-00  |
| 1000000004 |  |  |  |  | 002 | test | release | test bank reconcile by อาร์ม |  |  |  |  |  |  |  |  |  |  |  |  | txno |  |  | remark | remark |  |  | txno | GGW | 1 | GGW | 2026-09-23  |
| 1000000005 |  |  | remove |  | AA233AA | AA233AA | release | AA233AA |  |  |  |  | txno | txdate | txno | txdate | txno | txdate | remark | remark | mediumno | refDocDate | txno | txdate | refDocNo | txno | mediumdate | flow_refdocno | GGW | 1 | GGW | 2026-09-23  |

(5 แถว)

## `bankreconcileconfigbankreconcileconfigglitem`

| BANKRECONCILECONFIGID | DETAILORDERNO | MAX_VALUE | DESCRIPTION | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|
| 1000000004 | 500 | 100000.00000 |  | 1003062 | 7209-02-99 | ค่าธรรมเนียมอื่นๆ | 2026-09-30 18:43:27  |
| 1000000004 | 400 | 5000.00000 |  | 1003058 | 7209-02-03 | ค่าธรรมเนียมบัตรเครดิต | 2026-09-30 18:43:27  |
| 1000000004 | 300 | 5000.00000 |  | 1003056 | 7209-02-01 | ค่าธรรมเนียมธนาคาร | 2026-09-30 18:43:27  |
| 1000000004 | 200 | 30000.00000 |  | 1002596 | 1101-01-01 | เงินสด | 2026-09-30 18:43:27  |
| 1000000005 | 100 | 12333.00000 |  | 1002238 | 1000-00-00 | สินทรัพย์ | 2026-09-23 15:54:18  |
| 1000000004 | 100 | 50000.00000 |  | 1002680 | 1190-02-07 | ค่าธรรมเนียมจ่ายล่วงหน้า | 2026-09-30 18:43:27  |

(6 แถว)

## `bankreconcileconfigbankreconcileconfigtransferitem`

| BANKRECONCILECONFIGID | DETAILORDERNO | MAX_VALUE | DESCRIPTION | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | MATERIALID | MATERIALCODE | MATERIALNAME
 |
|---|---|---|---|---|---|---|---|---|---|
| 1000000001 | 200 | 11.00000 |  | 1000624 | S61010090070 | ค่าธรรมเนียมธนาคาร-ขาย | 0 |  |   |
| 1000000001 | 100 | 11.00000 |  | 1000012 | S11010020040 | บัตรเครดิต | 0 |  |   |
| 1000000004 | 100 | 100000.00000 |  | 1002622 | 1101-06-02 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 0 |  |   |
| 1000000004 | 200 | 100000.00000 |  | 1002623 | 1101-06-03 | บัญชีโอนเงินระหว่างทาง-ภายใน | 0 |  |   |
| 1000000004 | 300 | 100000.00000 |  | 1002695 | 1199-03-02 | บัญชีพัก-สินค้าฝากขายระหว่างโอน | 0 |  |   |

(5 แถว)

## `bankreconcileconfigbankreconcileconfigmatchsearchitem`

| BANKRECONCILECONFIGID | DETAILORDERNO | MAX_VALUE | DESCRIPTION | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|
| 1000000004 | 200 | 100000.00000 |  | 1002598 | 1101-01-03 | เงินทอน | 2026-09-30 18:43:27  |
| 1000000004 | 300 | 50000.00000 |  | 1002680 | 1190-02-07 | ค่าธรรมเนียมจ่ายล่วงหน้า | 2026-09-30 18:43:27  |
| 1000000004 | 400 | 30000.00000 |  | 1002798 | 2190-03-06 | รายได้ค่าธรรมเนียมรับล่วงหน้า | 2026-09-30 18:43:27  |
| 1000000004 | 500 | 20000.00000 |  | 1002839 | 4101-04-04 | รายได้ค่าธรรมเนียม -ขายฝาก(หลักทรัพย์ค้ำประกัน) | 2026-09-30 18:43:27  |
| 1000000004 | 600 | 50000.00000 |  | 1002846 | 4201-02-01 | รายได้ค่าธรรมเนียม | 2026-09-30 18:43:27  |
| 1000000004 | 700 | 30000.00000 |  | 1002847 | 4201-02-02 | รายได้ค่าธรรมเนียม-ค่าสมาชิก | 2026-09-30 18:43:27  |
| 1000000004 | 800 | 10000.00000 |  | 1003056 | 7209-02-01 | ค่าธรรมเนียมธนาคาร | 2026-09-30 18:43:27  |
| 1000000004 | 900 | 5000.00000 |  | 1002847 | 4201-02-02 | รายได้ค่าธรรมเนียม-ค่าสมาชิก | 2026-09-30 18:43:27  |
| 1000000004 | 100 | 100000.00000 |  | 1002596 | 1101-01-01 | เงินสด | 2026-09-30 18:43:27  |

(9 แถว)

## `bankreconcileconfigbankreconcileconfigreceivemethoditem`

| BANKRECONCILECONFIGID | DETAILORDERNO | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | RECEIVEMETHODID | RECEIVEMETHODCODE | RECEIVEMETHODNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|
| 1000000001 | 100 | 1000624 | S61010090070 | ค่าธรรมเนียมธนาคาร-ขาย | 115 | SHOP_SCB_7890 | เงินสดร้านสาขา SCB 6789-0 | 0000-00-00 00:00:00  |

(1 แถว)

## `costcentercostcenter`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | BRANCH-ROOT | BRANCH-ROOT | release | BRANCH-ROOT | 1 | GGW | GGW  |
| 2 |  |  |  |  | GROUP-ROOT | GROUP-ROOT | release | GROUP-ROOT | 1 | GGW | GGW  |
| 3 |  |  |  |  | BR-01 | สำนักงานใหญ่ | release |  | 1 | GGW | GGW  |
| 4 |  |  |  |  | BR-02 | สำนักงานใหญ่0000 | release |  | 1 | GGW | GGW  |
| 5 |  |  |  |  | BR-03 | สาขาของมัย | release |  | 1 | GGW | GGW  |
| 6 |  |  |  |  | BR-04 | สาขา TradeX | release |  | 1 | GGW | GGW  |
| 7 |  |  |  |  | 0-MNG | Management | release |  | 1 | GGW | GGW  |
| 8 |  |  |  |  | 0-OTHERS | Others | release |  | 1 | GGW | GGW  |
| 9 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 1 | GGW | GGW  |
| 10 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1 | GGW | GGW  |

(10 แถว)

## `costcenterhierarchycostcenterhierarchy`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | IS_TERMINATE | PROPERTY_VALUE | DESCRIPTION | BRANCHID | BRANCHCODE | BRANCHNAME | VENDORID | VENDORCODE | VENDORNAME | DEPARTMENTID | DEPARTMENTCODE | DEPARTMENTNAME | VENDORGROUPID | VENDORGROUPCODE | VENDORGROUPNAME | COSTCENTERID | COSTCENTERCODE | COSTCENTERNAME | COSTCENTERHIERARCHY_PARENTID | COSTCENTERHIERARCHY_PARENTCODE | COSTCENTERHIERARCHY_PARENTNAME | DOCUMENT_CATEGORYID | DOCUMENT_CATEGORYCODE | DOCUMENT_CATEGORYNAME | COSTCENTERVIEWID | COSTCENTERVIEWCODE | COSTCENTERVIEWNAME | PROPERTYID | PROPERTYCODE | PROPERTYNAME | COSTCENTERKEYID | COSTCENTERKEYCODE | COSTCENTERKEYNAME | ASSIGN_ALLOCATION | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | BRANCH-ROOT | BRANCH-ROOT | release | Y |  | S000-UpdateTime:7/7/2026, 5:42:17 PM | 0 |  | สำนักงานใหญ่ | 0 |  | เฮียยศ | 0 |  | ฝ่าย IT | 0 |  | กลุ่มผู้ขาย-กรรมการ | 1 | BRANCH-ROOT | BRANCH-ROOT | 0 |  |  | 0 |  | ปรับปรุงจำนวนสินค้า | 1 | SCV-01 | Branch | 0 |  |  | 2 | SCK-01 | Branch | N | 1 | GGW | GGW  |
| 2 |  |  |  |  | GROUP-ROOT | Group Root | release | Y |  | S000-UpdateTime:7/7/2026, 5:43:04 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 2 | GROUP-ROOT | GROUP-ROOT | 0 |  |  | 0 |  |  | 2 | SCV-03 | Group | 0 |  |  | 3 | SCK-02 | Department | N | 1 | GGW | GGW  |
| 3 |  |  |  |  | BR-01 | สำนักงานใหญ่ | release | Y |  | S000-UpdateTime:7/7/2026, 5:44:07 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 3 | BR-01 | สำนักงานใหญ่ | 1 | BRANCH-ROOT | BRANCH-ROOT | 0 |  |  | 1 | SCV-01 | Branch | 0 |  |  | 2 | SCK-01 | Branch | N | 1 | GGW | GGW  |
| 4 |  |  |  |  | BR-02 | สำนักงานใหญ่0000 | release | Y |  | S000-UpdateTime:7/7/2026, 5:44:44 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 4 | BR-02 | สำนักงานใหญ่0000 | 1 | BRANCH-ROOT | BRANCH-ROOT | 0 |  |  | 1 | SCV-01 | Branch | 0 |  |  | 2 | SCK-01 | Branch | N | 1 | GGW | GGW  |
| 5 |  |  |  |  | BR-03 | สาขาของมัย | release | Y |  | S000-UpdateTime:7/7/2026, 5:45:23 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 5 | BR-03 | สาขาของมัย | 1 | BRANCH-ROOT | BRANCH-ROOT | 0 |  |  | 1 | SCV-01 | Branch | 0 |  |  | 2 | SCK-01 | Branch | N | 1 | GGW | GGW  |
| 6 |  |  |  |  | BR-04 | สาขา TradeX | release | Y |  | S000-UpdateTime:7/7/2026, 5:46:07 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 6 | BR-04 | สาขา TradeX | 1 | BRANCH-ROOT | BRANCH-ROOT | 0 |  |  | 1 | SCV-01 | Branch | 0 |  |  | 2 | SCK-01 | Branch | N | 1 | GGW | GGW  |
| 7 |  |  |  |  | 0-OTHERS | Others | release | Y |  | S000-UpdateTime:7/7/2026, 5:48:49 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 8 | 0-OTHERS | Others | 2 | GROUP-ROOT | Group Root | 0 |  |  | 2 | SCV-03 | Group | 0 |  |  | 3 | SCK-02 | Department | N | 1 | GGW | GGW  |
| 8 |  |  |  |  | 0-MNG | Management | release | Y |  | S000-UpdateTime:7/7/2026, 5:47:59 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 7 | 0-MNG | Management | 2 | GROUP-ROOT | Group Root | 0 |  |  | 2 | SCV-03 | Group | 0 |  |  | 3 | SCK-02 | Department | N | 1 | GGW | GGW  |
| 9 |  |  |  |  | ERP233 | ERP233 | release | Y |  | S000-UpdateTime:8/18/2026, 12:56:31 PM | 1000952 | ERP233 | ERP233 | 1004712 | ERP233 | ERP233 | 1002015 | ERP233 | ERP233 | 1000097 | ERP233 | ERP233 | 7 | 0-MNG | Management | 8 | 0-MNG | Management | 443 | DT-ACD-01 | ใบตรวจนับสินค้าอ้างอิง | 3 | ERP233 | ERP233 | 0 |  |  | 3 | SCK-02 | Department | N | 1 | GGW | GGW  |
| 10 |  |  |  |  | AA233AA | AA233AA | release | Y |  | S000-UpdateTime:9/24/2026, 9:53:04 AM | 1000953 | AA233AA | AA233AA | 1003146 | S000 | บริษัท เอ บี ซี จำกัด สำนักงานใหญ่ | 1002016 | AA233AA | AA233AA | 1000098 | AA233AA | AA233AA | 9 | ERP233 | ERP233 | 9 | ERP233 | ERP233 | 443 | DT-ACD-01 | ใบตรวจนับสินค้าอ้างอิง | 4 | AA233AAss | AA233AA | 0 |  |  | 4 | SCK-03 | Vendor | N | 1 | GGW | GGW  |

(10 แถว)

## `costcenterhierarchycostcenterhierarchybranchitem`

| COSTCENTERHIERARCHYID | DETAILORDERNO | REMARK | BRANCHID | BRANCHCODE | BRANCHNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 3 | 100 |  | 1000947 | BR-01 | สำนักงานใหญ่ | 2026-07-07 17:44:09  |
| 4 | 100 |  | 1000948 | BR-02 | สำนักงานใหญ่0000 | 2026-07-07 17:44:46  |
| 5 | 100 |  | 1000949 | BR-03 | สาขาของมัย | 2026-07-07 17:45:24  |
| 6 | 100 |  | 1000950 | BR-04 | สาขา TradeX | 2026-07-07 17:46:09  |
| 10 | 100 |  | 1000953 | AA233AA | AA233AA | 2026-09-24 09:53:16  |

(5 แถว)

## `costcenterhierarchycostcenterhierarchydepartmentitem`

| COSTCENTERHIERARCHYID | DETAILORDERNO | REMARK | DEPARTMENTID | DEPARTMENTCODE | DEPARTMENTNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 7 | 300 |  | 1000010 | DE-10 | Sales support | 2026-07-07 17:48:51  |
| 7 | 200 |  | 1000015 | DE-06 | ฝ่าย IT | 2026-07-07 17:48:51  |
| 7 | 100 |  | 1000009 | DE-02 | ฝ่ายขาย | 2026-07-07 17:48:51  |
| 8 | 100 |  | 1000008 | DE-01 | ฝ่ายบริหาร | 2026-07-07 17:48:00  |
| 8 | 200 |  | 1000013 | DE-04 | ฝ่ายตรวจสอบ | 2026-07-07 17:48:00  |
| 8 | 300 |  | 1000014 | DE-05 | ฝ่ายบัญชี | 2026-07-07 17:48:00  |
| 10 | 100 |  | 1002016 | AA233AA | AA233AA | 2026-09-24 09:53:16  |

(7 แถว)

## `costcenterkeycostcenterkey`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | MAP_FIELD | MAP_KEY | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | 000 | ไม่ระบุ | release | ไม่ระบุ |  | document_category | 1 | GGW | GGW  |
| 2 |  |  |  |  | SCK-01 | Branch | release |  | branchCode | branch | 1 | GGW | GGW  |
| 3 |  |  |  |  | SCK-02 | Department | release |  | departmentCode | department | 1 | GGW | GGW  |
| 4 |  |  |  |  | SCK-03 | Vendor | release |  | vendorCode | vendor | 1 | GGW | GGW  |
| 5 |  |  |  |  | ERP233 | ERP233 | release | ERP233 |  | document_category | 1 | GGW | GGW  |
| 6 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | AA233AA | document_category | 1 | GGW | GGW  |

(6 แถว)

## `costcenterviewcostcenterview`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | COSTCENTERGROUP_ROOTID | COSTCENTERGROUP_ROOTCODE | COSTCENTERGROUP_ROOTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | SCV-01 | Branch | release | Branch | 1 | BRANCH-ROOT | BRANCH-ROOT | 1 | GGW | GGW  |
| 2 |  |  |  |  | SCV-03 | Group | release | Group | 2 | GROUP-ROOT | Group Root | 1 | GGW | GGW  |
| 3 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 8 | 0-MNG | Management | 1 | GGW | GGW  |
| 4 |  |  |  |  | AA233AAss | AA233AA | release | AA233AA | 9 | ERP233 | ERP233 | 1 | GGW | GGW  |

(4 แถว)

## `costallocationcostallocation`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | PERIOD | ALLOCATION_TYPE | VERSION | BRANCHID | BRANCHCODE | BRANCHNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | CALL137 | CALL137 | release | 0 | CAL137 | CALL137 | 1000948 | BR-02 | สำนักงานใหญ่0000 | 1 | GGW | GGW  |

(1 แถว)

## `costcenterallocationcostcenterallocation`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | VERSION | EFFECTIVEDATE | COSTCENTERHIERARCHYID | COSTCENTERHIERARCHYCODE | COSTCENTERHIERARCHYNAME | VALID_TO | VALID_FROM | HAVE_VALID_TO | IS_ALL_COSTCENTER | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | CALL137 | CALL137 | release |  | 0 |  | 0 | CCH137 | CCH137 | 1483-05-05 | 1483-05-05 | N | Y | 1 | GGW | GGW  |
| 2 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 0 | 2026-08-18 | 8 | 0-MNG | Management | 2026-08-18 | 2026-08-18 | N | N | 1 | GGW | GGW  |
| 3 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 0 | 2026-09-24 | 10 | AA233AA | AA233AA | 2026-09-24 | 2026-09-24 | N | Y | 1 | GGW | GGW  |

(3 แถว)

## `costcenterallocationcostcenterallocationglaccountitem`

| COSTCENTERALLOCATIONID | DETAILORDERNO | DISTRIBUTE_RATIO | REMARK | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | CENTERHIERARCHYID | CENTERHIERARCHYCODE | CENTERHIERARCHYNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 100 | 1.00000 |  | 1003083 | AA233AA | AA233AA | 0 |  |  | 2026-09-24 09:57:05  |

(1 แถว)

## `profitcenterprofitcenter`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | DESCRIPTION | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | BRAND-ROOT | BRAND-ROOT | BRAND-ROOT | release | 1 | GGW | GGW  |
| 2 |  |  |  |  | GROUP-ROOT | GROUP-ROOT | GROUP-ROOT | release | 1 | GGW | GGW  |
| 3 |  |  |  |  | BR-01 | สำนักงานใหญ่ |  | release | 1 | GGW | GGW  |
| 4 |  |  |  |  | BR-02 | สำนักงานใหญ่0000 |  | release | 1 | GGW | GGW  |
| 5 |  |  |  |  | 0-MNG | Management |  | release | 1 | GGW | GGW  |
| 6 |  |  |  |  | 0-OTHERS | Others |  | release | 1 | GGW | GGW  |
| 7 |  |  |  |  | ERP233 | ERP233 | ERP233 | release | 1 | GGW | GGW  |
| 8 |  |  |  |  | AA233AA | AA233AA | AA233AA | release | 1 | GGW | GGW  |

(8 แถว)

## `profitcenterhierarchyprofitcenterhierarchy`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | IS_TERMINATE | MATERIAL_PROPERTY | DESCRIPTION | SALEGROUPID | SALEGROUPCODE | SALEGROUPNAME | BRANCHID | BRANCHCODE | BRANCHNAME | CUSTOMERGROUPID | CUSTOMERGROUPCODE | CUSTOMERGROUPNAME | DIVISIONID | DIVISIONCODE | DIVISIONNAME | PROFITCENTERVIEWID | PROFITCENTERVIEWCODE | PROFITCENTERVIEWNAME | PROFITCENTERID | PROFITCENTERCODE | PROFITCENTERNAME | DISTRIBUTIONCHANNELID | DISTRIBUTIONCHANNELCODE | DISTRIBUTIONCHANNELNAME | SALEORGANIZATIONID | SALEORGANIZATIONCODE | SALEORGANIZATIONNAME | PROFITCENTERKEYID | PROFITCENTERKEYCODE | PROFITCENTERKEYNAME | PROFITCENTERHIERARCHY_PARENTID | PROFITCENTERHIERARCHY_PARENTCODE | PROFITCENTERHIERARCHY_PARENTNAME | OUTLETID | OUTLETCODE | OUTLETNAME | DEPARTMENTCODE | VAT_BUSINESSPARTNERID | DEPARTMENTID | SALEPERSONID | VAT_BUSINESSPARTNERCODE | SALEPERSONNAME | SALEPERSONCODE | DOCUMENT_CATEGORYID | DOCUMENT_CATEGORYNAME | DEPARTMENTNAME | DOCUMENT_CATEGORYCODE | VAT_BUSINESSPARTNERNAME | PROPERTYNAME | PROPERTYID | PROPERTYCODE | PROPERTY_VALUE | SALEORGHIERARCHYNAME | SALEORGHIERARCHYID | SALEORGHIERARCHYCODE | MATERIALGROUPID | MATERIALGROUPCODE | MATERIALGROUPNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | BRANCH-ROOT | Management | release | Y |  | S000-UpdateTime:7/9/2026, 12:08:48 PM | 0 |  |  | 0 |  | สำนักงานใหญ่ | 0 |  | กลุ่มลูกค้าออมทอง | 0 |  |  | 1 | SPFV-01 | Branch | 1 | BRAND-ROOT | BRAND-ROOT | 0 |  |  | 0 |  |  | 2 | SPK01 | Branch | 0 |  |  | 0 |  | คลังสรรพากร00000 |  | 0 | 0 | 0 |  | เขมกร มหาเมธี |  | 0 | ปรับปรุงจำนวนสินค้า | ฝ่าย IT |  | เฮียยศ |  | 0 |  |  |  | 0 |  | 0 |  | Corolla Altis HEV | 1 | GGW | GGW  |
| 2 |  |  |  |  | GROUP-ROOT | GROUP-ROOT | release | Y |  | S000-UpdateTime:7/9/2026, 12:09:53 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 2 | SPFV-03 | Group | 2 | GROUP-ROOT | GROUP-ROOT | 0 |  |  | 0 |  |  | 5 | SPK04 | Saleorganization | 0 |  |  | 0 |  |  |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  |  | 0 |  | 0 |  |  | 1 | GGW | GGW  |
| 3 |  |  |  |  | BR-01 | สำนักงานใหญ่ | release | Y |  | S000-UpdateTime:7/9/2026, 1:23:16 PM | 0 |  |  | 1000947 | BR-01 | สำนักงานใหญ่ | 0 |  |  | 0 |  |  | 1 | SPFV-01 | Branch | 3 | BR-01 | สำนักงานใหญ่ | 0 |  |  | 0 |  |  | 2 | SPK01 | Branch | 1 | BRANCH-ROOT | Management | 74003574 | BR-01 | สำนักงานใหญ่ |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  |  | 0 |  | 0 |  |  | 1 | GGW | GGW  |
| 4 |  |  |  |  | BR-02 | สำนักงานใหญ่0000 | release | Y |  | S000-UpdateTime:7/9/2026, 1:24:05 PM | 0 |  |  | 1000948 | BR-02 | สำนักงานใหญ่0000 | 0 |  |  | 0 |  |  | 1 | SPFV-01 | Branch | 4 | BR-02 | สำนักงานใหญ่0000 | 0 |  |  | 0 |  |  | 2 | SPK01 | Branch | 1 | BRANCH-ROOT | Management | 74003578 | OL-GoldA | สำนักงานใหญ่ GGW (A) |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  |  | 0 |  | 0 |  |  | 1 | GGW | GGW  |
| 5 |  |  |  |  | 0-MNG | Management | release | Y |  | S000-UpdateTime:7/9/2026, 1:33:23 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 2 | SPFV-03 | Group | 5 | 0-MNG | Management | 0 |  |  | 79600093 | OG-001 | HQ | 5 | SPK04 | Saleorganization | 2 | GROUP-ROOT | GROUP-ROOT | 0 |  |  |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  |  | 0 |  | 0 |  |  | 1 | GGW | GGW  |
| 6 |  |  |  |  | 0-OTHERS | Others | release | Y |  | S000-UpdateTime:7/9/2026, 1:33:58 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 2 | SPFV-03 | Group | 6 | 0-OTHERS | Others | 0 |  |  | 79600094 | OG-002 | Others | 5 | SPK04 | Saleorganization | 2 | GROUP-ROOT | GROUP-ROOT | 0 |  |  |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  |  | 0 |  | 0 |  |  | 1 | GGW | GGW  |
| 7 |  |  |  |  | ERP233 | ERP233 | release | N |  | S000-UpdateTime:8/18/2026, 1:09:02 PM | 0 |  |  | 0 |  |  | 0 |  |  | 0 |  |  | 3 | ERP233 | ERP233 | 3 | BR-01 | สำนักงานใหญ่ | 74100043 | DC-001 | Own Shop - Channel | 79600095 | ERP233 | ERP233 | 1 | 000 | ไม่ระบุ | 5 | 0-MNG | Management | 0 |  |  |  | 0 | 0 | 0 |  |  |  | 0 |  |  |  |  |  | 0 |  |  | ERP233 | 1000111 | ERP233 | 0 |  |  | 1 | GGW | GGW  |
| 8 |  |  |  |  | AA233AA | AA233AA | release | Y |  | S000-UpdateTime:9/24/2026, 9:59:55 AM | 74200092 | AA233AA | AA233AA | 1000953 | AA233AA | AA233AA | 1000084 | AA233AA | AA233AA | 79500032 | 000 | company | 4 | AA233AA | AA233AA | 7 | ERP233 | ERP233 | 74100046 | AA233AA | AA233AA | 79600096 | AA233AA | AA233AA | 7 | ERP233 | ERP233 | 7 | ERP233 | ERP233 | 74003582 | AA233AA | AA233AA | AA233AA | 1003146 | 1002016 | 74300095 | S000 | AA233AA | AA233AA | 82 | เพื่อชำระเงินลงทุน | AA233AA | DT-AP-11 | บริษัท เอ บี ซี จำกัด สำนักงานใหญ่ |  | 0 |  |  | AA233AA | 1000112 | AA233AA | 1002384 | AA233AA | AA233AA | 1 | GGW | GGW  |

(8 แถว)

## `profitcenterhierarchyprofitcenterhierarchymaterialgroupitem`

| PROFITCENTERHIERARCHYID | DETAILORDERNO | REMARK | MATERIALGROUPCODE | MATERIALGROUPID | MATERIALGROUPNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 8 | 100 |  | AA233AA | 1002384 | AA233AA | 2026-09-24 10:00:07  |

(1 แถว)

## `profitcenterhierarchyprofitcenterhierarchybranchitem`

| PROFITCENTERHIERARCHYID | DETAILORDERNO | REMARK | BRANCHID | BRANCHCODE | BRANCHNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 3 | 100 |  | 1000947 | BR-01 | สำนักงานใหญ่ | 2026-07-09 13:23:17  |
| 4 | 100 |  | 1000948 | BR-02 | สำนักงานใหญ่0000 | 2026-07-09 13:24:05  |

(2 แถว)

## `profitcenterhierarchyprofitcenterhierarchysaleorganizationitem`

| PROFITCENTERHIERARCHYID | DETAILORDERNO | REMARK | SALEORGANIZATIONCODE | SALEORGANIZATIONID | SALEORGANIZATIONNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|
| 5 | 100 |  | OG-001 | 79600093 | HQ | 2026-07-09 13:33:24  |
| 6 | 100 |  | OG-002 | 79600094 | Others | 2026-07-09 13:33:59  |

(2 แถว)

## `profitcenterkeyprofitcenterkey`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | MAP_KEY | MAP_FIELD | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | 000 | ไม่ระบุ | release |  | distributionchannel |  | 1 | GGW | GGW  |
| 2 |  |  |  |  | SPK01 | Branch | release |  | branch | branchCode | 1 | GGW | GGW  |
| 3 |  |  |  |  | SPK02 | Outlet | release |  | outlet | outletCode | 1 | GGW | GGW  |
| 4 |  |  |  |  | SPK03 | DistributionChannel | release |  | distributionchannel | distributionchannelCode | 1 | GGW | GGW  |
| 5 |  |  |  |  | SPK04 | Saleorganization | release | saleorganizationCode | saleorganization |  | 1 | GGW | GGW  |
| 6 |  |  |  |  | SPK05 | MaterialGroup | release |  | distributionchannel | materialgroupCode | 1 | GGW | GGW  |
| 7 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | distributionchannel |  | 1 | GGW | GGW  |
| 8 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | distributionchannel | AA233AA | 1 | GGW | GGW  |

(8 แถว)

## `profitcenterviewprofitcenterview`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PROFITCENTERGROUP_ROOTID | PROFITCENTERGROUP_ROOTCODE | PROFITCENTERGROUP_ROOTNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | SPFV-01 | Branch | release | Branch | 1 | BRANCH-ROOT | Management | 1 | GGW | GGW  |
| 2 |  |  |  |  | SPFV-03 | Group | release | Group | 2 | GROUP-ROOT | GROUP-ROOT | 1 | GGW | GGW  |
| 3 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | 0 |  |  | 1 | GGW | GGW  |
| 4 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 7 | ERP233 | ERP233 | 1 | GGW | GGW  |

(4 แถว)

## `centerplancenterplan`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | CENTERTYPE | DESCRIPTION | FISCALYEARSID | FISCALYEARSCODE | FISCALYEARSNAME | PROFITCENTERHIERARCHYID | PROFITCENTERHIERARCHYCODE | PROFITCENTERHIERARCHYNAME | COSTCENTERHIERARCHYID | COSTCENTERHIERARCHYCODE | COSTCENTERHIERARCHYNAME | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  | CP137 | CP137 | release | profitcenter |  | 1000006 | 2016 | ปีภาษี 2559 | 0 |  |  | 0 |  |  | 1 | GGW | GGW  |
| 2 |  |  |  |  | ERP233 | ERP233 | release | profitcenter |  | 1000017 | 2013 | 2013 | 4 | BR-02 | สำนักงานใหญ่0000 | 0 |  |  | 1 | GGW | GGW  |
| 3 |  |  |  |  | AA233AA | AA233AA | release | profitcenter |  | 1000021 | AA233AA | AA233AA | 3 | BR-01 | สำนักงานใหญ่ | 0 |  |  | 1 | GGW | GGW  |

(3 แถว)

## `centerplancenterplanglaccountitem`

| CENTERPLANID | DETAILORDERNO | M1_AMOUNT | M2_AMOUNT | M3_AMOUNT | M4_AMOUNT | M5_AMOUNT | M6_AMOUNT | M7_AMOUNT | M8_AMOUNT | M9_AMOUNT | M10_AMOUNT | M11_AMOUNT | M12_AMOUNT | REMARK | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 100 | 100.00000 | 100.00000 | 200.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 | 0.00000 |  | 1003083 | AA233AA | AA233AA | 2026-09-24 09:57:49  |

(1 แถว)

