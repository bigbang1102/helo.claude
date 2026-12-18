# POS — ขายหน้าร้าน (Retail POS)

## ภาพรวม

- POS เป็นหน้าจอแยกต่างหาก (login `login-posgui4.jsp` "ACE POS" และ `login-posgui5.jsp` "ACE POS Gold") แต่รันบน ERP ตัวเดียวกันและใช้ workflow engine เดียวกัน
- POS บันทึกเอกสารตระกูล POS*:
  - POSOB ขาย, POSOB5 คืนหรือเปลี่ยนสินค้า
  - POSIB รับเข้าหรือรับซื้อคืน, POSIB5, POSIBU
  - POSIV ใบกำกับ, CPOSOB แก้ข้อมูลลูกค้า
  - PDE และ DE ปิดสิ้นวัน
- POS ส่งข้อมูลเข้า ERP ด้วย "data interface" ผ่าน `acewebservice/api/_ace_t_*.jsp` ซึ่งสร้าง OB, OB5, SO, GI, IB ในโมดูล SD/PC แล้ว Doccontrol (DC) ไล่สร้าง AR → RV/PV อัตโนมัติ
- ธุรกิจทองใช้เอกสาร POS ชุดนี้ด้วย (POSIB = รับซื้อคืน/รับขายฝาก, POSIB5 = ไถ่ถอน, POSIBU = ต่อสัญญา/รับดอกเบี้ย) ไฟล์นี้อธิบายเฉพาะกลไกกลางและค้าปลีก ส่วนทองดูที่ `GOLD-gold-business.md`

## Master data

ลูกค้า, สินค้า, สาขา, คลัง และ Movementtype ดูที่ `CR-master-admin.md` ส่วนราคา, โปรโมชั่น, สมาชิก และ rebate ใช้ร่วมกับ SD ดูที่ `SD-sales.md`

| เอกสาร/ตาราง | ชื่อไทย | ตาราง DB หลัก (rows UAT) | ใช้ทำอะไร |
|---|---|---|---|
| Posterminal | POS Terminal / จุดขาย | posterminalposterminal (5) | ทะเบียนเครื่อง POS (เมนู 4 role) |
| Outlet | จุดขาย (CR-จุดขาย) | outletoutlet (9) | จุดขายที่เลือกตอน login POS |
| Posdiscounttype | Posdiscounttype | posdiscounttypeposdiscounttype (1) | ประเภทส่วนลดหน้าร้าน |
| Paymentcard / Creditcard / Creditcardtype | บัตรชำระเงิน / CreditCard / ประเภทบัตรเครดิต | (7) / (4) / (34) | วิธีรับชำระด้วยบัตร |
| Giftvoucher / Vouchertype / Coupontype | SD-บัตรกำนัล / Vouchertype / ประเภทคูปอง | (1) / (1) / (4) | บัตรกำนัลและคูปอง |
| Promotion, Promotiontype, Promotioncreditcard, Agreement* | โปรโมชั่น (ร่วม SD) | ดู SD | POS มี JS `pos_api_promotion_new.js` และ `pos_promotionitem_api_new.js` คำนวณโปรหน้าจอ |
| Member / Membertype | สมาชิก / ประเภทสมาชิก (ร่วม SD) | membermember (2) / (6) | สะสมและใช้แต้มบนบิล (ฟิลด์ `use_point`, `gain_point`, `points_this_bill`) |
| Companyprice | ราคาทองแบบกำหนดเอง | companypricecompanyprice (181) | ทอง ดู GOLD |

**ตารางตั้งค่าที่ไม่ใช่ documenttype** (อ่านจาก JSP)

| ตาราง | ที่มา | ใช้ทำอะไร |
|---|---|---|
| `redposvariable` (variable_group, variable_name, variable_value) | หน้า `config_variable_redpos.jsp` "กำหนดค่าตัวแปร POS"; API_POSIBU อ่าน `pos_contract_extend_pawn` / `pos_auto_datainterface` | ตัวแปรพฤติกรรม POS |
| `btncvariable` (VARIABLE_NAME, VARIABLE_VALUE) | `acewebservice/api/_ace_t_posoutbound_retail.jsp` | map ข้อมูล POS → ERP ได้แก่ `OUTBOUND_BP_NAME`, `OUTBOUND_TXTYPE`, `OUTBOUND5_BP_NAME`, `POSOB_05_CHANGE_BP_NAME`, `AUTOACTION_ROLE`, movement type `POSOB_01/02/03/05/05_CHANGE/01G/GS/GW/SGW` + `DOCUMENT_CATEGORY_*`, `POSOB_01_GROUP_BY_DATE` |
| `redposterminalmap` (terminalid, computerid) | `login_set_param.jsp` | ผูก terminal กับเครื่อง |
| `usersterminaldetail`, `redsystemterminal`, `redsystemterminalgroup` | `login-terminal-check.jsp` | สิทธิ์ผู้ใช้ต่อ terminal หรือกลุ่ม terminal, วันหมดอายุ, ชนิดการยืนยันเครื่อง |
| `employeeemployee.view_all_branch`, `employeeemployeeoutletitem`, `employeeemployeebranchitem.BRANCH_CHECK_OUTLET` | `login-posgui4.jsp` `getLoginOutletList` | outlet ที่พนักงานเลือกได้ |
| (ไม่ได้เปิดดู) | หน้า `config_variable_redretail.jsp` "กำหนดค่าตัวแปร Retail" | ตัวแปรค้าปลีก |

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Posoutbounddelivery | POSOB | ขายหน้าร้าน (POS OB) | posoutbounddeliveryposoutbounddelivery | 5 (ทุก variant) | บิลขาย, รับชำระหลายวิธี, Void |
| Posoutbounddelivery | POSOB5 | รับคืน/เปลี่ยนสินค้า | ตารางเดียวกัน | – | คืนเงิน (ReturnPaymentItem) |
| Posoutbounddelivery | POSOBIV, POSOBIVS | ไม่พบชื่อ | ตารางเดียวกัน | – | ไม่พบ BP (ชื่อชวนให้คิดว่าเป็นใบกำกับเต็มหรือย่อ — อนุมาน) |
| Posinbounddelivery | POSIB | POS IB รับเข้า/รับซื้อคืน | posinbounddeliveryposinbounddelivery | 5 | ค้าปลีก: รับซื้อคืน; ทอง: ขายฝาก |
| Posinbounddelivery | POSIB5 | – | ตารางเดียวกัน | – | ทอง: ไถ่ถอน (ดู GOLD) |
| Posinbounddelivery | POSIBIV | ไม่พบชื่อ | ตารางเดียวกัน | – | ไม่พบ BP |
| Posinbounddeliveryupdate | POSIBU | POS IBU | posinbounddeliveryupdate… | 0 | ทอง: ต่อสัญญา/รับดอกเบี้ย (รายงาน POS12 "รับดอกเบี้ยจำนำ") |
| Possalestaxinvoice | POSIV | POS Taxinvoice ใบกำกับภาษี POS | possalestaxinvoicepossalestaxinvoice | 0 | ใบกำกับภาษีจากบิล POS |
| Changeposoutbounddelivery | CPOSOB | Change Doc POSOB / ใบแก้ไขข้อมูลคู่ค้า | changeposoutbounddelivery… | 0 | แก้ข้อมูลผู้ซื้อในบิลเพื่อออกใบกำกับเต็ม |
| Posupdateoutbounddelivery | – | – | posupdateoutbounddelivery… | 0 | ไม่พบ BP หรือเมนู (333 attribute) |
| Posdayend | PDE | POS DayEnd ใบปิดสิ้นวันจาก POS | posdayendposdayend | 0 | ปิดยอดรายวันต่อจุดขาย |
| Dayendtransaction | DE | ใบปิดสิ้นวัน (DayEnd) | dayendtransactiondayendtransaction | 0 | ปิดสิ้นวันแบบเดิม (เมนู 25 role) |

**ตาราง item**
- **POSOB** (383 attribute): material, promotion, invoice, serialnumber, payment, returnpayment, expense, attach
  - ฟิลด์เด่น: `payment_medium_amount`, `payment_fee_amount`, `depstatus`, `status_stock`, `taxinvoice_txno`, `pos_variablegroupsave`, `pos_timestamp`, `company_sellprice`, `company_buyprice` (ทอง), `businesspartner_signature`
  - item: `pos_quantity`, `pos_price_per_unit`, `actual_weight`, `cn_status`
- **POSIB**: material, invoice, serialnumber, consignment, consignmenthistory, adjustprincipalitm, receive, payment, revenue, attach
- **PDE** (201 attribute): payment, returnpayment, cash, creditcard, other, revenue, expense, otherpayment, transferin, transferout, attach
- **DE**: material, creditcard, creditcardaccount, cash, voucher, deposit, attach

**เอกสาร ERP ที่ POS สร้างหรือใช้ต่อ**
- OB / OB5 (`movementtypeCode` POS-OB-01/02/03/05/07) และ SO (SO-10, SO-17)
- GI (ริบของขายฝาก), IB (POS-IB-01/02/05/06 ผ่าน API_PC_002_INB2*)
- Doccontrol DC, AR3/AR5/AR1/AR7, AP7, RV, PV และ Qr "รายการนำฝาก (QR)" (34 แถว)

## Flow หลัก

### 0) เข้าใช้งาน POS (terminal และ outlet)

```
เปิด login-posgui4/5.jsp → เลือก outlet (loginreportxml.jsp?reportname=outletlistByUser)
  → อ่าน localStorage "<namespace>_client_terminal_id<appServerID>"
      ไม่มี → login/posgui4error.jsp "เครื่องนี้ยังไม่ได้ลงทะเบียน POS" → ลิงก์ไป login/gui3.jsp
      มี   → POST login_set_param.jsp (outlet, terminalID, computerID) → j_security_check
  → login/posgui4.jsp → wfgui3/customizeinterface/customize2/maincustomize2menu.jsp?taskname=posinterface…
    (posgui5 → customizemainmenu/maincustomizemenu.jsp ; posgoldgui → jsp/login-term_con-check.jsp)
```

1. ลงทะเบียนเครื่องที่หน้า "Register POS Terminal" (`/jsp/wfgui3/admin/terminal/register.jsp`) หรือ `register_auto.jsp` "POS Terminal" ซึ่งเก็บ terminal id ไว้ใน localStorage ของ browser
2. `login_set_param.jsp` เก็บ outlet ไว้ใน session (`login_select_outletcode`) และเช็ค `redposterminalmap` ถ้าพบจะตั้ง `terminalModelInfoKey`
3. `login-terminal-check.jsp` ตรวจ `usersterminaldetail` (type terminal หรือ terminalgroup), `redsystemterminal` และ `redsystemterminalgroup`:
   - `status='enable'`
   - `expiredate` มากกว่าวันนี้
   - `terminaltype` เป็น cpuid, udid (USB) หรือ webterminalid (cookie) ที่ตรงกับ `verificationvalue1`

### 1) ขาย POSOB — `GEN_POS_001_POSOB`

```
[1]CreatePOSOB ─┬─ จ่ายครบ (หรือไม่ใช่ POS-OB-01) ────────────→ POSOB(wait)
                └─ POS-OB-01 จ่ายไม่ครบ/ไม่มี PaymentItem → new1 (ApproveFacade POSOB::new1)
new1 ─[7]auto ยืนยัน→ new (POSOB::new) → approvestate ─[5] Y→ wait1 ─[4]→ wait ; U→ cancel1
wait ─[3]Send→ active      wait ─[9]VoidPOSOB→ cancel      [8] waitstate ที่ wait
```

1. หน้าจอ: `posinterface/pos_createposoutbound.jsp` ซึ่งบันทึกผ่าน `pos_createposoutbound_save_process.jsp` และ `pos_include_save.jsp`
2. กฎ POS-OB-01 คือ `netamount_after_vat == payment_medium_amount` ถ้าจ่ายไม่ครบต้องให้ `staff5`/`staff6` อนุมัติ
3. [3] Send (`PosoutbounddeliveryFacade.getWFDIReferenceList`) ไป active ซึ่งพร้อมส่ง data interface (อนุมาน)
4. [9] Void: หน้าจอ `pos_voidposoutbound.jsp` และ `pos_void_save_process.jsp` แบบฟอร์ม G-POSOB-16 "แบบฟอร์ม Void"

### 2) คืน/เปลี่ยน POSOB5 — `GEN_POS_003_POSOB5`

```
[1]CreatePOSOB5 (src INITIAL หรือ POSOB5(wait)) ─┬─ POS-OB-05 คืนเงินครบ → wait
                                                 └─ อื่นๆ → new | new1
new1 ─[10]auto→ wait     new ─[8]Edit→ new|wait     new ─[6]Send→ active
new ─[7]VoidPOSOB5→ POSOB(cancel)   ← dest เขียนเป็น POSOB ไม่ใช่ POSOB5
```

- หน้าจอ: `pos_createob5.jsp`, `pos_createob5_no_doc.jsp` (คืนโดยไม่มีบิลอ้างอิง), `pos_change_product.jsp` และ `pos_createchangeproduct_save_process.jsp` (เปลี่ยนสินค้า)
- เงื่อนไขคืนเงินครบใช้ `ReturnPaymentItem` (POS-OB-05)
- predefine `GEN_POS_003_M_UPDATE_POSOB_STATUS` และ `GEN_POS_004_M_UPDATE_POSOB5_STATUS` มีอยู่ แต่ BP ไม่ได้อ้างชื่อตรงๆ (ไม่ได้ตรวจว่าใครเรียก)

### 3) รับเข้า/รับซื้อคืน POSIB, POSIB5, POSIBU — `GEN_POS_006` / `007` / `008`

| BP | สรุป |
|---|---|
| GEN_POS_006_POSIB | รูปแบบเดียวกับ POSOB: [1] POS-IB-01 จ่ายครบ → wait, ไม่ครบ → new1; [5] auto → new (อนุมัติ `POSIB::new`); [10] อนุมัติ Y → wait1 ([4] → wait) / U → cancel1; [3] Send → active; [9] Void → cancel |
| GEN_POS_007_POSIB5 | [1] src เขียนเป็น `POSIB([INITIAL])` แต่สร้าง POSIB5 (new/wait); [5] แก้ไข; [3] confirm → active / [9] confirm → cancel แยกด้วยเงื่อนไข `flow_refdocno` (อ้างใบ POSIB ต้นทาง) |
| GEN_POS_008_POSIBU | [1] src `POSIB([INITIAL])` แต่สร้าง POSIBU; [8] จ่ายครบ (มี PaymentItem และยอดตรง) → success; [3] Send → active; [9] Void → cancel; [5] แก้ไข |
| API_POSIBU | ใบต่อสัญญาขายฝาก (ทอง): [1] `redposvariable pos_contract_extend_pawn/pos_auto_datainterface` = N → new ไม่เช่นนั้น → wait; [10] ส่ง data interface → wait1; [2] สร้าง RV อัตโนมัติ (`POS_CreateRVByPOSIBU`) → active |

- หน้าจอค้าปลีก: `pos_createposinbound.jsp`
- เงื่อนไขทั้ง 3 BP ใช้ `POS-IB-01` ซ้ำกัน (น่าจะ copy มา)
- POSIB ค้าปลีก ("รับซื้อคืน") ส่งเข้า ERP ผ่าน `_ace_t_posinbound_retail.jsp` (POS-IB-01/02/05) และ `API_PC_002_INB2` / `_INB2_2` (+`_NEW`) อ้าง POS-IB-01/POS-IB-06 ใน query ดู `PC-purchasing.md`

### 4) ใบกำกับภาษีและแก้ข้อมูลลูกค้า — `GEN_POS_004_changePOSOB`, `GEN_POS_005_POSIV`

```
บิล POSOB ─(หน้าจอ pos_printinvoice / pos_update_businesspartner)→ CPOSOB(new) ─[2]auto→ success
     └ predefine GEN_POS_M_01_updateVatBusinesspartner_POSOB: อัปเดต POSOB + สร้าง POSIV (createDIPI)
POSIV(new) ─[2]AutoConfirmPOSIV (เมื่อ system parameter OUTLET_DELIVER_VAT ไม่ว่าง)→ success
     └ predefine CopyPOSOB_To_OutletVat, UpdatePOSOB_internal_depstatus_vat; PosoutbounddeliveryFacade.update
```

- แบบฟอร์ม: posob G-POSOB-01..20 (ใบกำกับอย่างย่อ/สำเนา -C), cposob G-CPOSOB-IV-01..04(-C) "สำเนาใบกำกับภาษีเต็มรูปแบบ", posiv F-POSIV-01/02 และ G-POSIV-01..03 (อยู่ใน `form/pos/`, 591 ไฟล์ หลายชุดตั้งชื่อ gold/jewelry)
- ฟิลด์ `taxinvoice_txno` บน POSOB อัปเดตด้วย predefinemapping `GEN_POS_005_updateTaxInvoiceTxNo_POSOB`

### 5) ปิดสิ้นวัน — `GEN_SD_008_POSDayend` (PDE) และ `GEN_SD_007_Dayend` (DE)

```
PDE(new) ─[1] (GEN_SD_Update_POSDayend: อัปเดต OB + POSOB)
   ─[3]Auto: diff_cash=0 & diff_creditcard=0 & diff_other=0 & $VG GEN_SD_008_POSDayend_autoConfirm=Y → success
                                                                                  else → wait
   wait ─[4]แก้ไข ; ─[9]ยืนยัน → success
   ตอน success: สร้าง AR7 (FT_32_01_09_Create_AR7_From_PDE), AP7 (FT_31_01_08_Create_AP7_From_PDE),
                QR รายการนำฝาก (GEN_SD_Create_QR_From_PDE)
DE(new) ─[2]Auto: เงินสด/voucher/บัตร ตรงกับยอด POS → success ; ไม่ตรง → wait ─[3]→ success
   + GEN_SD_Create_QR (QRFacade.create) และ GEN_SD_update_RV_dayend (changeStateWFDIList ของ RV); [5] waitstate รอบันทึกรายการบัญชี
```

- หน้าจอ: `pos_dayendtransaction.jsp`, `pos_dayend_save_process.jsp`, `dayendNewCheck.jsp`, `dayendSuccessCheck.jsp`, `pos_dayend_config_principle.jsp` และ `pos_datainterface_by_dayend.jsp` (ส่ง interface ตามรอบปิดวัน)
- AR7 และ AP7 จาก PDE น่าจะใช้บันทึกเงินขาดหรือเกิน (อนุมาน) ส่วนเงื่อนไขสร้างอยู่ใน predefineaction ซึ่งไม่ได้อ่านละเอียด

### 6) ส่งข้อมูลเข้า ERP (data interface)

หน้าจอ `posinterface/pos_datainterface.jsp` ให้เลือกประเภทแล้วเรียก API บน `acewebservice/api/`:

| ตัวเลือกในหน้าจอ | endpoint | ปลายทาง ERP (จาก BP) |
|---|---|---|
| ทั้งหมด / ขาย / Consignment / Sell Out | `_ace_t_posoutbound_retail.jsp` | OB หรือ OB5 ตาม `btncvariable OUTBOUND_BP_NAME/OUTBOUND5_BP_NAME/POSOB_05_CHANGE_BP_NAME` → กลุ่ม `API_SD_003_OUB*` (ขาย) และ `API_SD_006_OB5*` (คืน) |
| รับสั่งทำ | `_ace_t_posso10.jsp` | SO (SO-10) → `API_SD_002_SaleOrder_Deposit*` → DC → AR1 → RV (อนุมานจาก movement SO-10) |
| ส่งมอบงานสั่งทำ | `_ace_t_posob17.jsp` | OB จาก SO (`pos_createob_from_so.jsp`, `pos_createob_from_so_receive_retail.jsp` หน้าจอฝั่ง POS) |
| รับซื้อคืน | `_ace_t_posinbound_retail.jsp` | IB (PC) |

endpoint อื่นที่เกี่ยวข้องและมีอยู่จริง:
- `_ace_t_posoutbound.jsp`, `_ace_t_posoutbound_gold.jsp`, `_ace_t_posinbound*.jsp` (ทอง: increase/decrease/close)
- `_ace_t_posibu.jsp`, `_ace_t_gi_forfeit.jsp` (`POS_GI_BP_NAME`), `_ace_t_outbound_sellin.jsp` (`API_SD_005_OUB_SELLIN`)
- `_ace_redo_posdayend.jsp`, `_ace_redo_posoutbounddelivery.jsp` (redo)

Flow ฝั่ง ERP โดยย่อ (รายละเอียดอยู่ใน `SD-sales.md` หัวข้อ 5):
1. API สร้าง OB จากบิล POS (`flow_refdoctype=POSOB`) แล้ว [2] ตรวจ `F16_01_CheckStockStausByModels` และ `checkSerial_post`
   - ผ่าน: สร้าง DC และ OB ไป new1
   - ไม่ผ่าน: OB ไป `waitapi` รอ [5] "ยืนยันการขาย(API)"
2. DC [6] สร้าง AR3 และเรียก `PluginControllerFacade.updatePOSOB_Stockstatus` ซึ่งเขียนสถานะกลับไปที่บิล POS
3. DC [7] ยืนยัน AR3 → [8] สร้าง RV → [9] ยืนยัน → DC(success)
4. คืนสินค้า (`API_SD_006_OB5*`, POS-OB-07) ใช้ DC สร้าง AR5 แล้วสร้าง **PV** คืนเงิน
5. `API_SD_007_Forfeit*` (GI จาก POSIB5, ริบขายฝาก) เป็นของทอง

### 7) OB ในบริบท POS — `GEN_POS_002_Outbound`, `GEN_POS_002_Outbound_UPDATE`, `POS_002_Outbound`, `POS_002_Outbound_UPDATE`

| BP | สรุป |
|---|---|
| GEN_POS_002_Outbound | OB จาก `[INITIAL]`: [2] auto → new1/new2 (`GEN_SD_002_CONFIRM_OB`, `GEN_SD_002_OUTBOUND_AUTO_TSR`); [4] new1 → wait; [5] แก้ไข; [6] new2 → active/wait; [8] waitstate ที่ wait |
| GEN_POS_002_Outbound_UPDATE | เหมือนข้างบน แต่รับจาก SO(active1, active2, active4, successAR1, successAR2)@GEN_SD_001; [6] → active |
| POS_002_Outbound | [1] POS-OB-01 + `CONFIRM_OB=Y` + ไม่ AUTO_TSR → new; POS-OB-02 → new1; [2] (tolerance) → active; [4] แก้ไข; [5] waitstate "ทำใบ Update OB" (new1); [6] active → active1; [7] waitstate "สร้าง RV" |
| POS_002_Outbound_UPDATE | [1] สร้างใบอัพเดตใบส่งสินค้า → new; [2] "อัพเดตไปยังใบรับสินค้า" → active |

ทั้ง 4 BP ไม่มีเส้นใน process-graph ไปยัง BP อื่น (ยกเว้น SO → GEN_POS_002_Outbound_UPDATE) ส่วนการต่อไป AR/RV น่าจะผ่าน waitstate และ predefine `GEN_SD_OB_AfterCreate` (อนุมาน)

### ตารางรวมทุก BP ของโมดูล POS

| BP | เอกสาร | หมายเหตุ |
|---|---|---|
| GEN_POS_001_POSOB | POSOB | ขาย + อนุมัติจ่ายไม่ครบ + Void |
| GEN_POS_002_Outbound / _UPDATE | OB | OB ในบริบท POS |
| GEN_POS_003_POSOB5 | POSOB5 | คืน/เปลี่ยน |
| GEN_POS_004_changePOSOB | CPOSOB | แก้ข้อมูลลูกค้าและสร้าง POSIV |
| GEN_POS_005_POSIV | POSIV | ใบกำกับ POS |
| GEN_POS_006_POSIB / 007_POSIB5 / 008_POSIBU | POSIB / POSIB5 / POSIBU | รับเข้า, ไถ่ถอน, ต่อสัญญา (ทองใช้เป็นหลัก) |
| POS_002_Outbound / _UPDATE | OB | ชุด POS รุ่นเก่า (อนุมาน) |
| GEN_SD_007_Dayend / GEN_SD_008_POSDayend | DE / PDE | ปิดสิ้นวัน |
| API_POSIBU | POSIBU | ต่อสัญญาขายฝากผ่าน API (ทอง) |
| API_SD_002_SaleOrder_Deposit*, API_SD_003_*, API_SD_006_OB5*, API_SD_007_Forfeit* | SO/OB/OB5/GI + DC | ปลายทาง data interface (อธิบายใน SD) |

## เชื่อมกับโมดูลอื่น

| จาก (POS) | ไป | ผ่าน |
|---|---|---|
| POSOB (active) | OB → GI (ตัดสต็อก), AR3, RV | data interface → API_SD_003_OUB*; DC |
| POSOB5 | OB5 → GR, AR5, PV | API_SD_006_OB5*; GEN_SD_006 มีเงื่อนไขพิเศษเมื่อ `flow_refdoctype=POSOB5` |
| รับสั่งทำ / ส่งมอบสั่งทำ | SO (SO-10/17) → AR1 → RV ; OB | API_SD_002_SaleOrder_Deposit*, `_ace_t_posob17.jsp` |
| POSIB (รับซื้อคืน) | IB (PC) | `_ace_t_posinbound_retail.jsp`, API_PC_002_INB2* |
| POSIB5 | GI ริบ → GR | API_SD_007_Forfeit* (ทอง) |
| POSIBU | RV | API_POSIBU `POS_CreateRVByPOSIBU` (ทอง) |
| PDE | AR7, AP7 (FI), QR รายการนำฝาก (CO/ธนาคาร) | predefine ใน GEN_SD_008 |
| DE | QR, เปลี่ยนสถานะ RV | predefine ใน GEN_SD_007 |
| SO@GEN_SD_001 | OB (GEN_POS_002_Outbound_UPDATE) | process-graph |
| POSOB → CPOSOB → POSIV | ใบกำกับภาษี (ภาษีขายของ POS ดูรายงาน SEL100/101) | GEN_POS_004/005 |

## ผลต่อสต็อก/บัญชี

- **BP ของ POS เองไม่ได้เรียก posting หรือ predefine สร้าง GI, GR หรือ GL** (GEN_POS_001/003/006/007/008 ไม่มี predefine เลย) ผลต่อสต็อกและบัญชีจึงเกิดตอนส่ง data interface เข้า ERP
  - ขาย: OB → `FT_19_06_CreateGI_From_Outbound` (API_SD_003_OUB) หรือ GI ที่สร้างตาม flow OB
  - ลูกหนี้: DC → AR3 → RV
  - คืน: OB5 → GR/AR5/PV
- **สถานะสต็อกของบิล POS**: ฟิลด์ `status_stock` และ `depstatus` บน POSOB อัปเดตกลับด้วย `PluginControllerFacade.updatePOSOB_Stockstatus` (DC [6]) และ `UpdatePOSOB_internal_depstatus_vat` ทั้งนี้ระหว่างขายจนถึงส่ง interface สต็อกใน ERP น่าจะยังไม่ถูกตัด (อนุมาน)
- **ตรวจสต็อกตอนรับเข้า ERP**: ถ้า `F16_01_CheckStockStausByModels` หรือ serial ไม่ผ่าน OB จะค้างที่ `waitapi` (รายงาน DC-A01..A05 และ WE-A01 ใช้ตรวจ)
- **ปิดสิ้นวัน**: PDE สร้าง AR7, AP7 และ QR (นำฝาก) ส่วน DE สร้าง QR และขยับสถานะ RV ซึ่งเป็นจุดที่เงินสดหน้าร้านเข้าสู่ธนาคารหรือบัญชี (อนุมาน)
- **แต้มสมาชิก**: ข้อมูลอยู่บน POSOB (`gain_point`, `use_point`) ส่วนการ post แต้มใช้ MP (`GEN_SD_009_Memberpoint`) แต่ไม่พบว่า POS เรียก MP ตรงๆ

## รายงาน

| กลุ่ม | รายงาน |
|---|---|
| POS (8) เมนู "รายงาน POS" | POS10 รายการรับเข้า POS IB, POS11 รายการรับคืน POS IB5, POS12 รายการรับดอกเบี้ยจำนำ POS IBU, POS13 รายการขาย POS OB, POS20–23 สรุปของแต่ละตัว |
| POSR (17) | POSR10 รายละเอียดยอดขายตามจุดขาย, POSR11/12 สรุปยอดขายตามจุดขาย/วันที่, POSR13 แยกเงินรับแทน, POSR20–23 รายละเอียด/สรุปปิดสิ้นวัน, POSR24/25 ยอดรับชำระ POS เทียบปิดสิ้นวัน, POSR30 รับบัตรเครดิต, POSR31 รับเงินโอน; พิมพ์ซ้ำ: G-CPOSOB-IV-01-C, E-OB5-01/02 ใบรับคืนสินค้า, G-POSOB-16 Void, G-POSOB-20-C สำเนาใบกำกับอย่างย่อ |
| POSS (6) | POSS100/101/102 กำไรขาดทุนตามบิล (+งานสั่งทำ), POSS103 Download ข้อมูลสินค้า, POSS104 Print Barcode ป้ายสินค้า, POSS105 ราคาทอง Company Price |
| report_erp_pos (8) | POS30–33 / POS40–43 (IB, IB5, IBU, OB) |
| report_erp_pos_new (102) ค้าปลีก | DAY10–12-1 รายการปิดสิ้นวัน / ขาย POS เทียบปิดสิ้นวัน, DAY20/21 สรุป; SEL10/11 รายการขาย, SEL-C1 ยกเลิกรายการขาย, SEL12/13/22/23 บัตรเครดิต, SEL14 ขายตามโปรโมชั่น, SEL15/15-1 คะแนนสะสม, SEL16 เปลี่ยนคืน OB5, SEL17 รับบัตร, SEL18 โอนเงิน, SEL19/19-1 ตามประเภทสินค้า, SEL20/21 สรุปยอดขาย, SEL100 ภาษีขาย, SEL101 ภาษีขายประจำเดือน, BUY100 ภาษีซื้อ; SFG10/11/20 กำไรขาดทุนตามบิล; GPOS201–204 / 301–303 รายรับ-จ่าย-cashflow ประจำวัน; MTO10–27 งานสั่งทำ (รับสั่ง/รับสินค้า/ส่งมอบ/ค้าง) |
| report_erp_pos_new ทองและอื่นๆ | CON* ขายฝาก, BUY10–21 รับซื้อคืน, GS* ออมทอง, LCT10/20 สัญญาเงินกู้ → GOLD/CRM; TTN01–15 (ดีลเลอร์รถ) |
| report_erp_sd (ส่วน POS) | POS10 รายละเอียดยอดขายตาม POS, POS11–14 สรุปยอดขาย, POS15/16 บัตรเครดิต, POS17/18 สรุปปิดสิ้นวัน, POS19/21 ยอดขายเทียบปิดสิ้นวัน, POS22 บัตรเครดิต Day End, POS23 รายละเอียดใบส่งสินค้า, BT26 SellOut |
| POSG (90) | POS ทอง → `GOLD-gold-business.md` |
| เฉพาะลูกค้า | NGG-CR-01/04/05/06/10 (POS Taxinvoice) |

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น)

1. **POS ควรเป็น bounded context แยกที่ sync เข้า ERP ด้วย event หรือ API ที่ idempotent** ตอนนี้ใช้หน้าจอกดส่งด้วยมือ (`pos_datainterface.jsp`) เข้า JSP endpoint แล้วต่อด้วย DC ควรมี outbox หรือคิวพร้อมสถานะต่อบิล (ส่งแล้ว/ค้าง/ล้ม) และ retry ได้ ระบบเดิมมี `waitapi` และ `_ace_redo_*` ซึ่งเป็นเรื่องเดียวกันที่แก้แบบ manual
2. **ระบุให้ชัดว่าสต็อกถูกตัดตอนไหน**: ตอนนี้บิล POS ไม่ตัดสต็อกจนกว่าจะส่ง interface (อนุมาน) ระบบใหม่ควรเลือกเองว่าตัด ณ ขาย (real-time) หรือ batch รายวัน และมีรายงาน reconcile
3. **แยก "ค้าปลีก" กับ "ทอง" ออกจากกัน**: POSIB, POSIB5 และ POSIBU ถูกใช้เป็นขายฝาก/ไถ่ถอน/ต่อสัญญาของทอง แต่ชื่อเป็นรับเข้า POS และเงื่อนไขใน BP ใช้ POS-IB-01 ซ้ำทุกตัว ควรออกแบบ entity ของธุรกิจทองแยกต่างหาก
4. **Terminal**: ระบบเดิมใช้ 3 กลไกปนกัน (localStorage terminal id, `redposterminalmap`, `usersterminaldetail`/`redsystemterminal` + cpuid/udid/cookie) ควรเหลือ device registration เดียว ผูก outlet และ user และเพิกถอนได้
5. **ปิดสิ้นวันมี 2 แบบ** (DE และ PDE) ควรเหลือแบบเดียว ที่เทียบยอดตามวิธีชำระ แล้วสร้างรายการนำฝากและผลต่างเงินขาด/เกินด้วยกติกาที่ตั้งค่าได้
6. **อนุมัติขายจ่ายไม่ครบ** ใช้ role `staff5`/`staff6` แบบ hardcode ควรเป็นสิทธิ์ supervisor override บนเครื่อง POS
7. **ตัดของที่ไม่ใช้**: POSOBIV, POSOBIVS, POSIBIV, Posupdateoutbounddelivery และ JSP ร้านอาหารรุ่นเก่า (`WEB-INF/jsp/posfront`, `posfront2`, `posfrontbarcode`, `posfronthandheld`, `posrv`, `posrvvoid`, `foodcourtpromotion`) ซึ่งไม่พบ documenttype, เมนู หรือ BP

## ช่องว่าง/ยังไม่ยืนยัน

- ไม่ได้ query ค่าใน `btncvariable` และ `redposvariable` จึงไม่รู้ว่าบน UAT/production POS ส่งเข้า BP API ตัวไหน (`API_SD_003_OUB2` หรือ `_NEW` หรือ `_dealer`)
- ความหมายจริงของ movement type POS-OB-02/03/07 และ POS-IB-02/05/06 ไม่พบคำอธิบาย มีแค่ชื่อตัวแปร `POSOB_02` และตัวเลือก "Consignment/Sell Out" ในหน้าจอ interface
- ตารางและตรรกะในหน้า POS GUI (`customize2/posinterface`, 66 ไฟล์) อ่านเพียงชื่อไฟล์และบางส่วน ไม่ได้ไล่การคำนวณราคาและโปรใน JS
- เอกสาร POS ทุกตัวใน UAT มีแถวน้อยมาก (POSOB 5, POSIB 5, ตัวอื่น 0) จึงยังไม่เห็น flow ทำงานจริงครบ
- quirk ที่พบ:
  - GEN_POS_003 [7] Void เขียน dest เป็น `POSOB(cancel)`
  - GEN_POS_007 และ 008 ใช้ src `POSIB([INITIAL])`
  - ทั้ง 3 BP ฝั่ง IB ใช้เงื่อนไข POS-IB-01 ซ้ำ
- ไม่ได้อ่านเงื่อนไขภายใน predefine สร้าง AR7 และ AP7 จาก PDE ว่าเป็นเงินขาดหรือเกิน
- รายละเอียด POS ทอง (POSG, ฟอร์ม ggw, posgoldgui, ขายฝาก/ออม) อยู่ที่ GOLD ไม่ได้ครอบคลุมในไฟล์นี้
