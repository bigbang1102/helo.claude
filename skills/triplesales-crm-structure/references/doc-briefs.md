# ขอบเขตงานเขียนเอกสารแต่ละไฟล์ (ใช้สั่ง subagent)

ส่งให้ subagent ทีละไฟล์ = ส่วน "กติการ่วม" + ส่วนของไฟล์นั้น · เขียนลง `C:\git\triplesales-api\docs\legacy-crm\<ไฟล์>`
เสร็จแล้วแก้สถานะใน `00-README.md` เป็น ✅ และบันทึกใน SKILL.md ส่วน "บันทึกการเปลี่ยนแปลง"

## กติการ่วม (ใส่ทุก brief)

```
Context: we are documenting the existing Triple Sales CRM (live at uattriplesale / suncrm.acecloud.co.th) so a team
can build a brand-new system (no code porting) that still has every module and behaves like the real one. The doc must
be detailed enough to rebuild from without opening the old code.

Source (local read-only copy made with `git archive HEAD` from dev server 233; do not edit): <scratch>\legacy-src\
- crm = triplesale-crm (BFF WAR + JSF UI, a.k.a. triple_sale_main, context /triplesale), develop-v3 @7c282c0
- sm = triplesale-sm (CRM REST service, /triplesale-service/api/v1), develop @a1ba378
- auth = triplesale-auth (/triplesale-auth, Keycloak + keycloak-spi), develop @c51aabd
- common = triplesale-common (shared lib), develop @2defe5f
- chat = triplesales-enterprise-chat (/triplesale-chat + Socket.IO), develop-urgent @cd680e5
- chatbot = triplesales-enterprise-chat-bot, develop-urgent @d58a739
- ai = triplesales-ai (aihub-*, aitran-*, ocr-service), develop-urgent @f930d34
Hints only (Oct 2026, may be outdated — verify): C:\git\triple_sales_web\docs\analysis\01..04*.md
(do NOT use C:\git\triple_sales_web\docs\brd\* — that is the NEW system).

Rules:
- Read only. Don't modify sources. No DB/server/SSH/internet. No builds.
- Never copy secret values from any file (.env, secrets.properties, config.properties, yml). Property names only.
  No real customer/person data.
- Every fact from code you read; cite repo/path/File.java:line. Not read / inferred → "(ยังไม่ยืนยัน)".
- Thai (simple, short); identifiers/paths/fields/SQL in English. Markdown + tables; mermaid for non-trivial flows.
- For EVERY endpoint/servlet: method + full path, who may call it and where checked, request (params, body fields:
  name, type, required, validation, defaults), step-by-step flow (controller → service → repository; each query with
  tables, columns, joins, filters, sort, paging; external calls with URL+headers), every calculation as exact formula
  with rounding/date rules + code line, state transitions, response shape, error cases (status, code, message, when),
  side effects (writes, audit, notifications, files, cache).
- Also: tables/entities touched, enum/status lists, config property names; end with "ช่องว่าง / ยังไม่ยืนยัน" and
  "สิ่งที่ระบบใหม่ต้องมี (checklist)".
- Exhaustive; long output fine; write in parts (Write, then Edit to append).
- Final message ≤15 lines: file written, endpoints documented vs found, biggest gaps. Don't paste the doc.
```

## ขอบเขตต่อไฟล์

| ไฟล์ | ขอบเขต |
|---|---|
| `10-auth-session-permission.md` | `auth` ทั้งหมด (controller, Keycloak realm/client, keycloak-spi, scripts, postman, docs) · `common` ทั้งหมด (permission/visibility helper, filter, การหา branch/org) · `sm`: AuthenController, MeController, PermissionAdminController, ConfigAdminController, security config, filter, การหา user/employee/branch/role ของผู้เรียก, จุดที่ใช้กติกาการมองเห็นข้อมูล · `crm`: login servlet (`login_proxy` 3 ขั้น), logout, SessionTokenFilter, PageAccessRules, applicationSecurity.xml, web.xml session, session attribute ทุกตัว, เปลี่ยนภาษา (`?lang=`, `/me/preference`), key เมนู/ฟีเจอร์ (FEATURE_*, MODULE_*, CRM_<Area>_<Action>, Report_<CODE>_View, super_admin) · **รายการ role/permission ครบทุกตัว + จุดที่ตรวจ (file:line)** · mermaid: login, token, page guard |
| `11-opportunity-lead.md` | `sm` LeadController (~34 mapping) + ทุกอย่างข้างใต้: list/search/filter/sort/paging, create, update, detail, ขั้น/สถานะ (sale step, active status, lead status, won/lost/cancel/close), โอนงาน sales/ทีม/สาขา, สินค้า/material, demand, target month/year, ประวัติติดต่อ + นัดที่ผูกกับ lead, ไฟล์แนบ base64, อนุมัติ, เลขที่ lead, ทุกสูตร (ยอดเงิน, รวม, ส่วนลด, probability, อายุ, ระยะเวลา, จำนวน, วันที่), การมองเห็น · `crm` servlet ที่เรียก + JS/สูตรในหน้า lead*.xhtml · ไม่รวม endpoint master data แต่บอกว่าช่องไหนอ้าง master อะไร · ใช้ทั้งชื่อ lead และ Opportunity · mermaid stateDiagram วงจรชีวิต |
| `12-prospect-contact-activity-schedule.md` | `sm` ContactController (~11), ContactActivityController (4), ScheduleController (4), SalesController (4) + ข้างใต้: ลูกค้า list/search/detail/create/update, ตรวจซ้ำ, เลขรหัสลูกค้า, ประเภท/ที่อยู่/ผู้ติดต่อ/social, ไฟล์แนบ, ประเภท/ผลการติดต่อ + การผูกกับ lead, ปฏิทิน (นัด vs งาน, ช่วงวันที่, สถานะ, เตือน, ซ้ำ), sales/ทีม, ทุกสูตร (จำนวน, อายุ, วันติดต่อถัดไป, เกินกำหนด), การมองเห็น · `crm` servlet + JS ในหน้า contracts*, activity*, schedule*, contact_history · `BACKEND_BUG_*` / `BACKEND_LIMIT_*` |
| `13-masterdata-documents-rv.md` | `sm` MasterController (~36), DocumentController (6), RvController (9), ReferenceCascadeAdminController (3) + ข้างใต้: master ทุกรายการ (ตาราง, ตัวกรอง, scope บริษัท/สาขา, เรียง, cache, แปลภาษา) · เอกสารขาย (ชนิด, เลขที่, สถานะ, รายการ, ไฟล์, ผูกกับ lead/prospect) · RV ทุกสูตร (ยอด, VAT, ส่วนลด, ปัดเศษ, คงค้าง, วิธีจ่าย, จ่ายบางส่วน) · `crm` servlet + JS ในหน้า sales_doc*, sales_document*, quotation, supporting_documents, `/rvapi` · บอกฟอร์มที่เป็น mock |
| `19-db-schema-sm.md` | entity JPA + ตารางใน native SQL ทุกตัวของ `sm` และ `common`: schema, table, column (type/length/null), PK, FK, unique, โมดูล/endpoint ที่ใช้, คอลัมน์สถานะ/ลบแบบ soft/audit · mermaid erDiagram ตารางหลัก · ชื่อ property การต่อ DB, Redis, Flyway/Liquibase |
| `14-dashboard-drilldown-report.md` | `sm` DashboardController (4), DrilldownController (12) + ทุก query/สูตร KPI · `crm` servlet dashboard (`/dashboard/*`, `sundashboard/*`, `golddashboard`, `callChartApi`, `/goldapi/*`, drilldown) + หน้า dashboard*, drilldown*, tk_dashboard + JS/กราฟ · `dashboard-triplesale-service` ไม่มีซอร์ส → สัญญาจากฝั่งผู้เรียก ติด "(ไม่มีซอร์ส)" · รายงาน: report.xhtml, servlet รายงาน, `src/java/report_config.properties` (code, .jasper, param, column map), `web/resources/mock/report_mock.json`, วิธีออก PDF (`/red/rpt/jasperReport`), ต่อรายงาน: code, ชื่อ, ตัวกรอง, param, คอลัมน์ |
| `20-bff-servlets-and-pages.md` | `crm` ทั้งตัว: (1) topology จากมุม war (2) **servlet/filter/listener ทุกตัว** ตารางละแถว: class, url, method, `action`, upstream, การแนบ token/key, การแปลง req/res, การจัดการ error (กลืนเป็น 200?), cache, ตรวจ role + prose ตัวที่มี logic (`/docproxy` + FileServerAccess, upload, `/chat-api/*` + `/socket.io`, `/ai-api/*`, `/aihub-api/*`, aitran, `/rvapi`, report PDF, แปล master) (3) config ทุก key, web.xml, faces-config, feature flag, `versions` (4) **ทุกหน้า** ใน `web/pages` (backup แยกเป็นรายการ "ไม่นับ"): หน้าที่, URL+param, เมนู, role, servlet ที่เรียก, สูตร/validation ใน JS, จริง/บางส่วน/mock + template/inc/components/JS กลาง (5) ต้นไม้เมนู + key ที่คุม (6) i18n, realtime client |
| `30-ai-hub.md` | `ai/aihub-*` ทั้งหมด + Deploy, docs, sql, README, CLAUDE.md, docker-compose, .env.example, secrets.properties.example, versions · ผู้เรียก: `crm` (`/aihub-api/*`, `/ai-api/*`, `AiHubProxyServlet`, `ai_hub.xhtml` + `ai_hub.js`, key `aihub.*`) และ `C:\git\triple_sales_web\src\app\features\ai` · ครอบคลุม: สถาปัตยกรรม, runtime, ที่เก็บ, DB, provider + model id + param, auth (X-Api-Key, การส่งตัวตน), ทุก endpoint (HubController, ClaudeCodeGateway, PresentGuestController, AwsDiagnostics, Health, อื่น ๆ), **ทุกเครื่องมือ** (id, ทำอะไร, input, ไฟล์, prompt สรุป + quote สั้น, model, หลังประมวลผล, ผลลัพธ์, ที่เก็บ), library/files/history/connect/image-templates/present, **การนับ token + สูตรค่าใช้จ่าย + quota + billing export**, RAG (ingest, chunk, embedding, Lucene, retrieval), Claude Code gateway, ฝั่งหน้าจอ · mermaid: ภาพรวม, การรันเครื่องมือ 1 ครั้ง, การนับการใช้งาน |
| `31-ai-translator-ocr.md` | `ai/aitran-api`, `ai/aitran-engine`, `ai/ocr-service` (+ sql/docs/Deploy ที่เกี่ยว) · ทุก endpoint, pipeline แปล (ชนิดไฟล์, ตัดชิ้น, glossary, model, **สูตรราคา/ใบเสนอราคา**, ที่เก็บ local/s3, DB) · OCR (engine/model, ชนิดเอกสาร: สลิป, บัตรประชาชน, เอกสาร + ช่องที่ดึง, กติกาตรวจ/แปลงค่า, standard update) · ผู้เรียก `ai_translator.xhtml` + aitran action ใน `crm` + web |
| `33-chatbot-analytics-help.md` | `chatbot` ทั้งหมด (CustomerAnalytics, Topic, StaffAssistant, Chat, Diagnostics, Help, ProductImage*, TranslatorChat) + ANALYTICS.md, GREETING.md, PRODUCT_IMAGES.md, SALES_PLAYBOOK.md, AWS_COST_ANALYSIS.md · แหล่งข้อมูล (API/ตาราง), **สูตร metric ทุกตัว**, prompt, model, `X-Analytics-Key`, cache · ผู้เรียก (crm, chat, web) |
| `32-chat-omnichannel.md` | `chat` ทั้งหมด (16 controller, service, socket server, scheduler, sql, db-seed, specs, docs, manual) · ช่องทาง (LINE/FB/IG/web widget: เชื่อม, ตรวจ signature webhook, แปลงข้อความเข้า, API ส่งออก, สื่อ) · โมเดลบทสนทนา (สถานะ, มอบงาน, unread, SLA/เวลาตอบแรก, tag) · ผูกแชทกับลูกค้า CRM · quick message · bot hand-off · สูตร metric dashboard แชท · Socket.IO (namespace, room, event 2 ทาง + payload, auth) · ผู้เรียก `crm` (`/chat-api/*`, `/socket.io`, `chatbot.xhtml`), web, mobile · mermaid: ข้อความเข้า → เก็บ → push → ตอบ, bot hand-off |
| `40-frontends-web-mobile.md` | `C:\git\triple_sales_web` (develop-v3, อ่านอย่างเดียว: features, core, proxy*.conf*, config, docs/porting-guide.md) + `C:\git\triple_sales_mobile` (lib, ชื่อ host จาก .env_* ไม่เอาค่าลับ) + หน้า JSF ใน `crm/web/pages` เทียบ · ตาราง path → backend → host · ทุก feature/หน้าจอ: route, ทำอะไร, API ที่เรียก, สูตร/validation, สิทธิ์, ส่วนที่ mock · **ตารางโมดูล × (JSF, Angular, mobile, service, สถานะ)** · convention UI ที่ควรเก็บ |

## สถานะรอบแรก (2026-12-18)
สั่งครบ 10 brief (11 ไฟล์) แต่ subagent ทุกตัวหยุดเพราะโควตาใช้งานรายสัปดาห์เต็ม ก่อนเขียนไฟล์ใด ๆ — ต้องเริ่มใหม่ทั้งหมดหลัง 21 ธ.ค. 01:00


## สถานะรอบ 2 (2026-12-18 · หลัง user รีเซ็ตโควตา)

ทุกไฟล์เขียนเสร็จ: 10, 11, 12, 13, 14 (+ 14a ผู้ตรวจรวมจากผู้ช่วยย่อย), 19, 20, 30, 31, 32, 33, 40 · ผู้ตรวจสุ่มเทียบซอร์สทุกไฟล์ · แก้ 2 จุด (11 `permission.enforce` · 19 migration 36 ไฟล์)

บทเรียนสำหรับสั่งรอบหน้า:
- ผู้ช่วยที่แตกผู้ช่วยย่อยเอง: ผลของผู้ช่วยย่อยอาจวิ่งมาที่ main แทนที่จะถึงผู้ช่วยแม่ → ผู้ช่วยแม่รอค้าง · main ต้อง SendMessage บอกที่อยู่ไฟล์ร่าง หรือรวมผลเอง (เคสไฟล์ 14a, 20)
- สั่งให้เขียนลงไฟล์เป็นช่วง ๆ ตั้งแต่ต้น (Write แล้ว Edit ต่อท้าย) กันงานหายตอนโควตาเต็ม
- ผลจากผู้ช่วยย่อยดึงกลับได้จาก `~/.claude/projects/<proj>/<session>/subagents/agent-<id>.jsonl` (ข้อความ assistant สุดท้าย) — ไฟล์ `tasks/<id>.output` ว่างเปล่า
