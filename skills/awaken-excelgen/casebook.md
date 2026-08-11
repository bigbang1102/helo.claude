# Casebook — Excel gen (red ERP)

> สะสมความรู้ต่อเอกสาร · แปลงเสร็จทุกครั้งให้ append 1 แถวลงตาราง "เอกสารที่ทำแล้ว" + จด quirk ที่เจอ
> อ่านไฟล์นี้ก่อนเริ่มงานทุกครั้ง (Step 0 ของ [[awaken-excelgen]])

---

## เอกสารที่ทำแล้ว

| เอกสาร | module | BDNAME | items | สถานะ | quirk เด่น |
|---|---|---|---|---|---|
| `T-AD-Lead` | lead.lead | `LD` | Materialitem, Tradeitem, Activitystatusitem | ✅ ต้นแบบ (ทีมทำไว้ก่อน) | ใช้เป็นไฟล์อ้างอิงหลัก — โครงสร้าง new-style ครบทุก sheet |
| `T-AD-ContactActivity` | contactactivity | `CAC` | AttachItem (ตัวเดียว) | ✅ 2026-07-21 gen+deploy · 2026-07-22 เพิ่ม readonly+Form | readonly=flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno |
| `T-Formintent` (ใบเจตจำนง) | formintent.formintent | `CJ` | attachItem (ตัวเดียว) | 🟡 2026-07-21 แปลงเสร็จ รอ gen | **offset ไม่เหมือนไฟล์อื่น** · สูตร c31 มีถึงแถว 39 ต้องเติมเอง (ดูด้านล่าง) |

| `T-Formloan` (ใบขอใช้บริการนิติกรรมและสินเชื่อ) | formloan.formloan | `CA` | attachItem (ตัวเดียว) | 🟡 2026-07-21 แปลงเสร็จ รอ gen | **spec เหมือน Formintent 100%** — ใช้ `convert2.ps1` รันรอบเดียวจบ |
| `T-POS-POSDayend2` | posdayend.posdayend | `PDE` | 11 items | 🟡 2026-07-22 แปลงเสร็จ รอ gen | ใช้ NPOI โดยไม่เปิด Excel COM · 54 master fields (เพิ่ม businessentity) · adv=std+36, constrain=std−1, formula=std−2 · set_display 4 บล็อก |
| `T-AC-InputTax` (รายงานภาษีซื้อ) | inputtax.inputtax | `ITX` | InputtaxItem (คงลำดับเดิม) | 🟡 2026-07-23 แปลงเสร็จ รอ gen | Header 22 field · เพิ่ม businessentity · advance=std+23 และ constrain/formula/other=std · readonly ผ่าน displayattributeconf |

| `T-FI-ARSubLedgerUpdate` | arsubledgerupdate | `ARU` | GLAccountItem (10 fields, คงเดิม) | 🟡 2026-07-29 แปลงเสร็จ รอ gen | offset adv=std+22, field-subtab col H, dual alias ARU/arsubledgerupdate, constrain/formula ว่างหมด |
| `T-FI-APSubLedgerUpdate` | apsubledgerupdate | `APU` | GLAccountItem (10 fields, คงเดิม) | ✅ 2026-07-29 แปลง+gen+deploy | โครงสร้างเหมือน ARU ทุกอย่าง, dual alias APU/apsubledgerupdate, caption businesspartner="ชื่อเจ้าหนี้", **WildFly cache webinterface.xml — ก็อปไฟล์เฉยๆ ไม่พอ ต้อง redeploy** |
| `T-CO-BankStatement` | bankstatement | `BST` | BankStatementItem (23 fields, rows 69-93) | ✅ 2026-07-29 แปลง+gen+deploy · 2026-07-30 fix item bdname mismatch (chkTxType≠requestname) | offset adv=std+28, field-subtab col H, 9 fields (เพิ่ม businessentity+document_category), dual alias BST/bankstatement, set_display ครบ 4 บล็อค, **ดูเคส BST ด้านล่างสำหรับบทเรียนสำคัญ** |
| `T-CO-GLTxCostCenter` (ใบปรับปรุงศูนย์ต้นทุน) | gltxcostcenter | `GLC` | GLAccountItem, AttachItem | ✅ 2026-07-29 gen · 2026-07-30 fix item bdname mismatch (chkTxType≠requestname) | offset adv=std+32, readonly=init_type,parent_refdoctype,parent_refdocno (flow_ref อยู่แท็บ 2 ไม่ใช่แท็บ 12) |
| `M-CO-BankreconcileConfig` (config, ไม่ใช่ transaction) | bankreconcileconfig | `Bankreconcileconfig` (ใช้ชื่อเต็ม ไม่ใช่ตัวย่อ!) | GlItem, TransferItem, MatchsearchItem, ReceivemethodItem, PaymentmethodItem (5 items) | ✅ 2026-07-30 gen+deploy สำเร็จหลังกู้ WildFly boot failure | **⛔⛔ เคสวิกฤต — ดู "WORK-ORDER: BankreconcileConfig" ด้านล่าง** BDNAME หาไม่เจอใน DB (เอกสาร config ใหม่ ไม่เคยมี txtype จริง) ต้องถามเครื่อง 172/ผู้ใช้เอง, key field=`code` (ไม่ใช่ txno), `#sk#`/`#user-key#`/`#findBy#` ตั้งผิดเป็น `Businessentity` ทำ generator พังทั้ง 4 ไฟล์ (Models/ModelsImpl/DAO/FacadeEJB) → WildFly boot ไม่ผ่าน 20+ service ล้ม |

| `suninquiry` (ใบสอบถามข้อมูลลูกค้า/Lead inquiry) | suninquiry.suninquiry | `SIQ` | ไม่มี item (master-only) | ✅ 2026-07-31 แปลงเสร็จ รอ gen | offset adv=std+36, constrain=std−1, other=std+0, formula=std−2, field-subtab=**col M** (ไม่ใช่ H) · เพิ่ม field ใหม่ 3 ตัว (businessentity/movementtype/document_category ทั้งหมด Reference คัดลอก type/ref จาก SLU เป๊ะ) · **spec ไม่มีแท็บ "7.ข้อมูลผู้ใช้" เลย** (ผิดปกติจากทุกเอกสารก่อนหน้า — ทำตาม spec ตรงๆ ไม่เติมเอง) · `createtime` เป็น field จริงที่มีอยู่แล้ว (ไม่ใช่ default-field) ย้ายเข้า ***12.ข้อมูลภายใน→ข้อมูลอื่น พร้อม suffix TXTYPE · `note` suffix REMARK · `document_category` suffix TXDATE/TXNO/STATUS/REFDOCNO/REFDOCDATE · set_display 2 บล็อค (readonly FIELDLIST=createtime เท่านั้น + extend-master ข้อมูลภายใน) · **เจอบั๊ก 2 จุดระหว่างทำ ดูด้านล่าง** |

**ยังไม่ได้แปลง**: เหลืออีก ~89 ไฟล์ใน `Transaction\` (ทำแล้ว 16 จาก 105)

---

## 🚧 WORK-ORDER: T-POS-POSOutbounddelivery (POS OB) — BDNAME `POSOB` (2026-07-22 เริ่มวิเคราะห์)

**เอกสารใหญ่มาก (~10× ตระกูลเดิม)** · standard_usecase 944 แถว · advance 1173 แถว · module `posoutbounddelivery`

### offset (verified จาก .Formula)
`adv = std+36` · `constrain = std−1` · `formula = std−2` · `other = std+0`
⚠️ **`#field-subtab#` (adv c31) = `standard_usecase!M<r>` — col M (13) ไม่ใช่ col H!** (ต่างจากตระกูล Formintent) · master field-header ที่ adv R43, field แรก R44=std8

### 8 item blocks (adv row / #datakey-name#)
MaterialItem(153) · PromotionItem(231) · InvoiceItem(288) · SerialNumberItem(348) · PaymentItem(707) · ReturnPaymentItem(767) · ExpenseItem(946) · AttachItem(1006)

### target master 8 แท็บ (จาก spec sheet "POS OB")
1.ข้อมูลหลัก(ประเภทรายการ/การมอบหมาย/รายละเอียดเอกสาร) · 3.ข้อมูลคู่ค้า(ข้อมูลคู่ค้า/ตามใบกำกับภาษี) · 5.มูลค่า(ตามสกุลเงิน/ค่าใช้จ่าย) · 7.ข้อมูลผู้ใช้ · ***8.รายการส่งเสริมการขาย(3 subtab) · ***9.รายละเอียดPOS · ***10.ราคาทอง · ***12.ข้อมูลภายใน(ข้อมูลอ้างอิง/ข้อมูลอื่น)
default: txdate/refdocno/refdocdate/txno/status→document_category · REMARK→รายละเอียดเอกสาร · txtype→ข้อมูลอื่น

### ตัวช่วย (ผู้ใช้ชี้ให้)
`new_Transaction\T-FI-AR-newtab_prae.xls` = เอกสารใหญ่ new-style เสร็จแล้ว (adv 2084, ~18 item, set_display 215 แถว BDNAME AR1-AR7) = **แม่แบบ item + set_display**
`new_Transaction\T-FI-PurchaseTaxInvoice - Copy.xls` = ตัวช่วยที่ 2

### สถานะ 2026-07-22: **master reorder + set_display เสร็จ + verify สะอาด (#REF!=0)**
- spec จริง = `ERP_POS_OB_ChangeOB_FieldLayout_v1.xlsx` (sheet "Header OB" + "Item — <X>") · ตัวแรก (เรียงฟิลด์_V2) หยาบ/มั่ว ทิ้ง
- master 89 field เรียง 8 แท็บ/15 subtab (offset adv=std+36, con=std−1, frm=std−2, **subtab=col M(13)**) · default: currency→TXTYPE/TXNO/TXDATE/TXSTATUS · depstatus→REMARK · dayend_status→REFDOCNO/REFDOCDATE
- **มี merged cell ในคอลัมน์ noise (std 8-18) — ClearContents ตาย** → อย่า clear คอลัมน์ที่ adv ไม่อ้าง (adv ใช้แค่ A-G,M)
- **เจอสูตร adv c20 พังเดิมในเทมเพลต** 1 จุด (`formula!#REF!`) → ซ่อมชี้ `formula!$J<r−38>`
- set_display 4 บล็อค (133 cell) BDNAME POSOB · 8 item DeleteItemForm + Reference→Code · readonly 10 field · optionconf ***11/***12
- mechanic: snapshot(std A-G,M + con D/J + oth B/C + frm J + adv c30 desc keyed by fieldname) → clear → เขียนตาม target order · adv auto-update จาก std
- **item subtab (col M) ตั้งครบ 130 field ทั้ง 8 item** (parse posob_items.txt เป็น data, ASCII code only — Thai literal ในโค้ดทำ parser พัง!) · **ตั้ง col M แต่ไม่ reorder field → subtab อาจ fragment** (เช่น storagelocation ของ MaterialItem โผล่หลัง รายละเอียดสินค้า) → รอ gen พิสูจน์ว่า renderer group by subtab ไหม (ถ้า fragment ค่อย reorder item block)
- **#REF! = 0 ทั้ง advance 1173 แถว** · sheets ครบ 9 · caption source ตรง spec แล้ว (document_category="ประเภทงานเอกสาร") ไม่ต้องแก้
- ⛔ **2 spec ขัดกัน!** `เรียงฟิลด์_V2_grid_POS_v1` (spec 1, Google Sheet) vs `ERP_POS_OB_ChangeOB_FieldLayout_v1` (spec 2) เรียง master ต่างกันมาก → **user ยืนยันใช้ spec 1** (businessentity ขึ้นก่อน)
  - spec 1 master: businessentity(#1) → movementtype → document_category[+TXDATE/REFDOCNO/REFDOCDATE/TXNO/STATUS] · REMARK→status_stock · TXTYPE→external_refdocdate · 8 แท็บ (ข้อมูลผู้ใช้=tab7 ไม่ ***) · 4 *** tab (ส่งเสริม/รายละเอียดPOS/ราคาทอง/ภายใน)
  - **5 NEW field** ที่ต้อง add (spec1 มี, source ไม่มี): businessentity(Ref), init_type(Select:String/`NO,N\|YES,Y`), points_this_bill(int), rebate_list(Ref/rebate), businesspartner_signature(Upload — เดา, ไม่มีตัวอย่างยืนยัน) · type ดูจากตัวอย่าง AR/PurchaseTaxInvoice
  - mechanic redo: snapshot master จาก **source ต้นฉบับ** (ได้ field ครบ) + เพิ่ม NEW จาก newfields.tsv → เขียนลงไฟล์ปัจจุบัน (item col M ไม่หาย เพราะ reorder แตะแค่ std 8-115) · item (grid+col M) ใช้ spec 2 detailed เหมือนเดิม
  - set_display blocks 1/2 (item) = spec 2 · blocks 3/4 (readonly+optionconf) = spec 1 (readonly มี init_type · optionconf 4 tab)
- **สถานะ: GEN-READY (spec 1)** — 92 field · #REF!=0 · verify PASS · ไฟล์: `new_Transaction\T-POS-POSOutbounddelivery.xls`
- ⚠️ หลัง gen: เช็ค `businessdocumentextend\posoutbounddelivery\*.xml` บน 172 read-only + admin Show (root cause Formloan) · ทาง A = gen แล้วดู item-form fragment ไหม

### 2026-07-23 — เพิ่ม BDNAME `POSOB5` เข้า `set_display` (สำเนา POSOB ทั้งหมด)

- คำสั่ง user: POSOB5 ใช้ layout เหมือน POSOB ทุกอย่าง — ให้เพิ่ม BDNAME เข้าไปใน `set_display` โดยไม่ต้องแก้ master/item อื่นเลย (แก้เฉพาะ `set_display`)
- **หมายเหตุ concurrency**: ช่วงนี้ Codex ทำงานอยู่กับไฟล์คนละไฟล์ (`T-POS-changePOSOutbounddelivery.xls`, ~113KB) ส่วนงานนี้แก้ที่ `new_Transaction\T-POS-POSOutbounddelivery.xls` (~2.5MB) ตัวเต็ม — คนละไฟล์กัน ไม่ชนกัน แต่ **ควรถาม user ก่อนเสมอว่า Codex กำลังแตะไฟล์เดียวกันอยู่ตอนนี้ไหม** ก่อนเปิดไฟล์ excel-gen ที่ทำงานคู่กันแบบนี้
- backup ไว้ก่อนแก้: scratchpad `T-POS-POSOutbounddelivery.backup-before-posob5.xls`
- ยืนยันรูปแบบ multi-BDNAME จาก `T-FI-AR-newtab_prae.xls` ก่อนลงมือ (AR1-AR7 ใช้ `#delete-bdname-list#` เป็น comma-separated list ครบทุกชื่อ, แต่ละ BDNAME มีแถวข้อมูลของตัวเองแยกกัน) — เป็น pattern เดียวกับที่ต้องทำกับ POSOB5
- วิธีทำ: insert แถวใหม่ต่อท้ายกลุ่ม POSOB เดิมในแต่ละบล็อก (ไม่แก้ทับ) แล้วคัดลอกทุกคอลัมน์จาก POSOB มาเป็น POSOB5 (เปลี่ยนแค่คอลัมน์ BDNAME) + อัปเดต `#delete-bdname-list#` ทั้ง 4 บล็อกเป็น `POSOB,POSOB5`
- ผลลัพธ์: `set_display` จาก 44 แถว → 66 แถว (เพิ่ม 22 = 1+16+1+4 ตามจำนวนแถว POSOB เดิมในแต่ละบล็อก) — block1 (wfdisplayitemdisplaytab) +1, block2 (wfdisplayitemsubtab) +16, block3 (wfdisplay_displayattributeconf) +1, block4 (wfdisplay_displayoptionconf) +4
- verify: spot-check ทุกคอลัมน์ระหว่างแถว POSOB ต้นฉบับกับ POSOB5 ที่ insert ใหม่ ตรงกันหมด (ต่างแค่ col BDNAME) + เช็ค `advance_usecase` ยัง `#REF!=0` ทั้ง 1,173 แถวหลังแก้ (set_display เป็น literal ล้วน ไม่ใช่สูตร ไม่กระทบ sheet อื่น)
- **สถานะ: POSOB5 เพิ่มใน set_display เสร็จแล้ว รอ gen** (ไฟล์เดียวกับ POSOB ที่ status GEN-READY อยู่ก่อนหน้า)

---

## 🧩 ตระกูล "ฟอร์มเปล่า + AttachItem" — ใช้สคริปต์เดียวได้

`T-Formintent` · `T-Formloan` (และน่าจะมีอีก) — **ไฟล์ต้นฉบับขนาดเท่ากันเป๊ะ 284,160 bytes = แม่แบบเดียวกัน**

| เหมือนกันทุกอย่าง | ค่า |
|---|---|
| master fields เดิม | 10 ตัว (cus_code … role_owner) |
| offset | adv=std+22 · constrain=std−1 · formula=std−2 · other=std+0 |
| c31 มีสูตรถึงแถว | 39 (ต้องเติม 40–42) |
| item | `attachItem` → attachfile, description |
| spec ปลายทาง | 13 field, 2 tab (ข้อมูลหลัก + ***ข้อมูลภายใน), 3 subtab |

**เจอไฟล์ 284,160 bytes ใน `Transaction\` = ใช้สูตรเดียวกันได้เลย** แต่ **ยังต้องรัน offset guard เสมอ** (ดู `convert2.ps1` — throw ถ้า `adv c7/c8/c20` ไม่ตรง)

`convert2.ps1 -Target <path> [-Bdname XX]` ทำครบในรอบเดียว: reset+เขียน std · constrain/other · adv literals · เติม c31 เท่าจำนวน field จริง · สร้าง set_display + Sheet1 · print post-check

### ⚠️ `#new-line#` — ตระกูลนี้ต้องใส่ที่ `exists_txno` (บั๊กจริง 2026-07-21)
spec ข้อมูลอ้างอิง: **บรรทัด1 = flow_refdoctype, flow_refdocno (2 field)** · **บรรทัด2 = exists_txno, parent_role_owner, role_owner (3 field)**
ระบบ auto-wrap ที่ ~4 field/บรรทัด → ถ้าไม่ใส่ `#new-line#` จะได้ 4+2 (flow/flow/exists/parent บรรทัดเดียว, role+txType บรรทัดถัดไป) **ไม่ตรง spec**
→ ต้องใส่ **`#new-line# = true`** (adv col 22, เป็น **literal** ไม่ใช่สูตร · ค่า `true` ตัวเล็ก · DB คอลัมน์ `add_newline`) ที่ **`exists_txno`**
บังคับให้ขึ้นบรรทัด 2 = `exists_txno | parent_role_owner | role_owner | [ประเภทเอกสาร]` ตรง spec
**ใส่ใน `adv.tsv` (`40 22 true`) แล้ว** → convert2 รอบหน้าได้เลย · Formintent+Formloan แก้ย้อนหลังแล้ว
**การอ่าน spec**: บรรทัด spec ที่ field แรกไม่ใช่ตัวเริ่ม subtab และ auto-wrap จะไม่ break ตรงนั้น → ต้องมาร์ค `#new-line#` เอง

### ⛔⛔ ROOT CAUSE จริง "field หน้าข้อมูลภายในไม่แสดง" (Formloan 2026-07-22) — 3 เรื่อง
เคส Formloan: จอแสดง ข้อมูลอ้างอิง แค่ 4 (flow/flow/exists/txType) role_owner+parent_role_owner หาย
ผมสืบผิดทาง — ไล่ DB 137 + ไฟล์ 233 (ครบหมด) แล้วสรุปผิดว่า "deploy เก่า" **แต่ user เจอเองว่าต้นเหตุคือ 3 เรื่องนี้**:

**1. config การแสดง field อยู่ที่เครื่อง gen (172) และไฟล์ read-only**
จออ่าน field-display จาก `businessdocumentextend\<module>\<Doc>.xml` บน **192.168.24.172**
(`D:\red\jboss3\server\product\deploy\red.ear\conf\red\workflow\businessdocumentextend\formloan\Formloan.xml`)
ไฟล์ **read-only** → gen ทับไม่ได้ → ค้างของเก่า → **จอไม่เปลี่ยนแม้ DB 137 + ไฟล์ 233 ถูกครบ** (ผมไล่ผิดเครื่องทั้งเซสชัน)
แก้: เอา read-only ออก (2 ที่บน 172) + ตั้ง field เป็น **Show** ที่ admin `http://192.168.24.172:8080/admin/control/` → จัดการ Business Document → **Bussiness Document Management** → เลือกเอกสาร → ตั้ง Not Use/Hide/**Show**

**2. `wfdisplayitemsubtab` ITEM_TABNAME ต้อง `DeleteItemForm<X>` (Form ไม่ใช่ From)**
sd.tsv เดิมเขียน `DeleteItemFromAttachItem` (From) ผิด → user แก้ DB From→Form หมดแล้ว · **sd.tsv แก้แล้ว**

**3. set_display ต้องมีบล็อค `wfdisplay_displayattributeconf`** — field หน้าข้อมูลภายในตั้ง readonly ทุกตัว
`<BDNAME> | master | readonly | flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner`
**sd.tsv เพิ่มบล็อคนี้แล้ว** (user เพิ่มใน T-Formloan.xls เองแล้ว — อย่าไปทับ)

**บทเรียน: field หน้าข้อมูลภายในไม่แสดง → เช็คไฟล์ businessdocumentextend บนเครื่อง gen (172) + read-only + admin Show ก่อน** อย่าเสียเวลาไล่ DB/ไฟล์ปลายทาง
ที่มีใน `new_Transaction\` แล้ว (ทีมอื่นทำ): `T-AD-Lead`, `T-MM-SerialnumberUpdate`, `T-PC-PO`, `T-PC-PR-OG-1`, `T-SD-Quotation_fixed_1_fixed`, `T-SD-Saleorder-test1`, `T-SUN-Form`

---

## BDNAME ที่รู้แล้ว

**ไม่มีสูตรตายตัว — ปนกันทั้งย่อและเต็ม ต้องถามหรือดูจากช่อง "ประเภทเอกสาร" ในจอ**

| เอกสาร | BDNAME |
|---|---|
| Lead | `LD` |
| ContactActivity | `CAC` |
| Formintent (ใบเจตจำนง) | `CJ` |
| Formloan (ใบขอใช้บริการนิติกรรมและสินเชื่อ) | `CA` |
| PO | `PO` |
| PR / PRI | `PR` / `PRI` |
| Quotation | `quotation` |
| GRAssets (grassets) | `ASP` |
| SerialnumberUpdate | (เว้นว่างใน set_display) |

จากตาราง `wfdisplayitemdisplaytab` ยังเห็น: `AP1-7`, `AR1-7`, `DE`, `GI`, `GL`, `GLTX`, `OB`, `OB5`, `PV`, `RV`, `SO`, `employee`

---

## เคส: T-AD-ContactActivity (2026-07-21)

### สิ่งที่แปลง
- **จัด tab ใหม่**: ข้อมูลทั่วไป/ข้อมูลการสื่อสาร/รายละเอียดการติดต่อ → **ข้อมูลหลัก + ข้อมูลผู้ใช้ + ข้อมูลภายใน**
- **subtab**: ประเภทรายการ · ข้อมูลการสื่อสาร · รายละเอียดการติดต่อ · ข้อมูลผู้ใช้ · ข้อมูลอ้างอิง
- **เพิ่ม field ใหม่** `businessentity` (นิติบุคคล) บนสุด — ไม่มีในไฟล์เดิม
- **`#default-field#`**: `document_category` ← TXDATE,TXNO,STATUS,REFDOCNO,REFDOCDATE · `next_step` ← REMARK · `parent_refdocno` ← TXTYPE
- **`#is-config-field#` = TRUE**: `businessentity`, `movementtype` (ตามที่ user สั่ง)
- **Item AttachItem** เรียงใหม่: attachfiletype → attachfilegroup → attachfile → description
- รวม 47 field (เดิม 46 + businessentity)

### ผลตรวจ (compare old vs new ทีละ field)
```
OLD fields=50   NEW fields=51
fields หาย: (ไม่มี)   ·   fields เพิ่ม: businessentity
marker ต่าง: (ไม่มี) — require/svc/report/class/module-ref/calculate/description ตามไปครบ
```

### quirk ที่เจอ
1. **spec ไม่มีบล็อค "ข้อมูลอื่น"** → ลืมวาง `TXTYPE` → หลัง gen มี **แท็บ "เอกสาร" เกินมา 1 แท็บ**
   แก้โดยใส่ `:SUFFIX:TXTYPE` ที่ `parent_refdocno` (เลียนแบบ Lead)
2. **สูตร `#field-subtab#` (adv c31) มีถึงแถว 89 เท่านั้น** — พอเพิ่ม field เป็น 47 ตัวจนใช้แถว 90 ต้องเติม `=standard_usecase!H54` เอง
3. **แท็บ item ไม่แสดง** — ไม่ใช่ความผิดของงานแปลง (ดูหัวข้อถัดไป)

---

## เคส: T-Formintent (2026-07-21)

### ⛔ บทเรียนใหญ่ที่สุด — **offset ของแต่ละไฟล์ไม่เหมือนกัน ห้ามใช้ค่าจากเคสก่อน**

| ไฟล์ | master std rows | adv | constrain | formula | other | item std |
|---|---|---|---|---|---|---|
| `T-AD-ContactActivity` | 8–53 | std+36 | std+0 | std+0 | std+0 | 96–99 |
| `T-Formintent` | 8–67 | **std+22** | **std−1** | **std−2** | std+0 | 71–72 |

**วิธีหา offset ที่ถูกต้อง**: อ่าน `.Formula` (ไม่ใช่ `.Text`) ของ advance แถวแรกแล้วดูว่ามันชี้ไปแถวไหน
`c7 = IF(constrain!$D7=…)` · `c20 = IF(formula!$J6=…)` · `c8 = IF(other!B8=…)` → ได้ offset ครบทุกแผ่นในบรรทัดเดียว

### สิ่งที่แปลง
- 10 field เดิม → **13 field** (เพิ่ม `businessentity` `movementtype` `document_category` ก็อป definition จาก CAC ครบทุกแผ่น)
- tab: ข้อมูลเอกสาร/ข้อมูลอ้างอิง → **ข้อมูลหลัก (General) + ***ข้อมูลภายใน (Internal)**
- subtab: ประเภทรายการ · รายละเอียดเอกสาร · ข้อมูลอ้างอิง
- `#default-field#`: `document_category` ← TXDATE,TXNO,STATUS,REFDOCNO,REFDOCDATE · `description` ← REMARK · `role_owner` ← **TXTYPE**
- `#is-config-field#` TRUE: `businessentity`, `movementtype`
- item `attachItem` (attachfile → description) **ลำดับตรง spec อยู่แล้ว ไม่ต้องแก้**
- สร้าง `set_display` (BDNAME=`CJ`) + `Sheet1`

### quirk
1. **สูตร `#field-subtab#` (adv c31) มีถึงแถว 39 เท่านั้น** (ไฟล์เดิมมี 10 field) — เพิ่มเป็น 13 field ต้องเติม `=standard_usecase!H<r−22>` ให้แถว 40–42 เอง
   **ตรวจเจอเพราะ verify หลังแปลง** — คอลัมน์อื่น (c1–c21, c30) มีสูตรครบถึงแถว 89 มีแต่ c31 ที่ขาด → อย่าเชื่อว่าสูตรทุกคอลัมน์ยาวเท่ากัน
2. เติมสูตร c31 ยาวเกินจำนวน field จริง → แถวว่างโชว์ `0` ต้อง `ClearContents` แถวที่ไม่ได้ใช้
3. **⛔ `#is-config-field#` ไม่ลง DB เพราะเขียนเป็นสูตร** — ผมเขียน `.Formula='=TRUE'` ตามที่ skill เคยระบุผิด → `info_icon` ใน `wfdisplay_displaymasterconf` **ว่างหมด** ปุ่ม ⓘ ไม่ขึ้น
   เทียบ CAC: `info_icon=[true]` ครบ 3 ตัวแรก · formintent: `[]` ทั้งหมด
   **ต้องใช้ `.Value2 = $true`** ให้ `.Formula` อ่านได้เป็น `TRUE` (ไม่มี `=`) เหมือนต้นแบบ Lead/CAC → แก้ SKILL.md แล้ว
4. **caption ผิดเพราะก็อปจากเคสก่อนแทนที่จะอ่าน spec** — `document_category` ใน CAC = "ประเภทงานเอกสาร" แต่ spec Formintent เขียน **"ประเภทรายการย่อย"**
   caption **ไม่ได้อยู่ใน DB** อยู่ใน `webinterface.xml` (`fieldcaption=`) และมี **2 ไฟล์** (ตัวหลัก + `quick\`)
   → เวลาก็อป definition field จากเอกสารอื่น ให้ก็อปแค่ `ชนิดข้อมูล/ref/marker` ส่วน **caption ต้องอ่านจาก spec เสมอ**
5. **BDNAME หาจาก DB ไม่ได้** — `wfdisplay_displaymasterconf` มี module `formintent` แล้ว (เคย gen) แต่ `wfdisplayitemdisplaytab` ไม่มีแถวเลย → ต้องถาม user (คำตอบ: `CJ`)
   วิธีเช็คว่า BDNAME ชนของคนอื่นไหม: `SELECT DISTINCT bdname FROM wfdisplayitemdisplaytab` ก่อนใส่ `#delete-bdname-list#`

---

## 🐛 บั๊ก UI: แท็บ item ไม่แสดง (`no-footer-tab`)

**อาการ**: header เปลี่ยนถูกทุกอย่าง แต่พื้นที่แท็บ item ด้านล่างว่างเปล่า

**ต้นเหตุ** — `red.war\WEB-INF\jsp\util\display\header_master.jsp:4139-4146`
```js
var earlyFtList = d.getElementById('allFooterTabList');
if (earlyFtList && earlyFtList.querySelectorAll('td[onclick*="setSwapActiveTab"]').length === 0) {
  d.body.classList.add('no-footer-tab');
  var ftDivs = d.querySelectorAll('[id$="_footerTabDiv"]');
  for (var fi = 0; fi < ftDivs.length; fi++) ftDivs[fi].style.display = 'none';
}
```
`allFooterTabList` ถูกเรนเดอร์ว่างจาก `maincontroller.jsp:1643` แล้วให้ JS เติมปุ่มแท็บทีหลัง —
ถ้าไม่มีปุ่มถูกเติมเลย โค้ดนี้จะสรุปว่า "หน้านี้ไม่มีแท็บล่าง" แล้วซ่อน `_footerTabDiv` ทั้งหมด
→ nitobi grid ข้างในถูกสร้างสำเร็จ (`initGrid Success`) แต่วัดขนาดตอนถูกซ่อนได้ `width:0 height:0` ค้าง

**อีกจุดที่ใส่ class เดียวกัน**: `header_master.jsp` ~5475 (ใน `updateTabActive`) — ต้องแก้ทั้งคู่

**patch ที่เสนอ** (user นำไปแก้แล้วได้ผล): เพิ่มเงื่อนไขว่าถ้ามี grid ของ item อยู่จริงอย่าใส่ `no-footer-tab`
```js
var ftGrids = d.querySelectorAll('[id$="_footerTabDiv"] div[id^="gridDeleteItemForm"]');
if (ftBtnCount === 0 && ftGrids.length === 0) { /* ซ่อนตามเดิม */ }
else if (ftBtnCount === 0 && ftGrids.length > 0) { /* เปิดโชว์ item area เลย */ }
```

**พิสูจน์ได้ด้วย console** (ปลดซ่อนสดๆ แล้วตารางโผล่ครบ):
```js
f.d.body.classList.remove('no-footer-tab');
ftDiv.style.cssText += ';display:block !important;visibility:visible !important;height:auto !important;';
grid.style.width = '1228px';  // nitobi จำขนาดตอนซ่อนไว้ ต้อง set เอง
```

**ตารางที่ตรวจแล้วไม่ใช่สาเหตุ — อย่าไล่ซ้ำ**
`wfdisplayitemdisplaytab` (LD/ASP ไม่มีแถวแต่แสดงได้ · ใส่แถว CAC แล้วก็ยังไม่ขึ้น) · `wfdisplayitemsubtab` (0 แถวทั้ง DB) · `wfdisplayitemmode` (20 แถวทั้ง DB, LD/ASP ไม่มี) · `wfdisplay_displaytabconf` (register ครบแล้ว) · `displayoptionconf` / `displayattributeconf` (0 แถว)

---

## Module patterns

### แท็บมาตรฐาน new-style (จาก Lead + ContactActivity)
```
1. ข้อมูลหลัก      (General / Communicate / Contact / Target_Data …)
7. ข้อมูลผู้ใช้     (User info)   ← user_owner, role_owner, createby, createtime, user_destination, role_destination
***12. ข้อมูลภายใน (internal)     ← flow_refdoctype, flow_refdocno, parent_refdoctype, parent_refdocno
                                     subtab = ข้อมูลอ้างอิง · `***` = extend-master
```

### field ชุดมาตรฐานที่ย้ายเข้า tab เฉพาะเสมอ
- **ข้อมูลผู้ใช้**: `user_owner, role_owner, createby, createtime, user_destination, role_destination`
- **ข้อมูลภายใน / ข้อมูลอ้างอิง**: `flow_refdoctype, flow_refdocno, parent_refdoctype, parent_refdocno`
- **ประเภทรายการ (subtab แรกของข้อมูลหลัก)**: `businessentity, movementtype, document_category`

### default-field 7 ตัว — ที่วางบ่อย
| default-field | มักแปะกับ |
|---|---|
| TXDATE, TXNO, STATUS, REFDOCNO, REFDOCDATE | `document_category` |
| REMARK | field สุดท้ายของ subtab รายละเอียด (Lead=`employee` · CAC=`next_step`) |
| TXTYPE | `parent_refdocno` (ตัวสุดท้ายของข้อมูลอ้างอิง) |

### AttachItem
- ระบบมีโค้ดจัดการแยก: `EBAGrid.jsp` (`btn_add_attach`, `saveUploadAttachItem`), `ebaUpdateUpload.jsp` (insert เข้า `<req><req>attachitem` ตรงๆ)
- แท็บ `Attachment` ที่ panel ขวาเป็น**ตัวอัปโหลดไฟล์ทั่วไป** ไม่ได้แสดง 4 field ของ AttachItem → ใช้แทนกันไม่ได้
- เอกสารที่ระบุ AttachItem ใน `wfdisplayitemdisplaytab` แล้วแสดงได้: `PR`, `PRI`, `DE`, `GI`, `GL`, `AR1-7`, `OB`, `RV`, `SO`

---

## เอกสารที่ใช้เทียบได้ (reference)

| เอกสาร | ใช้ดูอะไร |
|---|---|
| `T-AD-Lead` | โครงสร้าง new-style ครบทุก sheet · set_display 4 บล็อค · Sheet1 21 คอลัมน์ |
| `grassets` (ASP) | เอกสารที่มี item หลายตัวรวม AttachItem · master 7 page |
| `PR` / `PRI` | ตัวอย่าง `wfdisplayitemdisplaytab` ที่ระบุ AttachItem แล้วแสดงได้ |

---

## เคส: T-POS-POSDayend2 (POS DayEnd, 2026-07-22)

- BDNAME: `PDE` · module: `posdayend.posdayend`
- layout: sheet `Dayend` ใน `เรียงฟิลด์_V2_grid_POS_v1 .xlsx`
- master: 53 field เดิม → 54 field (เพิ่ม `businessentity`) · default-field ครบ 7 ตัว
- offset verified: advance=standard+36 · constrain=standard−1 · formula=standard−2 · other=standard · field-subtab ใช้ standard col M
- items เดิม 11 ชุด ไม่เรียงใหม่ · สร้าง `set_display` ครบ 4 บล็อกและ `Sheet1` 21 คอลัมน์
- วิธีเขียน: NPOI 2.4.1 อ่าน/เขียน BIFF `.xls` โดยตรง ไม่เปิด Excel COM จึงทำคู่ขนานกับงาน POS OB ได้
- verify: สูตร 19,628 เซลล์คงเดิม · `#REF!` baseline 74 สูตรไม่เพิ่ม · marker ราย field ตรงต้นฉบับ · NPOI และ xlrd เปิดไฟล์ผลลัพธ์ได้
- correction 2026-07-22: การต่อ `DeleteItemForm` + item name ใน PowerShell ต้องครอบวงเล็บ มิฉะนั้นถูกแยกเป็น 2 คอลัมน์และ gen ทิ้งทั้งบล็อก `set_display`; item block ต้องใช้ metadata slot จริง (AttachItem อยู่ slot 15 มี `none` คั่น) ห้ามใช้ลำดับที่บีบแล้ว
- correction 2026-07-22: ต้นฉบับมี external link หลงที่ `other!A155` ไป `[T-PC-PR.xls]standard_usecase!A151`; แก้ตามลำดับข้างเคียงเป็น local `standard_usecase!A156` แล้ว external links เหลือ 0
- correction 2026-07-22: หลัง reorder ต้อง recalc cached formula ของ master ทั้งช่วง standard rows 8–102 รวมแถวสำรอง ไม่ใช่เฉพาะ 54 field ที่ใช้งาน มิฉะนั้น redTools อ่าน cached field เก่าใน advance rows 98+ แล้วแจ้ง Field Duplicate
- correction 2026-07-23 (ระบบใหม่): static readonly ให้ใช้ `wfdisplay_displayattributeconf` เป็นหลัก ไม่ใช่ `wfinputvalidationitem`; Excel กำหนดแถวเดียวกันจาก sheet `set_display`
- รูปแบบที่ยืนยันกับ CJ และ UI จริง: `BDNAME=CJ`, `ITEM_NAME=master`, `ATTRIBUTE_TYPE=readonly`, `FIELDLIST=flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner`
- การแก้ DB ใน `wfdisplay_displayattributeconf` มีผลโดยไม่ต้อง Generate Excel ใหม่ แต่ต้องแก้ `set_display` ในไฟล์ให้ตรงด้วย มิฉะนั้น Generate ครั้งถัดไปอาจเขียนทับ
- ข้อมูลเดิมเรื่อง PDE validation ID `20627` เก็บเป็นหลักฐาน legacy/fallback เท่านั้น ไม่ใช้เป็นคำแนะนำหลักสำหรับ static readonly ของระบบใหม่
- `STATUS` มาจาก `document_category` ผ่าน `:SUFFIX:STATUS` เป็น system/default field ต้องตรวจแยกจาก master `FIELDLIST`
- สถานะ: แปลงและ Generate แล้ว; แนวทาง readonly ถูกปรับตามระบบใหม่และผล UI ที่ user ยืนยัน

## correction: T-Formintent / CJ static readonly (2026-07-23)

- ระบบใหม่อ่าน readonly หลักจาก `wfdisplay_displayattributeconf`
- แถวที่ถูกต้อง: `CJ | master | readonly | flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner`
- ไม่ต้องสร้าง `wfinputvalidation`/`wfinputvalidationitem` สำหรับ readonly แบบคงที่ชุดนี้
- ถ้าเคยใส่ซ้ำใน `wfinputvalidationitem` ต้องระวังสองแหล่งคุมพร้อมกัน; การเอา field ออกจาก attribute table อย่างเดียวอาจยังไม่ทำให้กลับมา editable

## เคส: T-AC-InputTax / ITX (รายงานภาษีซื้อ, 2026-07-23)

- source: `Transaction\T-AC-InputTax.xls` · output: `new_Transaction\T-AC-InputTax.xls`
- layout: `InputTax.xlsx` sheet `InputTax`; user กำหนดให้เรียงเฉพาะ Header และคง Item ด้านล่างตามต้นฉบับ
- Header เดิม 21 field → 22 field โดยเพิ่ม `businessentity`; ลำดับ: ประเภทรายการ 3 → รายการภาษีซื้อ 8 → ข้อมูลผู้ใช้ 6 → ข้อมูลภายใน 5
- default-field ครบ 7: `document_category` รับ TXDATE/TXNO/STATUS/REFDOCNO/REFDOCDATE · `prohibit_vat` รับ REMARK · `parent_refdocno` รับ TXTYPE
- new-line ตามแบบ 4 คอลัมน์: `vat_amount`, `user_destination`, `parent_refdoctype`
- offset เฉพาะไฟล์นี้: advance master row = standard row +23; constrain/formula/other ใช้ row เดียวกับ standard
- Item `InputtaxItem` ตั้งแต่ source standard row 36 เป็นต้นไปคงค่า สูตร และ style เดิมทุกเซลล์; `vendor` เป็น Reference จึงใช้ `vendorCode` ใน SHOW_FIELDLIST
- `set_display` 4 บล็อก, BDNAME `ITX`; static readonly ระบบใหม่: `init_type,flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno`
- verify: master 22 · default 7 · Item areas identical · formulas 1,275 · `#REF!` 0 · external links 0 · NPOI และ xlrd เปิดไฟล์ได้
- correction 2026-07-23: ITX `advance_usecase` c31 อ่าน `standard_usecase!H<row>` ไม่ใช่ col M; เขียน subtab ผิดคอลัมน์ทำให้ `wfdisplay_displaymasterconf.field_subtab` สลับกลุ่ม แต่การแก้ H แก้เฉพาะ Header และยังไม่ทำให้ Item แสดง
- root cause ของ Item ไม่แสดง: สูตร source ที่ advance row 22/23 เขียนผิดเป็น `LOWER(standard_usecase!B34<>"none")` และ `LOWER(standard_usecase!B51<>"none")` ซึ่งเอา Boolean ไป LOWER ทำให้ cached marker/table ว่าง; redTools จึงไม่สร้าง `<form name="DeleteItemFormInputtaxItem">`
- สูตรที่ถูกต้องต้องเป็น `LOWER(standard_usecase!B34)<>"none"`; slot 1 ต้องได้ cache `#dependent-table#` และ `INPUTTAXINPUTTAXITEM_TABLE` ส่วน slot 2 (`none`) ต้องว่าง
- หลักฐาน UAT ก่อนแก้: `wfdisplayitemdisplaytab`/`wfdisplayitemsubtab` มี config, เอกสารมี item จริง 5 แถว แต่ XML หลัง Gen เวลา 11:13 มีเพียง script อ้าง `DeleteItemFormInputtaxItem` และไม่มี form/pattern ของ item; server log เวลา 11:15 พบ `sharedweb is null`
- verifier ต้องตรวจทั้งค่า standard col H และสูตร adv c31 ว่าอ้าง H ของ field เดียวกัน ห้ามตรวจคอลัมน์ที่ตัว converter เขียนเองเพียงจุดเดียว
- verifier ต้องตรวจ dependent-table marker + table name cache ด้วย; การเทียบ Item cells ว่าเหมือน source อย่างเดียวไม่พอ เพราะ source อาจมีสูตรผิดอยู่แล้ว
- correction 2026-07-23 (Header layout): `#new-line#=true` ตัดหลัง field ไม่ใช่บังคับให้ field นั้นเริ่มแถวใหม่; ค่าเดิมที่ `vat_amount`, `user_destination`, `parent_refdoctype` ทำให้หน้าแตกเป็น 1+4 และ 1+1
- แบบ ITX ใช้ natural wrap 4 คอลัมน์ทั้งหมด จึงล้าง forced newline ของ Header ทั้ง 22 field
- system/default fields ของ subtab ประเภทรายการต้องเรียง `TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS` เพื่อให้แถวแรกเป็น businessentity/movementtype/document_category/วันที่เอกสาร และแถวสองเป็นเลขอ้างอิง/วันที่อ้างอิง/เลขที่เอกสาร/สถานะ
- การแก้ Header รอบนี้ patch บนไฟล์ล่าสุดที่ Item แสดงได้ ห้าม rebuild จาก source เก่า เพราะจะทับ metadata Item ที่แก้แล้ว

## เคส: T-POS-changePOSOutbounddelivery / CPOSOB (Change Doc POSOB, 2026-07-23)

- source: `Transaction\T-POS-changePOSOutbounddelivery.xls` · output: `new_Transaction\T-POS-changePOSOutbounddelivery.xls`
- layout: `POSChangeOB.xlsx` sheet `POS ChangeOB`; source ไม่มี Item block จึงคงเป็น master-only และสร้าง `set_display` สำหรับล้าง item config เก่าของ `CPOSOB`
- Header เดิม 26 field → 27 field โดยเพิ่ม `businessentity`; ลำดับจริง: ประเภทรายการ 3 → การมอบหมาย 2 → คู่ค้าใบกำกับภาษี 9 → ผู้ใช้ 6 → รายละเอียดPOS 3 → ข้อมูลอ้างอิง 4
- default-field 7 ตัว: `document_category` รับ `TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS` ตามลำดับในแบบ · `outlet` รับ `REMARK` · `parent_refdocno` รับ `TXTYPE`
- แบบระบุ `REFDOCNO/REFDOCDATE` ซ้ำในข้อมูลหลักและข้อมูลภายใน แต่ห้ามสร้าง field/default ซ้ำเพราะ redTools จะเกิด `Field Duplicate`; ใช้ตำแหน่งข้อมูลหลักตาม grid แถวแรก/แถวสองเพียงตำแหน่งเดียว
- ทุก Header ใช้ natural wrap 4 คอลัมน์ (`#new-line#` ว่างทั้งหมด)
- extend-master: `รายละเอียดPOS`, `ข้อมูลภายใน`
- correction readonly 2026-07-23: กฎของชุดแบบนี้คือแท็บ `ข้อมูลผู้ใช้`, `รายละเอียดPOS`, `ข้อมูลภายใน` ต้อง readonly **ทุก field** ไม่ใช่เฉพาะข้อมูลอ้างอิง
- CPOSOB readonly master ที่ถูกต้อง 13 field ตามชื่อใน `wfdisplay_displaymasterconf`: `user_owner,role_owner,createbyCode,createtime,user_destination,role_destination,posidCode,businessplace_for_txno,posob_txno,flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno`
- correction 2026-07-23: `FIELDLIST` ของ `wfdisplay_displayattributeconf` ต้องใช้ชื่อ field ที่ UI สร้างจริง; field ชนิด Reference ใช้ suffix `Code` (`createbyCode`, `posidCode`) ไม่ใช่ชื่อฐานจาก `standard_usecase` มิฉะนั้น config readonly ของทั้งแถวอาจไม่ถูกใช้
- verifier ต้องเทียบ `wfdisplay_displayattributeconf.FIELDLIST` กับ union ของ field ทั้ง 3 แท็บ ห้ามตรวจเพียงว่ามีแถว readonly หรือมี field ข้อมูลภายในครบ
- offset เฉพาะไฟล์นี้: advance master row = standard row +21; เพิ่ม slot ที่ 27 โดย clone pattern แถวท้ายและแก้ reference ไปยัง standard/constrain/formula/other แถวใหม่
- verify: master 27 · formulas 631 · `#REF!` 0 · external links 0 · NPOI และ xlrd เปิดอ่านครบ 8 sheets
# Correction: CPOSOB readonly runtime alias (2026-07-23)

- อาการ: `ข้อมูลผู้ใช้`, `รายละเอียดPOS`, `ข้อมูลภายใน` ของ Change Doc POSOB ยังแก้ไขได้ แม้มี `CPOSOB | master | readonly` และ FIELDLIST สะกดตรงแล้ว
- หลักฐาน DOM: field จริงคือ `user_owner`, `role_owner`, `createbyCode`, `createtime`, `user_destination`, `role_destination`, `posidCode`, `businessplace_for_txno`, `posob_txno`, `flow_refdoctype`, `flow_refdocno`, `parent_refdoctype`, `parent_refdocno`
- หลักฐาน runtime:
  - POS DayEnd: `requestName=PDE`, `txType=PDE` → readonly row `PDE` ทำงาน
  - Change Doc POSOB: `requestName=changeposoutbounddelivery`, `txType=''` → readonly row `CPOSOB` ไม่ถูกโหลด
- วิธีแก้ที่ยืนยันด้วย UI จริง: คง row `CPOSOB` และเพิ่ม alias row `changeposoutbounddelivery | master | readonly` ด้วย FIELDLIST เดียวกัน
- ผล: ทั้ง 3 แท็บเป็น read-only สำเร็จหลังเปิดหน้าใหม่/`Ctrl+F5`; ไม่ต้องสร้าง `wfinputvalidation` หรือ `wfinputvalidationitem`
- ความผิดพลาดระหว่างวิเคราะห์: เคยเสนอเพิ่มแถวแม่ `wfinputvalidation ID=21498`; restart แล้วไม่ช่วย จึงลบแถวทดลองคืน ห้ามใช้แนวทางนี้ซ้ำสำหรับ static readonly ระบบใหม่

## เคส: T-AC-SpeicalLedgerUpdate / SLU (ใบบันทึกรายการแยกประเภทย่อย, 2026-07-29)

- source: `Transaction\T-AC-SpeicalLedgerUpdate.xls` · output: `new_Transaction\T-AC-SpeicalLedgerUpdate.xls`
- layout: `SpecialLedger.xlsx` sheet `SpecialLedger`; spec มีเฉพาะ Header, ไม่มีผัง Item — user สั่งให้คง Item (`GLAccountItem`: glaccount,dr,cr,specialledgerview,specialledger) ไว้ตามเดิมทั้งหมด ไม่แตะ
- พบไฟล์ `new_Transaction` เดิมที่ timestamp ใหม่กว่าต้นฉบับแต่เนื้อหาต่างกัน และไม่มีบันทึกใน casebook (น่าจะเป็นงานค้างจากเซสชันก่อนที่ไม่ได้บันทึก) — user สั่งให้เริ่มใหม่จาก `Transaction\` ต้นฉบับแทนที่จะสานต่อ
- Header เดิม 20 field → 21 field โดยเพิ่ม `businessentity` (Reference, caption "นิติบุคคล" คัดลอกมาจาก ITX เพื่อกันพิมพ์ผิดภาษาไทย) เป็น field แรกสุดของ subtab "ประเภทรายการ"
- caption `document_category` เปลี่ยนจาก "ประเภทงานเอกสาร" (ของเดิม) → "ประเภทรายการย่อย" ตาม spec (คัดลอกจาก ITX เช่นกัน เพราะ description เดิมของฟิลด์นี้ในไฟล์นี้ก็เขียนโดยสมมติ caption นี้อยู่แล้ว)
- ลำดับ tab จริง: 1.ข้อมูลหลัก (ประเภทรายการ 3 + รายละเอียดเอกสาร 3) → 2.ข้อมูลเพิ่มเติม (ข้อมูลอ้างอิง 5: internal/external ref) → 7 ข้อมูลผู้ใช้ (6) → ***12.ข้อมูลภายใน (ข้อมูลอ้างอิง 4: flow/parent ref)
- default-field ครบ 7: `document_category` รับ TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS · `description` รับ REMARK · `parent_refdocno` รับ TXTYPE
- ใช้ natural wrap 4 คอลัมน์ทั้งหมด (ตามหัวข้อ spec "จัดเรียง 4 คอลัมน์"), ไม่ตั้ง `#new-line#` เลย
- offset เฉพาะไฟล์นี้: advance master row = standard row +22 (**ไม่ใช่ +23 แบบ ITX** — ต้องอ่านสูตรจริงทุกไฟล์ อย่าสมมติจากไฟล์อื่น) · constrain = standard−1 · other = standard (แถวเดียวกัน) · formula = standard−2 · item เดิม (ไม่แตะ) offset = standard+27
- วิธีทำ: capture ข้อมูลเดิมทั้ง 20 field เก็บเป็น hashtable keyed by fieldname (std A-H, adv #default-field#/#is-config-field#/#field-description# literal, other!B/C, constrain!D/J, formula!J) ก่อน แล้วเขียนทับตามลำดับใหม่จาก hashtable — กัน field-description ยาวๆ หาย/สลับ โดยไม่ต้องพิมพ์ภาษาไทยซ้ำเลย (Thai string ทั้งหมดดึงจาก cell ของไฟล์เดิม/ไฟล์ ITX ผ่าน COM แทนการพิมพ์ในสคริปต์)
- ตรวจ DB ก่อนเขียน set_display พบว่า `wfdisplay_displaymasterconf` มี requestname ทั้ง `SLU` และ `specialledgerupdate` (29 แถวเท่ากัน) → เอกสารนี้เคย deploy มาก่อนจริง และมี dual requestname เหมือน CPOSOB — จึงใส่ readonly attributeconf ทั้ง 2 ชื่อ (alias) ตามบทเรียน CPOSOB ไว้ล่วงหน้า แต่**ยังไม่ได้ยืนยันกับ DOM จริงของ SLU** ว่าจำเป็นจริงหรือไม่ (แค่ใส่กันไว้ก่อนตามความเสี่ยงที่เคยเกิด ต้องเช็ค `requestName`/`txType` จาก DOM ตอนทดสอบ UI จริง)
- `wfdisplayitemdisplaytab`/`wfdisplayitemsubtab`/`wfdisplay_displayattributeconf`/`wfdisplay_displayoptionconf` ของ BDNAME SLU ใน DB ว่างทั้งหมดก่อนแก้ (ไม่เคยมี item display config เลย) — item อาจไม่เคยแสดงถูกต้องใน UI มาก่อน แต่ไม่ได้อยู่ในขอบเขตงานนี้ (user สั่งไม่แตะ item) จึงไม่ได้เพิ่ม wfdisplayitemdisplaytab/subtab block ใน set_display เลย
- set_display สร้างเฉพาะ 2 บล็อค: `wfdisplay_displayattributeconf` (readonly SLU+specialledgerupdate, FIELDLIST=flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno ตามแบบ Lead/ContactActivity ไม่ใช่แบบ Formintent) และ `wfdisplay_displayoptionconf` (extend-master SLU เดียว ไม่ใส่ alias — ตามหลักฐาน CPOSOB ที่ extend-master ไม่มีปัญหา alias)
- English tab caption "Additional Information" ของ tab "ข้อมูลเพิ่มเติม" เป็นการตั้งเองของ AI (ไม่มี convention อ้างอิงในเอกสารอื่นที่เจอ) — ถ้ามีมาตรฐานอื่นในระบบ ควรแก้
- businessentity field-description ปล่อยว่าง (ตามแบบ ITX ที่ก็ปล่อยว่างเหมือนกัน)
- ไม่ได้สร้าง sheet `Sheet1` (แผ่นทด 21 คอลัมน์) — ข้ามไปเพราะเป็นแค่ draft sheet ไม่ใช่ตัวที่ redTools อ่าน ถ้าต้องการให้แจ้งเพิ่ม
- verify: master 21 field ครบ, default-field 7 ครบ, `#REF!` 0, external link 0, Item block (std rows 33-39) ไม่ถูกแตะเลย, report-flag (other!C=TRUE เดิม 6 ตัว: createtime,flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno,createby) ย้ายตามฟิลด์ถูกต้อง
- สถานะ: แปลง header + สร้าง set_display เสร็จ, **ยังไม่ได้ Generate ผ่าน redTools, ยังไม่ได้ย้ายไฟล์ขึ้น 233, ยังไม่ได้ทดสอบ UI จริง** — verify ที่ทำมาเป็นระดับไฟล์ (structural) เท่านั้น ยังไม่เห็น behavior จริงบน target
- ไฟล์ `new_Transaction\T-POS-changePOSOutbounddelivery.xls` ถูกอัปเดตให้ `set_display` มี readonly ทั้ง `CPOSOB` และ runtime alias เพื่อไม่ให้ Generate ครั้งหน้าทับหาย

## เคส: T-CO-GLTxCostCenter / GLC (ใบปรับปรุงศูนย์ต้นทุน, 2026-07-29)

- source: `Transaction\T-CO-GLTxCostCenter.xls` · output: `new_Transaction\T-CO-GLTxCostCenter.xls`
- layout: `GLTxCostCenter.xlsx` sheet `GLTxCostCenter`; spec มีเฉพาะ Header (rows 1-52 มีข้อมูล ที่เหลือว่างหมดถึงแถว 993) — ไม่มีผัง Item เหมือน SLU
- ไฟล์นี้ใหญ่กว่า SLU มาก: `standard_usecase` ยาวถึงแถว 906, มี Item จริง 1 ตัว (`GLAccountItem`) + `AttachItem` + spare item slot "none" อีก 12 ช่อง (ตระกูลเดียวกับ grassets/ASP) · user สั่งคง Item ทั้งหมดไว้ตามเดิม ไม่แตะ
- **⛔ กรณีใหม่ที่ไม่เคยเจอ**: field ที่มีอยู่ในไฟล์เดิม (`flow_movementtype`, `flow_document_category`) แต่ไม่มีใน spec ใหม่เลย — ถามผู้ใช้ก่อนแล้วได้คำตอบว่าให้เก็บไว้คู่กับ `flow_refdoctype`/`flow_refdocno` (ในตำแหน่งที่ field คู่นั้นอยู่จริงตาม spec คือ tab2 "ข้อมูลเพิ่มเติม" ไม่ใช่ ***12.ข้อมูลภายใน — ต้องเช็คตำแหน่งจริงจาก spec ของ field คู่ ห้ามสมมติจาก pattern เอกสารอื่น) **บทเรียน: field เดิมที่หายไปจาก spec ใหม่ ห้ามเดาว่าจะลบหรือย้ายไปไหน ต้องถามก่อนเสมอ**
- Header เดิม 30 field → 31 field โดยเพิ่ม `businessentity` (Reference, caption "นิติบุคคล") เป็น field แรกสุดของ subtab "ประเภทรายการ"
- caption เปลี่ยน 3 ตัวตาม spec: `document_category` "ประเภทงานเอกสาร"→"ประเภทรายการย่อย", `vat_businesspartner` "ลูกค้า"→"รหัสคู่ค้า", `vat_businesspartner_name` "ชื่อผู้ขาย"→"ชื่อคู่ค้า" (ดึงข้อความไทยจาก cell ของ spec โดยตรงผ่าน COM ไม่พิมพ์เอง กันพิมพ์ผิด)
- ลำดับ tab จริง: 1.ข้อมูลหลัก (ประเภทรายการ 3 + การมอบหมาย 1[branch] + รายละเอียดเอกสาร 9) → 2.ข้อมูลเพิ่มเติม (ข้อมูลอ้างอิง 9: flow_ref×2 + flow_movementtype + flow_document_category + internal_ref×2 + external_ref×3) → 7.ข้อมูลผู้ใช้ (6) → ***12.ข้อมูลภายใน (ข้อมูลอ้างอิง 3: init_type,parent_refdoctype,parent_refdocno) — **ต่างจาก SLU/ITX ตรงที่ flow_refdoctype/flow_refdocno อยู่ tab2 ไม่ใช่ tab12 ในเอกสารนี้**
- default-field ครบ 7: `document_category` รับ TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS · `totalcr` รับ REMARK (REMARK อยู่กลางแถวไม่ใช่ท้ายแถว ต้องหา "field จริงตัวก่อนหน้าตามลำดับการอ่าน" ไม่ใช่ field ในคอลัมน์ติดกัน) · `parent_refdocno` รับ TXTYPE
- **⛔ #field-subtab# ไฟล์นี้ใช้คอลัมน์ M (13) ไม่ใช่ H** (ต่างจาก ITX/SLU ที่ใช้ H) — ตรวจสูตร adv c31 ก่อนทุกครั้งตามกฎ ไม่สมมติจากไฟล์ก่อนหน้า; คอลัมน์ H ในไฟล์นี้ว่างเปล่าไม่ได้ใช้งานเลย, คอลัมน์ L มีเลข orphan (6,7,8...) ไม่เกี่ยวกับ template จริง เพิกเฉย
- offset เฉพาะไฟล์นี้: advance master row = standard row **+36** (เท่ากับ CAC ที่บันทึกไว้ก่อนหน้า) · constrain=standard−1 · other=standard · formula=standard−2 · item (GLAccountItem) เริ่ม std row99 (ไม่แตะ)
- **⛔ บั๊กที่พลาดระหว่างทำ**: เขียนทับ field ลงตำแหน่งใหม่ (rows 8-38) แล้วลืม clear ตำแหน่งเก่าที่เหลือ (rows 39-41 ซึ่งเดิมมี vat_businesspartner/vat_businesspartner_name/init_type) ทำให้เกิด field ซ้ำ (duplicate) จนกว่าจะ verify เจอด้วย dedup-check แล้ว clear คืนเป็น "none" — **บทเรียน: เมื่อ target field count มากกว่า source ที่ไม่ว่าง ต้องคำนวณ "แถวที่ต้อง clear คืน" ทุกครั้ง (source ใช้ N แถว, target ใช้ M>N แถว → ต้อง clear แถว N+1..M คืนเป็น none) ห้ามพึ่งแค่การเขียนทับ range ที่เท่ากับ target เฉยๆ**
- clear แถว none ต้องใช้ pattern จาก row ที่ยัง "none" จริง (เช่น row42 pristine) ไม่ใช่ row ที่เพิ่งถูกเขียนทับไปแล้วในรอบเดียวกัน (พลาดรอบแรกไปใช้ row22 ที่ตัวเองเพิ่งเขียน flow_refdocno ทับไปแล้ว ทำให้ copy ผิดข้อมูลซ้ำอีกรอบ ต้องแก้ 2 รอบ)
- `#REF!` 120 จุด และ external link 3 อัน (`\\10.2.4.228\SharedDocs\data.xls`, `...T-AS-GIAssets.xls`, `...T-PC-PR.xls`) เป็น **baseline เดิมของต้นฉบับ** (เช็คกับไฟล์ต้นฉบับ Transaction\ ตรงกันเป๊ะทั้งจำนวนและตำแหน่ง) ไม่ใช่สิ่งที่เกิดจากการ reorder — ไม่ได้แก้เพราะอยู่นอกขอบเขตงาน แต่แจ้ง user ไว้เป็นข้อมูล
- เช็ค DB ก่อนสร้าง set_display พบ dual requestname `GLC`/`gltxcostcenter` (46 แถวเท่ากัน field list ตรงกันทุกตัว ยืนยัน alias จริง) — มี requestname ใกล้เคียงชื่อ `glcostcenter` (7 แถว) ด้วยแต่ field list ไม่เกี่ยวข้องกันเลย (เป็นฟอร์ม master data คนละตัว: code,name,usagestatus,valid_from_fiscalyears) **บทเรียน: ชื่อ requestname คล้ายกันไม่ได้แปลว่าเป็น alias เดียวกัน ต้อง diff field list ก่อนสรุป**
- `wfdisplayitemdisplaytab`/`subtab`/`wfdisplay_displayattributeconf`/`wfdisplay_displayoptionconf` ของ GLC ใน DB ว่างทั้งหมดก่อนแก้ (เหมือน SLU)
- set_display สร้าง 2 บล็อค: readonly (GLC+gltxcostcenter alias, FIELDLIST=init_type,parent_refdoctype,parent_refdocno — **ไม่ใช่ flow_refdoctype/flow_refdocno เพราะ field เหล่านั้นไม่ได้อยู่ในแท็บ ***12.ข้อมูลภายใน ของเอกสารนี้**) และ extend-master (GLC เดียว ไม่ใส่ alias)
- verify: master 31 field ครบ ไม่มี duplicate, default-field 7 ครบ, `#REF!`/external link ไม่เพิ่มจาก baseline, Item block (std rows 99-107) ไม่ถูกแตะ
- สถานะ: แปลง header + สร้าง set_display เสร็จ, **ยังไม่ได้ Generate ผ่าน redTools, ยังไม่ได้ย้ายไฟล์ขึ้น 233, ยังไม่ได้ทดสอบ UI จริง**

## Sync: post-Generate item-config verification (2026-07-29)

- ห้ามสรุปว่า item config หายจากการ query ด้วย BDNAME ย่ออย่างเดียว: redTools อาจบันทึก `wfdisplayitemsubtab` ด้วย runtime `requestName` (เช่น `gltxcostcenter`) แทน BDNAME จาก spec (`GLC`). Query ทั้งชื่อย่อและ runtime requestName ก่อนวินิจฉัย.
- ตรวจ `wfdisplayitemdisplaytab` และ `wfdisplayitemsubtab` แยกกันหลัง Generate: ตารางหนึ่งมีแถวไม่ได้แปลว่าอีกตารางถูกสร้างแล้ว.
- ถ้า layout ไม่ระบุ field readonly ห้ามสร้าง `wfdisplay_displayattributeconf` เพียงเพื่อให้ครบ 4 block; readonly ที่เดาเองอาจล็อก field ที่ผู้ใช้ต้องกรอก.

## Correction: readonly ต้องรวม "ข้อมูลผู้ใช้" ด้วย — กฎกลางทั้งระบบ (2026-07-29)

- user ส่งตารางมาตรฐาน readonly-per-tab มายืนยันว่าเป็นกฎกลางของทั้งระบบ (ใช้กับทุกเอกสารรวม SLU/GLC): **แท็บ 1-4 (ข้อมูลหลักของเอกสารเอง) คีย์ได้ (ยกเว้น PRA/PRI ที่ auto สร้าง) ส่วนแท็บ 5 ขึ้นไปทั้งหมด (รวม 7.ข้อมูลผู้ใช้ และทุกแท็บ `***` extend-master) readonly หมด**
- ก่อนหน้านี้ playbook เข้าใจผิดว่า "ข้อมูลผู้ใช้ เป็นคนละแท็บ ไม่นับ" (เขียนไว้ผิดตั้งแต่เคส CJ/Formintent) — **แก้ SKILL.md checklist ข้อ D แล้ว**
- แก้ไฟล์ทั้งสอง: `new_Transaction\T-AC-SpeicalLedgerUpdate.xls` และ `new_Transaction\T-CO-GLTxCostCenter.xls` — เพิ่ม `createtime,createbyCode,user_owner,role_owner,user_destination,role_destination` เข้าไปใน FIELDLIST เดียวกับ readonly เดิม (ทั้งแถว BDNAME หลักและแถว alias)
  - SLU ผลลัพธ์: `createtime,createbyCode,user_owner,role_owner,user_destination,role_destination,flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno`
  - GLC ผลลัพธ์: `createtime,createbyCode,user_owner,role_owner,user_destination,role_destination,init_type,parent_refdoctype,parent_refdocno`
- `createby` เป็น Reference ต้องเติม `Code` เป็น `createbyCode` เหมือนเคส CPOSOB
- **ยังไม่ได้ยืนยันกับ DOM จริงของ SLU/GLC** — ทั้งสองเอกสารยังไม่เคย deploy/gen รอบใหม่เลย ต้องเช็คตอนทดสอบ UI จริงว่า field ข้อมูลผู้ใช้กลาย readonly จริงหรือไม่ (และเช็ค requestName/txType runtime alias เหมือนบทเรียน CPOSOB)
- **ทุกเอกสารที่เคย gen ไปแล้วก่อนหน้านี้โดยไม่มี readonly ข้อมูลผู้ใช้ (เช่น CJ, Formintent, Formloan, Lead, ContactActivity, ITX, CPOSOB) อาจต้องย้อนกลับไปแก้เพิ่มด้วย** — ยังไม่ได้ทำ เป็นงานค้างที่ควรถาม user ว่าต้องการให้ตรวจสอบย้อนหลังหรือไม่

## เคส: T-FI-ARSubLedgerUpdate / ARU (ใบบันทึกลูกหนี้รายตัว, 2026-07-29)

- source: `Transaction\T-FI-ARSubLedgerUpdate.xls` · output: `new_Transaction\T-FI-ARSubLedgerUpdate.xls`
- layout: `ARSubLedger.xlsx` sheet `ARSubLedger`; spec มีเฉพาะ Header, ไม่มีผัง Item — user สั่งให้คง Item (`GLAccountItem`: glaccount,dr,cr,description,vat_businesspartner,internal_refdoctype,internal_refdocno,material_list,doc_dr,doc_cr) ไว้ตามเดิมทั้งหมด ไม่แตะ
- ไฟล์ `new_Transaction` เดิมมี timestamp เดียวกับต้นฉบับ (July 20, 2026 4:41:31 PM) = copy ที่ยังไม่เคยแก้ จึงทำงานบนไฟล์นี้โดยตรงไม่ต้อง copy ใหม่
- Header เดิม 23 field → 24 field โดยเพิ่ม `businessentity` (Reference, caption "นิติบุคคล" อ่านจาก spec) เป็น field แรกสุดของ subtab "ประเภทรายการ"
- caption เปลี่ยน 2 ตัวตาม spec: `document_category` "ประเภทงานเอกสาร"→"ประเภทรายการย่อย", `businesspartner` "ลูกค้า"→"ชื่อลูกหนี้" (ดึงข้อความไทยจาก spec cell โดยตรงผ่าน COM)
- ลำดับ tab จริง: 1.ข้อมูลหลัก (ประเภทรายการ 3 + การมอบหมาย 2[branch,department] + รายละเอียดเอกสาร 4[businesspartner,fiscalyears,period,description]) → 2.ข้อมูลเพิ่มเติม (ข้อมูลอ้างอิง 7: flow_ref×2 + internal_ref×2 + external_ref×3) → 7.ข้อมูลผู้ใช้ (6) → ***12.ข้อมูลภายใน (ข้อมูลอ้างอิง 2: parent_refdoctype,parent_refdocno)
- default-field ครบ 7: `document_category` รับ TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS · `description` รับ REMARK · `parent_refdocno` รับ TXTYPE
- ใช้ natural wrap 4 คอลัมน์ทั้งหมด ไม่ตั้ง `#new-line#`
- offset เฉพาะไฟล์นี้: advance master row = standard row **+22** (เท่ากับ SLU) · constrain=standard−1 · other=standard · formula=standard−2
- **constrain D/J ว่างทั้งหมด, formula J ว่างทั้งหมด** — ไม่มีค่าต้องย้าย; ย้ายเฉพาะ other B(Svc)/C(Report), advance c30(description)
- **`#field-subtab#` ใช้ col H (8)** (เท่ากับ SLU/ITX ไม่ใช่ col M แบบ GLC)
- เช็ค DB: dual requestname `ARU` (38 rows) + `arsubledgerupdate` (38 rows) ยืนยัน alias จาก field count เท่ากัน · `arsubledger` (11 rows) เป็นเอกสารคนละตัว (ข้อมูล master แค่ 11 field ไม่เกี่ยว)
- `wfdisplayitemdisplaytab`/`subtab`/`wfdisplay_displayattributeconf`/`wfdisplay_displayoptionconf` ของ ARU ใน DB ว่างทั้งหมดก่อนแก้
- set_display สร้างครบ 4 บล็อค:
  1. wfdisplayitemdisplaytab: ARU | GLAccountItem|ข้อมูลรายละเอียด
  2. wfdisplayitemsubtab (ITX single-row pattern): ARU | DeleteItemFormGLAccountItem | ข้อมูลรายละเอียด | 100 | glaccountCode,dr,cr,description,vat_businesspartnerCode,internal_refdoctype,internal_refdocno,material_list,doc_dr,doc_cr
  3. wfdisplay_displayattributeconf: ARU+arsubledgerupdate alias | master | readonly | createtime,createbyCode,user_owner,role_owner,user_destination,role_destination,parent_refdoctype,parent_refdocno
  4. wfdisplay_displayoptionconf: ARU | extend-master | ข้อมูลภายใน
- verify: master 24 field ครบ ไม่มี duplicate, default-field 7 ครบ, `#REF!` 0, external link 0, Item block (std rows 33-44) ไม่ถูกแตะ, other B/C flags ย้ายตามฟิลด์ถูกต้อง, adv R53 formula exists
- สถานะ: ✅ gen+deploy เสร็จ, หน้าจอแสดงถูกต้องหลัง redeploy WildFly

## เคส: T-FI-APSubLedgerUpdate / APU (ใบบันทึกเจ้าหนี้รายตัว, 2026-07-29)

- source: `Transaction\T-FI-APSubLedgerUpdate.xls` · output: `new_Transaction\T-FI-APSubLedgerUpdate.xls`
- layout: `APSubLedger.xlsx` — **โครงสร้างเหมือน ARU เป๊ะ** ต่างแค่ title + caption businesspartner="ชื่อเจ้าหนี้"
- set_display ครบ 4 บล็อค (เหมือน ARU), dual alias APU/apsubledgerupdate
- **⛔ WildFly cache webinterface.xml** — ก็อปไฟล์ลง 233 แล้วหน้าจอยังเป็นเก่า เพราะไม่ได้ redeploy → ต้อง touch `.dodeploy` หรือ restart WildFly เสมอ
- สถานะ: ✅ gen+deploy+redeploy เสร็จ

## เคส: T-CO-BankStatement / BST (รายการเคลื่อนไหวบัญชีธนาคาร, 2026-07-29)

- source: `Transaction\T-CO-BankStatement.xls` · output: `new_Transaction\T-CO-BankStatement.xls`
- layout: `BankStatement .xlsx` (มีช่องว่างก่อน .xlsx)
- Header เดิม 7 field → 9 field (เพิ่ม businessentity + document_category)
- tabs: 1.ข้อมูลหลัก (ประเภทรายการ 3 + รายละเอียดเอกสาร 6) → ***12.ข้อมูลภายใน
- offset: adv=std+28, field-subtab col H, constrain/other/formula ว่างหมด
- DB alias: BST + bankstatement
- Item: **BankStatementItem 23 fields** ซ่อนที่ std rows 69-93 (ไกลจาก scan range ปกติ — ต้อง scan ถึงท้ายไฟล์)
- default-field 7: document_category→TXDATE/REFDOCNO/REFDOCDATE/TXNO/STATUS, tolerance_amount→REMARK/TXTYPE

### ⛔⛔⛔ บทเรียนสำคัญ BST: set_display ต้องครบ 4 บล็อคเสมอ ห้ามตัด

**ผิด 3 รอบ** กว่าจะครบ:
1. **convert**: สร้างแค่ 1 บล็อค (extend-master) เพราะคิดว่า BST ไม่มี item → user deploy แล้ว item ไม่ขึ้น
2. **fix**: เพิ่ม 2 บล็อค (item) แต่ extend-master MASTER_TABNAME ผิด (อ่านจาก std R16 D = "ข้อมูลหลัก" แทน spec "ข้อมูลภายใน") → ต้องแก้อีก
3. **fix2**: แก้ MASTER_TABNAME แต่ยังขาด displayattributeconf → user ต้องบอกอีกรอบ
4. **fix3**: เพิ่ม readonly block → ครบ 4 บล็อค

**กฎ**: ไม่ว่าเอกสารจะเรียบง่ายแค่ไหน ถ้ามี item + extend-master **ต้องสร้าง set_display ครบ 4 บล็อค**

### อีก 2 บั๊กของ BST

**c31 formula gap**: source มีสูตร c31 แค่ R36-R43 (7 field เดิม) เพิ่ม 2 field ทำให้ R44 ไม่มีสูตร → field tolerance_amount ตกไป subtab ผิด — เช็คทุกครั้งตาม checklist

**extend-master tab name**: fix script อ่าน $extTabName จาก std R16 col D (= tab ของ field สุดท้าย = "ข้อมูลหลัก") แทนที่จะอ่านจาก spec ("ข้อมูลภายใน") → ต้องอ่าน tab name จาก spec เสมอ ไม่ใช่จาก standard_usecase

- readonly FIELDLIST: `flow_refdoctype,flow_refdocno,amount,refdetailorderno,matchid` (จาก webinterface.xml page "รายการอ้างอิง")
- สถานะ: แปลง+fix เสร็จ set_display ครบ 4 บล็อค, **รอ gen + deploy + verify UI จริง**

## ⛔⛔⛔ เคสวิกฤต: M-CO-BankreconcileConfig / BRC (2026-07-30) — WildFly production boot fail

**เอกสารแรกที่เป็นประเภท config/master (key=`code`) ไม่ใช่ transaction (key=`txno`)** — เจอบั๊ก generator ที่ไม่เคยเจอมาก่อน ทำ WildFly ทั้งเซิร์ฟเวอร์ boot ไม่ผ่าน (20+ service ล้ม) ไม่ใช่แค่เอกสารนี้พัง

### โครงสร้าง
- source: `Transaction\M-CO-BankreconcileConfig.xls` · module `bankreconcileconfig` · offset adv=std+32
- key field จริง = `code` (ไม่ใช่ businessentity แม้จะวางเป็น field แรก)
- 20 fields เดิม (code/name/usagestatus/description + fieldsearchqp/qr/apm/arm 1-4) + เพิ่ม businessentity ใหม่
- 5 items: GlItem, TransferItem, MatchsearchItem, ReceivemethodItem, PaymentmethodItem — ซ่อนไกล (std rows 98-262, ต้อง scan เต็มไฟล์เหมือนเคส BST)
- BDNAME: หาไม่เจอเลยใน DB ทุกตาราง (`usecaseitbddetail`, `wfdocumenttypeinfodetail`, `redsystemtxnopattern`, `usecaseit`, `businessdocumentattribute`) — เอกสารนี้ไม่เคยมี txtype จริงเพราะไม่เคย gen สำเร็จมาก่อน ต้อง**ถาม user/เช็คที่เครื่อง 172 เอง** สุดท้ายได้คำตอบว่า BDNAME = **`Bankreconcileconfig`** (ใช้ชื่อเต็มตรงๆ ไม่ใช่ตัวย่อแบบ CAC/LD/CJ/CA)

### ⛔⛔⛔ Root cause: `#sk#`/`#user-key#`/`#findBy#` ตั้งผิดเป็น Reference field

Excel เดิมตั้ง `#sk#`=`#user-key#`=`#findBy#` เป็น `Businessentity` (field ประเภท Reference, resolve type ไม่ได้)
ทั้งที่ควรเป็น `code` (String ธรรมดา, key จริงของเอกสาร)

**ผลลัพธ์**: redTools generator สร้างโค้ดพังทันที (compile fail 4 ไฟล์):
```java
public BankreconcileconfigModel get(null businessentity);        // Models.java — type เป็นคำว่า "null" ตรงๆ
public void delete( businessentity) throws Exception { ... }       // DAO.java — ไม่มี type เลย
String sql = "... WHERE businessentity = " + ;                     // DAO.java — ประโยคขาดครึ่ง
```
`Models`/`ModelsImpl`/`DAO`/`FacadeEJB` compile ไม่ผ่านพร้อมกัน → EJB class ไม่ถูกสร้าง → `ejb-jar.xml`
ยังอ้างถึง class ที่ไม่มีจริง (ค้างจากความพยายาม gen ก่อนหน้าที่ไม่เคยสำเร็จ) → **WildFly deploy แล้ว
`red-datamodule-deplay-ejb.jar` หา `BankreconcileconfigFacadeEJB` ไม่เจอ → 20+ service ล้มทั้งเซิร์ฟเวอร์**

### วิธีไล่ debug ที่ใช้ได้จริง (เรียงลำดับ)
1. เช็ค server.log บน 233 หา `WFLYSRV0153`/`ClassNotFoundException` — บอกชื่อ jar+class ที่หาไม่เจอ
2. **เปิด jar ที่ error พูดถึงด้วย ZipFile (PowerShell `[System.IO.Compression.ZipFile]::OpenRead`) เช็ค entries จริง** — อย่าเดาว่า "แค่ยังไม่ได้ก็อป" (ปกติจะไปเจอว่า jar มีอยู่แต่ข้างในไม่มี class ที่ต้องการ = compile fail ฝั่ง gen ไม่ใช่ deploy พลาด)
3. ขอ compile log (`tomcat.log` บนเครื่อง redTools/238) หา `error >>> <filename>.java` — log บอกแค่ pass/fail ไม่บอกสาเหตุ ต้องเปิด source `.java` จริงมาอ่านเอง
4. อ่าน source หา syntax error ตรงๆ (grep หา `(null ` หรือ dangling `+` ท้ายบรรทัด)
5. ย้อนกลับไปดู input ต้นตอ (`#sk#`/`#user-key#`/`#findBy#` ใน advance_usecase) ว่า field ที่ตั้งไว้เป็น scalar จริงหรือเปล่า

### บทเรียนอื่น
- **redTools ไม่รองรับ gen ทีละ step** — ปุ่ม "MakeJarLibAndEjb" เดี่ยวๆ กดแยกไม่ได้ ต้อง gen ใหม่ทั้งหมด 8 step ทุกครั้งที่แก้ source
- **redTools UI บอก "PROCESS COMPLETE!" แม้บาง step จะ error จริง** — step ที่ fail จะโชว์ไอคอนต่างจาก checkmark สีเขียว (ไม่ใช่ error message ชัดเจน) ต้องสังเกตไอคอนทีละ step ไม่ใช่เชื่อข้อความสรุปรวม
- **caption ของ subtab (page name ใน webinterface.xml) แก้ได้ตรงๆ โดยไม่ต้อง gen ใหม่** — ถ้าแค่เปลี่ยนข้อความ caption (ไม่กระทบ field/logic) แก้ไฟล์ XML โดยตรงปลอดภัยกว่า (backup ก่อนเสมอ, แก้คู่ 2 ไฟล์ main+quick) แต่ค่าจะไม่ persist ถ้ามี gen ใหม่ในอนาคต — ต้องแก้ Excel (std col D/H) sync ไว้ด้วยเสมอถ้าต้องการให้ค่าคงอยู่ถาวร
- **item ตัวเดียว (1 item) จะไม่มีปุ่ม tab bar โดย design** — ไม่ใช่บั๊ก (ดูรายละเอียดใน SKILL.md ส่วน F)

- สถานะ: ✅ gen+deploy สำเร็จหลังแก้ #sk#/#user-key#/#findBy# แล้ว regen ทั้งหมด, caption Field Search 4 tab sync แล้วทั้ง Excel+webinterface.xml

---

## เคส: suninquiry / SIQ (ใบสอบถามข้อมูลลูกค้า, 2026-07-31)

- source: `Transaction\suninquiry.xls` (master-only, ไม่มี Item sheet ใน spec เลย) · output: `new_Transaction\suninquiry.xls`
- offset: `adv=std+36, constrain=std−1, other=std+0, formula=std−2` · **`#field-subtab#` (adv c31) = `standard_usecase!M<r>` ไม่ใช่ col H** — ต้องอ่านสูตรจริงทุกไฟล์เสมอ อย่าสมมติจากตระกูลอื่น
- เดิมมี field จริง 10 ตัวทั้งหมดกอง subtab เดียว (`ข้อมูลทั่วไป`) ไม่มี tab (`#tabname-L1#`=std!D) ตั้งไว้เลย — ต้องเรียงใหม่ทั้งหมดตาม spec เป็น 2 tab (`ข้อมูลหลัก`, `***ข้อมูลภายใน`) × 3 subtab (`ประเภทรายการ`, `ข้อมูลลูกค้า`, `ข้อมูลอื่น`)
- เพิ่ม field ใหม่ 3 ตัว (businessentity/movementtype/document_category) — คัดลอก type=Reference+ref เป๊ะจาก `T-AC-SpeicalLedgerUpdate.xls` (SLU) ที่มี field ชื่อ/caption เดียวกันทุกตัว กัน field-description/ref พิมพ์ผิด
- **`createtime` เป็น field จริงที่มีอยู่แล้วในไฟล์ต้นฉบับ (type=Timestamp) ไม่ใช่ default-field** — spec วางไว้ที่ ***12.ข้อมูลภายใน→ข้อมูลอื่น คู่กับ `TXTYPE` (default-field) จึงย้าย field เดิมไปแทนที่จะสร้างใหม่ · ต้อง snapshot desc เดิม (c30) ผ่าน COM ก่อน clear แล้วเขียนกลับ ไม่พิมพ์ Thai ซ้ำเอง
- **spec เอกสารนี้ไม่มีแท็บ "7. ข้อมูลผู้ใช้" เลย** (ผิดปกติจากทุกเอกสารก่อนหน้าที่เคยทำ ซึ่งมีแท็บนี้เสมอ) — ยึด spec ตรงๆ ไม่เติมแท็บที่ไม่มีในสเปคเอง เพราะกฎ "caption/โครงสร้างต้องอ่านจาก spec เท่านั้น" ครอบคลุมถึงระดับ tab ด้วย ไม่ใช่แค่ caption
- default-field ครบ 7: `document_category` รับ `:SUFFIX:TXDATE,TXNO,STATUS,REFDOCNO,REFDOCDATE` (ตามลำดับที่เห็นในภาพ) · `note` รับ `:SUFFIX:REMARK` · `createtime` รับ `:SUFFIX:TXTYPE`
- set_display 2 บล็อค (ไม่มี item เลยข้าม block 1/2): `wfdisplay_displayattributeconf` (readonly SIQ/master, FIELDLIST=`createtime` เท่านั้น เพราะ ***ข้อมูลภายใน มีแค่ field เดียว) + `wfdisplay_displayoptionconf` (extend-master SIQ, ข้อมูลภายใน)

### ⛔ บั๊กที่เจอระหว่างทำ (2 จุด ทั้งคู่แก้ได้ก่อนส่ง gen)

1. **`#field-subtab#` (adv c31) formula ไม่ครบพอสำหรับ field ใหม่ที่เพิ่มเกินจำนวนแถวเดิม** — เอกสารเดิมมีแค่ 10 field (adv แถว 44-53) แต่เรียงใหม่ใช้ 13 แถว (44-56) → adv c31 ของแถว 54-56 (3 แถวที่เกินมา) **ไม่มีสูตรเลย** (blank) ทำให้ subtab ของ `prospect_email`/`note`/`createtime` จะว่างเปล่า ทั้งที่ column อื่น (c1-c21) ขยายสูตรลงมาครบทุกแถวโดยอัตโนมัติ — **เฉพาะ c31 ตัวเดียวที่ขาด** (ตรงกับบทเรียนเดิมใน SKILL.md ข้อ A แต่ครั้งนี้เจอกับคอลัมน์ subtab ไม่ใช่คอลัมน์อื่น) วิธีเช็ค: หลัง reorder ทุกครั้งที่ field มากกว่าจำนวนเดิม ให้ diff สูตรทุกคอลัมน์ (ไม่ใช่แค่ c23/c30) ของแถวสุดท้ายเดิมกับแถวใหม่ที่เกินมา ก่อนเชื่อว่า "auto-extend" ครบ
2. **เขียน Thai literal ตรงๆ ใน array ของสคริปต์ `.ps1` (ไม่ผ่านไฟล์ข้อมูลกลาง) → ตัวอักษรพัง** เป็นข้อความมั่ว (`à¸‚à¹‰...`) ทั้งที่ไฟล์ `.ps1` เขียนผ่าน Write tool (UTF-8) — เพราะ PowerShell 5.1 อ่านไฟล์ `.ps1` โดยเดา encoding จาก system codepage เมื่อไม่มี BOM ที่ตรงกัน ทำให้ literal Thai ในซอร์สโค้ดพังแม้ตัวไฟล์ข้อมูล (`.txt` อ่านด้วย `Get-Content -Encoding UTF8`) ปลอดภัยดี — **สรุปเข้ม: Thai literal ห้ามอยู่ใน `.ps1` เด็ดขาดไม่ว่าจะเป็น string เดี่ยวหรือ array ก็ตาม ต้องอ่านจากไฟล์ข้อมูลภายนอกเสมอ 100%** (ไม่ใช่แค่ "ข้อความยาวใน `{ }`" อย่างที่เข้าใจเดิม — แม้ literal สั้นๆ ในบรรทัดเดียวก็พังได้)
   - ระหว่างแก้ไข พลาดซ้อนอีกชั้น: `(Get-Content $path -Encoding UTF8)[0]` เมื่อไฟล์มีแค่ 1 บรรทัด **PowerShell คืนค่าเป็น string เดี่ยว ไม่ใช่ array** ทำให้ `[0]` ไป index ตัวอักษรตัวแรกของ string แทนที่จะได้บรรทัดทั้งบรรทัด (ได้แค่ "ข" ตัวเดียว) — ต้องใช้ `Get-Content -Raw` (คืน string เต็มเสมอ ไม่ต้อง index) หรือ `@(Get-Content ...)` (บังคับเป็น array) แทน
   - พลาดซ้อนชั้นที่ 3: เขียน string เดี่ยว 1 ตัวอักษรเข้า `.Value2` โดยไม่ตั้ง `NumberFormat="@"` ก่อน → Excel ตีความเป็นตัวเลข (`3586`) แทนข้อความ — ต้องตั้ง `NumberFormat="@"` ก่อนเขียนทุกครั้งที่ค่าที่จะเขียนอาจถูกตีความเป็นชนิดอื่นได้

- สถานะ: ✅ แปลง header เสร็จ + set_display สร้างเสร็จ + verify สะอาด (#REF!=0, formula ครบทุกคอลัมน์รวม c31, set_display Thai text ถูกต้อง) — **ยังไม่ได้ gen ผ่าน redTools, ยังไม่ได้ย้ายไฟล์ขึ้น 233, ยังไม่ได้ทดสอบ UI จริง**
