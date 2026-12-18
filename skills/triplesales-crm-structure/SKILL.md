---
name: triplesales-crm-structure
description: แผนที่โครงสร้างระบบ Triple Sales CRM เดิมทั้งระบบ (BFF war + หน้า JSF, triplesale-service/sm, auth/Keycloak, dashboard, รายงาน Jasper, chat omnichannel + Socket.IO, chatbot, AI HUB, AI แปลภาษา, OCR, web Angular, mobile Flutter) สำรวจจากซอร์สบนเครื่อง 233 เมื่อ 2026-12-18 — ใช้เป็นต้นแบบสร้าง CRM ตัวใหม่ (ขึ้นใหม่ ไม่ port โค้ด) หรือเมื่อต้องรู้ว่าโมดูล/หน้าจอ/API เดิมทำงานยังไง คำนวณยังไง อยู่ repo ไหน. Trigger: /triplesales-crm-structure, 'โครงสร้าง CRM', 'CRM เดิม', 'triple sales เดิม', 'triple_sale_main', 'triplesale-crm', 'triplesale-sm', 'triplesale-service', 'triplesale-auth', 'AI hub ทำยังไง', 'aihub', 'aitran', 'ocr-service', 'triplesale-chat', 'chatbot analytics', 'BFF servlet', 'login_proxy', 'sundashboard', 'report_config', 'flow API เดิม', 'ระบบเดิมคำนวณยังไง'. งานเขียนโค้ดระบบใหม่ใน triplesales-api ใช้ CLAUDE.md ของ repo นั้นเป็นหลัก
---

# Triple Sales CRM เดิม — แผนที่โครงสร้าง (สำหรับสร้าง CRM ใหม่)

ข้อมูลทั้งหมดมาจากซอร์สจริง (อ่านอย่างเดียว) วันที่ **2026-12-18** — ดึงจากเครื่อง dev 233 ด้วย `git archive HEAD` (ไม่เขียนอะไรบน 233)
ระบบเดิมถูกแก้หลังวันนี้ = ข้อมูลอาจเก่า → ดึงใหม่ตาม "วิธีดึงซอร์ส" ด้านล่าง แล้วเทียบ commit

**เอกสารเต็มติดมากับ skill นี้ที่ `references/legacy-crm/`** (15 ไฟล์ · 4.9 MB · snapshot 18 ธ.ค. 2569) → ใช้ได้ทุกเครื่องที่คัดลอกโฟลเดอร์ skill ไป
ต้นฉบับที่แก้ได้อยู่ใน repo triplesales-api `docs/legacy-crm/` (เครื่องเดิม `C:\git\triplesales-api\docs\legacy-crm\` · ยังไม่ commit ณ 18 ธ.ค.) · มีทั้งสองที่ = ใช้ตัวที่ใหม่กว่า · แก้เอกสาร = แก้ต้นฉบับแล้วคัดลอกมาทับ `references/legacy-crm/`

## ใช้บนเครื่องใหม่
- **คัดลอก**: ทั้งโฟลเดอร์ `~/.claude/skills/triplesales-crm-structure/` (มี `SKILL.md` + `references/`) ไปไว้ที่ `~/.claude/skills/` ของเครื่องใหม่ · แค่นี้อ่าน/ตอบ/ออกแบบจากเอกสารได้ครบ ไม่ต้องต่ออะไร
- **ที่ไม่ติดไปด้วย**: ซอร์สสำเนา 7 repo (`<scratch>\legacy-src\` เป็นโฟลเดอร์ชั่วคราวของเครื่องเดิม) · repo `triple_sales_web` / `triple_sales_mobile` · เอกสารวิเคราะห์ ต.ค. → ต้องการเทียบโค้ด/เติมเอกสาร ให้ดึงซอร์สใหม่ตาม "วิธีดึงซอร์ส"
- **ดึงซอร์สใหม่ต้องมี**: alias SSH `red233` ใน `~/.ssh/config` (`HostName` = เครื่อง 233 ใน LAN ออฟฟิศ · `User` = บัญชีของผู้ใช้ · `IdentitiesOnly yes`) + key ที่ 233 ยอมรับ (ห้ามคัดลอก key ลง skill / แชท) · ต้องอยู่ในเครือข่ายเดียวกับ 233 หรือ VPN
- **สร้างระบบใหม่ต้องมีเพิ่ม**: repo `triplesales-api` (branch `develop-urgent`) + CLAUDE.md + `docs/guide/` + `docs/standards/` ของ repo นั้น · ฐาน DEV / Vault / Keycloak DEV ตามที่ CLAUDE.md ระบุ — skill นี้ให้แค่ "ของเดิมทำอะไร" ไม่ใช่โค้ดหรือสเปกที่ตัดสินแล้ว
- path แบบ `C:\...` ในไฟล์นี้และในเอกสาร = ของเครื่องเดิม · เครื่องใหม่ให้แทนด้วยที่อยู่จริง

## Step 0 (ทุกครั้ง)
1. อ่าน `references/legacy-crm/00-README.md` (หรือต้นฉบับใน repo ถ้ามีและใหม่กว่า) → สารบัญ + สถานะแต่ละไฟล์
2. อ่านหัวข้อ **โน้ต** ด้านล่างให้ครบก่อนตอบ/ออกแบบ
3. คำถามที่เอกสารยังไม่มี → อ่านซอร์สในสำเนา (ข้อ "ซอร์สอยู่ไหน") แล้ว**เติมกลับเข้าเอกสาร** ตาม `references/doc-briefs.md`

## ซอร์สอยู่ไหน

| ชื่อ | repo | บนเครื่อง 233 | สำเนาบนเครื่องนี้ (ชั่วคราว) |
|---|---|---|---|
| `crm` BFF war + JSF (เดิมชื่อ `triple_sale_main`) | `triplesale/triplesale-crm` `develop-v3` | `D:\Dev-Project\CRM_PROJECT\GIT\triplesale-crm` (SVN: `...\triple_sale_main`) | `<scratch>\legacy-src\crm` |
| `sm` = triplesale-service | `triplesale/triplesale-sm` `develop` | `D:\Dev-Project\CRM_PROJECT\Service\triplesale-sm` | `<scratch>\legacy-src\sm` |
| `auth` | `triplesale/triplesale-auth` `develop` | `...\Service\triplesale-auth` | `...\auth` |
| `common` | `triplesale/triplesale-common` `develop` | `...\Service\triplesale-common` | `...\common` |
| `chat` | `triplesales-enterprise/triplesales-enterprise-chat` `develop-urgent` | `D:\Dev-Project\AWS_SageMaker\GIT\triplesales-enterprise-chat` | `...\chat` |
| `chatbot` | `triplesales-enterprise/triplesales-enterprise-chat-bot` `develop-urgent` | `...\AWS_SageMaker\GIT\triplesales-enterprise-chat-bot` | `...\chatbot` |
| `ai` (AI HUB + aitran + OCR) | `triplesales-enterprise/triplesales-ai` `develop-urgent` | `...\AWS_SageMaker\GIT\triplesales-ai` | `...\ai` |
| web Angular | `triplesale/triple_sales_web` `develop-v3` | — | `C:\git\triple_sales_web` (repo ใช้งานของ user · อ่านอย่างเดียว) |
| mobile Flutter | `triplesale/triple_sales_mobile` | — | `C:\git\triple_sales_mobile` |

`<scratch>` = โฟลเดอร์ชั่วคราวของ session ที่สำรวจ (เครื่องเดิม `C:\Users\Dev\AppData\Local\Temp\claude\471dfc7fa17db752\8dc14c17-4009-48c3-98a8-9aa1446e064b\scratchpad`) · ถูกลบได้ทุกเมื่อ และไม่มีบนเครื่องอื่น → ดึงใหม่ลงโฟลเดอร์ไหนก็ได้ แล้วเทียบ commit กับที่ระบุใน `references/legacy-crm/01-topology-and-repos.md` (ตาราง repo · เช่น crm `7c282c0` · sm `a1ba378` · ai `f930d34`)

### วิธีดึงซอร์ส (อ่านอย่างเดียว)
เครื่องนี้ **clone จาก GitLab ไม่ได้** (บัญชีไม่มีสิทธิ์ repo พวกนี้ → "project could not be found") ให้ stream จาก 233 แทน — ใช้ **Bash tool** (PowerShell pipe ทำไฟล์ binary พัง):
```bash
ssh red233 "git -c safe.directory=* -C D:/Dev-Project/CRM_PROJECT/Service/triplesale-sm archive --format=tar HEAD" > sm.tar && mkdir sm && tar -xf sm.tar -C sm
# repo ใหญ่ ระบุ path: crm → src web pom.xml README.md test (ไม่เอา lib/manual 170MB)
# ai → aihub-* aitran-* ocr-service sql docs Deploy README.md CLAUDE.md pom.xml docker-compose.yml .env.example secrets.properties.example versions
```
- คำสั่ง PowerShell บน 233 (เครื่อง Windows, shell = cmd) ให้ส่งแบบ `powershell -NoProfile -EncodedCommand <base64 UTF-16LE>` — quote ธรรมดาพังเสมอ · ตัดบรรทัด `#< CLIXML` ออกจากผล
- `git` บน 233 ต้องมี `-c safe.directory=*` (เจ้าของโฟลเดอร์คนละ user) ไม่งั้น remote/log ว่างเปล่า
- **ห้ามเขียนอะไรบน 233** (ไม่สร้าง zip/temp บนนั้น) · ห้ามคัดลอก `.env`, `secrets.properties*` (ไม่ใช่ `.example`)

## โน้ต — หลักการของระบบเดิม (อ่านก่อนทุกครั้ง)

> ✔ = เห็นในซอร์สเองวันที่ 18 ธ.ค. · ◐ = จากผลสำรวจ ต.ค. 2569 (`C:\git\triple_sales_web\docs\analysis\02-backend-auth-api-i18n.md`) ยังไม่ได้เทียบโค้ดรอบนี้

1. **เบราว์เซอร์ไม่คุยกับ service ตรง** — war `/triplesale` เป็น BFF (139 `@WebServlet` · หน้า JSF 87 + component 44 ✔ ไฟล์ 20) ถือ token ไว้ใน HTTP session (`ss_access_token`) แล้วแนบ Bearer / `X-Api-Key` ให้เอง · เบราว์เซอร์มีแค่ cookie `JSESSIONID` ◐ → ระบบใหม่ต้องตัดสินใจว่าจะเก็บแบบ BFF หรือให้ SPA ถือ token เอง
2. **service หลังบ้าน**: triplesale-service (`sm`, :3300 `/triplesale-service/api/v1`) · triplesale-auth (:3310 + Keycloak) · dashboard-triplesale-service (:3307 **ไม่มีซอร์ส**) · triplesale-chat (REST :3320 + Socket.IO :3321) · chatbot (:8082) · aitran-api (:8095) · aihub-api (:8096) · ocr-service (:8181) · JasperReports server เดิม (`/red/rpt/jasperReport`) · file server O2O ✔ (พอร์ต/ path ดู `references/01-topology-and-repos.md`)
3. **login 3 ขั้น** ผ่าน `POST /login_proxy` (action `login` → ถ้า `requires_org_selection` → `branches` → `select-org`) แล้วดึง `/auth/user-detail` + `/me/roles` เก็บลง session ◐
4. **token อายุ `expires_in` (3600 s) · refresh token เก็บไว้แต่ไม่เคยใช้** → หมดอายุแล้วเด้งไปหน้า login · `SessionTokenFilter` ตอบ 302 (หน้า) หรือ 401 `{authRequired, responseCode: NO_TOKEN|TOKEN_EXPIRED}` (fetch) ◐
5. **สิทธิ์ = role string** จาก `GET /triplesale-service/api/v1/me/roles` (cache ใน session จน login ใหม่) · เมนูใช้ `FEATURE_*`/`MODULE_*` · ปุ่มใช้ `CRM_<Area>_<Action>` · รายงานใช้ `Report_<CODE>_View` · หน้าใช้ตาราง `PageAccessRules` · `super_admin` ผ่านทุกอย่าง · ไม่มี role = มองไม่เห็นอะไร ◐ · `triplesale.page.guard.enabled=true` ✔
6. **รูป response ไม่เหมือนกันทุกเส้น**: ตัวใหม่ `{timestamp,status,message,result,meta{page,perPage,total,totalPages}}` · ตัวเก่า `result.items[]+result.total` หรือ `result.result[]` · BFF หลายตัว**กลืน error เป็น 200 + `[]`/`{}`** ◐ → ระบบใหม่ใช้มาตรฐานเดียว (ดู CLAUDE.md ของ triplesales-api)
7. **แบ่งหน้าไม่เหมือนกัน**: `page+perPage` (lead/prospect/schedule/contact-activity/chat) กับ `page+pageSize` (documents/rv/drilldown/master) · หน้าจอเดิมเป็น infinite scroll 20 แถว ◐
8. **ไฟล์แนบส่งเป็น base64 ใน JSON** (ไม่มี multipart ใน sm) · เพดาน backend 15,000,000 byte · หน้าเว็บจำกัด `triplesale.upload.max.bytes=14680064` (14 MB) ✔ · ไฟล์ดึงผ่าน `/docproxy` + allow-list host ◐
9. **ภาษา th (ค่าเริ่ม) + en** · `messages_th/en.properties` 3,118 key ต่อภาษา (✔ ไฟล์ 20 · ต.ค. นับได้ ~2,838) · master data จาก backend เป็นไทยล้วน BFF แปลชื่อจังหวัด/อำเภอ/ประเทศเองด้วย `masterdata_*.properties` · login ทุกครั้งบังคับไทย ◐
10. **โมดูลที่เป็น mock / ต่อไม่ครบ** ใน JSF: promotion, market plan, petitions (PT/TK), ฟอร์มเอกสารขายใหม่ qt/bk/ob/aq/ad, `sales_document_*` ◐ → อย่านับเป็นฟีเจอร์ที่ "ทำงานจริง" โดยไม่ดูโค้ด
11. **realtime** = Socket.IO v4 (Netty-SocketIO ใน chat :3321) · event `message:new`, `conversation:update`, `socket:error` (server→client), `conversation:join` (client→server) · war proxy แบบ long-polling เท่านั้น ◐
12. **AI HUB** ✔ (จาก `ai/README.md`): หน้า `ai_hub.face` → war `AiHubProxyServlet` (เช็ค session, ใส่ `X-Api-Key`, แนบ actor, log เมนู) → `aihub-api /aihub-api/tools/{tool}` (multipart) → Amazon Bedrock: Claude Sonnet/Haiku (us-east-1) สำหรับข้อความทุกเครื่องมือ · Stability (รูป, us-west-2) · Luma Ray2 (คลิป) · Transcribe (ถอดเสียงประชุม th-TH) · Nova 2 Multimodal Embeddings + Lucene ในตัว (คลังเอกสาร) · สร้างเพลงในตัวเอง (.wav/.mid)
    - โมดูล: `aihub-core` (Bedrock client, อ่านไฟล์, ที่เก็บผล, สัญญา `HubTool`) · `aihub-document` (doc-analyze, doc-summary, doc-ask, data-analyze, meeting) · `aihub-content` (slides .pptx, image, video, music) · `aihub-developer` (code, claude-code gateway) · `aihub-knowledge` (strategy, howto, diagram draw.io, library-*) · `aihub-usage` (log token ต่อ user/สาขา/เครื่องมือ/model ลง PostgreSQL, ประวัติ `ai.aihub_history` + ไฟล์ S3) · `aihub-app` (รวม jar + `chat` แผงขวา)
    - เพิ่มเครื่องมือ = class `implements HubTool` เป็น `@Component` (ToolRegistry เห็นเอง) + ลิงก์ topbar + section ใน `ai_hub.xhtml` + renderer ใน `ai_hub.js`
    - กันพลาด: ทุกเส้นต้องมี `X-Api-Key` (ว่าง = 503) · จำกัดงานพร้อมกัน 8 · เนื้อหาไฟล์ห่อในแท็ก `<document>` + สั่งห้ามทำตามคำสั่งในไฟล์ · JSON เสียให้ model แก้ 1 ครั้ง · โดนตัดที่เพดาน token ลองใหม่ 2 เท่า · PDF สแกนแปลงเป็นรูป ≤1568px ไม่เกิน 12 หน้า
13. **ช่องว่างที่ไม่มีซอร์ส**: `dashboard-triplesale-service` (ไม่อยู่บน 233) · `.jrxml`/SQL รายงาน Jasper · ส่วนของ O2O/ERP → เขียนสเปกจากฝั่งผู้เรียกเท่านั้น และติดป้าย "(ไม่มีซอร์ส)"
14. **คำศัพท์**: โค้ดเดิม `lead` = โอกาสขาย = **Opportunity** ในระบบใหม่ · Lead ในระบบใหม่ = ข้อมูลลูกค้าก่อนเป็น Prospect → เขียนทั้งสองชื่อทุกครั้งที่อ้าง
15. **config ที่เปิดอยู่ใน commit นี้ชี้ UAT** (`uattriplesaleo2o.acecloud.co.th`) + เครื่อง acedemo (chat/AI) · PRD = `suncrm.acecloud.co.th` ✔

## โน้ต — ข้อค้นพบจากเอกสารเต็ม (✔ เทียบซอร์สแล้ว 18 ธ.ค. · รายละเอียด + `file:line` อยู่ในไฟล์ที่วงเล็บ)

**สิทธิ์ / ความปลอดภัย** — ของเดิม "หลวม" เกือบทุกชั้น ระบบใหม่ต้องปิดโดยค่าเริ่ม (deny by default) ไม่ลอกพฤติกรรม
- **สิทธิ์ 2 ชุดไม่ตรงกัน**: crm (BFF) ตรวจ **ชื่อ role** จาก `/me/roles` · sm ตรวจ **รหัส permission** 116 ตัว (110 + 6 `_Sup`) ผ่าน `@RequirePermission` → `AccessControlServiceImpl` · chain employee → ตำแหน่ง → `rolepositionname` → `role_permission` · ชื่อบางกลุ่มฝั่ง crm (`Chat_*`, `Report_*`, `CRM_RV_*`, `super_admin`) ไม่มีใน sm · RV: BFF `CRM_RV_*` vs sm `Document_RV_*` (10 · 13)
- **`permission.enforce`**: ค่าเริ่มในโค้ด `false` แต่ `application.yml` ตั้ง `${PERMISSION_ENFORCE:true}` → มีผลจริง true เว้นแต่ server ตั้ง env (ค่าบน server ยังไม่ยืนยัน) · false = ไม่มีสิทธิ์ก็แค่ log WARN (10 · 11 · 12)
- **การมองเห็นโอกาสขาย** กฎ R1–R9 · `lead_employee_access` ไม่เคยถูกถอน (`revoked_flag` มีแต่ `'N'` · ตั้งใจ "เห็นแล้วเห็นต่อไป") · `_Sup` ของ ปิด/ปิดขั้น/มอบหมาย/ส่งต่อ/ส่งคืน ไม่ตรวจการมองเห็นก่อน · detail/contact-history ตรวจแค่บริษัท · `return-groups` ไม่ตรวจบริษัท (10 · 11)
- **token**: crm ไม่เคย refresh และไม่เรียก logout ของ auth → หมดอายุ = เด้ง · logout แล้ว token ยังใช้ได้ใน Redis · อายุจริงไม่ชัด (realm 3600 / script 86400 / idle 86400 vs 900) (10)
- **ตรวจที่หน้า ไม่ตรวจที่ API**: servlet เขียนข้อมูลส่วนใหญ่ไม่ตรวจ role · page guard ล้ม = ปล่อยผ่าน · 9 หน้าไม่ได้ลงทะเบียน · `/goldapi/*` (open proxy) + `/T-*` Excel 11 ตัวอยู่นอก filter login (20 · 14)
- **บริษัท/ผู้สร้างมาจากเบราว์เซอร์**: `ggwBranch`, `createByName`, `createTime`, owner ส่งจาก client (14) → ระบบใหม่เอาจาก session ฝั่ง server เท่านั้น
- **token จริงหลุดลง log**: curl dump ของ BFF เขียน Bearer ลง server log และหน้าต่าง Log ในแอป (20 · 11) · ค่าที่ bind SQL log ระดับ TRACE (19)
- **SQL ต่อ string**: `/rvreport`, `/report-pdf`, `loginsso` (ยังลงทะเบียน · เก็บ password ใน session) · webhook เก่ามี SQL injection + ฝัง token (20 · 13)
- **error กลายเป็นข้อมูลว่าง**: `sendGET` คืน `""` เมื่อไม่ใช่ 200 · servlet เขียนข้อมูลตอบ 200 แม้ backend ล้ม · ไม่พบ/ไม่มีสิทธิ์ใน sm มักตอบ 400 (20 · 11 · 12)

**ข้อมูล / DB**
- ไม่มี DDL ของตารางหลัก (`lead`, `ggwprospect`, `rv`, เอกสาร) ใน repo — O2O สร้าง · **ไม่มี FK / unique เลย** · `txno` ซ้ำได้ · migration 36 ไฟล์รันมือ ไม่มีตารางจำว่ารันแล้ว (19)
- เลขเอกสาร = เวลา + สุ่ม 4 หลัก · `genid` / `detailorderno = MAX+100` ไม่มี lock → ชนได้ · lead / WFS ไม่มี `version` (11)
- key ของ ERP / O2O อยู่ในตาราง `conf_parametervalue` ไม่ใช่ Vault (13 · 19)
- ERP `customer_create` ยิงแบบ async ก่อน commit (11)

**สูตร / การคำนวณ**
- **สูตร KPI ของ dashboard บริษัท / Sun อยู่ใน `dashboard-triplesale-service` ที่ไม่มีซอร์ส** หน้าจอแค่จัดรูปแบบ → ธุรกิจต้องนิยามใหม่ (14) · ไม่มี `.jrxml` → คอลัมน์/SQL รายงานไม่รู้ (14)
- datebasis ของ dashboard: `contact` = `ggwprospect.contact_date` · `lead` = `lead.txdate` · `wfs` = `workflowstep.txdate` แถวแรก · แท็บสถานะล็อก `contact` (14)
- RV: `outstanding` ไม่หักภาษี ณ ที่จ่าย + ปนสกุลเงิน · หน้า RV ฝัง VAT 7% ไม่ส่ง `vatType` (13)
- chatbot วิเคราะห์ลูกค้า: คะแนน 5 ด้าน (purchase/loyalty/engagement/interest/…) + level + segment · VIP ยอดรวม ≥ 800,000 · HIGH_VALUE เฉลี่ย/บิล ≥ 100,000 · INACTIVE ไม่ซื้อ > 120 วัน (ตั้งค่าได้) (33)
- KPI-EventMovement: วันเป้าหมาย = วันเริ่ม + SLA ของระดับงาน (`Hour`/`Day` ตัวพิมพ์ตรงเท่านั้น) (14)
- AI HUB: ค่าใช้จ่าย/เครดิตต่อ model + โควตา พนักงาน → ฝ่าย → บริษัท (โค้ดบังคับครบ แม้ doc ของ hub บอกแค่บริษัท) · ตรวจโควตาล้ม = ให้ผ่าน (cache 10–30 s) · GPT / image-edit 13 ตัว / Lyria ไม่มีราคา (30)

**ฟีเจอร์ที่ "ดูมี" แต่ไม่ทำงานจริง** (อย่านับเป็นสเปก)
- ฟอร์มเอกสารขาย QT/BK/OB/AQ/AD/RV2 เก็บแค่ localStorage `sdMock.v1` ไม่มี API (13 · 20 · 40)
- dashboard บริษัท: ตัวกรองจังหวัดเปิดไม่ได้ · ปุ่มเรียง/ค้นหาใน popup ไม่มี handler · ปฏิทินดึง 20 รายการแรกทุกเดือน · ปุ่มลบในปฏิทินไม่มี handler (14)
- แชท: ไม่มีมอบหมายห้อง (`assigned_to` ไม่มีใครเขียน) · ไม่มีสถานะห้อง/แท็ก/hand-off · ตอบ Meta/WhatsApp เกิน 24 ชม. ไม่ได้ · ไฟล์ WhatsApp/TikTok เปิดไม่ได้ (32)
- ocr-service ไม่มีงานธุรกิจเรียก (CRM ใช้ Google Vision ตรง) · ไม่ตรวจลายเซ็น JWT (31) · help bot ไม่ส่ง `X-Api-Key` (33)
- มือถือยังไม่เรียก triplesales-api ตัวใหม่ · เว็บใหม่ต่อรายงานได้ 3/18 · DrillDown key คอลัมน์ไม่ตรง sm 10/11 รายงาน (40 · 14)

**สิ่งที่ระบบใหม่ต้องตัดสินเอง (BA)**: สูตร KPI dashboard ทั้งชุด · คอลัมน์รายงาน 16 ตัว · ปี พ.ศ./ค.ศ. (Forecast/แชทใช้ พ.ศ. ที่อื่น ค.ศ.) · เพดานไฟล์แนบ (เว็บ ~15 MB / API ใหม่ 10 MB) · การถอนสิทธิ์เห็นโอกาสขาย · reopen / approval / noti ของโอกาสขาย (ของเดิมไม่มี) · promotion / คำร้อง / แต้มสะสม / role admin (ของเดิม mock)

## โน้ต — กติกาการทำงานกับ skill นี้

- **อ่านอย่างเดียว** ทุก repo เดิม และเครื่อง 233 · ห้ามต่อ DB ของระบบเดิม (O2O · ERP · suncrm) จาก skill นี้
- **ห้าม port โค้ด** — เอกสารนี้ใช้เข้าใจพฤติกรรม แล้วเขียนใหม่ตามมาตรฐานของ `triplesales-api` (CLAUDE.md ของ repo นั้นชนะเสมอ)
- กติกาที่เจอในโค้ดเดิม = **ข้อสมมติ** ไม่ใช่ข้อตัดสินธุรกิจ (ตาม CLAUDE.md triplesales-api ส่วน 1) → ใส่ส่วน 9 ของ spec พร้อม `FAST-DEBT(REQ)` ถ้าเอาไปใช้
- ห้ามคัดลอกค่า secret (key, password, token, client secret, connection string) ลงเอกสาร/แชท — ชื่อ property เท่านั้น · ไม่ใส่ข้อมูลลูกค้าจริง
- ทุกข้อในเอกสารต้องมี `repo/path:line` · ไม่ได้เห็นเอง = "(ยังไม่ยืนยัน)" · อ่านโค้ดไม่เจอ ≠ ไม่มี
- เอกสารวิเคราะห์ชุด ต.ค. (`triple_sales_web/docs/analysis/01–04`) = คำใบ้ ไม่ใช่ความจริง — เทียบโค้ดก่อนเชื่อ
- **อย่าใช้ `triple_sales_web/docs/brd/*`** เป็นข้อมูลระบบเดิม — นั่นคือ dashboard ของ**ระบบใหม่** (triplesales-api)

## เริ่มอ่านตรงไหน

| อยากรู้ | ไฟล์ (ใน `references/legacy-crm/` · ต้นฉบับ repo `docs/legacy-crm/`) |
|---|---|
| มี service อะไร พอร์ต ที่อยู่ repo branch | `01-topology-and-repos.md` |
| login / session / role / สิทธิ์หน้า-ปุ่ม | `10-auth-session-permission.md` |
| โอกาสขาย (lead) ทุก endpoint + สถานะ + สูตร | `11-opportunity-lead.md` |
| ลูกค้า / การติดต่อ / ปฏิทิน | `12-prospect-contact-activity-schedule.md` |
| master data / เอกสารขาย / RV ใบรับเงิน | `13-masterdata-documents-rv.md` |
| dashboard / drilldown / รายงาน Jasper | `14-dashboard-drilldown-report.md` |
| dashboard บริษัท 10 แท็บ + frame KPI-EventMovement + frame ปฏิทิน ทีละบรรทัด | `14a-company-dashboard-detail.md` (สรุปไทยด้านบน · เนื้อหาอังกฤษ) |
| ตาราง DB ทั้งหมด + ER | `19-db-schema-sm.md` |
| servlet ทุกตัวของ war + หน้า JSF + เมนู | `20-bff-servlets-and-pages.md` |
| AI HUB ละเอียด | `30-ai-hub.md` |
| AI แปลภาษา + OCR | `31-ai-translator-ocr.md` |
| แชท omnichannel + Socket.IO | `32-chat-omnichannel.md` |
| chatbot (analytics / help / ผู้ช่วย) | `33-chatbot-analytics-help.md` |
| หน้าจอ web/mobile เรียก API อะไร + ตารางโมดูล | `40-frontends-web-mobile.md` |

สถานะแต่ละไฟล์ (✅/⏳) ดูใน `00-README.md` · ขอบเขตงานของแต่ละไฟล์ (ใช้สั่ง subagent เขียน/เขียนต่อ) อยู่ใน `references/doc-briefs.md`

## วิธีตอบคำถาม / ออกแบบระบบใหม่

- "โมดูล X เดิมทำอะไรได้บ้าง" → ไฟล์ของโมดูล + `40-frontends-web-mobile.md` (ตารางโมดูล) + ส่วน checklist ท้ายไฟล์
- "endpoint/หน้านี้คำนวณยังไง" → grep ชื่อ path ในไฟล์ 11–14/20 → ถ้าไม่มี อ่านซอร์ส `sm/src/main/java/com/crm/ace/triplesale/...` (controller → service → repository) แล้วเติมเอกสาร
- "AI hub ทำยังไง" → `30-ai-hub.md` (เครื่องมือ 72 ตัว · สูตรค่าใช้จ่าย · โควตา) · ภาพรวมย่อในโน้ตข้อ 12
- "ขึ้นระบบใหม่ครบทุกโมดูลได้ไหม" → ตอบตามตารางด้านล่าง ห้ามบอกว่าครบถ้ายังมีช่องว่าง

### ความพร้อมต่อโมดูล (ตารางโมดูล 50 แถวใน `40-frontends-web-mobile.md` ส่วน 4)

| กลุ่ม | ราว | ใช้ skill เป็นต้นแบบได้แค่ไหน |
|---|---|---|
| ทำงานจริงในระบบเดิม (login · ลูกค้า · โอกาสขาย · การติดต่อ · ปฏิทิน · RV · เอกสารสินเชื่อ · drilldown · แชท · chatbot · AI HUB · AI แปล) | 31 | ได้ — ระดับ endpoint · SQL · สูตร · ข้อผิดของเดิม |
| มีอยู่แล้วในระบบใหม่ (Lead คำใหม่ · Waitlist · Forecast · Smart Doc · ผู้ช่วยพนักงาน) | 5 | ไม่ต้องใช้ — ดู repo triplesales-api |
| mock / ไม่เคยทำจริง (promotion · แผนเดินตลาด · แต้ม · role admin · เช็คอิน · คลังสินค้า · push · ฟอร์ม QT/BK/OB/AQ/AD …) | 11 | ไม่ได้ — ต้องให้ BA ออกแบบใหม่ |
| บางส่วน (คำร้อง JDBC ตรง · ตั้งค่าองค์กร/พนักงานอยู่ใน O2O · QR LINE) | 3 | ได้บางส่วน |

ช่องว่างที่เอกสารเติมไม่ได้ (ไม่มีซอร์ส): สูตร KPI dashboard บริษัท/Sun (`dashboard-triplesale-service`) · `.jrxml` รายงาน 15 รหัส (อยู่บน Jasper server ERP `reportdefault/CRMG/...` · ค้น repo red ERP บนเครื่องเดิมแล้วไม่พบ 18 ธ.ค.) · DDL ตารางหลัก (O2O สร้าง) · ฝั่ง O2O/ERP · branch auth `feat/login-requires-org-selection-multibranch` ยังไม่ดึง
- ตอบเสมอว่าข้อมูลมาจากวันที่สำรวจ และแยก "เห็นในโค้ด" กับ "อนุมาน"

## บันทึกการเปลี่ยนแปลง

- 2026-12-18: สร้าง skill · ดึงซอร์ส 7 repo · เขียน `00-README.md`, `01-topology-and-repos.md` · สั่งผู้ช่วย 10 ตัวเขียนไฟล์ 10–40 แต่หยุดหมดเพราะโควตาใช้งานรายสัปดาห์เต็ม (รีเซ็ต 21 ธ.ค. 01:00) → ยังไม่มีไฟล์ 10–40
- 2026-12-18 (รอบ 2 · user รีเซ็ตโควตา): ผู้ช่วยเขียนไฟล์ 10–40 ครบ 13 ไฟล์ · ผู้ตรวจสุ่มเทียบซอร์สทุกไฟล์ แก้ 2 จุด (ไฟล์ 11 ค่า `permission.enforce` · ไฟล์ 19 จำนวน migration 37→36) · เพิ่มหัวข้อ "ข้อค้นพบจากเอกสารเต็ม" · สำเนาเอกสารทั้งชุดเก็บใน `references/legacy-crm/` (snapshot · ต้นฉบับอยู่ใน repo triplesales-api ยังไม่ commit)
- 2026-12-18 (รอบ 3): ทำให้ใช้บนเครื่องใหม่ได้ — ชี้เอกสารไปที่ `references/legacy-crm/` เป็นหลัก · เพิ่มหัวข้อ "ใช้บนเครื่องใหม่" + ตาราง "ความพร้อมต่อโมดูล" · `references/01-topology-and-repos.md` ซ้ำกับใน `legacy-crm/` (เหมือนกันทุกตัวอักษร)
