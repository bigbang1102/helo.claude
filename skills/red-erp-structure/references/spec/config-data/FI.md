# ค่าตั้งค่า (config data) — FI

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `bankbank`

| id | STATUS | LOCKSTATUS | CODE | NAME | HASCREDITCARD | REMOVESTATUS | NAME_EN | TXTYPE | USAGESTATUS | LOGO | DOWNLOADLOGO | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000065 |  |  | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) |  |  | SIAM COMMERCIAL BANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000066 |  |  | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) |  |  | KASIKORNBANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000067 |  |  | BBL | ธ. กรุงเทพ จำกัด (มหาชน) |  |  | BANGKOK BANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000068 |  |  | KTB | ธ. กรุงไทย จำกัด (มหาชน) |  |  | KRUNG THAI BANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000069 |  |  | BAY | ธ. กรุงศรีอยุธยา จำกัด (มหาชน) |  |  | BANK OF AYUDHYA PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000070 |  |  | CIMBT | ธ. ซีไอเอ็มบี ไทย จำกัด (มหาชน) |  |  | CIMB THAI BANK Public Company LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000071 |  |  | TBANK | ธ. ธนชาต จำกัด (มหาชน) |  |  | THANACHART BANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000072 |  |  | TTB | ธ. ทหารไทยธนชาต จำกัด (มหาชน) | Y |  | TMB BANK PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000073 |  |  | UOB | ธ. ยูโอบี จำกัด (มหาชน) |  | active | UNITED OVERSEAS BANK (THAI) PUBLIC COMPANY LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000074 |  |  | GSB | ธ. ออมสิน |  |  | Government Savings Bank |  | release |  |  | 1 | GGW | GGW  |
| 1000075 |  |  | EXIM | ธ. เพื่อการส่งออกและนำเข้าแห่งประเทศไทย (ธสน.) |  |  | Export-Import Bank of Thailand |  | release |  |  | 1 | GGW | GGW  |
| 1000076 |  |  | SCIB | ธนาคารนครหลวงไทย |  |  | Siam City Bank Public Company LTD. |  | release |  |  | 1 | GGW | GGW  |
| 1000077 |  |  | LHB | ธนาคารแลนด์แอนด์เฮาส์ | Y |  | LH BANK |  | release |  |  | 1 | GGW | GGW  |
| 1000078 |  |  | LHBB | ธ. แลนด์แอนด์เฮาส์ | Y |  |  |  | release |  |  | 1 | GGW | GGW  |
| 1000079 |  |  | BANK137 | BANK137 | Y |  | BANK137 |  | release |  |  | 1 | GGW | GGW  |
| 1000080 |  |  | ERP233 | ERP233 | Y |  | ERP233 |  | release |  |  | 1 | GGW | GGW  |
| 1000081 |  |  | ERP233AA | ERP233AA | Y |  | ERP233AA |  | release |  |  | 1 | GGW | GGW  |
| 1000082 |  |  | AA233AA | AA233AA | Y |  | AA233AA |  | release |  |  | 1 | GGW | GGW  |

(18 แถว)

## `bankbankcreditcarditem`

| BANKID | DETAILORDERNO | CREDITCARDTYPECHARGE | PAYMENTCARDID | PAYMENTCARDCODE | PAYMENTCARDNAME
 |
|---|---|---|---|---|---|
| 1000069 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000069 | 200 | 2.00000 | 1000001 | Master | Master  |
| 1000069 | 100 | 1.50000 | 1000004 | JCB | JCB  |
| 1000067 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000067 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000067 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000067 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000070 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000070 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000070 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000070 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000075 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000075 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000075 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000075 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000074 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000074 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000074 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000074 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000066 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000066 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000066 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000066 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000068 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000068 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000068 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000068 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000077 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000077 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000077 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000077 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000078 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000078 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000078 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000078 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000065 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000065 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000065 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000065 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000076 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000076 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000076 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000076 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000071 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000071 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000071 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000071 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000072 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000072 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000072 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000072 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000073 | 100 | 0.00000 | 1000004 | JCB | JCB  |
| 1000073 | 200 | 0.00000 | 1000001 | Master | Master  |
| 1000073 | 300 | 0.00000 | 1000003 | UnionPay | UnionPay  |
| 1000073 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000069 | 400 | 0.00000 | 1000000 | Visa | Visa  |
| 1000082 | 100 | 1.00000 | 1000003 | JCB | JCB  |

(57 แถว)

## `creditcardtypecreditcardtype`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | PAYMENTCARDID | PAYMENTCARDCODE | PAYMENTCARDNAME | BANKISSUEID | BANKISSUECODE | BANKISSUENAME | CREDITCARDTYPECHARGE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1007600001 |  |  |  |  | SCB_BEYOND | SCB_BEYOND | release |  | 1000001 | Master | Master | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600002 |  |  |  |  | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | release |  | 1000004 | JCB | JCB | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600003 |  |  |  |  | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | release |  | 1000000 | Visa | Visa | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600004 |  |  |  |  | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | release |  | 1000001 | Master | Master | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600005 |  |  |  |  | KTC_VISA_PLATINUM | KTC_VISA_PLATINUM | release |  | 1000000 | Visa | Visa | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600006 |  |  |  |  | KTC_UNIONPAY_PLATINUM | KTC_UNIONPAY_PLATINUM | release |  | 1000003 | UnionPay | UnionPay | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600007 |  |  |  |  | KTC_Agoda_Platinum | KTC_Agoda_Platinum | release |  | 1000001 | Master | Master | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600008 |  |  |  |  | KTC_Royal_Orchid_Plus_JCB_Platinum | KTC_Royal_Orchid_Plus_JCB_Platinum | release |  | 1000004 | JCB | JCB | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600009 |  |  |  |  | KBANK_SHOPEE_CREDIT_CARD | KBANK_SHOPEE_CREDIT_CARD | release |  | 1000000 | Visa | Visa | 1000066 | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600010 |  |  |  |  | KBANK_JCB_Platinum | KBANK_JCB_Platinum | release |  | 1000004 | JCB | JCB | 1000066 | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600011 |  |  |  |  | KBANK_GOLD_MASTER | KBANK_GOLD_MASTER | release |  | 1000001 | Master | Master | 1000066 | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600012 |  |  |  |  | Z_OTHER_MASTER_KBANK | บัตรมาสเตอร์ กสิกร อื่นๆ | release |  | 1000001 | Master | Master | 1000066 | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600013 |  |  |  |  | Z_OTHER_MASTER_SCB | บัตรมาสเตอร์ ไทยพาณิชย์ อื่นๆ | release |  | 1000001 | Master | Master | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600014 |  |  |  |  | Z_OTHER_MASTER_BAY | บัตรมาสเตอร์ ธนาคารกรุงศรี อื่นๆ | release |  | 1000001 | Master | Master | 1000069 | BAY | ธ. กรุงศรีอยุธยา จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600015 |  |  |  |  | Z_OTHER_MASTER_BBL | บัตรมาสเตอร์ กรุงเทพ อื่นๆ | release |  | 1000001 | Master | Master | 1000067 | BBL | ธ. กรุงเทพ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600016 |  |  |  |  | Z_OTHER_MASTER_CIMBT | บัตรมาสเตอร์ CIMBT อื่นๆ | release |  | 1000001 | Master | Master | 1000070 | CIMBT | ธ. ซีไอเอ็มบี ไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600017 |  |  |  |  | Z_OTHER_MASTER_GSB | บัตรมาสเตอร์ ธนาคารออมสิน อื่นๆ | release |  | 1000001 | Master | Master | 1000074 | GSB | ธ. ออมสิน | 0 | 1 | GGW | GGW  |
| 1007600018 |  |  |  |  | Z_OTHER_MASTER_KTB | บัตรมาสเตอร์ ธนาคารกรุงไทย อื่นๆ | release |  | 1000001 | Master | Master | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600019 |  |  |  |  | Z_OTHER_MASTER_LH | บัตรมาสเตอร์ LH อื่นๆ | release |  | 1000001 | Master | Master | 1000077 | LHB | ธนาคารแลนด์แอนด์เฮาส์ | 0 | 1 | GGW | GGW  |
| 1007600020 |  |  |  |  | Z_OTHER_MASTER_TTB | บัตรมาสเตอร์ TTB อื่นๆ | release |  | 1000001 | Master | Master | 1000072 | TTB | ธ. ทหารไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600021 |  |  |  |  | Z_OTHER_MASTER_UOB | บัตรมาสเตอร์ UOB อื่นๆ | release |  | 1000001 | Master | Master | 1000073 | UOB | ธ. ยูโอบี จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600022 |  |  |  |  | Z_OTHER_VISA_BAY | บัตรวีซ่า ธนาคารกรุงศรี อื่นๆ | release |  | 1000000 | Visa | Visa | 1000069 | BAY | ธ. กรุงศรีอยุธยา จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600023 |  |  |  |  | Z_OTHER_VISA_BBL | บัตรวีซ่า กรุงเทพ อื่นๆ | release |  | 1000000 | Visa | Visa | 1000067 | BBL | ธ. กรุงเทพ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600024 |  |  |  |  | Z_OTHER_VISA_CIMBT | บัตรวีซ่า CIMBT อื่นๆ | release |  | 1000000 | Visa | Visa | 1000070 | CIMBT | ธ. ซีไอเอ็มบี ไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600025 |  |  |  |  | Z_OTHER_VISA_GSB | บัตรวีซ่า ธนาคารออมสิน อื่นๆ | release |  | 1000000 | Visa | Visa | 1000074 | GSB | ธ. ออมสิน | 0 | 1 | GGW | GGW  |
| 1007600026 |  |  |  |  | Z_OTHER_VISA_KBANK | บัตรวีซ่า กสิกร อื่นๆ | release |  | 1000000 | Visa | Visa | 1000066 | KBANK | ธ. กสิกรไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600027 |  |  |  |  | Z_OTHER_VISA_KTB | บัตรวีซ่า ธนาคารกรุงไทย อื่นๆ | release |  | 1000000 | Visa | Visa | 1000068 | KTB | ธ. กรุงไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600028 |  |  |  |  | Z_OTHER_VISA_LH | บัตรวีซ่า LH อื่นๆ | release |  | 1000000 | Visa | Visa | 1000077 | LHB | ธนาคารแลนด์แอนด์เฮาส์ | 0 | 1 | GGW | GGW  |
| 1007600029 |  |  |  |  | Z_OTHER_VISA_SCB | บัตรวีซ่า ไทยพาณิชย์ อื่นๆ | release |  | 1000000 | Visa | Visa | 1000065 | SCB | ธ. ไทยพาณิชย์ จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600030 |  |  |  |  | Z_OTHER_VISA_TTB | บัตรวีซ่า TTB อื่นๆ | release |  | 1000000 | Visa | Visa | 1000072 | TTB | ธ. ทหารไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600031 |  |  |  |  | Z_OTHER_VISA_UOB | บัตรวีซ่า UOB อื่นๆ | release |  | 1000000 | Visa | Visa | 1000073 | UOB | ธ. ยูโอบี จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600032 |  |  |  |  | CCT137 | CCT137 | release | CCT137 | 0 | PMC137 | PMC137 | 0 | BANK137 | BANK137 | 1 | 1 | GGW | GGW  |
| 1007600033 |  |  |  |  | ERP233 | ERP233 | release |  | 1000005 | ERP233 | ERP233 | 1000070 | CIMBT | ธ. ซีไอเอ็มบี ไทย จำกัด (มหาชน) | 0 | 1 | GGW | GGW  |
| 1007600034 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | 1000006 | AA233AA | AA233AA | 1000082 | AA233AA | AA233AA | 0 | 1 | GGW | GGW  |

(34 แถว)

## `masterconfiglimitadjustmasterconfiglimitadjust`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | USAGESTATUS | DESCRIPTION | DOCUMENTTYPE | LIMIT_POSITIVE_AMOUNT | LIMIT_NEGATIVE_AMOUNT | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1005800001 |  |  |  |  | LIMIT-ADJUST-PV | config ยอดปรับปรุงเพิ่ม-ลด PV | release | config ยอดปรับปรุงเพิ่ม-ลด PV | Pv | 1000.00000 | 1000.00000 | 1 | GGW | GGW  |
| 1005800002 |  |  |  |  | LIMIT-ADJUST-RV | config ยอดปรับปรุงเพิ่ม-ลด RV | release | config ยอดปรับปรุงเพิ่ม-ลด RV | Rv | 1000.00000 | 1000.00000 | 1 | GGW | GGW  |
| 1005800003 |  |  |  |  | CLA137 | CLA137 | release | CLA137 | Ap | 1.00000 | 2.00000 | 1 | GGW | GGW  |
| 1005800004 |  |  |  |  | ERP233 | ERP233 | release | ERP233 | Ap | 0.00000 | 0.00000 | 1 | GGW | GGW  |
| 1005800005 |  |  |  |  | AA233AA | AA233AA | release | AA233AA | Ap | 1000.00000 | 500.00000 | 1 | GGW | GGW  |

(5 แถว)

## `paymentmethodpaymentmethod`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | SHOW_IN_STATEMENT | IS_CHECK | IS_TRANSFER | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | BANKBOOKID | BANKBOOKCODE | BANKBOOKNAME | USAGESTATUS | DESCRIPTION | IS_THIRDPARTY | IS_VOUCHER | IS_CASH | IS_CREDITCARD | IS_GL | IS_BILLPAYMENT | IS_POSTGL | GLACCOUNTTYPEID | MATERIALNAME | MATERIALID | GLACCOUNTTYPECODE | IS_SUBLEDGER | MATERIALCODE | GLACCOUNTTYPENAME | VENDORTYPEID | VENDORTYPECODE | VENDORTYPENAME | BUSINESSPARTNERID | BUSINESSPARTNERCODE | BUSINESSPARTNERNAME | STANDARD_CATALOG | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 69100101 |  |  |  |  | 000 | ส่วนต่างขาดเกินจากการรับจ่ายเงิน | N | N | N | 1002493 | S62010080100 | ส่วนต่างขาดเกินจากการรับจ่ายเงิน | 0 |  |  | release |  | N | N | Y | N | N |  |  | 0 |  | 0 |  |  |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100139 |  |  |  |  | PAY-000 | ค่าบรการการตรวจสอบทรัพย์สินขายฝาก | N | N | Y | 0 |  |  | 0 |  |  | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100138 |  |  |  |  | fee | ค่าธรรมเนียม | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100137 |  |  |  |  | PAY-01 | บัญชีพัก Online | N | N | N | 0 |  | บัญชีโอนเงินระหว่างทาง | 0 |  | SCB เงินโอน | release |  | Y | N | N | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100136 |  |  |  |  | TRAN_SCB | เงินโอน SCB -สีลม | N | N | Y | 0 |  | บัญชีโอนเงินระหว่างทาง | 0 |  | SCB เงินโอน | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100135 |  |  |  |  | CASH | เงินสดหน้าร้าน | N | N | N | 1002624 | 1101-06-04 | เงินสดหน้าร้านสาขา | 0 |  |  | release |  | N | N | Y | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100134 |  |  |  |  | SOCIAL_SECURITY | ชำระเงินประกันสังคม | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100133 |  |  |  |  | SETTLEMENT-CHANGE | บัญชีพักเปลี่ยนสินค้า | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100132 |  |  |  |  | SETTLEMENT | บัญชีพัก Settlement | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100131 |  |  |  |  | PROVIDENT_FUND | ชำระกองทุนสำรองเลี้ยงชีพ | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100129 |  |  |  |  | PAY-060 | ดอกเบี้ยขายฝาก | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100130 |  |  |  |  | PND_1 | ชำระภาษีเงินได้หัก ณ ที่จ่าย ภ.ง.ด.1 | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100128 |  |  |  |  | PAY_LOAN | หักจ่ายเงินกู้แทนพนักงาน | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100127 |  |  |  |  | GOLDWITHDRAW | ถอนทอง | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100125 |  |  |  |  | EMPLOYEE_PURCHASE | หักพนักงานซื้อสินค้า | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100126 |  |  |  |  | FINANCE | เจ้าหนี้ไฟแนนซ์ | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100124 |  |  |  |  | EMPLOYEE_LOAN | หักเงินให้พนักงานกู้ยืม | N | N | N | 0 |  |  | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100140 |  |  |  |  | CASH_HQ | เงินสด | N | N | N | 1002596 | 1101-01-01 | เงินสด | 0 |  |  | release |  | N | N | Y | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100141 |  |  |  |  | CASH_BALANCE | บัญชีพัก CASH_BALANCE | N | N | N | 1002753 | 2102-01-09 | เจ้าหนี้ cash balance | 0 |  |  | release |  | N | Y | N | N | N | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100142 |  |  |  |  | CASH_NETTING | บัญชีพัก CASH_NETTING | N | N | N | 1003083 | S1199-01-09 | บัญชีพัก-Netting | 0 |  |  | release |  | N | N | N | N | Y | N | N | 0 |  | 0 |  | Y |  |  | 0 |  |  | 0 |  |  | Y | 1 | GGW | GGW  |
| 69100143 |  |  |  |  | PMM137 | PMM137 | N | Y | N | 1002596 | 1101-01-01 | เงินสด | 1000062 | 00000001010 | SCB เงินโอน | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | N |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100144 |  |  |  |  | TRANF_BAY_SA_xxxx | BAY ออมทรัพย์ -- xxx-x-xxx-x | Y | N | Y | 1002622 | 1101-06-02 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1000066 | BAY-002 | ออมทรัพย์ BAY xxx-x-xxx-x | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | N |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100145 |  |  |  |  | TRANF_BAY_FX1_xxx | BAY ฝากประจำ -- xxx-x-xxx-x | Y | N | Y | 1002622 | 1101-06-02 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1000065 | BAY-001 | ฝากประจำ BAY xxx-x-xxx-x | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | N |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100146 |  |  |  |  | TRANF_GHB_FX1_xxx | GHB ฝากประจำ -- xxx-x-xxx-x | Y | N | Y | 1002622 | 1101-06-02 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1000067 | GHB-001 | ฝากประจำ GHB xxx-x-xxx-x | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | N |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100147 |  |  |  |  | TRANF_GHB_SA_xxxx | GHB ออมทรัพย์ -- xxx-x-xxx-x | Y | N | Y | 1002622 | 1101-06-02 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1000068 | GHB-002 | ออมทรัพย์ GHB xxx-x-xxx-x | release |  | N | N | N | N | N | N | N | 0 |  | 0 |  | N |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100148 |  |  |  |  | ERP233 | ERP233 | N | N | N | 1002597 | 1101-01-02 | เงินสดย่อย | 1000069 | ERP233 | ERP233 | release |  | N |  |  |  | N |  |  | 0 |  | 0 |  |  |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |
| 69100149 |  |  |  |  | AA233AA | AA233AA | N | N | N | 1002596 | 1101-01-01 | เงินสด | 1000070 | AA233AA | AA233AA | release |  | N |  |  |  | N |  |  | 0 |  | 0 |  |  |  |  | 0 |  |  | 0 |  |  | N | 1 | GGW | GGW  |

(27 แถว)

## `receivemethodreceivemethod`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | DO_MEDIUM | IS_BANKTRANSFER | GLACCOUNT | GLACCOUNTNAME | GLACCOUNTCODE | GLACCOUNTID | USAGESTATUS | IS_CHECK | BANKBOOKID | SHOW_IN_STATEMENT | BANKBOOKNAME | IS_TRANSFER | BANKBOOKCODE | IS_CREDITCARD | IS_CASH | IS_VOUCHER | IS_THIRDPARTY | VOID_PAYMENTMETHODCODE | VOID_PAYMENTMETHODNAME | VOID_PAYMENTMETHODID | IS_GL | IS_BILLPAYMENT | IS_POSTGL | POS_RECONCILE_BY_BILL | GLACCOUNTTYPEID | MATERIALNAME | MATERIALID | GLACCOUNTTYPECODE | IS_SUBLEDGER | MATERIALCODE | GLACCOUNTTYPENAME | STANDARD_CATALOG | BUSINESSPARTNERID | BUSINESSPARTNERCODE | BUSINESSPARTNERNAME | CUSTOMERTYPEID | CUSTOMERTYPECODE | CUSTOMERTYPENAME | INITIALS | RECEIVEMETHODTYPENAME | IS_ONLINE | RECEIVEMETHODTYPEID | RECEIVEMETHODTYPECODE | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 130 |  |  |  |  | 000 | ส่วนต่างขาดเกินจากการรับจ่ายเงิน |  |  | 0.00000 | ส่วนต่างขาดเกินจากการรับจ่ายเงิน | 4301-10-00 | 1002459 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 172 |  |  |  |  | fee | ค่าธรรมเนียม |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | Y | N | N | fee | ค่าธรรมเนียม | 69100138 | N | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  | ค่าธรรมเนียม |  |  | 0 |  | 1 | GGW | GGW  |
| 171 |  |  |  |  | CREDIT_SCB | CREDIT_SCB |  |  | 0.00000 | บัตรเครดิต | 1101-06-06 | 1002626 | release | N | 1000062 | N | SCB เงินโอน | N | 00000001010 | Y | N | N | N |  |  | 0 | N | N | N | Y | 0 |  | 0 |  | Y |  |  | N | 0 |  |  | 0 |  |  | CREDIT_SCB |  |  | 0 |  | 1 | GGW | GGW  |
| 170 |  |  |  |  | TRAN_SCB | เงินโอน SCB -สีลม |  |  | 0.00000 | บัญชีโอนเงินระหว่างทาง |  | 0 | release | N | 1000062 | N | SCB เงินโอน | Y | 00000001010 | N | N | N | N | TRAN_SCB | เงินโอน SCB -สีลม | 69100136 | N | N | N | N | 0 |  | 0 |  | Y |  |  | N | 0 |  |  | 0 |  |  | เงินโอน SCB -สีลม |  |  | 0 |  | 1 | GGW | GGW  |
| 168 |  |  |  |  | 001 | เงินรับชำระล่วงหน้างานสั่งทำ |  |  | 0.00000 | เงินมัดจำรับล่วงหน้า | 2102-04-10 | 1002780 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 169 |  |  |  |  | CASH | เงินสดหน้าร้าน |  |  | 0.00000 | เงินสดหน้าร้านสาขา | 1101-06-04 | 1002624 | release | N | 0 | N |  | N |  | N | Y | N | N | CASH | เงินสดหน้าร้าน | 69100135 | N | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  | CASH |  |  | 0 |  | 1 | GGW | GGW  |
| 167 |  |  |  |  | SETTLEMENT-CHANGE | บัญชีพักเปลี่ยนสินค้า |  |  | 0.00000 | บัณชีพัก-เปลี่ยนสินค้า | 1199-03-07 | 1002700 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 166 |  |  |  |  | SETTLEMENT | บัญชีพัก Settlement |  |  | 0.00000 | บัญชีพัก-Settlement | 1199-01-07 | 1002688 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 165 |  |  |  |  | REVENUE-CHANGE | ผลต่างจากการเปลี่ยนสินค้า |  |  | 0.00000 | กำไร(ขาดทุน)จากการเปลี่ยนสินค้า | 4301-13-00 | 1002462 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 164 |  |  |  |  | REC-060 | ดอกเบี้ยขายฝาก |  |  | 0.00000 | ดอกเบี้ยรับ-ขายฝาก(หลักทรัพย์ค้ำประกัน) | 4101-04-05 | 1002840 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 163 |  |  |  |  | PREPAID | เงินมัดจำรับล่วงหน้า ( ค่าสินค้า) |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 162 |  |  |  |  | GOLDWITHDRAW | ถอนทอง |  |  | 0.00000 | บัญชีพัก-Settlement | 1199-01-07 | 1002688 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 161 |  |  |  |  | GOLDSAVINGS | ออมทอง |  |  | 0.00000 | เจ้าหนี้การค้า-ออมทองพิเศษ | 2102-01-08 | 1002752 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | N |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 160 |  |  |  |  | FINANCE | รับเงินลูกหนี้ไฟแนนซ์ |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 157 |  |  |  |  | 000-08 | ส่วนลด Markup (ขายสินค้า) |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 158 |  |  |  |  | 000-09 | ส่วนลด Markup (บริการ) |  |  | 0.00000 | ส่วนลดจ่าย (บริการ) | 4201-01-04 | 1002845 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 156 |  |  |  |  | 000-07 | เงินผ่อนดาวน์รับล่วงหน้า |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 154 |  |  |  |  | 000-05 | ไม่รับเงินจอง |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 155 |  |  |  |  | 000-06 | ลูกหนี้ผ่อนดาวน์ |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 153 |  |  |  |  | 000-04 | จ่ายเงินส่วนเกินให้ลูกค้า |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 152 |  |  |  |  | 000-03 | รับเงินจากลูกหนี้ประกันซ่อมรถ |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 150 |  |  |  |  | 000-01 | รับเงินจากลูกหนี้ไฟแนนซ์ |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 151 |  |  |  |  | 000-02 | รับเงินจากการแลกรถเก่า |  |  | 0.00000 |  |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 173 |  |  |  |  | PAY-000 | ค่าบรการการตรวจสอบทรัพย์สินขายฝาก |  |  | 0.00000 | เงินฝากกระแส SCB 6789-0 |  | 0 | release | N | 0 | N |  | N |  | N | N | N | N | PAY-000 | ค่าบรการการตรวจสอบทรัพย์สินขายฝาก | 69100139 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | N | 0 |  |  | 0 |  |  | ค่าบรการการตรวจสอบทรัพย์สินขายฝาก |  |  | 0 |  | 1 | GGW | GGW  |
| 174 |  |  |  |  | CASH_HQ | เงินสด |  |  | 0.00000 | เงินสด | 1101-01-01 | 1002596 | release | N | 0 | N |  | N |  | N | Y | N | N | CASH_HQ | เงินสด | 69100140 | N | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  | CASH_HQ |  |  | 0 |  | 1 | GGW | GGW  |
| 175 |  |  |  |  | CASH_BALANCE | บัญชีพัก CASH_BALANCE |  |  | 0.00000 | เจ้าหนี้ cash balance | 2102-01-09 | 1002753 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | N |  |  | Y | 0 |  |  | 0 |  |  |  |  |  | 0 |  | 1 | GGW | GGW  |
| 176 |  |  |  |  | CASH_NETTING | บัญชีพัก CASH_NETTING |  |  | 0.00000 | บัญชีพัก-Netting | S1199-01-09 | 1003083 | release | N | 0 | N |  | N |  | N | N | N | N |  |  | 0 | Y | N | N | N | 0 |  | 0 |  | Y |  |  | Y | 0 |  |  | 0 |  |  | CASH_NETTING |  |  | 0 |  | 1 | GGW | GGW  |
| 177 |  |  |  |  | RM137 | RM137 |  |  | 0.00000 | เงินฝากธนาคารกระแสรายวัน BBL  xxx-x-xxx-x | 1101-02-01 | 1002599 | release | Y | 0 | N | BB137 | N | BB137 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | RM137 |  | Y | 0 |  | 1 | GGW | GGW  |
| 178 |  |  |  |  | TRANF_BAY_SA_xxxx | BAY ออมทรัพย์ -- xxx-x-xxx-x |  |  | 0.00000 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1101-06-02 | 1002622 | release | N | 1000066 | Y | ออมทรัพย์ BAY xxx-x-xxx-x | Y | BAY-002 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | BAY ออมทรัพย์ -- xxx-x-xxx-x |  | N | 0 |  | 1 | GGW | GGW  |
| 179 |  |  |  |  | TRANF_BAY_FX1_xxx | BAY ฝากประจำ -- xxx-x-xxx-x |  |  | 0.00000 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1101-06-02 | 1002622 | release | N | 1000065 | Y | ฝากประจำ BAY xxx-x-xxx-x | Y | BAY-001 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | BAY ฝากประจำ -- xxx-x-xxx-x |  | Y | 0 |  | 1 | GGW | GGW  |
| 180 |  |  |  |  | TRANF_GHB_FX1_xxx | GHB ฝากประจำ -- xxx-x-xxx-x |  |  | 0.00000 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1101-06-02 | 1002622 | release | N | 1000067 | Y | ฝากประจำ GHB xxx-x-xxx-x | Y | GHB-001 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | GHB ฝากประจำ -- xxx-x-xxx-x |  | Y | 0 |  | 1 | GGW | GGW  |
| 181 |  |  |  |  | TRANF_GHB_SA_xxxx | GHB ออมทรัพย์ -- xxx-x-xxx-x |  |  | 0.00000 | บัญชีโอนเงินระหว่างทาง-คู่ค้า | 1101-06-02 | 1002622 | release | N | 1000068 | Y | ออมทรัพย์ GHB xxx-x-xxx-x | Y | GHB-002 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | GHB ออมทรัพย์ -- xxx-x-xxx-x |  | Y | 0 |  | 1 | GGW | GGW  |
| 182 |  |  |  |  | ERP233 | ERP233 |  |  | 0.00000 |  |  | 0 | release | Y | 1000066 | N | ออมทรัพย์ BAY xxx-x-xxx-x | N | BAY-002 | N | N | N | N |  |  | 0 | N | N | N | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | ERP233 |  | Y | 0 |  | 1 | GGW | GGW  |
| 183 |  |  |  |  | AA233AA | AA233AA |  |  | 0.00000 | เงินสด | 1101-01-01 | 1002596 | release | N | 1000070 | N | AA233AA | Y | AA233AA | N | N | N | N |  |  | 0 | N | N | Y | N | 0 |  | 0 |  | N |  |  | N | 0 |  |  | 0 |  |  | AA233AA |  | Y | 0 |  | 1 | GGW | GGW  |

(34 แถว)

## `receivemethodreceivemethodcreditcardtypeitem`

| RECEIVEMETHODID | DETAILORDERNO | FEE | DESCRIPTION | CREDITCARDTYPEID | CREDITCARDTYPECODE | CREDITCARDTYPENAME | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|
| 110 | 300 | 3 | t | 1007600009 | KBANK_SHOPEE_CREDIT_CARD | KBANK_SHOPEE_CREDIT_CARD | 0000-00-00 00:00:00  |
| 110 | 200 | 2 | e | 1007600010 | KBANK_JCB_Platinum | KBANK_JCB_Platinum | 0000-00-00 00:00:00  |
| 110 | 100 | 12 | x | 1007600011 | KBANK_GOLD_MASTER | KBANK_GOLD_MASTER | 0000-00-00 00:00:00  |
| 129 | 300 |  |  | 1007600006 | KTC_UNIONPAY_PLATINUM | KTC_UNIONPAY_PLATINUM | 0000-00-00 00:00:00  |
| 129 | 200 |  |  | 1007600008 | KTC_Royal_Orchid_Plus_JCB_Platinum | KTC_Royal_Orchid_Plus_JCB_Platinum | 0000-00-00 00:00:00  |
| 129 | 100 |  |  | 1007600007 | KTC_Agoda_Platinum | KTC_Agoda_Platinum | 0000-00-00 00:00:00  |
| 130 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:31  |
| 130 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:31  |
| 129 | 400 |  |  | 1007600005 | KTC_VISA_PLATINUM | KTC_VISA_PLATINUM | 0000-00-00 00:00:00  |
| 150 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:31  |
| 150 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:31  |
| 150 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:31  |
| 151 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 151 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 151 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 152 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 152 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 152 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 153 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 153 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 153 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 154 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 154 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 154 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 155 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 155 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 155 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 156 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 156 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 156 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 171 | 300 |  |  | 1007600029 | Z_OTHER_VISA_SCB | บัตรวีซ่า ไทยพาณิชย์ อื่นๆ | 2025-10-09 14:46:32  |
| 171 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 171 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 172 | 300 |  |  | 1007600002 | SCB_JCB_PLATINUM | SCB_JCB_PLATINUM | 2025-10-09 14:46:32  |
| 172 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:32  |
| 172 | 200 |  |  | 1007600004 | SCB_FAMIY_PLUS | SCB_FAMIY_PLUS | 2025-10-09 14:46:32  |
| 130 | 100 |  |  | 1007600001 | SCB_BEYOND | SCB_BEYOND | 2025-10-09 14:46:31  |
| 130 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:31  |
| 150 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:31  |
| 151 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 152 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 153 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 154 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 155 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 156 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |
| 172 | 400 |  |  | 1007600003 | SCB_TOYOTA_PLATINUM | SCB_TOYOTA_PLATINUM | 2025-10-09 14:46:32  |

(46 แถว)

## `taxtypetaxtype`

| id | STATUS | LOCKSTATUS | CODE | NAME | DESCRIPTION | REMOVESTATUS | TXTYPE | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000001 |  |  | 2-01 | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | release | 1 | GGW | GGW  |
| 1000002 |  |  | 4A-01 | มาตรา40(4)(ก)แห่งประมวลรัษฎากรได้แก่   ดอกเบี้ยเงินฝาก  ดอกเบี้ย | มาตรา40(4)(ก)แห่งประมวลรัษฎากรได้แก่   ดอกเบี้ยเงินฝาก  ดอกเบี้ยพันธ์บัตร  ดอกเบี้ยหุ้นกู้ |  |  | release | 1 | GGW | GGW  |
| 1000003 |  |  | 4A-02 | มาตรา40(4)(ก)แห่งประมวลรัษฎากรเฉพาะ  กรณีประกอบกิจการธนาคาร  สถา | มาตรา40(4)(ก)แห่งประมวลรัษฎากรเฉพาะ  กรณีประกอบกิจการธนาคาร  สถาบันการเงิน |  |  | release | 1 | GGW | GGW  |
| 1000004 |  |  | 4A-03 | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ยเงินกู้ยืม, ดอกเบี้ยหุ้นกู้, ดอกเบี้ยตั๋วเงิน, ดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูกหักภาษีไว้  ณ  ที่จ่าย |  |  | release | 1 | GGW | GGW  |
| 1000005 |  |  | 6-01 | เงินปันผลหรือส่วนแบ่งผลประโยชน์อื่นใดตามมาตรา 40(4)(ข)แห่งประมวล | เงินปันผลหรือส่วนแบ่งผลประโยชน์อื่นใดตามมาตรา 40(4)(ข)แห่งประมวลรัษฎากร |  |  | release | 1 | GGW | GGW  |
| 1000006 |  |  | 5-01 | ค่าเช่า  หรือประโยชน์อย่างอื่นที่ได้จากการให้เช่าทรัพย์สินตามมาต | ค่าเช่า  หรือประโยชน์อย่างอื่นที่ได้จากการให้เช่าทรัพย์สินตามมาตรา 40(5)(ก)แห่งประมวลรัษฎากรได้แก่ค่าเช่าอาคาร  บ้าน  โรงเรือนสิ่งปลูกสร้างอื่น |  |  | release | 1 | GGW | GGW  |
| 1000007 |  |  | 2-02 | เงินได้จากวิชาชีพอิสระ  ตามมาตรา  40(6)แห่งประมวลรัษฎากร, กฎหมาย | เงินได้จากวิชาชีพอิสระ  ตามมาตรา  40(6)แห่งประมวลรัษฎากร, กฎหมาย, การประกอบโรคศิลปะ, สถาปัตยกรรม, การบัญชี, ประณีตศิลปกรรม |  |  | release | 1 | GGW | GGW  |
| 1000008 |  |  | 5-02 | ค่าจ้างทำของที่เข้าลักษณะเป็นเงินได้พึงประเมินตามมาตรา  40(7)แห่ | ค่าจ้างทำของที่เข้าลักษณะเป็นเงินได้พึงประเมินตามมาตรา  40(7)แห่งประมวลรัษฎากร(การรับเหมาที่ผู้รับเหมาต้องลงทุนด้วยการจัดหาสัมภาระ) |  |  | release | 1 | GGW | GGW  |
| 1000009 |  |  | 5-03 | ค่าจ้างทำของ | ค่าจ้างทำของ |  |  | release | 1 | GGW | GGW  |
| 1000010 |  |  | 5-04 | รางวัลใน, การประกวด, การแข่งขัน, การชิงโชค, การอื่นใดมีลักษณะทำน | รางวัลใน, การประกวด, การแข่งขัน, การชิงโชค, การอื่นใดมีลักษณะทำนองเดียวกัน |  |  | release | 1 | GGW | GGW  |
| 1000011 |  |  | 5-05 | ค่าแสดงให้แก่นักแสดงสาธารณะได้แก่  นักแสดงละคร, ภาพยนตร์, วิทยุแ | ค่าแสดงให้แก่นักแสดงสาธารณะได้แก่  นักแสดงละคร, ภาพยนตร์, วิทยุและโทรทัศน์, นักร้อง, นักดนตรี, นักกีฬาอาชีพ  หรือนักแสดงเพื่อความบันเทิงใดๆ |  |  | release | 1 | GGW | GGW  |
| 1000012 |  |  | 5-06 | ค่าโฆษณา | ค่าโฆษณา |  |  | release | 1 | GGW | GGW  |
| 1000013 |  |  | 5-07 | เงินได้พึงประเมินตามมาตรา 40(8)แห่งประมวลรัษฎากรเฉพาะที่เป็นการจ | เงินได้พึงประเมินตามมาตรา 40(8)แห่งประมวลรัษฎากรเฉพาะที่เป็นการจ่ายเงินได้จากการให้บริการแต่ไม่รวมถึง |  |  | release | 1 | GGW | GGW  |
| 1000014 |  |  | 5-08 | รางวัล  ส่วนลด  หรือประโยชน์ใดๆ  เนื่องจากการส่งเสริมการขาย | รางวัล  ส่วนลด  หรือประโยชน์ใดๆ  เนื่องจากการส่งเสริมการขาย |  |  | release | 1 | GGW | GGW  |
| 1000015 |  |  | 5-09 | ค่าเบี้ยประกันวินาศภัย | ค่าเบี้ยประกันวินาศภัย |  |  | release | 1 | GGW | GGW  |
| 1000016 |  |  | 5-10 | เงินได้พึงประเมินตามมาตรา  40(8)แห่งประมวลรัษฎากร  (เฉพาะที่เป็น | เงินได้พึงประเมินตามมาตรา  40(8)แห่งประมวลรัษฎากร  (เฉพาะที่เป็นการจ่ายเงินได้จากการซื้อขายสินค้าไม่ต้องหักภาษี  ณ  ที่จ่าย |  |  | release | 1 | GGW | GGW  |
| 1000018 |  |  | 1-01 | เงินได้พึงประเมินตามมาตรา 40(1) เช่นเงินเดือน ค่าจ้าง เบี้ยเลี้ย | เงินได้พึงประเมินตามมาตรา 40(1) เช่นเงินเดือน ค่าจ้าง เบี้ยเลี้ยง โบนัส |  |  | release | 1 | GGW | GGW  |
| 1000019 |  |  | 3-01 | เงินได้พึงประเมินตามมาตรา 40(3)แห่งประมวลรัษฎากร เช่นค่าลิขสิทธิ | เงินได้พึงประเมินตามมาตรา 40(3)แห่งประมวลรัษฎากร เช่นค่าลิขสิทธิ์ |  |  | release | 1 | GGW | GGW  |
| 1000020 |  |  | TX137 | TX137 | TX137 |  |  | release | 1 | GGW | GGW  |
| 1000021 |  |  | ERP233 | ERP233 |  |  |  | release | 1 | GGW | GGW  |
| 1000022 |  |  | AA233AA | AA233AA | AA233AA |  |  | release | 1 | GGW | GGW  |

(21 แถว)

## `witholdingtaxwitholdingtax`

| id | STATUS | LOCKSTATUS | CODE | NAME | DESCRIPTION | TAXTYPEID | GLACCOUNTID | REMOVESTATUS | TXTYPE | TAXTYPENAME | GLACCOUNTNAME | GLACCOUNTCODE | TAXTYPECODE | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000084 |  |  | S01-01 | เงินได้จากค่านายหน้า |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000085 |  |  | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000086 |  |  | S01-03 | เงินได้จากค่าลิขสิทธิ์ |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000087 |  |  | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000088 |  |  | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000089 |  |  | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร |  | 1000003 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากรเฉพาะ  กรณีประกอบกิจการธนาคาร  สถา |  |  | 4A-02 | release | 1 | GGW | GGW  |
| 1000090 |  |  | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ |  | 1000003 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากรเฉพาะ  กรณีประกอบกิจการธนาคาร  สถา |  |  | 4A-02 | release | 1 | GGW | GGW  |
| 1000091 |  |  | S04-01 | เงินได้ดอกเบี้ยพันธบัตร |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000092 |  |  | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000093 |  |  | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000094 |  |  | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000095 |  |  | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000096 |  |  | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000097 |  |  | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก |  | 1000004 | 0 |  |  | มาตรา40(4)(ก)แห่งประมวลรัษฎากร  เฉพาะดอกเบี้ยพันธ์บัตร, ดอกเบี้ย |  |  | 4A-03 | release | 1 | GGW | GGW  |
| 1000098 |  |  | S05-01 | เงินปันผล |  | 1000005 | 0 |  |  | เงินปันผลหรือส่วนแบ่งผลประโยชน์อื่นใดตามมาตรา 40(4)(ข)แห่งประมวล |  |  | 6-01 | release | 1 | GGW | GGW  |
| 1000099 |  |  | S05-02 | เงินส่วนแบ่งของกำไร |  | 1000005 | 0 |  |  | เงินปันผลหรือส่วนแบ่งผลประโยชน์อื่นใดตามมาตรา 40(4)(ข)แห่งประมวล |  |  | 6-01 | release | 1 | GGW | GGW  |
| 1000100 |  |  | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง |  | 1000006 | 1000105 |  |  | ค่าเช่า  หรือประโยชน์อย่างอื่นที่ได้จากการให้เช่าทรัพย์สินตามมาต | ภาษีเงินได้ถูกหัก ณ ที่จ่าย | S11070010010 | 5-01 | release | 1 | GGW | GGW  |
| 1000101 |  |  | S06-02 | ค่าเช่าเรือ |  | 1000006 | 0 |  |  | ค่าเช่า  หรือประโยชน์อย่างอื่นที่ได้จากการให้เช่าทรัพย์สินตามมาต |  |  | 5-01 | release | 1 | GGW | GGW  |
| 1000102 |  |  | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส |  | 1000007 | 0 |  |  | เงินได้จากวิชาชีพอิสระ  ตามมาตรา  40(6)แห่งประมวลรัษฎากร, กฎหมาย |  |  | 2-02 | release | 1 | GGW | GGW  |
| 1000103 |  |  | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) |  | 1000008 | 0 |  |  | ค่าจ้างทำของที่เข้าลักษณะเป็นเงินได้พึงประเมินตามมาตรา  40(7)แห่ |  |  | 5-02 | release | 1 | GGW | GGW  |
| 1000104 |  |  | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) |  | 1000008 | 0 |  |  | ค่าจ้างทำของที่เข้าลักษณะเป็นเงินได้พึงประเมินตามมาตรา  40(7)แห่ |  |  | 5-02 | release | 1 | GGW | GGW  |
| 1000105 |  |  | S09-01 | ค่าจ้างทำของ |  | 1000009 | 0 |  |  | ค่าจ้างทำของ |  |  | 5-03 | release | 1 | GGW | GGW  |
| 1000106 |  |  | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค |  | 1000010 | 0 |  |  | รางวัลใน, การประกวด, การแข่งขัน, การชิงโชค, การอื่นใดมีลักษณะทำน |  |  | 5-04 | release | 1 | GGW | GGW  |
| 1000107 |  |  | S11-01 | ค่าแสดงให้แก่นักแสดง เช่น ดารา นักร้อง นักกีฬา ดีเ |  | 1000011 | 0 |  |  | ค่าแสดงให้แก่นักแสดงสาธารณะได้แก่  นักแสดงละคร, ภาพยนตร์, วิทยุแ |  |  | 5-05 | release | 1 | GGW | GGW  |
| 1000108 |  |  | S12-01 | ค่าโฆษณา |  | 1000012 | 0 |  |  | ค่าโฆษณา |  |  | 5-06 | release | 1 | GGW | GGW  |
| 1000109 |  |  | S13-01 | ค่าบริการ |  | 1000013 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(8)แห่งประมวลรัษฎากรเฉพาะที่เป็นการจ |  |  | 5-07 | release | 1 | GGW | GGW  |
| 1000110 |  |  | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย |  | 1000014 | 0 |  |  | รางวัล  ส่วนลด  หรือประโยชน์ใดๆ  เนื่องจากการส่งเสริมการขาย |  |  | 5-08 | release | 1 | GGW | GGW  |
| 1000111 |  |  | S15-01 | ค่าเบี้ยประกันวินาศภัย |  | 1000015 | 0 |  |  | ค่าเบี้ยประกันวินาศภัย |  |  | 5-09 | release | 1 | GGW | GGW  |
| 1000112 |  |  | S16-01 | ค่าขนส่ง |  | 1000016 | 0 |  |  | เงินได้พึงประเมินตามมาตรา  40(8)แห่งประมวลรัษฎากร  (เฉพาะที่เป็น |  |  | 5-10 | release | 1 | GGW | GGW  |
| 1000113 |  |  | WT137 | WT137 | WT137 | 1000018 | 1002238 |  |  | เงินได้พึงประเมินตามมาตรา 40(1) เช่นเงินเดือน ค่าจ้าง เบี้ยเลี้ย | สินทรัพย์ | 1000-00-00 | 1-01 | release | 1 | GGW | GGW  |
| 1000114 |  |  | ERP233 | ERP233 |  | 1000001 | 0 |  |  | เงินได้พึงประเมินตามมาตรา 40(2)แห่งประมวลรัษฎากร เช่นค่านายหน้า |  |  | 2-01 | release | 1 | GGW | GGW  |
| 1000115 |  |  | AA233AA | AA233AA | AA233AA | 1000022 | 1002238 |  |  | AA233AA | สินทรัพย์ | 1000-00-00 | AA233AA | release | 1 | GGW | GGW  |

(32 แถว)

## `witholdingtaxformatwitholdingtaxformat`

| id | STATUS | LOCKSTATUS | REMOVESTATUS | TXTYPE | CODE | NAME | EFFECTIVEDATE | MINIMUMTAXBASE | USAGESTATUS | BUSINESSENTITYID | BUSINESSENTITYNAME | BUSINESSENTITYCODE
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000007 |  |  |  |  | S01-WTH03 | ตารางภาษีหักณ.ที่จ่ายเงินได้จากค่าลิขสิทธิ์ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000004 |  |  | active |  | S01-WTH01 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากค่านายหน้า 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000006 |  |  |  |  | S01-WTH02 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากค่าแห่งกู๊ดวิลล์ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000008 |  |  |  |  | S01-WTH04 | ตารางภาษีหักณ.ที่จ่ายเงินได้จากค่าสิทธิ์อย่างอื่น 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000009 |  |  |  |  | S01-WTH05 | ตารางภาษีหักณ.ที่จ่าย จากประโยชน์ใดๆ เนื่องจากการรับทำงานให้ (เฉ | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000010 |  |  |  |  | S03-WTH01 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากดอกเบี้ยพันธบัตร 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000011 |  |  |  |  | S03-WTH02 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากดอกเบี้ยหุ้นกู้ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000012 |  |  |  |  | S04-WTH01 | ตารางภาษีหักณ.ที่จ่าย เงินได้ดอกเบี้ยพันธบัตร 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000013 |  |  |  |  | S04-WTH02 | ตารางภาษีหักณ.ที่จ่าย เงินได้ดอกเบี้ยหุ้นกู้ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000014 |  |  |  |  | S04-WTH03 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากดอกเบี้ยตั๋วเงิน 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000015 |  |  |  |  | S04-WTH04 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากดอกเบี้ยเงินกู้ยืม 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000016 |  |  |  |  | S04-WTH05 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคั | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000017 |  |  |  |  | S04-WTH06 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำ | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000018 |  |  |  |  | S04-WTH07 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย  | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000019 |  |  |  |  | S05-WTH01 | ตารางภาษีหักณ.ที่จ่าย เงินปันผล 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000020 |  |  |  |  | S05-WTH02 | ตารางภาษีหักณ.ที่จ่าย เงินส่วนแบ่งของกำไร 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000021 |  |  |  |  | S06-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง 2 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000022 |  |  |  |  | S06-WTH02 | ตารางภาษีหักณ.ที่จ่าย ค่าเช่าเรือ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000023 |  |  |  |  | S07-WTH01 | ตารางภาษีหักณ.ที่จ่าย เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิ | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000024 |  |  |  |  | S08-WTH01 | ตารางภาษีหักณ.ที่จ่าย เค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปก | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000025 |  |  |  |  | S08-WTH02 | ตารางภาษีหักณ.ที่จ่าย ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000026 |  |  |  |  | S09-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าจ้างทำของ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000027 |  |  |  |  | S10-WTH01 | ตารางภาษีหักณ.ที่จ่าย รางวัลในการประกวดแข่งขัน ชิงโชค 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000028 |  |  |  |  | S11-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าแสดงให้แก่นักแสดง เช่น ดารา นักร้อง นัก | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000029 |  |  |  |  | S12-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าโฆษณา 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000030 |  |  |  |  | S13-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าบริการ 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000031 |  |  |  |  | S14-WTH01 | ตารางภาษีหักณ.ที่จ่าย ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย 2 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000032 |  |  |  |  | S15-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าเบี้ยประกันวินาศภัย 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000033 |  |  |  |  | S16-WTH01 | ตารางภาษีหักณ.ที่จ่าย ค่าขนส่ง 2559 | 2016-09-27 | 0.00000 | release | 1 | GGW | GGW  |
| 1000034 |  |  |  |  | S00-WTH | ตารางภาษีหักณ.ที่จ่าย 2559 | 2018-10-16 | 1000.00000 | release | 1 | GGW | GGW  |
| 1000035 |  |  |  |  | WTFM137 | WTFM137 | 1483-04-27 | 1.00000 | release | 1 | GGW | GGW  |
| 1000036 |  |  |  |  | ERP233 | ERP233 | 2026-08-18 | 0.00000 | release | 1 | GGW | GGW  |
| 1000037 |  |  |  |  | AA233AA | AA233AA | 2026-09-23 | 0.00000 | release | 1 | GGW | GGW  |

(33 แถว)

## `witholdingtaxformatwitholdingtaxformattaxformatitem`

| WITHOLDINGTAXFORMATID | DETAILORDERNO | TAXFORM | BUSINESS_RATE | PARTNER_RATE | GLACCOUNTID | GLACCOUNTCODE | GLACCOUNTNAME | WITHOLDINGTAXID | WITHOLDINGTAXCODE | WITHOLDINGTAXNAME | BUSINESSPARTNERTYPEID | BUSINESSPARTNERTYPECODE | BUSINESSPARTNERTYPENAME | PAYTYPE | PAYTYPE_REMARK | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1000034 | 22700 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22600 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22500 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22400 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22300 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22200 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22100 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22000 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21900 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21800 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21700 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21600 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21500 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21400 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21300 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21200 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21100 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 21000 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20900 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20800 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20700 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20600 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 20500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 20000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19700 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19600 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19500 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19400 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 19300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 19000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18500 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18400 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18300 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18200 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 18100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 18000 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17000 | 53 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 17100 | 3 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16800 | 3 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 16900 | 3 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16200 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16100 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 16000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15900 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15800 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15700 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15600 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 15500 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15400 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15300 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15200 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15100 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 15000 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 14900 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14800 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14700 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14600 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14500 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000044 | SA1-26 | สถาบันการเงิน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14400 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14300 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 14000 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13900 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13800 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13700 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13600 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000044 | SA1-26 | สถาบันการเงิน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13500 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13400 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13300 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 13000 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12900 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12800 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000098 | S05-01 | เงินปันผล | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 12000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 11000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 10000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 9000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 8000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 7000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 6000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000021 | SA1-11 | บริษัทเงินทุน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000020 | SA1-10 | บริษัทเงินทุนหลักทรัพย์ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000017 | SA1-07 | ธนาคารพาณิชย์ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5200 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5100 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 5000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000021 | SA1-11 | บริษัทเงินทุน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000020 | SA1-10 | บริษัทเงินทุนหลักทรัพย์ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000017 | SA1-07 | ธนาคารพาณิชย์ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:08  |
| 1000034 | 4300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 4200 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 4100 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 4000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3300 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 3000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2600 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2500 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 2000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1900 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1800 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1200 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1100 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 1000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 500 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 400 | 53 | 10.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000034 | 100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:07  |
| 1000033 | 3000 | 3 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000033 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000033 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000112 | S16-01 | ค่าขนส่ง | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:29:29  |
| 1000032 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000032 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000032 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000032 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000032 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000032 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:06:44  |
| 1000031 | 3700 | 3 | 0.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000031 | 3600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 3500 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 3400 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 2900 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 2800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 2700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000031 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:54:10  |
| 1000030 | 4000 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 3900 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000030 | 3800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 3700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 3600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 3500 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 3400 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 2900 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 2800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 2700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000030 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000109 | S13-01 | ค่าบริการ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:56:41  |
| 1000029 | 4000 | 3 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 3900 | 3 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000029 | 3800 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 3700 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 3600 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 3500 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 3400 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 2900 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 2800 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 2700 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 2600 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 2300 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 300 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 200 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000029 | 100 | 53 | 2.00000 | 0.00000 | 0 |  |  | 1000108 | S12-01 | ค่าโฆษณา | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 13:58:56  |
| 1000028 | 3900 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000107 | S11-01 | ค่าแสดงให้แก่นักแสดง เช่น ดารา นักร้อง นักกีฬา ดีเ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000027 | 4000 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 3900 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000027 | 3800 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 3700 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 3600 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 3500 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 3400 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 2900 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 2800 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 2700 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 2600 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 2300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 200 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000027 | 100 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 14:00:18  |
| 1000026 | 3800 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 3700 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 3600 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 3500 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 3400 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 2900 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 2800 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 2700 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 2600 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 2300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 200 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000026 | 100 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000105 | S09-01 | ค่าจ้างทำของ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:29:30  |
| 1000025 | 3500 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 3400 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 3300 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 3200 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000025 | 2900 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 2800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 2700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000025 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000104 | S08-02 | ค่าจ้างทำของ (กรณีรับจ้างค่าแรง) | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:22:38  |
| 1000024 | 3500 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 3400 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 3300 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 3200 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000024 | 2900 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 2800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 2700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000024 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000103 | S08-01 | ค่าจ้างทำของ (กรณีผู้รับเหมาต้องลงทุนอุปกรณ์) | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:24:27  |
| 1000023 | 3500 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 3400 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 3300 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 3200 | 3 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000023 | 3100 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 3000 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 2900 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 2800 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 2700 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000023 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000102 | S07-01 | เงินได้จากวิชาชีพอิสระ เช่นกฏหมาย บัญชี วิศวกรรม ส | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:23  |
| 1000022 | 3500 | 3 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 3400 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 3300 | 3 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 3200 | 3 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000022 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000022 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000101 | S06-02 | ค่าเช่าเรือ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:18:50  |
| 1000021 | 3500 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 3400 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 3300 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 3200 | 3 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000021 | 3100 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 3000 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 2900 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 2800 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 2700 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 2600 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 2300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 300 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 200 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000021 | 100 | 53 | 5.00000 | 0.00000 | 0 |  |  | 1000100 | S06-01 | ค่าเช่าอาคาร บ้าน โรงเรือน สิ่งปลูกสร้าง | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 12:19:47  |
| 1000020 | 3000 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000044 | SA1-26 | สถาบันการเงิน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 2900 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 2800 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 2700 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 2600 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 2300 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 300 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 200 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000020 | 100 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000099 | S05-02 | เงินส่วนแบ่งของกำไร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:29:33  |
| 1000019 | 3000 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000044 | SA1-26 | สถาบันการเงิน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 2900 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 2700 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 2800 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 2600 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 2300 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 300 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 200 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000019 | 100 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000098 | S05-01 | เงินปันผล | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:27:42  |
| 1000018 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000018 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000097 | S04-07 | เงินได้จากตราสารแสดงสิทธิในหนี้ที่จำหน่าย ครั้งแรก | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:23:32  |
| 1000017 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000017 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000096 | S04-06 | เงินได้จากผลต่างระหว่างราคาไถ่ถอนกับราคาจำหน่ายตั๋ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:21:37  |
| 1000016 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000016 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000095 | S04-05 | เงินได้จากดอกเบี้ยเงินกู้ยืมที่อยู่ในบังคับต้องถูก | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:19:53  |
| 1000015 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000015 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000094 | S04-04 | เงินได้จากดอกเบี้ยเงินกู้ยืม | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:18:16  |
| 1000014 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000014 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000093 | S04-03 | เงินได้จากดอกเบี้ยตั๋วเงิน | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:16:36  |
| 1000013 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000013 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000092 | S04-02 | เงินได้ดอกเบี้ยหุ้นกู้ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:14:44  |
| 1000012 | 2900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 2800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 2700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 2600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 2300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000012 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000091 | S04-01 | เงินได้ดอกเบี้ยพันธบัตร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:12:43  |
| 1000011 | 1100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000021 | SA1-11 | บริษัทเงินทุน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000017 | SA1-07 | ธนาคารพาณิชย์ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 1000 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000020 | SA1-10 | บริษัทเงินทุนหลักทรัพย์ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 500 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 400 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000011 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000090 | S03-02 | เงินได้จากดอกเบี้ยหุ้นกู้ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:05:38  |
| 1000010 | 1100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000021 | SA1-11 | บริษัทเงินทุน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 1000 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000020 | SA1-10 | บริษัทเงินทุนหลักทรัพย์ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 900 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000017 | SA1-07 | ธนาคารพาณิชย์ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 800 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 700 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 600 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 500 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 400 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 300 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 200 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000010 | 100 | 53 | 1.00000 | 0.00000 | 0 |  |  | 1000089 | S03-01 | เงินได้จากดอกเบี้ยพันธบัตร | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 11:03:54  |
| 1000009 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000009 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000088 | S01-05 | ประโยชน์ใดๆเนื่องจากการรับทำงานให้ (เฉพาะนิติบุคคล | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:55:01  |
| 1000008 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000008 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000087 | S01-04 | เงินได้จากค่าสิทธิ์อย่างอื่น | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:19  |
| 1000006 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000006 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000085 | S01-02 | เงินได้จากค่าแห่งกู๊ดวิลล์ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:52:54  |
| 1000004 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000004 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000084 | S01-01 | เงินได้จากค่านายหน้า | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-11-14 10:51:00  |
| 1000007 | 2600 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 2300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 500 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000015 | SA1-05 | สมาคม | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 400 | 53 | 10.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000014 | SA1-04 | มูลนิธิ | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 300 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 200 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000007 | 100 | 53 | 3.00000 | 0.00000 | 0 |  |  | 1000086 | S01-03 | เงินได้จากค่าลิขสิทธิ์ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2016-09-28 10:54:03  |
| 1000034 | 22800 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 22900 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23000 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23100 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23200 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23300 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23400 | 53 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23500 | 53 | 5.00000 | 0.00000 | 0 | S21020020060 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23600 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 23700 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000106 | S10-01 | รางวัลในการประกวดแข่งขัน ชิงโชค | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 23800 | 3 | 5.00000 | 0.00000 | 0 | S21020020050 |  | 1000107 | S11-01 | ค่าแสดงให้แก่นักแสดง เช่น ดารา นักร้อง นักกีฬา ดีเ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 23900 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24000 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24100 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24200 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24300 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24400 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24500 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24600 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24700 | 53 | 2.00000 | 0.00000 | 0 | S21020020050 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:09  |
| 1000034 | 24800 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 24900 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25000 | 53 | 2.00000 | 0.00000 | 0 | S21020020050 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25100 | 53 | 2.00000 | 0.00000 | 0 | S21020020060 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25200 | 3 | 2.00000 | 0.00000 | 0 | S21020020050 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 25300 | 3 | 2.00000 | 0.00000 | 0 | S21020020050 |  | 1000108 | S12-01 | ค่าโฆษณา | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25700 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 25900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26200 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000109 | S13-01 | ค่าบริการ | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26500 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000109 | S13-01 | ค่าบริการ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000109 | S13-01 | ค่าบริการ | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26700 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000109 | S13-01 | ค่าบริการ | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 26800 | 3 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000109 | S13-01 | ค่าบริการ | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 26900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27000 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27100 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27200 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000029 | SA1-19 | บริษัท ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27300 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000035 | SA1-21 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 1 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27400 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27500 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27600 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27700 | 53 | 3.00000 | 0.00000 | 0 | S21020020050 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27800 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000030 | SA1-20 | บริษัท ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 27900 | 53 | 3.00000 | 0.00000 | 0 | S21020020060 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000036 | SA1-22 | ห้างหุ้นส่วน ระหว่างประเทศ ประเภท 2 | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28000 | 3 | 0.00000 | 0.00000 | 0 | S21020020050 |  | 1000110 | S14-01 | ส่วนลด ของแถม เนื่องจากการส่งเสริมการขาย | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 28100 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28200 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28300 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28400 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28500 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28600 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000111 | S15-01 | ค่าเบี้ยประกันวินาศภัย | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28700 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000011 | SA1-01 | บริษัท จำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28800 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000012 | SA1-02 | บริษัท จำกัด (มหาชน) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 28900 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000013 | SA1-03 | ห้างหุ้นส่วนนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29000 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000028 | SA1-18 | ห้างหุ้นส่วนสามัญจดทะเบียน | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29100 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000023 | SA1-13 | ห้างหุ้นส่วนสามัญนิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29200 | 53 | 1.00000 | 0.00000 | 0 | S21020020060 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000024 | SA1-14 | ห้างหุ้นส่วนจำกัด | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29300 | 53 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000025 | SA1-15 | ทดสอบ | หักภาษีณ.ที่จ่าย |  | 2025-11-02 14:25:46  |
| 1000034 | 29400 | 53 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000026 | SA1-16 | คณะบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29500 | 3 | 1.00000 | 0.00000 | 0 | S21020020050 |  | 1000112 | S16-01 | ค่าขนส่ง | 1000045 | SA1-27 | คณะบุคคลที่ไม่ใช่นิติบุคคล | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |
| 1000034 | 29600 | 54 | 15.00000 | 0.00000 | 0 | S21020020070 |  | 1000109 | S13-01 | ค่าบริการ | 1000047 | SA1-28 | คู่ค้าต่างประเทศ (ยกเว้นภาษีมูลค่าเพิ่ม) | หักภาษีณ.ที่จ่าย |  | 2021-03-08 12:11:10  |

(591 แถว)

