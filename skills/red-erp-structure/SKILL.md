---
name: red-erp-structure
description: แผนที่โครงสร้าง + สเปกละเอียดของระบบ red ERP เดิมทั้งระบบ (ทุกโมดูล ทุกเอกสาร ทุก flow ทุกรายงาน + ฟิลด์/ตาราง DB/สูตรคำนวณ/กฎ mapping/การลงบัญชี/ค่าตั้งค่า/SQL รายงาน + ซอร์สสำรอง) สำรวจจาก UAT 233 + DB red2 เมื่อ 2026-12-18 — ใช้เป็นต้นแบบสร้าง ERP ตัวใหม่โดยไม่ต้องเข้าระบบเดิม หรือเมื่อต้องรู้ว่าเอกสาร X มาจากไหน/ไปไหน อยู่โมดูลไหน ตารางอะไร สถานะอะไร ใครอนุมัติ. Trigger: /red-erp-structure, 'โครงสร้าง ERP', 'flow ERP', 'ERP ใหม่', 'ระบบเดิมทำอะไรได้บ้าง', 'มีโมดูลอะไรบ้าง', 'เอกสารนี้สร้างจากอะไร', 'business process', 'BP GEN_', 'workflow red', 'P2P', 'O2C', 'PR PO IB AP PV', 'SO OB AR STX RV', 'documenttype', 'ตารางของเอกสาร'. งานแก้รายงาน/ฟอร์ม/excel gen ใช้ /awaken-report, /awaken-form, /awaken-excelgen แทน
---

# red ERP — แผนที่โครงสร้างระบบเดิม (สำหรับสร้าง ERP ใหม่)

ข้อมูลทั้งหมดสกัดจากของจริง (อ่านอย่างเดียว) วันที่ **2026-12-18**:
- workflow config บน UAT 233 `E:\redr2_uat\wildfly-30.0.0.Final\standalone\deployments\redjaka.ear\conf\red\workflow` (7,265 ไฟล์)
- DB `red2` (192.168.24.137 — DB ที่ 233 ใช้) ตาราง `usermenu`, `userrole`, information_schema
- โค้ด `redjaka.ear` (jar/JSP) ใน `C:\git\new-template\...\redjaka.ear` + 233

ถ้าระบบเดิมถูกแก้หลังวันที่นี้ ข้อมูลอาจเก่า — สร้างใหม่ได้ด้วย `scripts/` (ดู `scripts/README.md`)

## เริ่มอ่านตรงไหน

| อยากรู้ | เปิดไฟล์ |
|---|---|
| ระบบสร้างด้วยอะไร โครงไฟล์/ตาราง workflow/posting/สิทธิ์ | `references/00-architecture.md` |
| เอกสารวิ่งข้ามโมดูลยังไง (P2P, O2C, ภาษี, สินทรัพย์, ทอง, CRM) | `references/01-end-to-end-flows.md` |
| รายละเอียดทีละโมดูล (master, เอกสาร, flow, การลงบัญชี, รายงาน, ข้อเสนอสำหรับระบบใหม่) | `references/modules/*.md` (ตารางด้านล่าง) |
| เอกสารทุกชนิด 642 ตัว + ตาราง DB + รหัสย่อย + จำนวนแถว UAT | `references/data/document-types.md` |
| ทุก BP 339 ตัว ทีละ flow (สถานะ, action, EJB) | `references/data/business-processes.md` (ใหญ่ — ใช้ Grep `### <BP>`) |
| BP ไหนส่งเอกสารให้ BP ไหน | `references/data/process-graph.md` |
| BP ตัวนี้อธิบายอยู่ไฟล์โมดูลไหน (ครบ 339 ตัว) | `references/data/bp-index.md` |
| เมนู Master/Transaction ทั้งต้นไม้ | `references/data/menu-master-transaction.md` |
| หน้าจอทุกตัวในเมนูทุก role + หน้าเครื่องมือ/admin | `references/data/screens-and-menu-pages.md` |
| รายงานทุกตัว (1,644 path) / เมนูรายงานมาตรฐาน | `references/data/reports-catalog.md`, `references/data/menu-reports-standard.md` |
| **สเปกละเอียดระดับฟิลด์/สูตร/SQL (สำหรับสร้างใหม่)** | `references/spec/README.md` (ดูหัวข้อถัดไป) |
| ไฟล์ต้นฉบับทั้งหมด (workflow XML, หน้าจอ/JSP/jrxml, Java ที่ถอดแล้ว) แบบบีบอัด ลบความลับแล้ว | `references/raw/README.md` |

## โมดูลทั้งหมด

| โมดูล | ไฟล์ | ขอบเขต |
|---|---|---|
| PC จัดซื้อ | `modules/PC-purchasing.md` | PR, PRI (PIA–PIE), PO, Contract, RFQ, IB/IB5 ใบรับ/คืนสินค้า, ผู้ขาย/กลุ่มจัดซื้อ/source list/market price |
| MM คลังและต้นทุน | `modules/MM-inventory.md` | GR, GI, AJ, Pricechange, TSR/TSO, Reservestock, ตรวจนับ, Periodend, ต้นทุนเฉลี่ย/มาตรฐาน, WIP, MRP, serial/batch |
| SD ขาย | `modules/SD-sales.md` | QT, SO, OB/OB5, RepairOrder, SOP, ราคา/เงื่อนไข/โปรโมชั่น/สมาชิก/rebate, วงเงิน |
| POS ขายหน้าร้าน | `modules/POS-retail.md` | POS IB/OB, ใบกำกับอย่างย่อ, ปิดสิ้นวัน, terminal |
| FI การเงิน | `modules/FI-ap-ar-payment.md` | AP1–AP7, AR1–AR7, PV, RV, PMR, CLR, PTX, STX, WHT, เช็ค/medium, ปรับปรุงหนี้, settlement, dunning |
| AC บัญชี/ภาษี/ปิดงวด | `modules/AC-gl-tax-closing.md` | GL, ผังบัญชี, รูปแบบลงบัญชี, special ledger, IX/OX/VF/WF, งบการเงิน, period lock/end |
| CO ต้นทุน/งบ/ธนาคาร | `modules/CO-cost-budget-bank.md` | cost/profit center, budget, QP/QR, bank statement/reconcile, โอนเงิน, ปันส่วน |
| AS สินทรัพย์ | `modules/AS-assets.md` | รับ/ขาย/โอน/ตัดจำหน่าย/ซ่อม/ตรวจนับ/ค่าเสื่อม |
| GOLD ธุรกิจทอง | `modules/GOLD-gold-business.md` | POS ทอง, ขายฝาก, ออมทอง, ผ่อน, ราคาทอง, GoldTrade/MatchOrder/Netting/Margin/KYC (GGW, GOLDX) |
| CRM สินเชื่อ/อสังหา | `modules/CRM-loan-property.md` | lead/prospect/contact, SUN loan 11 ขั้น, สัญญาต่างๆ, PDPA, campaign |
| Project/Job/Helpdesk/PM | `modules/PROJECT-job-helpdesk-pm.md` | โปรเจค/งาน, job*, helpdesk, ซ่อมบำรุง |
| HR / Payroll / เวลา | `modules/HR-payroll-time.md` | พนักงาน, ลา/OT/กะ/เวลา, เงินเดือน, อบรม, KPI, ประเมิน |
| CR Master กลาง + Admin | `modules/CR-master-admin.md` | คู่ค้า, สินค้า, องค์กร (สาขา/คลัง/BU), ปีบัญชี, system parameter, ผู้ใช้/role/เมนู, upload/migrate, API |

## สเปกละเอียด `references/spec/` (สร้างจากของจริง 2026-12-18)

| โฟลเดอร์ | เนื้อหา | จำนวน |
|---|---|---|
| `spec/documents/<MOD>/<Doc>.md` | การ์ดเอกสาร: ทุกฟิลด์ (Java type + DB type + null/default/key + ชื่อบนจอ TH + dropdown + บังคับ), คอลัมน์ที่มีแต่ใน DB, index, สูตร/เงื่อนไขบนหน้าจอ (JS), สถานะ/งาน, config รุ่นย่อย, lookup, mapping ที่สร้างเอกสารนี้, ฟอร์มพิมพ์ (jrxml SQL) | 642 + `INDEX.md` |
| `spec/processes/<MOD>/<BP>.md` | การ์ด BP: flow ทีละขั้น, predefine action ทุกตัว (เงื่อนไข/สูตร/EJB), ลิงก์ mapping, view/worklist, สิทธิ์ทำ/ย้อนแต่ละขั้น (role → flow), สายอนุมัติ | 339 + `_unreferenced.md` |
| `spec/mappings/<ชื่อ>.md` | สูตรเติมค่าทุกฟิลด์ตอนสร้างเอกสารปลายทาง (หัว + ตารางลูก + เงื่อนไข/lookup ต่อกลุ่มแถว) | 1,946 |
| `spec/calculations/` | `01` ยอดเงิน/ส่วนลด/VAT ต่อแถว (JS), `02` กลไกลงบัญชี/สต็อก/ต้นทุน/ยกยอด, `02b` documentmapping 51 ชุด, `03` เลขที่เอกสาร, `04` ภาษาสูตรใน workflow, `backend/*.md` สูตรฝั่ง server ต่อหมวด (FI-AC, MM-stock-cost, GOLD-KYC-API, CORE-pricing-promotion), `ui-js/` JS กลางต้นฉบับ | |
| `spec/database/` | ตารางระบบ (workflow runtime, ผู้ใช้/เมนู, log, integration), view 417 ตัว (SQL), trigger, ตาราง backup/temp ที่ตัดออก | 4,239 ตาราง/view |
| `spec/config-data/<MOD>.md` | ข้อมูลตั้งค่าที่ขับการคำนวณ (ผังบัญชี, glprocessformat, movementtype, ภาษี, ราคา, โปรโมชั่น, system parameter, รูปแบบเลขที่ ฯลฯ) — ลบรหัสผ่าน/ข้อมูลบุคคลแล้ว | 249 ตาราง |
| `spec/reports/<กลุ่ม>.md` | รายงานทุกตัวในเมนู: ช่องกรอง, SQL, คอลัมน์, ตัวแปรรวม, subreport, config grid/excel (`wfdownloadexcel`) และ drilldown | 441 ไฟล์ |
| `spec/pages/<กลุ่ม>.md` | หน้า JSP ที่เขียนเอง 2,830 ไฟล์ (API `acewebservice`, POS front, หน้า customize, ปิดงวด, admin, upload): พารามิเตอร์, ตารางที่อ่าน/เขียน, Facade/ฟังก์ชัน/BP ที่เรียก, หน้าที่เรียกต่อ | 249 กลุ่ม + `INDEX.md` |
| `references/raw/*.tar.gz` | ต้นฉบับเต็ม 4 ชุด (workflow 7,265 / conf 1,918 / red.war 9,817 / Java 6,754 ไฟล์) ใช้เมื่อสเปกไม่พอ | 62 MB |

ลำดับแนะนำตอนสร้าง ERP ใหม่: `00-architecture` → `01-end-to-end-flows` → `modules/<โมดูล>` → การ์ดเอกสาร (โมเดลข้อมูล) → `config-data` (master/ค่าตั้งต้น) → การ์ด BP + mapping (ลำดับงาน/กฎ) → `calculations` (สูตร/ลงบัญชี) → `reports` → เทียบผลกับข้อมูลเดิมใน DB

## แนวคิดหลักที่ต้องเข้าใจก่อน (สรุปจาก 00-architecture)

1. **ทุกอย่างคือเอกสาร** (documenttype) แบ่ง `master` / `transaction` / `backend`(posting) — ตารางหัว `<doc><doc>` + ตาราง item `<doc><doc><item>` FK `<DOC>ID`
2. **รหัสย่อย (variant)** เช่น AP1–AP7, IB/IB5, OB/OB5 = เอกสารชนิดเดียวกันต่างวัตถุประสงค์/flow (`businessdocumentextend`)
3. **Business Process (BP)** = ลำดับ flow ของเอกสาร: newFrom → update → confirm → approve → waitstate … และ BP หนึ่ง "รับ" เอกสารจาก BP อื่นผ่าน `src=<Doc>(<state>)@<BP>` → นี่คือเส้นทาง flow ของทั้งระบบ
4. **สถานะมาตรฐาน** new, wait/wait1/wait2, approvestate, active/active1..n, success, cancel (+ suffix ตาม flow)
5. **Posting** แยกเป็นเอกสาร backend (`Postgltx`, `Poststock`, `Post*subledger` ฯลฯ) ขับด้วย master `Glprocessformat`/`Movementtype`
6. **เมนู/สิทธิ์** ใน DB (`usermenu` ต้นไม้ต่อ role + `wfbprolelist`/`wfxmlsecurity` สิทธิ์ต่อ flow) — UI: Dashboard / Master / Transaction / Report / Release / myWorks
7. **รายงาน** JasperReports ใน `reportdefault/<MOD>/<X>/<NN>/<N>/` code `<MOD>-<X><NN>-<N>` + metadata drilldown/excel ในตาราง `wfdrilldownreport`/`wfdownloadexcel`
8. **namespace ลูกค้า** (standard, ngt, ep/NGG, sun, cien, hpt, ttn, goldgateway, malinda, maedam) — ระบบเดียวแต่มีเมนู/รายงาน/flow เฉพาะลูกค้าปนอยู่ ต้องแยก core ออกจาก customization ตอนออกแบบใหม่

## วิธีใช้ตอบคำถาม / ออกแบบระบบใหม่

- ถาม "เอกสาร X ทำอะไร มาจากไหน ไปไหน": Grep `data/document-types.md` หา X → Grep `data/process-graph.md` หา X → เปิด module ที่เกี่ยวข้อง
- ถาม "ขั้นตอนอนุมัติของ X": Grep `### <BP>` ใน `data/business-processes.md` ดู flow ที่ `act=approve` / `approvestate`
- ต้องการ field จริงของเอกสาร: `spec/documents/<MOD>/<Doc>.md` (Grep ชื่อเอกสารใน `spec/documents/INDEX.md`)
- ต้องการรู้ว่า field ถูกเติมจากเอกสารต้นทางยังไง: `spec/mappings/<ชื่อ mapping>.md` (ชื่อ mapping ดูจากการ์ด BP)
- ต้องการสูตรคำนวณ: หน้าจอ → หัวข้อ "สูตรคำนวณ" ในการ์ดเอกสาร + `calculations/01`; ฝั่ง server → `calculations/02–04` + `calculations/backend/`
- สเปกยังไม่พอ: แตก `raw/*.tar.gz` ลง scratchpad แล้วอ่านไฟล์เต็ม (อย่าแตกลงในโฟลเดอร์ skill)
- ระบุเสมอว่าข้อมูลมาจากวันที่สำรวจ และแยก "เห็นในไฟล์/DB จริง" กับ "อนุมาน"
- จำนวนแถว (rows) มาจาก UAT ไม่ใช่ production — 0 แถวไม่ได้แปลว่าลูกค้าไม่ใช้

## กติกาความปลอดภัย (ใช้ร่วมกับ skill red-erp-environment)

- สำรวจได้เฉพาะอ่าน: SELECT/SHOW, อ่านไฟล์, `scp` ดึงมาที่ scratchpad — ห้ามเขียน DB/ไฟล์บน 233 ถ้า user ไม่สั่ง
- รหัส DB อยู่ใน environment.md ส่วนตัว ห้ามใส่ใน skill/สคริปต์/ผลลัพธ์
- ห้าม start/restart WildFly เอง

## สร้างข้อมูลใหม่ (สรุป — รายละเอียด `scripts/README.md` และ `scripts/spec/README.md` สำหรับ spec/raw)

1. `scp -r red233:E:/redr2_uat/wildfly-30.0.0.Final/standalone/deployments/redjaka.ear/conf/red/workflow <scratch>/erp233/`
2. รัน SQL ใน `scripts/queries.sql` ด้วย `scripts/QueryRed.java` (env `RED_DB_URL/USER/PASS`)
3. `perl scripts/bp_flows.pl <workflow>/businessprocess > bp_flows.txt`; edges: `perl -CSD -ne 'if(/^== (\S+)/){$bp=$1;next} if(/src=([^|]*)/){my $s=$1; while($s=~/([\w.-]+)\(([^)]*)\)@([\w.-]+)/g){$e{"$3 --[$1:$2]--> $bp"}++}} END{print "$_\n" for sort keys %e}' bp_flows.txt` แล้วยุบเป็น `A -> B (DOC)` = `bp_graph.txt`
4. `perl scripts/doctypes.pl <workflow>/documenttype > doctypes.tsv`; variants จาก `businessdocumentextend` (ดึง `<business-documents type=…>` + ทุก `<business-document name=…>`) = `bd_variants.tsv`
5. `perl scripts/menu_tree.pl s6.out 285 > tree_285.md` / `5 > tree_5.md`
6. `perl scripts/build_catalogs.pl <dir> <skill>` และ `perl scripts/build_bp_and_menu.pl <dir> <skill>`
7. ไฟล์ modules/*.md เขียนด้วยมือ (สรุปจาก data) — ถ้า data เปลี่ยนมาก ต้องทบทวนด้วย

## สถานะความครบ (ตรวจ 2026-12-18)

- เอกสาร master+transaction 600 ชนิด: ถูกอธิบายในไฟล์ modules ทุกตัว (13 ตัว — Centercontactinter2–5, Suninterloan2–11 — ถูกอธิบายเป็นช่วง ไม่ได้แยกทีละตัว)
- BP 339 ตัว: ทุกตัวอยู่ใน `data/bp-index.md` พร้อมไฟล์โมดูล; 283 ตัวถูกระบุชื่อตรงในไฟล์โมดูล อีก 56 ตัวเป็น variant (`_NEW`, `_2level`, `_Deposit`, `CLT_0xx`) ที่ไฟล์โมดูลอธิบายแบบกลุ่ม — ดู flow จริงที่ `data/business-processes.md`
- BP 4 ตัวบน 233 เป็นไฟล์ว่าง (name="null", ไม่มี flow): `AA_001_CreateAssets`, `AA_002_transferAssets`, `GEN_IB_TO_PRC`, `GEN_MM_001_GR` — สำเนาใน checkout local ยังมี flow อยู่ (233 ≠ local)
- ไฟล์ modules ส่วนใหญ่เขียนโดย sub-agent จากข้อมูลชุดนี้; `CR-master-admin.md` เขียนจากแคตตาล็อก/เมนู/ชื่อตารางเป็นหลัก (ยังไม่ลง field-level) — แต่ละไฟล์มีหัวข้อ "ช่องว่าง/ยังไม่ยืนยัน" ท้ายไฟล์

### สเปกละเอียด (เพิ่ม 2026-12-18 ตามคำขอ "ลงแค่สกิลนี้ในคอมใหม่แล้วขึ้น ERP ได้")

มีครบ (สกัดจากของจริง): ฟิลด์ทุกเอกสาร 642 ใบ (นับ field row 39,859 จาก attribute 39,869 ใน XML), DB ทุกตาราง/view/trigger (ไม่มี stored procedure/event), flow + action + เงื่อนไข ทุก BP 339, สูตรเติมค่า mapping 1,946, สิทธิ์/สายอนุมัติต่อขั้น, ค่าตั้งค่า 249 ตาราง, SQL รายงาน 441 กลุ่ม, หน้า JSP ที่เขียนเอง 2,830 ไฟล์, ตรรกะฝั่ง server 4 หมวด + กลไกลงบัญชี/เลขที่/ภาษาสูตร, ซอร์สเต็มสำรองใน `raw/`

ข้อจำกัดที่ต้องรู้ (ห้ามมองข้าม):
- ข้อมูลทั้งหมดมาจาก **UAT** (ไม่ใช่ production) — ค่าตั้งค่า/จำนวนแถวอาจต่างจากลูกค้าจริง; หลายฟีเจอร์ UAT มี 0 แถว (เช่น ค่าเสื่อม ASD) จึงยืนยันผลจากข้อมูลไม่ได้
- `calculations/backend/*.md` อ่านจากโค้ด decompile ไม่ได้รันจริง; `GOLD-KYC-API.md` และ `MM-stock-cost.md` ประกอบจากร่างของ agent ที่หยุดก่อนตรวจทานรอบท้าย (ดูหมายเหตุหัวไฟล์) — คำว่า "ไม่มีผู้เรียก/โค้ดตาย" ต้องเช็คซ้ำกับ `spec/pages/` เพราะ JSP เรียก Java ตรงหลายจุด (เคยพบ: ตรวจปิดงวด F14_03–09 และล็อกงวด F14_01 ใช้จริงผ่าน JSP)
- ตรรกะบางส่วนอยู่ใน JSP โดยตรง (API `acewebservice`, POS front, หน้า customize) — สเปก `pages/` บอกแค่อินพุต/ตาราง/การเรียก ตัวตรรกะเต็มต้องเปิด `raw/red-war-sources.tar.gz`
- ไม่พบงานตั้งเวลาฝั่ง ERP (ไม่มี MySQL event, ไม่มี Windows task ของ ERP บน 233, มีคลาส quartz แต่ไม่มี config) — ตาราง `auto_create_*`/`api_std_tx_*` เป็นจุดรับข้อมูลจากระบบอื่น ประมวลผลโดย JSP `acewebservice/apiprocess/*` ที่ถูกเรียกจากภายนอก
- ความลับ (รหัสผ่าน DB, API key, token ใน URL ฯลฯ) ถูกแทนด้วย `[REDACTED]` — ระบบใหม่ต้องขอค่าจริงจากเจ้าของระบบ/ตั้งใหม่; IP/host ภายในยังอยู่ในไฟล์ (skill นี้เป็นของภายใน ห้ามเผยแพร่)
- โค้ดเดิมมีบั๊ก/จุดแปลกที่ถูกบันทึกไว้ในแต่ละไฟล์ backend (หัวข้อ "จุดผิดปกติ") — อย่าลอกตามโดยไม่ตัดสินใจกับ BA ก่อน
