# เอกสารระบบ Triple Sales CRM เดิม — สารบัญ

> ใช้เป็นสเปกต้นแบบสำหรับสร้างระบบใหม่ (ขึ้นใหม่ทั้งหมด ไม่ port โค้ด) · โมดูลต้องครบและพฤติกรรมตรงของจริง
> ข้อมูลจากซอร์สที่ดึงจากเครื่อง dev 233 เมื่อ **18 ธ.ค. 2569** (commit ดูใน `01-topology-and-repos.md`) · อ่านอย่างเดียว
> skill คู่กัน: `~/.claude/skills/triplesales-crm-structure/` (มีโน้ตหลักการ + วิธีใช้ + วิธีเขียนส่วนที่ยังขาด)

## สถานะ

| ไฟล์ | เนื้อหา | สถานะ |
|---|---|---|
| [01-topology-and-repos.md](01-topology-and-repos.md) | service ทั้งหมด · repo/branch/commit · พอร์ต · ที่อยู่แต่ละสภาพแวดล้อม · แผนภาพการเชื่อมต่อ | ✅ เสร็จ |
| [10-auth-session-permission.md](10-auth-session-permission.md) | auth 5 endpoint · Redis token · Keycloak + user-storage SPI · login_proxy 3 ขั้น · page guard · permission 116 รหัส (110 + 6 `_Sup`) + จุดที่ตรวจ · กติกามองเห็น lead R1–R9 · ภาษา | ✅ เสร็จ (ตรวจ `revoked_flag` ตรงซอร์ส) |
| [11-opportunity-lead.md](11-opportunity-lead.md) | โอกาสขาย (โค้ดเดิมเรียก lead): `LeadController` 33 endpoint ครบ · ขั้น/สถานะ · ส่งต่อ/ส่งคืน/มอบหมาย/ปิด · สินค้า · ด่านระดับคน + `_Sup` · BFF 21+7 servlet · ช่องว่าง | ✅ เสร็จ (ผู้ตรวจแก้ค่า `permission.enforce` ให้ตรง yml) |
| [12-prospect-contact-activity-schedule.md](12-prospect-contact-activity-schedule.md) | ลูกค้า (Prospect) 10 · การติดต่อ 3 · ปฏิทิน 3 · sales 3 endpoint ถึงระดับ SQL · endpoint เกี่ยวข้อง 9 · BFF 17 ตัว · ช่องว่าง 35 ข้อ | ✅ เสร็จ (ตรวจ `permission.enforce` ตรงซอร์ส) |
| [13-masterdata-documents-rv.md](13-masterdata-documents-rv.md) | sm 50 endpoint (master 35 · เอกสาร 5 · RV 8 · reference cascade 2) · BFF ~25 servlet + `/rvapi` · RV + สูตรเงิน · สูตรฝั่งหน้าเว็บ | ✅ เสร็จ |
| [14-dashboard-drilldown-report.md](14-dashboard-drilldown-report.md) | sm Dashboard 4 + `/sales` · Drilldown 12 mapping / 11 รายงาน (สูตร · SLA · ขอบเขต) · BFF dashboard 13 + gold 13 servlet · หน้า Sale Dashboard · สัญญา `dashboard-triplesale-service` (ไม่มีซอร์ส) · รายงาน 16 รหัส + param Jasper | ✅ เสร็จ |
| [14a-company-dashboard-detail.md](14a-company-dashboard-detail.md) | dashboard บริษัท 10 แท็บ ทีละบรรทัด (widget → field · สูตร client · ตัวกรอง → param · API · adapter) · frame KPI-EventMovement · frame ปฏิทิน · สรุปไทยด้านบน เนื้อหาภาษาอังกฤษ | ✅ เสร็จ (ผู้ตรวจรวมจากผู้ช่วยย่อย 6 ตัว · สุ่มเทียบ 3 จุดตรง) |
| [19-db-schema-sm.md](19-db-schema-sm.md) | 48 JPA entity · ~30 ตารางที่ใช้แค่ native SQL · ตารางเอกสาร/RV · RBAC · index · migration 36 ไฟล์ · ER diagram · Redis cache | ✅ เสร็จ (ตรวจ entity 48 ตรง · แก้จำนวน migration 37→36) |
| [20-bff-servlets-and-pages.md](20-bff-servlets-and-pages.md) | war: servlet 139/139 · filter/listener · `config.properties` ทุก key · หน้า JSF 87/87 + component 44/44 · เมนู + key สิทธิ์ · i18n th/en 3,118 key · สูตรฝั่งหน้าเว็บ · ช่องว่าง 15 ข้อ | ✅ เสร็จ (ตรวจจำนวน servlet/หน้า ตรงซอร์ส) |
| [30-ai-hub.md](30-ai-hub.md) | AI HUB: 10 HTTP mapping · เครื่องมือ 72/72 ตัว · model + prompt · สูตรค่าใช้จ่าย/เครดิต + ตารางราคา · โควตา (พนักงาน → ฝ่าย → บริษัท) · คลังเอกสาร · Claude Code gateway · หน้าจอที่เรียก | ✅ เสร็จ (ตรวจ `QuotaGate` ตรงซอร์ส) |
| [31-ai-translator-ocr.md](31-ai-translator-ocr.md) | AI แปลภาษา: aitran-api 24 entry point · aitran-engine (ไม่มี HTTP · เฝ้าโฟลเดอร์/S3) · สูตรราคา + ใบเสนอราคา PDF · ocr-service 8 endpoint · ผู้เรียก · 9 แผนภาพ | ✅ เสร็จ |
| [32-chat-omnichannel.md](32-chat-omnichannel.md) | แชท: 68 endpoint / 14 controller · ช่องทาง LINE / FB / IG / WhatsApp / TikTok (ลายเซ็น webhook · แปลงข้อความ · ส่งออก · ไฟล์) · Socket.IO 4 event · การมองเห็น/ผูกลูกค้า · dashboard แชท · บอท | ✅ เสร็จ (ตรวจจำนวน endpoint/controller ตรง) |
| [33-chatbot-analytics-help.md](33-chatbot-analytics-help.md) | chatbot: 29 endpoint / 9 controller · สูตรคะแนนลูกค้า 5 ด้าน + level + segment (มีตัวอย่างคำนวณ) · help bot · ผู้ช่วยพนักงาน · รูปสินค้า | ✅ เสร็จ (ตรวจเกณฑ์ segment ตรงซอร์ส) |
| [40-frontends-web-mobile.md](40-frontends-web-mobile.md) | routing backend · Angular ทีละ feature · mobile ทีละหน้าจอ · module matrix 50 แถว · ข้อตกลง UI · ภาคผนวก A หน้า JSF ทีละหน้า | ✅ เสร็จ (ตรวจอ้างอิงสุ่ม 3 จุดตรง) |

ทุกไฟล์เขียนเสร็จ 18 ธ.ค. 2569 · ผู้ตรวจสุ่มเทียบ `file:line` กับซอร์สทุกไฟล์ และแก้ 2 จุด (ไฟล์ 11 ค่า `permission.enforce` · ไฟล์ 19 จำนวน migration) · ขอบเขตงานของแต่ละไฟล์เก็บไว้ใน skill (`references/doc-briefs.md`) ใช้สั่งเขียนเพิ่ม/อัปเดต

## วิธีอ่าน

1. เริ่มที่ `01-topology-and-repos.md` เพื่อเห็นภาพว่ามี service อะไร คุยกันยังไง
2. ทำโมดูลไหนของระบบใหม่ → เปิดไฟล์ของโมดูลนั้น (11–14, 30–33) · ตารางอยู่ที่ 19 · หน้าจออยู่ที่ 20 และ 40
3. ทุกข้อในเอกสารอ้าง `repo/path/File.java:line` · ข้อที่ไม่ได้เห็นในโค้ดเขียนว่า "(ยังไม่ยืนยัน)"
4. ท้ายทุกไฟล์มี "ช่องว่าง / ยังไม่ยืนยัน" และ "สิ่งที่ระบบใหม่ต้องมี (checklist)"

## ข้อควรรู้ก่อนใช้

- ระบบเดิมคำว่า **lead** = โอกาสขาย · ระบบใหม่เรียก **Opportunity** (Lead ในระบบใหม่ = ข้อมูลลูกค้าก่อนเป็น Prospect)
- ไม่มีซอร์สของ `dashboard-triplesale-service` และ `.jrxml` ของรายงาน → เขียนจากฝั่งที่เรียกเท่านั้น
- เอกสารวิเคราะห์ชุดเก่า (ต.ค. 2569) อยู่ที่ `C:\git\triple_sales_web\docs\analysis\01–04` — ใช้เป็นแนวทาง แต่อาจล้าสมัย
- ไม่มีค่า secret ในเอกสารชุดนี้ (มีแต่ชื่อ property)
