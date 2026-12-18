# FI — การเงิน: เจ้าหนี้ ลูกหนี้ การจ่าย การรับ ภาษีซื้อ/ขาย หัก ณ ที่จ่าย เช็ค

โมดูล FI ทำงานต่อจากจัดซื้อและขาย มีสองฝั่ง
- **ฝั่งจ่าย:** `AP` ใบตั้งเจ้าหนี้ (AP1–AP7) → `PV` ใบสำคัญจ่าย → `APM` เช็คจ่าย/รายการจ่าย → `QP` รายการถอน (โมดูล CO) และมี `PTX` ใบกำกับภาษีซื้อ / `PMR` ใบรับวางบิล
- **ฝั่งรับ:** `AR` ใบตั้งลูกหนี้ (AR1–AR7) → `STX` ใบกำกับภาษีขาย → `CLR` ใบวางบิล → `RV` ใบเสร็จรับเงิน → `ARM` รายการรับเงิน/เช็ครับ → `QR` รายการนำฝาก (โมดูล CO)

เอกสารเสริม: ใบปรับปรุงหนี้ (CE/CAP/CAR), ใบปิดรายการหนี้ (STM), ใบบันทึกลูกหนี้/เจ้าหนี้รายตัว (ARU/APU/ARSU/APSU), หนังสือรับรองหัก ณ ที่จ่าย (WHT), ใบโอนเงินระหว่างธนาคาร (MTR)

เอกสารหลักทุกตัวสร้างใบบันทึกบัญชี `Gltx` อัตโนมัติ ส่วนการลงบัญชีอธิบายใน `modules/AC-gl-tax-closing.md`

ที่มาของข้อมูล:
- workflow XML บน UAT 233 (snapshot 2026-12-18): `businessprocess`, `predefineaction`, `predefinemapping`, `documentmapping`
- ไฟล์ใน `references/data/`
- จำนวนแถวเป็นของ **UAT DB red2** ไม่ใช่ production

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Bank | ธนาคาร (FI-Bank) | `bankbank` | 18 | รายชื่อธนาคาร |
| Bankbook | บัญชีเงินฝากธนาคาร (FI-Bankbook) | `bankbookbankbook` | 9 | บัญชีเงินฝากของบริษัท ใช้ใน PV/RV/QP/QR/BST |
| Chequebook | สมุดเช็ค (FI-Chequebook) | `chequebookchequebook` | 3 | เล่มเช็คจ่าย (ใช้กับ APM) |
| Paymentmethod | วิธีการจ่ายเงิน (FI-Paymentmethod) | `paymentmethodpaymentmethod` | 27 | วิธีจ่ายใน PaymentItem ของ PV/MTR |
| Receivemethod | วิธีรับเงิน (FI-Receivemethod) | `receivemethodreceivemethod` | 34 | วิธีรับใน PaymentItem ของ RV |
| Creditcard / Creditcardtype | บัตรเครดิต / ประเภทบัตรเครดิต | `creditcardcreditcard` / `creditcardtypecreditcardtype` | 4 / 34 | รับชำระด้วยบัตร |
| Taxtype | ประเภทภาษีหัก ณ ที่จ่าย (FI-Taxtype) | `taxtypetaxtype` | 21 | ประเภท ภงด. (อนุมาน: 3/53) |
| Witholdingtax | รายการเงินได้ที่ถูกหัก ณ ที่จ่าย (FI-Witholdingtax) | `witholdingtaxwitholdingtax` | 32 | ประเภทเงินได้ |
| Witholdingtaxformat | อัตราภาษีหัก ณ ที่จ่าย (FI-Witholdingtaxformat) | `witholdingtaxformatwitholdingtaxformat` | 33 | อัตรา WHT |
| Taxform | ประเภทหนังสือหัก ณ ที่จ่าย | `taxformtaxform` | 6 | แบบฟอร์ม WHT (WHT03/WHT53) |
| Apsubledger | บัญชีคุมเจ้าหนี้รายตัว | `apsubledgerapsubledger` | 28 | จับคู่ movementtype + document_type + ปีบัญชี กับบัญชีคุมเจ้าหนี้ (ใช้สร้าง APU/APSU อัตโนมัติ) |
| Arsubledger | กำหนดบัญชีที่คุมลูกหนี้รายตัว | `arsubledgerarsubledger` | 16 | แบบเดียวกันฝั่งลูกหนี้ (ARU/ARSU) |
| Masterconfiglimitadjust | ตั้งค่ายอดเงินปรับปรุง | `masterconfiglimitadjustmasterconfiglimitadjust` | 5 | วงเงินที่ยอมให้ปรับปรุงเศษ (อนุมานจากชื่อ — ไม่พบจุดใช้งานใน BP) |
| Currency / Exchangerate | สกุลเงิน / อัตราแลกเปลี่ยน | `currencycurrency` / `exchangerateexchangerate` | 5 / 7 | หลายสกุลเงิน |
| Businesspartner | ลูกค้า/ผู้ขาย | `businesspartnerbusinesspartner` | 30 | คู่ค้าของ AP/AR/PV/RV (master กลาง) |

เมนูที่ไม่มี documenttype ของตัวเอง:
- `apupdate`, `arupdate`, `openitem`, `subledger`, `specialsubledger`, `financecharge`, `paymetmethod` (สะกดผิดใน usermenu)
- ไม่พบ documenttype/BP ที่ผูกกับเมนูเหล่านี้

Master ของ Dunning มีเอกสาร แต่ **ไม่พบ BP** และไม่มีตาราง:
- Dunningconfig, Dunningprofile, Dunningrun, Dunningtransaction (DNIV/DNSV)

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Ap | AP1–AP7, AP7_DRAFT, APD, APS, QAP | ใบตั้งเจ้าหนี้ (ดูตาราง AP1–AP7 ด้านล่าง) | `apap` (+materialitem, glaccountitem, subledgeritem, specialledgeritem, costcenterglitem, profitcenterglitem, paymentitem, witholdingtaxitem, prepaiditem, deposititem, creditnoteitem, referenceitem ฯลฯ) | 41 | ตั้งหนี้ผู้ขาย สร้าง GL + กันงบ |
| Ar | AR1–AR7, AR7_DRAFT, ARC, ARD, ARS, QAR | ใบตั้งลูกหนี้ | `arar` (+materialitem, billingitem, returnpaymentitem, distributeprofitcenteritem ฯลฯ) | 57 | ตั้งหนี้ลูกค้า สร้าง GL |
| Pv | PVA, PVC, PVD, PVG, PVO, PVS, Pv501, Pv502, QPV | ใบสำคัญจ่าย / ใบสั่งจ่าย (PV) | `pvpv` (+paymentitem, invoiceitem, arapnettingitem, clearingitem, witholdingtaxitem ฯลฯ) | 17 | จ่ายชำระ AP (และคืนเงิน AR1/AR5) |
| Rv | QRV, RVC, RVD, RVG, RVO, RVS, RVT, Rv406/406N, Rv407/407N, Rv408/408N | ใบเสร็จรับเงิน / รายการรับเงิน (RV) | `rvrv` (+paymentitem, clritem, billingitem, arapnettingitem ฯลฯ) | 26 | รับชำระ AR/CLR (และรับคืน AP1/AP5) |
| Purchasetaxinvoice | PTX, PX, QPTX | ใบกำกับภาษีซื้อ (PTX) | `purchasetaxinvoicepurchasetaxinvoice` | 9 | บันทึกใบกำกับภาษีซื้อ แล้วส่งต่อไปแบบภาษีซื้อ ITX |
| Pmr | BL | ใบรับวางบิล (PMR) | `pmrpmr` | 0 | รับวางบิลจากผู้ขาย (สร้างจาก PTX) |
| Salestaxinvoice | STX, QSTX | ใบกำกับภาษีขาย (STX) | `salestaxinvoicesalestaxinvoice` | 18 | ออกใบกำกับภาษีขาย แล้วส่งต่อไปแบบภาษีขาย OTX |
| Changesalestaxinvoice | CSTX | แก้ไขข้อมูลลูกค้าใบกำกับภาษีขาย | `changesalestaxinvoicechangesalestaxinvoice` | 3 | แก้ข้อมูลลูกค้าบน STX ที่ออกแล้ว |
| Clr | (ไม่มี variant) | ใบวางบิล (CLR) / ใบเคลียร์เงินทดรอง | `clrclr` | 0 | วางบิลลูกค้าจาก STX → สร้าง RV |
| Clearing | CE, CAP, CAR | ใบปรับปรุงหนี้ / ใบปรับปรุงเจ้าหนี้ (CAP) / ลูกหนี้ (CAR) | `clearingclearing` (+apitem, aritem, purchasetaxinvoiceitem, salestaxinvoiceitem) | 2 | ปรับปรุงยอดหนี้คงค้าง |
| Settlement | STM | ใบปรับปรุงหนี้ / ใบปิดรายการหนี้ (STM) | `settlementsettlement` (+21 item tables) | 1 | หักกลบ/ปิดหนี้หลายฝั่ง → สร้าง PV/RV/CAP/CAR/AR4 อัตโนมัติ |
| Arsubledgerupdate | ARU | ใบบันทึกลูกหนี้รายตัว | `arsubledgerupdatearsubledgerupdate` | 8 | ลง subledger ลูกหนี้ |
| Apsubledgerupdate | APU | ใบบันทึกเจ้าหนี้รายตัว | `apsubledgerupdateapsubledgerupdate` | 18 | ลง subledger เจ้าหนี้ |
| Arspecialsubledgerupdate | ARSU | ใบบันทึกลูกหนี้รายตัวพิเศษ | `arspecialsubledgerupdatearspecialsubledgerupdate` | 4 | special subledger ลูกหนี้ |
| Apspecialsubledgerupdate | APSU | ใบบันทึกเจ้าหนี้รายตัวพิเศษ | `apspecialsubledgerupdateapspecialsubledgerupdate` | 0 | special subledger เจ้าหนี้ |
| Apmedium | APM | เช็คจ่าย / รายการจ่ายเงิน | `apmediumapmedium` | 6 | สื่อการจ่าย (เช็ค/โอน) ของ PV รอ reconcile |
| Armedium | ARM, Armedium_2, Armedium_3 | รายการรับเงิน (ARM) / เช็ครับ | `armediumarmedium` | 5 | สื่อการรับของ RV รอ reconcile |
| Taxtx | WHT, WHT03, WHT53, QWHT | หนังสือรับรองหัก ณ ที่จ่าย (WHT) | `taxtxtaxtx` (+witholdingtaxitem) | 2 | ออกหนังสือรับรอง → ส่งต่อใบนำส่ง WF (โมดูล AC) |
| Transferpayment | MTR | รายการโอนเงินระหว่างธนาคาร | `transferpaymenttransferpayment` | 8 | โอนเงินระหว่างบัญชี มีอนุมัติตามวงเงิน |
| Chequemanagement | CQM | การจัดการเช็ค | `chequemanagementchequemanagement` (+apmitem, armitem) | 0 | จัดการสถานะเช็ค APM/ARM + สร้าง GL (ดู AC) |
| Changemedium | CM | เปลี่ยนเช็คจ่าย | `changemediumchangemedium` | 0 | **ไม่พบ BP** |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | `doccontroldoccontrol` | 5 | เอกสารคุมสำหรับ CLT_* / API_* (สร้าง/ยืนยัน/พิมพ์อัตโนมัติ) |
| อื่นๆ ไม่พบ BP | Adv, Apopenitem (APO), Aropenitem (ARO), Billing (BL), Invoice (IV…), Sinv (SVD/SVG/SVS/Sinv501/502), Taxinvoice, Changepurchasetaxinvoice (CPTX), Changetaxtx (CWHT), Dpo, Wdo, Od, Subledgerupdate | — | ส่วนใหญ่ 0 แถว | 0 | เอกสารรุ่นเก่า/ยังไม่ใช้ — Apopenitem/Aropenitem/Invoice มี documentmapping ไป `Arapsummary` |

### ความหมายของ AP1–AP7

ชื่อมาจากรายงาน `AP-A0x-0` / เมนู "รายงานการเงินจ่าย" ส่วนแหล่งที่มามาจาก sources ของ flow [1] ใน BP

| รหัส | ชื่อ (รายงาน/เมนู) | BP | สร้างจาก (source) | สถานะหลัง confirm → ปิด | ไปต่อ |
|---|---|---|---|---|---|
| AP1 | ตั้งหนี้จ่ายล่วงหน้า | GEN_FI_001_AP1 | PO(active1/active1P/active3/active3P) โดยเงื่อนไข `flow_refdoctype=PO` | active1 → success3 | PV (active1, active1P, active1_sellstock), RV (success1 — รับเงินคืน อนุมาน), CLT_019/028 |
| AP2 | ตั้งหนี้จ่ายเงินงวด | GEN_FI_001_AP2 | PO(active2/active5/successIB + P) | active → success3 | PV |
| AP3 | ตั้งเจ้าหนี้การค้า | GEN_FI_001_AP3 | IB(active1/active1P/active3) | active → success3 / success3T | PV (active, activeP, activeT), CLT_021/030 |
| AP4 | ใบตั้งเจ้าหนี้สินค้าฝาก (เมนู: ใบตั้งเจ้าหนี้สินค้า) | GEN_FI_001_AP4 | IB(active1/active1P) | active1 → success2 | PV |
| AP5 | ลดหนี้จากการซื้อ | GEN_FI_001_AP5 | IB5(active2/active2P) เงื่อนไข `flow_refdoctype=IB5` (IB5 = ใบส่งคืนสินค้า) | active1 → success3 | RV (รับเงินคืนจากผู้ขาย), PV? (ไม่พบ AP5 ใน source ของ PV — PV เรียก `F_31_01_02_Update_AP5_from_PV`) |
| AP6 | เพิ่มหนี้จากการซื้อ | GEN_FI_001_AP6 | สร้างเอง (ไม่มี source) | active → success3 | PV |
| AP7 | ตั้งเจ้าหนี้ทั่วไป | GEN_FI_001_AP7 | PO(active3/active3P/successAP1/successAP1P), VOR1(active)@GEN_GGW_OverdueOrder_AP7 | active หรือ success → success3 | PV |
| AP (generic) | ใบตั้งเจ้าหนี้ (รุ่นเดิม) | GEN_FI_001_AP | PO(active1/2/3 + AR/ARC/AP), IB(active1/1AP/1AP_R/1AP_RC) | wait → active1 | CE (GEN_FI_009), STM (GEN_FI_010) |
| AP7_DRAFT | ร่าง AP7 | AP7_DRAFT | สร้างเอง | new + waitstate | ไม่พบ |
| QAP | ใบแจ้งหนี้สายย่อ | QUICK_PC_003_AP | QPO(new1/active + _patial)@QUICK_PC_002_PO | new1 → wait → active → success | QPTX, QPV |
| APD, APS | — | ไม่พบ BP | — | — | ไม่พบข้อมูล |

ข้อสังเกตเกี่ยวกับ AP:
- รายงาน `AP-A12-0`/`AP-A13-0` "เงินมัดจำค้างเคลียร์ / เงินทดรองค้างเคลียร์" ใช้ไฟล์ `filter_ap_accrued_ap15/ap16.jsp`
- แต่ **ไม่พบ variant AP15/AP16** ใน businessdocumentextend จึงไม่รู้ว่ากรองข้อมูลอะไร

### ความหมายของ AR1–AR7

ชื่อมาจากรายงาน `AR-A0x-0` / เมนู "รายงานการเงินรับ" / screens-and-menu-pages

| รหัส | ชื่อ | BP | สร้างจาก | สถานะหลัง confirm → ปิด | ไปต่อ |
|---|---|---|---|---|---|
| AR1 | ตั้งหนี้รับล่วงหน้า | GEN_FI_005_AR1 | SO(active1/active1P/active3/active3P) เงื่อนไข `flow_refdoctype=SO` | active1 → success3 | RV (active1), PV (success1 — คืนเงิน อนุมาน), CLT_016/025 |
| AR2 | ตั้งหนี้รับเงินงวด | GEN_FI_005_AR2 | SO(active2/active5/successOB + P) | active → success3 | RV |
| AR3 | ตั้งลูกหนี้การค้า | GEN_FI_005_AR3 | OB(active1/active1P)@GEN_SD_002_Outbound | active → success3 (การยืนยันต้องสร้าง STX สำเร็จ: `$RETURN_EXEC.{"createSTX"} != null`) | RV, GEN_FI_020_CREATE_STX |
| AR4 | ตั้งลูกหนี้สินค้าฝาก (เมนู: ใบตั้งลูกหนี้ขายสินค้า) | GEN_FI_005_AR4 | OB(active1/1P/2/2P) เงื่อนไข flow_refdoctype = OB หรือ DC2 | active1 → success2 | STX (active), RV, CLT_006/008, GEN_PMS_002 |
| AR5 | ลดหนี้จากการขาย | GEN_FI_005_AR5 | OB5(active2/2P/active1CN/active2CN) | active → success3 | STX (active1), PV (คืนเงินลูกค้า), CLT_006/009 |
| AR6 | เพิ่มหนี้จากการขาย | GEN_FI_005_AR6 | สร้างเอง | active → success3 | RV |
| AR7 | ตั้งลูกหนี้ทั่วไป | GEN_FI_005_AR7 | SO(active3/3P/successAR1/successAR1P), VOR(active)@GEN_GGW_OverdueOrder (ดอกเบี้ยผิดนัด) | active หรือ success → success3 | RV |
| AR (generic) | ใบตั้งลูกหนี้ (รุ่นเดิม) | GEN_FI_005_AR | SO/OB/IB หลายสถานะ | wait → active1 | CE, STM, CDU (GEN_CO_005) |
| AR4_copy | รุ่นเก่าของ AR4 | GEN_FI_005_AR4_copy | OB(active1/1AR/2/2AP)@GEN_SD_002 | wait → active1 | ไม่พบ |
| QAR | ใบตั้งลูกหนี้สายย่อ | QUICK_SD_003_AR | QSO@QUICK_SD_002_SALEORDER | new1 → wait → active → success | QSTX, QRV |
| ARC, ARD, ARS | — | ไม่พบ BP | — | — | ไม่พบข้อมูล |

ข้อสังเกตเกี่ยวกับ AR:
- สถานะที่ลงท้ายด้วย `P` (active1P, activeP ฯลฯ) ใช้คู่กับสถานะปกติในทุก variant
  - (อนุมาน) น่าจะหมายถึง "Partial" คือจ่าย/รับบางส่วน
  - แต่ไม่พบนิยามในเอกสาร

---

## Flow หลัก

### ภาพรวมเส้นทางเงินฝั่งจ่ายและรับ

```
ฝั่งจ่าย (P2P)
 PO ──► AP1/AP2/AP7 ─┐
 IB ──► AP3/AP4 ─────┼──► PV ──(active1)──► APM ──(wait: รอ Bank Reconcile)──► success1
 IB5 ─► AP5 ──► RV   │      │
 (ไม่มี) AP6 ────────┘      ├──(active1 "สร้างใบกำกับภาษีซื้อ")──► activePTX / active2 / success1 / success
                            └──(success)──► QP (GEN_CO_007_QP) ──► Reconcile ──► Gltx
 IB(active2) ──► PTX ──(activeT...)──► ITX (GEN_AC_001) ──► VF (GEN_AC_003)
                  └──► PMR ใบรับวางบิล

ฝั่งรับ (O2C)
 SO ──► AR1/AR2/AR7 ─────────────────────────┐
 OB ──► AR3 / AR4 ──► STX ──► CLR ──► RV ◄───┤
 OB5 ─► AR5 ──► STX (ลดหนี้) / PV (คืนเงิน)  │
 (ไม่มี) AR6 ────────────────────────────────┘
 RV ──(active1)──► ARM ──(wait: รอ Bank Reconcile)──► success1
 STX ──(activeT...)──► OTX (GEN_AC_002) ──► VF (GEN_AC_003)
 QR (GEN_CO_008_QR) ──► Reconcile ──► Gltx
```

### 1. ใบตั้งเจ้าหนี้ AP1–AP7 (GEN_FI_001_AP1 … AP7)

ทุก variant ใช้แม่แบบเดียวกัน ตัวอย่างด้านล่างคือ AP1:

```
[INITIAL]/PO ──[1]──► new ──[2]──► wait | wait1 | wait2 | active1
wait  ──[4] ยืนยันระดับ1 / [8] แก้+ยืนยัน──► active1      ([7] แก้ไข: wait→wait)
wait1 ──[9] / [12]──► active1                             ([11] แก้ไข)
wait2 ──[13] / [16]──► active1                            ([15] แก้ไข)
active1 ──[5] ปิดใบตั้งเจ้าหนี้──► success3 ──[6] waitstate "รออนุมัติใบปรับปรุงหนี้"
active1 waitstate: [18] รอปรับปรุงเจ้าหนี้, [19] รอใบกำกับภาษี, [20] รอบันทึกรายการลงบัญชี
```

ขั้นตอน:

1. **[1] สร้างใบตั้งเจ้าหนี้** (newFrom)
   - สร้างจาก PO หรือ IB/IB5 ตามตาราง AP1–AP7 หรือสร้างเปล่าก็ได้
   - หลังสร้างเรียก predefine `GEN_FI_AP_AfterCreate`
2. **[2] ยืนยัน** แยกเส้นทางด้วย `$VG GEN_FI_001_AP_CONFIRM_AP<n>`
   - `=N` หรือ `role_destination=autoaction` → active1 ทันที
   - `=Y` → เทียบ `netamount_after_vat` กับ `GEN_FI_001_AP<n>_CONFIRM_01/_02`
     - ≤01 → wait (อนุมัติระดับ 1)
     - 01–02 → wait1 (ระดับ 2)
     - >02 → wait2 (ระดับ 3)
3. **[4]/[9]/[13] ยืนยันระดับ 1/2/3**
   - ทุกระดับเข้า active1 โดยตรง ไม่ไต่ระดับ
   - (อนุมาน) ระดับคือผู้อนุมัติตามวงเงิน ไม่ใช่การอนุมัติหลายชั้นต่อกัน
4. **ตอน active1** เรียก `FT_58_04_01_AssignCostcenterAP` + `FT_48_06_03_CreateGltx_AP_wildfly`
   - สร้าง GL + APU/APSU/ARU/ARSU และ post งบ `GEN_CO_FTM_002_POSTBG_AP`
   - มี `PluginControllerFacade.changeStateParentAP1` เพื่อปรับสถานะ PO ต้นทาง
5. **[5] ปิดใบตั้งเจ้าหนี้** → success3 (AP4 → success2)
6. **กรณียกเลิก/แก้ไข:** มี `GEN_CO_FTM_003_CANCEL_POSTBG` และ `GEN_CO_FTM_004_REVERT/UNREVERT_REF_POSTBG` (คืนงบที่ PR/PO กันไว้)

ความต่างของแต่ละ variant:
- **AP2/AP3/AP6/AP7:** ใช้สถานะ `active` แทน `active1`
- **AP3:**
  - การยืนยันต้องไม่มี `createPTX` ค้าง
  - มี [17]/[18] "แก้ไขใบกำกับภาษี" (activeT/successT/success3T → active/success/success3) โดยเทียบ `pay_amount`
- **AP5:** เงื่อนไขทุกขั้นเช็ค `flow_refdoctype=IB5` และ `createPTX==null`
- **AP7:**
  - ยืนยันแล้วอาจไป `success` ได้เลย ตาม `CoreFunction.getWFBPFlowValue("GEN_FI_001_AP7","confirmAP7",txType,…)`
  - มี waitstate เพียง [18]

### 2. GEN_FI_001_AP (AP รุ่นเดิม)

1. [1] สร้างจาก PO/IB หลายสถานะ → new
2. [2] confirm → wait (`GEN_FI_001_AP_CONFIRM_AP=Y`) หรือ active1 → [4] wait→active1, [10] แก้ไข
3. active1 มี waitstate [5]–[8], [11] (รอปรับปรุงเจ้าหนี้ / รอบันทึกใบกำกับภาษี / รอบันทึกรายการลงบัญชี / บันทึกรายตัว / รออนุมัติใบปรับปรุงหนี้)
4. [9] ปิดใบตั้งเจ้าหนี้ active1→active1 (ไม่เปลี่ยนสถานะ)

### 3. ใบสำคัญจ่าย PV (GEN_FI_002_PV)

```
AP*/AR5/AR1(success1)/NTG(active3) ──[1]──► new ──[2]──► new1 | new2 ──[14]──► new1
new1 ──[5]──► wait | wait1 | wait3 | active   (ApproveFacade.create)
approvestate ──[6] ผู้มีอำนาจคนที่1──► active
             ──[7] คนที่2──► active | unapprove
             ──[9] ระดับ1 (ref AP*)──► wait4 | unapprove
             ──[10] ระดับ2──► active | unapprove
active ──[8] อนุมัติใบสั่งจ่าย──► active1           (สร้าง GL ของ PV)
active1 ──[11] สร้างใบกำกับภาษีซื้อ──► activePTX | active2 | success1 | success
activePTX ──[12]──► active1 ;  success1 ──[17]──► active3 ;  success/active2: [13] waitstate "Reconcileครบ"
```

1. **[1] สร้างใบสั่งจ่าย**
   - เงื่อนไขสร้างตรวจ `movementtypeCode = PV-03` (ความหมายของ PV-03 ไม่พบ)
   - หลังสร้างเรียก `GEN_FI_PV_AfterCreate`
2. **[2] ยืนยัน**
   - ไป new1 เมื่อ `GEN_FI_002_PV_CONFIRM_PV=Y` และมี PaymentItem หรือเป็น autoaction
   - ไม่เข้าเงื่อนไข → new2 แล้ว [14] ยืนยันอีกครั้งเข้า new1
3. **[5] ส่งอนุมัติ** ตาม `GEN_FI_002_PV_APPROVE_CHOICE_01` และวงเงิน `netamount_after_vat`
   - ไม่เปิดใช้ → active ทันที
   - ขั้นอนุมัติทำผ่านสถานะ `approvestate` (ApproveFacade)
4. **[8] อนุมัติใบสั่งจ่าย** (active→active1)
   - สร้าง GL ด้วย `FT_48_06_04_CreateGltx_PV_wildfly`
   - ถ้ามี `ARAPNettingItem` เรียก `UpdateARNettingAll` / `UpdateAPNettingAll` เพื่อหักกลบหนี้
5. **[11] สร้างใบกำกับภาษีซื้อ**
   - ใช้ `GEN_FI_P_Set_PTX_from_PV` เมื่อ `GEN_FI_002_PV_AUTO_CREATE_PTX=Y` และ movementtype ไม่อยู่ใน `GEN_FI_PV_Movementtype_notCreatePTX`
   - ผลลัพธ์ขึ้นกับ `init_type` / `vat_type`
6. **PV(success)** → QP (GEN_CO_007_QP) และ **PV(active1)** → APM (GEN_FI_013)
7. **การอัปเดตเอกสารต้นทาง**
   - PV เรียก `F_31_01_02_Update_AP5_from_PV(_UNDO)`, `F_36_06_01_Update_CAP`, `GEN_FI_P_Update_AP_From_PV_notSAME_undo`
   - `PluginControllerFacade.changeStateParentAP*` ปรับสถานะ AP ต้นทาง

### 4. เช็คจ่าย / รายการจ่าย APM (GEN_FI_013_Apmedium)

1. [1] สร้างจาก PV(active1) → new
2. [2] ยืนยัน → wait (เงื่อนไข `true`) / wait1 (`false`) — (อนุมาน) ทุกใบจึงไป wait
3. [4] waitstate "รอ Bank Reconcile" ที่ wait
4. [7] "ปิดReconcile Manual" wait→success1 ; [5] wait1→active
5. สถานะเช็คจ่ายถูกปรับโดย QP: `FT_62_02_Update_Cheque_Payment_Status(_MTR)(_Undo)`

### 5. ใบกำกับภาษีซื้อ PTX (GEN_FI_004_Purchase_TaxInvoice) และใบรับวางบิล PMR (GEN_FI_003_PMR)

1. **PTX [1]:** สร้างจาก IB(active2) หรือสร้างเอง
   - PV สั่งสร้างได้ผ่าน `GEN_FI_P_Set_PTX_from_PV`
   - AP3/AP5 สร้างผ่าน `createPTX`
2. **PTX [2]:** new → wait (`GEN_FI_004_..._CONFIRM_...=N`) หรือ wait1 (`=Y`) ; [4] wait→wait1 ; [5] แก้ไข
3. **PTX [6]:** wait1 → active | success | activeS | successS
   - เทียบ `tax_netamount_after_vat` กับ `pay_amount` และ `init_type`
   - (อนุมาน) `success` = จ่ายครบ
   - สร้าง GL `FT_48_06_13_CreateGltx_PTX_wildfly`
   - after-create `F_32_02_02_afterCreate_PTX`
4. **ITX:** ถูกสร้างจาก PTX(activeT/activeTS/successT/successTS)
   - **ไม่พบ flow ใน GEN_FI_004 ที่เปลี่ยนไปสถานะ T** — คาดว่าเปลี่ยนผ่านโค้ด/predefine อื่น (ยังไม่ยืนยัน)
5. **PMR [1]:** สร้างจาก PTX(active/activeS/activeTS/activeT) → [2] new→wait|success → [4] wait→success

### 6. ใบตั้งลูกหนี้ AR1–AR7 (GEN_FI_005_AR1 … AR7)

แม่แบบเดียวกับ AP ใช้ VG `GEN_FI_005_AR_CONFIRM_AR<n>` และวงเงิน `GEN_FI_005_AR<n>_CONFIRM_01/_02` → wait/wait1/wait2 → active(1) → [5] ปิด → success3 (AR4 → success2)

1. **[1] สร้าง** จาก SO/OB/OB5 ตามตาราง
   - AR1 และ AR4 มีเงื่อนไข flow_refdoctype
   - AR5 เงื่อนไขเขียนว่า `flow_refdoctype.equals("IB5")` แม้ source เป็น OB5 (ดูช่องว่าง)
   - after-create ใช้ `GEN_FI_AR_AfterCreate(_notGroup)` และ `GEN_FI_P_AR_03_detailordernoMaterial_to_Reference`
2. **[2] ยืนยัน** → wait/wait1/wait2 หรือ active(1) เมื่อ VG=N / autoaction
   - AR4 ข้ามอนุมัติได้เมื่อ `internal_refdoctype=upload`
3. **ยืนยันระดับ:** [7]/[8]/[11]/[12]/[15]/[16] แก้ไขแยกตาม `init_type` N/Y
   - **AR3/AR4/AR6:** การยืนยันต้องสร้าง STX สำเร็จ (`createSTX != null`)
   - **AR5:** ใช้เงื่อนไขกลับ `createSTX == null` หรือ `netamount_after_vat==0`
4. **ตอน active:**
   - สร้าง GL ด้วย `FT_58_04_01_AssignProfitcenterAR` + `FT_48_06_05_CreateGltx_AR_wildfly`
   - `PluginControllerFacade.changeStateParentAR3/AR5/AR7`
   - AR5 เรียก `finishUpdateAR_Flow_AR5`
5. **AR7** ยืนยันแล้วอาจไป `success` ได้ทันที (`getWFBPFlowValue("GEN_FI_001_AR7","confirmAR7",…)` — ชื่อ BP ในเงื่อนไขเป็น `GEN_FI_001_AR7`)
6. **[18]** waitstate "รอปรับปรุงลูกหนี้" (ใน AR7 สะกดว่า "รอปรับปรุงเจ้าหนี้") ; [6] success3 "รออนุมัติใบปรับปรุงหนี้"

**GEN_FI_005_AR / AR4_copy:** แม่แบบรุ่นเดิมเหมือน GEN_FI_001_AP (VG `GEN_FI_005_AR_CONFIRM_AR`)

### 7. ใบเสร็จรับเงิน RV (GEN_FI_006_RV) และ ARM (GEN_FI_014_Armedium)

```
AR1/2/3/4/6/7, CLR, AP5, AP1(success1), NTG(active2) ──[1]──► new
new ──[2]──► new1 | active1        new1 ──[4]──► active1 | active2   ([11] แก้ไข new1)
active1 waitstate: [5] รอปรับปรุงหนี้ [6] รอบันทึกรายการภาษี [7] รอ BankReconcile [8] รอบันทึกรายการลงบัญชี [9] บันทึกรายตัว
active2 ──[13] แก้ไขเลขที่ใบภาษีเงินได้หัก ณ ที่จ่าย──► active | active2
```

1. **[2] ยืนยัน**
   - ไป new1 เมื่อ `GEN_FI_006_RV_CONFIRM_RV=Y` หรือ outstanding = unpaid_amount
   - ถ้า movementtype `RV-09` หรือมี ARAPNettingItem จะไป active1
   - สร้าง GL ด้วย `FT_48_06_06_CreateGltx_RV_wildfly` (flow [2],[4])
   - งานทองเรียก `FT_19_09_01_CreateGoldpaidGPSByRv`
2. **[4] new1:**
   - ตรวจเลขหนังสือ WHT ใน `WitholdingTaxItem`
   - ตรวจว่ามี STX ที่อ้าง flow_refdocno แล้ว → active1 / active2
3. **ผลข้างเคียง:**
   - predefine ที่เรียก: `F_32_01_01_Update_AR1`, `F_32_01_03_Update_AR5_from_RV`, `F_32_03_04_After_Update_RV`, `F_32_04_01_Update_CLR_From_RV`, `F_36_07_01_Update_ClearingItem` (มี _UNDO)
   - หักกลบหนี้ผ่าน `UpdateAPNettingAll`
4. **ARM [1]** สร้างจาก RV(active1)
   - [2] new → wait/wait1/wait2 ตาม SQL ที่ join `rvrv` + outbounddelivery
   - [4] waitstate "รอ Bank Reconcile" ; [7] ปิดReconcile Manual wait→success1 ; [5] wait1→active
   - สถานะเช็ครับถูกปรับโดย QR (`FT_62_03_Update_Cheque_Receive_Status`)

### 8. ใบกำกับภาษีขาย STX, CLR, CSTX

1. **GEN_FI_008_Sales_TaxInvoice [1]:** สร้างจาก AR4(active) / AR5(active1) หรือสร้างเอง
2. **[2]:** new → wait1 (`..._CONFIRM_Sales_TaxInvoice=Y`) หรือ wait2 (มี VG `..._notAuto_comfirm` ร่วมด้วย)
3. **[5]:** wait1→wait2 ; [4] แก้ไข
4. **[6]:** wait2 → active | success | activeS | successS
   - เทียบ `tax_netamount_after_vat` กับ `pay_amount` และ `init_type`
   - สร้าง GL `FT_48_06_14_CreateGltx_STX_wildfly`
   - after-create `F_32_02_02_AfterCreate_STX` ; ตั้งเลขภาษีด้วย `F_32_02_03_setTaxno_STX`
5. **OTX:** สร้างจาก STX(activeT/activeTS/successT/successTS) — ผู้เปลี่ยนเป็นสถานะ T ไม่พบใน BP
6. **GEN_FI_020_CREATE_STX:**
   - AR3([INITIAL]) → redo_stx → success เมื่อสร้าง STX ได้
   - (อนุมาน) ใช้สร้าง STX ย้อนหลังให้ AR3
7. **CANCEL_STX:** STX([INITIAL]) → success → [3] cancel stx → cancel
   - GEN_AC_011_UNDO_GLTX_STX เป็นงานยกเลิก GL ที่เกี่ยวข้อง (ดู AC)
8. **GEN_FI_018_ChangeSTX (CSTX):** new → success (`GEN_FI_018_CSTX_CONFIRM_CSTX=N`) / wait → [5] success
9. **GEN_FI_007_CLR:**
   - สร้างจาก STX(active/activeT/activeTS/activeS)
   - [2] new→wait (เงื่อนไข true)/active (false) ; [4] wait→active
   - สร้าง GL `FT_48_06_16_CreateGltx_CLR_wildfly`
   - สร้าง RV อัตโนมัติ `FT_32_03_04_Create_RV_from_CLR`
   - ปรับ STX ด้วย `F_32_02_09_CLR_Update_STX(_undo)`

### 9. ใบปรับปรุงหนี้ (CE/CAP/CAR) และใบปิดรายการหนี้ (STM)

| BP | เอกสาร | Flow |
|---|---|---|
| GEN_FI_009 | CE | [1] จาก AP/AR(active/active1/active2) → new → [2] wait/success → [4] approve: success/unapprove |
| GEN_FI_009_Clearing | CE | [1] new → [2] success เมื่อ flow_refdoctype ขึ้นต้นด้วย "pv" มิฉะนั้น wait → [5] approve success/cancel |
| GEN_FI_009_Clearing_AP | CAP (ใบปรับปรุงเจ้าหนี้) | [1] new → [2] success เมื่ออ้าง PV หรือ autoaction มิฉะนั้น wait → [5] approve success/unapprove; GL `FT_48_06_07_CreateGltx_ClearingAP_wildfly` |
| GEN_FI_009_Clearing_AR | CAR | เหมือน CAP แต่เทียบ "rv"; GL `FT_48_06_07_CreateGltx_ClearingAR_wildfly` (อนุมานจากชื่อ — นับได้ 2 จุดอ้าง FT ในไฟล์) |
| GEN_FI_010_Settlement | STM | [1] จาก AP/AR(active/1/2) → [2] success (`GEN_FI_010_Settlement_AUTO_Approve=Y`) หรือ wait → [4] แก้ไข → [6] approve success/cancel → [7] waitstate "รอปรับปรุงหนี้" |

STM ตอน [2] และ [6] สั่งสร้างเอกสารต่ออัตโนมัติ ได้แก่
- `FT_31_03_01_Create_PV_From_STM`
- `FT_32_03_03_Create_RV_from_STM`
- `FT_36_04_01_CreateClearingAP_STM`
- `FT_36_04_02_CreateClearingAR_STM`
- `FT_36_08_01_Create_NewAR4_From_STM`

STM ไม่สร้าง GL ของตัวเองใน BP เพราะ `FT_48_06_08_CreateGltx_STM` มีอยู่แต่ไม่ถูกอ้างจาก BP ใด

### 10. ใบบันทึกรายตัว ARU/APU/ARSU/APSU

| BP | เอกสาร | Flow | การลงบัญชี |
|---|---|---|---|
| GEN_FI_011_ARUpdate | ARU | new → success (`..._Auto_Confirm=Y`) / wait → [4] success | `FT_41_04_01_SubledgerProcedurePost_ARU` |
| GEN_FI_012_APUpdate | APU | เหมือน ARU (`GEN_FI_012_APUpdate_Auto_Confirm`) | `FT_41_04_02_SubledgerProcedurePost_APU` |
| GEN_FI_021_APSpecialUpdate | APSU | เหมือนกัน (`GEN_FI_021_..._Auto_Confirm`) | `FT_41_04_02_SubledgerProcedurePost_APSU` |
| GEN_FI_022_ARSpecialUpdate | ARSU | เหมือนกัน (`GEN_FI_022_..._Auto_Confirm`) | `FT_41_04_01_SubledgerProcedurePost_ARSU` |

ส่วนใหญ่ไม่ได้สร้างด้วยมือ:
- FT สร้าง GL ของ AP/AR/PV/RV/GL สร้างให้ เมื่อ `$VG POST_APSUBLEDGER_ALL_DOC` / `POST_ARSUBLEDGER_ALL_DOC = Y`
- predefine `F_41_04_0x_CreateAPU/ARU/APSU/ARSU_<DOC>` เลือกบัญชีคุมจาก `apsubledgerapsubledger` / `arsubledgerarsubledger` ตาม movementtype, document_type และปีบัญชี

### 11. หนังสือรับรองหัก ณ ที่จ่าย WHT (GEN_FI_015_Taxtx)

1. [1] สร้างใบภาษีหัก ณ ที่จ่าย → new
   - (อนุมาน) PV/RV อ้างเลขที่หนังสือใน `WitholdingTaxItem`
2. [2] new → wait / active / wait1
   - wait: `GEN_FI_015_Taxtx_CONFIRM_taxtx=Y` และ `GEN_FI_CREATE_WHT_CONFIRM≠Y`
   - active: VG=N
   - wait1: ทั้งคู่ Y
3. [4] wait→active, [10] wait1→active1 ; [7]/[15] แก้ไข
4. [5] waitstate "รอสร้างรายการภาษีหัก ณ ที่จ่าย" ที่ active
   - ใบนำส่ง WF สร้างจาก WHT(activeT/active1T) ใน GEN_AC_004_WitholdingTaxForm
   - ไม่พบ flow ที่เปลี่ยน WHT เป็นสถานะ T
5. **QUICK_PC_007_TAXTX (QWHT):** autoaction → active → [4] waitstate "นำส่งแล้ว" / [5] ยกเลิก

### 12. โอนเงินระหว่างธนาคาร MTR (GEN_FI_019_TransferPayment)

1. [2] new → new1 / new2 (`GEN_FI_019_CONFIRM_MTR` และมี PaymentItem/ReceiveItem)
2. [5] new1→new2 ; [4] แก้ไข
3. [7] new2 → active / wait / wait1 ตาม `transfer_payment_amount` เทียบ `GEN_FI_019_MTR_Approve_Amount1/2` (ApproveFacade.create)
4. [10]/[12] อนุมัติโดยผู้มีอำนาจคนที่ 1/2 → active / unapprove
5. [6] "อนุมัติใบโอนเงินอัตโนมัติ" active→active1
   - เงื่อนไข SQL หา `apmediumapmedium` ที่อ้าง MTR
   - (อนุมาน) MTR สร้าง APM/ARM ให้
6. [8] waitstate "Reconcileครบ" ; GL `FT_48_06_19_CreateGltx_MTR_wildfly` ; QP/QR ปรับสถานะเช็คของ MTR ด้วย `FT_62_02_*_MTR`

### 13. สร้างผ่าน API และกระบวนการทองที่ป้อนเข้า FI

| BP | สิ่งที่ทำกับเอกสาร FI |
|---|---|
| API_FI_001_RV / API_FI_002_PV [BTNC] | [1] สร้าง RV/PV ผ่าน API → new/new1 → [3]/[4] "สร้างเอกสารคุมพิเศษ" (`DoccontrolFacade.create` + `createPIImportDI`) → [4]/[5] "ส่ง datainterface" new1→new |
| API_CAPP_VENDOR_PO_AP1_PV(_NEW), API_GOLDX_CUSTOMER_PO_AP1(_PV)_NEW, API_GoldTrade_PO_AP1(_Deposit)(_NEW), API_GoldTrade_PO_AP7(_NEW), API_MatchOrder_PO_AP1(_NEW) | สร้าง PO → DC "สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ)" → ยืนยัน AP → (บางตัว) "สร้าง/ยืนยันใบชำระเงิน (อัตโนมัติ)" = PV |
| API_CAPP_VENDOR_SO_AR1_RV(_NEW), API_GOLDX_CUSTOMER_SO_AR1(_RV_NEW), API_GoldTrade_SO_AR1/AR7(_NEW), API_MatchOrder_SO_AR1(_NEW) | สร้าง SO → DC สร้าง/ยืนยัน AR → (บางตัว) สร้าง/ยืนยัน RV |
| API_MatchOrder_PO_AP1_UNDO / SO_AR1_UNDO | DC "ยกเลิกใบตั้งเจ้าหนี้(AP1)" / "ยกเลิกใบตั้งลูกหนี้(AR1)" → ยกเลิก PO/SO; predefine `MatchOrder_API_UPDATE_AP1/AR1_UNDO_GLTX` กลับรายการ GL |
| GEN_GGW_NettingTrade (NTG) | NTG(active3) → PV, NTG(active2) → RV ; waitstate "รอรับเงินครบ"/"รอชำระเงินครบ", [14] คืนวงเงิน RV |
| GEN_GGW_OverdueOrder (VOR) / _AP7 (VOR1) | เอกสารดอกเบี้ยผิดนัด → waitstate "ตั้งหนี้" → AR7 / AP7 |

### 14. สายย่อ QUICK (แก้ไขได้ + unpost/post ใหม่โดยระบบ)

ทุก BP ใช้ flow แบบเดียวกัน:
- [1] สร้าง → [3] auto → new1
- [4] บันทึกการแก้ไข ; [15]/[16] UnPost/Post ใหม่โดยระบบ
- [6] ส่งอนุมัติ → [7] อนุมัติ / [8] ไม่อนุมัติ / [9] ส่งคืนแก้ไข
- [5]/[10]/[13]/[14] ปิดเอกสาร ; [11]/[12] waitstate Partial

| BP | เอกสาร | สร้างจาก |
|---|---|---|
| QUICK_PC_003_AP | QAP | QPO@QUICK_PC_002_PO (มีงบ: `QAP_M_002_revertBudgetPO`, `QAP_M_003_updateBudgetAP`, `QAP_M_006_PostBudgetPO`, `QAP_M_007_unPostBG_AP`) |
| QUICK_PC_004_TAXINVOICE | QPTX | QPO, QAP |
| QUICK_PC_006_PV | QPV | QPO, QAP, QPTX |
| QUICK_PC_007_TAXTX | QWHT | สร้างเอง |
| QUICK_SD_003_AR | QAR | QSO@QUICK_SD_002_SALEORDER |
| QUICK_SD_004_STX | QSTX | QSO, QAR |
| QUICK_SD_005_RV | QRV | QSO, QAR, QSTX |

### 15. CLT_* (Doccontrol — พิมพ์/ยืนยัน/สร้างเป็นชุด)

ทุกตัวใช้ `DoccontrolFacade` บนเอกสาร DC/DC1/DC2 และดึงเอกสารต้นทาง `<DOC>(state)@<BP>` เข้ามาเป็นรายการ

(อนุมาน) DC เป็นใบงานที่ให้ระบบทำ action เดียวกันกับเอกสารหลายใบพร้อมกัน

| กลุ่ม | BP | ดึงเอกสาร | Flow ของ DC |
|---|---|---|---|
| พิมพ์เป็นชุด | CLT_013_STX_PRINT, CLT_015_STX_PRINT_2 (ไม่มี source), CLT_016/017/018 AR1/2/3_PRINT, CLT_019/020/021 AP1/2/3_PRINT, CLT_022_RV_PRINT, CLT_023_PV_PRINT, CLT_024_WHT_PRINT | สถานะ active/success ของเอกสารนั้น | DC new → [2] confirm |
| ยืนยัน/อนุมัติเป็นชุด | CLT_025/026/027 AR1/2/3, CLT_028–034 AP1–AP7, CLT_035_RV, CLT_036_PV, CLT_037_WHT, CLT_008_AR4, CLT_009_AR5 | สถานะ wait/wait1/wait2 (RV รวม new1) | DC1 new → [2] → [5] wait (3 ทาง) → [4]/[7] wait3 "รอยืนยัน" |
| สร้างเอกสารต่อ | CLT_006_AR_TO_STX (AR4(active), AR5(active1) → STX), CLT_011_OB5_TO_AR5_CREATE (DC2), CLT_012_OB_TO_AR4_CREATE (DC2), CLT_007_IB_TO_PRC | ตามชื่อ | DC/DC2 |
| ฝั่ง GL | CLT_001_GLTX | GL(wait)@GEN_AC_005 | DC1 (ดู AC) |
| ฝั่งคลัง (ไม่ใช่ FI) | CLT_001/002_TSR, CLT_003_TSO, CLT_004_IB, CLT_005_OB, CLT_010_OB5, CLT_014_IB5 | — | ดูโมดูล MM/PC/SD |

ข้อสังเกต: CLT_029_AP2 มี source ผิดเป็น `AR2(wait1)@GEN_FI_001_AP2` จึงน่าจะดึง AP2(wait1) ไม่ได้

### 16. Draft และ Test

| BP | เนื้อหา |
|---|---|
| AP7_DRAFT / AR7_DRAFT | [1] create → new → [3] waitstate (ร่างเอกสาร ไม่มี flow ต่อ) |
| Test_Settlement | STM new → confirm/update + Confirm CAP/CAR; เรียก FT สร้าง PV/RV/CAP/CAR/AR4 จาก STM และ `FT_48_04_GltxProcedurePost` (ชุดทดสอบ) |
| Test_GL_AP / Test_GL_AR / Test_GL_AR2 / Test_GL | AP3→PV→APM→QP+CAP และ AR3→RV→ARM→QR+CAR สำหรับทดสอบการลง GL (รายละเอียดใน AC) |

---

## เชื่อมกับโมดูลอื่น

มาจาก process-graph และ sources ใน BP

| ต้นทาง | → ปลายทาง (FI) | หมายเหตุ |
|---|---|---|
| PC: GEN_PC_003 (PO) | AP (generic), AP1, AP2, AP7 | ตามสถานะประเภทการซื้อของ PO (active1–5, successIB, successAP1) |
| PC: GEN_PC_005 (IB) | AP, AP3, AP4, PTX (GEN_FI_004), AR (generic), CLT_004/007 | IB(active2) → PTX |
| PC: GEN_PC_006 (IB5) | AP5, CLT_014 | ส่งคืนสินค้า → ลดหนี้ |
| SD: GEN_SD_001 (SO) | AR, AR1, AR2, AR7, CDU (GEN_CO_005) | |
| SD: GEN_SD_002 / GEN_SD_002_Outbound (OB) | AR, AR3, AR4, AR4_copy, CLT_005/012, CDU | |
| SD: GEN_SD_006 (OB5) | AR5, CLT_010/011 | รับคืนสินค้า → ลดหนี้ขาย |
| GGW (ทอง) | NTG → PV/RV, VOR → AR7, VOR1 → AP7 | |
| FI → CO | PV(success) → QP (GEN_CO_007_QP, CO_QP), RV → CDU (GEN_CO_005); QR จับคู่กับ ARM (Test_GL_AR) | QP/QR อยู่ใน `modules/CO-cost-budget-bank.md` |
| FI → AC | PTX → ITX (GEN_AC_001) → VF; STX → OTX (GEN_AC_002) → VF; WHT → WF (GEN_AC_004_WitholdingTaxForm); ทุกเอกสาร → Gltx (GEN_AC_005) | |
| FI → PMS | AR4/AR5 → GEN_PMS_002 | ตาม process-graph |
| FI → CO budget | AP1–AP7 → `GEN_CO_FTM_002_POSTBG_AP` (Postbudget) | กันงบ/ตัดงบ |

---

## การลงบัญชี (Posting)

### หลักฐานจาก BP: predefineaction (FT_*) ที่ถูกเรียก

| เอกสาร (BP) | FT ที่เรียกตอนยืนยัน | ผล |
|---|---|---|
| AP1–AP7 (flow ยืนยันทุกระดับ เช่น AP1 [2][4][8][9][12][13][16]) | `FT_58_04_01_AssignCostcenterAP`, `FT_48_06_03_CreateGltx_AP_wildfly` | กระจาย cost center แล้วสร้าง Gltx + APU/APSU/ARU/ARSU |
| AR1–AR7 | `FT_58_04_01_AssignProfitcenterAR`, `FT_48_06_05_CreateGltx_AR_wildfly` | กระจาย profit center แล้วสร้าง Gltx + subledger |
| PV [8] | `FT_48_06_04_CreateGltx_PV_wildfly` | Gltx ของ PV |
| RV [2],[4] | `FT_48_06_06_CreateGltx_RV_wildfly` (+ `FT_19_09_01_CreateGoldpaidGPSByRv`) | Gltx ของ RV |
| PTX [6] | `FT_48_06_13_CreateGltx_PTX_wildfly` | Gltx ภาษีซื้อ |
| STX | `FT_48_06_14_CreateGltx_STX_wildfly` | Gltx ภาษีขาย |
| CLR | `FT_48_06_16_CreateGltx_CLR_wildfly`, `FT_32_03_04_Create_RV_from_CLR` | Gltx + RV |
| CAP / CAR | `FT_48_06_07_CreateGltx_ClearingAP_wildfly` / `..._ClearingAR_wildfly` | Gltx ปรับปรุงหนี้ |
| MTR | `FT_48_06_19_CreateGltx_MTR_wildfly` | Gltx โอนเงิน |
| ARU/APU/ARSU/APSU | `FT_41_04_0x_SubledgerProcedurePost_*` | post subledger |
| STM | สร้าง PV/RV/CAP/CAR/AR4 (ไม่สร้าง GL เอง) | GL เกิดจากเอกสารลูก |
| APM, ARM, WHT, PMR, CSTX, CE | **ไม่พบ** FT/การลงบัญชีใน BP | (อนุมาน) ไม่ลง GL เอง หรือลงผ่านเอกสารอื่น (QP/QR/CQM/PV/RV) |

### สิ่งที่เกิดใน `FT_48_06_03_CreateGltx_AP_wildfly`

FT_48_06_* ตัวอื่นมีโครงเดียวกัน

1. `setpredefineModel("F_48_06_03_CreateGltx_AP_wildfly")`
   - mapping ใช้ `red.plugin.core.fi.ActionList.createGltxAll($M,$F)`
   - เงื่อนไข `ConditionList.checkCreateGLTX_new`
   - แล้วเรียก `GltxFacade.create`
2. `WFControllerFacade.createDIPIByDocList`
   - สร้าง workflow instance ให้ Gltx ที่เพิ่งสร้าง หลังเช็คว่ามี `gltxgltx.flow_refdocno = txNo`
   - (อนุมาน) Gltx เข้า GEN_AC_005 แล้ว post ที่นั่น
3. ถ้า `$VG POST_APSUBLEDGER_ALL_DOC = Y` → `F_41_04_02_CreateAPU_AP` → `ApsubledgerupdateFacade.create` → createDIPI
   - SQL รวม `netamount_after_vat` แยก dr/cr ตาม `apsubledgerapsubledger.side` ราย glaccount
4. แบบเดียวกันสำหรับ APSU (`ApspecialsubledgerupdateFacade`), ARU และ ARSU (`POST_ARSUBLEDGER_ALL_DOC`)

### โครงบัญชีของ Gltx (จาก predefinemapping `F_48_06_NN_CreateGltx_<DOC>`)

Gltx ที่สร้างมีข้อมูลดังนี้:
- อ้างอิงเอกสารต้นทาง: `flow_refdoctype` / `flow_refdocno`
- งวดบัญชี: `fiscalyears`, `period`, `postingtype`
- ยอด: ยอดรวม, VAT claim / unclaim / prohibit
- รายการ `GLAccountItem` แต่ละบรรทัดมี glaccountCode, dramount/cramount, costcenterCode, profitcenterCode, specialledgerCode, movementtypeCode "GL-01", gltypeCode

การเลือกสมุดรายวัน:
- business-document attribute `GL_FORMATTYPE` (ตาม txType) → `Glprocessformat` ที่ effectivedate ล่าสุด ≤ txDate → `journaljournal`
- รายละเอียดอยู่ใน `modules/AC-gl-tax-closing.md`

### Open item และหักกลบหนี้

documentmapping ไปยัง `Arapsummary` (backend ไม่มีตาราง):
- `Pv→Arapsummary` (APOpenItem: invoicetxno/type/date, businesspartner, glaccount, payamount)
- `Rv→Arapsummary` (AROpenItem)
- `Clearing→Arapsummary` (CLAROpenItem)
- `Invoice/Apopenitem/Aropenitem→Arapsummary`

ผู้เรียก mapping ฝั่ง AP/AR ที่พบคือ predefine รุ่นเดิม:
- `GEN_AC_M_AP_001_Sinv`, `GEN_AC_M_AP_003_Pv`, `GEN_AC_M_AR_001_Inv`, `GEN_AC_M_AR_003_Rv` (+ _Undo)
- **ไม่พบ** ว่า BP ปัจจุบันเรียกตัวไหน

หักกลบ AR/AP (netting):
- PV/RV เรียก `PluginControllerFacade.UpdateARNettingAll(Undo)` / `UpdateAPNettingAll(Undo)` เมื่อมี `ARAPNettingItem`

### กันงบประมาณจาก AP

ทั้ง AP1–AP7 เรียก:
- `GEN_CO_FTM_002_POSTBG_AP` → `PluginControllerFacade.doPostingProcess` (ยกเว้น movementtype ใน `$VG MOVEMENTTYPE_NOT_DO_BUDGET`)
- `GEN_CO_FTM_003_CANCEL_POSTBG`
- `GEN_CO_FTM_004_REVERT_REF_POSTBG` / `UNREVERT_REF_POSTBG` (`doRevertRefPostingProcess`) — คืนยอดที่ PR/PO กันไว้

รายละเอียดอยู่ใน `modules/CO-cost-budget-bank.md`

---

## รายงาน

จัดกลุ่มตามเมนูมาตรฐาน (role 5) ส่วนรายงานที่มีเฉพาะในแคตตาล็อกระบุว่า "(แคตตาล็อก)"

**รายงานการเงินจ่าย → Transaction Report**
- AP-A01-0 ตั้งหนี้จ่ายล่วงหน้า (AP1)
- AP-A12-0 เงินมัดจำค้างเคลียร์
- AP-A13-0 เงินทดรองค้างเคลียร์
- AP-A02-0 ตั้งหนี้จ่ายเงินงวด (AP2)
- AP-A03-0 ตั้งเจ้าหนี้การค้า (AP3)
- AP-A04-0 ใบตั้งเจ้าหนี้สินค้าฝาก (AP4)
- AP-A05-0 ลดหนี้จากการซื้อ (AP5)
- AP-A06-0 เพิ่มหนี้จากการซื้อ (AP6)
- AP-A07-0 ตั้งเจ้าหนี้ทั่วไป (AP7)
- AC-O05-0 ตั้งเจ้าหนี้รวมทุก AP แบบแสดง GL
- AP-A08-0 ใบสั่งจ่าย (PV)
- AP-A10-0 รายการภาษีซื้อ (PTX)
- AP-A11-0 APM ยังไม่ reconcile
- AC-O08-0 รายงานถอน (QP)

**รายงานการเงินจ่าย → Analysis Report**
- AP-D02-0 สรุปเจ้าหนี้คงเหลือ
- AP-D03-0 รายละเอียดเจ้าหนี้
- AP-D04-0 วิเคราะห์อายุเจ้าหนี้
- AP-D05-0 AP ค้างสร้าง PTX
- AP-D06-0 Check_Create_ITX
- AP-D07-0 รายงานเช็คค้างจ่าย
- AP-D08-0 รายงานเช็คจ่ายคงเหลือ
- AP-D09-0 รายงานการเคลื่อนไหวเจ้าหนี้

**รายงานการเงินรับ → Transaction Report**
- AR-A01-0 ตั้งหนี้รับล่วงหน้า (AR1)
- AR-A13-0 เงินมัดจำล่วงหน้าค้างเคลียร์
- AR-A14-0 เงินทดรองรับค้างเคลียร์
- AR-A02-0 ถึง AR-A07-0 (AR2–AR7)
- AR-E01-0 ตั้งลูกหนี้รวมทุก AR
- AR-B08-0 รายการรับเงิน (RV)
- AR-B10-0 รายการภาษีขาย
- AR-A11-0 ARM ยังไม่ผ่านบัญชี
- AR-A12-0 QR ยังไม่ผ่านบัญชี
- AR-E05-0 รายงานนำฝาก (QR) ตามบัญชีธนาคาร
- AR-E04-0 รายงานนำฝาก (QR)
- AR-B11-0 รายงานรับรอ reconcile

**รายงานการเงินรับ → Analysis Report**
- AR-D01-0 ลูกหนี้คงเหลือ
- AR-D03-0 รายละเอียดลูกหนี้
- AR-D04-0 วิเคราะห์อายุลูกหนี้
- AR-D05-0 ใบกำกับภาษีค้างชำระ
- AR-D06-0 ค้างลดหนี้ STX
- AR-D07-0 ยอดเคลื่อนไหวลูกหนี้
- AR-D08-0 เช็ครับคงเหลือ
- AR-D11-0 Check_Create_OTX

**รายงานที่มีเฉพาะในแคตตาล็อก (ไม่อยู่ในเมนู role 5)**
- AP-A09-0 รายละเอียดการจ่ายเงิน
- AP-B01-0 ถึง AP-B13-0: สรุป AP1–AP7, สรุป PV, สรุปการจ่ายเงิน, สรุปภาษีซื้อ (PTX), จ่ายรอ reconcile, มัดจำ/ทดรองค้างเคลียร์
- AP-D01-0 / AP-D01-1 รายละเอียดเจ้าหนี้คงค้าง (แบบพิเศษ)
- AP-D03-1 รายละเอียดเจ้าหนี้แบบพิเศษ
- AP-E01-0 ถึง AP-E05-0: AP แบบแสดง GL, PV แบบแสดง GL, สรุปการจ่ายเงินแบบแสดงยอดปรับปรุง, QP, QP ตามบัญชีธนาคาร
- AR-A08-0 รายการรับเงิน (RV)
- AR-A09-0 รายละเอียดรายการรับเงิน
- AR-A10-0 รายการภาษีขาย (STX)
- AR-B01-0 ถึง AR-B13-0: สรุป AR1–AR7, สรุป RV, สรุปการรับเงินตามวิธีการรับ, สรุป STX, มัดจำ/ทดรอง
- AR-D01-1, AR-D02-0, AR-D02-1, AR-D03-1 (สรุป/รายละเอียดลูกหนี้คงเหลือ แบบพิเศษ)
- AR-E02-0 RV แบบแสดง GL
- AR-E03-0 สรุปการรับเงินแบบแสดงยอดปรับปรุง

**รายงานรุ่นเก่า `.rxml` (ชื่อ = เอกสาร)**
- ap, ar, apmedium, armedium, apopenitem, aropenitem
- apsubledger, apsubledgerupdate, arsubledger, arsubledgerupdate
- apupdate, arupdate, clearing, clr, billing, adv, bankpayment
- ไม่มีชื่อไทยในเมนู

---

## ข้อสังเกตสำหรับ ERP ใหม่

ส่วนนี้เป็น **ความเห็น** ไม่ใช่ข้อเท็จจริงจากระบบเดิม

1. **AP1–AP7 / AR1–AR7 แยกกันด้วยชนิดธุรกรรมจริง** (ล่วงหน้า/งวด/การค้า/ฝากขาย/ลดหนี้/เพิ่มหนี้/ทั่วไป) แต่ใช้ BP ที่ copy กันเกือบทั้งไฟล์
   - ควรทำเป็นเอกสารเดียวที่มี `ap_type` + ตารางกำหนดค่าต่อชนิด: source ที่อนุญาต, ต้องมีใบกำกับภาษีไหม, สถานะปิด
   - ไม่ควรมี state machine 7 ชุด
2. **ระดับอนุมัติตามวงเงิน (wait/wait1/wait2) ไม่ได้ต่อกันเป็นลำดับ** ทุกระดับกระโดดไป active ได้ทันที
   - ใน ERP ใหม่ควรมี approval matrix (วงเงิน × ระดับ × ผู้อนุมัติ) แยกจาก state ของเอกสาร
   - ควรเก็บประวัติการอนุมัติเป็นตาราง เหมือนที่ PV/MTR ใช้ `ApproveFacade`
3. **สถานะ `P`, `T`, `S`, `active1` vs `active` ไม่สม่ำเสมอ** และบางสถานะถูกตั้งจากโค้ดนอก BP
   - เช่น PTX/STX/WHT สถานะ T
   - ควรนิยาม enum สถานะกลาง: draft / pending_approval / posted / partially_paid / paid / closed / cancelled
   - ใช้ flag แยกสำหรับ "มีใบกำกับภาษีแล้ว" และ "reconcile แล้ว"
4. **Subledger ลูกหนี้/เจ้าหนี้รายตัว (ARU/APU) ถูกสร้างเป็นเอกสารแยก** ทุกครั้งที่ลง GL เมื่อ VG เปิด
   - ทำให้ข้อมูลซ้ำซ้อนและมีหลายทาง post
   - ควรให้ open-item ของ AP/AR เป็น subledger โดยตรง (หนึ่ง posting engine)
5. **Settlement STM สร้าง PV/RV/CAP/CAR/AR4 อัตโนมัติ** เป็นแนวคิดที่ดี (clearing หลายฝั่ง) แต่ควรออกแบบเป็น "payment allocation / clearing" ตัวเดียว
6. **การ reconcile ธนาคารผูกกับหลายเอกสาร** (APM/ARM/QP/QR/MTR/BSR) ควรรวมเป็น bank transaction เดียวที่ match กับ statement
7. **เงื่อนไขในระบบเดิมมีความผิดพลาดหลายจุด** (ดูหัวข้อช่องว่าง) ควรมี test ต่อ flow
8. **ใบกำกับภาษีซื้อ/ขาย, หนังสือหัก ณ ที่จ่าย และรายงานภาษีตามกฎหมายไทย** (ภพ.30, ภงด.3/53) ต้องคงไว้
   - ควรแยก "เอกสารภาษี" ออกจาก "เอกสารหนี้" ชัดเจนแบบที่ระบบเดิมทำ (PTX/STX แยกจาก AP/AR) แต่ลดจำนวนขั้น

---

## ช่องว่าง/ยังไม่ยืนยัน

- **ชื่อไทยของ AP1–AP7/AR1–AR7** มาจากชื่อรายงานและเมนูรายงาน ไม่ใช่จาก businessdocumentextend (ไม่มีคำอธิบายไทย)
  - AP4/AR4 มีทั้ง "สินค้าฝาก" (ในรายงาน) และ "ขายสินค้า/สินค้า" (ในเมนู)
- **สถานะต่อไปนี้หาผู้เปลี่ยนไม่พบใน BP:**
  - PV `wait4`
  - PV `active2→success`
  - สถานะ `T` ของ PTX/STX/WHT/AP3
  - AP1 `success1`, AR1 `success1`
  - (อนุมาน) ถูกเปลี่ยนด้วย `PluginControllerFacade.changeStateParent*` / `changeStateWFDIList` จากเอกสารลูก
- **ความหมายของ movementtype** `PV-03`, `RV-09` และ state suffix `P`/`S`/`T` ไม่พบนิยาม
- **เงื่อนไขที่น่าจะผิด/สะกดผิดใน XML:**
  - AR5 [1] เช็ค `flow_refdoctype=IB5`
  - AR7 อ้าง `GEN_FI_001_AR7`
  - AR7 waitstate ใช้คำว่า "เจ้าหนี้"
  - CLT_029_AP2 อ้าง `AR2(wait1)`
  - GEN_AC_011_UNDO_GLTX_STX ใช้ชื่อ flow "ยกเลิกใบตั้งเจ้าหนี้(AP1)"
- **CAR GL:** ระบุว่าเป็น `FT_48_06_07_CreateGltx_ClearingAR_wildfly` จากการนับว่ามีการอ้าง FT 2 จุดในไฟล์ แต่ยังไม่ได้เปิดดูชื่อจริงทีละ flow
- **CE (GEN_FI_009, GEN_FI_009_Clearing):** ไม่พบการสร้าง GL
  - `FT_48_06_07_CreateGltx_CE` มีอยู่แต่ไม่มี BP เรียก
- **APM/ARM/WHT/PMR:** ไม่พบการลงบัญชีใน BP — อาจทำในโค้ด Java ของ Facade (ยังไม่ยืนยัน)
- **AP-A12/A13 และ AR-A13/A14** ใช้ jsp `..._ap15/ap16`, `..._ar15/ar16` แต่ไม่พบ variant AP15/AP16/AR15/AR16
- **APD/APS/ARC/ARD/ARS, Changemedium (CM), Dunning*** มีเอกสาร/variant แต่ไม่พบ BP
- **จำนวนแถวเป็นค่าประมาณของ UAT** (InnoDB TABLE_ROWS) ใช้ดูว่า "เคยใช้หรือไม่" เท่านั้น
