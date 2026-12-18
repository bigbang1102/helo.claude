# GoldX — Backend + เครื่องมือ: แผนที่อ้างอิง (อ่านอย่างเดียว)

> คู่กับ `SKILL.md` (playbook) และ `casebook.md` (เคส) — ไฟล์นี้เก็บ "endpoint ไหนเป็นของโค้ดไหน / อ่านฐานไหน / socket ตัวไหน / เครื่องมือที่ทำไว้แล้ว" สะสมจาก session 2026-10-14 → 2026-10-21
> **Claude และ Codex อ่านไฟล์นี้ได้เหมือนกัน** (Codex เห็น skill นี้ผ่าน junction `C:\Users\Dev\.codex\skills\awaken-goldx` → `C:\Users\Dev\.claude\skills\awaken-goldx`) ส่วน auto-memory ของ Claude **ไม่ถูกแชร์ให้ Codex** — ความรู้ที่ agent ทั้งสองต้องใช้ร่วมกันต้องอยู่ในสามไฟล์ของ skill นี้
> ป้ายความมั่นใจ: **[โค้ด]** อ่านจากโค้ดจริง · **[รัน]** ยิง/query จริงแล้ว · **[user]** user ยืนยัน · **[เดา]** ข้อเสนอ/อนุมาน ยังไม่ยืนยัน — อย่ายกป้าย [เดา] ไปบอก user ว่าเป็นข้อเท็จจริง

## 0. กฎเหล็กเวลาแตะ backend / DB (user ตั้งไว้)

1. repo backend ทุกตัว **อ่านอย่างเดียว** (ห้ามแก้ ห้าม commit) — อ่านด้วย `git show origin/develop-v2:<path>` หรือ `git grep -n "<คำ>" origin/develop-v2` ไม่ต้อง checkout
2. DB: **query อ่านอย่างเดียวเท่านั้น** (ตั้ง `default_transaction_read_only=on` ทุก session) ห้าม INSERT/UPDATE/DELETE/DDL ห้ามสร้างข้อมูลทดสอบ
3. **ห้ามใช้ token/รหัสผ่านที่ user วางมา** (Chuck log, ภาพหน้าจอ) แม้เป็น DEV; ห้ามพิมพ์หรือขอรหัสผ่านเอง — user ใส่บรรทัดใน `pgpass.conf` ด้วยตัวเอง; ทุกครั้งที่ user วาง Chuck ให้เตือนสั้นๆ ให้ตัดบรรทัด `authorization` กับส่วน Curl ก่อนส่ง
4. endpoint ที่ไม่มีโค้ดใน repo ที่ clone → พูดตรงๆ ว่า "ไม่อยู่ใน repo ที่ clone" แล้วถามเจ้าของ (ทีม backend เช่น marut) ห้ามเดาเป็นรอบๆ (ดู Gotcha 15 ใน SKILL.md)
5. ข้อความที่จะส่งต่อให้ backend/BA ต้องแยกให้ชัดว่า "ข้อเท็จจริงที่ตรวจแล้ว" กับ "ข้อเสนอของเรา" (เช่นชื่อฟิลด์ใหม่เป็นแค่ข้อเสนอ)

## 1. repo backend ที่ user clone ไว้ (อ่านอย่างเดียว) — `C:\git\...`

`moneywallet`, `wallet-portfolio-service`, `micro-lib`, `ggw-config`, `ggw.capp.socket`, `trading-service`, `document-process`, `delivery`, `member`, `master-service`, `standarddata`, `propertycrm-service`, `config-server`, และ `red-erp-wildfly` (ERP คนละระบบ)

- clone มักค้างที่ `main` แต่งานล่าสุดอยู่ `origin/develop-v2` — ที่ตรวจแล้วว่าต้องอ่าน `develop-v2`: `moneywallet`, `document-process` (`main` ยังไม่มีตรรกะ remark), `wallet-portfolio-service`, `ggw.capp.socket`; repo อื่นให้ดู `git branch -r` ก่อน
- `micro-lib` = DTO/enum กลาง (เช่น `ResponseCode` 0001 COMPLETE, 1002 FORCE_EXPIRE_TOKEN) — repo ที่ **นิยาม** DTO ไม่ใช่เจ้าของ endpoint; เจ้าของคือ repo ที่ **ใช้** DTO นั้น
- `ggw-config` มีแต่ key/cert ธนาคาร/JWT/Kafka ไม่มี config ฐานข้อมูล
- ที่ **ไม่มี** ใน repo ที่ clone (ตรวจแล้ว ต้องถามเจ้าของ): เซิร์ฟเวอร์ `tradingwebsocket`/`realtime-push` (ตัวผลักราคา) และตัวที่เขียนราคาลง Hazelcast; โค้ดที่ตั้งงาน auto-cancel แลกทอง 24 ชม.; ตัวเขียน `ggwgoldwithdraw` ตอน Approve/รับของ; ตัวส่ง Kafka update ของ `RedeemGoldConsumer`

## 2. endpoint → โค้ดเจ้าของ → ตาราง (เฉพาะที่ตรวจแล้ว)

### 2.1 `GET /detail/gwithdraw?txno=&cust_id=` — หน้าประวัติ/รายละเอียดแลกทอง **[โค้ด]**
- repo `document-process` (`develop-v2`): `GwithdrawController` + `GwithdrawImpl.updateGoldWithdrawDetail` (marut, commit d212807/c2c5172/19a0199); response DTO = `micro-lib` `dto/ace/capp/GWithdrawResDTO`
- **กฎเลือก remark ตามสถานะ**: status ขึ้นต้น `success*` → คอลัมน์ `remark` อย่างเดียว · `cancel` → หมายเหตุของร้านที่ `shopstatus_x = unapprove` ต่อกันด้วย `,` · อื่นๆ (รอยืนยัน/รอรับที่ร้าน) → ร้านที่ `approve` (`shopremark_a` ก่อน `_b`) ไม่งั้น `remark`
  → ผล: สถานะ "รับแล้ว" ส่ง remark ว่างแม้ `shopremark_a` มีข้อความ Approve (ถ้าจะให้เห็นต้องแก้ฝั่ง backend — เสนอไว้ รอ BA/marut)
- ตาราง = `goldwithdraw.ggwgoldwithdraw` ในฐาน **`gwmsshopping`** (10.0.60.25:5323) **ไม่ใช่** `backoffice.goldwithdraw` ในฐาน `gwbo` (สำเนาฝั่ง BO — เคย query ผิดตัวมาแล้ว) คอลัมน์: `remark`, `shopstatus_a/b`, `shopremark_a/b`, `shopremark_confirm`, `shopdate_confirm`, `external_refdocno` (=RDG…), `modified_timestamp`; มีแค่ trigger `set_timestamp`
- ขั้นรับของ **ไม่เก็บ remark ที่คนพิมพ์** **[รัน]**: รายการ GW20261019POS0003334 ขั้นรับของแตะแค่ `modified_timestamp` + `tc_withdraw_gold` (RCG) โดย remark ว่าง; ใน 475 แถว `success` มี `remark` ไม่ว่างแค่ 2 (ข้อความระบบ) — marut ยืนยันว่าบันทึกเฉพาะตอน Approve (`shopremark_a` + `shopremark_confirm`) **[user]**
- **ภาษาไทยใน `remark` เพี้ยน (mojibake) — ตรวจ 2026-10-20 [รัน]**: หลังหลังบ้านแก้ให้ขั้นรับของบันทึก remark ได้ user พิมพ์ไทยแล้วขึ้นเป็นอักขระแปลก รายการ GW20261020POS0003345 ในฐาน `gwmsshopping` คอลัมน์ `remark` เก็บเป็น `ÊÇÑÊ´Õ¤ÃÑº` อยู่แล้ว (API ส่งต่อตามที่เก็บ ไม่ได้แปลงเพี้ยนระหว่างทาง) — ไทยแบบ **TIS-620 ถูกตีความเป็น Latin-1** ตอนเขียนลงฐาน UTF-8 (bytes `cac7d1cab4d5a4c3d1ba` ถอดเป็น TIS-620 ได้ "สวัสดีครับ"; ตรวจด้วย `convert_from(convert_to(remark,'LATIN1'),'WIN874')`) ส่วน `shopremark_a` (ขั้น Approve) เก็บถูก จึงเพี้ยนเฉพาะเส้นเขียนคอลัมน์ `remark`
  - เพี้ยนอยู่ 5 จาก 10 แถวที่ `remark` ไม่ว่างในชุดที่ตรวจ (3345, 3348, 3271, 3163, 3114) → เส้นเขียนเดิมของการยกเลิก/ปฏิเสธก็มีปัญหา ไม่ใช่เฉพาะเส้นรับแล้วที่เพิ่งเพิ่ม
  - **ต้องแก้ที่ backend** (ตัวเขียน `remark` ตอนรับของ/ปฏิเสธ แปลง TIS-620→UTF-8 ก่อนบันทึก หรือแก้ charset ของการรับค่า/เชื่อมต่อ — ข้อเสนอ [เดา]; โค้ดเขียนจริงไม่อยู่ใน repo ที่ clone) + ซ่อมข้อมูลเก่า 5 แถว (ผมทดสอบด้วย SELECT เท่านั้น ให้ทีม backend รัน UPDATE เอง)
  - ไม่แก้ที่แอป: แปลงกลับได้ทางเทคนิคแต่ปิดบังบั๊ก ต้องแก้ทุกจุดที่แสดงหมายเหตุ (Notification Detail ในอนาคตก็ได้ข้อความเพี้ยนเหมือนกัน) และเสี่ยงแปลงข้อความอังกฤษที่มีตัวอักษรสำเนียงผิด — เสนอเป็นทางแก้ชั่วคราวได้ถ้า user ขอ
- **สถิติสถานะใน DEV (`gwmsshopping`, ตรวจ 2026-10-20 [รัน])**: `success_cus_timeout` 102 แถว ทุกแถว `remark` = "Customer Over Time Receive" (ข้อความระบบ ไม่มีคนพิมพ์; 78/102 ตั้งตอน 00:00 — งานเที่ยงคืนหลังพ้นวันนัด) · `success_reject` 180 แถว (พนักงานปฏิเสธตอนรับของและพิมพ์เหตุผลได้: 72 คนพิมพ์ / 81 ระบบ / 30 ว่าง — ยังไม่ยืนยันว่าแอปแสดงเป็นป้ายอะไร) · สถานะที่ร้านยังไม่ยืนยัน (`shopstatus_a=new`: `wait1` 432, `new` 121, `process2` 11) **ไม่มีหมายเหตุเลยสักแถว** (ทั้ง `remark` และ `shopremark_a` ว่าง) หมายเหตุเริ่มมีหลัง Approve (`active1` มีข้อความ 41/157 แถว) → จึงตัดแถวหมายเหตุออกจากสถานะ "รอยืนยัน" (user ตัดสิน 10-20 10:27, ดู casebook)
- ข้อความ remark ที่ระบบสร้างเอง **[รัน]**: `AUTO Cancel OverTime Confirm Order` = ยกเลิกอัตโนมัติเมื่อร้านไม่กด Approve ภายใน **24 ชม.** หลังสร้างรายการ (แถวทดสอบ 3142/3173/3324 ถูกยกเลิกที่ create+24:00:03; ทั้งฐานส่วนใหญ่ 24 ชม. ตั้งแต่ มี.ค. 2026; ~17–32 รายการ/เดือน) เขียนลง `shopremark_a/_b` พร้อม `status=cancel`, `shopstatus_x=unapprove`, `remark="Shop Cancel Order"` · `Customer Over Time Receive` = ลูกค้าไม่มารับตามวันนัด รอบเที่ยงคืน (status `success_cus_timeout`)
  → ใน DEV สองข้อความนี้เป็นของระบบทั้งหมด (สถานะ `success_cus_timeout` ไม่มีข้อความที่คนพิมพ์เลย — สรุปจากข้อมูลที่เก็บ ไม่เห็นหน้า POS จึงยืนยันไม่ได้ว่าไม่มีช่องกรอก); ข้อความเป็นอังกฤษ ยังรอ BA ว่าจะแปลไหม
- ข้อมูลแปลก: GW20260924POS0003142 ฐานเป็น `cancel` แต่แอปโชว์ "รอยืนยัน" (สถานะในรายการแอปมาจากที่อื่น ยังไม่ได้ตาม)
- trading-service: Kafka `kafka-topic-update-transaction-redeem-gold-bo` → `RedeemGoldConsumer` → `RedeemGoldWriteService.updateTransactionRedeemGold` (สาขา RCG) เขียน `TC_WITHDRAW_GOLD.remark` เฉพาะเมื่อข้อความมี remark; `document-process` `NotificationSenderService` มี placeholder `shopremarkConfirm` (CR2)
- Notification Detail (`GET /notification-service/notification/getNotificationDetail`) **[รัน]** DEV: `transactionDetail: null` และ `message` ไม่มีหมายเหตุ → backend ไม่ส่ง remark; model แอปมี `NotificationDto.transactionDetail.remark` รอแล้วแต่ `noti_detail_page.dart` ยังไม่ render; BA ยังไม่ตอบเรื่องนี้ (ไม่แตะ)

### 2.2 `GET /moneywallet/history` — รายการ/รายละเอียดเติม-ถอนกระเป๋าเงิน **[โค้ด + รัน(Chuck DEV)]**
- **ข้อสรุปล่าสุด 2026-10-21 (user แจ้ง)**: แอปส่ง `transactionId` ให้หลังบ้าน แล้วหลังบ้านคืนเลขที่บัญชี — ยังไม่ทราบ endpoint/รูปแบบ response รอดูโค้ดฝั่งหลังบ้านก่อนทำฝั่งแอป; ข้อเสนอฟิลด์ 4 ตัวด้านล่างล้าสมัยแล้ว
- repo `moneywallet` (`develop-v2`): `MoneyWalletController2.historyPortfolioParam` → `MoneywalletService.historyPortfolio2_v2` (`src/main/java/ace/api/moneywallet/service/MoneywalletService.java` ~บรรทัด 1018); SQL = `WITH T AS (SELECT … FROM m JOIN topupwallet t … UNION ALL SELECT … FROM m JOIN withdrawwallet w …)` แล้ว SELECT ด้านนอก; ผลผ่าน `convertToCamelCase`
- พารามิเตอร์ที่แอปส่ง: `account_id, customer_id, year, month, lang, page, pageSize, ignoreZero`
- ฟิลด์ที่ส่งตอนนี้: `actionTime, amount, fee, totalAmount, remark, type, message, statusMap, status, transactionStatus, transactionNumber, transactionType, balanceAmount, customerid, saCustomerid, transactionId` — **ไม่มี**ช่องทางชำระ/ธนาคาร/เลขบัญชี
- `message` + `statusMap` มาจากตาราง **`displaymapstatus`** จับคู่ด้วย `status` ของรายการ: `active` → "อนุมัติรายการ"/`success`; `new` → "รออนุมัติ"/`pending`; `wait` ไม่มีแถวจับคู่ → `null`/`null` (แอปแสดง "อยู่ระหว่างดำเนินการ" ตามค่าเริ่มต้น) — **ยังไม่เห็นข้อมูลจริงของรายการที่ BO ยกเลิก** และเข้าตาราง `displaymapstatus` ไม่ได้ (ฐานจริงอยู่ใน Vault)
- ⚠️ ฟังก์ชัน `CacheData` (รวมสถานะอื่นเป็น `cancel`) **ไม่ใช่เส้นที่แอปเรียก** — เคยอ้างผิดว่า backend รวมทุกอย่างเป็น cancel แล้วต้องถอนคำพูด (10-20)
- ✅ **อัปเดต 2026-11-18 [โค้ด `develop-v2` + ภาพจากจอ user + ข้อมูล DEV]** — **"ยกเลิก" กับ "ไม่อนุมัติ" แยกกันได้ที่ฟิลด์ดิบ `status`** (`reject` vs `cancel`) แม้ `statusMap` จะเป็น `cancel` ทั้งคู่: endpoint ปฏิเสธ/ยกเลิกของ BO — `DELETE` เติมเงิน (`MoneyWalletController2.rejectTopupPortfolio`) และ `DELETE /withdraw/with-agent-fee` (`rejectWithdrawPortfolio`) — รับ `transactionstatus` เป็น `reject` หรือ `cancel` จากผู้เรียก (ไม่ส่ง = `cancel` ค่าเริ่มต้น) แล้ว `DoperFormService.updateTransactionStatus(...)` เขียนค่านั้นลง `status`; แจ้งเตือนถอนเงินแยกรหัสตามค่า (reject → NOTI-30.1/30.2, cancel → NOTI-30/30.3); ภาพจอวันที่ 11-18 มีทั้ง "ถอนเงิน ฿200 ยกเลิก" และ "เติมเงิน ฿150 ไม่อนุมัติ" ในรายการเดียวกัน. **ข้อสรุปเดิมของผมว่า "backend แยกไม่ได้" (และบันทึก dev ในชีต 21/10 ที่ว่าเป็น reject ทั้งคู่) ผิด** — เกิดจากดูแต่ `statusMap` + ตัวอย่าง 5 แถว (Gotcha 20). มีแถวเติมเงินที่ `transactionStatus`=`cancel` แต่ `status`=`reject` จริง (ยังไม่ยืนยันว่าทำไมสองฟิลด์ต่างกัน — จากโค้ด `rejectTopupPortfolio` ถ้าไม่ส่ง `transactionstatus` จะเป็น `cancel`)
- รูปแบบแถวของ v2 [โค้ด]: `type` ∈ {TOPUP, WITHDRAW} เท่านั้น (จากตาราง `topupwallet`/`withdrawwallet`); `transactionType` = `flow_refdoctype` (`MT` เติมเงิน, `MW` ถอนเงิน — เห็นใน response จริง; `BU` ซื้อ/ออมทอง, `SE` ขาย — แอปใช้อยู่แล้วตอนกลับสีมุม SA แต่ response ล่าสุดที่เห็นไม่มีแถวซื้อขาย; รหัสอื่นยังไม่ตรวจ); `remark` มาจาก `displaymaphistory` ตาม `ref_doctype` (เช่น ซื้อทอง/ออมตามใจ/ขายทอง), มุม SA (customer_flag=2) เป็น "รับเงินจากลูกค้า"/"จ่ายเงินให้ลูกค้า"/"ค่าธรรมเนียม"; **ผลของ v2 ไม่มี `transactionFee`** (การ์ดของแอปที่คอยโชว์ `transactionFee` จึงไม่ทำงานกับเส้นนี้) → ตัวกรอง "ค่าธรรมเนียม" ทำไม่ได้สำหรับลูกค้าทั่วไป
- เส้นนี้กรองได้แค่ `year`/`month` (+หน้า) ไม่มีกรองประเภท/สถานะ/วัน → แอปกรองเองใน `MoneyWalletHistoryController` (ดู casebook หัวข้อ "ตัวกรองประวัติกระเป๋าเงิน 2026-11-17 → 11-19")
- ⚠️ **แก้ไขข้อความด้านล่างนี้ (2026-10-21)**: SQL ของ `historyPortfolio2_v2` join `topupwallet`/`withdrawwallet` ของ **ฐาน `moneywallet`** (`defaultTemplate`) แต่คอลัมน์ธนาคาร/วิธีรับเงินที่ผมตรวจชื่อไว้เป็นของสำเนาใน **BO** (`gwbo` schema `backoffice`) — marut ยืนยันว่าข้อมูลช่องทางชำระ/ธนาคารอยู่คนละฐานกับที่ query join (ฝั่ง BO: `gwmspropertycrm → gwmsshared → backoffice` ตามที่เขาเรียก) จึง **เพิ่มคอลัมน์ใน CTE เดียวกันไม่ได้** ผมเข้าใจผิดตอนบอกว่า "แค่เพิ่มคอลัมน์ใน SQL" · ทางออกที่เป็นไปได้ (ข้อเสนอ **[เดา]**): (1) **lookup ระดับหน้า** — หลัง query ฐาน moneywallet ได้ ≤ `pageSize` แถว ให้ query BO ครั้งเดียวด้วย `datasharedTemplate` (service นี้มี datasource ที่สองอยู่แล้ว: `DefaultSourceConfig` bean `datashared` = Vault key `gwbo`, ใช้ใน `ATSPaymentCachedata` กับ `backoffice.ggwcustomer…`) โดย `WHERE <txno> IN (…)` แล้ว merge ใน Java — ต้องมีคีย์ร่วมและ index; (2) lookup เฉพาะหน้ารายละเอียด (1 แถว) ผ่าน endpoint/พารามิเตอร์ใหม่ — แอปต้องเรียกเพิ่ม; (3) เก็บ snapshot ตอนสร้างรายการลงตารางฝั่ง moneywallet — อ่านเร็วสุดแต่แตะ flow เงินและรายการเก่าว่าง; (4) DB link/FDW — ต้อง DBA ไม่แนะนำ · ต้องให้ backend ยืนยันว่า `datashared` (Vault `gwbo`) คือฐานเดียวกับที่เขาหมายถึงหรือไม่
- (เดิม) ตารางต้นทางมีคอลัมน์ที่ใช้ได้แล้ว **[รัน: ชื่อ/ชนิดในฐาน BO; ข้อมูลจริงยังไม่เห็น]**: `topupwallet`/`withdrawwallet` → `receivemethodtypecode`, `receivemethodtypename`, `bank_customercode`, `bank_customername`, `account_number_customer` (varchar); ตารางอ้างอิง `receivemethodtype` (BO): **RCT-001 = "หักจากบัญชีที่ผูก" (Online Direct Debit)**, RCT-002 พร้อมเพย์ QR, RCT-003 โอนเงิน, RCT-004 โมบายแบงก์กิ้ง (ชื่ออังกฤษที่ `name_en`) — แต่ `gwbo.backoffice.topupwallet` **ว่างเปล่า** (ข้อมูลจริงอยู่ฐาน `moneywallet` ผ่าน Vault) จึงยังไม่รู้ว่ารายการ direct debit จริงมี `bank_customercode`/`account_number_customer` ครบไหม
- **ข้อเสนอให้ backend (ชื่อฟิลด์เป็นข้อเสนอของเรา [เดา])** เพื่อให้หน้ารายละเอียดเติมเงินแสดง "หักจากบัญชีที่ผูก KTB *8740" (BA ขอ): ใน CTE `T` ทั้งท่อน TOPUP และ WITHDRAW เพิ่มคอลัมน์ 5 ตัวข้างบน (จำนวนคอลัมน์ต้องเท่ากัน) แล้ว SELECT ด้านนอกส่ง `paymentMethodCode` (`RCT-001`), `paymentMethodName` (ไทย/อังกฤษตาม `lang`), `bankCode` (`KTB`), `accountNo` (**4 ตัวท้ายหรือปิดบัง** ไม่ส่งเลขเต็ม) เฉพาะแถว `customer_flag = 1` ที่เหลือ null; รายการเก่าไม่มีค่า → null (แอปซ่อนแถว); DTO `AceMoneyWalletHistory`/`MoneyWalletHistoryResponseDTO` ใน `micro-lib` ถ้ามี service อื่นอ่านผ่านคลาส (เส้นนี้ส่งเป็น Map จึงไม่แก้ DTO ก็มี key ออก)
- ฝั่งแอป (ยังไม่ทำ รอ backend): เพิ่มฟิลด์ในโมเดล `MoneyWalletHistoryResult` แล้วเพิ่มแถวในหน้ารายละเอียดเติมเงิน รูปแบบ `ชื่อธนาคาร *เลข 4 ตัวท้าย` (เหมือนหน้าจัดการบัญชีธนาคาร) ซ่อนแถวถ้าไม่มีข้อมูล

### 2.3 `GET /backoffice-service/transaction-gold/transaction-detail` — รายละเอียดซื้อ/ออมทอง **[โค้ด]**
- repo `trading-service`: `TransactionGoldController.getTransactionDetail` ใช้ `AceTradeDTOMapper`; DTO `AceTradeDTO` ใน `micro-lib` — **ไม่มีบัญชี/ธนาคารที่ใช้หัก** เลย
- ข้อเสนอ [เดา]: เพิ่ม `paymentBankCode` + `paymentAccountNo` ใน `AceTradeDTO` และใส่ค่าใน `AceTradeDTOMapper`; ยังไม่ชัดว่าข้อมูลบัญชีที่หักตอนซื้อเก็บที่ไหน (อาจโยงกับ `topupwallet` ผ่าน `flow_refdocno`) → ต้องถามทีม backend
- ตอนนี้แอปแสดงเฉพาะ "หักจากบัญชีที่ผูก" (ไม่มีธนาคาร/เลข) — ดู casebook "ป้ายวิธีชำระเงิน"

### 2.4 `POST /moneywallet/mtopup` — กันสลิปซ้ำ **[โค้ด]**
- เกิดที่ `mtopup` เท่านั้น (ไม่ใช่ตอน OCR): `MoneywalletController` เรียก `validateSlip(slipNo, transactionId)` เฉพาะเมื่อ `slipNo` ไม่ว่าง → `DoperFormService.validateAndInsertSlip` (SELECT `topupslip` where `slip_no=? and active=true`; ไม่เจอ → INSERT แล้วคืน true)
- ซ้ำ → **HTTP 200** + `{status:200, message:"FAIL", result:{status:"ล้มเหลว", status_en:"FAIL", Message:"validate slip fail"}}` → แอปต้องเช็ก `status_en == FAIL` (interceptor เอา `status` ใน wrapper เป็น status code แล้ว merge `result`)
- ฐานข้อมูล = `moneywallet` ผ่าน **Vault** (`VaultConfig.createDataSource("moneywallet")`) ไม่ใช่ `gwbo`; ไม่มี DDL ใน repo
- OCR สลิป = เซิร์ฟเวอร์แยก `http://192.168.24.233:8181/standardupdate/receipt_ocr` (hard-code ใน `standardupdate_api_service.dart`); บางสลิป OCR ไม่คืน `reference_no` → ไม่มี `slipNo` = เรื่องฝั่งทีม OCR ไม่ใช่บั๊กแอป **[user 10-15]**
- ความเสี่ยงที่แจ้งไว้ (ยังไม่แก้): สลิปถูกจดก่อนสร้างรายการ (ล้มเหลวแล้วสลิปเสีย), ไม่มี unique index (race), `slipNo` ว่าง = ข้ามการตรวจ, **Vault token ถูก commit ใน `application-dev.yml`** (ห้ามนำไปใช้)

### 2.5 ค่าธรรมเนียม (fee) แบบเรียลไทม์ **[โค้ด + รัน 10-16]**
- ตาราง fee มาทาง socket.io event `receivefee` / `paymentfee` (repo `ggw.capp.socket`, `wallet-portfolio-service`); แอปเก็บใน `FeeMapService` (`lib/service/fee_map_service.dart` ผูกใน `app_binding.dart`); `validate` คืน `walletConfig.fee`; `mtopup`/`mwithdraw` เชื่อ fee จากแอป; ถอนเงิน `PC-005` + `1004400002` ("รับเข้าบัญชีที่ผูกไว้") มาจาก backend `mapTxTypeToPaymentConfig("MW")` + default `PAT-002`; PC-003/005/006 ใช้แถว fee `PAY-SCB-05` ร่วมกัน
- ยิง `POST /pricingpromotion/fee/broadcast-fee` เองแล้วแอปอัปเดตทั้งเติม (รวมหน้าอัปโหลดสลิป) และถอน (รวมหน้ายืนยัน) ✔
- ⚠️ **ระบบ BO บันทึก fee แล้วไม่เรียก `broadcast-fee`** = งานค้างฝั่ง backend/BO; แก้ fee ใน Navicat ตรงๆ ก็ไม่กระจายไปแอป
- popup แจ้ง fee เปลี่ยนถูกเอาออกทั้งสองฝั่ง (รอ BA ออกแบบ) แอปใช้ค่าจาก validate เงียบๆ
- **ค่า DEV ที่ถูกแก้ไว้ตอนทดสอบ** (ตรวจว่า user คืนค่าแล้วหรือยังก่อนอ้างอิง): `1004400077`, `PAY-SCB-05` → 3

### 2.6 `GET /moneywallet/history` — แถวมุม SA (ตัวแทนขาย) **[โค้ด + Chuck บัญชี SA 2423 วันที่ 2026-11-04]**
- repo `moneywallet` (`develop-v2`) `MoneyWalletController2.historyPortfolioParam` → `MoneywalletService.historyPortfolio2_v2` (+ `historyPortfolio2`, `historyPortfolio2_v3` ที่ marut เพิ่ม 3f600af)
- `customer_flag` 1 = เจ้าของรายการ, 2 = SA (`m.customerid = sa_customerid`); `amount_flag` 1 = `amount` เข้า, 2 = ออก, 3 = `sa_fee` เข้า. remark ฝั่ง SA = "รับเงินจากลูกค้า" / "จ่ายเงินให้ลูกค้า" / "ค่าธรรมเนียม"
- **`type` (`'TOPUP'`/`'WITHDRAW'`) มาจากตารางเอกสารต้นทาง ไม่กลับทิศตามมุม SA** → สีผิดฝั่ง SA. response มี `saCustomerid`, `customerid`, `transactionType` (= `flow_refdoctype`: BU / SE / MT ...)
- Chuck SA 2423 (`saCustomerid` = `customer_id` ที่ส่ง): BU → `type` WITHDRAW + "รับเงินจากลูกค้า" (balanceAmount เพิ่ม), SE → `type` TOPUP + "จ่ายเงินให้ลูกค้า" (balanceAmount ลด) — ยืนยันทิศจากยอดคงเหลือของแถวถัดกัน. แถวของ SA เอง (เติมเงิน MT) `saCustomerid` = null. หน้าที่ดู `fee` = 0 ทุกแถวและ**ไม่เห็นแถว sa_fee** (response ถูกตัดท้าย)
- ห้ามสลับ `type` ที่ backend: `GET /moneywallet/history/detail/{topup|withdraw}/{id}` ใช้ type เลือกตาราง. ที่แอปทำ: `MoneyWalletHistoryController.colorType` (ดู casebook)
- commit ของ marut ตั้งแต่ 10-28 ถึง 11-03 (ee4a7f5 เพิ่ม `transaction_Amount`, 3f600af movement v3) ไม่แตะเรื่องทิศ/สี

### 2.7 `POST /portfolio-service/withdraw-money/validate` — **ไม่เช็คยอดที่ใช้ได้** **[โค้ด]**
- repo `wallet-portfolio-service` `WithdrawMoneyController.validateWithdrawMoney` → `AceWalletReadService.validateWithdrawMoneyWalletAmount`: เช็คแค่ `WITHDRAW_MIN`/`WITHDRAW_MAX` + คำนวณ fee (`walletConfig.fee`) แล้วตอบ COMPLETE
- ตัวที่เช็คยอดจริง = moneywallet `updatePortfolioWithdraw` (`DoperFormService` / `ATSPaymentService`: `available < amount + fee` → "ยอดถอนมากกว่ายอดที่ใช้ได้") ที่คืน `cancel` + ส่ง notification NOTI-28.1 — **ยังไม่ยืนยันว่า sync หรือ async และรายการถูกสร้างใน BO ก่อนยกเลิกหรือไม่**
- ฝั่ง SA ตอน approve topup มีข้อความ "ยอดถอน SA มากกว่ายอดที่ใช้ได้" (`DoperFormService2`)

### 2.8 `GET /portfolio-service/customer-account/all` — มีทางตอบ 200 เป็น 0 ทั้งหมด **[โค้ด; ยังไม่ยืนยันว่าเป็นต้นเหตุของเหตุการณ์ที่เจอ]**
- repo `wallet-portfolio-service` `CustomerAccountController.getAllAccountAndAllWallet`: เริ่มด้วย `isUserNoAccount()` → คืน true เมื่อ customerId = 0 / หาพอร์ตไม่เจอ / **เกิด exception ใดๆ (`catch → return true` ไม่ log)** → ตอบ HTTP 200 SUCCESS ด้วย `getDefaultCustomerAllAccountDTO()` = กระเป๋าทอง+กระเป๋าเงินที่ทุกยอด 0, `svBoAccountId` 0
- ที่ดักไว้จริง: hash พอร์ตไม่ตรง → 409 `LOCK_ACCOUNT`; exception อื่น → 500
- `currentValue` ของสินค้าคิดจากราคา Hazelcast; ถ้าไม่มี `ProductPriceDTO` ข้ามการคำนวณ (ค่าว่าง → แอป default 0) — ยังไม่ได้ไล่ว่า DTO ส่งอะไรออก
- ฝั่งแอป: `TradeController.getCustomerAllAccountMob` กลืน error (`debugPrintStack`), โมเดลมี `defaultValue: 0.0` ~49 จุด + หน้าจอ `?? 0` → เลข 0 บนจอแยกไม่ออกว่าข้อมูลจริง/มาไม่ถึง. ดูหัวข้อ "iOS: เลขทุกตัวเป็น 0" ใน casebook
- ข้อเสนอ (ยังไม่ทำ): backend แยก "ไม่มีบัญชีจริง" ออกจาก "หาไม่ได้เพราะ error" + log + ธง `noAccount`; แอปอย่าเขียนทับยอดเดิมเมื่อได้ `svBoAccountId = 0` ตอน login แล้ว

### 2.9 ข้อความ "ข้อยกเว้นที่ไม่คาดคิด" **[โค้ด]**
- key `app.service.exception.unexpected.exception` (`messages_th/en.properties` ของ trading-service ฯลฯ) = catch-all `catch (Exception)` + HTTP 500 — รายละเอียดสาเหตุ/เส้นที่ผู้ใช้เห็นจริง ดู casebook หัวข้อ "ข้อยกเว้นที่ไม่คาดคิด"
- ใน wallet-portfolio-service `AceATSController` ส่ง**ชื่อ key** แทนข้อความที่แปลแล้ว (`setResponseMessage("app.service.exception...")`) — ถ้าหน้าไหนเรียกเส้นนั้นแล้วแสดง `responseMessage` จะเห็นชื่อ key (อ่านเจอในโค้ดเท่านั้น ไม่รู้ว่าแอปเรียกที่หน้าไหน)

### 2.10 หน่วยที่ลูกค้าเลือกตอนซื้อ/ขาย (กรัม/สลึง/บาท/กก.) **[โค้ด + รัน DEV 2026-11-18]**
- แอปส่ง `unitInput` (id หน่วยที่เลือก) + `qtyInput` + `inputRatioPrice` + `qty` (หน่วยสินค้า) + `qtySecUnit` ใน `TradeRequest.buy/sell` (`mobTradeV2`); trading-service `TradeMapper.java:75-77` / `:146-148` คัดลอกลง `TradeBase` → ตาราง `tc_trade` (คอลัมน์ `unit_input`, `qty_input`, `input_ratio_price`; มีใน `tc_trade_other`, `tc_trade_saving_rv`, `trade_for_square` ด้วย; ชื่อหน่วยอยู่ `backoffice.ggwproductunit`)
- ข้อมูลจริง DEV (`gwbo`, ซื้อ `side='BU'`, สรุปยอด): กรัม (id 2) 62,812 · บาททอง (id 1) 1,816 · กิโลกรัม (id 1004400007) 575 · **สลึง (id 1004400025) 19** (2026-06-16 → 10-29); ขาย (`SE`): 16,208 / 952 / 358 / 6. ตัวอย่างสลึง: `B005-G965GMINI` `qty_input`=5, `unit_input`=สลึง, `qty` (กรัม, `ms_product_unit_id`=2) ≈ 19.05, `qty_sec_unit` ≈ 19.05 (1 สลึง ≈ 3.81 กรัม). ออเดอร์เดียวมีหลายแถวและ `qty_input` ซ้ำค่าเดิม — อย่ารวมข้ามแถว (ยังไม่ได้ตรวจกลไกที่แตกแถว)
- **ไม่ถูกส่งออก**: `TradeHistoryDTO` (micro-lib `com.ggw.microLib.dto`) มี `qtyInput` แต่ไม่มีหน่วย และ `TradeHistoryDTOMapper.java:44` ตั้งแค่ `qtyInput`; รายการ (`TradeReadService`) ตั้ง `unit`/`secondUnit` จากหน่วยของ**สินค้า**; รายละเอียด (`AceTradeDTOMapper.java:36-44`) ตั้ง `qtyUnitName(Th)`/`qtyGrum…` จากหน่วยสินค้าเช่นกัน → แอปแสดงเป็น "19.05 กรัม" แม้ลูกค้าซื้อ 5 สลึง
- ที่ต้องแก้: micro-lib (`TradeHistoryDTO`, `AceTradeDTO`) + trading-service mapper (หาชื่อหน่วยจาก `ggwproductunit` ด้วย `unit_input` เพราะสลึงไม่ใช่หน่วยสินค้า) → แอป (`transaction_history_resp.dart`, `transaction_details.dart`, `gold_detail_section.dart`) → Plus. ทางลัดเดาจาก `quantity ÷ qtyInput` ไม่แนะนำ

### 2.11 `POST /security/customer/validate-email` และ `validate-phone-number` — พารามิเตอร์ `systemName` **[โค้ด auth-service + รัน DEV 2026-11-18]**
- `CustomerAuthenticationController.validateEmail/validatePhoneNumber` รับ query `systemName` (ไม่บังคับ ค่าเริ่มต้น "") — **ว่าง = ไม่กรองตามระบบ** (`CustomerAuthReadService.checkSystem(Authentication,String)` คืน true) จึงเจอซ้ำข้าม GoldX/TradeX/Plus; ถ้าส่ง `goldplus` จะเจอซ้ำเฉพาะบัญชีที่อยู่ระบบ goldplus. Plus เคยส่ง `systemName` แล้วเหมือน "ไม่ซ้ำ" → commit `ef627941b` (12 พ.ย.) เอาออก (อยู่ใน build 110). พิสูจน์ DEV (POST ไม่ใช้ token): `systemName=goldplus` → `status:true` "ยังไม่ถูกใช้งาน"; ไม่ส่ง → `status:false` "ถูกใช้งานแล้ว" (บัญชีทดสอบ GoldX)
- ⚠️ ข้อสังเกตจากโค้ด (ยังไม่ทดสอบ): ฝั่งอีเมลยังเรียก `findByEmailIgnoreCase(email, systemName)` → `checkSystem(long customerId, String)` ที่ `systemName.equalsIgnoreCase(user_system)` ตอนว่างได้ false เสมอ → ค้นตาราง customer ไม่เจอ; จับซ้ำได้จาก username (ตั้งเป็นอีเมลตอนสมัคร) เท่านั้น — บัญชีที่ username เป็นเบอร์แต่มีอีเมลในตาราง customer อาจหลุด

### 2.12 ชื่อสินค้า `nameEn` บน socket ราคาเป็นภาษาไทย **[โค้ด + รัน socket DEV 2026-11-18]**
- `ProductSimpleDTOMapper.java:13` (trading-service) `map(source.getProductName(), destination.getNameEn())` — ใช้คอลัมน์ `NAME` (ไทย) แทน `getProductNameEn()`; วัดจริงจาก socket `/realtimePrice/B005/backend/B005-Def`: `B005-G965GMINI` TH=`ทองคำ 96.5% (1G)` EN=`ทองคำ 96.5% (1G)` ทั้งที่ `backoffice.ggwproduct.name_en`=`Gold 96.5% (1G)`. ยังไม่ยืนยันว่า mapper นี้คือตัวสร้างข้อความ socket พอดี (ไม่พบคลาสผู้ส่ง). เส้น `GET /managemst/display-graph` ส่ง `{id, code, name(ไทย), display_name:null}` ไม่มี `lang` → fallback ของการ์ดหน้าแรกก็เป็นไทย → แอปแก้ไม่ได้

### 2.13 path prefix → repo เจ้าของ (ใช้หาโค้ด backend เร็วขึ้น) **[โค้ด 2026-11-25]**
- `/backoffice-service/*` (เช่น `transaction-gold/transaction-detail`, `withdraw-gold/create/validate`, `buy-sell/mobTrade/validate`) → **`trading-service`** (ไม่มี repo ชื่อ backoffice-service; `backofficeui-service` เป็นหน้าจอ BO)
- `/managemst/*` (เช่น `display-graph`) → **`wallet-portfolio-service`** (`ManageMasterController` / `ManageMasterReadService`)
- `/security/*`, `/oauth*` (`requesttoken*`, `create-customer-account`) → **`auth-service`**
- repo อยู่ Azure DevOps `ggw-goldgateway/Next Project` (backend) และ `Mobile-App` (แอป); ถ้าไม่เจอใน `C:\git` ลอง `git ls-remote` ชื่อเดาเอาได้ (URL ฐานเดียวกับ remote ของ repo อื่น)

### 2.14 `POST /backoffice-service/withdraw-gold/create/validate` — เช็คก่อนแลกทอง **[โค้ด trading-service `76863b9` marut 2026-10-27]**
- `WithdrawGoldController.validateCreate` → `WithdrawGoldReadService.validateCreate`: ตอบ HTTP 200 `COMPLETE` หรือ `FAIL` + ข้อความ (`SYSTEM_CLOSED` ถ้าปิดระบบ, HTTP 500 `EXCEPTION` ถ้าพัง) ภาษาจาก header/query `lang` (แอปส่งแล้ว)
- ลำดับเช็ค: (1) มีสินค้าแลกตามวิธีรับ (`ggwredeemproductdeduct`) (2) เงินพอค่าส่ง+ประกัน+กำเหน็จ (3) **สินค้า `usagestatus='release'` + ไม่ `remove` + น้ำหนัก+หน่วยที่เลือกยังอยู่ใน `ggwproductgoldwithdrawitem`** → ไม่ผ่าน = key `app.withdraw.gold.product.lot.not.found` ข้อความ TH "มีการเปลี่ยนแปลงรายการแลกทอง\r\nกรุณาตรวจสอบรายการแลกทองอีกครั้งก่อนดำเนินการต่อ" / EN "Your gold withdraw has changed\r\nPlease review…" (ตรงสเปก TC-RDGOLD-SCN-004B-008) (4) ทองในบัญชีพอ
- ตาราง `ggwproductgoldwithdrawitem` **ไม่มีคอลัมน์สถานะ** — admin "ลบน้ำหนัก" = ลบแถว; `removestatus` ของสินค้าที่ใช้งานเป็น `''` ไม่ใช่ NULL
- ยังไม่มีรหัสเฉพาะกรณี "รายการเปลี่ยน" แอปจับจากข้อความ (`_isGoldItemChangedMessage`) — ถ้า backend เปลี่ยนข้อความ ป๊อปอัปยังขึ้นแต่จะไม่ reload/กรอบแดง
- ยังไม่ยืนยันว่า DEV/UAT deploy commit นี้แล้ว

### 2.15 ล็อกอินซ้อน / `forceLogout` / refresh token **[โค้ด auth-service + micro-lib + log DEV 2026-11-23]**
- ทุกครั้งที่ออก token (`doRequestToken`: ล็อกอิน, `requesttokenbyrefresh_mv3`, `requesttokenbyrefresh_afterotp_mv3`) สร้าง **`connectionid` = UUID ใหม่** และถ้า header `verifylogin` = `Y` (ค่าเริ่มต้น) จะเรียก verify → `UserAuthWriteService.forceLogout`: อ่าน connection ล่าสุดของ user ใน Hazelcast `verify-login` (key `<user>` หรือ `@@<systemName>_<user>`) → ส่ง STOMP ไป `/forceLogout/{branch}/frontend/{connectionid เก่า}` body `{"result":{"status":"reject_duplicate","connectionid":…,"reject_duplicate_timestamp":…,"reject_duplicate_token":…}}` + ส่ง token string ไป `/forceLogout/{branch}/frontend/{username}` (แอปไม่ฟังช่องนี้; **แนบ Bearer token จริงและ subscribe ไม่เช็คสิทธิ์** — แจ้ง backend แล้ว) แล้วจำ connectionid ใหม่
- broker = `enableSimpleBroker("/forceLogout")` ในหน่วยความจำ **ไม่เก็บข้อความ** → ล็อกอินพร้อมกัน 2 เครื่องข้อความเตะส่งไปตอนอีกเครื่องยังไม่ subscribe = หาย (log 23 พ.ย. 13:52:24 เตะ session 16 พ.ย. กับ session ที่เพิ่งออก 65 ms ก่อน)
- refresh token: ล็อกอินด้วยรหัสผ่าน (`generateRefreshToken`) ปิดทุกตัวของ `ms_authen_id`; `afterotp=Y` เปิดตัวเอง ปิดตัวอื่น (เครื่องที่ยืนยัน OTP ทีหลังชนะ); `afterotp=N` ถ้าตัวนี้ถูกปิด → `ERROR_DUPLICATE_LOGIN_REJECT` (+`reject_duplicate_timestamp`) ก่อนทำอะไรอื่น; refresh ปกติไม่สร้าง refresh token ใหม่; `checkDeviceID` เขียน DB เฉพาะตอนมี systemName
- micro-lib `TokenAuthenticationService` ตรวจ JWT แค่ลายเซ็น+หมดอายุ (1 วัน) — ไม่รู้ว่าถูกเตะ
- **แอปแก้แล้ว (GoldX `7555a324`, Plus `565d836b5`)**: หลัง subscribe `SocketDeviceService` เรียก `UserRepository.checkSessionRejected()` = `/requesttokenbyrefresh_mv3` + `verifylogin: N` ไม่เก็บ token → ถ้าแพ้เด้ง `showLoginDuplicateDialog` (ข้ามใน debug/profile) — **ยังไม่ครอบสลับบัญชีย่อย** (`switchAccount` ไม่ปิด/ต่อ socket ใหม่ → ยังฟังช่องบัญชีหลัก); `verifylogin: N` ไม่มีผลข้างเคียง = ยืนยันจากโค้ด ยังไม่ได้ให้ backend ยืนยัน

### 2.16 `create-customer-account` / ดักซ้ำตอนสมัคร **[โค้ด auth-service 2026-11-23]**
- username = อีเมลถ้ามี ไม่งั้นเบอร์ (`CustomerAuthenticationController` `create-account`); ตอนสร้างกันซ้ำแค่ unique `auth_username_uk` (ตอบ `DUPLICATE`)
- `validate-phone-number` ค้นเบอร์เฉพาะใน `username` → เบอร์ของคนที่ username เป็นอีเมล **ไม่เคยเจอ** → เบอร์เดิม+อีเมลใหม่สมัครผ่าน (ช่องโหว่ backend ต่อจาก §2.11)
- multi-account (`/create-customer-account` แนบ token บัญชีหลัก) กรอกแค่อีเมล+รหัสผ่าน; แอปดักอีเมลแล้ว (GoldX `00c33985`+`61a4cbd5`)
- DEV `gwbo.backoffice.ggwcustomer` (อ่านอย่างเดียว): อีเมลซ้ำทั้งฐานมี 2 อีเมล ไม่มีบัญชี goldplus; ตาราง `MS_AUTHENTICATION`/`MS_CUSTOMER` อยู่ฐาน auth-service ผ่าน Vault (ผมเข้าไม่ได้)

### 2.17 `GET /managemst/display-graph` มี `name_en` แล้ว **[โค้ด wallet-portfolio-service `f26794d` marut 2026-11-18 + DB DEV]**
- SQL คืน `id, code, name, name_en, display_name` (ต้องมี Authorization) — `ggwproduct.name_en` เช่น `B005-G965GMINI` = "Gold 96.5% (1G)"
- แอปอ่านแล้ว (`ProductCode.nameEn` / `nameEnOrNull`, การ์ดหน้าแรกโหมด EN ใช้ก่อน socket — GoldX `3bc69450`); socket ราคา `nameEn` **ยังเป็นไทย** (เช็คสด DEV 2026-11-25) → หน้าออมทอง 2 หน้าใน Plus (`transaction_gold_saving_page.dart`, `transaction_gold_saving_portfolio_page.dart`) ยังขึ้นไทยใน EN


### 2.18 standarddata `GET /standarddata/{path}` — SQL อยู่ใน `conf_dataapitest` (ฐาน gwshared) และกลืน error **[โค้ด standarddata develop-v2 2026-11-30]**
- `StandardController.getDataByConfig` → `getConfigAllLang` อ่าน `conf_dataapitest` (`jdbcTemplate` = Vault key `gwshared`; DEV น่าจะ `gwmsshared`) **ไม่ใช่** `backoffice.conf_dataapi` ใน gwbo
- `getResultAllLang` catch exception แล้วคืน `[]` → response 200 เหมือน "ไม่มีแถว" (SQL พัง/param ขาดก็ได้ `[]`) — log `Error occurred while checking parameters`
- `companycustomer` customer 2726 บน UAT ได้ `[]` (11-30); response UAT ไม่มี `message`/`status` ต่างจาก OkModel ใน git → UAT อาจคนละเวอร์ชัน
- host DB UAT ไม่อยู่ในโค้ด (Vault); `datamic`/`datamarketpl.goldgateway.co.th` ใน `member/bin/...yml` ชี้ IP สาธารณะ อาจเป็น prod **ห้ามลองต่อ**

### 2.19 auth-service: reset-password OTP, change-password lock, token lifetime, guest company **[โค้ด develop-v2 + Chuck UAT 12-01/12-04]**
- `POST /security/external/reset-password`: `verifyStoreOTP(otp)` เช็คแค่มี key (TTL = OTP_EXPIRE_MINUTE วินาที/60 นับจาก verify-otp; DEV 120) ใช้ครั้งเดียว และ **ไม่ผูก username** (reset-pin เหมือนกัน)
- `POST /security/customer/change-password`: Redis key `changePassword_<authenId>`; บั๊กข้อความล็อก + นับเวลาจากครั้งแรก (ดู casebook 11-30→12-04); ค่าใน gwbo `backoffice.systemparametersystemparameterparamitem` (LOGIN_DELAY_TIME_1=60000 ms DEV)
- token: access 24 ชม., refresh 3 เดือน (`refreshtoken` ใน gwmscustomer); ไม่มี idle timeout
- `GET /managemst/companyaddrfromcustomer` (wallet-portfolio-service `ManageMasterService.getCompanyAddrFromCustomer`): customerId 0 (guest) → `company.code='0000'` default+owner; ผู้ใช้ → `ggwcustomer → ggwbranch → company`; guest token = Branch 1/B000 → company 0000 (DEV พิกัด 0000 ชี้สาทร ผิด)
- `POST /portfolio-service/topup-money/validate` (`AceWalletReadService`): FAIL ถ้าต่ำกว่า TOPUP_MIN / เกิน TOPUP_MAX

### 2.20 verify-pin ลำดับเช็ค + `LOCK_ACCOUNT` **[โค้ด auth-service `PinController` develop-v2 + Chuck UAT 2026-12-14]**
- ลำดับ: ระบบเปิด → ถ้า `CustomerStatus.BLOCK` ตอบ `LOCK_ACCOUNT` (`app.customer.status.block` "บัญชีของท่านถูกระงับการใช้งาน กรุณาติดต่อ Call Center") **ก่อนตรวจ PIN** → ตลาดเปิด (ถ้า isTrade) → ตรวจ PIN; `PIN_MAX_FAIL` เฉพาะใส่ PIN ผิดจนล็อกจริง
- แอปเคยรวม `LOCK_ACCOUNT` กับ `PIN_MAX_FAIL` → ขึ้น "ยืนยัน PIN เกินกำหนด" ทั้งที่ใส่ครั้งเดียว; แก้ GoldX `41bf015f` (`pin_verify_controller.dart`, `ggw_pin_controller.dart` → `CustomerService.forceLogout()`); Plus แก้ไฟล์เดียวกันแล้ว **ยังไม่ commit (12-15)**

### 2.21 socket `customer-status` (FREEZE) — เส้นทางและจุดอ่อน **[โค้ด micro-lib/standarddata/ggw.capp.socket + log แอป UAT 2026-12-14]**
- standarddata `broadcastCustomerStatus` POST `Constant.SOCKET_IO_CAPP_URL + "/broadcast-capp-customer"` — micro-lib `Constant.java:180` **hardcode** `http://socketio.goldgateway.co.th:3579` (ไม่แยก env; โดเมนนี้ NXDOMAIN บน DNS สาธารณะ 8.8.8.8) → ควรย้ายเป็น config ราย env
- `uatgwsocketio.goldgateway.co.th` (1.10.185.42) handshake socket.io :3804 ได้ 200
- เป็น **REST POST** ไม่ใช่ socket — Postman โหมด Socket.IO ขึ้น "Invalid URL"; **อย่าให้ user ยิงเอง** (ห้องจับด้วย `startsWith` จะเตะลูกค้าคนอื่นที่เลขขึ้นต้นเหมือนกัน)
- event ไม่ถูกเก็บย้อนหลัง: แอปพับ/หลุด socket ตอนระงับ → ไม่โดนเตะ จนไปเจอ `LOCK_ACCOUNT` ตอนใส่ PIN (§2.20)
- 12-14 เตะได้จริงแล้ว (log `[log] =-----> CUSTOMER_STATUS_IO: FREEZE` → /login + popup "บัญชีคุณถูกระงับชั่วคราว") โดย repo หลังบ้านไม่มี commit ที่เกี่ยว → น่าจะแก้ที่ infra (ยังไม่ยืนยัน ต้องถามหลังบ้าน)
- `CommonCore.console` = `dev.log` เห็นเป็นบรรทัด `[log] ...` เท่านั้น (ไม่ใช่ `I/flutter`) — log ที่ user แปะไม่มี `[log]` เลย ≠ event ไม่มา; ดัก event ชั่วคราวด้วย `socket.onAny((e, d) => debugPrint(...))` (socket_io_client 3.1.6 รองรับ) แล้ว**เอาออกก่อน commit**

### 2.22 `POST /backoffice-service/buy-sell/mobTrade/validate` — ลำดับเช็ค + ทางที่ได้ "ข้อยกเว้นที่ไม่คาดคิด" **[โค้ด trading-service develop-v2 + DB UAT 2026-12-14]**
- `BuySellController.mobTradeValidate` → `TradeWriteService.mobTradeValidate`: ระบบเปิด → หา customer → (WALLET) moneywallet `GET /moneywallet/sufficientwallet/{acc}?amount=` (ไม่พอ = FAIL ข้อความปกติ; moneywallet กลืน exception เองคืน false) → `checkBuySellAmount` (ยอดต่อวัน) → product จาก Hazelcast → `customerProductReadService.findByCustomerAndProduct` → canBuy/minimum/limit → ราคา realtime
- controller จับแค่ `InvalidTradeException`/`ValidatorException` (FAIL 200) — `DataNotFoundException` (micro-lib, `extends Exception` ตรงๆ) หลุดไป `catch (Exception)` → **500 `EXCEPTION`**
- เคสจริง 12-14: ลูกค้า 2394 (B005) ไม่มีแถว `backoffice.ggwcustomerproduct` (`ggwcustomerid`, `ms_product_id`) ของสินค้า 1004401241 "ออมทองคำ 96.5% (GRT)" ทั้งที่กลุ่ม B005-Def มีใน `ggwcustomergroupproduct` (`ggwcustomergroupid`, `ms_product_id`) และลูกค้าอื่น 19 คนมีแถว → BO ต้องเพิ่ม; backend ควรจับ `DataNotFoundException` ตอบ `app.trade.validate.can.buy`
- ค่า `ggwproduct`: `minimum_buy`/`buy_limit` (GRT = 100 / 100000), `buy_unit` BAHT = เกณฑ์ตรวจเป็นเงิน

### 2.23 การปัดทศนิยมซื้อ/ขาย **[โค้ด trading-service + micro-lib + แอป 2026-12-14]**
- backend คำนวณเอง ปัด `HALF_UP` ทั้งหมด: `BuySellService` ยอด = ราคา × น้ำหนัก `setScale(7)`; `TradeMapper.getTrade` price/amount `setScale(2)` หรือ **5 ถ้าเป็น `TradeFormDTOV2`**; qty `ROUND_QTY` = 10; micro-lib `Util`: `ROUND_QTY=10`, `ROUND_QTY_DISPLAY=7`, `ROUND_MONEY_AMOUNT_DISPLAY=2`
- ยังไม่ได้ไล่ว่า mobile เข้า V1 หรือ V2
- แอปไม่คำนวณ (หน้า `transaction_history_detail_page.dart`) แค่จัดรูป: เงิน `NumberFormat('#,##0.00')` = ปัดตามคณิตศาสตร์; กรัม `toGoldUnitFormat` = **ตัดทิ้ง** 5 ตำแหน่ง; ราคาต่อกรัม `toPriceFormat(round:false)` = **ตัดทิ้ง** 2 ตำแหน่ง (gold_x_core `double_extension.dart`)
- ตัวอย่าง: ซื้อ 1 สลึง = 0.25 × 15.2439 = 3.810975 g → จอ 3.81097; ยอด 3.810975 × 3,905 = 14,881.857 → 14,881.86 (เอากรัมบนจอคูณกลับได้ .84 ไม่ใช่บั๊ก)

### 2.24 ปุ่ม "เพิ่มบัญชีออมทอง" — โควตาต่อสาขา **[โค้ด master-service + DB UAT 2026-12-14]**
- แอปซ่อนปุ่มเมื่อ `portfolioDetail(GOLD_SAVING).length >= maxCreateSavingAccount` (`transaction_gold_saving_portfolio_page.dart:271`; ค่าเริ่ม 0)
- `GET /saving/gold-saving-config` (master-service `SavingController`) อ่าน Hazelcast `USAGE_CONFIG_LIST` key `NUMBER_OF_OPEN_ACCOUNT` ราย branch ← ตาราง `backoffice.ms_usage_config` (gwbo); ไม่มีแถว = ไม่ส่งค่า → แอปได้ 0 = ซ่อนทุกคน
- UAT 12-14: B005 (1004400011) = **3** (แก้ใน BO 09/12 16:31); ลูกค้าที่มี #1–#3 แล้วจึงไม่เห็นปุ่ม = ถูกต้องตาม config; บัญชีลูกค้าอยู่ `backoffice.ggwcustomeraccount` (`account_type` GOLD_SAVING/WALLET/GOLD_SPOT/GOLD_MARGIN)

### 2.25 แจ้งเตือน (กระดิ่ง) + ข่าวสาร **[โค้ด document-process ทุก branch remote + แอป 2026-12-14]**
- แจ้งเตือนอยู่ **document-process** `NotificationController` (`/notification-service/notification/*`): `getNotification-mob` (มีฟิลด์ `read`, กรองอ่าน/ยังไม่อ่านไม่ได้), `countUnReadNotification`, `readNotice` (ทีละ id) — **ไม่มี** read-all
- ข่าว `GET /standarddata/newslist` (+`/news?ishome=`) — เป็น standarddata แบบ SQL ใน config (§2.18 `conf_dataapitest`) ไม่ใช่โค้ด Java; `NewsInfo` ไม่มีสถานะอ่าน
- ถ้าจะทำแท็บข่าวสารแบบมี badge/ตัวกรอง/อ่านทั้งหมด → backend ต้องเพิ่มตารางอ่านข่าวรายลูกค้า + `isRead` + API อ่าน/นับ/อ่านทั้งหมด + param กรอง (สรุปให้ user 12-14 ยังไม่มีใครสั่งทำ)

### 2.26 QR เติมเงินจ่ายแล้วไม่เด้งหน้าสำเร็จ → ดู memory `reference_goldx_qr_payment_socket_config` (gwmsconf `SCBEntity.*.PAYMENT_GATEWAY_WEBSOCKET_QR`; UAT เคยชี้ devwebsocket แก้แล้ว 12-14)

## 3. ฐานข้อมูลที่ต่อได้ (อ่านอย่างเดียว)

| ฐาน | host:port | ใช้ทำอะไร |
|---|---|---|
| `gwbo` (schema `backoffice`; มี `mscenter`, `postgres` ด้วย) | `10.0.60.23:5321` | ข้อมูล BO — `receivemethodtype`, `tc_withdraw_gold`, `topupwallet`/`withdrawwallet` (ว่างใน DEV) |
| `gwmsshopping` | `10.0.60.25:5323` | `goldwithdraw.ggwgoldwithdraw` (ตารางที่ `/detail/gwithdraw` อ่านจริง) |
| `moneywallet` | host อยู่ใน Vault | **เข้าไม่ได้** (history/displaymapstatus/topupslip อยู่ที่นี่) |

- psql แบบ portable: `C:\Users\Dev\tools\pgsql16\bin\psql.exe`; รหัสผ่านอยู่ `C:\Users\Dev\tools\pgsql16\pgpass.conf` (ตั้ง `PGPASSFILE`) — **user ใส่บรรทัดเอง** อย่าพิมพ์/ขอรหัสผ่าน; ต้องต่อ VPN ACE_2 (FortiClient) — เคยต่อไม่ติด: อธิบายสาเหตุให้ user ได้ แต่ **ห้ามแก้/ล้างค่าความปลอดภัยของ VPN เอง**
- (11-18) `gwbo` อ่านได้จริงและมีข้อมูลซื้อขาย: `backoffice.tc_trade` (`unit_input`, `qty_input`, `side` BU/SE, `ms_product_id`, `create_date`), `backoffice.ggwproduct` (`NAME`, `NAME_TH`, `NAME_EN`), `backoffice.ggwproductunit` (`id`, `code`, `name`); `mscenter` ไม่มีคอลัมน์หน่วย. pgpass มี 2 บรรทัด (user `postgres`): `10.0.60.23:5321:*` และ `10.0.60.25:5323:gwmsshopping` — ต้อง `export PGPASSFILE='C:\Users\Dev\tools\pgsql16\pgpass.conf'` (หา pgpass ที่ `%APPDATA%\postgresql` ไม่เจอ); ดึงเป็นยอดรวมเท่านั้น ห้ามดึงข้อมูลลูกค้า
- ไฟล์ที่ user ต้องเปิดเอง **ห้ามวางใต้ `%APPDATA%`** (Claude desktop เป็น MSIX — ไฟล์ที่ shell ของ agent เขียนใต้ AppData ถูกย้ายไป `Packages\Claude_…\LocalCache` user มองไม่เห็น เคยทำให้ `pgpass.conf` หายจากสายตา user สองรอบ) ใช้ `C:\Users\Dev\tools\...` หรือโฟลเดอร์โปรเจกต์
- ภาษาไทยใน here-string ของ PowerShell ที่ส่งเข้า native exe (psql) กลายเป็น `?` → ใช้ `chr(3626)` / `repeat(chr(...),n)` ใน SQL; ผลอ่านกลับเป็นไทยปกติถ้าตั้ง `PGCLIENTENCODING=UTF8`

## 4. Socket ของแอป (4 ตระกูล) + เครื่องมือเช็คราคา

| socket | ตัวแปร env | ใช้ทำอะไร | เทคโนโลยี |
|---|---|---|---|
| **ราคาซื้อ/ขายสด** | `SOCKET_URL` | ราคาหน้าซื้อ-ขาย/เลือกผลิตภัณฑ์ (ซื้อ/ขาย/freeze/diff/lastUpdate) | STOMP ผ่าน SockJS (`stomp_dart_client`, `lib/service/socket_service.dart`) |
| ยอดกระเป๋า/สถานะระบบ/fee | `SOCKET_IO_URL` | event `portfolioWallet`, status, `receivefee`/`paymentfee` (DEV ใช้พอร์ต 3824) | socket.io |
| บังคับออกจากระบบ | `SOCKET_DEVICE_URL` | `.../tradingwebsocket/security/forceLogout` | — |
| แชท | `SOCKET_IO_CHAT_URL` | แชท (ทางเข้าเดียวคือปุ่มแชทลอยในหน้า shopping → ถูกซ่อนเมื่อ `thisGoldPlus=false`) | socket.io |

**ราคาสด (STOMP/SockJS)** **[โค้ด + รัน DEV]**
- URL ต่อ env: DEV `https://devwebsocket.goldgateway.co.th/tradingwebsocket/realtime-push/realtimePrice` · UAT `https://uatgwwebsocket.goldgateway.co.th/...` · PROD `https://gwwebsocket.goldgateway.co.th/...` (ค่าจริงอยู่ `SOCKET_URL` ใน `.env.*`)
- แอปต่อใหม่ทุก 5 วินาทีถ้าหลุด ส่ง token ใน header `Authorization`; subscribe `/realtimePrice/{branchCode}/backend/{customerGroupCode}` — สาขา/กลุ่มอ่านจาก token (Guest token ก็มี จึงเห็นราคาได้) เริ่มต่อใน `OauthRepository.connectSocket()`
- ข้อความ = JSON map `{ "<สาขา>-<สัญลักษณ์>": { productDTO, sellPrice, buyPrice, freeze, lastUpdate, diffSellPrice, diffBuyPrice } }` แอปตัดคำนำหน้าสาขา; ข้อความแรกสร้างรายการ ถัดไปอัปเดตเฉพาะคีย์ที่มี เก็บใน `allPriceRx`; หน้าซื้อขายหาราคาผ่าน `findProductPriceSocket`; ออมทอง (GTA) ใช้ `symbolGTA` จาก guest token
- ฝั่งหลังบ้าน: ที่เก็บราคาคือ Hazelcast `realtime-price` (map `REALTIME_PRICE`: Channel `BACKEND`/`FRONTEND` → สาขา → กลุ่มลูกค้า → สินค้า) อ่านโดย `wallet-portfolio-service` (`PriceService.getProductPrice`), `trading-service`, `document-process`, `master-service`; **เซิร์ฟเวอร์ที่ผลักราคาไม่อยู่ใน repo ที่ clone**
- ตัวเลขอื่นบนหน้าเดียวกัน (เงินในกระเป๋า ทองที่ใช้ได้ เครดิตรายวัน) **ไม่ได้มาจาก socket นี้** — มาจาก `portfolio-service/customer-account/all` และ socket.io `portfolioWallet`
- ผลลองยิง DEV (2026-10-20): ต่อ `wss://devwebsocket.goldgateway.co.th/tradingwebsocket/realtime-push/realtimePrice/websocket` ได้ ส่ง STOMP `CONNECT` ได้ `CONNECTED` **โดยไม่ส่ง Authorization**; SUBSCRIBE `/realtimePrice/B005/backend/B005-Def` ได้ข้อความทุก ~0.5 วินาที (~1.5–2 ข้อความ/วินาทีตอนตลาดเปิด) รวมสินค้า 1G/1BG/5BG/KG/GRT/GTA/G + GOLDSPOT/GOLDSPOTREF/USDTHB — **ข้อสังเกต: DEV ไม่ตรวจ token** (ยังไม่ได้ลอง UAT/PROD; ยังไม่เคยเห็นพฤติกรรมตอนตลาดปิด)
- **Postman** (WebSocket Request, URL ข้างบน `/websocket`): STOMP ต้องปิดเฟรมด้วยตัวอักษร NUL (`\0`) ซึ่งพิมพ์ในช่องข้อความไม่ได้ → ส่งแบบ **Binary/Base64** แทน:
  - CONNECT = `Q09OTkVDVAphY2NlcHQtdmVyc2lvbjoxLjIKaGVhcnQtYmVhdDowLDAKCgA=`
  - SUBSCRIBE (B005 / B005-Def) = `U1VCU0NSSUJFCmlkOnN1Yi0wCmRlc3RpbmF0aW9uOi9yZWFsdGltZVByaWNlL0IwMDUvYmFja2VuZC9CMDA1LURlZgoKAA==`
  - ต้องส่ง CONNECT แล้วค่อย SUBSCRIBE **ในการเชื่อมต่อรอบเดียวกัน** ลืมอย่างใดอย่างหนึ่งก็เงียบเหมือนกัน; "Disconnected 1000 Normal Closure" = ฝั่งเราปิดเอง ไม่ใช่ socket ตาย
  - ไฟล์สำเร็จรูป: `C:\Users\Dev\tools\price-socket\stomp-1-connect.bin`, `stomp-2-subscribe.bin`
- **สคริปต์เช็คสุขภาพ**: `powershell -ExecutionPolicy Bypass -File C:\Users\Dev\tools\price-socket\check-price.ps1 -Health` (ตัวเลือก `-Env dev|uat|prod -Branch B005 -Group B005-Def -Count N -MaxAgeSec 10`; ไม่มี `-Health` = พิมพ์ราคา N ข้อความ) ใช้เวลา ~8 วินาที ไม่ส่ง token
  - exit 0 `OK` · exit 1 `STALE` (ต่อได้แต่ `lastUpdate` ใหม่สุดเก่ากว่า `MaxAgeSec`; ตลาดปิด/freeze ก็ได้ STALE ได้ ไม่ใช่ socket ตายเสมอไป) หรือ `FAIL … NO price message` (subscribe แล้วเงียบ — ตัวป้อนราคาหยุด หรือสาขา/กลุ่มผิด) · exit 2 `FAIL` (เปิด WebSocket ไม่ได้ หรือเปิดได้แต่ไม่มี STOMP `CONNECTED`)
  - ทดสอบจริง 3 กรณี: OK, กลุ่มผิด (FAIL ไม่มีราคา), บังคับเกณฑ์ให้ STALE — กรณี exit 2 เขียนรองรับไว้แต่ **ยังไม่เคยเจอเหตุให้ทดสอบจริง**
  - ข้อจำกัด: เช็คฝั่งเซิร์ฟเวอร์ผ่าน `/websocket` ตรง (แอปต่อ SockJS + token) ปัญหาเฉพาะแอป/token หมดอายุ/เครือข่ายมือถือมองไม่เห็น; ถ้าวันหน้าเซิร์ฟเวอร์เริ่มตรวจ token สคริปต์ต้องเพิ่มการส่ง token; เวลาเทียบกับนาฬิกาเครื่องนี้ (ค่าติดลบปัดเป็น 0)
  - สคริปต์เป็น **ASCII ล้วนโดยตั้งใจ** (Windows PowerShell 5.1 อ่าน UTF-8 ไม่มี BOM ผิด — ถ้าจะใส่ไทยต้องบันทึกเป็น UTF-8 with BOM)

**Socket.IO (`SOCKET_IO_URL`, DEV `https://devgwsocketio.goldgateway.co.th:3824`)** **[โค้ดแอป + user ต่อ Postman สำเร็จ 2026-11-25]**
- แอป (`socket_io_service.dart`, `socket_io_client` 3.x, transport websocket อย่างเดียว) ส่ง header `Authorization` = JWT **ไม่มี `Bearer `**
- event ที่แอปฟัง: `connected`, `statusFrontSystem` (เปิด/ปิดฟีเจอร์ + `openBuy`/`openSell`/key ต่อฟีเจอร์ ถ้าไม่มีถือว่าเปิด), `statusGoldMarket` (`accualOpen`, `status:"Opened"`, `time`, `messageHeaderTh/En`, `messageBodyTh/En` — ไม่ Opened → ป๊อปอัปตลาดปิด), `reloadConfig`, `portfolioWallet`, `receivefee`, `paymentfee`, `errorSocket`
- Postman: New → **Socket.IO** (ไม่ใช่ WebSocket) · Client version v4 · Headers `Authorization` · แท็บ Events เพิ่มชื่อ + เปิด Listen — ต่อแล้ว server ส่ง `statusGoldMarket`/`statusFrontSystem` ปัจจุบันทันที ที่เหลือส่งเมื่อมีการเปลี่ยน (กระตุ้นจาก BO)

**Force logout (`SOCKET_DEVICE_URL`)** — กลไกเต็มดู §2.15; แอปฟังเฉพาะ `/forceLogout/0000/frontend/{token.connectionId}` และต้องได้ `result.connectionid` ตรงกับของตัวเอง

**บอทแจ้งสถานะ socket (ข้อเสนอ ยังไม่ทำ 2026-11-25)**: ครอบ `check-price.ps1 -Health` ด้วย Task Scheduler ทุก 1–5 นาที ส่งเข้าแชท (Telegram bot / Teams/Discord/Slack webhook / LINE OA Messaging API — LINE Notify ปิดแล้ว) เฉพาะตอนสถานะเปลี่ยน; รอ user บอกแพลตฟอร์ม + เครื่องที่เปิดตลอด; token/webhook ให้ user ใส่ไฟล์เอง

## 5. เครื่อง Mac สำหรับ build iOS **[รัน อ่านอย่างเดียว 10-19]**

- เข้า: `ssh max` → `aceadmin@192.168.102.70` (เดิมจดว่า `.28` — เปลี่ยนตาม DHCP เมื่อ 11-18; ตรวจจริงด้วย `ssh -G max | grep -i hostname`) (Macminiace, macOS 26.4.1, arm64, Xcode 26.4.1) คีย์ `C:\Users\Dev\.ssh\max_ed25519` (alias อยู่ใน `~/.ssh/config`); คำสั่งหลายบรรทัดส่งด้วย `ssh max 'zsh -s' < script.sh` (`zsh -lic "..."` ใน Git Bash พัง)
- โปรเจกต์บน Mac: `~/Flutter Project/` → `goldx-new/GoldX-Mobile`, `goldplus-new` (เป๋าทอง), `Gold_x_core`; ทุกตัว branch develop; `.fvmrc` ล็อก Flutter 3.27.4 แต่ default ของเครื่อง = 3.27.3 → ใช้ `fvm flutter ...`
- Apple Team ต่อแอป: เป๋าทอง `th.co.goldgateway.capp` = GOLDGATEWAY `N948CPULK8`; GoldX `th.co.ggw.goldx[.dev|.uat]` + vhgold = GOLDX COMPANY LIMITED `SKXBK69RB4` (Transporter ต้องล็อกอินให้ตรงทีม); signing Automatic, keychain มีแต่ Apple Development ไม่มี Distribution
- GoldX scheme: `goldx`/`goldxDev`/`goldxUat`/`vhgold`; build phase "Select Firebase config" ก๊อป `ios/GoogleService-Info-<ASSET_PREFIX>.plist` ทับ `ios/GoogleService-Info.plist` เอง; `ios/Runner/GoogleService-Info.plist` เป็นไฟล์ค้างเก่า
- ขอบเขต: user ให้ **ดู/ศึกษาเท่านั้น** — ยังไม่ได้ build อะไร; Archive/sign/อัปโหลดให้ user กดเอง (keychain ผ่าน SSH + ห้ามใส่รหัสผ่านแทน); จะย้อนอะไรต้องสรุปแล้วรอสั่ง; ถ่ายจอ/คุมจอ Mac ต้องได้สิทธิ์ Screen Recording หรือใช้ Claude desktop บน Mac (เสนอแล้ว user ยังไม่เลือก — **พักเรื่อง Mac ไว้ก่อน**)

- **อัปเดต 2026-11-18 [รัน อ่านอย่างเดียว]**: Mac ย้าย IP แล้ว — ตอนนี้ **`192.168.102.70`** (Wi-Fi `en1`, DHCP lease 7 วัน, gateway `.102.1`); `.28` เดิมไม่ตอบ. ตรวจที่อยู่จากเครื่องมือจริง: `ssh -G max | grep -i hostname`
- VNC/Screen Sharing: พอร์ต 5900 เปิด (`RFB 003.889`), security type ที่เสนอ 30,33,36,2,35 (**2 = รหัสผ่าน VNC ธรรมดา** เปิดอยู่ — `VNCLegacyConnectionsEnabled=1`, ไฟล์ `/Library/Preferences/com.apple.VNCSettings.txt` ลงวันที่ 11-11); RealVNC Viewer ต้องกรอก**รหัสผ่าน VNC (≤8 ตัว)** ไม่ใช่รหัสเครื่อง Mac; Firewall ปิด; มี AnyDesk (service) — ต่อด้วยรหัสเครื่องจึงไม่ผูก IP. อย่าตั้ง/รีเซ็ตรหัสเอง (แก้ระบบ)
- Plus บน Mac: `~/Flutter Project/goldplus-new`; `fvm flutter build apk|ipa -t lib/main.dart --release` **ห้ามใส่ `--flavor`**; แรม 8 GB swap เต็ม (Gradle daemon 5 GB); upload iOS ล้มได้เพราะ PLA ยังไม่ยอมรับ + ใบ Apple Distribution หมดอายุ (รายละเอียด memory `reference-goldplus-mac-build-and-store-signing`); ตรวจว่า build มาจากโค้ดที่ตั้งใจ = เทียบ mtime ของไฟล์ซอร์สกับเวลา `app-release.apk`

## 6. ข้อจำกัดของเครื่อง Windows นี้ (เขียนสคริปต์/query แล้วพังบ่อย)

- **ไม่มี python** (`python`/`python3` เป็น shortcut Microsoft Store) → ใช้ **Perl** (มากับ Git for Windows, มี `JSON::PP`) เช่นขุด `.jsonl` ของ session ทำ timestamp
- PowerShell 5.1: ไม่มี `head`/`tail`/`sed` (ใช้ `Select-Object -First/-Last`), ไม่มี `&&`; ไฟล์ `.ps1` ที่มีไทยแบบ UTF-8 ไม่มี BOM จะ parse พัง → ASCII ล้วน
- `git grep` บนต้นไม้ ERP (`red-erp-wildfly`) ช้ามาก (>3 นาที) → ใส่ `timeout` + จำกัด path; `grep -r` บน `C:\git\new-template` เกิน 3 นาทีแน่; `new-template` กับ `wildfly2` **ไม่ใช่ git repo**
- `sed s/a/b/` พังถ้าข้อความมี `/` → ใช้ Edit tool
- `.g.dart` ที่ build_runner ทำใหม่จะทำให้ `test/**/*.mocks.dart` ขึ้น modified (LF→CRLF) ไม่ต้อง commit
- **เช็ค line ending ก่อนแก้ไฟล์ config/skill (เคยเช็คผิดแล้วแปลงไฟล์ทั้งไฟล์โดยไม่จำเป็น 2026-10-21)**: skill (`~/.claude/skills/*`), memory, `~/oracle/ψ/**` เป็น **LF**; `~/.codex/AGENTS.md` และ `~/.claude/CLAUDE.md` เป็น **CRLF** — ตรวจด้วย `perl -ne '$n++; $c++ if /\r\n$/; END{print "$c/$n\n"}' <ไฟล์>` อย่าใช้ `grep -c $'\r'` ใน Bash tool นี้ (นับทุกบรรทัดผิดๆ ได้ 100%) แล้วคงรูปแบบเดิมของไฟล์นั้น

- **เครื่องมือตรวจที่ให้ผลผิดเงียบๆ (เจอ 2026-11-18)**: (1) `grep -c $'\r'` ใน Bash tool นับผิด → ใช้ `git ls-files --eol <ไฟล์>` (`i/lf w/crlf` = ปกติของ `autocrlf=true`) หรือ `perl -ne '$n++; $c++ if /\r\n$/; END{print "$c/$n\n"}'` (2) `bash /dev/tcp/host/port` รายงานพอร์ตที่เปิดอยู่ว่า "ปิด" (พอร์ต 22 ทั้งที่ SSH ใช้ได้) → ใช้ PowerShell `Net.Sockets.TcpClient` + `BeginConnect` + `WaitOne(3000)` (3) `Test-NetConnection` อาจค้างจนครบ 60 วิถ้าปลายทางไม่ตอบ → ใช้แบบ (2) (4) ที่อยู่ของ alias ให้ดูจาก `ssh -G <alias>` ไม่ใช่โน้ต/`ping` (ICMP อาจถูกกรอง)
- ตรวจเซิร์ฟเวอร์ VNC โดยไม่ล็อกอิน: `TcpClient` ต่อ 5900 → อ่าน 12 ไบต์ (`RFB 003.xxx`) → ส่งกลับ `RFB 003.889\n` → อ่าน 1 ไบต์จำนวน security type แล้วอ่านรายการ (1=ไม่มี, 2=รหัสผ่าน VNC, 30/33/35/36 = Apple เท่านั้น)

## 7. งานที่ค้างฝั่ง backend / BA (ณ 2026-10-21) — อย่าเริ่มทำฝั่งแอปก่อนได้คำตอบ

| # | เรื่อง | ต้องการจาก | หมายเหตุ |
|---|---|---|---|
| 1 | `GET /moneywallet/history` เพิ่มช่องทางชำระ/ธนาคาร/เลขบัญชี (4 ฟิลด์ข้อเสนอใน 2.2) | marut / ทีม moneywallet | ข้อความพร้อมส่งอยู่ในแชทวันที่ 10-20; ต้องเช็คด้วยว่าข้อมูลจริงมีครบ |
| 2 | `transaction-detail` เพิ่มธนาคาร/บัญชีที่หัก (ซื้อ/ออมทอง) | ทีม trading-service | ต้องรู้แหล่งข้อมูลก่อน (2.3) |
| 3 | BO เรียก `POST /pricingpromotion/fee/broadcast-fee` หลังบันทึก fee | ทีม BO/backend | + คืนค่า fee ทดสอบ DEV |
| 4 | แก้ TIS-620 mojibake ใน `remark` (เส้นเขียน) + ซ่อมแถวเก่า | marut | แอปแก้ไม่ได้ |
| 5 | `/detail/gwithdraw` สถานะ `success` ส่งหมายเหตุ Approve (`shopremark_a`)? + ขั้นรับของเก็บ remark? | marut + BA | |
| 6 | ป้ายสถานะเติมเงิน "ยกเลิก → ไม่อนุมัติ" | ข้อมูล: response ของรายการที่ BO ยกเลิก + แถวตาราง `displaymapstatus` | ยังไม่รู้ว่า backend แยก "BO ไม่อนุมัติ" ออกจากการยกเลิกแบบอื่นได้ไหม — **อย่าแก้ key `wallet_status_cancel` ก่อน** |
| 7 | เลข 0 บน iOS หลังเข้าระบบ | Chuck ของ `portfolio-service/customer-account/all` จากเครื่องที่เป็น + ผลลอง logout/login โดยไม่ลบแอป + บัญชีเดียวกันบน Android | ยังไม่รู้สาเหตุ |
| 8 | SCB consent หมดอายุ → deep link ตกหน้าไหน | Tester ส่ง log `uri:`/`param:` | ถ้าตกแถว LinkResult ไอคอนเขียว ต้องพิจารณาส่งไปหน้าเป็นกลาง |
| 9 | ข้อความระบบภาษาอังกฤษ ("AUTO Cancel OverTime Confirm Order", "Customer Over Time Receive") + แสดง/ซ่อนแถวหมายเหตุที่ว่าง | BA | |
| 10 | โค้ดที่ตั้งงาน auto-cancel 24 ชม. และตัวเขียน `ggwgoldwithdraw` ตอน Approve/รับของ | marut / เจ้าของ service shopping-POS | ไม่อยู่ใน repo ที่ clone |
| 11 | แถวค่าธรรมเนียม SA (`amount_flag = 3`) ในเอกสาร SE — ทิศเป็นเงินเข้า แต่กฎสีฝั่ง SA กลับ SE → แดง อาจผิดเฉพาะแถวนั้น | Chuck บัญชี SA ที่มีแถว remark "ค่าธรรมเนียม" / marut | เพิ่มเมื่อ 2026-11-04 |
| 12 | `/withdraw-money/validate` เช็คยอดที่ใช้ได้ + ยืนยันว่ารายการถอนเกินยอดไม่ถูกสร้างใน BO | marut | แอปกันแล้ว (ดู casebook) แต่ยอดในแอปอาจเก่า — ข้อความส่งต่อยังไม่ได้ร่าง |
| 13 | `/customer-account/all`: `isUserNoAccount` กลืน exception แล้วตอบ 200 เป็น 0 (ดู 2.8) → แยก error ออก + log | marut | เหตุการณ์ "มูลค่าทุกอย่าง 0" — ต้องการ Chuck ของ `customer-account/all` ตอนเกิด + log wallet-portfolio-service ช่วงนั้น |
| 14 | BA กำหนดข้อความเดียวแทน "ข้อยกเว้นที่ไม่คาดคิด" (แก้ที่ `messages_th` หรือให้แอปแทนเมื่อ `responseCode=EXCEPTION`) + backend ยืนยันความเสี่ยงหลังบันทึกรายการ (Redis/Kafka ล้ม, portfolio timeout) | BA + marut | ลิสต์สาเหตุอยู่ในไฟล์ `trade_error_popup_cases.xlsx` แท็บ 6 |

### อัปเดต 2026-11-19 — งานค้างเพิ่มจากรอบ 11-17 → 11-19 (ตารางด้านบนเป็นของ 10-21)
| # | เรื่อง | รอใคร | หมายเหตุ |
|---|---|---|---|
| 11 | แสดงหน่วยที่ลูกค้าเลือก (กรัม/สลึง) ในประวัติ/รายละเอียด | backend | micro-lib `TradeHistoryDTO`/`AceTradeDTO` + mapper (§2.10); แอปทำตามหลัง แล้วพอร์ตไป Plus |
| 12 | `nameEn` ของ socket ราคา / `display-graph` เป็นไทย | backend | §2.12 |
| 13 | `validate-email` ตอน `systemName` ว่างไม่เช็คตาราง customer | backend | §2.11 (ยังไม่ทดสอบ) |
| 14 | คำเรียกประเภท "ซื้อ/ออม" (EN `Buy/Saving`) + หัวข้อ `select_transaction_status` | BA | ตัวกรอง Wallet History |
| 15 | ยืนยัน `transactionType` ดิบของ "ออมตามใจ" (น่าจะ `BU`) + ดูหน้าจริงของตัวกรอง | user (บนเครื่อง) | ถ้าแถวออมไม่ขึ้นใต้ปุ่ม "ซื้อ/ออม" ต้องเช็ครหัสจริง |
| 16 | ตั้ง DHCP reservation ให้ Mac mini (`192.168.102.70`) | user/IT | ผมตั้งเองไม่ได้ (แก้ระบบ) |
| 17 | ~~QA ข้อ 4 (TC-UST-SCN-009-06-001) คีย์แปลหาย~~ | — | **ปิด 2026-11-25**: user ตัดสินว่าเคสนี้คือชื่อสินค้า EN → แก้ด้วย `name_en` (§2.17); เพิ่ม 14 key แล้วถอยออกทั้ง 2 แอป (คีย์ที่ใช้จริงแต่ไม่มีคำแปลยังอยู่ — ไม่แตะจนกว่าจะสั่ง) |

### อัปเดต 2026-11-25 — งานค้างจากรอบ 11-19 → 11-25
| # | เรื่อง | รอใคร | หมายเหตุ |
|---|---|---|---|
| 18 | TC-BS-SCN-003-07-004 ลำดับเช็คซื้อ (โค้ดจริง `TradeCheckProductService.checkLimitByProduct` เรียงกลับกับที่ BA สั่ง 22 ต.ค.) | BA/user | ยืนยันว่า "ซื้อเป็นบาท/น้ำหนัก" = `typeUnitBuy` ของสินค้า แล้วสลับ 2 สาขา ทั้ง 2 แอป (SKILL Gotcha 23) |
| 19 | ยืนยัน DEV/UAT มี `trading-service` `76863b9` (แลกทอง validate) | backend | ไม่งั้น TC-RDGOLD-SCN-004B-008 ไม่ผ่านด้วยเหตุ backend (§2.14) |
| 20 | ยืนยัน `requesttokenbyrefresh_mv3` + `verifylogin: N` ไม่ยิงเตะ/ไม่เขียนข้อมูล | backend | §2.15 |
| 21 | `validate-phone-number` ค้น customer.phone + `checkSystem` ว่าง=ทุกระบบ; mask Bearer ใน log `forceLogout`; ช่อง `/frontend/{username}` แนบ token | backend | §2.15–2.16 |
| 22 | ล็อกอินซ้อนตอนสลับบัญชีย่อย (ต้องปิด/ต่อ `SocketDeviceService` ใหม่ใน `switchAccount`/`onOtpCompleted`) | user สั่ง | แอปแก้ได้เอง |
| 23 | race แบบเดียวกับ multi-account ใน `register_controller.dart` (หน้าสมัครปกติ) | user สั่ง | SKILL Gotcha 25 |
| 24 | อัป Xcode 27 บน Mac ก่อน เม.ย. 2027 (ตอนนี้ Xcode 26.4.1 / iOS SDK 26.4 → warning 90725 ตอนอัปโหลด) | user | เช็ค macOS + Flutter 3.27.4 compat ก่อน |

## 8. จำลอง API ตอบช้า (เก็บหลักฐานเคส timeout) **[รันแล้ว 12-16]**

- สคริปต์นอก repo: `C:\Users\Dev\tools\delay-proxy\delay_proxy.dart [วินาที] [ปิดเองกี่วินาที]` ฟัง 127.0.0.1:9090 ส่งต่อ UAT แล้วหน่วงคำตอบ
- ต้องใส่ interceptor ชั่วคราว (`if (kDebugMode)`) ใน `http_service.dart` เปลี่ยน `baseUrl` เฉพาะ path ที่จะหน่วง + `adb reverse tcp:9090 tcp:9090` → Hot Restart
- หน้าต่างสคริปต์จะ**นิ่งรอ**จนแอปเรียกเข้ามา บอก user ก่อนเสมอ
- เสร็จแล้ว: `git checkout -- lib/api/http/http_service.dart` (เฉพาะเมื่อไฟล์ไม่มีงานอื่นค้าง), `adb reverse --remove tcp:9090`, ห้าม commit
