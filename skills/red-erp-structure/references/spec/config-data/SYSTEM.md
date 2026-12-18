# ค่าตั้งค่า (config data) — SYSTEM

ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`

> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง

## `redsystemtxnopattern`

| bdname | txnopattern | txnofieldname | usemapvaluefieldname | description | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|
| CPOSOB | movementtypeCode"-"YYMM""[XXXXX,movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | CPOSOB | 2022-07-21 18:55:28  |
| DEFAULT_TXNO_PATTERN | TYPE":"movementtypeCode"-"YYMM"-"[XXXXX,TYPE":"movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | default txno pattern | 2017-01-31 14:12:59  |
| EXAMPLE_TXNO_PATTERN1 | TYPE":"YYYYMMDD"-"[XXXXX,TYPE":"YYMMDD] |  |  | EXAMPLE_TXNO_PATTERN1 | 0000-00-00 00:00:00  |
| GL | movementtypeCode"-"YYMM"-"[XXXXXX,TYPE":"movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | Gltx txno pattern | 2022-04-20 16:25:10  |
| GLxx | TYPE":"movementtypeCode"-"YYMM"-"[XXXXXX,TYPE":"movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | Gltx txno pattern | 2022-04-20 16:48:56  |
| MT | TYPE"-"YYMM"-"[XXX,TYPE":"YYMM] |  |  |  | 2022-05-04 15:07:41  |
| OB | TYPE":"movementtypeCode""documentcategoryCode"-"YYMM"-"[XXXXX,TYPE":"movementtypeCode""documentcategoryCode"-"YYMM] | movementtypeCode,documentcategoryCode,outletCode | movementtypeCode,documentcategoryCode | OB txno pattern | 2022-07-21 18:44:01  |
| OB5 | TYPE":"movementtypeCode""documentcategoryCode"O"outletCode"-"YYMM"-"[XXXXX,TYPE":"movementtypeCode""documentcategoryCode"O"outletCode"-"YYMM] | movementtypeCode,documentcategoryCode,outletCode | movementtypeCode,documentcategoryCode | OB5 txno pattern | 2017-09-09 21:57:39  |
| POSIB | "PIB-"movementtypeCode"-"outletCode"-"YYMMDD""[XXX,"PIB-"movementtypeCode"-"outletCode"-"YYMMDD] | movementtypeCode,outletCode | movementtypeCode | - | 2023-01-19 15:56:19  |
| POSIB5 | "PIB5-"movementtypeCode"-"outletCode"-"YYMMDD""[XXX,"PIB-"movementtypeCode"-"outletCode"-"YYMMDD] | movementtypeCode,outletCode | movementtypeCode | - | 2023-01-19 15:56:04  |
| POSIBIV | "IB"typeposib"-"outletCode"-"YYMMDD""[XXX,"IB"typeposib"-"outletCode"-"YYMMDD] | movementtypeCode,outletCode,typeposib | movementtypeCode,typeposib | - | 2023-08-29 18:59:54  |
| POSIBUIV | "IBU-"outletCode"-"YYMMDD""[XXX,"IBU-"outletCode"-"YYMMDD] | outletCode | movementtypeCode | - | 2022-12-20 12:55:12  |
| POSIV | "IV-"outletCode"-"YYMMDD""[XXX,"IV-"outletCode"-"YYMMDD] | outletCode | movementtypeCode | - | 2023-01-23 12:57:34  |
| POSIV_BACKUP | movementtypeCode"-"YYMM""[XXXXX,movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | POSIV | 2023-01-23 12:56:52  |
| POSOB | "POB-"movementtypeCode"-"outletCode"-"YYMMDD""[XXX,"POB-"movementtypeCode"-"outletCode"-"YYMMDD] | movementtypeCode,outletCode | movementtypeCode | movementtypeCode"-"YYMM""[XXXXX,movementtypeCode"-"YYMM] | 2022-12-20 10:18:19  |
| POSOB5 | "POB5-"movementtypeCode"-"outletCode"-"YYMMDD""[XXX,"POB5-"movementtypeCode"-"outletCode"-"YYMMDD] | movementtypeCode,outletCode | movementtypeCode | POSOB5 | 2022-12-20 10:21:28  |
| POSOBIV | "IV-"outletCode"-"YYMMDD""[XXX,"IV-"outletCode"-"YYMMDD] | outletCode | movementtypeCode | - | 2023-01-23 18:23:17  |
| POSOBIVS | ""taxinvoice_txno | taxinvoice_txno |  |  | 2023-01-23 18:24:16  |
| POSOBIVS_BACKUP | "IVS-"outletCode"-"YYMMDD""[XXX,"IVS-"outletCode"-"YYMMDD] | outletCode | movementtypeCode | - | 2023-01-23 18:23:37  |
| PR_notuse | TYPE":"movementtypeCode""documentcategoryCode"B"branchCode"-"YYMM"-"[XXXXX,TYPE":"movementtypeCode""documentcategoryCode"B"branchCode"-"YYMM] | movementtypeCode,documentcategoryCode,branchCode | movementtypeCode,documentcategoryCode | PR txno pattern | 2017-02-16 16:51:22  |
| PTX | movementtypeCode"-"YYMM"-"[XXXXX,movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | PTX | 2022-01-06 15:38:56  |
| QR | movementtypeCode"-"YYMM"-"[XXXXXX,TYPE":"movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | Qr txno pattern | 2022-04-20 16:47:36  |
| STX | TYPE"-"movementtypeCode"-"YYMM"-"[XXXXX,TYPE"-"movementtypeCode"-"YYMM] | movementtypeCode | movementtypeCode | SalesTaxInvoice | 2017-08-17 15:24:10  |
| TG | TYPE"-"YYMM"-"[XXX,TYPE":"YYMM] |  |  |  | 2022-05-04 15:07:57  |
| TK | TYPE"-"YYMM"-"[XXX,TYPE":"YYMM] |  |  |  | 2023-08-08 15:11:45  |
| Vatform | TYPE":"YYMM"-"[XX,TYPE":"YYMM] |  |  | Vatform | 0000-00-00 00:00:00  |
| WHT03 | TYPE":"YYMM"-"[XX,TYPE":"YYMM] |  |  | WHT03 | 0000-00-00 00:00:00  |
| WHT53 | TYPE":"YYMM"-"[XX,TYPE":"YYMM] |  |  | WHT53 | 0000-00-00 00:00:00  |

(28 แถว)

## `redsystemtxnopatternmapvalue`

| keyname | keytype | keyvalue | description | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|
| DEFAULT_movementtypeCode_VALUE | movementtypeCode | M00 |  | 2017-01-30 09:44:11  |
| DEFAULT_documentcategoryCode_VALUE | documentcategoryCode | D00 |  | 2017-01-30 09:44:18  |
| DT-DC-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-CO-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-CO-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-CO-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-CLR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-CLR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-CAR-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-CAR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-CAR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-CAP-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-CAP-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-CAP-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-BST-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-BE-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-BE-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-BE-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-BE-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASW-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-AST-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASI-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASQ-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASP-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASO-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASJ-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASD-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ASN-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-ARM-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-ARM-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-AR-23 | documentcategoryCode | D23 |  | 2017-09-30 16:49:45  |
| DT-AR-22 | documentcategoryCode | D22 |  | 2017-09-30 16:49:45  |
| DT-AR-21-1 | documentcategoryCode | D211 |  | 2020-07-13 10:27:24  |
| DT-AR-21 | documentcategoryCode | D21 |  | 2017-09-30 16:49:45  |
| DT-AR-20 | documentcategoryCode | D20 |  | 2017-09-30 16:49:45  |
| DT-AR-19 | documentcategoryCode | D19 |  | 2017-09-30 16:49:45  |
| DT-AR-18 | documentcategoryCode | D18 |  | 2017-09-30 16:49:45  |
| DT-AR-17 | documentcategoryCode | D17 |  | 2017-09-30 16:49:45  |
| DT-AR-16 | documentcategoryCode | D16 |  | 2017-09-30 16:49:45  |
| DT-AR-15 | documentcategoryCode | D15 |  | 2017-09-30 16:49:45  |
| DT-AR-14 | documentcategoryCode | D14 |  | 2017-09-30 16:49:45  |
| DT-AR-13 | documentcategoryCode | D13 |  | 2017-09-30 16:49:45  |
| DT-AR-12 | documentcategoryCode | D12 |  | 2017-09-30 16:49:45  |
| DT-AR-11 | documentcategoryCode | D11 |  | 2017-09-30 16:49:45  |
| DT-AR-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-AR-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-AR-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-AR-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-AR-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-AR-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-AR-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-AR-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-AR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-AR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-APM-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-APM-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-AP-22 | documentcategoryCode | D22 |  | 2017-09-30 16:49:45  |
| DT-AP-20 | documentcategoryCode | D20 |  | 2017-09-30 16:49:45  |
| DT-AP-19 | documentcategoryCode | D19 |  | 2017-09-30 16:49:45  |
| DT-AP-18 | documentcategoryCode | D18 |  | 2017-09-30 16:49:45  |
| DT-AP-17 | documentcategoryCode | D17 |  | 2017-09-30 16:49:45  |
| DT-AP-16 | documentcategoryCode | D16 |  | 2017-09-30 16:49:45  |
| DT-AP-15 | documentcategoryCode | D15 |  | 2017-09-30 16:49:45  |
| DT-AP-14 | documentcategoryCode | D14 |  | 2017-09-30 16:49:45  |
| DT-AP-13 | documentcategoryCode | D13 |  | 2017-09-30 16:49:45  |
| DT-AP-12 | documentcategoryCode | D12 |  | 2017-09-30 16:49:45  |
| DT-AP-11 | documentcategoryCode | D11 |  | 2017-09-30 16:49:45  |
| DT-AP-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-AP-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-AP-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-AP-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-AP-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-AP-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-AP-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-AP-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-AP-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-AP-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-AJ-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-AJ-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-AJ-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-AJ-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-AJ-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-AJ-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-DE-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| WHT-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| WF-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| WF-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| VF-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| TSR-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| TSR-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| TSR-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| TSR-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| TSR-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| TSR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| TSR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| TSO-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| TSO-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| TSO-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| TSO-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| TSO-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| TSO-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| TSO-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| STX-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| STX-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| STX-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| STX-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| STX-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| STX-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| STX-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| STX-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| STM-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| STM-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| STM-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| STM-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| STM-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| SOP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| SO-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| SO-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| SO-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| SO-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| SO-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| RV-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| RV-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| RV-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| RV-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| RV-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| RV-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| RV-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| RV-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| RV-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| RGR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| RGI-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| QR-01 | movementtypeCode | DEM01 |  | 2022-04-20 16:52:02  |
| QP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PV-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| PV-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| PV-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| PV-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| PV-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| PV-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| PV-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| PV-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PTX-07 | movementtypeCode | PTX:M07 |  | 2022-01-19 17:54:46  |
| PTX-06 | movementtypeCode | PTX:M06 |  | 2022-01-19 17:54:46  |
| PTX-05 | movementtypeCode | PTX:M05 |  | 2022-01-19 17:54:46  |
| PTX-04 | movementtypeCode | PTX:M04 |  | 2022-01-19 17:54:46  |
| PTX-03 | movementtypeCode | PTX:M03 |  | 2022-01-19 17:54:46  |
| PTX-02 | movementtypeCode | PTX:M02 |  | 2022-01-19 17:54:46  |
| PTX-01 | movementtypeCode | PTX:M01 |  | 2022-01-19 17:54:46  |
| PRI-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PRC-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| PRC-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| PRC-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| PRC-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| PRC-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PRA-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PR-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| PR-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| PR-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| PR-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| PR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| PR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| POS-OB-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| POS-OB-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| POA-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PO-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| PO-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| PO-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| PO-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| PO-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| PO-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| PO-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| PMR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| PMR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| OTX-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| OB-12 | movementtypeCode | M12 |  | 2017-09-30 16:49:45  |
| OB-11 | movementtypeCode | M11 |  | 2017-09-30 16:49:45  |
| OB-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| OB-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| OB-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| OB-07-1 | movementtypeCode | M071 |  | 2020-07-13 10:20:44  |
| OB-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| OB-06-1 | movementtypeCode | M061 |  | 2020-07-13 10:20:44  |
| OB-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| OB-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| OB-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| OB-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| OB-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| OB-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ITX-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| IB-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| IB-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| IB-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| IB-07-1 | movementtypeCode | M071 |  | 2020-07-13 10:20:44  |
| IB-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| IB-06-1 | movementtypeCode | M061 |  | 2020-07-13 10:20:44  |
| IB-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| IB-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| IB-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| IB-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| IB-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| IB-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| GR-13 | movementtypeCode | M13 |  | 2017-09-30 16:49:45  |
| GR-12 | movementtypeCode | M12 |  | 2017-09-30 16:49:45  |
| GR-11 | movementtypeCode | M11 |  | 2017-09-30 16:49:45  |
| GR-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| GR-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| GR-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| GR-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| GR-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| GR-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| GR-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| GR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| GR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| GL-04 | movementtypeCode | GL:M4 |  | 2022-04-20 17:05:44  |
| GL-03 | movementtypeCode | GL:M3 |  | 2022-04-20 17:05:41  |
| GL-02 | movementtypeCode | JV02 |  | 2022-05-04 15:10:21  |
| GL-01 | movementtypeCode | GL:M1 |  | 2022-04-20 17:05:39  |
| GI-13 | movementtypeCode | M13 |  | 2017-09-30 16:49:45  |
| GI-12 | movementtypeCode | M12 |  | 2017-09-30 16:49:45  |
| GI-11 | movementtypeCode | M11 |  | 2017-09-30 16:49:45  |
| GI-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| GI-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| GI-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| GI-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| GI-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| GI-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| GI-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| GI-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| GI-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| DE-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| DC2-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| DC2-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| DC1-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| DC1-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| DC1-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| DC1-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| DC1-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| DC1-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| DC1-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| DC1-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| DC-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| DC-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| DC-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| CO-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| CO-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| CO-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| CLR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| CLR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| CAR-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| CAR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| CAR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| CAP-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| CAP-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| CAP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| BST-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| BE-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| BE-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| BE-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| BE-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASW-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| AST-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASI-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASQ-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASO-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASJ-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASD-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ASN-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| ARM-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| ARM-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| AR-23 | movementtypeCode | M23 |  | 2017-09-30 16:49:45  |
| AR-22 | movementtypeCode | M22 |  | 2017-09-30 16:49:45  |
| AR-21 | movementtypeCode | M21 |  | 2017-09-30 16:49:45  |
| AR-20 | movementtypeCode | M20 |  | 2017-09-30 16:49:45  |
| AR-19 | movementtypeCode | M19 |  | 2017-09-30 16:49:45  |
| AR-18 | movementtypeCode | M18 |  | 2017-09-30 16:49:45  |
| AR-17 | movementtypeCode | M17 |  | 2017-09-30 16:49:45  |
| AR-16 | movementtypeCode | M16 |  | 2017-09-30 16:49:45  |
| AR-15 | movementtypeCode | M15 |  | 2017-09-30 16:49:45  |
| AR-14 | movementtypeCode | M14 |  | 2017-09-30 16:49:45  |
| AR-13 | movementtypeCode | M13 |  | 2017-09-30 16:49:45  |
| AR-12 | movementtypeCode | M12 |  | 2017-09-30 16:49:45  |
| AR-11 | movementtypeCode | M11 |  | 2017-09-30 16:49:45  |
| AR-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| AR-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| AR-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| AR-07-1 | movementtypeCode | M071 |  | 2020-07-13 10:20:44  |
| AR-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| AR-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| AR-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| AR-04-1 | movementtypeCode | M041 |  | 2020-07-13 10:20:44  |
| AR-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| AR-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| AR-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| AR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| APM-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| APM-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| AP-22 | movementtypeCode | M22 |  | 2017-09-30 16:49:45  |
| AP-21 | movementtypeCode | M21 |  | 2017-09-30 16:49:45  |
| AP-20 | movementtypeCode | M20 |  | 2017-09-30 16:49:45  |
| AP-19 | movementtypeCode | M19 |  | 2017-09-30 16:49:45  |
| AP-18 | movementtypeCode | M18 |  | 2017-09-30 16:49:45  |
| AP-17 | movementtypeCode | M17 |  | 2017-09-30 16:49:45  |
| AP-16 | movementtypeCode | M16 |  | 2017-09-30 16:49:45  |
| AP-15 | movementtypeCode | M15 |  | 2017-09-30 16:49:45  |
| AP-14 | movementtypeCode | M14 |  | 2017-09-30 16:49:45  |
| AP-13 | movementtypeCode | M13 |  | 2017-09-30 16:49:45  |
| AP-12 | movementtypeCode | M12 |  | 2017-09-30 16:49:45  |
| AP-11 | movementtypeCode | M11 |  | 2017-09-30 16:49:45  |
| AP-10 | movementtypeCode | M10 |  | 2017-09-30 16:49:45  |
| AP-09 | movementtypeCode | M09 |  | 2017-09-30 16:49:45  |
| AP-08 | movementtypeCode | M08 |  | 2017-09-30 16:49:45  |
| AP-07-1 | movementtypeCode | M071 |  | 2020-07-13 10:20:44  |
| AP-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| AP-06 | movementtypeCode | M06 |  | 2017-09-30 16:49:45  |
| AP-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| AP-04-1 | movementtypeCode | M041 |  | 2020-07-13 10:20:44  |
| AP-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| AP-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| AP-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| AP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| AJ-07 | movementtypeCode | M07 |  | 2017-09-30 16:49:45  |
| AJ-05 | movementtypeCode | M05 |  | 2017-09-30 16:49:45  |
| AJ-04 | movementtypeCode | M04 |  | 2017-09-30 16:49:45  |
| AJ-03 | movementtypeCode | M03 |  | 2017-09-30 16:49:45  |
| AJ-02 | movementtypeCode | M02 |  | 2017-09-30 16:49:45  |
| AJ-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| DT-GI-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-GI-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-GI-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-GI-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-GI-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-GI-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-GI-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-GI-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-GI-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-GI-11 | documentcategoryCode | D11 |  | 2017-09-30 16:49:45  |
| DT-GI-12 | documentcategoryCode | D12 |  | 2017-09-30 16:49:45  |
| DT-GI-13 | documentcategoryCode | D13 |  | 2017-09-30 16:49:45  |
| DT-GL-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-GL-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-GL-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-GL-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-GR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-GR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-GR-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-GR-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-GR-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-GR-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-GR-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-GR-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-GR-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-GR-11 | documentcategoryCode | D11 |  | 2017-09-30 16:49:45  |
| DT-GR-12 | documentcategoryCode | D12 |  | 2017-09-30 16:49:45  |
| DT-GR-13 | documentcategoryCode | D13 |  | 2017-09-30 16:49:45  |
| DT-IB-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-IB-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-IB-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-IB-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-IB-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-IB-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-IB-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-IB-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-IB-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-IB-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-ITX-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-OB-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-OB-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-OB-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-OB-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-OB-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-OB-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-OB-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-OB-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-OB-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-OB-10 | documentcategoryCode | D10 |  | 2017-09-30 16:49:45  |
| DT-OB-11 | documentcategoryCode | D11 |  | 2017-09-30 16:49:45  |
| DT-OB-12 | documentcategoryCode | D12 |  | 2017-09-30 16:49:45  |
| DT-OTX-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PMR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PMR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PO-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PO-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PO-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-PO-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-PO-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-PO-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-POA-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-POS-OB-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-POS-OB-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PR-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-PR-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-PR-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-PR-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-PRA-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PRC-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PRC-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PRC-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-PRC-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-PRC-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-PRI-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PTX-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PTX-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PTX-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-PTX-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-PTX-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-PTX-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-PTX-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-PTX-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-PV-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-PV-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-PV-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-PV-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-PV-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-PV-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-PV-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-PV-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-QP-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-QR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-RGI-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-RGR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-RV-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-RV-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-RV-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-RV-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-RV-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-RV-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-RV-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-RV-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-RV-09 | documentcategoryCode | D09 |  | 2017-09-30 16:49:45  |
| DT-SO-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-SO-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-SO-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-SO-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-SO-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-SOP-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-STM-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-STM-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-STM-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-STM-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-STM-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-STX-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-STX-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-STX-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-STX-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-STX-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-STX-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-STX-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-STX-08 | documentcategoryCode | D08 |  | 2017-09-30 16:49:45  |
| DT-STX-09-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-STX-09-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-TSO-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-TSO-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-TSO-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-TSO-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-TSO-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-TSO-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-TSO-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-TSR-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-TSR-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-TSR-03 | documentcategoryCode | D03 |  | 2017-09-30 16:49:45  |
| DT-TSR-04 | documentcategoryCode | D04 |  | 2017-09-30 16:49:45  |
| DT-TSR-05 | documentcategoryCode | D05 |  | 2017-09-30 16:49:45  |
| DT-TSR-06 | documentcategoryCode | D06 |  | 2017-09-30 16:49:45  |
| DT-TSR-07 | documentcategoryCode | D07 |  | 2017-09-30 16:49:45  |
| DT-VF-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-WF-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-WF-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| DT-WHT-01 | documentcategoryCode | D01 |  | 2017-09-30 16:49:45  |
| DT-WHT-02 | documentcategoryCode | D02 |  | 2017-09-30 16:49:45  |
| ATX-01 | movementtypeCode | M01 |  | 2018-05-21 15:31:55  |
| ATX-02 | movementtypeCode | M02 |  | 2018-05-21 15:32:11  |
| ATX-03 | movementtypeCode | M03 |  | 2018-05-21 15:32:29  |
| ATX-04 | movementtypeCode | M04 |  | 2018-05-21 15:32:43  |
| DT-AR-26 | documentcategoryCode | D26 |  | 2018-07-23 11:57:55  |
| AR-26 | movementtypeCode | M26 |  | 2018-07-23 11:58:38  |
| DT-RV-12 | documentcategoryCode | D12 |  | 2018-07-23 12:00:09  |
| RV-12 | movementtypeCode | M12 |  | 2018-07-23 12:00:29  |
| DT-OB-13 | documentcategoryCode | D13 |  | 2018-07-23 12:00:58  |
| OB-13 | movementtypeCode | M13 |  | 2018-07-23 12:01:20  |
| DT-RV-13 | documentcategoryCode | D13 |  | 2018-07-23 12:02:09  |
| DT-OB-14 | documentcategoryCode | D14 |  | 2018-07-23 12:02:38  |
| RV-13 | movementtypeCode | M13 |  | 2018-07-23 12:02:51  |
| OB-14 | movementtypeCode | M14 |  | 2018-07-23 12:03:14  |
| DT-RV-11 | documentcategoryCode | D11 |  | 2018-07-23 12:04:58  |
| RV-11 | movementtypeCode | M11 |  | 2018-07-23 12:05:20  |
| DT-POS-OB-03 | documentcategoryCode | D03 |  | 2018-07-23 12:08:06  |
| POS-OB-03 | movementtypeCode | M03 |  | 2018-07-23 12:08:40  |
| CPOSOB-01 | movementtypeCode | M01 |  | 2018-07-23 16:39:41  |
| POS-OB-04 | movementtypeCode | M04 |  | 2018-08-08 15:55:28  |
| DT-POS-OB-04 | documentcategoryCode | D04 |  | 2018-08-08 15:55:58  |
| AJ-08 | movementtypeCode | M08 |  | 2018-08-06 11:52:27  |
| AJ-09 | movementtypeCode | M09 |  | 2018-08-06 11:53:26  |
| GR-20 | movementtypeCode | M20 |  | 2018-08-06 11:56:29  |
| PV-09 | movementtypeCode | M09 |  | 2018-08-07 13:15:37  |
| TSO-08 | movementtypeCode | M08 |  | 2018-08-06 11:55:43  |
| TSR-08 | movementtypeCode | M08 |  | 2018-08-06 11:54:12  |
| DT-AJ-08 | documentcategoryCode | D08 |  | 2018-08-06 11:53:03  |
| DT-AJ-09 | documentcategoryCode | D09 |  | 2018-08-06 11:53:46  |
| DT-GR-20 | documentcategoryCode | D20 |  | 2018-08-06 11:56:46  |
| DT-PV-09 | documentcategoryCode | D09 |  | 2018-08-07 13:15:04  |
| DT-TSO-08 | documentcategoryCode | D08 |  | 2018-08-06 11:56:04  |
| DT-TSR-08 | documentcategoryCode | D08 |  | 2018-08-06 11:55:11  |
| GI-15 | movementtypeCode | M15 |  | 2018-08-14 09:18:32  |
| DT-GI-15 | documentcategoryCode | D15 |  | 2018-08-14 09:18:59  |
| GR-15 | movementtypeCode | M15 |  | 2018-08-14 09:27:21  |
| DT-GR-15 | documentcategoryCode | D15 |  | 2018-08-14 09:27:45  |
| GI-18 | movementtypeCode | M18 |  | 2018-08-14 11:48:55  |
| DT-GI-18 | documentcategoryCode | D18 |  | 2018-08-14 11:49:30  |
| DT-PV-10 | documentcategoryCode | D10 |  | 2018-08-20 10:11:05  |
| PV-10 | movementtypeCode | M10 |  | 2018-08-20 10:11:34  |
| DT-AR-27 | documentcategoryCode | D27 |  | 2018-08-24 12:33:00  |
| AR-27 | movementtypeCode | M27 |  | 2018-08-24 12:33:19  |
| RV-14 | movementtypeCode | M14 |  | 2018-08-27 18:16:40  |
| DT-RV-14 | documentcategoryCode | D14 |  | 2018-08-27 18:17:16  |
| AWF-01 | movementtypeCode | M01 |  | 2018-08-31 11:27:49  |
| AWF-02 | movementtypeCode | M02 |  | 2018-08-31 11:28:02  |
| WHT-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| DT-AWF-01 | documentcategoryCode | M01 |  | 2018-08-31 11:28:23  |
| DT-AWF-02 | documentcategoryCode | D02 |  | 2018-08-31 11:28:45  |
| DT-SO-07 | documentcategoryCode | D07 |  | 2018-08-30 10:00:56  |
| SO-07 | movementtypeCode | M07 |  | 2018-08-30 10:01:25  |
| DT-AR-28 | documentcategoryCode | D28 |  | 2018-09-03 13:28:11  |
| DT-AP-23 | documentcategoryCode | D23 |  | 2018-09-03 13:28:31  |
| AR-28 | movementtypeCode | M28 |  | 2018-09-03 13:28:56  |
| AP-23 | movementtypeCode | M23 |  | 2018-09-03 13:29:10  |
| DT-GI-14 | documentcategoryCode | D14 |  | 0000-00-00 00:00:00  |
| PTX-08 | movementtypeCode | PTX:M08 |  | 2022-01-19 17:54:46  |
| PTX-09 | movementtypeCode | PTX:M09 |  | 2022-01-19 17:54:46  |
| STX-09 | movementtypeCode | M09 |  | 2018-10-05 10:21:39  |
| STX-10 | movementtypeCode | M10 |  | 2018-10-05 10:21:54  |
| PDE-01 | movementtypeCode | M01 |  | 2018-10-19 15:35:42  |
| DT-PDE-01 | documentcategortyCode | D01 |  | 2018-10-19 15:36:06  |
| DT-PRC-06 | documentcategoryCode | D06 |  | 2018-10-30 11:41:44  |
| PRC-06 | movementtypeCode | M06 |  | 2018-10-30 11:42:20  |
| GI-16 | movementtypeCode | M16 |  | 2018-10-30 17:43:06  |
| DT-GI-16 | documentcategoryCode | D16 |  | 2018-10-30 17:43:29  |
| GI-17 | movementtypeCode | M17 |  | 2018-10-30 17:59:39  |
| DT-GI-17 | documentcategoryCode | D17 |  | 2018-10-30 18:00:00  |
| AR-24 | movementtypeCode | M24 |  | 2018-11-02 09:31:39  |
| DT-AR-24 | documentcategoryCode | D24 |  | 2018-11-02 09:32:55  |
| GR-16 | movementtypeCode | M16 |  | 2018-11-02 11:04:20  |
| DT-GR-16 | documentcategoryCode | D16 |  | 2018-11-02 11:04:39  |
| POS-OB-05 | movementtypeCode | M05 |  | 2018-11-05 18:17:19  |
| DT-POS-OB-05 | documentcategoryCode | D05 |  | 2018-11-05 18:17:48  |
| DT-GR-14 | documentcategoryCode | D14 |  | 0000-00-00 00:00:00  |
| DT-GR-17 | documentcategoryCode | D17 |  | 0000-00-00 00:00:00  |
| GI-14 | movementtypeCode | M14 |  | 0000-00-00 00:00:00  |
| GR-14 | movementtypeCode | M14 |  | 0000-00-00 00:00:00  |
| GR-17 | movementtypeCode | M17 |  | 0000-00-00 00:00:00  |
| GI-22 | movementtypeCode | M22 |  | 2018-11-22 15:57:42  |
| GI-21 | movementtypeCode | M21 |  | 2018-11-22 15:58:17  |
| GR-21 | movementtypeCode | M21 |  | 2018-11-22 15:59:02  |
| GR-22 | movementtypeCode | M22 |  | 2018-11-22 15:59:17  |
| DT-GR-22 | documentcategoryCode | D22 |  | 2018-11-23 14:03:19  |
| DT-GR-21 | documentcategoryCode | D21 |  | 2018-11-23 14:29:05  |
| DT-GI-21 | documentcategoryCode | D21 |  | 2018-11-23 14:29:16  |
| DT-GI-22 | documentcategoryCode | D22 |  | 2018-11-23 14:29:34  |
| GI-19 | movementtypeCode | M19 |  | 2018-11-23 16:56:50  |
| DT-GI-19 | documentcategoryCode | D19 |  | 2018-11-23 16:57:16  |
| DT-GLP-02 | documentcategoryCode | D02 |  | 2018-11-27 08:51:20  |
| DT-GLC-02 | documentcategoryCode | D02 |  | 2018-11-27 08:51:44  |
| GLP-02 | movementtypeCode | M02 |  | 2018-11-27 09:00:19  |
| GLC-02 | movementtypeCode | M02 |  | 2018-11-27 09:00:33  |
| GR-23 | movementtypeCode | M23 |  | 2018-12-03 18:03:23  |
| GR-24 | movementtypeCode | M24 |  | 2018-12-03 18:03:52  |
| GI-23 | movementtypeCode | M23 |  | 2018-12-03 18:04:05  |
| GI-24 | movementtypeCode | M24 |  | 2018-12-03 18:04:16  |
| DT-GR-23 | documentcategoryCode | D23 |  | 2018-12-03 18:04:30  |
| DT-GR-24 | documentcategoryCode | D24 |  | 2018-12-03 18:04:48  |
| DT-GI-23 | documentcategoryCode | D23 |  | 2018-12-03 18:05:06  |
| DT-GI-24 | documentcategoryCode | D24 |  | 2018-12-03 18:05:18  |
| ARU-01 | movementtypeCode | M01 |  | 2019-02-05 14:51:56  |
| ARU-02 | movementtypeCode | M02 |  | 2019-02-05 14:51:56  |
| ARU-03 | movementtypeCode | M03 |  | 2019-02-05 14:51:56  |
| ARU-04 | movementtypeCode | M04 |  | 2019-02-05 14:51:56  |
| APU-01 | movementtypeCode | M01 |  | 2019-02-05 14:51:56  |
| APU-02 | movementtypeCode | M02 |  | 2019-02-05 14:51:56  |
| APU-03 | movementtypeCode | M03 |  | 2019-02-05 14:51:56  |
| APU-04 | movementtypeCode | M04 |  | 2019-02-05 14:51:56  |
| GLC-01 | movementtypeCode | M01 |  | 2019-02-05 14:51:56  |
| GLC-03 | movementtypeCode | M03 |  | 2019-02-05 14:51:56  |
| GLC-04 | movementtypeCode | M04 |  | 2019-02-05 14:51:56  |
| GLP-01 | movementtypeCode | M01 |  | 2019-02-05 14:51:56  |
| GLP-03 | movementtypeCode | M03 |  | 2019-02-05 14:51:56  |
| GLP-04 | movementtypeCode | M04 |  | 2019-02-05 14:51:56  |
| SLU-01 | movementtypeCode | M01 |  | 2019-02-05 14:51:56  |
| SLU-02 | movementtypeCode | M02 |  | 2019-02-05 14:51:56  |
| SLU-03 | movementtypeCode | M03 |  | 2019-02-05 14:51:56  |
| SLU-04 | movementtypeCode | M04 |  | 2019-02-05 14:51:56  |
| DT-ARU-01 | documentcategoryCode | D01 |  | 2019-02-05 14:51:56  |
| DT-ARU-02 | documentcategoryCode | D02 |  | 2019-02-05 14:51:56  |
| DT-ARU-03 | documentcategoryCode | D03 |  | 2019-02-05 14:51:56  |
| DT-ARU-04 | documentcategoryCode | D04 |  | 2019-02-05 14:51:56  |
| DT-APU-01 | documentcategoryCode | D01 |  | 2019-02-05 14:51:56  |
| DT-APU-02 | documentcategoryCode | D02 |  | 2019-02-05 14:51:56  |
| DT-APU-03 | documentcategoryCode | D03 |  | 2019-02-05 14:51:56  |
| DT-APU-04 | documentcategoryCode | D04 |  | 2019-02-05 14:51:56  |
| DT-GLC-01 | documentcategoryCode | D01 |  | 2019-02-05 14:51:56  |
| DT-GLC-03 | documentcategoryCode | D03 |  | 2019-02-05 14:51:56  |
| DT-GLC-04 | documentcategoryCode | D04 |  | 2019-02-05 14:51:56  |
| DT-GLP-01 | documentcategoryCode | D01 |  | 2019-02-05 14:51:56  |
| DT-GLP-03 | documentcategoryCode | D03 |  | 2019-02-05 14:51:56  |
| DT-GLP-04 | documentcategoryCode | D04 |  | 2019-02-05 14:51:56  |
| DT-SLU-01 | documentcategoryCode | D01 |  | 2019-02-05 14:51:56  |
| DT-SLU-02 | documentcategoryCode | D02 |  | 2019-02-05 14:51:56  |
| DT-SLU-03 | documentcategoryCode | D03 |  | 2019-02-05 14:51:56  |
| DT-SLU-04 | documentcategoryCode | D04 |  | 2019-02-05 14:51:56  |
| GI-25 | movementtypeCode | M25 |  | 2019-02-08 15:30:45  |
| GR-25 | movementtypeCode | M25 |  | 2019-02-08 15:31:07  |
| DT-GI-25 | documentcategoryCode | D25 |  | 2019-02-08 15:31:17  |
| DT-GR-25 | documentcategoryCode | D25 |  | 2019-02-08 15:31:31  |
| DT-IB-05-1 | documentcategoryCode | D051 |  | 2020-07-13 10:27:24  |
| IB-05-1 | movementtypeCode | M051 |  | 2020-07-13 10:20:44  |
| DT-IB-13 | documentcategoryCode | D13 |  | 0000-00-00 00:00:00  |
| DT-RV-15 | documentcategoryCode | D15 |  | 0000-00-00 00:00:00  |
| RV-16 | movementtypeCode | M16 |  | 0000-00-00 00:00:00  |
| DT-OB-17 | documentcategoryCode | D17 |  | 0000-00-00 00:00:00  |
| AR-29 | movementtypeCode | M29 |  | 0000-00-00 00:00:00  |
| SO-09 | movementtypeCode | M09 |  | 0000-00-00 00:00:00  |
| OB-16 | movementtypeCode | M16 |  | 0000-00-00 00:00:00  |
| GI-27 | movementtypeCode | M27 |  | 0000-00-00 00:00:00  |
| AR-30 | movementtypeCode | M30 |  | 0000-00-00 00:00:00  |
| SO-10 | movementtypeCode | M10 |  | 0000-00-00 00:00:00  |
| OB-17 | movementtypeCode | M17 |  | 0000-00-00 00:00:00  |
| RV-15 | movementtypeCode | M15 |  | 0000-00-00 00:00:00  |
| PO-08 | movementtypeCode | M08 |  | 0000-00-00 00:00:00  |
| IB-13 | movementtypeCode | M13 |  | 0000-00-00 00:00:00  |
| GR-26 | movementtypeCode | M26 |  | 0000-00-00 00:00:00  |
| AP-24 | movementtypeCode | M24 |  | 0000-00-00 00:00:00  |
| PO-09 | movementtypeCode | M09 |  | 0000-00-00 00:00:00  |
| IB-14 | movementtypeCode | M14 |  | 0000-00-00 00:00:00  |
| GR-27 | movementtypeCode | M27 |  | 0000-00-00 00:00:00  |
| AP-25 | movementtypeCode | M25 |  | 0000-00-00 00:00:00  |
| IB-11 | movementtypeCode | M11 |  | 0000-00-00 00:00:00  |
| IB-12 | movementtypeCode | M12 |  | 0000-00-00 00:00:00  |
| DT-SO-08 | documentcategoryCode | D08 |  | 0000-00-00 00:00:00  |
| DT-OB-15 | documentcategoryCode | D15 |  | 0000-00-00 00:00:00  |
| DT-GI-26 | documentcategoryCode | D26 |  | 0000-00-00 00:00:00  |
| DT-AR-29 | documentcategoryCode | D29 |  | 0000-00-00 00:00:00  |
| DT-SO-09 | documentcategoryCode | D09 |  | 0000-00-00 00:00:00  |
| DT-OB-16 | documentcategoryCode | D16 |  | 0000-00-00 00:00:00  |
| DT-GI-27 | documentcategoryCode | D27 |  | 0000-00-00 00:00:00  |
| DT-AR-30 | documentcategoryCode | D30 |  | 0000-00-00 00:00:00  |
| DT-SO-10 | documentcategoryCode | D10 |  | 0000-00-00 00:00:00  |
| SO-08 | movementtypeCode | M08 |  | 0000-00-00 00:00:00  |
| DT-PO-08 | documentcategoryCode | D08 |  | 0000-00-00 00:00:00  |
| OB-15 | movementtypeCode | M15 |  | 0000-00-00 00:00:00  |
| GI-26 | movementtypeCode | M26 |  | 0000-00-00 00:00:00  |
| DT-GR-26 | documentcategoryCode | D26 |  | 0000-00-00 00:00:00  |
| DT-AP-24 | documentcategoryCode | D24 |  | 0000-00-00 00:00:00  |
| DT-PO-09 | documentcategoryCode | D09 |  | 0000-00-00 00:00:00  |
| DT-IB-14 | documentcategoryCode | D14 |  | 0000-00-00 00:00:00  |
| DT-GR-27 | documentcategoryCode | D27 |  | 0000-00-00 00:00:00  |
| DT-AP-25 | documentcategoryCode | D25 |  | 0000-00-00 00:00:00  |
| DT-IB-11 | documentcategoryCode | D11 |  | 0000-00-00 00:00:00  |
| DT-IB-12 | documentcategoryCode | D12 |  | 0000-00-00 00:00:00  |
| PV-11 | movementtypeCode | M11 |  | 0000-00-00 00:00:00  |
| DT-RV-16 | documentcategoryCode | D16 |  | 0000-00-00 00:00:00  |
| DT-PV-11 | documentcategoryCode | D11 |  | 0000-00-00 00:00:00  |
| ASI-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| ASI-03 | movementtypeCode | M03 |  | 0000-00-00 00:00:00  |
| ASI-04 | movementtypeCode | M04 |  | 0000-00-00 00:00:00  |
| GI-31 | movementtypeCode | M31 |  | 0000-00-00 00:00:00  |
| DT-ASI-02 | documentcategoryCode | D02 |  | 0000-00-00 00:00:00  |
| DT-ASI-03 | documentcategoryCode | D03 |  | 0000-00-00 00:00:00  |
| DT-ASI-04 | documentcategoryCode | D04 |  | 0000-00-00 00:00:00  |
| DT-GI-31 | documentcategoryCode | D31 |  | 0000-00-00 00:00:00  |
| AR-31 | movementtypeCode | M31 |  | 0000-00-00 00:00:00  |
| RV-17 | movementtypeCode | M17 |  | 0000-00-00 00:00:00  |
| DT-AR-31 | documentcategoryCode | D31 |  | 0000-00-00 00:00:00  |
| DT-RV-17 | documentcategoryCode | D17 |  | 0000-00-00 00:00:00  |
| AP-26 | movementtypeCode | M26 |  | 0000-00-00 00:00:00  |
| PV-12 | movementtypeCode | M12 |  | 0000-00-00 00:00:00  |
| PV-13 | movementtypeCode | M13 |  | 0000-00-00 00:00:00  |
| PV-14 | movementtypeCode | M14 |  | 0000-00-00 00:00:00  |
| DT-AP-26 | documentcategoryCode | D26 |  | 0000-00-00 00:00:00  |
| DT-PV-12 | documentcategoryCode | D12 |  | 0000-00-00 00:00:00  |
| DT-PV-13 | documentcategoryCode | D13 |  | 0000-00-00 00:00:00  |
| DT-PV-14 | documentcategoryCode | D14 |  | 0000-00-00 00:00:00  |
| AP-27 | movementtypeCode | M27 |  | 0000-00-00 00:00:00  |
| PV-15 | movementtypeCode | M15 |  | 0000-00-00 00:00:00  |
| IB-15 | movementtypeCode | M15 |  | 0000-00-00 00:00:00  |
| AP-28 | movementtypeCode | M28 |  | 0000-00-00 00:00:00  |
| RV-18 | movementtypeCode | M18 |  | 0000-00-00 00:00:00  |
| DT-AP-27 | documentcategoryCode | D27 |  | 0000-00-00 00:00:00  |
| DT-PV-15 | documentcategoryCode | D15 |  | 0000-00-00 00:00:00  |
| DT-IB-15 | documentcategoryCode | D12 |  | 0000-00-00 00:00:00  |
| DT-AP-28 | documentcategoryCode | D28 |  | 0000-00-00 00:00:00  |
| DT-RV-18 | documentcategoryCode | D18 |  | 0000-00-00 00:00:00  |
| GR-28 | movementtypeCode | M28 |  | 0000-00-00 00:00:00  |
| GI-32 | movementtypeCode | M32 |  | 0000-00-00 00:00:00  |
| DT-GR-28 | documentcategoryCode | D28 |  | 0000-00-00 00:00:00  |
| DT-GI-32 | documentcategoryCode | D32 |  | 0000-00-00 00:00:00  |
| PO-02-01 | movementtypeCode | M1 |  | 0000-00-00 00:00:00  |
| IB-02-1 | movementtypeCode | M021 |  | 2020-07-13 10:20:44  |
| DT-PO-02-1 | documentcategoryCode | D021 |  | 2020-07-13 10:27:24  |
| DT-IB-02-1 | documentcategoryCode | D021 |  | 2020-07-13 10:27:24  |
| SO-11 | movementtypeCode | M11 |  | 0000-00-00 00:00:00  |
| SO-12 | movementtypeCode | M12 |  | 0000-00-00 00:00:00  |
| OB-18 | movementtypeCode | M18 |  | 0000-00-00 00:00:00  |
| OB-19 | movementtypeCode | M19 |  | 0000-00-00 00:00:00  |
| GI-28 | movementtypeCode | M28 |  | 0000-00-00 00:00:00  |
| GI-29 | movementtypeCode | M29 |  | 0000-00-00 00:00:00  |
| DT-SO-11 | documentcategoryCode | D11 |  | 0000-00-00 00:00:00  |
| DT-SO-12 | documentcategoryCode | D12 |  | 0000-00-00 00:00:00  |
| DT-OB-18 | documentcategoryCode | D18 |  | 0000-00-00 00:00:00  |
| DT-OB-19 | documentcategoryCode | D19 |  | 0000-00-00 00:00:00  |
| DT-GI-28 | documentcategoryCode | D28 |  | 0000-00-00 00:00:00  |
| DT-GI-29 | documentcategoryCode | D29 |  | 0000-00-00 00:00:00  |
| ASI-05 | movementtypeCode | M05 |  | 2019-06-18 18:00:16  |
| DT-ASI-05 | documentcategoryCode | D05 |  | 2019-06-18 18:00:30  |
| ASP-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| DT-ASP-02 | documentcategoryCode | D02 |  | 0000-00-00 00:00:00  |
| ASP-03 | movementtypeCode | M03 |  | 0000-00-00 00:00:00  |
| DT-ASP-03 | documentcategoryCode | D03 |  | 0000-00-00 00:00:00  |
| POS-IB-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| DT-POS-IB-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| POS-IB-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| DT-POS-IB-02 | documentcategoryCode | D02 |  | 0000-00-00 00:00:00  |
| POS-IB-05 | movementtypeCode | M05 |  | 0000-00-00 00:00:00  |
| DT-POS-IB-05 | documentcategoryCode | D05 |  | 0000-00-00 00:00:00  |
| WIP-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| CAL-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| WHT-03 | movementtypeCode | M03 |  | 0000-00-00 00:00:00  |
| WHT-04 | movementtypeCode | M04 |  | 0000-00-00 00:00:00  |
| WF-03 | movementtypeCode | M03 |  | 0000-00-00 00:00:00  |
| GI-33 | movementtypeCode | M33 |  | 0000-00-00 00:00:00  |
| GR-29 | movementtypeCode | M29 |  | 0000-00-00 00:00:00  |
| WIP-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| AJ-10 | movementtypeCode | M10 |  | 0000-00-00 00:00:00  |
| PRC-07 | movementtypeCode | M07 |  | 0000-00-00 00:00:00  |
| DT-WIP-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| DT-CAL-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| DT-WHT-03 | documentcategoryCode | D03 |  | 0000-00-00 00:00:00  |
| DT-WHT-04 | documentcategoryCode | D04 |  | 0000-00-00 00:00:00  |
| DT-WF-03 | documentcategoryCode | D03 |  | 0000-00-00 00:00:00  |
| DT-GI-33 | documentcategoryCode | D33 |  | 0000-00-00 00:00:00  |
| DT-GR-29 | documentcategoryCode | D29 |  | 0000-00-00 00:00:00  |
| DT-WIP-02 | documentcategoryCode | D02 |  | 0000-00-00 00:00:00  |
| DT-AJ-10 | documentcategoryCode | D10 |  | 0000-00-00 00:00:00  |
| DT-PRC-07 | documentcategoryCode | D07 |  | 0000-00-00 00:00:00  |
| CST-01 | movementtypeCode | M01 |  | 2019-07-30 16:26:32  |
| ACD-01 | movementtypeCode | M01 |  | 2019-07-30 16:27:08  |
| ACD-02 | movementtypeCode | M02 |  | 2019-07-30 16:27:22  |
| POS-IB-03 | movementtypeCode | M03 |  | 0000-00-00 00:00:00  |
| IB-16 | movementtypeCode | M16 |  | 0000-00-00 00:00:00  |
| GR-30 | movementtypeCode | M30 |  | 0000-00-00 00:00:00  |
| AP-30 | movementtypeCode | M30 |  | 0000-00-00 00:00:00  |
| PV-16 | movementtypeCode | M16 |  | 0000-00-00 00:00:00  |
| DT-POS-IB-03 | documentcategoryCode | D03 |  | 0000-00-00 00:00:00  |
| DT-IB-16 | documentcategoryCode | D16 |  | 0000-00-00 00:00:00  |
| DT-GR-30 | documentcategoryCode | D30 |  | 0000-00-00 00:00:00  |
| DT-AP-30 | documentcategoryCode | D30 |  | 0000-00-00 00:00:00  |
| DT-PV-16 | documentcategoryCode | D16 |  | 0000-00-00 00:00:00  |
| DT-CST-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| DT-ACD-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| DT-ACD-02 | documentcategoryCode | D02 |  | 0000-00-00 00:00:00  |
| ASC-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| ASS-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| DT-ASC-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| DT-ASS-01 | documentcategoryCode | D01 |  | 0000-00-00 00:00:00  |
| POSIV-01 | movementtypeCode | IVB |  | 0000-00-00 00:00:00  |
| PO-02-1 | movementtypeCode | M021 |  | 2020-07-13 10:20:44  |
| GR-31 | movementtypeCode | M31 |   | 2019-10-15 15:46:35  |
| DT-GR-31 | documentcategoryCode | D31 |   | 2019-10-15 15:46:36  |
| GR-33 | movementtypeCode | M33 |  | 2020-03-25 16:21:27  |
| DT-GR-33 | documentcategoryCode | D33 |  | 2020-03-25 16:21:43  |
| GR-34 | movementtypeCode | M34 |  | 2020-03-25 16:21:54  |
| DT-GT-34 | documentcategoryCode | D34 |  | 2020-03-25 16:22:09  |
| DT-GR-34 | documentcategoryCode | D34 |  | 2020-03-25 17:08:05  |
| GR-35 | movementtypeCode | M35 |  | 2020-03-25 17:08:07  |
| DT-GR-35 | documentcategoryCode | D35 |  | 2020-03-25 17:08:23  |
| POS-OB-01G | movementtypeCode | G |   | 2022-12-20 09:20:39  |
| DT-POS-OB-01G | documentcategoryCode | D01 |   | 2020-05-11 10:22:27  |
| PTX-10 | movementtypeCode | PTX:M10 | - | 2022-01-19 17:54:46  |
| GI-M34 | movementtypeCode | M34 |  | 2020-05-27 08:22:57  |
| GI-M35 | movementtypeCode | M35 |  | 2020-05-27 08:23:19  |
| AR-33 | movementtypeCode | M33 | - | 2020-05-28 17:59:16  |
| AP-33 | movementtypeCode | M33 | - | 2020-05-28 17:59:16  |
| AJ-11 | movementtypeCode | M11 | - | 2020-05-28 17:59:17  |
| PRC-08 | movementtypeCode | M08 | - | 2020-05-28 17:59:17  |
| DT-AR-33 | documentcategoryCode | D33 | - | 2020-05-28 17:59:17  |
| DT-AP-33 | documentcategoryCode | D33 | - | 2020-05-28 17:59:17  |
| DT-AJ-11 | documentcategoryCode | D11 | - | 2020-05-28 17:59:18  |
| DT-PRC-08 | documentcategoryCode | D08 | - | 2020-05-28 17:59:27  |
| GR-36 | movementtypeCode | M36 |  | 2020-07-17 20:18:47  |
| AP-34 | movementtypeCode | M34 | - | 2020-07-21 17:59:16  |
| AP-35 | movementtypeCode | M35 | - | 2020-07-21 17:59:16  |
| AP-36 | movementtypeCode | M36 | - | 2020-07-21 17:59:16  |
| AR-34 | movementtypeCode | M34 | - | 2020-07-21 17:59:16  |
| AR-35 | movementtypeCode | M35 | - | 2020-07-21 17:59:16  |
| AR-36 | movementtypeCode | M36 | - | 2020-07-21 17:59:16  |
| GD-01 | movementtypeCode | M01 | - | 2020-07-21 17:59:16  |
| GD-02 | movementtypeCode | M02 | - | 2020-07-21 17:59:16  |
| GI-37 | movementtypeCode | M37 | - | 2020-07-21 17:59:16  |
| GI-38 | movementtypeCode | M38 | - | 2020-07-21 17:59:16  |
| GI-39 | movementtypeCode | M39 | - | 2020-07-21 17:59:16  |
| GI-40 | movementtypeCode | M40 | - | 2020-07-21 17:59:16  |
| GR-37 | movementtypeCode | M37 | - | 2020-07-21 17:59:16  |
| GR-38 | movementtypeCode | M38 | - | 2020-07-21 17:59:16  |
| IB-17 | movementtypeCode | M17 | - | 2020-07-21 17:59:16  |
| IB-18 | movementtypeCode | M18 | - | 2020-07-21 17:59:16  |
| OB-20 | movementtypeCode | M20 | - | 2020-07-21 17:59:16  |
| OB-21 | movementtypeCode | M21 | - | 2020-07-21 17:59:16  |
| PO-10 | movementtypeCode | M10 | - | 2020-07-21 17:59:16  |
| PO-11 | movementtypeCode | M11 | - | 2020-07-21 17:59:16  |
| PO-12 | movementtypeCode | M12 | - | 2020-07-21 17:59:16  |
| PV-17 | movementtypeCode | M17 | - | 2020-07-21 17:59:16  |
| PV-18 | movementtypeCode | M18 | - | 2020-07-21 17:59:16  |
| PV-19 | movementtypeCode | M19 | - | 2020-07-21 17:59:16  |
| PV-20 | movementtypeCode | M20 | - | 2020-07-21 17:59:16  |
| RV-19 | movementtypeCode | M19 | - | 2020-07-21 17:59:16  |
| RV-20 | movementtypeCode | M20 | - | 2020-07-21 17:59:16  |
| RV-21 | movementtypeCode | M21 | - | 2020-07-21 17:59:16  |
| SO-13 | movementtypeCode | M13 | - | 2020-07-21 17:59:16  |
| SO-14 | movementtypeCode | M14 | - | 2020-07-21 17:59:16  |
| DT-AP-34 | documentcategoryCode | D34 | - | 2020-07-21 17:59:16  |
| DT-AP-35 | documentcategoryCode | D35 | - | 2020-07-21 17:59:16  |
| DT-AP-36 | documentcategoryCode | D36 | - | 2020-07-21 17:59:16  |
| DT-AR-34 | documentcategoryCode | D34 | - | 2020-07-21 17:59:16  |
| DT-AR-35 | documentcategoryCode | D35 | - | 2020-07-21 17:59:16  |
| DT-AR-36 | documentcategoryCode | D36 | - | 2020-07-21 17:59:16  |
| DT-GD-01 | documentcategoryCode | D01 | - | 2020-07-21 17:59:16  |
| DT-GD-02 | documentcategoryCode | D02 | - | 2020-07-21 17:59:16  |
| DT-GI-37 | documentcategoryCode | D37 | - | 2020-07-21 17:59:16  |
| DT-GI-38 | documentcategoryCode | D38 | - | 2020-07-21 17:59:16  |
| DT-GI-39 | documentcategoryCode | D39 | - | 2020-07-21 17:59:16  |
| DT-GI-40 | documentcategoryCode | D40 | - | 2020-07-21 17:59:16  |
| DT-GR-37 | documentcategoryCode | D37 | - | 2020-07-21 17:59:16  |
| DT-GR-38 | documentcategoryCode | D38 | - | 2020-07-21 17:59:16  |
| DT-IB-17 | documentcategoryCode | D17 | - | 2020-07-21 17:59:16  |
| DT-IB-18 | documentcategoryCode | D18 | - | 2020-07-21 17:59:16  |
| DT-OB-20 | documentcategoryCode | D20 | - | 2020-07-21 17:59:16  |
| DT-OB-21 | documentcategoryCode | D21 | - | 2020-07-21 17:59:16  |
| DT-PO-10 | documentcategoryCode | D10 | - | 2020-07-21 17:59:16  |
| DT-PO-11 | documentcategoryCode | D11 | - | 2020-07-21 17:59:16  |
| DT-PO-12 | documentcategoryCode | D12 | - | 2020-07-21 17:59:16  |
| DT-PV-17 | documentcategoryCode | D17 | - | 2020-07-21 17:59:16  |
| DT-PV-18 | documentcategoryCode | D18 | - | 2020-07-21 17:59:16  |
| DT-PV-19 | documentcategoryCode | D19 | - | 2020-07-21 17:59:16  |
| DT-PV-20 | documentcategoryCode | D20 | - | 2020-07-21 17:59:16  |
| DT-RV-19 | documentcategoryCode | D19 | - | 2020-07-21 17:59:16  |
| DT-RV-20 | documentcategoryCode | D20 | - | 2020-07-21 17:59:16  |
| DT-RV-21 | documentcategoryCode | D21 | - | 2020-07-21 17:59:16  |
| DT-SO-13 | documentcategoryCode | D13 | - | 2020-07-21 17:59:16  |
| DT-SO-14 | documentcategoryCode | D14 | - | 2020-07-21 17:59:16  |
| GI-36 | movementtypeCode | M36 | - | 2020-07-29 12:44:50  |
| QP-02 | movementtypeCode | M02 | - | 2020-08-28 12:44:50  |
| QR-02 | movementtypeCode | QR:M2 | - | 2022-04-20 17:05:51  |
| DT-QP-02 | documentcategoryCode | D02 | - | 2020-08-28 10:48:43  |
| DT-QR-02 | documentcategoryCode | D02 | - | 2020-08-28 10:48:45  |
| OB-22 | movementtypeCode | M22 | - | 2020-09-24 10:44:08  |
| IB-20 | movementtypeCode | M20 | - | 2020-10-15 15:51:13  |
| OB-23 | movementtypeCode | M23 | - | 2020-10-15 15:51:42  |
| PV-22 | movementtypeCode | M22 | - | 2020-10-15 15:51:14  |
| RV-22 | movementtypeCode | M22 | - | 2020-10-15 15:51:30  |
| CSTX-01 | movementtypeCode | M01 | - | 2020-11-18 18:56:28  |
| AP-34-1 | movementtypeCode | M341 | - | 0000-00-00 00:00:00  |
| AP-35-1 | movementtypeCode | M351 | - | 0000-00-00 00:00:00  |
| AP-36-1 | movementtypeCode | M361 | - | 0000-00-00 00:00:00  |
| AP-37-1 | movementtypeCode | M371 | - | 0000-00-00 00:00:00  |
| AR-34-1 | movementtypeCode | M341 | - | 0000-00-00 00:00:00  |
| AR-35-1 | movementtypeCode | M351 | - | 0000-00-00 00:00:00  |
| AR-36-1 | movementtypeCode | M361 | - | 0000-00-00 00:00:00  |
| AR-37-1 | movementtypeCode | M371 | - | 0000-00-00 00:00:00  |
| GD-01-1 | movementtypeCode | M011 | - | 0000-00-00 00:00:00  |
| GD-02-1 | movementtypeCode | M021 | - | 0000-00-00 00:00:00  |
| GI-37-1 | movementtypeCode | M371 | - | 0000-00-00 00:00:00  |
| GI-38-1 | movementtypeCode | M381 | - | 0000-00-00 00:00:00  |
| GI-39-1 | movementtypeCode | M391 | - | 0000-00-00 00:00:00  |
| GI-40-1 | movementtypeCode | M401 | - | 0000-00-00 00:00:00  |
| GR-37-1 | movementtypeCode | M371 | - | 0000-00-00 00:00:00  |
| GR-38-1 | movementtypeCode | M381 | - | 0000-00-00 00:00:00  |
| GR-39-1 | movementtypeCode | M391 | - | 0000-00-00 00:00:00  |
| IB-17-1 | movementtypeCode | M171 | - | 0000-00-00 00:00:00  |
| IB-18-1 | movementtypeCode | M181 | - | 0000-00-00 00:00:00  |
| IB-19-1 | movementtypeCode | M191 | - | 0000-00-00 00:00:00  |
| IB-20-1 | movementtypeCode | M201 | - | 0000-00-00 00:00:00  |
| OB-20-1 | movementtypeCode | M201 | - | 0000-00-00 00:00:00  |
| OB-21-1 | movementtypeCode | M211 | - | 0000-00-00 00:00:00  |
| OB-23-1 | movementtypeCode | M231 | - | 0000-00-00 00:00:00  |
| PO-10-1 | movementtypeCode | M101 | - | 0000-00-00 00:00:00  |
| PO-11-1 | movementtypeCode | M111 | - | 0000-00-00 00:00:00  |
| PO-12-1 | movementtypeCode | M121 | - | 0000-00-00 00:00:00  |
| PO-13-1 | movementtypeCode | M131 | - | 0000-00-00 00:00:00  |
| PTX-01-1 | movementtypeCode | PTX:M011 | - | 2022-01-19 17:54:46  |
| PV-17-1 | movementtypeCode | M171 | - | 0000-00-00 00:00:00  |
| PV-18-1 | movementtypeCode | M181 | - | 0000-00-00 00:00:00  |
| PV-19-1 | movementtypeCode | M191 | - | 0000-00-00 00:00:00  |
| PV-20-1 | movementtypeCode | M201 | - | 0000-00-00 00:00:00  |
| PV-21-1 | movementtypeCode | M211 | - | 0000-00-00 00:00:00  |
| PV-22-1 | movementtypeCode | M221 | - | 0000-00-00 00:00:00  |
| RV-19-1 | movementtypeCode | M191 | - | 0000-00-00 00:00:00  |
| RV-20-1 | movementtypeCode | M201 | - | 0000-00-00 00:00:00  |
| RV-21-1 | movementtypeCode | M211 | - | 0000-00-00 00:00:00  |
| RV-22-1 | movementtypeCode | M221 | - | 0000-00-00 00:00:00  |
| SO-13-1 | movementtypeCode | M131 | - | 0000-00-00 00:00:00  |
| SO-14-1 | movementtypeCode | M141 | - | 0000-00-00 00:00:00  |
| STX-01-1 | movementtypeCode | M011 | - | 0000-00-00 00:00:00  |
| DT-AP-34-1 | documentcategoryCode | D341 | - | 0000-00-00 00:00:00  |
| DT-AP-35-1 | documentcategoryCode | D351 | - | 0000-00-00 00:00:00  |
| DT-AP-36-1 | documentcategoryCode | D361 | - | 0000-00-00 00:00:00  |
| DT-AP-37-1 | documentcategoryCode | D371 | - | 0000-00-00 00:00:00  |
| DT-AR-34-1 | documentcategoryCode | D341 | - | 0000-00-00 00:00:00  |
| DT-AR-35-1 | documentcategoryCode | D351 | - | 0000-00-00 00:00:00  |
| DT-AR-36-1 | documentcategoryCode | D361 | - | 0000-00-00 00:00:00  |
| DT-AR-37-1 | documentcategoryCode | D371 | - | 0000-00-00 00:00:00  |
| DT-GD-01-1 | documentcategoryCode | D011 | - | 0000-00-00 00:00:00  |
| DT-GD-02-1 | documentcategoryCode | D021 | - | 0000-00-00 00:00:00  |
| DT-GI-37-1 | documentcategoryCode | D371 | - | 0000-00-00 00:00:00  |
| DT-GI-38-1 | documentcategoryCode | D381 | - | 0000-00-00 00:00:00  |
| DT-GI-39-1 | documentcategoryCode | D391 | - | 0000-00-00 00:00:00  |
| DT-GI-40-1 | documentcategoryCode | D401 | - | 0000-00-00 00:00:00  |
| DT-GR-37-1 | documentcategoryCode | D371 | - | 0000-00-00 00:00:00  |
| DT-GR-38-1 | documentcategoryCode | D381 | - | 0000-00-00 00:00:00  |
| DT-GR-39-1 | documentcategoryCode | D391 | - | 0000-00-00 00:00:00  |
| DT-IB-17-1 | documentcategoryCode | D171 | - | 0000-00-00 00:00:00  |
| DT-IB-18-1 | documentcategoryCode | D181 | - | 0000-00-00 00:00:00  |
| DT-IB-19-1 | documentcategoryCode | D191 | - | 0000-00-00 00:00:00  |
| DT-OB-20-1 | documentcategoryCode | D201 | - | 0000-00-00 00:00:00  |
| DT-OB-21-1 | documentcategoryCode | D211 | - | 0000-00-00 00:00:00  |
| DT-PO-10-1 | documentcategoryCode | D101 | - | 0000-00-00 00:00:00  |
| DT-PO-11-1 | documentcategoryCode | D111 | - | 0000-00-00 00:00:00  |
| DT-PO-12-1 | documentcategoryCode | D121 | - | 0000-00-00 00:00:00  |
| DT-PO-13-1 | documentcategoryCode | D131 | - | 0000-00-00 00:00:00  |
| DT-PTX-01-1 | documentcategoryCode | D011 | - | 0000-00-00 00:00:00  |
| DT-PV-17-1 | documentcategoryCode | D171 | - | 0000-00-00 00:00:00  |
| DT-PV-18-1 | documentcategoryCode | D181 | - | 0000-00-00 00:00:00  |
| DT-PV-19-1 | documentcategoryCode | D191 | - | 0000-00-00 00:00:00  |
| DT-PV-20-1 | documentcategoryCode | D201 | - | 0000-00-00 00:00:00  |
| DT-PV-21-1 | documentcategoryCode | D211 | - | 0000-00-00 00:00:00  |
| DT-RV-19-1 | documentcategoryCode | D191 | - | 0000-00-00 00:00:00  |
| DT-RV-20-1 | documentcategoryCode | D201 | - | 0000-00-00 00:00:00  |
| DT-RV-21-1 | documentcategoryCode | D211 | - | 0000-00-00 00:00:00  |
| DT-SO-13-1 | documentcategoryCode | D131 | - | 0000-00-00 00:00:00  |
| DT-SO-14-1 | documentcategoryCode | D141 | - | 0000-00-00 00:00:00  |
| DT-STX-01-1 | documentcategoryCode | D011 | - | 0000-00-00 00:00:00  |
| DT-RV-13-1 | documentcategoryCode | D131 | - | 0000-00-00 00:00:00  |
| RV-13-1 | movementtypeCode | M131 | - | 0000-00-00 00:00:00  |
| PV-13-1 | movementtypeCode | M131 | - | 0000-00-00 00:00:00  |
| DT-PV-13-1 | documentcategoryCode | D131 | - | 0000-00-00 00:00:00  |
| PTX-11 | movementtypeCode | PTX:M11 |  | 2022-01-19 17:54:46  |
| AP-38 | movementtypeCode | M38 | - | 2021-03-31 15:02:57  |
| PV-23 | movementtypeCode | M23 | - | 2021-03-31 15:03:27  |
| RV-23 | movementtypeCode | M23 | - | 2021-03-31 15:03:48  |
| GR-33-3 | movementtypeCode | M333 |  | 2021-04-12 16:29:30  |
| GR-33-4 | movementtypeCode | M334 |  | 2021-04-12 16:29:41  |
| STX-13 | movementtypeCode | M13 | - | 2021-08-13 11:05:51  |
| STX-13-1 | movementtypeCode | M131 | - | 2021-08-13 11:06:10  |
| GL-05 | movementtypeCode | JVB05 |  | 2022-05-04 15:10:06  |
| PTX-12 | movementtypeCode | M012 | - | 2022-01-06 15:40:26  |
| POS-IB-06 | movementtypeCode | M06 | - | 2022-01-06 17:44:14  |
| POS-IB-07 | movementtypeCode | M07 | - | 2022-01-06 17:44:37  |
| IB-21 | movementtypeCode | M21 | - | 2022-01-06 17:45:04  |
| GR-41 | movementtypeCode | M41 | - | 2022-01-06 17:45:51  |
| GI-41 | movementtypeCode | M41 | - | 2022-01-06 17:46:14  |
| AP-39 | movementtypeCode | M39 | - | 2022-02-04 16:45:47  |
| GI-34 | movementtypeCode | M34 | - | 2022-03-01 15:23:43  |
| RV-02-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| ARM-01-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| OB-01-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| OB-06-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| AR-01-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| AR-13-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| PV-06-2 | movementtypeCode | M2 | - | 2022-03-01 15:23:43  |
| RV-05-02 | movementtypeCode | M2 | - | 2022-03-17 11:39:16  |
| MTR-01 | movementtypeCode | M01 | - | 2022-04-18 17:34:50  |
| PA-01 | movementtypeCode | M01 | - | 2022-06-13 14:58:42  |
| GL-06 | movementtypeCode | VOT06 |  | 2022-05-04 15:09:21  |
| GL-07 | movementtypeCode | VOT07 |  | 2022-05-04 15:09:38  |
| POS-OB-06 | movementtypeCode | M06 |  | 2022-06-21 18:02:48  |
| POS-OB-07 | movementtypeCode | M07 |  | 2022-06-21 18:02:48  |
| POS-OB-01GN | movementtypeCode | ABGN |  | 2022-06-21 18:02:48  |
| POS-IB-08 | movementtypeCode | M08 |  | 2022-08-16 15:20:12  |
| DT-POS-IB-08 | documentcategoryCode | D08 |  | 2022-08-16 15:20:30  |
| GI-42 | movementtypeCode | M42 | - | 2022-08-16 17:35:41  |
| GR-42 | movementtypeCode | M42 | - | 2022-08-16 17:35:54  |
| MP-01 | movementtypeCode | M01 |  | 2022-10-14 17:27:32  |
| MP-02 | movementtypeCode | M02 |  | 2022-10-17 17:44:57  |
| GS-01 | movementtypeCode | M01 | - | 2022-11-22 12:54:51  |
| GS-02 | movementtypeCode | M02 | - | 2022-12-09 12:29:15  |
| POS-OB-GS | movementtypeCode | GS |   | 2022-11-30 14:48:48  |
| POS-OB-GW | movementtypeCode | GW |   | 2022-11-30 14:48:52  |
| GS-03 | movementtypeCode | M03 | - | 2022-12-09 12:29:12  |
| GS-04 | movementtypeCode | M04 | - | 2022-12-09 12:29:32  |
| POS-OB-SGS | movementtypeCode | SGS | - | 2022-12-14 16:35:41  |
| POS-OB-SGW | movementtypeCode | SGW | - | 2022-12-14 17:15:40  |
| RV-24 | movementtypeCode | M24 | - | 2023-01-13 12:45:43  |
| PV-24 | movementtypeCode | M24 | - | 2023-03-15 16:45:12  |
| MP-03 | movementtypeCode | M03 |  | 2023-05-02 16:41:57  |
| PDE-02 | movementtypeCode | M02 |  | 2018-10-19 15:35:42  |
| DT-PDE-02 | documentcategortyCode | D02 |  | 2018-10-19 15:36:06  |
| POS-OB-01N | movementtypeCode | ABN |  | 2023-05-05 14:41:51  |
| RV-03-1 | movementtypeCode | M031 |  | 2023-07-13 16:22:49  |
| CAC-01 | movementtypeCode | M01 |  | 2023-08-03 10:14:42  |
| CAC-02 | movementtypeCode | M02 |  | 2023-08-03 10:15:36  |
| RV-25 | movementtypeCode | M25 |  | 2023-08-21 17:34:39  |
| PV-25 | movementtypeCode | M25 |  | 2023-08-21 17:34:39  |
| CST-02 | movementtypeCode | M02 | - | 2023-06-19 15:58:28  |
| OB-24 | movementtypeCode | M24 |  | 2023-06-20 09:39:07  |
| TSR-09 | movementtypeCode | M09 |  | 2023-06-19 22:39:23  |
| CQM-01 | movementtypeCode | M01 |  | 2023-06-22 18:56:35  |
| PEC-01 | movementtypeCode | M01 |  | 2023-06-28 14:48:59  |
| POS-IB-02 | typeposib | 2 | - | 2023-08-29 18:42:41  |
| POS-IB-06 | typeposib | 2 | - | 2023-08-29 18:42:42  |
| POS-IB-07 | typeposib | 2 | - | 2023-08-29 18:42:57  |
| POS-IB-05 | typeposib | 5 | - | 2023-08-29 18:43:10  |
| POS-IB-08 | typeposib | 8 | - | 2023-08-29 18:43:26  |
| POS-IB-01 | typeposib | 1 | - | 2023-08-29 18:46:09  |
| POS-IB-01-1 | typeposib | 1 | - | 2023-08-29 18:46:02  |
| AR-37 | movementtypeCode | M37 | - | 2023-10-24 12:23:15  |
| PV-03-1 | movementtypeCode | M031 | - | 2017-09-30 16:49:45  |
| CMG-01 | movementtypeCode | M01 | - | 2023-12-22 16:56:14  |
| CMG-02 | movementtypeCode | M02 | - | 2023-12-22 16:56:14  |
| CMG-03 | movementtypeCode | M03 | - | 2023-12-22 16:56:14  |
| CMG-04 | movementtypeCode | M04 | - | 2023-12-22 16:56:14  |
| RV-27 | movementtypeCode | M27 | - | 2023-12-22 16:59:38  |
| GR-44 | movementtypeCode | M44 | - | 2023-12-22 17:00:43  |
| PV-26 | movementtypeCode | M26 | - | 2023-12-22 17:01:54  |
| GI-44 | movementtypeCode | M44 | - | 2023-12-22 17:02:53  |
| GR-46 | movementtypeCode | M46 | - | 2023-12-28 12:44:47  |
| GI-48 | movementtypeCode | M48 | - | 2023-12-28 12:44:47  |
| SO-17 | movementtypeCode | M17 |  | 2024-01-17 18:38:12  |
| SO-15 | movementtypeCode | M15 |  | 0000-00-00 00:00:00  |
| AR-40 | movementtypeCode | M40 | - | 2023-12-28 12:44:47  |
| GI-46 | movementtypeCode | M46 | - | 2023-12-28 12:44:47  |
| GI-47 | movementtypeCode | M47 | - | 2024-01-05 18:15:05  |
| OB-25 | movementtypeCode | M25 | - | 2023-12-28 12:44:47  |
| RV-29 | movementtypeCode | M29 | - | 2023-12-28 12:44:47  |
| SO-16 | movementtypeCode | M16 | - | 2023-12-28 12:44:47  |
| AP-40 | movementtypeCode | M40 |  | 2024-01-08 15:31:53  |
| GR-48 | movementtypeCode | M48 |  | 2024-01-08 15:32:05  |
| GR-49 | movementtypeCode | M49 |  | 2024-01-08 15:32:09  |
| IB-22 | movementtypeCode | M22 |  | 2024-01-08 15:32:00  |
| PO-15 | movementtypeCode | M15 |  | 2024-01-08 15:31:50  |
| PV-28 | movementtypeCode | M28 |  | 2024-01-08 15:31:57  |
| NTG-01 | movementtypeCode | M01 | - | 2024-06-04 14:40:24  |
| GI-34-2 | movementtypeCode | M342 | - | 2021-12-02 17:07:14  |
| GR-35-2 | movementtypeCode | M352 |  | 2020-03-25 17:08:07  |
| POS-IB-09 | movementtypeCode | M09 |  | 2022-08-16 15:20:12  |
| POS-IB-09 | typeposib | 9 | - | 2026-02-20 14:46:45  |
| PO-13 | movementtypeCode | M13 | - | 2020-07-21 17:59:16  |
| APSU-01 | movementtypeCode | M01 |  | 0000-00-00 00:00:00  |
| APSU-02 | movementtypeCode | M02 |  | 0000-00-00 00:00:00  |
| AR-42 | movementtypeCode | M42 | - | 2024-04-18 09:40:45  |
| CMG-05 | movementtypeCode | M05 | - | 2023-12-22 16:56:14  |
| CMGS-01 | movementtypeCode | M01 | - | 2023-12-28 12:44:47  |
| CMGS-02 | movementtypeCode | M02 | - | 2023-12-28 12:44:47  |
| CMGT-01 | movementtypeCode | M01 | - | 2023-12-28 12:44:47  |
| CMGT-02 | movementtypeCode | M02 | - | 2024-04-04 14:33:08  |
| GR-51 | movementtypeCode | M51 |  | 2024-10-16 14:28:30  |
| IRC-01 | movementtypeCode | M01 | - | 2023-12-28 12:44:47  |
| PV-30 | movementtypeCode | M30 | - | 2024-06-04 14:40:24  |
| RV-30 | movementtypeCode | M30 | - | 2024-06-04 14:40:24  |
| VOR-01 | movementtypeCode | M01 | - | 2023-12-28 12:44:47  |
| PV-27 | movementtypeCode | M27 | - | 2023-12-22 16:59:38  |
| GI-45 | movementtypeCode | M45 | - | 2023-12-22 16:59:38  |
| RV-28 | movementtypeCode | M28 | - | 2023-12-22 16:59:38  |
| GR-47 | movementtypeCode | M47 | - | 2023-12-22 16:59:38  |
| SO-18 | movementtypeCode | M18 | - | 2023-12-28 12:44:47  |
| AR-41 | movementtypeCode | M41 | - | 2023-12-28 12:44:47  |
| RV-32 | movementtypeCode | M32 | - | 2023-12-28 12:44:47  |
| PO-16 | movementtypeCode | M16 |  | 2024-01-08 15:31:50  |
| AP-41 | movementtypeCode | M41 |  | 2024-01-08 15:31:53  |
| PV-29 | movementtypeCode | M29 |  | 2024-01-08 15:31:57  |
| GPS-01 | movementtypeCode | M01 | - | 2024-11-30 10:57:42  |
| GDS-01 | movementtypeCode | M01 | - | 2024-11-30 10:57:42  |
| GAS-01 | movementtypeCode | M01 | - | 2024-11-30 10:57:42  |
| GAS-02 | movementtypeCode | M02 | - | 2024-11-30 10:57:46  |
| GPS-02 | movementtypeCode | M02 | - | 2024-11-30 10:57:42  |
| GDS-02 | movementtypeCode | M02 | - | 2024-11-30 10:57:42  |
| AR-43 | movementtypeCode | M43 | - | 2024-11-30 10:57:42  |
| OB-26 | movementtypeCode | M26 | - | 2024-11-30 10:57:42  |
| GI-49 | movementtypeCode | M49 | - | 2025-03-05 12:08:11  |
| IB-23 | movementtypeCode | M23 |  | 2024-01-08 15:32:00  |
| GR-50 | movementtypeCode | M50 |  | 2024-10-16 14:28:30  |
| RV-34 | movementtypeCode | M34 | - | 2024-10-16 14:28:30  |
| PV-34 | movementtypeCode | M34 | - | 2024-10-16 14:28:30  |
| TSO-09 | movementtypeCode | M09 | - | 2024-10-16 14:28:30  |
| TSR-10 | movementtypeCode | M10 | - | 2024-10-16 14:28:30  |
| IRC-02 | movementtypeCode | M02 | - | 2023-12-28 12:44:47  |
| VOR-02 | movementtypeCode | M02 | - | 2023-12-28 12:44:47  |
| AP-42 | movementtypeCode | M42 |  | 2024-01-08 15:31:53  |
| TSR-11 | movementtypeCode | M11 | - | 2024-10-16 14:28:30  |
| TSO-10 | movementtypeCode | M10 | - | 2024-10-16 14:28:30  |
| GI-52 | movementtypeCode | M52 | - | 2025-06-20 22:12:55  |
| GR-52 | movementtypeCode | M52 | - | 2025-06-20 22:12:58  |
| AP-29 | movementtypeCode | M29 |  | 0000-00-00 00:00:00  |
| AR-32 | movementtypeCode | M32 |  | 2017-09-30 16:49:45  |
| QT-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| QPR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| QPO-01 | movementtypeCode | M01 |  | 2026-09-16 17:25:54  |
| QAP-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| QPTX-01 | movementtypeCode | PTX:M01 |  | 2022-01-19 17:54:46  |
| QPV-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |
| QGR-01 | movementtypeCode | M01 |  | 2017-09-30 16:49:45  |

(1102 แถว)

## `wfdisplay_displayoptionconf`

| BDNAME | OPTION_TYPE | MASTER_TABNAME | MASTER_SUBTABNAME | ITEM_TABNAME | ITEM_SUBTABNAME | EXTEND_MAIN_FIELDLIST | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|---|---|---|
| PO | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-10 09:42:51  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| PRI | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| STX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-04 15:35:18  |
| GL | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-21 10:32:47  |
| ASP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-21 11:41:16  |
| ASD | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-22 14:35:31  |
| Countstockdata  | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 10:16:54  |
| SCD | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-22 14:26:21  |
| PR | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QPR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| PR | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PEC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 11:35:12  |
| PMR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 15:40:04  |
| CAP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 13:38:23  |
| CAR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 13:38:23  |
| QT | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 09:38:56  |
| QT | extend-master | รายละเอียด_POS |  |  |  |  | 2026-07-31 09:38:56  |
| CLR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 16:24:15  |
| SIQ | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 17:06:04  |
| CPS | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 16:41:56  |
| CPS | extend-master | รายการส่งเสริมการขาย |  |  |  |  | 2026-07-23 16:41:56  |
| INC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-24 10:34:21  |
| POSIB | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB | extend-master | ข้อมูลขายฝาก |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB | extend-master | ข้อมูลขายของเก่า |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB | extend-master | ราคาทอง |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB5 | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB5 | extend-master | ข้อมูลขายฝาก |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB5 | extend-master | ข้อมูลขายของเก่า |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB5 | extend-master | ราคาทอง |  |  |  |  | 2026-07-24 10:59:29  |
| ATX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 17:32:12  |
| AWF | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-24 11:47:21  |
| CSTX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-24 13:39:14  |
| IB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| GLC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 11:17:40  |
| BST | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 11:21:53  |
| LD | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 16:32:16  |
| CAC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 16:37:52  |
| CJ | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 17:10:56  |
| gr | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 17:13:05  |
| CA | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 17:13:05  |
| gi | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AJ | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 17:16:51  |
| TSR | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-30 17:18:49  |
| TSO | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 14:50:46  |
|  |  |  |  |  |  |  | 2026-07-30 17:21:39  |
| PC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 09:56:38  |
| POSOB | extend-master | รายการส่งเสริมการขาย |  |  |  |  | 2026-07-31 10:28:24  |
| POSOB | extend-master | ราคาทอง |  |  |  |  | 2026-07-31 10:28:24  |
| POSOB | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 10:28:24  |
| CP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 10:26:35  |
| PDE | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 10:35:58  |
| CPOSOB | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-31 10:45:43  |
| CPOSOB | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 10:45:44  |
| SC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 10:59:36  |
| changeposoutbounddelivery | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-31 11:20:00  |
| changeposoutbounddelivery | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 11:20:00  |
| SLU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 11:39:42  |
| APU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 11:44:35  |
| GLP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 11:40:50  |
| PED | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 12:37:50  |
| ARU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 13:08:07  |
| APSU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 13:12:06  |
| ARSU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 13:18:43  |
| STM | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 14:10:23  |
| ITX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 14:37:29  |
| POSIV | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 14:56:19  |
| POSIV | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-31 15:00:58  |
| POSIBU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 15:34:53  |
| POSIBU | extend-master | รายละเอียดPOS |  |  |  |  | 2026-07-31 15:55:46  |
| TSR2 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 15:51:05  |
| SNU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 16:40:59  |
| WIP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 17:16:15  |
| Actualstockdata | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 10:47:51  |
| VF | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 11:59:48  |
| OTX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 13:19:51  |
| OTX | extend-master | รายละเอียดPOS |  |  |  |  | 2026-08-03 13:19:51  |
| VOT | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 14:11:26  |
| WHT | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 14:35:23  |
| WF | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-03 15:26:18  |
| ARM | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-04 11:12:43  |
| APM | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-04 12:01:10  |
| qr | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-04 13:36:33  |
| PTX | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-04 14:46:40  |
| STX | extend-master | รายละเอียด_POS |  |  |  |  | 2026-08-04 15:35:18  |
| PRC | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-05 11:25:42  |
| SO | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| SO | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| OB | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| OB | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| MCU | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-05 17:33:10  |
| PV | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| Posinbounddeliveryupdate |  |  |  |  |  |  | 2026-08-07 10:01:03  |
| Posinbounddeliveryupdate | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-31 15:34:53  |
| Possalestaxinvoice | extend-master | รายละเอียดPOS |  |  |  |  | 2026-08-07 10:08:38  |
| Possalestaxinvoice | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-07 10:08:49  |
| LA | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-07 11:10:23  |
| suninquiry | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-23 17:06:04  |
| POSIB | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-24 10:59:29  |
| POSIB5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-07-24 10:59:29  |
| macostupdate | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-07 15:08:30  |
| apmedium | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-05 17:33:10  |
| armedium | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-05 17:33:10  |
| PIA | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-08-10 09:42:51  |
|  |  | รายการส่งเสริมการขาย |  |  |  |  | 2026-08-10 09:57:57  |
| OB | extend-item-subtab |  |  | สินทรัพย์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PRI | extend-item |  |  | ส่วนต่างที่ยอมรับ |  |  | 2026-10-12 16:27:36  |
| QPO | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| PRI | extend-item |  |  | ปันส่วน IO |  |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| PRI | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| QPR | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| PO | extend-item |  |  | ค่าใช้จ่าย |  |  | 2026-10-12 16:27:36  |
| PO | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| PO | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QPO | extend-item |  |  | ค่าใช้จ่าย |  |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | กำหนดส่งสินค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| IB | extend-item |  |  | ค่าใช้จ่าย |  |  | 2026-10-12 16:27:36  |
| IB | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| IB | extend-master | ราคาทอง |  |  |  |  | 2026-10-12 16:27:36  |
| IB5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| IB5 | extend-master | ราคาทอง |  |  |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP5 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| QAP | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAP | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | ปรับปรุงเจ้าหนี้ |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| SO | extend-master | รายการส่งเสริมการขาย |  |  |  |  | 2026-10-12 16:27:36  |
| SO | extend-master | ราคาทอง |  |  |  |  | 2026-10-12 16:27:36  |
| QSO | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QSO | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| QSO | extend-master | รายการส่งเสริมการขาย |  |  |  |  | 2026-10-12 16:27:36  |
| QSO | extend-master | ราคาทอง |  |  |  |  | 2026-10-12 16:27:36  |
| SO | extend-item |  |  | บรรจุภัณฑ์ |  |  | 2026-10-12 16:27:36  |
| SO | extend-item |  |  | สินทรัพย์ |  |  | 2026-10-12 16:27:36  |
| SO | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| SO | extend-item |  |  | ข้อมูลรายการส่งเสริมการขาย |  |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | สินทรัพย์ | สินค้า |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูล POS |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB5 | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-12 16:27:36  |
| OB | extend-item |  |  | บรรจุภัณฑ์ |  |  | 2026-10-12 16:27:36  |
| OB | extend-item |  |  | ใบกำกับภาษี |  |  | 2026-10-12 16:27:36  |
| OB | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| OB | extend-item |  |  | สินทรัพย์ |  |  | 2026-10-12 16:27:36  |
| OB | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| gi | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| gi | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR4 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR4 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR3 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| RV | extend-master | รายละเอียดPOS |  |  |  |  | 2026-10-12 16:27:36  |
| QRV | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QRV | extend-master | รายละเอียดPOS |  |  |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | ใบวางบิล |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | ปรับปรุงเจ้าหนี้ |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| RV | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | กำหนดส่งสินค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | รายการ | ข้อมูลปรับปรุงภาษี |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| PR | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| PO | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลปรับปรุง |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | รหัส SKU | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP4 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| PV | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PV | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | ปรับปรุงเจ้าหนี้ |  |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| PV | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| qgi | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| gi | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR1 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| QAR6 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR7 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR4 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR2 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR3 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| QAR1 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR5 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR4 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR3 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR1 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| AR2 | extend-master | ข้อมูลภายใน |  |  |  |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | ใบวางบิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| RV | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | ใบวางบิล |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | ปรับปรุงเจ้าหนี้ |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QRV | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| QSO | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QSO | extend-item |  |  | ข้อมูลรายการส่งเสริมการขาย |  |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | สินทรัพย์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item |  |  | บรรจุภัณฑ์ |  |  | 2026-10-12 16:27:36  |
| QSO | extend-item |  |  | สินทรัพย์ |  |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | การรับเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | การรับเงิน | ข้อมูล POS |  | 2026-10-12 16:27:36  |
| SO | extend-item-subtab |  |  | บรรจุภัณฑ์ | Tolerance |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | รายการ | ข้อมูลปรับปรุงภาษี |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | กำหนดส่งสินค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPR | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | กำหนดส่งสินค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| PRI | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPO | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | กำหนดส่งสินค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPO | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| IB5 | extend-item |  |  | ค่าใช้จ่าย |  |  | 2026-10-12 16:27:36  |
| IB5 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลยอดค้างรับ |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลปรับปรุง |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| IB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AP7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | ปันส่วนต้นทุน |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภาษีหัก ณ ที่จ่าย |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAP | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QPV | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | บรรจุภัณฑ์ | Tolerance |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | การรับเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | การรับเงิน | ข้อมูล POS |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QSO | extend-item-subtab |  |  | สินทรัพย์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item |  |  | บรรจุภัณฑ์ |  |  | 2026-10-12 16:27:36  |
| OB5 | extend-item |  |  | ใบกำกับภาษี |  |  | 2026-10-12 16:27:36  |
| OB5 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| OB5 | extend-item |  |  | สินทรัพย์ |  |  | 2026-10-12 16:27:36  |
| OB5 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | รหัส SKU | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | บรรจุภัณฑ์ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูล POS |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | สินทรัพย์ | สินค้า |  | 2026-10-12 16:27:36  |
| OB5 | extend-item-subtab |  |  | สินทรัพย์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| qgi | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| qgi | extend-item-subtab |  |  | ซีเรียลนัมเบอร์ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR5 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR6 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| AR7 | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | ใบลดหนี้ |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | เงินคืนลูกค้า |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | พิมพ์บิล |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | ศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | อ้างอิง |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | บัญชีศูนย์ต้นทุน |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | บัญชีศูนย์กำไร |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | บัญชีรายตัว |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item |  |  | รายตัวพิเศษ |  |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | รายการ | Tolerance |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | การจ่ายเงิน | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | หัก ณ ที่จ่าย | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| PR | extend-master | รายละเอียด_POS |  |  |  |  | 2026-10-14 09:21:37  |
| QAR | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | ใบกำกับภาษี | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | เงินคืนลูกค้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลราคา |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลฐานภาษี |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลต้นทุน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลการจัดเก็บ |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QAR | extend-item-subtab |  |  | อ้างอิง | Tolerance |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบกำกับอ้างอิง | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบลดหนี้ | ข้อมูลอ้างอิง |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบมัดจำ | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | การจ่ายล่วงหน้า | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | ใบวางบิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |
| QRV | extend-item-subtab |  |  | พิมพ์บิล | ข้อมูลภายใน |  | 2026-10-12 16:27:36  |

(941 แถว)

## `erp_display_transaction_infotab_expression`

| id | expression | description
 |
|---|---|---|
| 1 | select code,name from businesspartnerbusinesspartner where code=$P{businesspartnercode} | get businesspartner  |
| 2 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP1' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP1  |
| 3 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP2' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP2  |
| 4 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP3' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP3  |
| 5 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP4' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP4  |
| 6 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP5' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP5  |
| 7 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP6' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP6  |
| 8 | select COUNT(DISTINCT a.txno) as c_doc,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP7' and b.NETAMOUNT_AFTER_VAT>b.PAY_A… | get summary AP7  |
| 9 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP1' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP1  |
| 10 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP2' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP2  |
| 11 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP3' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP3  |
| 12 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP4' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP4  |
| 13 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP5' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP5  |
| 14 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP6' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP6  |
| 15 | select a.txdate,a.txno,a.REFDOCNO,SUM(b.NETAMOUNT_AFTER_VAT-b.PAY_AMOUNT) as unpaid from apap a inner join apapmaterialitem b on a.id=b.apid where a.txtype='AP7' and b.NETAMOUNT_AFTER_VAT>b.PAY_AMOUNT… | get summary_detail AP7  |
| 16 | SELECT COALESCE(      (SELECT SUM(a.dr) - SUM(a.cr)       FROM postarsubledgerpostarsubledgermovement a        INNER JOIN businesspartnerbusinesspartner bus ON bus.id = a.businesspartner        WHERE … | get ARU Summary By Businesspartner  |
| 17 | SELECT COALESCE(      (SELECT SUM(cr)-SUM(dr)       FROM postapsubledgerpostapsubledgermovement a        INNER JOIN businesspartnerbusinesspartner bus ON bus.id = a.businesspartner        WHERE bus.CO… | get APU Summary By Businesspartner  |
| 18 | SELECT COALESCE(      (SELECT SUM(t.amount) AS amount FROM ( SELECT SUM(a.dr) - SUM(a.cr) AS amount FROM postarsubledgerpostarsubledgermovement a INNER JOIN businesspartnerbusinesspartner bus ON bus.i… | get ARU Overdue By Businesspartner  |
| 19 | SELECT COALESCE(      (SELECT SUM(t.amount) AS amount FROM ( SELECT SUM(a.cr) - SUM(a.dr) AS amount FROM postapsubledgerpostapsubledgermovement a INNER JOIN businesspartnerbusinesspartner bus ON bus.i… | get APU Overdue By Businesspartner  |

(19 แถว)

## `approve`

| id | status | txtype | txno | txdate | approvekey | piid | flowid | subtaskno | isverify | remark | timeout | FORMULA | APPROVEINFO | remark2 | signature | approvetype
 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1011957 | X | PR | PR:M01-2607-00001 | 2026-07-13 | PR::new | 1025208 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011958 | Y | PR | PR:M01-2607-00001 | 2026-07-13 | PR::wait0 | 1025208 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011959 | Y | PIA | PIA:M01-2607-00001 | 2026-07-13 | PIA::wait | 1025210 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011960 | Y | PO | PO:M01-2607-00001 | 2026-07-13 | PO::wait | 1025211 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011961 | Y | PV | PV:M02-2607-00001 | 2026-07-13 | PV::wait1 | 1025221 | 7 |  | Y |  | 0 | - | null |  |  |   |
| 1011962 | Y | SO | SO:M01-2607-00001 | 2026-07-13 | SO::wait | 1025227 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011963 | X | PR | PR:M01-2607-00002 | 2026-07-13 | PR::new | 1025266 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011964 | Y | PR | PR:M01-2607-00002 | 2026-07-13 | PR::wait0 | 1025266 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011965 | Y | PIA | PIA:M01-2607-00002 | 2026-07-13 | PIA::wait | 1025267 | 4 |  | Y |  | 0 | - | null |  | [{"lx":42,"ly":58,"mx":42,"my":57},{"lx":42,"ly":56,"mx":42,"my":58},{"lx":41,"ly":55,"mx":42,"my":56},{"lx":41,"ly":51,"mx":41,"my":55},{"lx":48,"ly":42,"mx":41,"my":51},{"lx":60,"ly":37,"mx":48,"my"… |   |
| 1011966 | Y | PV | PV:M13-2607-00001 | 2026-07-13 | PV::wait1 | 1025263 | 7 |  | Y |  | 0 | - | null |  | [{"lx":70,"ly":75,"mx":70,"my":74},{"lx":71,"ly":74,"mx":70,"my":75},{"lx":74,"ly":78,"mx":71,"my":74},{"lx":76,"ly":79,"mx":74,"my":78},{"lx":78,"ly":81,"mx":76,"my":79},{"lx":80,"ly":82,"mx":78,"my"… |   |
| 1011967 | X | PR | PR:M01-2607-00003 | 2026-07-13 | PR::new | 1025268 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011968 | Y | PR | PR:M01-2607-00003 | 2026-07-13 | PR::wait0 | 1025268 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011969 | Y | PIA | PIA:M01-2607-00003 | 2026-07-13 | PIA::wait | 1025273 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011970 | X | PR | PR:M01-2607-00004 | 2026-07-13 | PR::new | 1025274 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011971 | Y | PR | PR:M01-2607-00004 | 2026-07-13 | PR::wait0 | 1025274 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011972 | Y | PIA | PIA:M01-2607-00004 | 2026-07-13 | PIA::wait | 1025275 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011973 | Y | PO | PO:M01-2607-00002 | 2026-07-13 | PO::wait | 1025276 | 4 |  | Y |  | 0 | - | null |  | [{"lx":68,"ly":41,"mx":68,"my":40},{"lx":68,"ly":38,"mx":68,"my":41},{"lx":71,"ly":33,"mx":68,"my":38},{"lx":74,"ly":28,"mx":71,"my":33},{"lx":80,"ly":22,"mx":74,"my":28},{"lx":91,"ly":17,"mx":80,"my"… |   |
| 1011974 | X | PV | PV:M02-2607-00002 | 2026-07-13 | PV::wait1 | 1025285 | 7 |  | N |  | 0 | - | null |  |  |   |
| 1011975 | X | SO | SO:M01-2607-00002 | 2026-07-13 | SO::wait | 1025286 | 4 |  | N |  | 0 | - | null |  |  |   |
| 1011976 | Y | SO | SO:M01-2607-00003 | 2026-07-13 | SO::wait | 1025287 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011977 | X | PR | PR:M01-2607-00005 | 2026-07-14 | PR::new | 1025375 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011978 | Y | PR | PR:M01-2607-00005 | 2026-07-14 | PR::wait0 | 1025375 | 4 |  | Y |  | 0 | - | null |  | [{"lx":63,"ly":27,"mx":63,"my":26},{"lx":63,"ly":32,"mx":63,"my":27},{"lx":63,"ly":45,"mx":63,"my":32},{"lx":63,"ly":52,"mx":63,"my":45},{"lx":63,"ly":57,"mx":63,"my":52},{"lx":63,"ly":61,"mx":63,"my"… |   |
| 1011979 | Y | PIA | PIA:M01-2607-00005 | 2026-07-14 | PIA::wait | 1025377 | 4 |  | Y |  | 0 | - | null |  | [{"lx":122,"ly":36,"mx":122,"my":35},{"lx":122,"ly":37,"mx":122,"my":36},{"lx":122,"ly":38,"mx":122,"my":37},{"lx":122,"ly":48,"mx":122,"my":38},{"lx":123,"ly":53,"mx":122,"my":48},{"lx":123,"ly":60,"… |   |
| 1011980 | Y | SO | SO:M01-2607-00004 | 2026-07-14 | SO::wait | 1025395 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011981 | X | PR | PR:M01-2607-00006 | 2026-07-15 | PR::new | 1025413 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011982 | Y | PR | PR:M01-2607-00006 | 2026-07-15 | PR::wait0 | 1025413 | 4 |  | Y |  | 0 | - | null |  | [{"lx":55,"ly":71,"mx":55,"my":70},{"lx":54,"ly":68,"mx":55,"my":71},{"lx":55,"ly":66,"mx":54,"my":68},{"lx":59,"ly":65,"mx":55,"my":66},{"lx":63,"ly":63,"mx":59,"my":65},{"lx":66,"ly":60,"mx":63,"my"… |   |
| 1011983 | Y | PIA | PIA:M01-2607-00006 | 2026-07-15 | PIA::wait | 1025414 | 4 |  | Y |  | 0 | - | null |  | [{"lx":74,"ly":46,"mx":74,"my":45},{"lx":75,"ly":50,"mx":74,"my":46},{"lx":78,"ly":58,"mx":75,"my":50},{"lx":85,"ly":68,"mx":78,"my":58},{"lx":101,"ly":83,"mx":85,"my":68},{"lx":107,"ly":88,"mx":101,"… |   |
| 1011984 | Y | PO | PO:M01-2607-00004 | 2026-07-15 | PO::wait | 1025415 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011985 | Y | PV | PV:M02-2607-00004 | 2026-07-15 | PV::wait1 | 1025424 | 7 |  | Y |  | 0 | - | null |  |  |   |
| 1011986 | Y | SO | SO:M01-2607-00005 | 2026-07-15 | SO::wait | 1025428 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1011987 | X | PR | PR:M01-2607-00007 | 2026-07-21 | PR::new | 1025571 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011988 | X | PR | PR:M01-2607-00008 | 2026-07-23 | PR::new | 1025701 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011989 | X | PR | PR:M01-2607-00009 | 2026-07-23 | PR::new | 1025712 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011990 | X | PR | PR:M01-2607-00009 | 2026-07-23 | PR::wait0 | 1025712 | 4 |  | N |  | 0 | - | null |  |  |   |
| 1011991 | X | CAP | CAP:M01-2607-00002 | 2026-07-23 | CAP::wait | 1025729 | 5 |  | N |  | 0 | - | null |  |  |   |
| 1011992 | X | PR | PR:M01-2607-00010 | 2026-07-24 | PR::new | 1025784 | 3 |  | N | 111 | 0 | - | null |  |  |   |
| 1011993 | X | PR | PR:M02-2607-00001 | 2026-07-30 | PR::new | 1025890 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011994 | Y | PR | PR:M02-2607-00001 | 2026-07-30 | PR::wait0 | 1025890 | 4 |  | Y |  | 0 | - | null |  | [{"lx":69,"ly":81,"mx":69,"my":80},{"lx":74,"ly":80,"mx":69,"my":81},{"lx":87,"ly":78,"mx":74,"my":80},{"lx":100,"ly":71,"mx":87,"my":78},{"lx":116,"ly":62,"mx":100,"my":71},{"lx":130,"ly":53,"mx":116… |   |
| 1011995 | X | PR | PR:M01-2607-00011 | 2026-07-30 | PR::new | 1025919 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011996 | Y | PR | PR:M01-2607-00011 | 2026-07-30 | PR::wait0 | 1025919 | 4 |  | Y |  | 0 | - | null |  | [{"lx":133,"ly":29,"mx":133,"my":28},{"lx":134,"ly":28,"mx":133,"my":29},{"lx":136,"ly":28,"mx":134,"my":28},{"lx":137,"ly":29,"mx":136,"my":28},{"lx":139,"ly":29,"mx":137,"my":29},{"lx":139,"ly":30,"… |   |
| 1011997 | X | PIA | PIA:M01-2607-00007 | 2026-07-30 | PIA::wait | 1025926 | 4 |  | N |  | 0 | - | null |  |  |   |
| 1011998 | X | PR | PR:M02-2607-00002 | 2026-07-30 | PR::new | 1025930 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1011999 | Y | PR | PR:M02-2607-00002 | 2026-07-30 | PR::wait0 | 1025930 | 4 |  | Y |  | 0 | - | null |  | [{"lx":74,"ly":70,"mx":74,"my":69},{"lx":77,"ly":70,"mx":74,"my":70},{"lx":86,"ly":70,"mx":77,"my":70},{"lx":93,"ly":70,"mx":86,"my":70},{"lx":106,"ly":70,"mx":93,"my":70},{"lx":122,"ly":66,"mx":106,"… |   |
| 1012000 | X | CAP | CAP:M01-2607-00003 | 2026-07-30 | CAP::wait | 1025958 | 5 |  | N |  | 0 | - | null |  |  |   |
| 1012001 | X | PR | PR:M01-2608-00001 | 2026-08-13 | PR::new | 1026249 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012002 | X | PR | PR:M02-2608-00001 | 2026-08-13 | PR::new | 1026252 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012003 | X | PR | PR:M01-2608-00002 | 2026-08-18 | PR::new | 1026275 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012004 | Y | SO | SO:M00-2608-00003 | 2026-08-13 | SO::wait | 1026250 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012005 | Y | SO | SO:M00-2608-00002 | 2026-08-13 | SO::wait1 | 1026248 | 5 |  | Y |  | 0 | - | null |  |  |   |
| 1012006 | Y | SO | SO:M01-2608-00001 | 2026-08-19 | SO::wait | 1026283 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012007 | Y | SO | SO:M01-2608-00002 | 2026-08-19 | SO::wait2 | 1026286 | 6 |  | Y |  | 0 | - | null |  |  |   |
| 1012008 | X | PR | PR:M02-2608-00004 | 2026-08-25 | PR::new | 1026412 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012009 | X | PR | PR:M01-2608-00004 | 2026-08-27 | PR::new | 1026513 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012010 | Y | PR | PR:M01-2608-00004 | 2026-08-27 | PR::wait0 | 1026513 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012011 | Y | PIA | PIA:M01-2608-00001 | 2026-08-27 | PIA::wait1 | 1026515 | 5 |  | Y |  | 0 | - | null |  |  |   |
| 1012012 | Y | PIA | PIA:M01-2608-00001 | 2026-08-27 | PIA::wait2 | 1026515 | 7 |  | Y |  | 0 | - | null |  |  |   |
| 1012013 | Y | PO | PO:M01-2608-00001 | 2026-08-27 | PO::wait2 | 1026516 | 6 |  | Y |  | 0 | - | null |  |  |   |
| 1012014 | Y | SO | SO:M01-2608-00004 | 2026-08-27 | SO::wait | 1026548 | 4 |  | Y | zjko8jjt | 0 | - | null |  |  |   |
| 1012015 | X | PR | PR:M01-2608-00005 | 2026-08-28 | PR::new | 1026628 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012016 | Y | PR | PR:M01-2608-00005 | 2026-08-28 | PR::wait0 | 1026628 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012017 | X | PR | PR:M01-2609-00001 | 2026-09-09 | PR::new | 1026857 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012018 | Y | PR | PR:M01-2609-00001 | 2026-09-09 | PR::wait0 | 1026857 | 4 |  | Y |  | 0 | - | null |  | [{"lx":76,"ly":96,"mx":76,"my":95},{"lx":87,"ly":95,"mx":76,"my":96},{"lx":103,"ly":95,"mx":87,"my":95},{"lx":114,"ly":94,"mx":103,"my":95},{"lx":126,"ly":94,"mx":114,"my":94},{"lx":134,"ly":93,"mx":1… |   |
| 1012019 | Y | PIA | PIA:M01-2609-00001 | 2026-09-17 | PIA::wait1 | 1027164 | 5 |  | Y |  | 0 | - | null |  | [{"lx":44,"ly":60,"mx":44,"my":59},{"lx":44,"ly":61,"mx":44,"my":60},{"lx":46,"ly":61,"mx":44,"my":61},{"lx":49,"ly":61,"mx":46,"my":61},{"lx":53,"ly":57,"mx":49,"my":61},{"lx":59,"ly":51,"mx":53,"my"… |   |
| 1012020 | Y | PIA | PIA:M01-2609-00001 | 2026-09-17 | PIA::wait2 | 1027164 | 7 |  | Y |  | 0 | - | null |  | [{"lx":91,"ly":107,"mx":91,"my":106},{"lx":91,"ly":105,"mx":91,"my":107},{"lx":91,"ly":104,"mx":91,"my":105},{"lx":89,"ly":102,"mx":91,"my":104},{"lx":88,"ly":101,"mx":89,"my":102},{"lx":86,"ly":100,"… |   |
| 1012021 | Y | PO | PO:M01-2609-00001 | 2026-09-18 | PO::wait1 | 1027177 | 5 |  | Y |  | 0 | - | null |  |  |   |
| 1012022 | X | PR | PR:M01-2609-00002 | 2026-09-18 | PR::new | 1027184 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012023 | Y | PR | PR:M01-2609-00002 | 2026-09-18 | PR::wait0 | 1027184 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012024 | X | PR | PR:M01-2609-00003 | 2026-09-18 | PR::new | 1027196 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012025 | Y | PR | PR:M01-2609-00003 | 2026-09-18 | PR::wait0 | 1027196 | 4 |  | Y |  | 0 | - | null |  | [{"lx":64,"ly":61,"mx":64,"my":60},{"lx":69,"ly":61,"mx":64,"my":61},{"lx":89,"ly":62,"mx":69,"my":61},{"lx":113,"ly":61,"mx":89,"my":62},{"lx":135,"ly":54,"mx":113,"my":61},{"lx":144,"ly":49,"mx":135… |   |
| 1012026 | X | PR | PR:M01-2609-00004 | 2026-09-21 | PR::new | 1027243 | 3 |  | N | cop | 0 | - | null |  |  |   |
| 1012027 | Y | PR | PR:M01-2609-00004 | 2026-09-21 | PR::wait0 | 1027243 | 4 |  | Y |  | 0 | - | null |  | [{"lx":126,"ly":85,"mx":126,"my":84},{"lx":127,"ly":81,"mx":126,"my":85},{"lx":127,"ly":76,"mx":127,"my":81},{"lx":127,"ly":70,"mx":127,"my":76},{"lx":127,"ly":63,"mx":127,"my":70},{"lx":126,"ly":58,"… |   |
| 1012028 | X | PR | PR:M02-2609-00001 | 2026-09-21 | PR::new | 1027244 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012029 | Y | PR | PR:M02-2609-00001 | 2026-09-21 | PR::wait0 | 1027244 | 4 |  | Y |  | 0 | - | null |  | [{"lx":150,"ly":90,"mx":150,"my":89},{"lx":152,"ly":89,"mx":150,"my":90},{"lx":153,"ly":89,"mx":152,"my":89},{"lx":157,"ly":86,"mx":153,"my":89},{"lx":161,"ly":76,"mx":157,"my":86},{"lx":164,"ly":64,"… |   |
| 1012030 | X | PR | PR:M03-2609-00001 | 2026-09-21 | PR::new | 1027246 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012031 | Y | PR | PR:M03-2609-00001 | 2026-09-21 | PR::wait0 | 1027246 | 4 |  | Y |  | 0 | - | null |  | [{"lx":167,"ly":94,"mx":167,"my":93},{"lx":168,"ly":87,"mx":167,"my":94},{"lx":169,"ly":83,"mx":168,"my":87},{"lx":169,"ly":77,"mx":169,"my":83},{"lx":169,"ly":70,"mx":169,"my":77},{"lx":169,"ly":63,"… |   |
| 1012032 | X | PR | PR:M04-2609-00001 | 2026-09-21 | PR::new | 1027247 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012033 | Y | PR | PR:M04-2609-00001 | 2026-09-21 | PR::wait0 | 1027247 | 4 |  | Y |  | 0 | - | null |  | [{"lx":163,"ly":93,"mx":163,"my":92},{"lx":166,"ly":93,"mx":163,"my":93},{"lx":169,"ly":93,"mx":166,"my":93},{"lx":174,"ly":93,"mx":169,"my":93},{"lx":177,"ly":92,"mx":174,"my":93},{"lx":179,"ly":89,"… |   |
| 1012034 | X | PR | PR:M05-2609-00001 | 2026-09-21 | PR::new | 1027248 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012035 | Y | PR | PR:M05-2609-00001 | 2026-09-21 | PR::wait0 | 1027248 | 4 |  | Y |  | 0 | - | null |  | [{"lx":105,"ly":85,"mx":105,"my":84},{"lx":106,"ly":86,"mx":105,"my":85},{"lx":113,"ly":86,"mx":106,"my":86},{"lx":124,"ly":84,"mx":113,"my":86},{"lx":139,"ly":78,"mx":124,"my":84},{"lx":159,"ly":69,"… |   |
| 1012036 | X | PR | PR:M06-2609-00001 | 2026-09-21 | PR::new | 1027249 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012037 | Y | PR | PR:M06-2609-00001 | 2026-09-21 | PR::wait0 | 1027249 | 4 |  | Y |  | 0 | - | null |  | [{"lx":4,"ly":92,"mx":4,"my":91},{"lx":6,"ly":94,"mx":4,"my":92},{"lx":12,"ly":95,"mx":6,"my":94},{"lx":32,"ly":95,"mx":12,"my":95},{"lx":60,"ly":93,"mx":32,"my":95},{"lx":87,"ly":88,"mx":60,"my":93},… |   |
| 1012038 | Y | PO | PO:M03-2609-00001 | 2026-09-21 | PO::wait | 1027254 | 4 |  | Y |  | 0 | - | null |  | [{"lx":120,"ly":88,"mx":120,"my":87},{"lx":128,"ly":81,"mx":120,"my":88},{"lx":140,"ly":71,"mx":128,"my":81},{"lx":151,"ly":60,"mx":140,"my":71},{"lx":160,"ly":50,"mx":151,"my":60},{"lx":167,"ly":40,"… |   |
| 1012039 | Y | PO | PO:M05-2609-00002 | 2026-09-21 | PO::wait | 1027256 | 4 |  | Y |  | 0 | - | null |  | [{"lx":138,"ly":17,"mx":138,"my":16},{"lx":138,"ly":17,"mx":138,"my":16},{"lx":139,"ly":16,"mx":138,"my":17},{"lx":134,"ly":15,"mx":139,"my":16},{"lx":116,"ly":19,"mx":134,"my":15},{"lx":95,"ly":27,"m… |   |
| 1012040 | Y | SO | SO:M01-2609-00001 | 2026-09-21 | SO::wait | 1027289 | 4 |  | Y |  | 0 | - | null |  | [{"lx":80,"ly":45,"mx":80,"my":44},{"lx":80,"ly":46,"mx":80,"my":45},{"lx":87,"ly":46,"mx":80,"my":46},{"lx":104,"ly":49,"mx":87,"my":46},{"lx":128,"ly":54,"mx":104,"my":49},{"lx":159,"ly":60,"mx":128… |   |
| 1012041 | Y | SO | SO:M02-2609-00001 | 2026-09-21 | SO::wait | 1027293 | 4 |  | Y |  | 0 | - | null |  | [{"lx":68,"ly":53,"mx":68,"my":52},{"lx":69,"ly":53,"mx":68,"my":53},{"lx":77,"ly":49,"mx":69,"my":53},{"lx":85,"ly":45,"mx":77,"my":49},{"lx":98,"ly":38,"mx":85,"my":45},{"lx":110,"ly":31,"mx":98,"my… |   |
| 1012042 | Y | SO | SO:M03-2609-00001 | 2026-09-21 | SO::wait | 1027297 | 4 |  | Y |  | 0 | - | null |  | [{"lx":114,"ly":14,"mx":114,"my":13},{"lx":116,"ly":13,"mx":114,"my":14},{"lx":120,"ly":14,"mx":116,"my":13},{"lx":121,"ly":14,"mx":120,"my":14},{"lx":122,"ly":14,"mx":121,"my":14},{"lx":121,"ly":16,"… |   |
| 1012043 | Y | SO | SO:M05-2609-00001 | 2026-09-21 | SO::wait | 1027299 | 4 |  | Y |  | 0 | - | null |  | [{"lx":75,"ly":73,"mx":75,"my":72},{"lx":74,"ly":72,"mx":75,"my":73},{"lx":75,"ly":72,"mx":74,"my":72},{"lx":86,"ly":66,"mx":75,"my":72},{"lx":105,"ly":55,"mx":86,"my":66},{"lx":134,"ly":39,"mx":105,"… |   |
| 1012044 | Y | SO | SO:M06-2609-00001 | 2026-09-21 | SO::wait | 1027300 | 4 |  | Y |  | 0 | - | null |  | [{"lx":55,"ly":114,"mx":55,"my":113},{"lx":61,"ly":113,"mx":55,"my":114},{"lx":87,"ly":112,"mx":61,"my":113},{"lx":115,"ly":106,"mx":87,"my":112},{"lx":145,"ly":94,"mx":115,"my":106},{"lx":173,"ly":83… |   |
| 1012045 | Y | SO | SO:M07-2609-00001 | 2026-09-21 | SO::wait | 1027301 | 4 |  | Y |  | 0 | - | null |  | [{"lx":56,"ly":79,"mx":56,"my":78},{"lx":50,"ly":82,"mx":56,"my":79},{"lx":41,"ly":89,"mx":50,"my":82},{"lx":36,"ly":94,"mx":41,"my":89},{"lx":34,"ly":96,"mx":36,"my":94},{"lx":33,"ly":98,"mx":34,"my"… |   |
| 1012046 | Y | SO | SO:M08-2609-00001 | 2026-09-21 | SO::wait | 1027302 | 4 |  | Y |  | 0 | - | null |  | [{"lx":29,"ly":69,"mx":29,"my":68},{"lx":29,"ly":72,"mx":29,"my":69},{"lx":34,"ly":80,"mx":29,"my":72},{"lx":45,"ly":88,"mx":34,"my":80},{"lx":64,"ly":95,"mx":45,"my":88},{"lx":89,"ly":98,"mx":64,"my"… |   |
| 1012047 | Y | SO | SO:M09-2609-00001 | 2026-09-21 | SO::wait | 1027303 | 4 |  | Y |  | 0 | - | null |  | [{"lx":78,"ly":70,"mx":78,"my":69},{"lx":79,"ly":69,"mx":78,"my":70},{"lx":82,"ly":71,"mx":79,"my":69},{"lx":86,"ly":77,"mx":82,"my":71},{"lx":92,"ly":84,"mx":86,"my":77},{"lx":102,"ly":91,"mx":92,"my… |   |
| 1012048 | Y | SO | SO:M10-2609-00001 | 2026-09-21 | SO::wait | 1027304 | 4 |  | Y |  | 0 | - | null |  | [{"lx":61,"ly":112,"mx":61,"my":111},{"lx":64,"ly":111,"mx":61,"my":112},{"lx":79,"ly":111,"mx":64,"my":111},{"lx":97,"ly":110,"mx":79,"my":111},{"lx":130,"ly":102,"mx":97,"my":110},{"lx":150,"ly":94,… |   |
| 1012049 | Y | SO | SO:M11-2609-00001 | 2026-09-21 | SO::wait | 1027305 | 4 |  | Y |  | 0 | - | null |  | [{"lx":77,"ly":57,"mx":77,"my":56},{"lx":85,"ly":52,"mx":77,"my":57},{"lx":110,"ly":35,"mx":85,"my":52},{"lx":124,"ly":21,"mx":110,"my":35},{"lx":134,"ly":7,"mx":124,"my":21},{"lx":85,"ly":21,"mx":134… |   |
| 1012050 | Y | SO | SO:M12-2609-00001 | 2026-09-21 | SO::wait | 1027306 | 4 |  | Y |  | 0 | - | null |  | [{"lx":54,"ly":89,"mx":54,"my":88},{"lx":58,"ly":86,"mx":54,"my":89},{"lx":76,"ly":80,"mx":58,"my":86},{"lx":100,"ly":76,"mx":76,"my":80},{"lx":124,"ly":72,"mx":100,"my":76},{"lx":154,"ly":70,"mx":124… |   |
| 1012051 | X | PR | PR:M01-2609-00005 | 2026-09-30 | PR::new | 1027673 | 3 |  | N |  | 0 | - | null |  |  |   |
| 1012052 | Y | SO | SO:M01-2610-00001 | 2026-10-05 | SO::wait | 1027709 | 4 |  | Y |  | 0 | - | null |  |  |   |
| 1012053 | Y | PO | PO:M01-2610-00001 | 2026-10-06 | PO::wait1 | 1027712 | 5 |  | Y |  | 0 | - | null |  |  |   |
| 1012054 | Y | PV | PV:M02-2610-00001 | 2026-10-09 | PV::wait1 | 1027747 | 7 |  | Y |  | 0 | - | null |  |  |   |

(98 แถว)

## `approveroledetail`

| approveid | detailorderno | rolename | remark | MODIFIEDTIMESTAMP
 |
|---|---|---|---|---|
| 1011957 | 100 | staff5 |  | 2026-07-13 11:15:27  |
| 1011957 | 200 | staff6 |  | 2026-07-13 11:15:27  |
| 1011958 | 100 | staff5 |  | 2026-07-13 11:16:07  |
| 1011958 | 200 | staff6 |  | 2026-07-13 11:16:07  |
| 1011959 | 100 | staff5 |  | 2026-07-13 11:16:47  |
| 1011959 | 200 | staff6 |  | 2026-07-13 11:16:47  |
| 1011960 | 100 | staff5 |  | 2026-07-13 11:18:00  |
| 1011960 | 200 | staff6 |  | 2026-07-13 11:18:00  |
| 1011961 | 100 | staff5 |  | 2026-07-13 11:50:17  |
| 1011961 | 200 | staff6 |  | 2026-07-13 11:50:17  |
| 1011962 | 100 | staff5 |  | 2026-07-13 11:50:10  |
| 1011962 | 200 | staff6 |  | 2026-07-13 11:50:10  |
| 1011963 | 100 | staff5 |  | 2026-07-13 14:29:06  |
| 1011963 | 200 | staff6 |  | 2026-07-13 14:29:06  |
| 1011964 | 100 | staff5 |  | 2026-07-13 14:29:45  |
| 1011964 | 200 | staff6 |  | 2026-07-13 14:29:45  |
| 1011965 | 100 | staff5 |  | 2026-07-13 14:30:23  |
| 1011965 | 200 | staff6 |  | 2026-07-13 14:30:23  |
| 1011966 | 100 | staff5 |  | 2026-07-13 14:32:40  |
| 1011966 | 200 | staff6 |  | 2026-07-13 14:32:40  |
| 1011967 | 100 | staff5 |  | 2026-07-13 14:32:26  |
| 1011967 | 200 | staff6 |  | 2026-07-13 14:32:26  |
| 1011968 | 100 | staff5 |  | 2026-07-13 14:32:44  |
| 1011968 | 200 | staff6 |  | 2026-07-13 14:32:44  |
| 1011969 | 100 | staff5 |  | 2026-07-13 14:33:01  |
| 1011969 | 200 | staff6 |  | 2026-07-13 14:33:01  |
| 1011970 | 100 | staff5 |  | 2026-07-13 14:34:31  |
| 1011970 | 200 | staff6 |  | 2026-07-13 14:34:31  |
| 1011971 | 100 | staff5 |  | 2026-07-13 14:34:49  |
| 1011971 | 200 | staff6 |  | 2026-07-13 14:34:49  |
| 1011972 | 100 | staff5 |  | 2026-07-13 14:35:08  |
| 1011972 | 200 | staff6 |  | 2026-07-13 14:35:08  |
| 1011973 | 100 | staff5 |  | 2026-07-13 14:38:43  |
| 1011973 | 200 | staff6 |  | 2026-07-13 14:38:43  |
| 1011974 | 100 | staff5 |  | 2026-07-13 14:51:06  |
| 1011974 | 200 | staff6 |  | 2026-07-13 14:51:06  |
| 1011975 | 100 | staff5 |  | 2026-07-13 15:00:13  |
| 1011975 | 200 | staff6 |  | 2026-07-13 15:00:13  |
| 1011976 | 100 | staff5 |  | 2026-07-13 15:05:19  |
| 1011976 | 200 | staff6 |  | 2026-07-13 15:05:19  |
| 1011977 | 100 | staff5 |  | 2026-07-14 13:25:12  |
| 1011977 | 200 | staff6 |  | 2026-07-14 13:25:12  |
| 1011978 | 100 | staff5 |  | 2026-07-14 13:35:33  |
| 1011978 | 200 | staff6 |  | 2026-07-14 13:35:33  |
| 1011979 | 100 | staff5 |  | 2026-07-14 13:36:17  |
| 1011979 | 200 | staff6 |  | 2026-07-14 13:36:17  |
| 1011980 | 100 | staff5 |  | 2026-07-14 13:54:37  |
| 1011980 | 200 | staff6 |  | 2026-07-14 13:54:37  |
| 1011981 | 100 | staff5 |  | 2026-07-15 09:23:41  |
| 1011981 | 200 | staff6 |  | 2026-07-15 09:23:41  |
| 1011982 | 100 | staff5 |  | 2026-07-15 09:24:30  |
| 1011982 | 200 | staff6 |  | 2026-07-15 09:24:30  |
| 1011983 | 100 | staff5 |  | 2026-07-15 09:25:17  |
| 1011983 | 200 | staff6 |  | 2026-07-15 09:25:17  |
| 1011984 | 100 | staff5 |  | 2026-07-15 09:27:15  |
| 1011984 | 200 | staff6 |  | 2026-07-15 09:27:15  |
| 1011985 | 100 | staff5 |  | 2026-07-15 09:31:25  |
| 1011985 | 200 | staff6 |  | 2026-07-15 09:31:25  |
| 1011986 | 100 | staff5 |  | 2026-07-15 10:12:46  |
| 1011986 | 200 | staff6 |  | 2026-07-15 10:12:46  |
| 1011987 | 100 | staff5 |  | 2026-07-21 15:25:32  |
| 1011987 | 200 | staff6 |  | 2026-07-21 15:25:32  |
| 1011988 | 100 | staff5 |  | 2026-07-23 09:49:18  |
| 1011988 | 200 | staff6 |  | 2026-07-23 09:49:18  |
| 1011989 | 100 | staff5 |  | 2026-07-23 10:56:13  |
| 1011989 | 200 | staff6 |  | 2026-07-23 10:56:13  |
| 1011990 | 100 | staff5 |  | 2026-07-23 10:56:40  |
| 1011990 | 200 | staff6 |  | 2026-07-23 10:56:40  |
| 1011991 | 100 | staff5 |  | 2026-07-23 14:02:15  |
| 1011991 | 200 | staff6 |  | 2026-07-23 14:02:15  |
| 1011992 | 100 | staff5 |  | 2026-07-24 11:36:39  |
| 1011992 | 200 | staff6 |  | 2026-07-24 11:36:39  |
| 1011993 | 100 | staff5 |  | 2026-07-30 15:01:39  |
| 1011993 | 200 | staff6 |  | 2026-07-30 15:01:39  |
| 1011994 | 100 | staff5 |  | 2026-07-30 15:03:38  |
| 1011994 | 200 | staff6 |  | 2026-07-30 15:03:38  |
| 1011995 | 100 | staff5 |  | 2026-07-30 16:02:00  |
| 1011995 | 200 | staff6 |  | 2026-07-30 16:02:00  |
| 1011996 | 100 | staff5 |  | 2026-07-30 16:04:13  |
| 1011996 | 200 | staff6 |  | 2026-07-30 16:04:13  |
| 1011997 | 100 | staff5 |  | 2026-07-30 16:05:47  |
| 1011997 | 200 | staff6 |  | 2026-07-30 16:05:47  |
| 1011998 | 100 | staff5 |  | 2026-07-30 16:09:09  |
| 1011998 | 200 | staff6 |  | 2026-07-30 16:09:09  |
| 1011999 | 100 | staff5 |  | 2026-07-30 16:09:50  |
| 1011999 | 200 | staff6 |  | 2026-07-30 16:09:50  |
| 1012000 | 100 | staff5 |  | 2026-07-30 16:41:00  |
| 1012000 | 200 | staff6 |  | 2026-07-30 16:41:00  |
| 1012001 | 100 | staff5 |  | 2026-08-13 11:54:43  |
| 1012001 | 200 | staff6 |  | 2026-08-13 11:54:43  |
| 1012002 | 100 | staff5 |  | 2026-08-13 15:10:33  |
| 1012002 | 200 | staff6 |  | 2026-08-13 15:10:33  |
| 1012003 | 100 | staff5 |  | 2026-08-18 16:34:14  |
| 1012003 | 200 | staff6 |  | 2026-08-18 16:34:14  |
| 1012004 | 100 | staff5 |  | 2026-08-19 13:51:04  |
| 1012004 | 200 | staff6 |  | 2026-08-19 13:51:04  |
| 1012005 | 100 | staff5 |  | 2026-08-19 13:51:57  |
| 1012005 | 200 | staff6 |  | 2026-08-19 13:51:57  |
| 1012006 | 100 | staff5 |  | 2026-08-19 13:53:48  |
| 1012006 | 200 | staff6 |  | 2026-08-19 13:53:48  |
| 1012007 | 100 | staff5 |  | 2026-08-19 14:03:55  |
| 1012007 | 200 | staff6 |  | 2026-08-19 14:03:55  |
| 1012008 | 100 | staff5 |  | 2026-08-25 13:20:44  |
| 1012008 | 200 | staff6 |  | 2026-08-25 13:20:44  |
| 1012009 | 100 | staff5 |  | 2026-08-27 13:41:58  |
| 1012009 | 200 | staff6 |  | 2026-08-27 13:41:58  |
| 1012010 | 100 | staff5 |  | 2026-08-27 13:45:03  |
| 1012010 | 200 | staff6 |  | 2026-08-27 13:45:03  |
| 1012011 | 100 | staff5 |  | 2026-08-27 13:50:30  |
| 1012011 | 200 | staff6 |  | 2026-08-27 13:50:30  |
| 1012012 | 100 | staff5 |  | 2026-08-27 13:50:38  |
| 1012012 | 200 | staff6 |  | 2026-08-27 13:50:38  |
| 1012013 | 100 | staff5 |  | 2026-08-27 13:57:15  |
| 1012013 | 200 | staff6 |  | 2026-08-27 13:57:15  |
| 1012014 | 100 | staff5 |  | 2026-08-27 15:28:11  |
| 1012014 | 200 | staff6 |  | 2026-08-27 15:28:11  |
| 1012015 | 100 | staff5 |  | 2026-08-28 16:07:13  |
| 1012015 | 200 | staff6 |  | 2026-08-28 16:07:13  |
| 1012016 | 100 | staff5 |  | 2026-09-09 14:33:27  |
| 1012016 | 200 | staff6 |  | 2026-09-09 14:33:27  |
| 1012017 | 100 | staff5 |  | 2026-09-09 16:34:37  |
| 1012017 | 200 | staff6 |  | 2026-09-09 16:34:37  |
| 1012018 | 100 | staff5 |  | 2026-09-17 17:11:09  |
| 1012018 | 200 | staff6 |  | 2026-09-17 17:11:09  |
| 1012019 | 100 | staff5 |  | 2026-09-17 17:20:39  |
| 1012019 | 200 | staff6 |  | 2026-09-17 17:20:39  |
| 1012020 | 100 | staff5 |  | 2026-09-17 17:21:05  |
| 1012020 | 200 | staff6 |  | 2026-09-17 17:21:05  |
| 1012021 | 100 | staff5 |  | 2026-09-18 11:16:46  |
| 1012021 | 200 | staff6 |  | 2026-09-18 11:16:46  |
| 1012022 | 100 | staff5 |  | 2026-09-18 13:50:35  |
| 1012022 | 200 | staff6 |  | 2026-09-18 13:50:35  |
| 1012023 | 100 | staff5 |  | 2026-09-18 13:51:03  |
| 1012023 | 200 | staff6 |  | 2026-09-18 13:51:03  |
| 1012024 | 100 | staff5 |  | 2026-09-18 14:33:54  |
| 1012024 | 200 | staff6 |  | 2026-09-18 14:33:54  |
| 1012025 | 100 | staff5 |  | 2026-09-18 14:34:37  |
| 1012025 | 200 | staff6 |  | 2026-09-18 14:34:37  |
| 1012026 | 100 | staff5 |  | 2026-09-21 09:58:24  |
| 1012026 | 200 | staff6 |  | 2026-09-21 09:58:24  |
| 1012027 | 100 | staff5 |  | 2026-09-21 09:59:05  |
| 1012027 | 200 | staff6 |  | 2026-09-21 09:59:05  |
| 1012028 | 100 | staff5 |  | 2026-09-21 10:00:02  |
| 1012028 | 200 | staff6 |  | 2026-09-21 10:00:02  |
| 1012029 | 100 | staff5 |  | 2026-09-21 10:00:45  |
| 1012029 | 200 | staff6 |  | 2026-09-21 10:00:45  |
| 1012030 | 100 | staff5 |  | 2026-09-21 10:01:47  |
| 1012030 | 200 | staff6 |  | 2026-09-21 10:01:47  |
| 1012031 | 100 | staff5 |  | 2026-09-21 10:02:09  |
| 1012031 | 200 | staff6 |  | 2026-09-21 10:02:09  |
| 1012032 | 100 | staff5 |  | 2026-09-21 10:03:00  |
| 1012032 | 200 | staff6 |  | 2026-09-21 10:03:00  |
| 1012033 | 100 | staff5 |  | 2026-09-21 10:03:18  |
| 1012033 | 200 | staff6 |  | 2026-09-21 10:03:18  |
| 1012034 | 100 | staff5 |  | 2026-09-21 10:04:28  |
| 1012034 | 200 | staff6 |  | 2026-09-21 10:04:28  |
| 1012035 | 100 | staff5 |  | 2026-09-21 10:04:51  |
| 1012035 | 200 | staff6 |  | 2026-09-21 10:04:51  |
| 1012036 | 100 | staff5 |  | 2026-09-21 10:06:29  |
| 1012036 | 200 | staff6 |  | 2026-09-21 10:06:29  |
| 1012037 | 100 | staff5 |  | 2026-09-21 10:06:49  |
| 1012037 | 200 | staff6 |  | 2026-09-21 10:06:49  |
| 1012038 | 100 | staff5 |  | 2026-09-21 10:29:00  |
| 1012038 | 200 | staff6 |  | 2026-09-21 10:29:00  |
| 1012039 | 100 | staff5 |  | 2026-09-21 10:34:32  |
| 1012039 | 200 | staff6 |  | 2026-09-21 10:34:32  |
| 1012040 | 100 | staff5 |  | 2026-09-21 14:14:17  |
| 1012040 | 200 | staff6 |  | 2026-09-21 14:14:17  |
| 1012041 | 100 | staff5 |  | 2026-09-21 14:14:51  |
| 1012041 | 200 | staff6 |  | 2026-09-21 14:14:51  |
| 1012042 | 100 | staff5 |  | 2026-09-21 14:15:10  |
| 1012042 | 200 | staff6 |  | 2026-09-21 14:15:10  |
| 1012043 | 100 | staff5 |  | 2026-09-21 14:15:34  |
| 1012043 | 200 | staff6 |  | 2026-09-21 14:15:34  |
| 1012044 | 100 | staff5 |  | 2026-09-21 14:15:57  |
| 1012044 | 200 | staff6 |  | 2026-09-21 14:15:57  |
| 1012045 | 100 | staff5 |  | 2026-09-21 14:16:25  |
| 1012045 | 200 | staff6 |  | 2026-09-21 14:16:25  |
| 1012046 | 100 | staff5 |  | 2026-09-21 14:16:44  |
| 1012046 | 200 | staff6 |  | 2026-09-21 14:16:44  |
| 1012047 | 100 | staff5 |  | 2026-09-21 14:17:23  |
| 1012047 | 200 | staff6 |  | 2026-09-21 14:17:23  |
| 1012048 | 100 | staff5 |  | 2026-09-21 14:17:49  |
| 1012048 | 200 | staff6 |  | 2026-09-21 14:17:49  |
| 1012049 | 100 | staff5 |  | 2026-09-21 14:18:28  |
| 1012049 | 200 | staff6 |  | 2026-09-21 14:18:28  |
| 1012050 | 100 | staff5 |  | 2026-09-21 14:19:08  |
| 1012050 | 200 | staff6 |  | 2026-09-21 14:19:08  |
| 1012051 | 100 | staff5 |  | 2026-09-30 13:28:17  |
| 1012051 | 200 | staff6 |  | 2026-09-30 13:28:17  |
| 1012052 | 100 | staff5 |  | 2026-10-05 15:28:40  |
| 1012052 | 200 | staff6 |  | 2026-10-05 15:28:40  |
| 1012053 | 100 | staff5 |  | 2026-10-06 11:05:42  |
| 1012053 | 200 | staff6 |  | 2026-10-06 11:05:42  |
| 1012054 | 100 | staff5 |  | 2026-10-09 09:51:45  |
| 1012054 | 200 | staff6 |  | 2026-10-09 09:51:45  |

(196 แถว)

## `outstandingconfig`

| DOCTYPE | MOVEMENTTYPECODE | STATUS | DO_OUTSTANDING | SIDE
 |
|---|---|---|---|---|
| Saleorder | 'SO-01' | 'active','active1','active1P','active2','active2P','active3','ac | Y | 1  |
| Po_notuse | 'PO-01' | 'active','active1','active1P','active2','active2P','active3','ac | Y | -1  |
| Transferstock | 'TSO-02','TSO-04','TSO-05' | 'wait','wait1','wait2','wait3' | Y | 1  |
| Transferstock | 'TSO-02','TSO-04','TSO-05' | 'wait','wait1','wait2','wait3' | Y | -1  |
| Transferstock_notuse | 'TSO-04' | 'wait','wait1','wait2','wait3' | Y | 1  |
| Transferstock_notuse | 'TSO-05' | 'wait','wait1','wait2','wait3' | Y | -1  |

(6 แถว)

## `redconfigautorunmastercode`

| MASTERNAME | FORMAT | KEYGEN_FIELD | MODIFIEDTIMESTAMP
 |
|---|---|---|---|
| material | $Str($materialgroupCode)$Str(-)$AUTOCOUNT($materialgroupCode,3) | materialgroupCode | 0000-00-00 00:00:00  |
| maincustomerkey | $Str($gencode)$Str(-)$AUTOCOUNT($gencode,5) | gencode | 2023-10-30 21:52:34  |

(2 แถว)

