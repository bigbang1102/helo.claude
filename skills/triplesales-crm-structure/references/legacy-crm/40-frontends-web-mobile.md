# 40 · หน้าจอทั้ง 3 ชุด — JSF เดิม · Angular web · Flutter mobile (แผนที่โมดูล · หน้าจอ · API · การคำนวณฝั่ง client)

> เขียน 18 ธ.ค. 2569 จากการอ่านซอร์สอย่างเดียว (ไม่ build · ไม่รัน · ไม่ยิง API · ไม่ต่อ DB)
> ใช้เป็นสเปกต้นแบบให้ระบบใหม่ (ขึ้นใหม่ ไม่ port โค้ด) มีโมดูลครบและทำงานเหมือนของจริง
> ไม่มีค่า secret (มีแต่ชื่อ property / ชื่อตัวแปร) · ไม่มีข้อมูลลูกค้า / บุคคลจริง

**ที่มาของซอร์ส และ prefix ที่ใช้อ้างอิง**

| prefix | ที่อยู่ | branch @ commit |
|---|---|---|
| `web/` | `C:\git\triple_sales_web` (Angular) | `develop-v3` @ `e1c630c8` (18 ธ.ค. 2569) |
| `mobile/` | `C:\git\triple_sales_mobile` (Flutter + GetX) | `feature/ChatBot` @ `69d4a97` (6 พ.ย. 2569) |
| `jsf/` | `…\scratchpad\legacy-src\crm\web\pages` (หน้า JSF / PrimeFaces ของ war `/triplesale`) | `triplesale-crm` `develop-v3` @ `7c282c0` (ดู `01-topology-and-repos.md`) |
| `jsrc/` | `…\scratchpad\legacy-src\crm\src\java` (bean / servlet / config ของ war เดิม) | เดียวกัน |

- ทุกข้ออ้าง `repo/path:line` · ข้อที่อนุมานหรือไม่ได้เปิดดูเอง = **(ยังไม่ยืนยัน)**
- คำศัพท์: ระบบเดิมเรียกโอกาสขายว่า **lead** (`/leads`) · ระบบใหม่เรียก **Opportunity** · Lead ของระบบใหม่ = ข้อมูลลูกค้าก่อนเป็น Prospect
- คำย่อ backend ในเอกสารนี้:
  - **svc** = `api.service` ของเว็บ = `/api/v1` ของ **triplesales-api ตัวใหม่** (repo นี้) บน `dev-tps.acecloud.co.th`
  - **sm** = `triplesale-service` เดิม (`/triplesale-service/api/v1`) บน gateway O2O
  - **dash** = `dashboard-triplesale-service` เดิม (`/dashboard-triplesale-service/api/v1`) — ไม่มีซอร์ส
  - **auth** = `triplesale-auth` เดิม (`/triplesale-auth/api/v1`)
  - **chat** = `triplesale-chat` (REST `/triplesale-chat/api/v1/...` + Socket.IO)
  - **BFF** = path เดิมของ war `/triplesale/...` (servlet) ที่เว็บใหม่ยังใช้กับ AI HUB / แปลเอกสาร / ผู้ช่วย / แผงวิเคราะห์แชท (nginx ทำหน้าที่แทน servlet)

## สารบัญ

1. [ตาราง routing ของ backend ต่อหน้าจอแต่ละชุด](#1-ตาราง-routing-ของ-backend-ต่อหน้าจอแต่ละชุด)
2. [Angular web — ทีละ feature](#2-angular-web--ทีละ-feature)
3. [Flutter mobile — ทีละหน้าจอ](#3-flutter-mobile--ทีละหน้าจอ)
4. [ตาราง module matrix (โมดูล × JSF / Angular / mobile / backend)](#4-ตาราง-module-matrix)
5. [ข้อตกลง UI ร่วมที่ควรเก็บไว้](#5-ข้อตกลง-ui-ร่วมที่ควรเก็บไว้)
6. [ช่องว่าง / ยังไม่ยืนยัน](#6-ช่องว่าง--ยังไม่ยืนยัน)
7. [สิ่งที่ระบบใหม่ต้องมี (checklist)](#7-สิ่งที่ระบบใหม่ต้องมี-checklist)

ภาคผนวก A — [หน้า JSF เดิมทีละหน้า](#ภาคผนวก-a--หน้า-jsf-เดิมทีละหน้า)

---

## 1. ตาราง routing ของ backend ต่อหน้าจอแต่ละชุด

### 1.1 JSF เดิม (war `/triplesale`)

เบราว์เซอร์คุยกับ war อย่างเดียว (cookie `JSESSIONID`) · servlet ใน war เก็บ token ใน HTTP session แล้วเรียก service หลังบ้านเอง · ที่อยู่ของ service อยู่ใน `config.properties` ของ war

| service ปลายทาง | property | ค่าที่เปิดใช้ใน commit (UAT) | ค่า PRD (บรรทัดที่ comment ไว้) | อ้างอิง |
|---|---|---|---|---|
| sm `triplesale-service` | `triplesale.api.base` (+ `/triplesale-service/api/v1`) | `https://uattriplesaleo2o.acecloud.co.th` | `https://suncrm.acecloud.co.th` | `jsrc/config.properties:10-11` |
| ไฟล์แนบ (ผ่าน servlet `/docproxy`) | `triplesale.file.base` | uattriplesaleo2o | suncrm | `jsrc/config.properties:14-15` |
| chat REST | `triplesale.chat.base` | `https://acedemo.acecloud.co.th:52341/triplesale-chat` | `https://suncrm.acecloud.co.th/triplesale-chat` | `jsrc/config.properties:36-38` |
| chat Socket.IO | `triplesale.chat.socket` | `https://acedemo.acecloud.co.th:52341` | `https://suncrm.acecloud.co.th/chat-socket` | `jsrc/config.properties:41-43` |
| chatbot (วิเคราะห์ลูกค้า / help) | `triplesale.ai.base` | `https://acedemo.acecloud.co.th:52343` | `https://suncrm.acecloud.co.th/ai-base` | `jsrc/config.properties:46-48` |
| AI แปลเอกสาร (aitran) | `aitran.service.base` | `https://acedemo.acecloud.co.th:52334` | `https://suncrm.acecloud.co.th/ai-translator` | `jsrc/config.properties:52-54` |
| auth `triplesale-auth` | `triplesale.auth.base` | uattriplesaleo2o | suncrm | `jsrc/config.properties:58-59` |
| dash `dashboard-triplesale-service` (+ `kpi-gold-service`) | `triplesale.api.dashboard` | uattriplesaleo2o | suncrm | `jsrc/config.properties:63-64` |
| AI HUB (aihub-api) | `aihub.service.base` | `https://acedemo.acecloud.co.th:52339` | `https://suncrm.acecloud.co.th/ai-hub` | `jsrc/config.properties:83-84` |
| รายงาน JasperReports เดิม | (ดูภาคผนวก A.5.7) | `/red/rpt/jasperReport` | | ภาคผนวก A |

- รายละเอียด servlet → REST ของแต่ละหน้า ดูภาคผนวก A (A.5 รายหน้า · A.7 ตาราง servlet) และ `20-bff-servlets-and-pages.md`

### 1.2 Angular web (`web/`)

เว็บใหม่ไม่มี BFF แล้ว · เบราว์เซอร์เรียก REST เอง (Bearer token) ผ่าน path แบบ same-origin · dev ใช้ proxy ของ `ng serve` · docker / server ใช้ nginx ในคอนเทนเนอร์ · ค่าตั้งโหลดตอนเปิดแอปจาก `config/app-config.json` (แก้ได้โดยไม่ต้อง build ใหม่) · `web/src/app/core/config/config.service.ts:19-48`

**ก) ค่าตั้ง `api.*` ต่อสภาพแวดล้อม** (`web/config/<env>/app-config.json`)

| key | ใช้กับ | `dev` (mock) | `dev-tps` | `live` | `docker` | `prod` | อ้างอิง |
|---|---|---|---|---|---|---|---|
| `api.auth` | auth เดิม · **ไม่ใช้แล้ว** (login ผ่าน Keycloak อย่างเดียวตั้งแต่ 04/12/2026 · เหลือแค่ใน mock harness `web/src/app/core/http/auth-api.mock.ts:1-22`) | `/triplesale-auth/api/v1` | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/config/dev/app-config.json:3` · `web/config/prod/app-config.json:3` |
| `api.service` | **svc** = triplesales-api ใหม่ (ทุกหน้า CRM) | `/triplesale-service/api/v1` (ไม่มี proxy · ใช้กับ mock) | `/api/v1` | `/api/v1` | `/tps-api/api/v1` | `/tps-api/api/v1` | `web/config/dev/app-config.json:4` · `web/config/dev-tps/app-config.json:4` · `web/config/live/app-config.json:4` · `web/config/docker/app-config.json:4` · `web/config/prod/app-config.json:4` |
| `api.dashboard` | **dash** เดิม | `/dashboard-triplesale-service/api/v1` | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/config/dev-tps/app-config.json:5` |
| `api.master` | master data (ตั้งค่า) = triplesales-api ตัวเดียวกับ svc | `/api/v1` | `/api/v1` | `/api/v1` | `/tps-api/api/v1` | `/tps-api/api/v1` | `web/config/docker/app-config.json:6` · `web/src/app/core/config/app-config.ts:16-23` |
| `api.chat` | chat REST | `/triplesale-chat` | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/config/dev-tps/app-config.json:7` |
| `api.chatSocket` | chat Socket.IO | `/chat-socket` | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/config/dev-tps/app-config.json:8` |
| `api.chatAi` | แผงวิเคราะห์ลูกค้าในหน้าแชท | — | — | — | `/triplesale/chat-ai` | — | `web/config/docker/app-config.json:9` |
| `apiBase` | BFF เดิม (AI HUB, แปลเอกสาร, ผู้ช่วย) | `/triplesale` | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/src/app/core/config/app-config.ts:44-48` |
| `keycloak` | login ด้วย Keycloak (PKCE) | ไม่มีบล็อก (ค่าตั้งต้น = ปิด) | เปิด `https://dev-auth.acecloud.co.th` realm `ace` client `triplesales-web` | เปิด (url ว่าง · realm `triplesale`) | เปิด dev-auth / `ace` | **ไม่มีบล็อก = ปิด** | `web/config/dev-tps/app-config.json:11-17` · `web/config/live/app-config.json:12-18` · `web/src/app/core/config/app-config.ts:103` |
| `mock` | ตอบด้วยข้อมูลปลอมในเบราว์เซอร์ | `true` | `false` | `false` | `false` | `false` | `web/config/dev/app-config.json:12` |
| `features.dashboardCardPermission` | ซ่อนการ์ด dashboard ตามสิทธิ์ `DASHBOARD_*` | — | `true` | `false` | `false` | — | `web/config/dev-tps/app-config.json:24` · `web/src/app/core/config/app-config.ts:74-79` |
| `upload.maxBytes` / `hardCapBytes` | เพดานไฟล์แนบ | 14,680,064 / 15,000,000 | เหมือนกัน | เหมือนกัน | เหมือนกัน | เหมือนกัน | `web/config/dev/app-config.json:19-22` |

- นักพัฒนาสลับ mock ได้ด้วย `localStorage['ts.dev.mock'] = '1' | '0'` (เฉพาะ dev build) · `web/src/app/core/config/config.service.ts:39-47`
- `config/prod` ไม่มีบล็อก `keycloak` → หน้า login จะขึ้นข้อความ "Keycloak ปิด" (ยังไม่ยืนยันว่า production ใช้ไฟล์นี้จริง)

**ข) path prefix → backend → host** (`ng serve` ใช้ `proxy*.conf*` · คอนเทนเนอร์ใช้ `docker/nginx.conf`)

| path prefix | backend | `npm start` (`proxy.conf.json` / `.cjs`) | `start:live` (`proxy.live.conf.json`) | คอนเทนเนอร์ nginx (docker / server) |
|---|---|---|---|---|
| `/api/...` | svc triplesales-api ใหม่ | `https://dev-tps.acecloud.co.th` · `web/proxy.conf.json:2-7` | เหมือนกัน · `web/proxy.live.conf.json:2-7` | ไม่มี location ตรง (config ใช้ `/tps-api` แทน) |
| `/tps-api/...` (ตัด prefix) | svc triplesales-api ใหม่ | — | `https://dev-tps.acecloud.co.th` · `web/proxy.live.conf.json:8-16` | `${TS_API_ORIGIN}` (ค่าเริ่ม `https://dev-tps.acecloud.co.th`) · `web/docker/nginx.conf:67-77` · `web/Dockerfile:21-22` |
| `/triplesale-auth/...` | auth เดิม | `https://uattriplesaleo2o.acecloud.co.th` · `web/proxy.conf.json:8-13` | เหมือนกัน | uattriplesaleo2o (ฝังในไฟล์) · `web/docker/nginx.conf:79-88` |
| `/dashboard-triplesale-service/...` | dash เดิม | uattriplesaleo2o · `web/proxy.conf.json:14-19` | เหมือนกัน | uattriplesaleo2o · `web/docker/nginx.conf:79-88` |
| `/ts-files/...` (ตัด prefix) | ไฟล์ของ O2O | uattriplesaleo2o · `web/proxy.conf.json:20-28` | เหมือนกัน | uattriplesaleo2o · `web/docker/nginx.conf:90-99` |
| `/master-service/...` (ตัด prefix) | master-service เดิม (เลิกใช้) | `http://localhost:8080` · `web/proxy.conf.json:29-37` | เหมือนกัน | **ถูกลบ** 02/12/2026 · `web/docker/nginx.conf:101-103` |
| `/triplesale-chat/...` | chat REST | `http://localhost:62320` · `web/proxy.conf.json:38-43` | เหมือนกัน | `${TS_CHAT_UPSTREAM}` (ค่าเริ่ม `host.docker.internal:62320`) · `web/docker/nginx.conf:519-527` · `web/Dockerfile:25` |
| `/chat-socket/...` (ws, ตัด prefix) | chat Socket.IO | `http://localhost:62321` · `web/proxy.conf.json:44-53` | เหมือนกัน | `${TS_CHAT_SOCKET_UPSTREAM}` (62321) · `web/docker/nginx.conf:529-536` · `web/Dockerfile:26` |
| `/mockup-api/...` | เซิร์ฟเวอร์ไฟล์ mockup ในเครื่อง | `http://127.0.0.1:4310` · `web/proxy.conf.json:54-59` | เหมือนกัน | **ตอบ 404** (เมนู mockup ถูกลบ 15/12/2026) · `web/docker/nginx.conf:105-107` |
| `/triplesale/aihub/...` | aihub-api (AI HUB) | `tools/aihub-dev-proxy.cjs` (env `AIHUB_SERVICE_BASE`, `AIHUB_API_KEY`) · `web/proxy.conf.cjs:7-18` | เหมือนกัน · `web/proxy.live.conf.cjs:8-19` | `${TS_AIHUB_UPSTREAM}` (62396) + ตรวจ token ด้วย `GET /api/v1/me/permissions` ก่อน · `web/docker/nginx.conf:317-514` |
| `/triplesale/aitran` | aitran-api (แปลเอกสาร) | `tools/aitran-dev-proxy.cjs` (env `AITRAN_SERVICE_BASE`, `AITRAN_API_KEY`) | เหมือนกัน | `${TS_AITRAN_UPSTREAM}` (62395) + ด่าน `/_ait_auth` · `web/docker/nginx.conf:108-188` |
| `/triplesale/help-api/{ask,topics,steps,images}` · `/triplesale/assistant-api/ask` | chatbot (help / ผู้ช่วยพนักงาน) | (ยังไม่ยืนยัน: ไม่พบใน proxy ของ dev) | — | `TS_CHATBOT_UPSTREAM` (62382) · `web/docker/nginx.conf:192-234` · `web/docker-compose.yml:39` |
| `/triplesale/chat-ai/api/...` | chatbot analytics (แผงวิเคราะห์ในหน้าแชท) | — | — | ด่านสิทธิ์ `/_chat_ai_perm` + ห้อง `/_chat_ai_ctx` · `web/docker/nginx.conf:241-301` |
| `/api/v1/{master-setup,master-tables,quotations,sales-orders,outbound-deliveries,receipts,smart-docs}` | triplesales-api ที่รันในเครื่อง dev | — | `start:live-local` → `http://localhost:8080` · `web/proxy.live-local.conf.json:2-43` | — |

- ทุกคำขอไป svc / dash / chat แนบ `Authorization: Bearer <access token>` และ `X-Expected-Company: <uuid บริษัทที่เลือก>` (server ตอบ 409 ถ้าบริษัทไม่ตรง) · `web/src/app/core/http/interceptors.ts:87-127`
- ด่าน auth ของ nginx สำหรับ AI ใช้ `GET /api/v1/me/permissions` ของ svc (`/me/roles` ตอบ 404 บน API ใหม่) · `web/docker/nginx.conf:113,119-128`
- ข้อสังเกต: **dev-tps / live / docker / prod ของเว็บชี้ svc ไป `dev-tps` ทั้งหมด** (ไม่มี config ที่ชี้ triplesales-api ของ UAT / PRD) และ dash / ไฟล์ยังเป็น **UAT O2O** · ระบบใหม่ต้องกำหนด host ต่อ environment ให้ชัด

### 1.3 Flutter mobile (`mobile/`)

แอปมือถือ **ยังไม่เรียก triplesales-api ตัวใหม่เลย** · ทุก endpoint ธุรกิจยิง sm / auth / backoffice เดิมบน gateway O2O / suncrm · แชทยิง chat ตรง

| ตัวแปร env (ฝังตอน build ด้วย `envied`) | ใช้กับ | Dev (`.env_dev`) | UAT (`.env_uat`) | Prod (`.env_prod`) | อ้างอิง |
|---|---|---|---|---|---|
| `API_URL` | sm `/triplesale-service/api/v1/...` · `/backoffice-service/...` | `https://uattriplesaleo2o.acecloud.co.th` | เหมือน Dev | `https://suncrm.acecloud.co.th` | `mobile/.env_dev:2` · `mobile/.env_uat:2` · `mobile/.env_prod:2` |
| `AUTH_URL` | auth `/triplesale-auth/api/v1/auth/{login,select-org}` | = API_URL | = API_URL | = API_URL | `mobile/.env_dev:3` · `mobile/.env_prod:3` · `mobile/lib/api/http/http_service.dart:15-17` |
| `CHAT_API_URL` | chat REST (`/api/v1/conversations...`) | `http://192.168.24.233:3320/triplesale-chat` (LAN) | เหมือน Dev | `https://suncrm.acecloud.co.th/triplesale-chat` | `mobile/.env_dev:8` · `mobile/.env_prod:8` · `mobile/lib/api/http/http_service.dart:57-64` |
| `SOCKET_URL` | chat Socket.IO | `http://192.168.24.233:3321` (LAN) | เหมือน Dev | `https://suncrm.acecloud.co.th/chat-socket` | `mobile/.env_dev:4` · `mobile/.env_prod:4` · `mobile/lib/services/chat_socket_service.dart:46-62` |
| `ALLOW_DEV_MODE` | `false` = ห้ามเครื่อง root / jailbreak / developer mode | `true` | `true` | `false` | `mobile/.env_dev:7` · `mobile/.env_prod:7` |
| `APP_NAME_CONFIG` · `APP_LINK_URL_SCHEME` · `IS_PREVENT_SCREEN_BYPASS` | ชื่อแอป (header `X-APPNAME`) · scheme · กันจับภาพหน้าจอ | (ชื่อเท่านั้น) | | | `mobile/lib/api/services/backoffice_api_service.dart:7-16` · `mobile/lib/utils/block_screenshot.dart:7-17` |

- flavor 3 ตัว `tripleSalesDev` / `tripleSalesUat` / `tripleSalesProd` (app id `th.co.triplesales.dev|uat|prod`) · `mobile/pubspec.yaml:151-178`
- base path ที่โค้ดใช้จริง: `/triplesale-auth/api/v1/auth/login` · `/triplesale-service/api/v1/{leads,prospects,dashboard,master-data/...}` · `/backoffice-service/mobile/latest-version` · chat `/api/v1/conversations...` · `mobile/lib/api/services/auth_api_service.dart:15-36` · `mobile/lib/api/services/opportunity_api_service.dart:23-150` · `mobile/lib/api/services/prospect_api_service.dart:20-75` · `mobile/lib/api/services/chat_api_service.dart:18-90`
- มือถือ **ไม่ใช้** dash (`/dashboard-triplesale-service`) และไม่ใช้ BFF `/triplesale/...` (ไม่มี AI HUB / แปลเอกสาร) · ตัวเลขหน้าแรกมาจาก `GET /triplesale-service/api/v1/dashboard` · `mobile/lib/api/services/opportunity_api_service.dart:111`
- interceptor แนบ `Authorization: Bearer` และแกะซอง `{status, message, result}` (`meta` ย้ายไปไว้ใน header ของ response) · `mobile/lib/api/http/http_interceptor.dart:9-71`

### 1.4 สรุปเทียบ 3 ชุด

| backend | JSF (ผ่าน war) | Angular web | mobile |
|---|---|---|---|
| sm `triplesale-service` เดิม | ✅ ทุกโมดูล CRM | ❌ (หน้า CRM ย้ายไป svc ใหม่แล้ว · มีแค่ `/ts-files` ไฟล์เดิม) | ✅ ทุกโมดูล |
| svc triplesales-api ใหม่ `/api/v1` | ❌ | ✅ ทุกหน้า CRM + Smart Doc + ตั้งค่า + Forecast + login (`/me/session`) | ❌ |
| auth เดิม (`/triplesale-auth`) | ✅ (login 3 ขั้นผ่าน servlet) | ❌ ใช้ Keycloak (PKCE) + `POST /api/v1/me/session` แทน · `web/src/app/core/auth/keycloak.ts:52-330` | ✅ `auth/login` + `auth/select-org` |
| Keycloak | (ผ่าน auth service · ยังไม่ยืนยัน) | ✅ `dev-auth.acecloud.co.th` realm `ace` | ❌ (มี URL scheme `th.co.acecloud.triplesales` เตรียมไว้ แต่ไม่มีโค้ดรับ · `mobile/android/app/src/main/AndroidManifest.xml:18-23`) |
| dash เดิม | ✅ | ⚠️ เฉพาะ `features/dashboard` เก่าที่**ไม่มี route แล้ว** · หน้า `/dashboard` ปัจจุบันใช้ svc `GET /api/v1/dashboard/widgets/...` · `web/src/app/features/dashboard/dashboard.live.ts:174` · `web/src/app/app.routes.ts:37-38` | ❌ |
| chat + Socket.IO | ✅ | ✅ | ✅ |
| chatbot (help / analytics) | ✅ | ✅ (ผ่าน nginx) | ❌ (ยังไม่ยืนยัน: มี `/api/v1/chatbot/conversations/{id}` ของ chat · `mobile/lib/api/services/chat_api_service.dart:72-76`) |
| aihub / aitran | ✅ | ✅ (ผ่าน nginx) | ❌ |
| JasperReports เดิม | ✅ (รายงาน + RV-01) | ❌ (รายงานทำเป็น HTML A4 จาก svc · ข้อ 2.4) | ❌ |

---

## 2. Angular web — ทีละ feature

**อ่านส่วนนี้ยังไง**

- route ทุกหน้ามาจาก `web/src/app/core/navigation/page-registry.json` (route + รหัสสิทธิ์ `requires`) + ตัวโหลดใน `IMPLEMENTED` · `web/src/app/app.routes.ts:27-70` · ทุกหน้า (ยกเว้น login) ผ่าน `pageGuard` · หน้าใน Shell ผ่าน `authGuard` · `web/src/app/app.routes.ts:72-131`
- route นอก Shell: `/login` · `/auth/callback` · `/chat-embed` (แชทย่อใน iframe) · `/present-screen` · `/present-ask/:room` (ไม่ต้อง login) · `/present-watch/:token` · `web/src/app/app.routes.ts:86-114`
- URL เก่าที่ redirect: `crm/leads` → `crm/opportunities` · `sales/receipts*` → `sales/smart-doc/rv` (หน้าใบรับเงินเดิมถูกลบ 17/12/2026) · `web/src/app/app.routes.ts:121-126`
- หน้าที่อยู่ในทะเบียนแต่**ยังไม่ทำ** (`implemented: false` → หน้า MigrationPlaceholder): `points` (แต้มสะสม) · `promotions` · `market-plan` · `petitions` (คำร้อง) · `web/src/app/core/navigation/page-registry.json` (รายการ id) · `web/src/app/app.routes.ts:15`
- หน้าส่วนมาก "พอร์ตจาก JSF": หน้ายังยิง URL servlet เดิม (`/board/...`) แล้ว live backend ในเบราว์เซอร์ (`web/src/app/core/live/*.live.ts`) ตอบแทนโดยเรียก REST ของ svc · `web/src/app/core/live/rest.ts:1-9,97-114` · ตาราง API ในแต่ละหัวข้อจึงมีทั้ง "URL ของหน้า" และ "REST จริง"
- `{svc}` = `api.service` (ดูข้อ 1.2) · `{dash}` = `api.dashboard` · `{chat}` = `/triplesale-chat` · ชื่อไฟล์สั้นในตาราง (เช่น `sales-dashboard.ts:97`) = ไฟล์ในโฟลเดอร์ของ feature นั้นใต้ `web/src/app/features/<feature>/`
- รหัส OPxx / PR-x / CA-xx ที่เห็นในตาราง = ชื่อ endpoint ตามคอมเมนต์ในโค้ดเว็บ (อ้างสเปกของ triplesales-api)

| หัวข้อ | feature (`web/src/app/features/…`) | route |
|---|---|---|
| 2.1 | ส่วนกลาง: `auth`, `system`, `settings` + `core/*`, `layout/*`, `shared/*` | `/login`, `/auth/callback`, `/settings`, `/settings/v2/*`, `/forbidden`, `/under-construction` |
| 2.2 | `home`, `leads`, `waitlist`, `prospects` | `crm/home`, `crm/lead`, `crm/waitlist`, `crm/prospects[/:id[/detail]]` |
| 2.3 | `opportunities`, `opportunity-detail`, `activities`, `schedule` | `crm/opportunities[/:opportunityId]`, `crm/activities`, `crm/schedule` |
| 2.4 | `sales-dashboard`, `dashboard` (เก่า ไม่มี route), `drilldown`, `report`, `forecast` | `/dashboard`, `crm/drilldown/:code`, `/report`, `/forecast` |
| 2.5 | `smart-doc`, `sales-docs`, `supporting-docs` | `sales/smart-doc/:doc[/:id]`, `sales/docs/:type[/:id]`, `crm/supporting-docs[/:type[/:id]]` |
| 2.6 | `chat`, `ai` (+ `layout/ai-fab`) | `/chat`, `/chat-embed`, `/ai/hub[/:tool]`, `/ai/translator`, `/present-*` |

---

### 2.1 ส่วนกลาง: login · session · HTTP/error · สิทธิ์ · เมนู · mock · ตั้งค่า

> version ใน config = `2.0.93` · ข้อ 2.1.0 ซ้อนกับข้อ 1.2 บางส่วน (มุมของโค้ดฝั่งเว็บ) · ข้อ 2.1.5 = ข้อตกลง UI ของเว็บ (สรุปรวม 3 ชุดอยู่ข้อ 5)

#### 2.1.0 config ตอนรันและ backend ที่เว็บคุยด้วย

- เว็บอ่าน `config/app-config.json` ตอนเริ่ม แบบ `no-store` (`web/src/app/core/config/config.service.ts:19-48`)
- ชนิด config อยู่ที่ `web/src/app/core/config/app-config.ts` · ค่าตั้งต้นที่ `:93-109`
  - `api.auth` · `api.service` · `api.dashboard` · `api.master` · `api.chat` · `api.chatSocket` · `api.chatAi?`
  - `apiOrigin?` · `apiBase` (BFF เดิม `/triplesale`) · `mock` · `defaultLang`
  - `keycloak?{enabled, url, realm, clientId, groupCode?, groupApi?, loginHint?}` · ค่าตั้งต้น `enabled:false` · realm `triplesale` · clientId `triplesales-web`
  - `features{aiHubEnabled, pageGuardEnabled, apiLog?, settingsConfigApi?, aiHubService?, dashboardCardPermission?}` (`app-config.ts:65-79`)
  - `upload{maxBytes 14_680_064, hardCapBytes 15_000_000}`
- ตัวช่วย URL: `authUrl` `:51` · `dashboardUrl` `:56` · `masterUrl` `:61` · `chatUrl` `:66` · `serviceUrl` `:71` (`config.service.ts`)
- `isBackendUrl` = URL ของ auth/service/dashboard/master + chat `/api/` + chatAi `/api/` (`config.service.ts:76-87`) · `isBffUrl` = ขึ้นต้นด้วย `apiBase` (`:90-97`)
- ไฟล์ config ต่อ env (`web/config/<env>/app-config.json`):

| env | mock | keycloak | หมายเหตุ |
|---|---|---|---|
| `dev` | true | ไม่มี | apiLog เปิด · ชี้ apiOrigin ไปเครื่อง UAT เดิม |
| `dev-tps` | false | เปิด · realm `ace` · client `triplesales-web` · `groupApi /api/v1` (`:11-17`) | `dashboardCardPermission:true` |
| `docker` | false | เปิด · `groupApi /tps-api/api/v1` | service/master = `/tps-api/api/v1` · chatAi `/triplesale/chat-ai` |
| `live` | false | เปิด · url ว่าง · realm `triplesale` | service `/api/v1` |
| `prod` | false | **ไม่มีบล็อก keycloak** | apiLog ปิด → หน้า login จะขึ้น "Keycloak ปิด" (ยังไม่ยืนยันว่า prod ใช้ไฟล์นี้จริง) |

- ชื่อ backend ที่ใช้ในเอกสารนี้: **svc** = triplesales-api (`api.service`) · **auth** = `api.auth` · **master** = `api.master` (ปัจจุบันชี้ `/api/v1` ของ triplesales-api เดียวกัน) · **BFF** = `apiBase` `/triplesale`
- `/mockup-api` ถูก nginx ตอบ 404 ตั้งแต่ 15/12/2026 (`web/docker/nginx.conf:105-107`)

##### ลำดับเริ่มแอป
- interceptor เรียงตามนี้ (`web/src/app/app.config.ts:18-21`): `apiLogInterceptor` → `apiErrorInterceptor` → `bearerInterceptor` → `credentialsInterceptor` · ใช้ `withFetch()`
- app initializer (`app.config.ts:26-41`): `config.load()` → `i18n.init()` → `auth.restore()` → ถ้า `features.apiLog` เปิด เริ่มตัวเก็บ log API

---

#### 2.1.1 เข้าสู่ระบบและเลือกบริษัท

##### Route / ไฟล์หลัก
- `/login` → `web/src/app/features/auth/group-login/group-login.ts` (ไม่มี pageGuard · title "Triple Sales - ลงชื่อเข้าใช้" `web/src/app/app.routes.ts:32`)
- `/auth/callback` → `web/src/app/features/auth/callback/auth-callback.ts` (ไม่มี guard)
- ตรรกะ: `web/src/app/core/auth/keycloak.ts` · `auth.service.ts` · `token.store.ts` · `idle-timeout.service.ts` · `idle-activity.ts` · `session-renewal.service.ts`
- ตั้งแต่ 04/12/2026 เข้าสู่ระบบด้วย Keycloak อย่างเดียว · service auth เดิม (`/auth/login`) เหลือแค่ใน mock ของเครื่องมือเทียบผล (`web/src/app/core/http/auth-api.mock.ts:1-22`)

##### หน้าจอ / ส่วนประกอบ

| หน้าจอ | ส่วนประกอบ | อ้างอิง |
|---|---|---|
| ลงชื่อเข้าใช้ | หัว "ลงชื่อเข้าใช้ TripleSales" · ช่อง "รหัสกลุ่ม" (maxlength 50 · ปิด autocomplete) · ปุ่ม "ถัดไป" / "กำลังตรวจสอบ…" · ป้าย Version | `group-login.ts:19-44` |
| callback | ตัวเลือก "เลือกบริษัท" (เมื่อมีหลายบริษัท) · ข้อความถูกปิดกั้น + ปุ่ม "ออกจากระบบ" · ข้อความ error + ลิงก์กลับ | `auth-callback.ts:17-39` |
| เตือนไม่มีการใช้งาน | `ts-idle-warning` นับถอยหลัง (แสดงเมื่อ `secondsLeft`) | `web/src/app/app.ts:42-43` |

##### ลำดับการทำงาน (flow)
1. เปิด `/login` · ถ้ายังมี session อยู่ → ไป `returnUrl` เลย (`group-login.ts:58-71`)
2. Keycloak ปิดใน config → ขึ้นข้อความ KEYCLOAK_OFF (`group-login.ts:7`) · ไม่มี `groupApi` → ไป Keycloak ทันทีไม่ถามรหัสกลุ่ม
3. ผู้ใช้กรอกรหัสกลุ่ม → ว่าง = "กรุณาระบุรหัสกลุ่ม" (`group-login.ts:87-102`)
4. `resolveGroup`: `GET {groupApi}/auth/groups/{code}` → ได้ `{usernamePrefix, issuer}` · 404 = "ไม่พบกลุ่ม {code}" (`keycloak.ts:52-60`)
5. `beginLogin` สร้าง PKCE (verifier 48 byte · state 16 byte · `S256`) เก็บใน sessionStorage `ts_kc_flow` แล้วพาไป `{issuer}/protocol/openid-connect/auth` พร้อม `client_id` · `redirect_uri=<origin><base>auth/callback` · `response_type=code` · `scope=openid` · `ui_locales=th` · `login_hint=<usernamePrefix>.` · `prompt=login` (ถ้าเพิ่งออกเพราะไม่มีการใช้งาน) (`keycloak.ts:38`, `:62`, `:87-104` · `auth.service.ts:256-266`)
6. Keycloak ส่งกลับ `/auth/callback?code&state` → ตรวจ `state` แล้ว `POST {issuer}/protocol/openid-connect/token` (`grant_type=authorization_code`) · ไม่มี `expires_in` ใช้ 300 วินาที (`keycloak.ts:152-184`)
   - ไม่มี code/state/error = กลับจากการ logout → ไป `/login` (`auth-callback.ts:54-70`)
7. เปิด session ของระบบ: `POST {svc}/me/session` (Bearer) → `{user{id,username}, companies[{id,code,name}], selectedCompanyId}` (`keycloak.ts:276-293` · `auth.service.ts:281-328`)
   - รหัสที่ปิดกั้น `NO_ACTIVE_COMPANY` · `NO_SYSTEM_ACCESS` → แสดงข้อความ + ปุ่มออกจากระบบ (`keycloak.ts:138-149`)
   - 401 อื่น (ไม่ใช่ `SESSION_REPLACED` / `EMPLOYEE_INACTIVE`) → refresh token 1 ครั้งแล้วลองใหม่
   - บริษัท 0 แห่ง → ถือเป็น `NO_ACTIVE_COMPANY`
8. เลือกบริษัท: มี `selectedCompanyId` หรือมีบริษัทเดียว → เลือกให้อัตโนมัติ · หลายบริษัท → แสดงตัวเลือก (`auth.service.ts:400-409`)
   - **ต้องเรียก** `PUT {svc}/me/session/company/{id}` ทุกครั้ง แม้ server เลือกไว้แล้ว (`auth.service.ts:317` · `keycloak.ts:296-305`)
9. อ่านสิทธิ์: `GET {svc}/me/permissions` ส่ง header `Accept-Language: th` · `X-Expected-Company` · Bearer → `[{code}]` → ตัดซ้ำ (`keycloak.ts:312-330`)
   - อ่านไม่ได้ = สิทธิ์ว่าง (ปิดหมด · fail-closed) (`auth.service.ts:462-469`)
10. `openTps` สร้าง session ฝั่งเว็บ: `{username, profileName=username, employeeId:null, employeeCode:'', branch{id,code,name}, branchCode, roles, lang:'th'}` แล้วนับเวลาใช้งานใหม่ (`auth.service.ts:429-459`)
11. ไปหน้า `returnUrl` (ต้องขึ้นต้นด้วย `/` · ค่าตั้งต้น `/crm/home`) · กัน open redirect (`group-login.ts:104-107` · `auth-callback.ts:88-91`)

##### API ที่เรียก

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `{groupApi}/auth/groups/{code}` | svc | หา prefix ของ username + issuer ของกลุ่ม | `web/src/app/core/auth/keycloak.ts:52-60` |
| (redirect) | `{issuer}/protocol/openid-connect/auth` | Keycloak | หน้า login ของ Keycloak (PKCE) | `keycloak.ts:87-104` |
| POST | `{issuer}/protocol/openid-connect/token` (`authorization_code`) | Keycloak | แลก code เป็น token | `keycloak.ts:152-184` |
| POST | `{issuer}/protocol/openid-connect/token` (`refresh_token`) | Keycloak | ต่ออายุ token | `keycloak.ts:192-217` |
| POST | `{issuer}/protocol/openid-connect/logout` (ส่ง refresh_token) | Keycloak | ปิด session Keycloak แบบไม่พาออกหน้า (ใช้ตอนหมดเวลาไม่ใช้งาน) | `keycloak.ts:223-233` |
| (redirect) | `{issuer}/protocol/openid-connect/logout?post_logout_redirect_uri&client_id&id_token_hint` | Keycloak | ออกจากระบบปกติ | `keycloak.ts:236-240` |
| POST | `/me/session` | svc | เปิด session + รายชื่อบริษัท | `keycloak.ts:276-293` |
| PUT | `/me/session/company/{id}` | svc | เลือก/สลับบริษัท | `keycloak.ts:296-305` |
| GET | `/me/permissions` | svc | รหัสสิทธิ์ของ employee ในบริษัทที่เลือก | `keycloak.ts:312-330` |

##### ที่เก็บ token / session
- `sessionStorage` key `ts_auth` = `{accessToken, refreshToken, expiresAt, session, provider, idToken, issuer, pending}` (`web/src/app/core/auth/token.store.ts:5-23`) · ตัดสินใจ 2026-10-20 (`:28`)
  - ผลคือแต่ละแท็บต้อง login แยก (ยังไม่ยืนยันพฤติกรรมจริงบนเบราว์เซอร์)
  - frame ของ quick chat อ่านค่าเดียวกันจากหน้าแม่ (`token.store.ts:44-57`)
  - `isLive` = ไม่ pending และยังไม่หมดเวลา (`:81-84`)
- `sessionStorage` `ts_kc_flow` (PKCE) · `ts_state_key` · `ts_kc_prompt_login` (`auth.service.ts:11-13`)
- `localStorage` `ts_last_activity` = เวลาใช้งานล่าสุด แชร์ข้ามแท็บ (`web/src/app/core/auth/idle-activity.ts:9`)
- claims ใน token อ่านแบบไม่ตรวจลายเซ็น ใช้แสดงผลเท่านั้น (`keycloak.ts:243`)

##### ต่ออายุ token และหมดเวลา
- ก่อนส่งคำขอ: token หมดแล้ว → จบ session (ApiError 401 `TOKEN_EXPIRED`) · ใกล้หมดภายใน 30 วินาที → refresh ก่อน (`web/src/app/core/http/interceptors.ts:77`, `:87-127`)
- refresh ใช้ Web Locks ชื่อ `ts-refresh:<username>` กันหลายแท็บยิงพร้อมกัน (`auth.service.ts:171-214`)
  - Keycloak ไม่ส่ง refresh token ใหม่ = ใช้ตัวเดิม · `invalid_grant` = `RefreshRefusedError` → จบ session (`keycloak.ts:192-217`)
- ต่ออายุล่วงหน้า (`session-renewal.service.ts`): ก่อนหมด 90 วินาที · ล้มลองใหม่ทุก 15 วินาที · หน่วงอย่างน้อย 30 วินาที · เช็กใหม่ตอนแท็บกลับมา/โฟกัส/online (`:6-10`, `:39-61`, `:70-95`) · เจ้าของสั่ง 01/12/2026
- ไม่มีการใช้งาน (BA 02/12/2026 · BRD-MasterData F24/U18/U20):
  - เตือนที่ 25 นาที · ออกที่ 30 นาที (`idle-activity.ts:5-7`)
  - นับเฉพาะ `pointerdown` `keydown` `wheel` `touchmove` (`idle-timeout.service.ts:10`)
  - หลังเตือนแล้ว การขยับเมาส์ไม่นับ ต้องกด "อยู่ต่อ" (`idle-timeout.service.ts:54`, `:93-99`)
  - นับถอยหลังทุก 1 วินาที · ครบ 30 นาที = ออก (`:102-114`)
  - FAST-DEBT(REQ): ใช้ 30 นาทีเท่ากันทุกหน้า (`:17`)
  - ออกเพราะไม่มีการใช้งาน = ปิด session Keycloak + บังคับ `prompt=login` รอบหน้า (`auth.service.ts:535-552`)
- เปิดแอปใหม่ (`restore` `auth.service.ts:110-140`): pending → ล้าง · เลย 30 นาที → ออกพร้อมบอกเหตุ `IDLE_TIMEOUT` · token ยังใช้ได้ → เข้าเลย · ไม่งั้นลอง refresh · ไม่ได้ → ล้าง

##### การจัดการรหัสพิเศษ
| รหัส / สถานะ | ทำอะไร | อ้างอิง |
|---|---|---|
| 401 `SESSION_REPLACED` | จบ session · popup "มีการเข้าสู่ระบบจากที่อื่น" (D-040 = 1 คนเข้าได้ที่เดียว) | `interceptors.ts:146-222` · `app.ts:13-17` |
| 401 `EMPLOYEE_INACTIVE` | `reselectCompany` → กลับ `/auth/callback` ให้เลือกบริษัทใหม่ | `auth.service.ts:335-350` |
| 401 อื่นจาก backend | refresh แล้วลองใหม่ 1 ครั้ง (`REFRESH_RETRIED`) · ไม่ได้ → ถาม `/me/permissions` หาเหตุ แล้วจบ session | `interceptors.ts:146-222` · `auth.service.ts:217-239` |
| 409 `COMPANY_NOT_SELECTED` | `reselectCompany` | `interceptors.ts:146-222` |
| 409 `COMPANY_CHANGED` | อ่าน session + สิทธิ์ใหม่ → alert "บริษัทถูกเปลี่ยน" → `window.location.reload()` | `auth.service.ts:358-375` · `app.ts:61-71` |
| status 0 | "Cannot connect to the service" | `interceptors.ts:146-222` |
- popup หมดเวลา: ใช้ข้อความ `app.session.<replaced|inactive|idle|expired>Title/Text` · กรณี idle พาไปหน้า login ก่อนแล้วค่อยบอก · กรณีอื่นบอกก่อน (`app.ts:46-58`) · ไป `/login?auth=<code>&returnUrl=` (`app.ts:74-80`)
- header `X-Expected-Company` = id บริษัทที่เลือก · ส่งเฉพาะ svc/dashboard/chat `/api/`/chatAi `/api/` และเมื่อ id ไม่ว่าง (`interceptors.ts:74`, `:109-118`)
- BFF เดิม ส่ง cookie (`withCredentials`) (`interceptors.ts:130-133`)

##### ออกจากระบบ
- `logout` ล้าง UI ที่ค้าง (`clearSessionUi`) + ล้าง token → พาไป Keycloak logout · กลับมาที่ `/auth/callback` แล้วไป `/login` (`auth.service.ts:513-527`)
- `clearSessionUi` ลบ `ai_help_chat` · filter ที่จำไว้ · cache ตัวเลือก (`web/src/app/core/dom/session-ui.ts`)
- ถูกปิดกั้น → `signOutBlocked` · กลับหน้า login → `backToLogin` (`auth.service.ts:483-511`)

##### mock vs live
- live = Keycloak + svc · mock (`config.mock=true` หรือสวิตช์ `ts.dev.mock` บนเครื่อง dev `config.service.ts:39-47`) ใช้ผู้ใช้ปลอม `demo` `viewer` `admin` `multi` (`web/src/app/core/http/mock-users.ts:14-35`)
- `auth-api.mock.ts` จำลอง service auth เดิม (`POST auth:/auth/login` · `POST auth:/auth/select-org` · `GET service:/master-data/branches` · `GET service:/auth/user-detail` `:112-120`) สำหรับ Node harness เท่านั้น · บัญชีทดสอบมีกรณีล้มหลายแบบ (หมดอายุ 500 ไม่ใช่ JSON ฯลฯ) · TOKEN_TTL 3600 (`:108`)

##### หน้า JSF เดิมที่ตรงกัน
- ระบบเดิม login ผ่าน BFF `login_proxy` + service auth (ยังไม่ยืนยันรายละเอียด · ดูไฟล์โน้ตของ jsf/jsrc)

##### ข้อสังเกต / ยังไม่ยืนยัน
- `employeeId` ใน session ฝั่งเว็บเป็น `null` เสมอ (`auth.service.ts:429-459`) → หน้าที่ต้องรู้ "ฉัน" ต้องถาม server
- prod config ไม่มี keycloak (ยังไม่ยืนยันว่าใช้จริง)
- ระบบใหม่ควร: เก็บบริษัทที่เลือกฝั่ง server · ส่ง `X-Expected-Company` ทุกคำขอเพื่อจับการสลับบริษัทจากแท็บอื่น · มีรหัส 401/409 ชุดเดียวกัน

---

#### 2.1.2 HTTP · ข้อความ error · ตัวช่วยกลาง

##### interceptor (`web/src/app/core/http/interceptors.ts`)
- `apiLogInterceptor` เก็บ log คำขอ (`:41-71`) → หน้าต่าง API log (เปิดด้วย `features.apiLog`)
  - เก็บสูงสุด 300 รายการ · body 4000 ตัวอักษร · curl 65536 (`web/src/app/core/http/api-log.service.ts:63-67`) · ล้างเมื่อเปลี่ยนหน้า (`api-log-page.tracker.ts:21-31`)
  - เหตุการณ์ token เก็บในหน่วยความจำเท่านั้น สูงสุด 20 (`api-log.service.ts:38-54`)
- `bearerInterceptor` (`:87-127`) · `credentialsInterceptor` (`:130-133`) · `apiErrorInterceptor` (`:146-222`) — ดูส่วน 1
- `parseBody` (`:225-236`) อ่าน body error
- context flag: `SIGN_IN_CALL` · `REFRESH_RETRIED` (`web/src/app/core/http/http-context.ts`)

##### รูป error และข้อความ
- `ApiError(status, message, {code, details, authRequired, responseCode, body, retryAfter})` (`web/src/app/core/http/api-error.ts:2-25`)
- `errorText` (port จาก `crmErrText()` เดิม) ต่อ `failMessage` / `message` / `error.message` / `description` / `details` ด้วย " - " (`api-error.ts:33-60`)
- ตัวเลือกข้อความให้ผู้ใช้ (`web/src/app/core/http/user-error.ts`) เรียงตามนี้:
  1. รหัสที่รู้จัก (`CODES_WITH_TEXT` `:23-32`): `VERSION_CONFLICT` · `FIELD_NOT_EDITABLE` · `OPPORTUNITY_ALREADY_ASSIGNED` · `OPPORTUNITY_NOT_IN_WAITLIST` · `OPPORTUNITY_CLOSED` · `OPPORTUNITY_IN_WAITLIST` · `CONTACT_ACTIVITY_DELETE_WINDOW_EXPIRED` · `CONTACT_ACTIVITY_NOT_DELETABLE` + `PROSPECT_IN_WAITLIST` ใต้ details ของ CONFLICT (`:36`)
  2. ประโยคจาก service ถ้าเป็น 4xx (ไม่ใช่ 401) และหน้าเป็นภาษาไทย · ยาวไม่เกิน 200 ตัวอักษร (`:42`)
  3. ประโยคตาม status (`STATUS_WITH_TEXT` 400 401 403 404 409 413 422 429 500 502 503 504 `:22`)
  - ต่อท้าย `(รหัสอ้างอิง: <traceId>)` (`web/public/assets/i18n/app.th.json:2197`)
- ข้อความไทย (`app.th.json:2200-2222`): network "ติดต่อระบบไม่ได้…" · 400 "ข้อมูลที่ส่งไม่ถูกต้อง…" · 401 "เซสชันหมดอายุ…" · 403 "ไม่มีสิทธิ์ทำรายการนี้" · 404 "ไม่พบข้อมูล อาจถูกลบ…" · 409 "…ข้อมูลซ้ำหรือสถานะเปลี่ยน…" · 413 "ข้อมูลที่ส่งมีขนาดใหญ่เกินไป" · 422 "ข้อมูลบางช่องไม่ถูกต้อง…" · 429 "ทำรายการถี่เกินไป…" · 500 "ระบบขัดข้อง…" · ค่าตั้งต้น "ทำรายการไม่สำเร็จ…" · `CONTACT_ACTIVITY_DELETE_WINDOW_EXPIRED` บอกเกิน 15 นาที
- ข้อความ session (`app.th.json:8-20`) เช่น idle "ไม่มีการใช้งานเกิน 30 นาที…" · company changed

##### ตัวช่วย HTTP อื่น
- `api-client.ts` = wrapper ของ BFF เดิม (ต่อ `apiBase`) · body `status ≥ 400` ถือว่าล้ม (`web/src/app/core/http/api-client.ts:48-57`) · `toParams` ตัด null/''/undefined · array ต่อด้วย "," (`:60-68`)
- ไฟล์/รูป:
  - `file-url.ts`: ใช้ proxy `/ts-files` เฉพาะตอนหน้าอยู่ localhost และ URL อยู่ที่ `apiOrigin` (`web/src/app/core/http/file-url.ts:9-24`)
  - `avatar-blob.service.ts`: path รูปของ API (ตัด `/api/v1` ออก) ดึงผ่าน HttpClient เป็น blob → object URL (ต้องมี Bearer) · `../docproxy?url=` ของเดิม (`:52-56`)
  - `avatar-blobs.ts`: key ที่ตรง `/avatar|attachfile/i` ในผล list ถูกแปลงเป็น blob URL (`:19`, `:28-96`)
- `auth-trace.ts`: `tracedFetch` บันทึกคำขอตอน login · ตัด body 4000
- `mock-countries.ts`: ข้อมูลปลอมของ `GET {apiBase}/board/chat-master-data?type=countries`

##### i18n · prefs · เวลา · ที่อยู่ · DOM
- **i18n** (`web/src/app/core/i18n/i18n.service.ts`):
  - พจนานุกรม 3 ชุดต่อภาษา: `assets/i18n/{lang}.json` (แปลงจาก messages ของ Java เดิม) · `app.{lang}.json` · `master-data.{lang}.json` (`:13-17`)
  - หาคำ: ภาษาที่เลือก → ไทย → แสดง key (`:47-51`) · แทน `{0}` `{1}`
  - โหลดแบบ `Cache-Control: no-cache` (`:79`) · สลับภาษาไม่ต้อง reload (`:42-45`)
- **prefs** (`web/src/app/core/prefs/prefs.service.ts`): localStorage `ts.theme` · `ts.fontStep` · `ts.lang` (`:8`) · ขนาดตัวอักษร -1/0/+1 = ±2px ผ่าน `--ts-fs-adj` (`:42`) · ภาษามีแค่ `th` `en` · ใช้ `defaultLang` เมื่อยังไม่เคยเลือก (`:64-66`)
- **filter ที่จำไว้** (`web/src/app/core/prefs/session-filter.ts:88-90`): sessionStorage `ts.<page>.filter-state:<username>` · หน้าที่จำ = จำนวนเต็มบวก ค่าตั้งต้น 1
- **เวลา** (`web/src/app/core/time/bangkok-time.ts`): offset `+07:00` (`:196`) · `toBangkokWallClock` (`:213-217`) · `bangkokWallClockJson` (`:223-228`) · `withBangkokOffset` (`:234-239`) · `formatBangkokDateTime` = `dd/MM/yyyy h:mm AM` แบบ en-GB ปี ค.ศ. (`:241-265`)
- **ที่อยู่** (`web/src/app/core/places/address-places.ts`): เลือก ประเทศ → จังหวัด → อำเภอ → ตำบล · ไม่ใช่ไทย = ตัดอำเภอ/ตำบล · ไทย = รหัส `THA`/`TH` หรือชื่อ ไทย/ประเทศไทย/thailand · ว่าง = ถือว่าไทย (ยังไม่ยืนยันเลขบรรทัด)
- **DOM guard ที่ port จาก Java** (เริ่มโดย Shell · หน้า login ไม่โดน) (`web/src/app/core/dom/dom-guards.ts:21-60`):
  - `input-guard.ts`: ห้ามพิมพ์ ``<>"'`\;|{}[]$^~`` (`:41`) · ช่อง url/email ผ่อน (`:45-50`) · ข้อความเตือน `label.guard.special_char`
  - `no-autofill.ts`: ปิด autofill ยกเว้นหน้า `schedule` และกลุ่ม `lead` (`:29-34`)
  - `open-down-select.ts`: ให้ dropdown เปิดลงล่าง · global `odsEnhance/odsDate/odsAutoComplete/odsProspectSuggest` (`:43`)
  - `phone-format.service.ts` + `phone-rules.ts`: รูปเบอร์ตามประเทศ · mock ใช้ `mock-countries` · live ใช้ `GET {svc}/prospects/options?sets=countries` (`phone-format.service.ts:39-49`) · อย่างน้อย 8 หลัก · มากสุดตามจำนวน X ในรูปแบบ (ไทย 9) หรือ 12 · ต่างประเทศ 10–15 (`phone-rules.ts:10-13`) · ส่งให้ service ตัด 0 นำหน้า · เตือนอย่างเดียว server ตัดสิน (422 `INVALID_PHONE_FORMAT`)
  - `swal.ts`: SweetAlert v2 จาก `assets/vendor/sweetalert/`

---

#### 2.1.3 สิทธิ์ (permissions)

##### ที่มาของสิทธิ์
- สิทธิ์ = รายการรหัสจาก `GET {svc}/me/permissions` ของบริษัทที่เลือก (`web/src/app/core/auth/keycloak.ts:312-330`) · เก็บใน `session.roles`
- ไม่มีสิทธิ์เลย = ปิดทุกอย่าง (fail-closed) (`web/src/app/core/permissions/permission.service.ts:37-52`)

##### `PermissionService` (`web/src/app/core/permissions/permission.service.ts`)
- `has(codes)` (`:37-52`): ผ่านถ้ามี **ตัวใดตัวหนึ่ง** (OR) · เทียบแบบไม่สนตัวพิมพ์ · super admin ผ่านหมด · สิทธิ์ระดับนิติบุคคล 4 ตัวเทียบตัวพิมพ์ใหญ่ตรงตัว · สิทธิ์ที่ "ครอบ" สิทธิ์อื่น (`ROLE_BYPASSED_BY`) · `entityRoleCovers`
- `canUse(def)` (`:59-67`): ปุ่ม export บน DEV → `allRoles` ต้องมีครบ (AND) → `roles` อย่างน้อย 1 (OR)
- `hasPrefix` (`:74-78`) · `canAct` = มีสิทธิ์ `_Sup` หรือเป็นเจ้าของรายการ (`:84-88`) · `flag` (`:90`)

##### guard (`web/src/app/core/permissions/guards.ts`)
- `authGuard`: ไม่มี session → `/login?returnUrl=` · ถ้า popup หมดเวลาค้างอยู่ ไม่พาไปไหน
- `pageGuard`: flag ปิด → `/not-found` · `features.pageGuardEnabled=false` → ปล่อยผ่าน · ไม่ผ่าน `has(requires)` → `/forbidden`
- route ทุกตัว (ยกเว้น login) ได้ `pageGuard` + data `{page, navGroup, requires, flag}` จาก page registry (`web/src/app/app.routes.ts:72-82`)

##### ตระกูลรหัสสิทธิ์ (สรุป ไม่ลงทุกตัว)
| ไฟล์ | เนื้อหา | อ้างอิง |
|---|---|---|
| `roles.ts` | รายการรหัสหลักเป็นชั้น (module · entity · ราย feature) · `ROLE_BYPASSED_BY` เช่น `*_For_Other` ครอบตัวปกติ · Prospect/Lead/Opportunity `ResponsiblePerson` · `SUPPORTING_DOC_ROLE_PREFIX` 7 ชนิดเอกสาร · `PIPELINE_DOC_ROLES` 21 ตัว · `SUPER_ADMIN_ALIASES` · feature flag มีแค่ `aiHubEnabled` | `web/src/app/core/permissions/roles.ts:3-17`, `:18-248`, `:256-298`, `:310-318`, `:346-350`, `:356-362` |
| `entity-roles.ts` | 4 สิทธิ์กว้างระดับนิติบุคคล: `VIEW_ALL` · `MASTER_EDIT_ALL` · `TRANSACTION_EDIT_ALL` · `CONFIG_ALL` · แต่ละตัวมี regex ของพื้นที่ที่ครอบ · ต้องตัวใหญ่ตรงตัว | `web/src/app/core/permissions/entity-roles.ts:16-117` |
| `master-roles.ts` | `MASTER_RECORD_CREATE/EDIT/DELETE/RESTORE` · ระดับขั้นตั้งค่า S/E/U · `MASTERDATA_MENU_TS` เขียน S/E/U · `..._ENTITY` เขียน E/U · `..._USER` เขียน U (FAST-DEBT) | `web/src/app/core/permissions/master-roles.ts` |
| `report-roles.ts` | รายงาน 15 ตัว → `Report_<CODE>_View` | `web/src/app/core/permissions/report-roles.ts` |
| `ai-hub-roles.ts` | `AI_ACCESS_USE` + เครื่องมือ 34 ตัว `<TOOL>_USE` + MANAGE + ADMIN · ผู้ดูแล AI = `VIEW_ALL` | `web/src/app/core/permissions/ai-hub-roles.ts` |
| `export-access.ts` | บน DEV (host ขึ้นต้น `dev-`) ซ่อนปุ่ม export `PL-LD-MN-02` / `PL-PR-LS-02` ของบริษัท SUN · FAST-DEBT(PERM) | `web/src/app/core/permissions/export-access.ts:158` |
| `access-buttons.ts` | ทะเบียนปุ่ม 594 รหัส รูป `<module>-<page>-<area>-<nn>` · `ROLE_BUTTONS` 121 บล็อก · `ROLE_ALL_BUTTONS` 6 ปุ่ม | `web/src/app/core/permissions/access-buttons.ts:4-12`, `:636`, `:1958-1965`, `:1982-2013` |
| `role-catalog.json` + `role-model.ts` | แคตตาล็อก 185 สิทธิ์ 11 กลุ่ม (mod 6 · entity 4 · lead 18 · prospect 14 · opp 26 · sch 6 · other 3 · doc 28 · chat 9 · dash 28 · ai 43) · role มาตรฐาน 69 · template 6 · ตำแหน่ง 25 · กฎพึ่งพา `dependenciesBy` | `web/src/app/core/permissions/role-model.ts` (ใช้เฉพาะ mockup · ไม่มี backend · FAST-DEBT(API) `web/src/app/core/mock/role-store.ts:7`) |

- ปุ่มตระกูล (`access-buttons.ts`): LG-LI 3 · PL-PR 135 · PL-OP 118 · PL-LD 108 · PL-SC 84 · PL-CA 48 · PL-WL 27 · PL-DB 22 · เอกสารประกอบ 7 ชนิด ชนิดละ 7 (PL-IT PL-LR PL-SV PL-LA PL-PA PL-PP PL-CP)
- รหัสปุ่มแท็บบน → สิทธิ์: `PL-DB-MN-01`→`Pipeline_Dashboard_Access` · `PL-LD-MN-01`→`Pipeline_Lead_View` · `PL-PR-LS-01`→`Pipeline_Prospect_View` · `PL-OP-LS-01`→`Pipeline_Opportunity_View` · `PL-WL-MN-01`→`Pipeline_Wait_list_Access` · `PL-CA-LS-01`→`Pipeline_Opportunity_Contact_View` · `PL-SC-MN-02/03`→`Appointment_View`/`Task_View` · `PL-LD-MN-02`→`Lead_Export` · `PL-PR-LS-02`→`Prospect_Export`

##### ข้อเสนอสำหรับระบบใหม่
- ใช้ "รหัสการกระทำ" ชุดเดียวที่ server ส่งมา (เหมือน `/me/permissions`) · หน้าเว็บใช้ซ่อนปุ่มเท่านั้น · server ตรวจจริง (403)
- เลิกใช้หลายชั้นซ้อน (role name + access button + entity role + bypass) · ให้ server คำนวณ "สิทธิ์ติดตัว" แล้วส่งรายการรหัสสุดท้าย
- รหัสปุ่ม `<module>-<page>-<area>-<nn>` ใช้เป็นทะเบียน UI ได้ แต่ควร map ไปรหัสการกระทำของ API 1:1
- สิทธิ์ "ทำแทนคนอื่น" (`*_For_Other`) และ "ผู้รับผิดชอบ" ควรเป็นกติกาการมองเห็นฝั่ง server ไม่ใช่รหัสที่หน้าเว็บตีความ

---

#### 2.1.4 เมนูและ layout

##### เมนูซ้าย (rail) (`web/src/app/core/navigation/nav.config.ts:82-102`)
| ไอคอน | ไปที่ | สิทธิ์ | สถานะ |
|---|---|---|---|
| logo | `/dashboard` | แสดงเสมอ | |
| points | – | – | ซ่อน |
| petitions | – | – | ซ่อน |
| crm | หน้า CRM | `MODULE_PIPELINE` | |
| forecast | forecast | `FORECAST_VIEW` | |
| sales | `/sales/smart-doc/qt` | `MODULE_SMART_DOC` | |
| inventory | – | – | ซ่อน |
| marketing | – | – | ซ่อน |
| report | รายงาน | `MODULE_REPORT` | |
| aihub | AI HUB | flag `aiHubEnabled` + `AI_ACCESS_USE` | |
| settings | `/settings/v2/initial` | MASTERDATA 3 ตัว | |
| chat (ล่าง) | แชท | `MODULE_CHAT_BOX` หรือ `MODULE_CHATBOX` | |
- สิทธิ์ของโมดูล `MODULE_REQUIRES` (`nav.config.ts:67-80`) · dashboard = `MODULE_DASHBOARD` · `DASHBOARD_ACCESS` = `PIPELINE_DASHBOARD_ACCESS` (`:60`)
- ปุ่มที่ไม่มีสิทธิ์ยังแสดงแต่กดไม่ได้ (`enabled = has`) ยกเว้น logo (`web/src/app/core/navigation/nav.service.ts:45-50`)

##### แท็บบน (`nav.config.ts:163-326`)
- home (CRM): dashboard · lead · prospect · opportunity · waitlist · activity · ปฏิทิน (dropdown opportunity/lead ผ่าน `?source=`) · supportDoc (ซ่อน) · marketPlan (ซ่อน)
- sale: sdQt · sdSo · sdDo · sdRv (+ qt/bk/ob/aq/ad ซ่อน)
- อื่น: sun · chat · ai translator · aihub (admin + 6 กลุ่ม) · point/ticket (ซ่อน) · forecast · settings
- กรองแท็บตามสิทธิ์ (`nav.service.ts:84-97`) · แท็บ active เทียบ queryParams ด้วย (`:59-71`)

##### ทะเบียนหน้า (`web/src/app/core/navigation/page-registry.json`)
- 40 หน้า · ระยะ 0–7 · สถานะ `live` / `live-ui` / `mock` / `system` (`web/src/app/core/navigation/page-registry.ts:9-31`)
- route ที่ทำแล้ว (`IMPLEMENTED`) อยู่ `web/src/app/app.routes.ts:27-70` · ที่เหลือใช้ `placeholder` (`:15`)
- route พิเศษ (`app.routes.ts:86-131`): `chat-embed` (ต้อง chat) · `present-screen` · `present-ask/:room` (ไม่ต้อง login) · `present-watch/:token`
- redirect: `''`→`crm/home` · `crm/leads`→`crm/opportunities` · `sales/receipts`→`sales/smart-doc/rv` · `**` → not-found
- **หน้าที่ยังไม่ทำ (ระยะ 7 เลื่อน)**:
  | หน้า | อ้างอิง | หน้าเดิม / หมายเหตุ |
  |---|---|---|
  | points | `page-registry.json:908` | `tk_dashboard.xhtml` · ECharts · mock |
  | promotions | `page-registry.json:930` | `promotion.xhtml` · `promotion_mock.json` |
  | market-plan | `page-registry.json:954` | แผนที่ Leaflet / Google Maps (มี key ในไฟล์เดิม ห้ามคัดลอก) |
  | petitions | `page-registry.json:976` | `pt_*.xhtml` · `PetitionView` ~8k บรรทัด |
- หน้าที่ `live-ui` แต่ API ยังไม่ครบ (จาก notes ใน registry): leads (live-ui + mock) · waitlist · supporting-doc list/form (API ถูกถอด 17/12) · drilldown/report · sales-docs (ไม่มี API) (ยังไม่ยืนยันทีละหน้า)
- `java-links.ts`: แปลงลิงก์ `.face` ของ Java เดิมเป็น route ใหม่ (`web/src/app/core/navigation/java-links.ts:66-97`) — ใช้เป็นตาราง map หน้าเดิม→หน้าใหม่ได้
- ชื่อแท็บเบราว์เซอร์ = `<title> · Triple Sale` (`web/src/app/core/navigation/title.strategy.ts`)

##### layout (กรอบทุกหน้าหลัง login) — `web/src/app/layout/`
- `shell.ts`: rail ซ้าย 68px · top bar 44px (sticky) · เนื้อหา · footer 30px (fixed) · ปุ่ม AI ลอย (`ts-ai-fab`) · กล่องแชทลอย (`ts-quick-chat-view`) · หน้าต่าง API log (เมื่อ `features.apiLog`) · เริ่ม DOM guard หลัง render (`web/src/app/layout/shell.ts`)
- top bar (`web/src/app/layout/top-bar/top-bar.ts:22-29`): แท็บของกลุ่มเมนู · ขนาดตัวอักษร A A A (`:100-103`) · สว่าง/มืด · เมนูผู้ใช้ · ธงภาษา
  - เมนูผู้ใช้มีแค่ "ออกจากระบบ" (ถามยืนยันก่อน `app.logout.*`) (`top-bar.ts:199-208` · `top-bar.html:146-153`)
  - แสดงชื่อ + ชื่อบริษัทที่เลือก (`top-bar.html:137-142`)
  - ภาษา: ไทย / อังกฤษ → `i18n.use(lang)` ไม่ reload (`top-bar.ts:194-196`)
  - ค้นหา / แจ้งเตือน / เปลี่ยนรหัสผ่าน ของ top bar Java เดิม **ไม่ได้ทำ** (เดิมซ่อนอยู่) (`top-bar.ts:25-27`)
  - **ไม่มีปุ่มสลับบริษัทใน shell** · grep ไม่พบตัวเรียก `chooseCompany` นอก `auth-callback` → สลับบริษัทได้ทางเดียวคือ login ใหม่ / `reselectCompany` (ยังไม่ยืนยันว่ามีที่อื่น) · คอมเมนต์ในหน้า settings อ้างถึง "ปุ่มบริษัทของ shell" (`web/src/app/features/settings/settings.html:106`) ซึ่งไม่พบ
- footer: เลขเวอร์ชัน · เปิดหน้าต่าง API log (ยังไม่ได้อ่านละเอียด `layout/footer-bar/footer-bar.ts`)
- ปุ่ม AI ลอย = ผู้ช่วยคู่มือ (help assistant):
  - `POST {apiBase}/help-api/ask` body `{sessionId, question, page, pageTitle}` → `{answer, images[]}` · รูป `GET {apiBase}/help-api/images/<file>` (`web/src/app/layout/ai-fab/ai-fab.mock.ts:6-7` · `ai-fab.engine.ts:366`, `:415`, `:483`)
  - ทางเดิน: nginx ยอมเฉพาะผู้ที่ login (Bearer) แล้วเติม key ของ CHAT_BOT → `HelpApiProxy` (war) → CHAT_BOT `/api/help/ask` (`ai-fab-view.ts:73` · `ai-fab.engine.ts:366`)
  - เมนูปุ่มลัดอ่านจาก `assets/ai-menu.json` (`ai-fab.engine.ts:66`) · ชิปต่อหน้าเก็บในหน้าเว็บเอง (`:224`)
  - mock: ตอบจาก KB ในไฟล์ (`ai-fab-view.ts:106`)
- ห้องผู้ช่วยพนักงาน (AI room): `POST {apiBase}/assistant-api/ask` → chat-bot `POST /api/assistant/ask` (`web/src/app/layout/ai-fab/ai-room.api.ts:5-7`, `:41`) · ต่อ token ก่อนส่ง · 401 ต่อ token แล้วส่งซ้ำ 1 ครั้ง (`:25-29`)
- กล่องแชทลอย: iframe ของ route `/chat-embed` (`web/src/app/layout/quick-chat/quick-chat-view.ts:17-18`) · รับ `postMessage {qcNavigate}` เฉพาะ origin เดียวกันและ path ขึ้นต้น `/crm/` (`:55-56`) · ปุ่ม "แชท" ถามบริการก่อนว่ากล่องรับคลิกไหม (`quick-chat.service.ts`)
- เตือนไม่มีการใช้งาน: `ts-idle-warning` ปุ่ม "อยู่ต่อ" (`web/src/app/shared/ui/idle-warning/idle-warning.ts:41`, `:112-131`)

---

#### 2.1.5 ข้อตกลง UI ร่วม (shared conventions)

| เรื่อง | ค่าที่ใช้ | อ้างอิง |
|---|---|---|
| รูป response | `{timestamp, status, message, result, meta?}` · `meta{page, perPage, total, totalPages, hasMore?}` · endpoint เก่าบางตัวต่างไป (เอกสาร `result.items[]` · dashboard object ดิบ) | `web/src/app/shared/models/api.ts:2-21` |
| รูป error | `{..., error:{code, description, details[{field, code, message}], traceId}}` · อ่าน `error.code` ไม่อ่านข้อความ · แสดง traceId | `web/CLAUDE.md:107-108` · `web/src/app/core/http/user-error.ts` |
| แบ่งหน้า (มาตรฐาน) | `page` เริ่ม 1 · `perPage` ตั้งต้น 20 สูงสุด 100 · `page×perPage ≤ 10,000` · `sort=field` / `sort=-field` | `web/CLAUDE.md:113` |
| แบ่งหน้าจริงในโค้ด | ส่วนใหญ่ 20 (activities · schedule · ประวัติ opp) · บางจุด 100 (สินค้า opp · ผู้ติดต่อ · พนักงานแชท) · AI audit 50 · ตัวช่วยเลือกลูกค้า 8 · dashboard lead 12 · translator 10 | `web/src/app/core/live/activities.live.parse.ts:454-455` · `opportunity-change-history.live.ts:5` · `opportunity-contact-history.live.ts:32-33` · `reports.live.ts:14` · `features/ai/ai-admin/ai-admin-audit.ts:19` · `core/dom/open-down-select.ts:664` |
| เลื่อนโหลดต่อ | directive `[tsInfiniteScroll]` · เหลือ ≤ 80px จากล่าง = ขอหน้าถัดไป · เนื้อหาไม่เต็มกล่องก็ขอต่อ | `web/src/app/shared/directives/infinite-scroll.ts:6`, `:23-38` |
| ตัวเลขหน้าแบบปุ่ม (master list) | ≤ 7 หน้าแสดงครบ · มากกว่านั้น หน้าแรก · สุดท้าย · ปัจจุบัน ±1 + "…" · "แสดง x–y จาก N" | `web/src/app/features/settings/list/master-list.ts:149-178` |
| ค้นหา | หน่วง 300 ms แล้วกลับหน้า 1 (master list) | `master-list.ts:45`, `:233-238` |
| วันที่แสดง | `dd/MM/yyyy` · วันเวลา `dd/MM/yyyy HH:mm` (master) หรือ `dd/MM/yyyy h:mm AM` (Bangkok helper) | `web/src/app/features/settings/settings.util.ts` · `web/src/app/core/time/bangkok-time.ts:241-265` |
| วันที่ส่ง API | `YYYY-MM-DD` (Asia/Bangkok) · เวลาส่งพร้อม `+07:00` | `web/CLAUDE.md:114` · `bangkok-time.ts:196-239` |
| ปี พ.ศ. / ค.ศ. | **ไม่มีกติกากลาง** · ส่วนใหญ่ ค.ศ. · forecast: ไทย = พ.ศ. (+543) อังกฤษ = ค.ศ. (BRD FC-46) · แชท: ไทยแสดง พ.ศ. · drilldown บังคับปฏิทินเกรกอเรียน `th-TH-u-ca-gregory` | `web/src/app/features/forecast/forecast.format.ts:82-108` · `features/chat/chat.engine.ts:2171-2173` · `features/drilldown/drilldown.engine.ts:546-548` |
| ตัวเลข / เงิน | ส่งเลขเป็นข้อความ (ไม่เสียความละเอียด) · server แปลงเป็น BigDecimal | `web/src/app/features/settings/form/master-form.logic.ts:90-97` |
| ภาษา | th/en · เก็บ `ts.lang` · สลับไม่ reload · ไม่พบคำ → ไทย → key · API ส่ง `Accept-Language` | `web/src/app/core/prefs/prefs.service.ts:8` · `core/i18n/i18n.service.ts:42-51` · `core/live/rest-deps.ts` (ยังไม่ยืนยันบรรทัด) |
| toast | สำเร็จ 2.5 วิ · error 5 วิ · info 3 วิ | `web/src/app/shared/ui/notify/toast.service.ts:17-36` |
| dialog | `confirm()` คืน boolean · `alert()` · ทีละ 1 dialog | `web/src/app/shared/ui/notify/dialog.service.ts:28-38` |
| กันกดซ้ำ | `POST` สร้าง/เปลี่ยนสถานะส่ง `Idempotency-Key` (UUID ใหม่ต่อการกด · ลองซ้ำเพราะเน็ตหลุดใช้ key เดิม) | `web/CLAUDE.md:112` · `master-form.ts:197-203` |
| แก้พร้อมกัน | ส่ง `version` · 409 `VERSION_CONFLICT` → ให้เลือก "โหลดล่าสุด" หรือ "บันทึกทับ" | `master-form.ts:218-222`, `:509-519` |
| ช่องปิดบัง | ค่า `****` + `maskedFields` ใน result/meta | `web/CLAUDE.md:110` |
| ข้อมูลส่วนบุคคล | ค้นด้วยเบอร์/อีเมล/เลขบัตร ใช้ `POST /{resources}/search` | `web/CLAUDE.md:115` · `settings.api.ts:336-344` |
| ไฟล์/รูป | ใช้ `downloadUrl` ที่ API ส่ง · ดึงด้วย Bearer เป็น blob | `web/CLAUDE.md:116` · `core/http/avatar-blob.service.ts` |
| export | `POST {svc}/{lead\|prospect\|opportunity}-exports` · คอลัมน์จาก `GET /{leads\|prospects}/options?sets=<exportColumns>` / `GET /opportunities/filter-options` · นับก่อนด้วย list path · mock = CSV จากแถวในหน้า | `web/src/app/shared/ui/file-export/file-export.live.ts:20-35`, `:227-249` · `file-export.download.ts:57` · `file-export.ts:391` |
| import (lead/prospect) | `GET {svc}/{kind}-imports/template` → `POST /{kind}-imports` (multipart) → `POST /{kind}-imports/{importId}/confirm {rowNumbers}` · .xlsx/.csv · ≤ 1 MB · prospect ทั้งไฟล์ผ่านหรือไม่ผ่าน | `web/src/app/shared/ui/file-import/file-import.live.ts:1-33`, `:332` · `file-import.template.ts:9-28` |
| สิทธิ์ปุ่ม | directive `*tsAccess="'<รหัสปุ่ม>'"` | `web/src/app/shared/directives/access.ts:20-26` |
| อักขระต้องห้าม | ``<>"'`\;\|{}[]$^~`` (ยกเว้นช่อง url/email) | `web/src/app/core/dom/input-guard.ts:41-50` |
| หมดเวลา | เตือน 25 นาที · ออก 30 นาที · popup ตามเหตุ | ส่วน 1 |

- ไม่พบ Angular `@Pipe` ใดเลยในโค้ด (grep `@Pipe` = 0) → จัดรูปด้วยฟังก์ชันธรรมดา
- หน้าใหม่ (`features/*`) จำนวนมากเป็น "engine" JS ที่ port 1:1 จาก Java (เช่น `chat.engine.ts` · `dashboard.engine.ts`) ตามคู่มือ `web/docs/porting-guide.md:1-26` → รูปแบบ UI แต่ละหน้าอาจไม่ตรงตารางนี้

---

#### 2.1.6 โหมด mock / mockup

- สวิตช์: `config.mock` ต่อ env (dev = true) · เครื่อง dev สลับได้ด้วย `localStorage['ts.dev.mock']='1'|'0'` (`web/src/app/core/config/config.service.ts:39-47`)
- **mock** = backend ปลอมในหน่วยความจำต่อหน้า (`features/*/*.mock.ts`) + seed กลาง `web/src/app/core/mock/*` (`crm-seed` · `org-seed` · `schedule-seed` · `activity-group-seed` · `shared-db` · `waitlist` · `role-store` · `workbook-*` · `company-scope` ฯลฯ)
  - หน้าที่ยัง import `core/mock`: activities · drilldown · home · opportunities · opportunity-detail · report · sales-dashboard (หลายไฟล์ รวม tabs/widgets) · sales-docs/form · schedule · supporting-docs · `layout/ai-fab/ai-room-stock.types.ts` (grep import)
  - ส่วนใหญ่เป็นไฟล์ `*.mock.ts` ที่ใช้เมื่อ `mock=true` · แต่ `report-view.ts` · `report.print.data.ts` · `sales-dashboard/tabs/*` · `widgets/drill-dialog.ts` import ตรง → อาจใช้ข้อมูลปลอมแม้โหมด live (ยังไม่ยืนยัน)
- **live** = `core/live/*.live.ts` เรียก `service(deps, METHOD, path)` ผ่าน `RestDeps` (HttpClient + session + สิทธิ์ + ภาษา) (`web/src/app/core/live/rest-deps.ts` · `rest.ts:97-114` · envelope `:136`)
  - `rest-fake.ts` = `RestDeps` ปลอมสำหรับ spec เท่านั้น แอปไม่ import (`web/src/app/core/live/rest-fake.ts:1-4`)
- **mockup** (`web/src/app/core/mockup/*`) = ชั้นข้อมูลของโปรเจกต์ MOCKUP เดิม: เอกสาร JSON ใน `Datasource/` + ไฟล์ใน `Storage/` ของเครื่องมือ `tools/mockup-server.mjs` ผ่าน `/mockup-api` (`mockup-client.ts:1-13`) · journal (บันทึกการเปลี่ยน) · workbook (cast/forecast จาก Excel) · autorefresh
  - เปิดเมื่อเปิดหน้าแบบ mockup ครั้งแรก (`startMockupData` `web/src/app/core/mockup/mockup-start.ts:12-28`) · ไม่แตะ login
  - grep ไม่พบตัวเรียก `startMockupData` นอก `core/mockup` → **ไม่มีหน้าในแอปใช้ mockup แล้ว** (ยังไม่ยืนยัน 100%) · nginx ปิด `/mockup-api` แล้ว (`web/docker/nginx.conf:105-107`)
  - role catalog (`role-model.ts`) ถูกเติมจาก mockup เท่านั้น (`mockup-start.ts:5`)
- ข้อเสนอระบบใหม่: ไม่ต้องสร้างชั้น mock/mockup · ใช้ API จริง + ข้อมูลทดสอบในฐาน DEV

---

#### 2.1.7 ตั้งค่า / Master data (`/settings` + v2)

##### Route / ไฟล์หลัก
| route | component | อ้างอิง |
|---|---|---|
| `/settings` | `Settings` (หน้ารวม v1: แท็บหมวด → ขั้น → ตาราง) | `web/src/app/app.routes.ts:59` · `page-registry.json:98-115` |
| `/settings/v2/initial` (p0 ข้อมูลตั้งต้น ACE) | `SettingsInitial` | `app.routes.ts:60` · `page-registry.json:117-125` |
| `/settings/v2/organization` (p1) | `SettingsOrganization` | `app.routes.ts:61` |
| `/settings/v2/sales-flow` (p2) | `SettingsSalesFlow` | `app.routes.ts:62` |
| `/settings/v2/customer` (p3) | `SettingsCustomer` | `app.routes.ts:63` |
| `/settings/v2/finance` (p4) | `SettingsFinance` | `app.routes.ts:64` |
| `/settings/v2/extra` (p5) | `SettingsExtra` | `app.routes.ts:65` |
| `/settings/v2/phase/:phase` | `SettingsPhase` (หมวดที่ไม่มีหน้าของตัวเอง) | `app.routes.ts:67` · `page-registry.json:231-239` |
- เมนู rail ชี้ `/settings/v2/initial` (`nav.config.ts:82-102`)
- แท็บของแต่ละหมวด v2 (1 แท็บ = 1 ไฟล์ · ทุกไฟล์แค่ห่อ `SvList` = `MasterList` ยกเว้น `defperm.ts`):
  - p0: entity · systemname · channel · movementtype · typeset · instype · calendartype (`web/src/app/features/settings/v2/initial/initial.ts:5-13`)
  - p1: branch · employee · org · salesteam · p2: actstatus · flow · opportunityconfig · oppsharinggroup · waitlist · p3: custlists · customergroup · dataattributeroleconfig · defperm · leadstatus · marketing · p4: address · currency · fiscalyears · payment · product · p5: calendar · coupon · kpi · partner (`web/src/app/features/settings/v2/*/`)
  - **ชื่อหมวด/ขั้น/ตาราง/คอลัมน์/ฟอร์ม มาจาก DB ทั้งหมด** (`GET /master-setup/steps` · `/master-tables/{t}` · `/form`) · เว็บไม่รู้จักตารางเป็นพิเศษ (`master-list.ts:53-57` · `v2/shared/sv-frame.ts:31-36`) · หมวดใหม่ใน DB ขึ้นเมนูเองผ่านหน้า generic (`sv-frame.ts:17-28`)
- backend: `api.master` = `/api/v1` (dev/dev-tps/live) หรือ `/tps-api/api/v1` (docker/prod) = triplesales-api ตัวเดียวกับ svc · ไม่มี `/master-service` แล้วตั้งแต่ 23/11/2026 (`web/src/app/core/config/app-config.ts:17-23` · `web/config/*/app-config.json:6`) · `web/CLAUDE.md:100` ยังเขียนว่า `/master-service` + configmaster (ตกรุ่น)

##### สิทธิ์ที่ต้องมี
- เข้าหน้า: `MASTERDATA_MENU_TS` หรือ `MASTERDATA_MENU_ENTITY` หรือ `MASTERDATA_MENU_USER` (`page-registry.json:106`, `:125` …)
- ระดับของขั้น (`editLevel` S/E/U): TS เขียน S/E/U · ENTITY เขียน E/U · USER เขียน U · นอกระดับ = ดูอย่างเดียว + ไอคอนแม่กุญแจ (`web/src/app/core/permissions/master-roles.ts` · `settings.store.ts:273-283` · `settings.html:59-62`)
- ปุ่มในตาราง/ฟอร์ม (ซ่อนเพื่อ UX · API ตรวจซ้ำ 403) (`master-roles.ts:4-20`):
  - `MASTER_RECORD_CREATE` = สร้าง · คัดลอก · นำเข้า
  - `MASTER_RECORD_EDIT` = แก้ · "เปลี่ยนเป็น block" ในหน้าลบ
  - `MASTER_RECORD_DELETE` = ลบ (QA MS-24 3/12/2026)
  - `MASTER_RECORD_RESTORE` = กู้จากถังขยะ (QA MS-26)
  - ปุ่มลบแสดงเมื่อมี DELETE หรือ EDIT และตาราง `trashEnabled` (`master-list.ts:82-88`)
  - ตาราง `createEnabled=false` (ชุดแถวตายตัว เช่น สถานะ Lead QA LD-015) = ไม่มีปุ่มสร้าง (`master-list.ts:82`)
  - ตารางอ่านอย่างเดียวทั้งตาราง: `entitygroup` (`settings.overrides.ts` `READ_ONLY_TABLES`)
- บริษัท: ใช้บริษัทที่ login อยู่เท่านั้น แสดงเป็นข้อความ ไม่ใช่ตัวเลือก (QA MS-012) (`settings.html:104-108` · `settings.store.ts:164-212`)

##### หน้าจอ / ส่วนประกอบ
| ส่วน | ทำอะไร | อ้างอิง |
|---|---|---|
| แถบหมวด (phase) | แท็บหมวด + ติ๊กเมื่อหมวดเสร็จ · ลิงก์ไป v2 | `settings.html:5-15` |
| แถบขั้น (flow-scroll) | วงกลมขั้น (ติ๊กเมื่อเสร็จ) · ลูกศรเชื่อมขั้นที่พึ่งกัน · แม่กุญแจ (ดูอย่างเดียว) · ปุ่ม "!" ขั้นที่ยังต้องรอขั้นก่อน → popover รายชื่อขั้นที่ขาด (กดไปได้ถ้ามีสิทธิ์) · ชิปตารางย่อยของขั้นที่เลือก (ติ๊กเมื่อมีแถว release · ป้าย "ไม่บังคับ") | `settings.html:36-101`, `:141-160` |
| ความพร้อมเปิดใช้ (go-live) | `done/total` + แถบ % | `settings.html:109-112` · `settings.store.ts:227-232` |
| รายการ (MasterList) | ตาราง + ค้นหา + เรียง + แบ่งหน้า + ถังขยะ + สร้าง/ดู/แก้/คัดลอก/ลบ/กู้ + นำเข้า Excel | `web/src/app/features/settings/list/master-list.ts` |
| ฟอร์ม (MasterForm) | เต็มหน้า · breadcrumb ขั้น/ตาราง · แท็บหลัก + แท็บ item + แท็บ "ใช้อยู่ใน" (12 แถวแรก) · กลุ่มช่องตาม `groups` · ช่องระบบในกรอบเส้นประ | `web/src/app/features/settings/form/master-form.ts:44-46`, `:238-266` |
| หน้าลบ | ใช้อยู่ → ลบไม่ได้ + รายการที่อ้าง + ปุ่ม "เปลี่ยนเป็น block" · ไม่ใช้ → ลบ | `master-list.ts:426-433` |
| สิทธิ์เริ่มต้น Lead/Prospect (defperm) | ไม่ใช่รายการ แต่เป็นช่องของ `businessentity` ตาม `permFields` ของขั้น | `web/src/app/features/settings/defperm/defperm-form.ts:34-37` · `settings.html:118-125` |
| นำเข้า | แผงดาวน์โหลดแม่แบบ → เลือก .xlsx ≤ 5 MB → ตรวจ → ยืนยัน | `web/src/app/features/settings/list/master-import.ts:9-25` |

##### ผู้ใช้ทำอะไรได้
- เลือกหมวด → ขั้น → ตาราง (`settings.ts:37-60`) · ขั้นที่ไม่พึ่งใคร (dependsOn มีแค่ `entity`) เปิดได้เลย (`settings.store.ts:310-312`)
- ค้นหา (หน่วง 300 ms · server ค้น) · กดหัวคอลัมน์เรียง (คอลัมน์ใหม่ = น้อย→มาก · กดซ้ำสลับ · กลับหน้า 1) · ค่าตั้งต้นเรียงตาม `defaultSort` ของตาราง (`master-list.ts:180-185`, `:250-255`)
- สลับ รายการปกติ ↔ ถังขยะ (`status=TRASH`) · กู้คืน (`master-list.ts:361-382`)
- สร้าง: ถ้าขั้นยัง `locked` → toast "ต้องตั้งค่า <ขั้น> ก่อน" (+ "แจ้งผู้ตั้งค่าองค์กร" สำหรับผู้ใช้ USER) แล้วเปิด popover (`master-list.ts:416-424`)
- คัดลอกเป็นรายการใหม่: ใส่ค่าเดิม · เว้นรหัส (`format:'code'`) · ชื่อ + " (สำเนา)" (ตัดให้พอดี `maxLength`) · สถานะ = draft · ไม่คัดไฟล์/ช่องระบบ · แถว item ไม่มี id (`master-form.logic.ts:122-158`)
- ดู → ปุ่ม "แก้ไข" / "คัดลอก" (`master-form.ts:309-317`)
- ลบ (ลบถาวรพร้อมแถวลูก) หรือ เปลี่ยนเป็น block ถ้ายังถูกใช้ (`master-list.ts:426-451`)
- ปุ่ม Back ของเบราว์เซอร์ขณะเปิดฟอร์ม = กลับรายการ · มีค่าที่ยังไม่บันทึก → ถาม "ทิ้งการแก้ไข?" (BRD F30 · QA MS-027) (`web/src/app/features/settings/form/back-guard.ts` · `master-form.ts:463-490`)
- บันทึกสำเร็จ → toast "บันทึก {รหัส} แล้ว" + " · ตั้งค่า … ได้แล้ว" ถ้าปลดล็อกขั้นใหม่ (`master-list.ts:475-482` · `settings.store.ts:338-350`)
- ลบแถวสุดท้ายของหน้า ≥ 2 → ถอยไปหน้าก่อน (`master-list.ts:436-443`)

##### API ที่เรียก (base = `api.master` · ไฟล์ `web/src/app/features/settings/settings.api.ts`)
| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/master-setup/entities` | master (triplesales-api) | นิติบุคคลที่เห็น (เว็บกรองเหลือบริษัทที่ login) | `settings.api.ts:318-320` |
| GET | `/master-setup/steps?entityId=` | master | หมวด/ขั้น/ตาราง + done/locked/missingSteps/editLevel/permFields/goLive | `:323-325` |
| GET | `/master-tables/{t}` | master | คอลัมน์ · perPage · searchFields · defaultSort · createEnabled · trashEnabled | `:328-330` |
| GET | `/master-tables/{t}/records?entityId&page&perPage&sort&status` | master | แถวของหน้า (ไม่มีคำค้น) | `:336-344` |
| POST | `/master-tables/{t}/records/search` body `{entityId, page, perPage, sort, status, q}` | master | ค้น (คำค้นไม่อยู่ใน URL · SEC-48) | `:336-344` |
| GET | `/master-tables/{t}/form?mode=create\|edit\|view&entityId=` | master | ผังฟอร์ม · `writeEnabled` · `precheck.missingSteps` | `:350-352` |
| GET | `/master-tables/{t}/record?id&entityId` | master | แถวเดียว `{values, items, version}` | `:355-357` |
| GET | `/master-tables/{t}/record/usage?id&entityId` | master | ใครอ้างถึงแถวนี้ (≤ 50) | `:360-362` |
| GET | `/master-tables/{t}/fields/{f}/options?…` | master | ตัวเลือกของช่อง reference (มี `selected=<id>` ใช้หาชื่อที่ขาด) | `:368-377` · `master-list.ts:343-344` |
| POST | `/master-tables/{t}/fields/{f}/options/search` | master | ค้นตัวเลือกด้วยข้อความ | `:368-377` |
| POST | `/master-tables/{t}/records` + `Idempotency-Key` | master | สร้าง / คัดลอก | `:383-388` · `master-form.ts:678` |
| PATCH | `/master-tables/{t}/record?id=` body `{entityId, values, items, version}` | master | แก้ · เปลี่ยนเป็น block · บันทึกสิทธิ์เริ่มต้น (ตาราง `businessentity`) | `:391-396` · `master-form.ts:679`, `:764` · `defperm-form.ts:143-147` |
| DELETE | `/master-tables/{t}/record?id&entityId&version` → 204 | master | ลบถาวร | `:404-409` · `master-form.ts:743` |
| POST | `/master-tables/{t}/record/restore?id&entityId` + `Idempotency-Key` | master | กู้จากถังขยะ | `:415-420` · `master-list.ts:373` |
| GET | `/master-tables/{t}/imports/template` (blob · ชื่อจาก Content-Disposition) | master | แม่แบบ Excel | `:423-427` |
| POST | `/master-tables/{t}/imports/validate` (multipart `file` + `entityId`) | master | ตรวจรายแถว OK / INVALID / DUPLICATE | `:430-434` |
| POST | `/master-tables/{t}/imports` (multipart + `skipInvalid` + `Idempotency-Key`) | master | นำเข้าจริง | `:440-447` |
- ด่านที่เว็บตั้งเอง (FAST-DEBT(API) 2026-11-25 `settings.overrides.ts`): ก่อนสร้าง `positionorganize`/`position` ต้องมี `department` release · `activity` ต้องมี `activitygroup` release → ยิง `GET /master-tables/{need}/records?perPage=100` เช็ก (`master-form.ts:165-179`)
- ตัวเลือกที่เว็บเติมเอง (`choice`): `businessentity.timezone` (IANA) · `businesspartner` city/country (จาก master จังหวัด/ประเทศ) · `bankbook.bankbranch` · `dataattributeroleconfig` tableName/fieldname · ดึงแถว release ทีละ 100 สูงสุด 5 หน้า + cache (`settings.overrides.ts` · `web/src/app/features/settings/form/master-choices.ts:10-12`, `:47-75`)
- ช่องที่มาจากพนักงาน: `saleperson` name/firstname/lastname/nickname ดึงจาก `GET /master-tables/employee/record` เมื่อเลือกพนักงาน (`master-form.ts:588-592`)
- ช่องที่แสดงเมื่อติ๊ก: `businesspartner.customergroupid` ← `iscustomer` · `vendorgroupid` ← `isvendor` (`settings.overrides.ts` · `master-form.ts:231-237`)

##### การคำนวณ / ตรวจค่าฝั่ง client (`master-form.logic.ts`)
- ตรวจก่อนส่งทุกช่องครั้งเดียว (BRD 5.4 · QA MS-030): ช่องบังคับว่าง `NOT_NULL` (checkbox/ไฟล์ไม่ตรวจ) · ตัวเลข regex `^-?\d+(\.\d+)?$` → `TYPE_MISMATCH` · `min`/`max` → `MIN`/`MAX` · ข้อความ `minLength`/`maxLength` → `SIZE` · `pattern` → `PATTERN` (`:248-305`) · server ตรวจซ้ำเสมอ
- ส่ง: checkbox = true/false · ค่าว่าง = null · ตัวเลขเป็นข้อความ · ช่อง readonly/file ไม่ส่ง (`:90-97`)
- แถว item: มี `id` เดิม = รวมกับแถวเดิม · ไม่มี id = ใหม่ · แถวเดิมที่ไม่ส่ง = ลบ · ตอนแก้ส่งเฉพาะแท็บ item ที่เปลี่ยน (QA MS-020) (`:184-215`)
- "แก้แล้วยังไม่บันทึก" เทียบแบบตัดค่าว่าง/false/แถวว่าง (`:164-182`)
- ช่องประวัติ (สร้าง/แก้ เมื่อ/โดย) ซ่อนทุกโหมด (`:45`)
- error → ช่อง: `details[].field` = `values.<f>` หรือ `items.<sec>[n].<f>` · 422 `INVALID` ที่ field `values` = ฐานไม่รับ · field `table` = ตารางแถวตายตัว (`:318-346`)
- ข้อความช่อง: ใช้ `details[].code` ก่อน (`NOT_NULL` `NOT_BLANK` `SIZE` `PATTERN` `MIN` `MAX` `TYPE_MISMATCH` `INVALID` `NOT_EDITABLE` `MASTER_VALUE_ALREADY_EXISTS` `SUM_MISMATCH` `DUPLICATE` `DATE_ORDER` `MAX_SCALE` `OUT_OF_RANGE` `SELF_REFERENCE` `NOT_SUPPORTED`) แล้วค่อยเทียบข้อความเครื่องแบบเดิม (`web/src/app/features/settings/form/master-form.errors.ts:29-81`) · ช่องเลือกใช้ "เลือก…" แทน "กรอก…" · แท็บ item ทั้งแท็บ: `STEP_100_REQUIRED` · `STEP_0_REQUIRED` (Opportunity Config · OP-084) (`master-form.ts:76-80`)
- Idempotency-Key ต่อการเปิดฟอร์มสร้าง · เน็ตหลุด/5xx กดซ้ำใช้ key เดิม · สำเร็จหรือ 4xx = key ใหม่ · body เปลี่ยน = key ใหม่ (`master-form.ts:197-203`, `:678-708`)
- 409 `VERSION_CONFLICT` → อ่านแถวใหม่ บอกใครแก้เมื่อไร → "โหลดข้อมูลล่าสุด" หรือ "บันทึกทับ" (ส่งด้วย version ล่าสุด) (`master-form.ts:218-222`, `:509-519`)
- ข้อผิดระดับหน้า (`web/src/app/features/settings/settings.errors.ts`): CONFLICT details `MASTER_NOT_WRITABLE` · `MASTER_VALUE_ALREADY_EXISTS` · `MASTER_RECORD_IN_USE` · `MASTER_RECORD_NOT_IN_TRASH` · `MASTER_DATA_CHANGED` · `MASTER_PREREQUISITE_NOT_MET` (`:29-36`) · 403 → noRole / noEntity · ต่อท้าย "(HTTP n) · traceId" (`:115-118`) · 403 noRole แสดงเป็น toast (BRD M07) (`master-form.ts:56-57`) · 5xx ตอนบันทึก → ปุ่ม "ลองบันทึกอีกครั้ง" (BRD U08/M10) (`master-form.ts:52-55`, `:216`)
- 404 ของ `GET /master-tables/{t}` = "ยังไม่มีการตั้งค่า Master นี้" ไม่ใช่ "ไม่พบรายการ" (`master-list.ts:189-198`)
- list ที่ reference ส่งชื่อว่าง → เว็บถาม options ทีละ field+id เติมชื่อเอง · FAST-DEBT(API) 2026-11-26 (`master-list.ts:136-142`, `:332-352`)
- ความกว้างคอลัมน์ตายตัว 180/240/สถานะ 120/อื่น 200/ปุ่ม 160 · ข้อความยาวตัด … + tooltip (`master-list.ts:46-51`, `:277-286`)
- ป้ายสถานะ release / draft / block (API ส่งตัวใหญ่ · แสดงตัวเล็ก) (`master-list.ts:354-358`)

##### mock vs live
- live 100% · ไม่มีข้อมูลจำลอง (`master-list.ts:53-57`)
- โค้ดเก่าที่ไม่มีใครใช้ (grep ไม่พบผู้ import): `settings-form.*` · `settings-field.*` · `settings-config.model.ts` · `settings.config.ts` (SUN/GGW) · `settings.config.mock.ts` (`GET /config/settings`) · `settings.mock.ts` · flag `features.settingsConfigApi` ไม่ถูกใช้ (ยังไม่ยืนยัน 100%)

##### หน้า JSF เดิมที่ตรงกัน
- page registry ยังเขียนว่าเดิมคือ configmaster / master-service (`page-registry.json:98-115`) (ยังไม่ยืนยันชื่อ xhtml เดิม)

##### ข้อสังเกต / ยังไม่ยืนยัน
- เว็บเป็น "ตัวแสดงผลทั่วไป" ของ metadata จาก DB · ระบบใหม่ควรเก็บ metadata (ขั้น · ตาราง · คอลัมน์ · ฟอร์ม · ระดับ S/E/U) ไว้ฝั่ง server เหมือนกัน
- กติกาที่ยังฝังในเว็บ (overrides) ควรย้ายไป API: ด่านก่อนสร้าง · ช่องที่มาจากพนักงาน · ช่องแสดงเมื่อติ๊ก · dropdown ที่เว็บเติมเอง · ชื่อ reference ที่ขาด
- ยังไม่ได้อ่าน `flow-scroll.ts` · `master-field.ts` · `master-import.ts` ทั้งไฟล์ · `defperm-form.logic.ts`

---

#### 2.1.8 หน้าระบบ
- `forbidden` · `not-found` · `under-construction` ใช้ component เดียว `web/src/app/features/system/system-page.ts:6-24`, `:65-66` · ปุ่มกลับ `/crm/home`
- `migration-placeholder.ts` = หน้าแทนหน้าที่ยังไม่ port · แสดงข้อมูลจาก page registry (ไฟล์เดิม · API · notes · ระยะ) (`web/src/app/features/system/migration-placeholder.ts:7-12`)

---

### 2.2 CRM ส่วน A — Home · Leads · Waitlist · Prospects (list / form / detail)

> ขอบเขต: `web/src/app/features/{home,leads,waitlist,prospects}` + core live/mock ที่หน้าเหล่านี้ใช้
> อ่านแบบ read-only · ทุกข้อมีอ้างอิง `repo/path:line` · ไม่ได้อ่าน = `(ยังไม่ยืนยัน)` · ไม่มีค่าลับ / ข้อมูลคนจริง
> Path REST ด้านล่างเขียนแบบไม่มี prefix: ต่อท้าย `${serviceApi}` (= `/api/v1` บน dev-tps/live → triplesales-api) ตามสถาปัตยกรรมใน brief

---

#### 2.2.0 กลไกที่ทุกหน้าใช้ร่วม (อ่านก่อน)

- **"Servlet ในเบราว์เซอร์"**: หน้าที่ port จาก JSF (Home, Prospects list/form) ยังยิง URL เก่า `/board/...` ผ่าน `env.fetch(...)` แล้ว live backend (`core/live/*.live.ts`) ตอบแทน โดยเรียก REST จริงด้วย `service(deps, METHOD, path)` / `get(deps, path, query)` (`web/src/app/core/live/rest.ts:97-114`).
  ตัวอย่าง: Prospects list ประกอบ route หลายชุดด้วย `composeRoutes(...)` (`web/src/app/features/prospects/prospects.live.ts:31-37`).
- หน้าที่เขียนใหม่ด้วยมือ (Leads, Waitlist) เรียก REST ตรง: Leads ผ่าน `RestDeps` ใน `leads.live.ts`; Waitlist ผ่าน `HttpClient` ใน `waitlist.api.ts` (`web/src/app/features/waitlist/waitlist.api.ts:54-76`).
- ทุก call มี Bearer + `X-Expected-Company` จาก interceptor (brief: `web/src/app/core/http/interceptors.ts:87-127`). หน้าไม่ส่ง company/user เอง.
- **สิทธิ์ 2 แบบ**: `PermissionService.has(role)` = เช็ก role (`Pipeline_*`) · `PermissionService.canUse(code)` = เช็กปุ่มตามทะเบียน `web/src/app/core/permissions/access-buttons.ts` (code `PL-xx-yy-nn` → role ใดก็ได้ในรายการ). ข้อยกเว้นแบบ AND เช่น `PL-WL-AS-08` = `Pipeline_Prospect_Assign` และ `Pipeline_Opportunity_Create` (`web/src/app/core/permissions/access-buttons.ts:1962`).
- route ทุกหน้าใน registry มี `pageGuard` + `data.requires` (`web/src/app/app.routes.ts:77-80`).
- **POST สร้าง** ส่ง `Idempotency-Key` (สร้างใหม่ต่อ action) · **แก้ / เปลี่ยนสถานะ** ส่ง `version` (409 เมื่อชน).
- **mock**: `ConfigService.value.mock` (brief: `web/src/app/core/config/config.service.ts:39-47`) — ใช้ข้อมูล seed `@core/mock/crm-seed`.
- รายการ options ของ prospect/lead เก็บ cache ใน session ต่อ user+company+ภาษา (`web/src/app/core/live/waitlist-options.live.ts:1-10`, `web/src/app/core/live/prospect-options.live.ts:19`).

---

##### Home / แดชบอร์ดหน้าแรก (features/home)

- **Route / ไฟล์หลัก**: `crm/home` (`web/src/app/app.routes.ts:52`; root `''` → `crm/home` `:120`) · registry `web/src/app/core/navigation/page-registry.json:271-296` (requires = null, legacy `pages/index.xhtml` + `resources/js/dashboard.js`).
  ไฟล์: `home.ts` (host, สร้าง view ใหม่เมื่อเปลี่ยนภาษา `web/src/app/features/home/home.ts:1-39`) · `home-view.ts` · `home.html` · `home.engine.ts` (JS ที่ port จาก dashboard.js) · `home.live.ts` · `home.mock.ts` · `home-backend.ts`.
- **สิทธิ์ที่ต้องมี**: หน้าไม่บังคับ role (requires null) แต่ทุกส่วนซ่อนตามปุ่ม `PL-DB-MN-01..27` (`web/src/app/core/permissions/access-buttons.ts:18-39`):
  - `Pipeline_Dashboard_Access` → MN-01..09 (`access-buttons.ts:802-814`)
  - `Pipeline_Opportunity_View` → MN-10, 11, 13 (`:816-822`)
  - `Pipeline_Schedule_Task_View` → MN-14, 17, 18, 24, 26, 27 (`:824-833`)
  - `Pipeline_Schedule_Appointment_View` → MN-17, 18, 20, 23 (`:835-842`)
  - `Pipeline_Schedule_Appointment_Add_Edit` (+`_For_Other`) → MN-19 (`:844-854`) · `Pipeline_Schedule_Task_Add_Edit` (+`_For_Other`) → MN-25 (`:856-866`)

**หน้าจอ / ส่วนประกอบ**

| ส่วน | ปุ่ม/สิทธิ์ | อ้างอิง |
|---|---|---|
| dropdown สายงานขาย (product) | PL-DB-MN-02 (รายการแสดงเมื่อ MN-03) | `web/src/app/features/home/home.html:17` · `home.engine.ts:1962` |
| dropdown ช่วงวันที่ (preset + custom) | MN-04 · preset MN-05 · custom MN-06 · ปุ่มใช้ MN-07 | `home.html:25` · `home.engine.ts:2110,2121` |
| การ์ดสถิติ (ทั้งหมด/New/Success/Inactive/Lost/Active) | MN-08 | `home.html:33` · `home.engine.ts:2352-2381` |
| โดนัทขั้นตอน/กลุ่ม | MN-09 | `home.html:39` · `home.engine.ts:2918` |
| ตารางโอกาสขายใหม่ (ชื่อ/เบอร์/ผู้รับผิดชอบ/ขั้นตอน/ระดับความสนใจ) | MN-10 · คอลัมน์ขั้นตอน MN-11 · คลิกแถว MN-13 | `home.html:60,68-72` · `home.engine.ts:2461-2512,2500,2923` |
| ปฏิทินเดือน (จุดวันที่มีงาน) | MN-14 · คลิกวัน MN-17 | `home.html:86,94` · `home.engine.ts:2208-2266,2325` |
| การ์ดนัดหมาย · เพิ่มนัด · ลิงก์ /crm/schedule | MN-18 · MN-19 · MN-20 | `home.html:105,110,117` |
| การ์ดงาน (task) · เพิ่มงาน · ลิงก์ | MN-24 · MN-25 · MN-26 | `home.html:135,140,146` |
| การ์ดแผนการตลาด | ซ่อน `display:none` · ไม่มี endpoint (FALLBACK ว่าง) | `home.html:159` · `home.engine.ts:1881` |
| modal ดู/เพิ่มงาน (ค้นลูกค้า, ผู้รับผิดชอบ, วัน, เวลา, ทั้งวัน, หัวข้อ, รายละเอียด, สถานะ) | ตาม role schedule | `home.html:209-272,275-361` |

**ผู้ใช้ทำอะไรได้**
- เลือกสายงานขาย (จำใน localStorage `ts_dash_selected_mt` / `_wf` / `_name`) (`web/src/app/features/home/home.engine.ts:1905-1921`) · ค่าเริ่ม = ค่าที่จำไว้ ไม่มีก็ตัวแรก (`:1934-2001`).
- เลือกช่วงวันที่: today, yesterday, thisWeek (เริ่มจันทร์), lastWeek, thisMonth (ค่าเริ่ม), lastMonth, thisYear, lastYear, custom (`home.engine.ts:2069-2090`). ช่วงวันที่มีผลเฉพาะสถิติ (`loadSummaryOnly` `:2128-2142`).
- เลื่อนเดือน / คลิกวัน → โหลดเฉพาะวันนั้น (`home.engine.ts:2301-2316,2343-2344`).
- เลื่อนตารางโอกาสขาย (infinite scroll 80px) · ปุ่ม "โหลดเพิ่ม" หลังได้หน้าว่าง 5 ครั้ง (`home.engine.ts:2649-2654,2667-2669`).
- คลิกแถวโอกาสขาย → ไปหน้า opportunity detail (`home.engine.ts:2706-2711`).
- เปิดนัด/งาน (`../board/schedule/one?type=&id=`) · 403/404 → ไปหน้า schedule (`home.engine.ts:409,558,2712-2727`).
- เพิ่มนัด/งาน · แก้ · เปลี่ยนสถานะ (ดูตาราง API).

**API ที่เรียก (โหมด live)** — backend = `createLiveHome(restDepsOf(injector))` ห่อด้วย `withAvatarBlobs` (`web/src/app/features/home/home-view.ts:147-156`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง (page URL) |
|---|---|---|---|---|
| GET | `/opportunities/summary?opportunityConfigId=&fromDate=&toDate=` | svc (triplesales-api) | สถิติ + โดนัท | `web/src/app/core/live/opportunity-summary.live.ts:115-121` · `home.live.ts:79-92` (page: `../dashboardapi?action=summary&page=1&perPage=100&movementTypeId&startDate&endDate` `home.engine.ts:1623-1631`) |
| GET | `/prospects/options?sets=salesLines` (+ `askSets(['pipelines'])`) | svc | dropdown สายงานขาย | `web/src/app/core/live/sales-line-products.live.ts:14-24` (page: `../board/movement-types` `home.engine.ts:1934`) |
| GET | `/opportunities?opportunityConfigId=&tab=ALL&closed=false&status=NEW&sort=-txdate&page=` | svc | ตารางโอกาสขายใหม่ (20/หน้า) | `web/src/app/features/home/home.live.ts:169-182` · `web/src/app/core/live/opportunities-v2.live.ts:402-405,441-451,467-515` (page: `../board/leads?viewMode=list&activityGroupId=0&sortBy=txdate_desc&page&perPage=20&movementTypeId` `home.engine.ts:1670-1676`) |
| GET | `/schedules/appointments` และ `/schedules/tasks` `?view=CALENDAR` + dateFrom/dateTo, สถานะนัด `scheduled,re-schedule`, สถานะงาน `doing` | svc | จุดในปฏิทิน + การ์ดนัด/งาน | `home.live.ts:104-105,130-160` · `web/src/app/core/live/schedule-fetch.live.ts:182` (page: `../dashboardapi?action=schedules&viewMode=year\|list\|day...` `home.engine.ts:2008-2064`) |
| GET | `/schedules/{kind}/{id}` | svc | เปิดนัด/งาน 1 รายการ | `schedule-fetch.live.ts:310` (page `../board/schedule/one`) |
| POST | `/schedules/{appointments\|tasks}` | svc | เพิ่มนัด/งาน | `web/src/app/core/live/schedule-write.live.ts:78` (page POST `../board/schedule/add` `home.engine.ts:1247-1259`) |
| PATCH | `/schedules/{kind}/{id}` | svc | แก้นัด/งาน (มี version) | `schedule-write.live.ts:143` (page PATCH `../board/schedule/edit` `home.engine.ts:1244-1245`) |
| POST | `/schedules/{kind}/{id}/status` | svc | เปลี่ยนสถานะ / เลื่อนนัด | `schedule-write.live.ts:116` (page POST `../board/schedule/status` `home.engine.ts:1279-1311`) |
| GET | `/schedules/form-options?sets=assignees` | svc | รายชื่อผู้รับผิดชอบใน modal | `web/src/app/core/live/schedule-assignees.live.ts:22` (page `../board/schedule/assignees` `home.engine.ts:1099-1101`) |
| GET | `/opportunities?...` (source=opportunity) หรือ `/leads?page&perPage&sort=-createdAt&statuses=NEW,CONTACTING,INACTIVE&q(≤100)&responsibleEmployeeId` (source=lead) | svc | ค้นลูกค้าใน modal เพิ่มนัด | `web/src/app/core/live/schedule-customer.live.ts:13,35-49,70,89-91` (page `../board/schedule/customers?viewMode=list&sortBy=txdate_desc...` `home.engine.ts:662-666`) |
| — | `/board/master/activity-groups` → ตอบ `{items:[]}` ไม่ยิงจริง | ไม่มี call | FAST-DEBT: `/master-data/activity-groups` 404 | `home.live.ts:94-96` |
| — | `/board/master/*` อื่น → ตอบว่าง ไม่ยิง `/master-data` แล้ว | ไม่มี call | | `web/src/app/core/live/board-master.live.ts:7-10,72-93` |

**การคำนวณ / ตรวจค่าฝั่ง client**
- **ตัวเลขการ์ดสถิติมาจาก API ทั้งหมด** (`statsOf` ของ `/opportunities/summary`): ทั้งหมด = `total` · New = `statuses.new` · Success = `closeSuccess` · Inactive = `inactive` · Lost = `closeLoss` · Active = `active` + จุด HOT/WARM/COLD = `hot/warm/cold` (`web/src/app/core/live/opportunity-summary.live.ts:50-63` · `home.engine.ts:1515-1555`).
- ถ้า `/opportunities/summary` ล้ม → ใช้ `SAMPLE_SUMMARY` (ตัวเลขตัวอย่าง) — FAST-DEBT (`opportunity-summary.live.ts:92-99` · `home.live.ts:89`). **ผู้ใช้อาจเห็นตัวเลขปลอมโดยไม่รู้** (ข้อสังเกต).
- วันที่ต้องรูป `^\d{4}-\d{2}-\d{2}$` ไม่ตรง = ไม่ส่ง (`opportunity-summary.live.ts:107-109`) · FAST-DEBT ว่าชื่อ `fromDate/toDate` ยังไม่ยืนยัน (`home.live.ts:84`).
- โดนัท: ใช้ `stepSummary` ถ้ามี ไม่งั้น `groupSummary`; เรียงตาม `stepOrder` (`opportunity-summary.live.ts:76-84`); total = ผลรวม count; มุม = value/total×2π; % = round(value/total×100); legend แสดง 3 อันดับ + "อีก N ขั้นตอน" (`home.engine.ts:1515-1555,2384-2427`); สีตาม index ใน `GROUP_PALETTE` (`:1468`). ถ้าไม่มี summary ใช้ `groupsFromLeads` จากแถวที่โหลด (`:1782-1796`).
- สีระดับความสนใจ: HOT #EB5050 · WARM #FF8E4E · COLD #4B84FF · INACTIVE #6043B6 · NEW #EB4FA0 · LOST #8A92A6 · SUCCESS/SOLD #008B5A (`home.engine.ts:1505-1506`).
- ตารางโอกาสขาย: 20 แถว/หน้า, sort `txdate_desc` (`home.engine.ts:1658-1666`) · ลองซ้ำ 1 ครั้งหลัง 800ms (`:1678-1684`) · กันซ้ำด้วย id, จบเมื่อได้ <20 หรือถึง totalPages (`:1697-1730`) · กรองเหลือ `leadStatus === 'new'` (`:2940-2946`) · หัวตาราง "(n)" = `meta.total` (`:1849`) · ระดับความสนใจ = NEW ถ้า leadStatus new ไม่งั้น activeStatus (`:1731-1778`) · `forwardStatus = "<activityGroup.name> - <activity.name>"` (`home.live.ts:191-195`).
- นัด/งาน: เรียงเก่าก่อน (วันที่+เวลาเป็นข้อความ) (`home.live.ts:113-115`) · วันที่ dd/MM/yyyy, เวลา 5 ตัวแรก (`home.engine.ts:1508-1512,1567-1596`).
- ตรวจ modal เพิ่มงาน: โหมดค้นลูกค้า ต้องเลือกลูกค้า (`home.engine.ts:1228`) · ต้องมีวันที่ (`:1229`) · หัวข้อบังคับ (`:1234`) · รายละเอียดบังคับ (`:1235`) · ทั้งวัน = ไม่ส่ง time (`:1247-1259`) · เลื่อนนัดไม่มีเวลา = `'00:00'` (`:1279-1311`).
- custom range: ต้องกรอกทั้งสองช่อง, ถ้า from>to สลับให้ (`home.engine.ts:2151-2156`).
- `dedupedGetJson` ใช้ GET ที่กำลังวิ่งร่วมกัน (`home.engine.ts:1609-1622`) · ยกเลิกคำขอเก่าเมื่อเปลี่ยนตัวกรอง (`home.live.ts:51-68`).

**สิทธิ์/role ที่เช็กในหน้า**
- สร้างนัด/งาน: `env.can('Pipeline_Schedule_Appointment_Add_Edit,Pipeline_Schedule_Task_Add_Edit')` (`home.engine.ts:102-104`) · เช็กเจ้าของ (sup / owner) (`:158-171`).
- เลือกผู้รับผิดชอบคนอื่นได้เมื่อ `PL-SC-ED-11`/`PL-SC-AD-11` และ role `..._Add_Edit_For_Other` (`home.engine.ts:1014-1016` · `access-buttons.ts:304,315`).
- ค้นลูกค้าเฉพาะของตัวเอง ถ้าไม่มี role `_Sup` (`home.engine.ts:654-658`).
- โหมด "ไม่ใช้ workflow step" ถูกบังคับ (`usesWorkflowStep=false`) (`home.engine.ts:2912-2913`).

**mock vs live**: mock = `createMockHome({can})` ข้อมูลจาก crm-seed, มีสวิตช์จำลองความล้ม (`ts.mock.home.config` ใน sessionStorage: noProducts, failSummary, failLeads, assign500 …) (`web/src/app/features/home/home.mock.ts:1-80,74` · `home-view.ts:155`).

**หน้า JSF เดิม**: `pages/index.xhtml` + `resources/js/dashboard.js` + `work_modal.xhtml` (registry `page-registry.json:271-296`; เนื้อ JSF ยังไม่ได้อ่าน (ยังไม่ยืนยัน)).

**ข้อสังเกต / ยังไม่ยืนยัน**
- comment หัวไฟล์ `home.live.ts:15-17` ยังบอกว่าเรียก `/master-data/*` แต่โค้ดจริงไม่เรียกแล้ว (`board-master.live.ts:7-10`).
- `home-backend.ts:19` บอก lead-assign ถูกตัด (QA OTH-34).
- ไม่มี API แผนการตลาด / activity-groups → ส่วนนั้นว่าง.

---

##### Leads (features/leads)

- **Route / ไฟล์หลัก**: `crm/lead` (`web/src/app/core/navigation/page-registry.json:298-315`; `web/src/app/app.routes.ts:46`) · `crm/leads` เก่า redirect ไป `crm/opportunities` (`app.routes.ts:122-123`).
  ไฟล์: `leads.ts` (หน้า) · `leads.html` · `leads.live.ts` (REST ทั้งหมด) · `leads.logic.ts` · `leads.buttons.ts` · `leads.mock.ts` · `form/lead-form*.ts` · `contact/` · `work/` · `opportunity/` · dialogs.
- **สิทธิ์ที่ต้องมี**: route requires `Pipeline_Lead_View` (`page-registry.json:298-315`) · ปุ่มดูหน้า `PL-LD-MN-01` (`web/src/app/features/leads/leads.ts:359`). mapping role→ปุ่ม `access-buttons.ts:867-1124`.

**หน้าจอ / ส่วนประกอบ**

| ส่วน | ปุ่ม/สิทธิ์ | อ้างอิง |
|---|---|---|
| หัวหน้า + ปุ่ม Export / Import / เพิ่ม Lead | MN-02 / MN-03 (+IM-01) / MN-04 (+CR-01) | `leads.ts:360-362,1053,1063` |
| ชิปสถานะ (ALL, NEW, CONTACTING, INACTIVE, CONVERTED, DUPLICATE) | MN-05..08, MN-10, MN-11 | `web/src/app/features/leads/leads.buttons.ts:21-27` · `leads.ts:567-572` |
| ค้นหา · เรียง (ใหม่→เก่า / เก่า→ใหม่ / สถานะ) | MN-12 · MN-13/14/15 | `leads.html:43` · `leads.buttons.ts:40-42` |
| popup ตัวกรอง (ที่มา, จังหวัด, อำเภอ, ผู้รับผิดชอบ) | FL-01..05 | `leads.html:129-230` |
| ตาราง Lead + แผงรายละเอียดขวา | MN-20 + DT-01 | `leads.ts:2001` |
| แท็บ: ติดต่อ / ทั่วไป / ข้อมูลเพิ่ม / ไฟล์ | DT-03 / DT-04 / DT-05 / DT-06 | `leads.buttons.ts:32-35` |
| ฟอร์มเพิ่ม/แก้ Lead (`ts-lead-form`) | CR-xx / ED-xx | `leads.html:851-860` · `leads.buttons.ts:91-97` |
| modal เปลี่ยนผู้รับผิดชอบ / คืนเข้าคิว | DT-15 / DT-16 (+AS-01, RQ-01) | `leads.ts:367-373,1451,1664` |
| modal แปลงเป็นลูกค้าเป้าหมาย (convert) | DT-17 (+CV-01) | `leads.ts:374,1344` |
| modal สร้างโอกาสขาย | CV-03 | `leads.ts:364` |
| บันทึกการติดต่อ (note/call_out/call_in/sms/email/facebook/line/whatsapp) | DT-26, CT-01, CT-03..11 | `leads.buttons.ts:76-85` · `leads.ts:387,1202` |
| นัดหมาย / งาน ของ Lead | DT-18..25, WK-01..12 | `leads.buttons.ts:56-109` · `leads.ts:375,384-385,1087-1101` |
| ไฟล์แนบ: อัปโหลด/ลาก/ดู/ดาวน์โหลด/ลบ | DT-29..33 (+FD-01) | `leads.ts:406-411,2222` |
| หน้าต่าง Import / Export (shared) | kind="lead" | `leads.html:831-849` |

**ผู้ใช้ทำอะไรได้**
- ค้น/กรอง/เรียง/เลื่อนหน้า (20 ต่อหน้า) · จำสถานะรายการต่อ session+username (`leads.ts:346-350,851-858`).
- เพิ่ม Lead (บุคคล / นิติบุคคล) + เลือก "ผู้รับผิดชอบ / ส่งเข้าคิว" · แก้ Lead.
- เปลี่ยนสถานะ (มีตาราง transition) · ระบุ Lead ต้นฉบับเมื่อเป็น "ซ้ำ".
- เปลี่ยนผู้รับผิดชอบ / คืนเข้าคิว.
- แปลงเป็นลูกค้าเป้าหมาย (NEW หรือรวมเข้าลูกค้าเดิม INTO_EXISTING) · สร้างโอกาสขายต่อ.
- บันทึกการติดต่อ / ลบการติดต่อของตัวเองภายใน 15 นาที.
- เพิ่ม/แก้/เปลี่ยนสถานะ นัดหมายและงาน.
- อัปโหลด/ลบ/ดาวน์โหลด ไฟล์แนบ · Import / Export.
- เปิด Lead จาก `?id=` (ปุ่มจากหน้า schedule) (`leads.ts:859-863,881-889`).

**API ที่เรียก** (ทั้งหมดผ่าน `RestDeps` = svc triplesales-api; ไม่มี page URL เก่า)

| Method | Path จริง | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|
| GET | `/leads?page&perPage=20&q&statuses&sources&responsibleEmployeeId&sort` (+`include=SUMMARY` หน้า 1) | รายการ + ตัวเลขชิป `meta.summary` | `web/src/app/features/leads/leads.live.ts:198-262` |
| GET | `/leads/{id}?sections=BASE,SOCIAL,ATTACH` | รายละเอียด + version | `leads.live.ts:442,486-498` |
| GET | `/leads/{id}/contact-activities?page=1&perPage=20&include=SYSTEM_ENTRIES` | ประวัติติดต่อ | `leads.live.ts:520-538` |
| GET | `/leads/{id}/appointments` · `/leads/{id}/tasks` `?page=1&perPage=20&closed=false` | นัด/งานของ Lead | `leads.live.ts:550-578` |
| GET | `/leads/options?sets=statuses` | รายการสถานะ (เรียง orderNo) | `leads.live.ts:633,645-654,772-782` |
| GET | `/leads/options?sets=waitlists,responsibles` | คิว + คนที่รับ Lead ได้ (cache) | `web/src/app/core/live/waitlist-options.live.ts:36-38,69-90` · `leads.live.ts:745-769` |
| GET | `/prospects/options?sets=marketingChannels,responsibleFilter,provinces,responsibles,countries,waitlists` | ตัวเลือกฟอร์ม/ตัวกรอง | `leads.live.ts:657-664` |
| GET | `/prospects/options?sets=provinces&countryId=` · `districts&provinceId=` · `subdistricts&districtId=` | ที่อยู่ลำดับชั้น | `leads.live.ts:715-739` |
| POST | `/prospects/duplicate-checks` `{checkFor:'RELEASE', mainPhone, name}` | หา Lead/ลูกค้าซ้ำก่อนบันทึก | `leads.live.ts:1016-1032` |
| POST | `/leads` + Idempotency-Key · `assignment` = `{destination:WAITLIST,waitlistId}` หรือ `{destination:EMPLOYEE,responsibleEmployeeId}` | สร้าง Lead | `leads.live.ts:1035-1053` · `web/src/app/features/leads/form/lead-form.logic.ts:61-76` |
| PATCH | `/leads/{id}` `{…, version, responsibleEmployeeId}` | แก้ Lead | `leads.live.ts:1275-1296` |
| POST | `/leads/{id}/status-changes` `{version, targetStatus, duplicateOf:{type:'LEAD',id}}` + Idempotency-Key | เปลี่ยนสถานะ | `leads.live.ts:1299-1320` |
| POST | `/leads/{id}/assignments` (WAITLIST: waitlistId+reason / EMPLOYEE: responsibleEmployeeId+expectedResponsibleId) | เปลี่ยนผู้รับผิดชอบ / คืนคิว | `leads.live.ts:1323-1339` |
| POST | `/leads/{id}/convert` + Idempotency-Key `{mode NEW\|INTO_EXISTING, version, assignment, customer.marketingChannelId, opportunity{salesLineId, salePersonId\|waitlistId}}` | แปลงเป็นลูกค้าเป้าหมาย (+โอกาสขาย) | `leads.live.ts:1342-1399` |
| POST | `/prospects/{prospectId}/opportunities` + Idempotency-Key | สร้างโอกาสขายจาก Lead ที่แปลงแล้ว | `leads.live.ts:1414-1430` · `web/src/app/core/live/prospect.live.ts:711-720` |
| GET | `/prospects/options?sets=salesLines` · `?sets=salePersons,responsibles,opportunityWaitlists&salesLineId=` | dropdown modal โอกาสขาย | `leads.live.ts:1433-1438,1472-1487` |
| POST | `/leads/{id}/contact-activities` + Idempotency-Key `{contactFrom, content, workRecordDate(+07:00)}` | บันทึกการติดต่อ (คืน leadStatus/leadVersion) | `leads.live.ts:1081-1115` |
| DELETE | `/leads/{id}/contact-activities/{activityId}` | ลบการติดต่อ | `leads.live.ts:1118-1138` |
| POST | `/schedules/appointments` · `/schedules/tasks` + Idempotency-Key `{leadId, topic, detail, appointmentDate, allDay, appointmentTime?, assigneeEmployeeId}` | เพิ่มนัด/งาน | `leads.live.ts:1164-1198` |
| GET→PATCH | `/schedules/{kind}/{id}` (อ่าน version ก่อน) | แก้นัด/งาน | `leads.live.ts:1208-1227` |
| GET→POST | `/schedules/{kind}/{id}/status` (newDate/newTime เมื่อเลื่อน) | เปลี่ยนสถานะนัด/งาน | `leads.live.ts:1246-1264` |
| POST | `/leads/{id}/attachments` multipart `file` + `attachFileTypeId` | อัปโหลดไฟล์ | `leads.live.ts:1516-1543` |
| DELETE | `/leads/{id}/attachments/{attachmentId}` | ลบไฟล์ | `leads.live.ts:1546-1562` |
| GET | `downloadUrl` ของ API หรือ `/api/v1/leads/{id}/attachments/{fileId}` | ดาวน์โหลด | `leads.live.ts:1565-1567` |
| GET | `/leads/options?sets=exportColumns` · `/leads?page=1&perPage=1&…` (นับ) | หน้าต่าง Export | `web/src/app/shared/ui/file-export/file-export.live.ts:1-35,145-158` |
| POST | `/lead-exports` `{scope FILTER\|SELECTED, filter\|ids, columnSet BASIC\|ALL_READABLE\|CUSTOM, columns?, format XLSX\|CSV}` | ไฟล์ export | `file-export.live.ts:20-24,161-174` |
| GET | `/lead-imports/template` | ดาวน์โหลด template | `web/src/app/shared/ui/file-import/file-import.template.ts:8-10` |
| POST | `/lead-imports` (multipart) → `/lead-imports/{importId}/confirm` `{rowNumbers, leadSourceId}` | Import 2 ขั้น | `web/src/app/shared/ui/file-import/file-import.live.ts:1-29` |

**การคำนวณ / ตรวจค่าฝั่ง client**
- ตัวเลขชิป: live = `meta.summary` ของหน้า 1 (`include=SUMMARY`) — FAST-DEBT (`leads.live.ts:218-237`) · ไม่ได้ = นับจากแถวที่โหลด (`leads.ts:524-534`) · "Lead (n)" = `meta.total` (`leads.ts:536-538`).
- ตัวกรองจังหวัด/อำเภอ **ทำฝั่ง client** (API ไม่มี parameter) (`leads.ts:539-551`) — กรองเฉพาะแถวที่โหลดแล้ว.
- sort: createdDesc=`-createdAt`, createdAsc=`createdAt`, status=`status`; ค่าเริ่ม: ชิป NEW → `-createdAt` อื่น → `-updatedAt` (`leads.live.ts:183-195`). ค้นหา ≤100 ตัว (`:180`).
- ตาราง transition สถานะ: NEW→CONTACTING/INACTIVE/DISQUALIFIED/DUPLICATE · CONTACTING→INACTIVE/DISQUALIFIED/DUPLICATE · INACTIVE→CONTACTING/DISQUALIFIED/DUPLICATE · DISQUALIFIED/DUPLICATE→CONTACTING · CONVERTED→ไม่มี (`web/src/app/features/leads/leads.logic.ts:166-181`). DUPLICATE ต้องเลือก Lead ต้นฉบับ (ค้นด้วย `GET /leads?q=`) (`leads.ts:2071`).
- ปิด Lead (DISQUALIFIED/DUPLICATE) ต้องมี role `Pipeline_Lead_Close` เพิ่ม (`leads.ts:221-224,718-733`) · เมนูสถานะแต่ละค่าใช้ปุ่ม DT-08..12, DUPLICATE ใช้ DT-07 (FAST-DEBT PERM) (`leads.buttons.ts:46-51` · `leads.ts:735-742`).
- Lead สถานะ DISQUALIFIED/DUPLICATE/CONVERTED บันทึกการติดต่อไม่ได้ (`leads.ts:280-284`) · ไม่มีปุ่ม convert ถ้าปิดแล้ว (`leads.ts:712-715`).
- ฟอร์ม Lead (`web/src/app/features/leads/form/lead-form.logic.ts`):
  - บุคคล: ชื่อบังคับ · ชื่อ+สกุลรวม ≤ 50 (`:94,116-124`) · นิติบุคคล: ชื่อบริษัทบังคับ ≤ 250 · ชื่อที่แสดง = 50 ตัวแรก (`:95,110-118`).
  - อีเมลตาม regex `^[^\s@]+@[^\s@]+\.[^\s@]+$` (`:91,132`) · รหัสไปรษณีย์ 5 หลัก (`:92,133-134`).
  - **เบอร์โทรไม่บังคับ** (LD-003) · รูปเบอร์แค่เตือนใต้ช่อง ไม่บล็อก (`:126-129` · `web/src/app/features/leads/form/lead-form.ts:231-238`) · ประเทศของเบอร์ = ประเทศของที่อยู่ (`lead-form.ts:223-230`).
  - **เลขบัตร/เลขภาษีไม่ตรวจรูป** แค่ยาว ≤ 250 (BR-LD-10) (`lead-form.logic.ts:96-97`) · ค่าศูนย์ล้วน = placeholder แสดงเป็นว่าง (`:296-299`).
  - maxlength: email 120, ผู้ติดต่อ/ตำแหน่ง 250, ที่อยู่ 300 (`lead-form.ts:68-71,147-154`).
  - ต้องเลือกผู้รับผิดชอบ/คิว เมื่อไม่มี role `Pipeline_Lead_Responsible_Person` (BR-LD-23) (`leads.ts:608-611` · `lead-form.ts:427-431`).
  - เปลี่ยนประเภท → ล้างช่องของอีกประเภทเมื่อส่ง (`leads.live.ts:887-896` · `lead-form.logic.ts:139-155`).
- ไฟล์แนบ ≤ 10 MB · `.pdf,.png,.jpg,.jpeg,.docx,.xlsx` (`leads.live.ts:1492,1494`).
- Import ≤ 1 MB · `.xlsx/.csv` (`file-import.live.ts:32-33`) · Export ≤ 5,000 แถว (422) / ≤ 500 ids (`file-export.live.ts:38-39`).
- ลบการติดต่อ: ปุ่มถังขยะแสดงเมื่อ ≤ 15 นาทีและไม่ใช่ system entry (คำใบ้เท่านั้น service ตัดสิน) (`leads.logic.ts:148-156`).
- เวลา: `dateTimeInputValue` คิดตาม Asia/Bangkok (`leads.logic.ts:128-141`).
- ก่อนเขียนทุกครั้ง ถ้าแถวไม่มี version → อ่าน `GET /leads/{id}` ก่อน (`leads.ts:701-710`).

**mock vs live**: mock ใช้ `seedLeads()` / `seedLeadDetail` และเก็บการเพิ่มในหน้าเท่านั้น (`leads.ts:414,810-831`) · Import ใน mock = "ยังไม่พร้อม" (`leads.ts:1051`) · live = REST ทั้งหมด.

**หน้า JSF เดิม**: ไม่มี (registry legacy none, หน้า mockup) (`page-registry.json:298-315`).

**ข้อสังเกต / ยังไม่ยืนยัน**
- registry note `page-registry.json:314` ว่า mock data — **ล้าสมัย** หน้า live แล้ว.
- Lead assign มี 2 path: หน้า Leads ใช้ `POST /leads/{id}/assignments` (`leads.live.ts:1323-1339`) แต่หน้า Waitlist ใช้ `POST /leads/{id}/assign` (`web/src/app/features/waitlist/waitlist.api.ts:192-200`) — ต้องเช็ก API ว่ามีทั้งคู่ (ยังไม่ยืนยัน).
- body ของ confirm import Lead (`rowNumbers + leadSourceId`) ยังไม่เคยยิงจริง (FAST-DEBT `file-import.live.ts:12`).

---

##### Waitlist / คิวงาน (features/waitlist)

- **Route / ไฟล์หลัก**: `crm/waitlist` (`web/src/app/app.routes.ts:47` · `page-registry.json:317-334`) · `?tab=lead|prospect|opportunity|workflowStep` เปิดแท็บตรง (`web/src/app/features/waitlist/waitlist.ts:376-380` · `waitlist.logic.ts:62-64`).
  ไฟล์: `waitlist.ts` · `waitlist.api.ts` (ไฟล์เดียวที่เรียก service) · `waitlist.wire.ts` · `waitlist.logic.ts` · `assign/waitlist-assign.ts` · `filter/waitlist-filter.ts` · `waitlist.filter-state.ts`.
- **สิทธิ์ที่ต้องมี**: route requires `Pipeline_Wait_list_Access` · หน้า = `PL-WL-MN-01` (`waitlist.ts:143`). mapping `access-buttons.ts:1623-1700` (Wait_list_Access → MN-01,03..13, FL-01..04 · Lead_View → MN-03 · Prospect_View → MN-04 · Opportunity_View → MN-05 · Lead_Assign → MN-17 · Prospect_Assign → MN-18 · Opportunity_Assign / Change_Assign → MN-19 · Opportunity_Create → AS-04).

**หน้าจอ / ส่วนประกอบ**

| ส่วน | ปุ่ม/สิทธิ์ | อ้างอิง |
|---|---|---|
| แท็บ Lead / ลูกค้าเป้าหมาย / โอกาสขาย / Workflow Step — แสดงเฉพาะแท็บที่มีคิวที่ user เห็น | — | `waitlist.ts:140` · `waitlist.logic.ts:51-54` |
| dropdown สายงานขาย (แท็บ opportunity, workflowStep) · กลุ่มขั้นตอน (workflowStep) · คิว ("ทั้งหมด" = ทุกคิว) | — | `waitlist.ts:104-105,251,281-311` |
| เรียง (รอนานสุด / เข้าคิวล่าสุด) · ค้นหา (≤ 50 ตัว) · หน้า (20/หน้า) | — | `waitlist.ts:96-99` |
| popup ตัวกรอง: ช่วงวันที่เข้าคิว + ชิปที่มา (ค้นได้) | FL-01..04 | `waitlist.ts:186-189` · `filter/waitlist-filter.ts:24-60` |
| ปุ่ม "มอบหมาย" ต่อแถว | lead MN-17 · prospect MN-18 · opportunity/workflowStep MN-19 | `waitlist.ts:62-68,148` |
| modal มอบหมาย (ค้นคน, "(คุณ)", สวิตช์ "สร้างโอกาสขายด้วย" สำหรับ prospect) | สวิตช์ = AS-04 + prospect ไม่ใช่ DRAFT | `waitlist.ts:150-159` · `assign/waitlist-assign.ts:38-100` |

**ผู้ใช้ทำอะไรได้**: ดูคิว, สลับแท็บ/คิว/สายงาน/กลุ่มขั้นตอน, ค้น/กรอง/เรียง/แบ่งหน้า, มอบหมายรายการให้คน (รวมตัวเอง), มอบหมาย prospect พร้อมเปิดโอกาสขายในคำขอเดียว.

**API ที่เรียก** (ทุก call = svc triplesales-api ผ่าน HttpClient; ไม่มี page URL เก่า)

| Method | Path จริง | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|
| GET | `/waitlists` (WL-1) · `?kind=OPPORTUNITY\|WORKFLOW_STEP&opportunityConfigId=&activityGroupId=` | คิว + ตัวเลขแท็บ / คิวของสายงาน | `waitlist.api.ts:57-58,87-97` |
| GET | `/waitlists/{waitlistId}/{leads\|prospects\|opportunities\|workflow-steps}` หรือ `/waitlists/{...}` (ทุกคิว) `?page&perPage&q&opportunityConfigId&activityGroupId&fromDate&toDate&sources&sort` | รายการในคิว | `waitlist.api.ts:36-42,59-63,99-122` |
| GET | `/opportunities/filter-options?sets=pipelines` (OP07) | สายงานขายของแท็บ opportunity/workflowStep | `waitlist.api.ts:64,124-135` |
| GET | `/prospects/options?sets=salesLines` · `?sets=marketingChannels` · `?sets=salePersons&salesLineId=` | สายงานใน modal · ที่มา (ตัวกรอง) · พนักงานขายของสาย | `waitlist.api.ts:147-182` |
| GET | `/waitlists/{waitlistId}/assignee-options[?salesLineId=]` | รายชื่อคนที่รับงานได้ (ทุกครั้งที่เปิด modal) | `waitlist.api.ts:65-66,184-190` |
| POST | `/leads/{leadId}/assign` `{responsibleEmployeeId}` + Idempotency-Key (WL-3) | มอบหมาย Lead | `waitlist.api.ts:68,192-200` |
| POST | `/prospects/{prospectId}/assign` `{responsibleEmployeeId, opportunity?{salesLineId, salePersonId, waitlistId:null}}` + Idempotency-Key (NC-2) | มอบหมาย prospect (+เปิดโอกาสขายพร้อมกัน) | `waitlist.api.ts:72,202-218` · `waitlist.ts:71-74` |
| POST | `/opportunities/{id}/waitlist-assignment` `{responsibleEmployeeId, reason:'แจกงานจากคิว'}` + Idempotency-Key | มอบหมายโอกาสขาย | `waitlist.api.ts:51,69,237-251` |
| POST | `/workflow-steps/{workflowStepId}/waitlist-assignment` `{responsibleEmployeeId, reason}` + Idempotency-Key (N4) | มอบหมาย workflow step | `waitlist.api.ts:67,220-235` |
| GET | `avatarUrl` (path API) → blob | รูปในแถว | `waitlist.api.ts:272-282` |

- `WaitlistApi.createOpportunity` (`POST /prospects/{id}/opportunities`) มีในไฟล์ (`waitlist.api.ts:253-265`) แต่หน้า**ไม่เรียก** (หน้าใช้ NC-2 พร้อม opportunity แทน) (`waitlist.ts:742-743`).

**การคำนวณ / ตรวจค่าฝั่ง client**
- เวลารอ = (ตอนนี้ − เวลาเข้าคิว) เป็นนาที → วัน + ชั่วโมง, ไม่ติดลบ, คิดที่ +07:00 (`web/src/app/features/waitlist/waitlist.logic.ts:14-23`) · แสดงวัน dd/MM/yyyy + HH:mm จากข้อความ (`:26-32`).
- sort: newestQueued=`-waitedSince` (ค่าเริ่ม) · longestWaiting=`waitedSince` (`web/src/app/features/waitlist/waitlist.types.ts:51-56` · `waitlist.filter-state.ts:26-27`).
- ตัวกรอง: ถ้า toDate < fromDate = เตือน (API ตอบ INVALID) (`filter/waitlist-filter.ts:19-22`) · ที่มาเลือกได้ ≤ 50 (`waitlist.types.ts:60`).
- modal มอบหมาย: ปุ่มกดได้เมื่อเลือกคนแล้ว และถ้าเปิดสวิตช์ต้องเลือกสายงาน + พนักงานขาย (`assign/waitlist-assign.ts:96-100`) · เปิดสวิตช์+เลือกสาย = แสดงเฉพาะคนของสายนั้น (`waitlist.logic.ts:38-44`) · คนที่เลือกหลุดรายการ = ล้าง (`:47-49`).
- 409/404 หลังมอบหมาย = โหลดคิวใหม่ (`waitlist.ts:750-751`) · สำเร็จพร้อมโอกาสขาย = จำสายงานให้หน้า Opportunities (`waitlist.ts:772-779`).
- จำแท็บ/คิว/sort/ค้นหา/หน้า ต่อ session+username (`waitlist.ts:132-137`).

**mock vs live**: **ไม่มี mock** ใช้ API จริงทุกโหมด (`waitlist.ts:107-110`). `core/mock/waitlist.ts` เป็นของ mock การสร้างโอกาสขาย (`web/src/app/core/mock/opportunity-create.ts:8`) ไม่ใช่ของหน้านี้.

**หน้า JSF เดิม**: ไม่มี (เขียนใหม่ด้วยมือ) (`waitlist.ts:107-108`).

**ข้อสังเกต / ยังไม่ยืนยัน**
- รูปคำตอบ `assignee-options` ยังไม่เคยเห็น (FAST-DEBT `waitlist.api.ts:185`) · body ของ N4 สันนิษฐานจาก OP13 (FAST-DEBT `:225`).
- registry note `page-registry.json:333` ("ปุ่มมอบหมายยังไม่ทำงาน") น่าจะล้าสมัย — โค้ดมี assign ครบ 4 ชนิด.

---

##### Prospects — รายการลูกค้าเป้าหมาย (features/prospects, `crm/prospects`)

- **Route / ไฟล์หลัก**: `crm/prospects` (`web/src/app/app.routes.ts:48` · `page-registry.json:336-359`).
  ไฟล์: `prospects.ts` (host) · `prospects-view.ts` (เลือก backend, modal import/export/waitlist) · `prospects.html` (markup JSF เดิม) · `prospects.engine.ts` (JS port จาก contracts.xhtml, generated) · `prospects.live.ts` · `prospects.mock.ts` · `prospects.waitlist.ts`.
- **สิทธิ์ที่ต้องมี**: route requires `Pipeline_Prospect_View` · หน้า = `PL-PR-LS-01` (ไม่มี = ไม่โหลดรายการ) (`web/src/app/features/prospects/prospects.ts:19,40`). mapping `access-buttons.ts:1125-1361`.

**หน้าจอ / ส่วนประกอบ**

| ส่วน | ปุ่ม/สิทธิ์ | อ้างอิง |
|---|---|---|
| ปุ่ม Export / Import CSV / เพิ่มลูกค้า | LS-02 (role `Pipeline_Prospect_Export`) / LS-04 (+IM-01) / LS-06 | `prospects.html:15` · `prospects-view.ts:307-350` |
| ชิปสถานะ: ทั้งหมด / เปิดใช้งาน / ร่าง / ระงับ / ลบแล้ว (ถังขยะ) | ชิปถังขยะ LS-11 (`Pipeline_Prospect_Trash`) | `access-buttons.ts:1198-1216` |
| เรียง (วันที่ใหม่/เก่า, ชื่อ ก-ฮ/ฮ-ก) | LS-12..16 | `prospects.html:25-33` |
| ค้นหา + เลือกช่อง (ชื่อ / เบอร์ / อีเมล / เลขบัตร) | LS-17, LS-18 | `prospects.html:37-40` · `prospects.engine.ts:707,733-737` |
| popup ตัวกรอง (ที่มา, ประเทศ, จังหวัด, อำเภอ, ผู้รับผิดชอบ, วันที่) | LS-20, FL-03/04 | `prospects.html:43,288-289` · `prospects.engine.ts:710` |
| ตาราง 9 คอลัมน์ + infinite scroll (ใกล้ท้าย 300px) | — | `prospects.engine.ts:701-703` |
| เมนู 3 จุดต่อแถว: แก้ไข KB-02 · ดู KB-03 · ส่งเข้า Waitlist KB-04 · เปลี่ยนสถานะ KB-05..09 · ลบ KB-10 · กู้คืน KB-11 | LS-23 (ถังขยะ: KB-03/KB-11) | `prospects.engine.ts:854-861,410-417` |
| แผงขวา: รายละเอียด (รูป, ชื่อ, รหัส, สถานะ, เบอร์, เพศ, เวลาสะดวก, ช่องทาง, ที่อยู่, อีเมล, ประเภท, โซเชียล, ที่มา, ผู้บันทึก, ผู้รับผิดชอบ, จำนวนโอกาสขายเปิด) | — | `prospects.engine.ts:520-635` |
| แผงขวา: เปลี่ยนผู้รับผิดชอบ (+เหตุผล ≤250) | ตาม role Change_Assign (ยังไม่ยืนยันรหัสปุ่ม) | `prospects.engine.ts:594-622` |
| แผงขวา แท็บเอกสาร: ดู SP-04 · เลือกแถว SP-13 · ดาวน์โหลด SP-14 · ลบ SP-15 · อัปโหลด SP-10 · ลากวาง SP-11 | | `prospects.engine.ts:121-123,285,311` · `prospects.html:131` · `:1906-1922` |
| ปุ่ม "สร้างโอกาสขาย" (แสดงเฉพาะสถานะเปิดใช้งาน) + modal (สายงาน, กลุ่มขั้นตอน, พนักงานขาย/คิว) | SP-05 · ส่ง NW-05 · ไปหน้าโอกาสขาย NW-09 | `prospects.html:91,199,237` · `prospects.engine.ts:552` |

**ผู้ใช้ทำอะไรได้**: ค้น/กรอง/เรียง/เลื่อน, ดูแผงรายละเอียด, เปลี่ยนสถานะ (Release/Block/Draft/Unblock), ส่งเข้า Waitlist, เปลี่ยนผู้รับผิดชอบ, ลบเข้าถังขยะ / กู้คืน, อัปโหลด/ดาวน์โหลด/ลบเอกสาร, สร้างโอกาสขาย, Import / Export, ไปหน้าแก้ไข/ดู.

**API ที่เรียก (live)** — page URL ทั้งหมดถูกตอบโดย `createLiveProspects` (`prospects.live.ts:31-37`)

| Method | Path จริง | ใช้ทำอะไร | อ้างอิง + page URL |
|---|---|---|---|
| GET | `/prospects?page&perPage(≤100)&q(≤50)&sort&marketingChannelId=<id,id>&currentProvinceId&currentDistrictId&responsibleEmployeeId&usageStatus&fromDate&toDate&countryId` (+`include=SUMMARY` หน้า 1) | รายการ + ตัวเลขชิป | `web/src/app/core/live/prospect-list.live.ts:526-552,701-749` (page `/board/prospect-list?page&perPage&sortBy&searchText&status&marketingChannelIds&currentCountryId&currentCityId&currentDistrictId&salePersonId&fromDate&toDate` `prospects.engine.ts:733-747`) |
| GET | `/prospects/trash?page=1&perPage=1` (พร้อมหน้า 1) / `/prospects/trash?...` (ชิปลบแล้ว, ไม่ส่ง sort ค่าเริ่ม) | ตัวเลข/รายการถังขยะ | `prospect-list.live.ts:487-505,543` |
| POST | `/prospects/search` body `{phone\|email\|idCard, ...ตัวกรอง}` | ค้นด้วยเบอร์/อีเมล/เลขบัตร (ไม่ใส่ PII ใน URL) | `prospect-list.live.ts:554-583,714-716` |
| GET | `/prospects/{id}?sections=BASE,MAIN,SOCIAL[,ATTACHMENTS][,OPPORTUNITIES]` ทีละแถว (ไม่ขนาน) | เติมข้อมูลแผงขวา | `prospect-list.live.ts:850-867` (page `/board/prospect-enrich?ids=` ≤200 ids `prospect.live.ts:808-824`) |
| GET | `/prospects/{id}/quick-view` | เติมแถวของ service เก่า (id ตัวเลข) เท่านั้น | `prospect-list.live.ts:586-587,640-658` |
| GET | `/prospects/options?sets=countries` | หา code/รหัสโทรของประเทศแต่ละแถว | `prospect-list.live.ts:676-699` |
| GET | `/prospects/options?sets=provinces\|districts&provinceId=\|countries\|responsibleFilter\|marketingChannels\|responsibles,waitlists\|salePersons\|salesLines\|opportunityWaitlists&salesLineId=` | ตัวเลือก popup / modal | `web/src/app/core/live/prospect-options.live.ts:1-18,33-45,366-449` (page `/board/prospect-options?set=…`, `/board/chat-master-data?type=marketing-channels`, `/board/employees`, `/board/sale-persons`, `/board/provinces`, `/board/districts` `prospects.engine.ts:670-683`) |
| POST | `/prospects/{id}/status-changes` `{targetStatus RELEASE\|BLOCK\|DRAFT\|UNBLOCK, unblockTo?, assignment?, version, reason?}` + Idempotency-Key | เปลี่ยนสถานะ | `web/src/app/core/live/prospect-status-change.live.ts:1-30` (page POST `/board/prospect-status-change` `prospects.engine.ts:434-454`) |
| POST | `/prospects/{id}/trash-actions` `{targetStatus TRASH\|RESTORE, version}` | ลบ / กู้คืน | `web/src/app/core/live/prospect-trash-action.live.ts:1-24` (page POST `/board/prospect-trash-action` `prospects.engine.ts:344-405`) |
| GET | `/prospects/{id}` หรือ `/prospects/trash/{id}` | อ่าน version ก่อนเขียน ถ้าหน้าไม่มี | `web/src/app/core/live/prospect-version.live.ts:36` |
| POST | `/prospects/{id}/assignments` `{destination EMPLOYEE\|WAITLIST, responsibleEmployeeId\|waitlistId, expectedResponsibleId, reason}` | เปลี่ยนผู้รับผิดชอบ / ส่งเข้า Waitlist | `web/src/app/core/live/prospect-assign.live.ts:1-26` (page POST `/board/prospect-assign` `prospects.engine.ts:1303-1310` · `prospects.waitlist.ts:85-103`) |
| GET | `/prospects/{id}?sections=ATTACHMENTS` (หรือใช้ชุดที่มากับ record) | รายการเอกสาร | `prospect.live.ts:447-459` (page GET `/board/prospect/attachments?prospectId=`) |
| POST | `/prospects/{id}/attachments` multipart (ไฟล์ + attachFileTypeId) | อัปโหลดเอกสาร | `prospect.live.ts:461-544` (page POST `/board/prospect/attachments`) |
| DELETE | `/prospects/{id}/attachments/{attachmentId}` | ลบเอกสาร | `prospect.live.ts:552-567` (page DELETE `/board/prospect/attachments?prospectId&docNo`) |
| GET | `/prospects/{id}?sections=OPPORTUNITIES` | หาสายงานเริ่มต้นของ modal สร้างโอกาสขาย | `web/src/app/core/live/prospect-default-line.ts:32` |
| POST | `/prospects/{id}/opportunities` `{salesLineId, waitlistId\|null, salePersonId\|null}` + Idempotency-Key (PR-5) | สร้างโอกาสขาย | `prospect.live.ts:711-751` (page POST `/board/lead-create {prospectId, movementTypeId, procedureGroupId, assignToId, employeeId}` `prospects.engine.ts:1701-1713`) |
| GET/POST | `/prospects/options?sets=exportColumns` · `/prospects?perPage=1&usageStatus=RELEASE` · POST `/prospect-exports` | Export (เฉพาะ RELEASE) | `web/src/app/shared/ui/file-export/file-export.live.ts:102-113` · `prospects-view.ts:332-350` |
| GET/POST | `/prospect-imports/template` · POST `/prospect-imports` · `/prospect-imports/{importId}/confirm {rowNumbers, marketingChannelId}` | Import (ผิด 1 แถว = ปฏิเสธทั้งไฟล์) | `file-import.live.ts:1-29` · `file-import.template.ts:8-10` |

**การคำนวณ / ตรวจค่าฝั่ง client**
- sort map: date_desc=`-createdAt` (ค่าเริ่ม) · date_asc=`createdAt` · name_asc=`name` · name_desc=`-name` (`prospect-list.live.ts:37-44`).
- ชิป → usageStatus: active=RELEASE · draft=DRAFT · suspended=BLOCK · deleted = `/prospects/trash` (`prospect-list.live.ts:464-465,505`) · ตัวเลขชิป = `meta.summary` (all/RELEASE/DRAFT/BLOCK) + ถังขยะ = `meta.total` ของ trash (`:475-485,731-735`).
- ส่ง id ตัวกรองเฉพาะที่เป็น uuid · วันที่ต้อง yyyy-MM-dd · q ตัดที่ 50 (`prospect-list.live.ts:507-552`).
- ค้นด้วยเบอร์/เลขบัตร: ตัดช่องว่างและ `-` · ต้องพิมพ์เบอร์เต็ม (QA PR-037) (`prospect-list.live.ts:559-571`).
- คอลัมน์ชื่อ: มี role `Pipeline_Prospect_Customer_PDPA_Data` = `fullName` ไม่งั้น `name` (`prospect-list.live.ts:261-269,744`) · เบอร์ที่ถูกปิด `****` แสดง `****` (`prospects.engine.ts:813-817`).
- ที่อยู่ในตาราง: ต่างประเทศ = ชื่อประเทศ · ไทย = อำเภอ-จังหวัด (`prospects.engine.ts:786-806`).
- สีป้าย "ที่มา": FNV-1a hash ของข้อความ → palette 20 สี, พื้น opacity 20% (`prospects.engine.ts:173-237`).
- ปุ่มเปลี่ยนสถานะตามสถานะปัจจุบัน: draft→Release/Block · active→Block/Draft · suspended→Unblock-to-Release/Unblock-to-Draft (`prospects.engine.ts:410-428`) · Release/Unblock ของรายการที่ไม่มีเจ้าของ ต้องเลือกผู้รับผิดชอบ/คิว (`:487-501`) · **Block ต้องใส่เหตุผล (≤ 250, ห้ามว่าง)** (`:469-480`).
- ส่งเข้า Waitlist ไม่แสดงสำหรับ draft ที่ไม่มีเจ้าของ (`prospects.engine.ts:858`).
- modal สร้างโอกาสขาย: ปุ่มกดได้เมื่อเลือกสายงาน + พนักงานขาย (`prospects.engine.ts:1579-1583`) · กลุ่มขั้นตอนบังคับเฉพาะสายที่มี (`:1684-1687`) · กันสร้างซ้ำ prospect+สายงาน ใน 15 นาที (sessionStorage) (`:1641-1662,1688-1693`) · มีโอกาสขายเปิดอยู่แล้ว = ถามยืนยันก่อน (`:1694-1700`) · ปุ่มแสดงเฉพาะลูกค้าสถานะเปิดใช้งาน (QA PR-023) (`:552`).
- อัปโหลดเอกสาร (หน้ารายการ): ≤ 15,000,000 bytes (≈14.3 MB) คิดจากเพดาน base64 20,000,000 ตัว (`prospects.engine.ts:1756-1766,1848`) · นามสกุลที่ prospect รับ `.pdf .png .jpg .jpeg .docx .xlsx` (`web/src/app/core/live/prospect-files.live.ts:34-39`) · ตรวจนามสกุลก่อนส่ง (`prospect.live.ts:474-479`).

**สิทธิ์/role ที่เช็กในหน้า**: `env.access(code)` = canUse · `env.can(role)` = has (`prospects.engine.ts:27-31` · `prospects-view.ts:198-199`) · popup Waitlist ต้อง `PL-PR-WL-01` (`prospects-view.ts:245-246`) · แผงขวาไม่ขอเอกสาร/โอกาสขายถ้าไม่มี SP-04/SP-05 (`prospects-view.ts:124-127`).

**mock vs live**: mock = `createMockProspects` (`prospects-view.ts:120-122` · `web/src/app/features/prospects/prospects.mock.ts:8,19`) · import/export ใน mock ไม่ยิงจริง (`prospects-view.ts:314,339`).

**หน้า JSF เดิม**: `pages/contracts.xhtml` (`prospects.engine.ts:4` · `page-registry.json:336-359`).

**ข้อสังเกต / ยังไม่ยืนยัน**
- route `/board/prospect-assign-from-queue` → `POST /prospects/{id}/assign` "พร้อมแต่ยังไม่ต่อสาย" (ไม่มีหน้าใช้) (`web/src/app/core/live/prospect-assign-queue.live.ts:1-4`).
- body WAITLIST ของ status-change เป็น "GUESS" (`prospects.engine.ts:498`).
- เพดานไฟล์หน้ารายการ (~14.3 MB) ≠ หน้าฟอร์ม (10 MB) ≠ CLAUDE.md API (10 MB) — ควรเทียบกับ API จริง (ยังไม่ยืนยัน).

---

##### Prospect form — เพิ่ม/แก้ลูกค้าเป้าหมาย (`crm/prospects/:id`)

- **Route / ไฟล์หลัก**: `crm/prospects/:id` · `:id='new'` = เพิ่ม · `?action_type=edit` = แก้ (ไม่มี = เปิดแก้) (`web/src/app/features/prospects/form/prospect-form.ts:7-15,28,37` · `app.routes.ts:50` · `page-registry.json:361-386`).
  ไฟล์: `prospect-form-view.ts` · `prospect-form.html` · `prospect-form.engine.ts` (JS ของ contracts_master_data.xhtml) · `prospect-form.bean.ts` (logic ของ ContractView) · `prospect-form.logic.ts` · `prospect-form.patch.ts` · `prospect-form.live.ts` · `prospect-form.mock.ts`.
- **สิทธิ์ที่ต้องมี**: route requires `Pipeline_Prospect_View` · ฟอร์มสร้างเมื่อ `PL-PR-CR-01` (เพิ่ม) / `PL-PR-ED-01` (แก้) (`web/src/app/features/prospects/form/prospect-form.html:8`).

**หน้าจอ / ส่วนประกอบ** (ปุ่มตามโหมด add/edit)

| ส่วน | ปุ่ม | อ้างอิง |
|---|---|---|
| รูปโปรไฟล์ | CR-06 / ED-06 | `prospect-form.html:90` |
| ฟิลด์ข้อมูลลูกค้า (บุคคล/นิติบุคคล, ที่อยู่ 3 ชุด, เบอร์มือถือ 3 + เบอร์บ้าน 3, โซเชียล, ที่ทำงาน, ผู้อ้างอิง) | — | `prospect-form.logic.ts:600-630,833-845` |
| ช่องผู้รับผิดชอบ (แก้) | CR-12 / ED-12 | `prospect-form.html:501` |
| เอกสาร: อัปโหลด CR-13/ED-13 · รายการ CR-03/ED-03 · ดาวน์โหลด CR-15/ED-16 · ลบ CR-16/ED-17 | | `prospect-form.html:1563-1576` |
| ปุ่มอัปเดต (โหมดแก้) | ED-18 | `prospect-form.html:1603` |
| ปุ่มสร้างโอกาสขาย (โหมด view) | DT-06 | `prospect-form.html:1601` |
| ปุ่ม "บันทึกต่อ" ในคำเตือนซ้ำ | DP-03 + CR-01/ED-01 | `prospect-form-view.ts:475-479` |
| ไปหน้าโอกาสขาย | NW-20 | `prospect-form.html:1754` |

**ผู้ใช้ทำอะไรได้**: บันทึกร่าง (DRAFT) · บันทึก (RELEASE + เลือกเจ้าของ/คิว) · บันทึกพร้อมสร้างโอกาสขาย · แก้ไข (PATCH เฉพาะช่องที่เปลี่ยน) · เปลี่ยนผู้รับผิดชอบพร้อมเหตุผล · อัปโหลดรูป/เอกสาร.

**API ที่เรียก (live)** — `createLiveProspectFormBackend` (`web/src/app/features/prospects/form/prospect-form.live.ts:178-203`)

| Method | Path จริง | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|
| GET | `/prospects/{id}?sections=BASE,MAIN,SOCIAL,ATTACHMENTS,OPPORTUNITIES` (ตัดส่วนที่ไม่มีสิทธิ์) · ถังขยะ `/prospects/trash/{id}` | โหลด record + version + allowedActions | `prospect-form.live.ts:48,61-65,84-104` |
| GET | `/prospects/options?sets=...` | dropdown ทั้งหมด (`/master-data` ใช้ไม่ได้แล้ว 404) | `prospect-form.live.ts:105-119` |
| GET | asset `assets/data/metro-geo.json` | แขวง/เขต กทม. | `prospect-form.live.ts:121` |
| POST | `/prospects/duplicate-checks` `{checkFor DRAFT\|RELEASE\|EDIT, excludeProspectId, phoneCountryId, mainPhone, idCard, taxId, passportNumber, mobilePhones[3], telephones[3], email, name, lastname, socialAccounts:[]}` | ตรวจซ้ำก่อนบันทึก | `prospect-form.live.ts:123` · `prospect-form.logic.ts:605-630` |
| POST | `/prospects` `{mode DRAFT\|RELEASE, customer, assignment?, opportunity?}` + Idempotency-Key (PR-2) | สร้างลูกค้า (+เปิดโอกาสขายในคำขอเดียว) | `prospect-form.live.ts:125` · `prospect-form.bean.ts:851-868` · `prospect-form.logic.ts:803-825` |
| POST | `/prospects/{id}/opportunities` + Idempotency-Key (PR-5) | สำรอง: service เก่าไม่เปิด opp ใน PR-2 | `prospect-form.live.ts:127` · `prospect-form.bean.ts:914-936` |
| PATCH | `/prospects/{id}` (เฉพาะช่องที่เปลี่ยน + version) (PR-3) | แก้ไข | `prospect-form.live.ts:131` · `prospect-form.bean.ts:1088-1117` |
| POST | `/prospects/{id}/assignments` `{destination, responsibleEmployeeId\|waitlistId, expectedResponsibleId, reason?}` | เปลี่ยนผู้รับผิดชอบหลัง PATCH | `prospect-form.live.ts:133` · `prospect-form.bean.ts:1042-1067` |
| POST | `/prospects/{id}/attachments` multipart (รูป kind=AVATAR / เอกสาร + attachFileTypeId) | รูป / เอกสาร (ส่งหลังได้ id) | `prospect-form.live.ts:149-152` |
| GET | `/prospects/options?sets=attachFileTypes` | ชนิดเอกสาร | `prospect-form.live.ts:151-153` |
| DELETE | `/prospects/{id}/attachments/{no}` | ลบเอกสาร | `prospect-form.live.ts:154-158` |
| PUT | `/prospects/{id}` | `updateProspect` (path เก่า ผ่าน `/board/prospect/save`) | `prospect-form.live.ts:135` · `prospect.live.ts:350-413` |
| POST | `/prospects` (รูปเก่า) | **ปิดอยู่** `CREATE_PROSPECT_OPEN=false` → ตอบ 503 แทน | `prospect-form.live.ts:42-49,129` |
| POST | `/leads` | `createLead` (path เก่า "L2") | `prospect-form.live.ts:159` · `prospect-form.bean.ts:1153-1164` |

**การคำนวณ / ตรวจค่าฝั่ง client**
- ชื่อลูกค้าบังคับ (ทุกโหมด) (`prospect-form.bean.ts:750-753,946-949,797-801`).
- ตรวจซ้ำ: ไม่มีคีย์ใดเลย = ไม่ยิง (`prospect-form.logic.ts:633-643`) · ผล: STRONG / HIDDEN / BLOCKED = หยุด · WEAK = เตือนแล้วให้ยืนยัน · DRAFT = เตือนอย่างเดียว · 403/422 = หยุด · 5xx/ไม่ตอบ = บันทึกต่อ (service ตรวจซ้ำอีกรอบ) (`prospect-form.bean.ts:974-997` · `prospect-form.logic.ts:645-776`) · ปุ่ม "เปิดรายการเดิม" ≤ 3 (`:746-761`).
- PATCH ส่งเฉพาะช่องที่ต่างจากตอนโหลด · ไม่มีอะไรเปลี่ยน = ไม่ยิง (`prospect-form.bean.ts:1101-1106`) · รายการอยู่ในคิว (WAIT/LOCK) = แก้ไม่ได้ (409 PROSPECT_IN_WAITLIST) (`:1089-1093`).
- opportunity ใน PR-2 ส่งเฉพาะ RELEASE (draft = 422) · คิว (`wl:<id>`) ส่งแยกจากพนักงานขาย (`prospect-form.logic.ts:810-825`).
- รูปโปรไฟล์: ≤ 2 MB · jpeg/png · ขั้นต่ำ 500×500 · ย่อเป็น .jpg ก่อนส่ง (`web/src/app/features/prospects/form/prospect-form.engine.ts:145-204`).
- เอกสารในฟอร์ม ≤ 10 MB (`prospect-form.engine.ts:591-593`).
- modal สร้างโอกาสขายในฟอร์ม: ไม่มีสายงาน = บังคับ clOwner · มีสาย = clSales + clOwner (+clStepGroup ถ้ามี) (`prospect-form.engine.ts:379-382`).
- อายุคำนวณจากวันเกิด (`prospect-form.logic.ts:1141-1180`) (รายละเอียดสูตรยังไม่ได้อ่าน (ยังไม่ยืนยัน)).
- เหตุผลเปลี่ยนเจ้าของ ≤ `OWNER_REASON_MAX` (250) (`prospect-form.bean.ts:1052` · `web/src/app/features/prospects/detail/prospect-owner-change.ts`).
- Idempotency-Key ผูกกับข้อมูล: ส่งข้อมูลเดิมซ้ำ = key เดิม (`prospect-form.bean.ts:838-844`).

**mock vs live**: `prospect-form-view.ts:148-153` (mock = `createMockProspectForm`).

**หน้า JSF เดิม**: `pages/contracts_master_data.xhtml` (`page-registry.json:361-386`).

**ข้อสังเกต / ยังไม่ยืนยัน**
- ข้อมูลเพิ่มเติม (sunProspectInfo/satisfaction) **ไม่ถูกบันทึกที่ใด** — ไม่มี endpoint (FAST-DEBT `prospect.live.ts:395-401` · `web/src/app/core/live/extra-info.live.ts:16-27`).
- `/board/prospect/update` ตอบ 501 (เคยเขียน DB ตรง) (`prospect.live.ts:417-429`).
- ใช้ทั้ง `PUT /prospects/{id}` (path เก่า save/avatar) และ `PATCH` (path ใหม่) — มาตรฐาน API ห้าม PUT; ต้องเช็กว่า API ยังมี PUT ไหม (ยังไม่ยืนยัน).

---

##### Prospect detail — หน้ารายละเอียด (`crm/prospects/:id/detail`)

- **Route / ไฟล์หลัก**: `crm/prospects/:id/detail` (+`?trash=1`) (`app.routes.ts:49` · `page-registry.json:388-411`) · `web/src/app/features/prospects/detail/prospect-detail.ts` + แท็บ docs / history / opportunities / extra (ซ่อน `SHOW_EXTRA_TAB=false` `:57-58`).
- **สิทธิ์ที่ต้องมี**: route `Pipeline_Prospect_View` · หน้า `PL-PR-DT-01` (`prospect-detail.ts:321-322`).

**หน้าจอ / ปุ่ม**

| ส่วน | เงื่อนไข | อ้างอิง |
|---|---|---|
| ปุ่มแก้ไข | DT-04 + allowedActions มี `PROSPECT_EDIT` · ปิดเมื่ออยู่ในคิว | `prospect-detail.ts:337,345` |
| เมนู ⋮ | DT-03 + ไม่ใช่ถังขยะ + มีรายการอย่างน้อย 1 | `prospect-detail.ts:341-343` |
| ส่งเข้า Waitlist | KB-04 + ไม่ใช่ draft ไร้เจ้าของ | `prospect-detail.ts:327-328` |
| เปลี่ยนผู้รับผิดชอบ | SP-07 + `PROSPECT_CHANGE_ASSIGN` | `prospect-detail.ts:335` |
| ลบ | KB-10 + `PROSPECT_TRASH` | `prospect-detail.ts:329` |
| เปลี่ยนสถานะ | DK-03..07 · Block ต้อง `PROSPECT_BLOCK` | `prospect-detail.ts:349-354` · `prospect-status-actions.ts:23-27` |
| กู้คืน (ถังขยะ) | DT-05 | `prospect-detail.ts:339` |
| สร้างโอกาสขาย | DT-06 + สถานะ release + ไม่ใช่ถังขยะ + `OPPORTUNITY_CREATE` | `prospect-detail.html:68` · `prospect-detail.ts:347` |
| แท็บโอกาสขาย / เอกสาร / ประวัติ | DT-10 / DT-09 / DT-11 (แท็บแสดงเสมอ เนื้อหาตามสิทธิ์) | `prospect-detail.ts:363-367` |

**API ที่เรียก**: ใช้ backend เดียวกับฟอร์ม (`prospect-detail.ts:168-176`) +
- GET `/prospects/{id}?sections=...` (มี `opportunities`, `allowedActions`) (`prospect-form.live.ts:84-104`).
- GET `/prospects[/trash]/{id}/change-histories?page&perPage=20` (ประวัติ, เลื่อนโหลดต่อ) (`prospect-form.live.ts:164-175` · `prospect-detail.ts:236-269`).
- POST `/prospects/{id}/status-changes` — Release เปิด "release window" เลือกผู้รับผิดชอบ + โอกาสขายแรก (optional) ส่ง `opportunity` ไปด้วย (PR-001) (`prospect-detail.ts:478-530` · `prospect-status-actions.ts:71-101`) · Block ต้องใส่เหตุผล ≤250 (`prospect-detail.ts:533-545`).
- POST `/prospects/{id}/trash-actions` TRASH / RESTORE (`prospect-detail.ts:410-461`).
- POST `/prospects/{id}/assignments` (เปลี่ยนเจ้าของ / ส่งคิว) (`prospect-detail.ts:577-579` · `prospects.waitlist.ts:85-103`).
- GET `/prospects/options?sets=responsibles,waitlists` (`prospect-detail.ts:548-552`) · `sets=salesLines` และ `salePersons,opportunityWaitlists&salesLineId=` (`web/src/app/features/prospects/detail/prospect-release-window.ts:83,100`).
- POST `/prospects/{id}/opportunities` ผ่าน `/board/lead-create` (`web/src/app/features/prospects/detail/create-opportunity/prospect-create-opportunity.ts:141`).

**การคำนวณ**: allowedActions = รายการที่ service อนุญาต; ไม่ส่งมา = ตามสิทธิ์ user อย่างเดียว (`web/src/app/features/prospects/detail/prospect-allowed-actions.ts:1-27`) · อายุจากวันเกิด / เบอร์ตาม mask ประเทศ (`prospect-detail.ts:304-309,388-391`).

**mock vs live**: mock = ข้อมูล/ประวัติ/โอกาสขายตัวอย่าง (`prospect-detail.ts:169,221-223,242-244`).

**หน้า JSF เดิม**: โหมด view ของ `pages/contracts_master_data.xhtml` (`page-registry.json:398-400`).

**ข้อสังเกต**: registry note `page-registry.json:410` ("ยังไม่มี API OPP / ประวัติ / Waitlist / modal") — **ล้าสมัย** โค้ดมีครบแล้ว.

---

### 2.3 CRM ส่วน B — โอกาสขาย · รายละเอียดโอกาสขาย · การติดต่อ · ปฏิทินงาน

> ขอบเขต: Angular web `web/` = `C:\git\triple_sales_web` · โฟลเดอร์ `src/app/features/{opportunities, opportunity-detail, activities, schedule}` + `src/app/core/live/*` ที่หน้าเหล่านี้ใช้ + `src/app/core/mock/*` ที่เกี่ยว
> อ่านอย่างเดียว ไม่ได้รัน build / ไม่ได้ยิง API จริง ทุกข้อเป็น "สิ่งที่โค้ดเขียนไว้" ไม่ใช่ "พฤติกรรมที่เห็นบน DEV"
> โค้ดมีคอมเมนต์ `FAST-DEBT(API)` / "★ A GUESS" หลายจุด = รูป response ยังเดาเอง ยังไม่เทียบกับคำตอบจริง (ระบุไว้ในแต่ละข้อ)

---

#### 2.3.0 กลไกที่ทั้ง 4 หน้าใช้ร่วมกัน

##### 2.3.0.1 หน้าเป็น "JSF port" + live backend ในเบราว์เซอร์

| เรื่อง | ทำงานอย่างไร | อ้างอิง |
|---|---|---|
| หน้าจอ | html/scss = markup ของหน้า JSF เดิมแบบคำต่อคำ · พฤติกรรม = `*.engine.ts` (port สคริปต์ของหน้า JSF 1:1) · component แค่ host | `web/src/app/features/activities/activities-view.ts:38-52` · `web/src/app/features/schedule/schedule-view.ts:17-31` |
| เรียกข้อมูล | engine เรียก `env.fetch('../board/xxx')` (URL ของ servlet เดิม) → backend (mock หรือ live) ตอบเป็น `Response` | `web/src/app/features/activities/activities-backend.ts:1-34` · `web/src/app/features/schedule/schedule-backend.ts:1-51` |
| เลือก mock/live | `ConfigService.value.mock` = true → `*.mock.ts` · false → `*.live.ts` (lazy import) | `web/src/app/features/activities/activities-view.ts:134-141` · `web/src/app/features/schedule/schedule-view.ts:127-137` |
| ต่อ route | `composeRoutes(a, b, …)` = handler ตัวแรกที่ไม่คืน null ชนะ → ลำดับสำคัญ | `web/src/app/features/opportunities/opportunities.live.ts:56` · `web/src/app/features/activities/activities.live.ts:71` · `web/src/app/features/schedule/schedule.live.ts:33-42` |
| REST จริง | `service(deps, METHOD, '/path')` / `get(deps, '/path', query)` → `${serviceApi}/path` (= triplesales-api `/api/v1` บน dev-tps) | brief: `web/src/app/core/live/rest.ts:97-114` |
| รูป avatar | path ของ API ต้องใช้ token → แปลงเป็น blob (`withAvatarBlobs`) สำหรับบาง page URL | `web/src/app/features/activities/activities-view.ts:138` · `web/src/app/features/schedule/schedule-view.ts:134` · opportunities `web/src/app/features/opportunities/opportunities-view.ts:131` |
| สร้างข้อมูล (POST) | ใส่ header `Idempotency-Key` = `crypto.randomUUID()` ใหม่ทุกครั้ง | `web/src/app/core/live/schedule-write.live.ts:78-81` · `web/src/app/core/live/opportunity-contact-save.live.ts:3` |
| optimistic lock | เก็บ `version` ของโอกาสขาย / workflow step ใน memory map แล้วส่งกลับตอนเขียน · ชน = 409 `VERSION_CONFLICT` | `web/src/app/core/live/opportunity-header.live.ts:86-92` · `web/src/app/core/live/opportunity-sale-person.live.ts:106` · `web/src/app/core/live/schedule-write.live.ts:86-89` |
| filter state | แทน HttpSession เดิม → `sessionStorage` key ต่อ user (+ ต่อ source ของปฏิทิน) | `web/src/app/core/live/opportunities.live.ts:130-144` · `web/src/app/core/live/activities.live.ts:262-298` |

##### 2.3.0.2 ชนิด pipeline (SINGLE / MULTIPLE)

| เรื่อง | ความหมาย | อ้างอิง |
|---|---|---|
| ที่มา | `pipelines[].type` จาก `GET /opportunities/filter-options?sets=pipelines` (OP07) เก็บ session (options-cache) | `web/src/app/core/live/sale-team.live.ts:69` · `web/src/app/core/live/schedule-pipelines.live.ts:1-24` |
| SINGLE | ไม่มีกลุ่มขั้นตอน (no WF step) | `web/src/app/core/live/pipelines.live.ts` (`pipelineKindOf`, `isMultiplePipeline`) |
| MULTIPLE | มีกลุ่มขั้นตอน (activity group) + workflow step · หลายกลุ่มทำพร้อมกันได้ | เช่น `web/src/app/core/live/schedule-fetch.live.ts:88-90` (ส่ง `activityGroupId` เฉพาะ MULTIPLE) |
| "ผลิตภัณฑ์" ในหน้า | = pipeline / opportunity config (ชื่อเดิม movementType) · id ส่งเป็น `opportunityConfigId` | `web/src/app/core/live/schedule-pipelines.live.ts:1-11` · `web/src/app/core/live/schedule-fetch.live.ts:95-97` |

##### 2.3.0.3 สิทธิ์ 3 ชั้น (ฝั่ง client)

| ชั้น | กลไก | อ้างอิง |
|---|---|---|
| 1. role ตรง | `env.can('A,B')` = `PermissionService.has` (OR, ไม่สนตัวพิมพ์, super-admin ผ่านหมด, ไม่มี role = ไม่ผ่าน) | `web/src/app/core/permissions/permission.service.ts:37-88` |
| 2. ปุ่ม | `env.access('PL-XX-YY-nn')` = `canUse(code)` → ดู `ROLE_BUTTONS` (ปุ่ม → role, ผ่านถ้ามี role ใดก็ได้) · ปุ่มที่อยู่ใน `ROLE_ALL_BUTTONS` ต้องมีครบทุก role | `web/src/app/core/permissions/access-buttons.ts:636` · `:1958-1965` · `:2010` |
| 3. allowedActions | หน้า detail: ปุ่มต้องผ่านทั้ง role และ `allowedActions` ที่ server ส่งมากับ `GET /opportunities/{id}` | `web/src/app/features/opportunity-detail/opportunity-detail-view.ts:68` · `web/src/app/features/opportunity-detail/opportunity-allowed-actions.ts:19-55` |
| owner check | โค้ดเดิม (JSF) เช็ค "เป็นผู้รับผิดชอบ" ต่อใบ · ตอนนี้ตัดออก "the service decides" | `web/src/app/features/opportunities/opportunities.engine.ts:146-148` · `web/src/app/features/opportunity-detail/opportunity-detail.engine.ts:229` |
| role `_Sup` เก่า | ยังมีการเรียก `CRM_ContactActivity_Create_Sup`, `CRM_Lead_Close_Sup`, `CRM_Lead_Assign_Sup`, `CRM_Schedule_Create_Sup` (ชื่อ role ระบบเดิม) OR กับ role ใหม่ | `web/src/app/features/opportunity-detail/opportunity-detail.engine.ts:164-208` · `web/src/app/features/opportunities/opportunities.engine.ts:131` |

##### 2.3.0.4 รหัส REST ที่โค้ดใช้ (ชื่อ OPxx ตามคอมเมนต์ในโค้ด)

| รหัส | Method + path (triplesales-api `/api/v1`) | ใช้ที่ | อ้างอิง |
|---|---|---|---|
| OP list | `GET /opportunities` (view=BOARD / list) | board, list, ค้นลูกค้าใน work modal | `web/src/app/core/live/opportunities-v2.live.ts:493` · `:506` |
| OP03 | `GET /opportunities/{id}?sections=HEADER,STEPS[&workflowStepId]` | หัว detail, steps, ผู้มีสิทธิ์ | `web/src/app/core/live/opportunities-v2.live.ts:723` · `:767` |
| OP04 | `GET /opportunities/{id}/contact-activities` | ประวัติการติดต่อ | `web/src/app/core/live/opportunity-contact-history.live.ts:204` |
| — | `DELETE /opportunities/{id}/contact-activities/{caId}` | ลบการติดต่อ (≤15 นาที) | `web/src/app/core/live/opportunity-contact-history.live.ts:187` |
| OP05/22/23 | `GET` · `POST`(multipart) · `DELETE /opportunities/{id}/attachments[/{attId}]` | เอกสารประกอบ | `web/src/app/core/live/opportunity-attachments.live.ts:94` · `:79` · `:56` |
| OP06 | `GET /opportunities/{id}/appointments?closed=false` · `/tasks?closed=false` | ตารางนัดหมาย/งานใน detail + แผงขวา activities | `web/src/app/core/live/opportunity-schedules.live.ts:73` |
| OP07 | `GET /opportunities/filter-options?sets=pipelines,tags,saleGroups,salePersons,responsibleFilter,fiscalYears` | dropdown ทุกหน้า | `web/src/app/core/live/sale-team.live.ts:69` |
| OP08 | `GET /opportunities/{id}/assignee-options[?toActivityGroupId]` | ผู้รับงาน (ส่งต่อ/มอบหมาย) | `web/src/app/core/live/opportunity-assignees.live.ts:2` · `:89` |
| OP09 | `GET /schedules/form-options?sets=assignees` | ผู้รับผิดชอบนัดหมาย/งาน | `web/src/app/core/live/schedule-assignees.live.ts:22` |
| OP10 | `PATCH /opportunities/{id}` | แก้หัวใบ (demand, amount, status, target, tags) | `web/src/app/core/live/opportunity-header.live.ts:86` |
| OP11 | `POST /opportunities/{id}/responsible` | เปลี่ยนผู้รับผิดชอบ | `web/src/app/core/live/opportunity-sale-person.live.ts:106` |
| OP12 | `POST /opportunities/{id}/sale-person` | เปลี่ยนทีม/พนักงานขาย | `web/src/app/core/live/opportunity-sale-person.live.ts:106` |
| — | `GET /opportunities/{id}/sale-person-options?saleGroupId` | ตัวเลือกพนักงานขาย | `web/src/app/core/live/opportunity-sale-person-options.live.ts:44` |
| OP14 | `POST /opportunities/{id}/contact-activities` | บันทึกการติดต่อ | `web/src/app/core/live/opportunity-contact-save.live.ts:202` |
| OP15 / M9 | `POST /opportunities/{id}/step-moves` | ย้ายขั้นตอน / ส่งต่อ / ปิดใบ | `web/src/app/core/live/opportunity-contact-save.live.ts:150` · `web/src/app/core/live/opportunity-step-move.live.ts:108` |
| OP17 | `POST /opportunities/{id}/shares` | แชร์ให้พนักงาน | `web/src/app/core/live/opportunity-shares.live.ts:279` |
| OP18-21 | `DELETE …/shares/{shareId}` · `…/peer-shares/{positionId}` · `…/ex-responsibles/{employeeId}` · `…/sharing-groups/{sgId}` | ถอนสิทธิ์ | `web/src/app/core/live/opportunity-shares.live.ts:8-11` |
| — | `GET /opportunities/{id}/share-options` | ตัวเลือกคนที่แชร์ได้ | `web/src/app/core/live/opportunity-shares.live.ts:225` |
| — | `GET /opportunities/sharing-groups` | แท็บ Sharing Group | `web/src/app/core/live/opportunity-sharing-groups.live.ts:48` |
| — | `GET /opportunities/{id}/products` · `product-type-options` · `product-options` · `POST/DELETE …/products` | ผลิตภัณฑ์ในใบ | `web/src/app/core/live/opportunity-products.live.ts:80` · `:94` · `:106` · `:147` · `:151` |
| — | `GET /opportunities/{id}/change-histories?page&perPage=20` | แท็บประวัติ | `web/src/app/core/live/opportunity-change-history.live.ts:20` |
| N2 | `POST /opportunities/{id}/workflow-steps/{wfsId}/close` | ปิดกลุ่มขั้นตอน | `web/src/app/core/live/opportunity-workflow-actions.live.ts:4` · `:150` |
| N3 | `POST /opportunities/{id}/workflow-steps/{wfsId}/rework` | ส่งกลับแก้ไข | `web/src/app/core/live/opportunity-workflow-actions.live.ts:5` · `:163` |
| N7 | `GET /opportunities/{id}/step-move-options?fromActivityGroupId=` | กลุ่ม/ขั้นตอนที่ส่งต่อ/ส่งกลับได้ | `web/src/app/core/live/opportunity-step-move.live.ts:4` · `:62` |
| CA-G01 | `GET /contact-activity-summaries` | รายการหน้า activities | `web/src/app/core/live/activities.live.ts:101-138` |
| OP24 | `GET /schedules/{appointments\|tasks}` (+ `/summary`) | ปฏิทินงาน | `web/src/app/core/live/schedule-fetch.live.ts:1-20` |
| OP25 | `GET /schedules/{kind}/{id}` | อ่าน 1 รายการก่อนแก้ | `web/src/app/core/live/schedule-fetch.live.ts:301-315` |
| OP26 | `POST /schedules/{kind}` | สร้างนัดหมาย/งาน | `web/src/app/core/live/schedule-write.live.ts:4` · `:78` |
| OP27 | `PATCH /schedules/{kind}/{id}` | แก้นัดหมาย/งาน | `web/src/app/core/live/schedule-write.live.ts:5` · `:143` |
| OP28 | `POST /schedules/{kind}/{id}/status` | เปลี่ยนสถานะ | `web/src/app/core/live/schedule-write.live.ts:6` · `:116` |
| — | `GET /prospects/options?sets=salesLines\|countries\|…` | สายขาย/ประเทศ/ที่อยู่ | `web/src/app/core/live/opportunities-v2.live.ts:55-61` · `:331-334` |
| — | `GET /rv/attachments?prospectId=` | แท็บเอกสารงานขาย (RV) | `web/src/app/core/live/prospect.live.ts:13` · `:678-684` |
| — | `POST /prospects/{id}/status-changes` | สถานะลูกค้าในแท็บข้อมูลหลัก | `web/src/app/core/live/prospect-status-change.live.ts:1-30` |
| — | `POST /prospects/duplicate-checks` → `PATCH /prospects/{id}` | บันทึกข้อมูลลูกค้าในแท็บข้อมูลหลัก | `web/src/app/features/opportunity-detail/opportunity-main-save.live.ts` |

---

##### โอกาสขาย (`opportunities`)

**Route / ไฟล์หลัก**
- route `crm/opportunities` (`web/src/app/app.routes.ts:43`) · `crm/leads` redirect มาที่นี่ (`web/src/app/app.routes.ts:121-123`)
- registry id `opportunities` (`web/src/app/core/navigation/page-registry.json:412-442`) · legacy = `pages/lead.xhtml` + `filter_modal.xhtml` + `move_step_modal.xhtml` + `access_pop.xhtml`
- ไฟล์: `opportunities-view.ts` (host) · `opportunities.engine.ts` (3473 บรรทัด, port ของ `lead.xhtml`) · `opportunities.html` · `opportunities.live.ts` · `opportunities.mock.ts` · `opportunities-backend.ts`

**สิทธิ์ที่ต้องมี**
- เข้าหน้า: `Pipeline_Opportunity_View` (`page-registry.json:412-442` · route guard `web/src/app/app.routes.ts:72-82`)
- live ตอบ `[]` ทันทีถ้าไม่มี `Pipeline_Opportunity_View` (`web/src/app/core/live/opportunities-v2.live.ts:482`)

**หน้าจอ / ส่วนประกอบ**

| ส่วน | รายละเอียด | ปุ่ม (access code) | อ้างอิง |
|---|---|---|---|
| แถบบน | dropdown ผลิตภัณฑ์ (pipeline) · dropdown กลุ่มขั้นตอน (ปิดเมื่อ ≤1 ตัวเลือก) | LS-02, LS-03 | `access-buttons.ts:42-43` |
| แถบสรุป | สลับนับตามสถานะความสนใจ / ตามขั้นตอน (WF Step) | LS-06, LS-07 | `access-buttons.ts:44-45` |
| Board | kanban คอลัมน์ = ขั้นตอน · การ์ด = โอกาสขาย · มุมมองเริ่มต้น | BD-01, BD-02 | `access-buttons.ts:53-54` |
| List | ตาราง · แท็บ scope: ทั้งหมด / ที่แชร์ให้ฉัน (`listScope=access`) / Sharing Group (`listScope=sharing`) | LS-08, LS-14 | `opportunities.engine.ts:1317-1320` · `access-buttons.ts:46` · `:51` |
| เรียง | วันที่ล่าสุด/เก่าสุด · เลขที่ ↑↓ · สถานะ | LS-09 | `access-buttons.ts:47` |
| ค้นหา | แว่น + ช่องค้นหา (+ การ์ดแนะนำลูกค้าจาก `/board/prospect-list`) | LS-10, LS-11 | `opportunities.html` (access LS-10/11) |
| ตัวกรอง | ช่วงวันที่ · แท็ก · สวิตช์ดูที่ปิดแล้ว · ทีมขาย · จังหวัด/เขต · ผู้รับผิดชอบ · กลุ่ม/ขั้นตอน | LS-13, FL-01..08 | `access-buttons.ts:50` · `:60-65` |
| ส่งออก | ปุ่ม `#ldExportBtn` → หน้าต่าง FileExport kind `opportunity` | LS-15 | `web/src/app/features/opportunities/opportunities-view.ts:144-171` |
| การ์ด | อัตราสำเร็จ (bar 0-100%) · Forecast category pill · tag สี · รูปผู้มีสิทธิ์ (โชว์ 3 + "n+") · ปุ่ม + จัดการสิทธิ์ | BD-04, BD-10, AP-01 | `opportunities.engine.ts:463-484` · `access-buttons.ts:55` · `:58-59` |
| โหลดเพิ่ม | ท้ายคอลัมน์ / scroll ของ list | BD-09 | `access-buttons.ts:57` |
| modal ย้ายขั้นตอน | ลากการ์ดข้ามคอลัมน์ → popup บันทึกการติดต่อ + เวลาอ้างอิง | BD-05, CA-AD-11 | `opportunities.engine.ts:692-709` |
| modal สิทธิ์ | ค้นพนักงาน + แชร์ / ถังขยะถอนสิทธิ์ | AC-01..05 | `opportunities.engine.ts:3216-3540` |

**ผู้ใช้ทำอะไรได้**
1. เลือกผลิตภัณฑ์ → โหลดกลุ่มขั้นตอน + board/list ใหม่ (`opportunities.engine.ts:2074-2079`)
2. สลับ Board/List, เรียง, ค้นหา, กรอง → `loadLeads()` ยิงใหม่ทุกครั้ง (มีตัวนับ request กัน race) (`opportunities.engine.ts:1484-1509`)
3. คลิกการ์ด/เลขที่ → ไปหน้า detail พร้อม `activityGroupId` (ถ้า ≠0) และ `workflowStepId` (`opportunities.engine.ts:162-172`) · ต้องมี `Pipeline_Opportunity_View` (`:117`)
4. ลากการ์ดไปคอลัมน์อื่น = ย้ายขั้นตอน → เปิด modal บันทึกการติดต่อ (บังคับเวลาอ้างอิง `showRefTime: true`) · ยกเลิก = การ์ดเด้งกลับ (`opportunities.engine.ts:655-709`)
5. ส่งออกตามตัวกรองปัจจุบัน (ว่าง → swal "block.empty") (`opportunities-view.ts:144-171`)
6. จัดการผู้มีสิทธิ์ (แชร์/ถอน) จาก "+" บนการ์ด
7. ตัวกรองถูกจำใน sessionStorage และ restore ตอนกลับมา (`web/src/app/features/opportunities/opportunities.live.ts:31-40` · `opportunities-backend.ts:15-22`)

**API ที่เรียก**

| Method | Path จริง (REST) | Backend | ใช้ทำอะไร | อ้างอิง + page URL |
|---|---|---|---|---|
| GET | `/prospects/options?sets=salesLines` + pipelines จาก OP07 | svc (triplesales-api) | dropdown ผลิตภัณฑ์ `{id, code, name, usesWorkflowStep, activityGroups}` | `opportunities-v2.live.ts:55-61` · page `GET ../board/master/movement-types?type=LD` (`opportunities.engine.ts:2049`) |
| GET | `/opportunities/filter-options?sets=…` (OP07) | svc | แท็ก, ทีมขาย, จังหวัด, ผู้รับผิดชอบ · ไม่มีใน answer → แท็ก/ทีม = `[]`, จังหวัด/คน = `/prospects/options` | `opportunities-v2.live.ts:296-335` · `web/src/app/features/opportunities/opportunities.live.ts:42-52` · page `../board/tags`, `sale-groups`, `provinces`, `employees` (`opportunities.engine.ts:2756-2759`) |
| GET | `/opportunities?opportunityConfigId&view=BOARD&tab=ALL&activityGroupId[&activityId&page]` + filters | svc | board (คอลัมน์ + การ์ด) · โหลดเพิ่มของคอลัมน์เดียว = `activityId` + `page` | `opportunities-v2.live.ts:499-514` · `:506` · page `GET ../board/leads?viewMode=board…` |
| GET | `/opportunities?opportunityConfigId&tab=ALL\|SHARED&closed&activityGroupId&sharingGroupId&currentActivityId&page` + filters | svc | list · `tab=SHARED` เมื่อ `listScope=access` · `sharingGroupId` เมื่อ `listScope=sharing` (ไม่มี → 400) | `opportunities-v2.live.ts:441-451` · `:485-497` · page `GET ../board/leads?viewMode=list…` |
| GET | `/opportunities/sharing-groups` | svc | รายชื่อกลุ่มของแท็บ Sharing Group (`{id, code, name, memberCount, members(3 คนแรก)}`) | `opportunity-sharing-groups.live.ts:48` · page `../board/sharing-groups` (`opportunities.engine.ts:1359`) |
| GET | `/opportunities/{id}?sections=HEADER` | svc | รายชื่อผู้มีสิทธิ์ (header.people) | `opportunity-shares.live.ts:308` · page `GET ../board/lead/accessors?leadId=` |
| GET | `/opportunities/{id}/share-options` | svc | ตัวเลือกพนักงาน (`unavailableReason` SELF/OWNER/SHARED) | `opportunity-shares.live.ts:225` · page `../board/lead/share-options?leadId=` (`opportunities.engine.ts:3263`) |
| POST | `/opportunities/{id}/shares` `{shares:[{employeeId, rights}]}` + Idempotency-Key | svc | แชร์ (OP17) | `opportunity-shares.live.ts:279` · page `POST ../board/lead/accessor-add?leadId=` (`opportunities.engine.ts:3540`) |
| DELETE | `…/shares/{id}` · `peer-shares/{id}` · `ex-responsibles/{id}` · `sharing-groups/{id}` | svc | ถอนสิทธิ์ตามชนิดแถว (OP18-21) | `opportunity-shares.live.ts:8-11` · page `DELETE ../board/lead/accessor-remove?leadId=&kind=&id=` (`opportunities.engine.ts:3368`) |
| POST | `/opportunities/{id}/contact-activities` (+ `/step-moves` เมื่อ `move:true`) | svc | บันทึกการติดต่อ + ย้ายขั้นตอนจากการลากการ์ด | `opportunity-contact-save.live.ts:150` · `:202` · page `POST ../board/contact-activities` (`opportunities.engine.ts:3050`) |
| POST | — (ไม่มี REST) | sessionStorage | จำตัวกรอง (`ts.leads.filter-state:<username>`) | `web/src/app/core/live/opportunities.live.ts:130-144` · page `POST ../board/filter-state` (beacon, `opportunities.engine.ts:2130`) |
| GET | `/prospects/options?sets=…` (จังหวัด/เขต) | svc | dropdown เขต | page `../board/districts?provinceId=` (`opportunities.engine.ts:2484`) · route `prospectOptionRoutes` (ยังไม่ยืนยันรายละเอียด) |
| POST | `/opportunity-exports` (ตาม label ปุ่ม) | svc | ส่งออก | `access-buttons.ts:52` (โค้ด FileExport ไม่ได้อ่าน — ยังไม่ยืนยัน) |

ตัวกรอง page → REST (`opportunities-v2.live.ts:416-438`):

| page param | REST param |
|---|---|
| `search` | `q` |
| `tagIds` | `tagId` |
| `activeStatus` | `status` |
| `saleGroupId` | `saleGroupId` |
| `employeeId` | `responsibleEmployeeId` |
| `provinceId` / `districtId` | `currentProvinceId` / `currentDistrictId` |
| `sortBy` `txdate_desc` / `txdate_asc` | `sort=-txdate` / `sort=txdate` |
| `dateFrom` + `dateTo` | ส่งเมื่อมีครบทั้งคู่เท่านั้น |
| `showClosed=true` | `closed=true` (list เท่านั้น · board ไม่ส่ง `closed`) |
| `activityStepId` | `currentActivityId` |

**การคำนวณ / ตรวจค่าฝั่ง client**

| เรื่อง | สูตร / กติกา | อ้างอิง |
|---|---|---|
| ยอดรวมคอลัมน์ | ใช้ `sumAmount` จาก server ถ้าเป็นตัวเลข · ไม่มี → รวม `amount` ของการ์ดที่โหลดแล้ว (เฉพาะที่เป็นตัวเลข) | `opportunities.engine.ts:217-221` |
| อัตราสำเร็จบนการ์ด | `successRate` clamp 0..100 · ไม่ใช่ตัวเลข = 0 | `opportunities.engine.ts:463-469` · live map `successRate ?? probability` clamp (`opportunities-v2.live.ts:527-531`) |
| Forecast category | แสดงเฉพาะ code ที่รู้จัก PIPELINE/BESTCASE/COMMIT/CLOSED/LOSS · อื่น = "-" | `opportunities.engine.ts:470-476` · `opportunities-v2.live.ts:521-524` |
| ไม่มี weighted pipeline | ไม่พบการคูณ amount × probability ในหน้านี้ (grep `sumAmount`/`successRate`) | `opportunities.engine.ts` (ยังไม่ยืนยันว่าไม่มีที่อื่น) |
| paging board | `perPage = cardsPerColumn \|\| 20` · `totalPages = max(hasMore?page+1:1, ceil(total/perPage))` | `opportunities-v2.live.ts:211-262` |
| ลากไปขั้นตอนปิด | ไม่มี `Pipeline_Opportunity_Close` → ห้ามลากไปคอลัมน์ที่ probability = 100 หรือ 0 | `opportunities.engine.ts:676-680` |
| ลากคอลัมน์เดิม | ไม่ทำอะไร | `opportunities.engine.ts:670` |
| กลุ่มของ board | MULTIPLE บังคับส่งกลุ่ม (ที่ขอ หรือกลุ่มแรก) · `activityGroupId=0` = ทุกกลุ่ม ไม่แนบตอนไป detail | `opportunities-v2.live.ts:377-386` · `opportunities.engine.ts:166-168` |
| สิทธิ์ 9 ช่องตอนแชร์ | viewOpp = true เสมอ · มี addEditTask → viewTask · addEditAppointment → viewAppointment · replyChat → viewChat · ค่าเริ่ม = ดูอย่างเดียว | `opportunity-shares.live.ts:239-264` |
| ปุ่มถังขยะ | แสดงเฉพาะแถวที่ `allowedActions` มี action ถอนของชนิดนั้น (`REVOKE_ACTION`) | `opportunity-shares.live.ts:166-180` |

**สิทธิ์ / role ที่เช็คในหน้า**

| ตัวเช็ค | ผล | อ้างอิง |
|---|---|---|
| `can('Pipeline_Opportunity_View')` | คลิกไป detail ได้ | `opportunities.engine.ts:117` |
| `can('Pipeline_Opportunity_Contact_Activity_Create')` OR `can('CRM_ContactActivity_Create_Sup')` + `access('PL-OP-BD-05')` | ลากย้ายการ์ดได้ | `opportunities.engine.ts:130-148` |
| `can('Pipeline_Opportunity_Close')` | ลากไปขั้นตอน 100%/0% ได้ | `opportunities.engine.ts:676` |
| `access('PL-OP-BD-10')` | ปุ่ม + จัดการสิทธิ์บนการ์ด (role Share หรือ Revoke_* ตัวใดตัวหนึ่ง) | `opportunities.engine.ts:533` · `access-buttons.ts:1582-1621` |
| `access('PL-OP-AC-01')` | ช่องค้นหา+ปุ่มเพิ่มใน modal สิทธิ์ | `opportunities.engine.ts:3226` · `:3257` |
| `access('PL-OP-LS-15')` | ปุ่มส่งออก (hang ใต้ `Pipeline_Opportunity_View`, QA OW-35) | `access-buttons.ts:1376` |
| ปุ่ม LS/BD/AP/FL ทั้งหมด | `Pipeline_Opportunity_View` | `access-buttons.ts:1362-1394` |

**mock vs live**
- live: ทุก route ข้างบน (`web/src/app/features/opportunities/opportunities.live.ts:55-63`)
- mock: `opportunities.mock.ts` คำนวณ board/list/ตัวเลขสรุปจาก `seedLead(n)` 4 ผลิตภัณฑ์ (มี/ไม่มี WF) · `showClosed=false` = NEW/INACTIVE/HOT/WARM/COLD · `true` = SUCCESS/LOST · ตัวเลขบนสุดไม่สน showClosed (`web/src/app/features/opportunities/opportunities.mock.ts:1-19` · `:57-60`)
- ส่งออก: mock แสดง "notReady" (`opportunities-view.ts:144-171`)

**หน้า JSF เดิมที่ตรงกัน**
- `jsf/lead.xhtml` (2250 บรรทัด) · `jsf/components/lead/filter_modal.xhtml` · `jsf/components/move_step_modal.xhtml` · `jsf/components/access_pop.xhtml` (มีไฟล์ — ไม่ได้อ่านเนื้อใน)

**ข้อสังเกต / ยังไม่ยืนยัน**
- รูป response ของ filter-options เดาเอง ("★ A GUESS") (`opportunities-v2.live.ts:298-303`)
- `docs/integration/opportunities.md` ยังเขียนเป็น `/leads` ของ triplesale-service (ยุค phase A, 2026-10-21) → ล้าสมัย โค้ดปัจจุบันใช้ `/opportunities` ของ triplesales-api

---

##### รายละเอียดโอกาสขาย (`opportunity-detail`)

**Route / ไฟล์หลัก**
- route `crm/opportunities/:opportunityId` (`web/src/app/app.routes.ts:44`) · `crm/leads/:opportunityId` redirect มา (`:121-123`)
- query param `activityGroupId`, `workflowStepId` · เปลี่ยนภาษา = reload (`web/src/app/features/opportunity-detail/opportunity-detail.ts`)
- registry `web/src/app/core/navigation/page-registry.json:443-474` · legacy `pages/lead_detail.xhtml` + 8 modal + `work_modal.xhtml`
- ไฟล์: `opportunity-detail-view.ts` · `opportunity-detail.engine.ts` (10060 บรรทัด) · `opportunity-detail.html` (2117 บรรทัด) · `opportunity-detail.live.ts` · `opportunity-detail.mock.ts` · `opportunity-allowed-actions.ts` · `opportunity-main-save.live.ts` · `steps/step-history.*` · `receipt-report.ts`

**สิทธิ์ที่ต้องมี**
- เข้าหน้า: `Pipeline_Opportunity_View` (`page-registry.json:443-474`) · live ตอบ 403 ถ้าไม่มี (`opportunities-v2.live.ts:755-806`)
- ปุ่มแต่ละปุ่ม: role (ตาราง access ด้านล่าง) **และ** `allowedActions` ของใบ (`opportunity-detail-view.ts:68`)

**หน้าจอ / ส่วนประกอบ** (`web/src/app/features/opportunity-detail/opportunity-detail.html`)

| ส่วน | เนื้อหา | ปุ่ม | อ้างอิง (html) |
|---|---|---|---|
| การ์ดซ้าย: หัวใบ | ป้ายความสนใจ HOT/WARM/COLD/INACTIVE/NEW (เมนูเปลี่ยน) · tags (แก้) · เดือน/ปีเป้าหมาย · มูลค่าดีล THB (`ld2Amount`) · แถบอัตราสำเร็จ · forecast · ขั้นตอนปัจจุบัน · เบอร์ · วันติดต่อแรก · ทีมขาย (แก้) · ผู้รับผิดชอบ (เปลี่ยน/เพิ่ม) · avatar ผู้มีสิทธิ์ | DT-03..12, DT-09, DT-13, OW-01, DT-14, DT-16, DT-74 | `:42` · `:88-89` |
| ตารางนัดหมาย | รายการเปิดอยู่ + ปุ่มเพิ่ม + ลิงก์ไปปฏิทิน | DT-17, DT-18, DT-21 | `:103` · `:106` |
| ตารางงาน | เหมือนนัดหมาย | DT-22, DT-23, DT-24 | `:120` · `:123` |
| Stepbar | กลุ่ม/ขั้นตอน (MULTIPLE) | — | — |
| แท็บ | ข้อมูลติดต่อ · ข้อมูลหลัก · เอกสารประกอบ (DT-27) · เอกสารงานขาย · ขั้นตอน · ประวัติ | DT-25, DT-26, DT-27, DT-28, DT-73 | `:138-144` |
| แท็บข้อมูลติดต่อ | ช่องความต้องการ (`ld2CtNeed`) · ผลิตภัณฑ์ (เพิ่ม/ลบ/สร้างเอกสาร) · การ์ดบันทึกการติดต่อ (ช่องทาง manual/call_in/call_out/line/facebook/whatsapp/email/sms · ข้อความ · เวลาอ้างอิง · dropdown ขั้นตอน · สวิตช์ส่งต่อ + การ์ดผู้รับ) · บันทึก · ส่งกลับแก้ไข · ปิดกลุ่ม · ปิดโอกาสขาย | DT-29..45, FW-01..04, DT-50, DT-51 | `:163` · `:165` · `:204` · `:211` · `:232` · `:240` · `:251` · `:253` · `:256` |
| แท็บข้อมูลหลัก | ฝังฟอร์มลูกค้า (`ProspectFormView`) + ปุ่มอัปเดต | DT-53, DT-55, DT-60, DT-61, CF-* | `:275-1455` |
| แท็บเอกสารประกอบ | อัปโหลด (accept = นามสกุลที่ session อนุญาต) / ดาวน์โหลด / ลบ | DT-62, DT-64, DT-65, CF-11/13 | `:1463` |
| แท็บเอกสารงานขาย | grid ไฟล์แนบใบรับเงิน RV | DT-67 | `:1471-1479` |
| แท็บขั้นตอน | `<ts-step-history>` | — | `steps/step-history.model.ts:5-9` |
| แท็บประวัติ | ตาราง change-histories (`<ts-prospect-history>`) | DT-73 | `opportunity-detail-view.ts:81` · `:214` |
| แผงขวา | ประวัติการติดต่อ + ตัวกรอง + ปุ่มมุมมองตาราง (Spread Sheet) | DT-68, HF-01/03/04 | `:1493` · `:1503` · `:1867-1868` |
| modal | tag (TG-04) · พนักงานขาย (AS-03) · ผู้รับผิดชอบ (+เหตุผลบังคับ) · เพิ่มผลิตภัณฑ์ (PD-05) · work modal (เพิ่ม/ดู/แก้นัดหมาย-งาน) · ตัวกรองประวัติ · สิทธิ์ (9 สิทธิ์) · ส่งกลับแก้ไข · ยืนยันปิดกลุ่ม · ปิดโอกาสขาย (สำเร็จ/ไม่สำเร็จ) · next group · ย้ายขั้นตอน (CA-AD-11) | — | `:1537-2114` · `:1986-2017` |

**ผู้ใช้ทำอะไรได้ + API ที่เรียก**

| การกระทำ | Page URL (engine) | Method + REST จริง | Backend | กติกาฝั่ง client / live | อ้างอิง |
|---|---|---|---|---|---|
| เปิดหน้า | `GET ../board/lead?id=&activityGroupId=&workflowStepId=&schedules=` | `GET /opportunities/{id}?sections=HEADER,STEPS[&workflowStepId]` + OP06 ×2 + `GET /opportunities/{id}/products` (ขนาน) | svc | ไม่ส่ง `activityGroupId` ให้ API (`SEND_DETAIL_GROUP=false`) · จำ version / step versions / sales line · `usesWorkflowStep` = มี cardStepId หรือ pipeline MULTIPLE | `opportunities-v2.live.ts:709` · `:755-806` |
| แปลงหัวใบ | — | — | — | `successRate = successRate ?? probability ?? steps.current.activity.probability ?? 0` · `canReturn` = allowedActions มี `OPPORTUNITY_WORKFLOWSTEP_REWORK` · allowedActions = union header + workflow step · ตัด PRODUCT_ADD/DELETE ถ้าทุกขั้นตอนที่เปิดอยู่ (WAIT/WAIT_REWORK) อยู่ในคิว (responsible null) | `opportunities-v2.live.ts:557-561` · `:600-679` |
| เปลี่ยนความสนใจ | `POST ../board/lead-update?action=active-status` | `PATCH /opportunities/{id}` `{version, status}` | svc | รับเฉพาะ HOT/WARM/COLD/INACTIVE (อื่น = 422 ไม่ยิง) · ปุ่ม NEW (DT-08) มีใน UI แต่ live ไม่ส่ง | `opportunity-header.live.ts:7` · `:23` · `:57` · `access-buttons.ts:72` |
| แก้มูลค่าดีล | `lead-update?action=amount` (blur) | `PATCH /opportunities/{id}` `{version, amount:"<string>"}` | svc | client กรองเหลือ `[0-9.]` จุดเดียว · ว่าง/NaN ไม่ส่ง · ค่าเท่าเดิมไม่ส่ง · live ปฏิเสธ 422 ถ้าว่าง/มี `*`(masked)/NaN | `opportunity-detail.engine.ts:4646-4680` · `opportunity-header.live.ts:6` |
| แก้ความต้องการ | `lead-update?action=demand` (blur) | `PATCH … {version, demand}` | svc | ค่าเปลี่ยนเท่านั้น | `opportunity-detail.engine.ts:4681-` · `opportunity-header.live.ts` |
| เดือน/ปีเป้าหมาย | `lead-update?action=target-month\|target-year` | `PATCH … {version, targetMonth, targetYear}` (ส่งคู่เสมอ) | svc | เดือน 1..12 · ปี = ค.ศ. ตัวเลข (`yearCode`) · ห้ามส่ง `targetYearId` · ปีเลือกจาก `../board/fiscal-years` (OP07 fiscalYears) | `opportunity-header.live.ts:8-10` · `:64-74` · `opportunity-detail.engine.ts:688` |
| แก้ tags | `lead-update?action=tags` | `PATCH … {version, tagIds}` | svc | live: เกิน 5 = 422 · markup ของ modal เขียน "(0/6)" และ label ปุ่มว่า "สูงสุด 6" → **ขัดกัน** | `opportunity-header.live.ts:79` · html `:1537` · `access-buttons.ts:124-125` |
| เปลี่ยนทีม/พนักงานขาย | `GET ../board/sale-groups` · `GET ../board/sale-persons?leadId&saleGroupId` · บันทึก | OP07 saleGroups · `GET /opportunities/{id}/sale-person-options?saleGroupId` · `POST /opportunities/{id}/sale-person {version, saleGroupId?, salePersonId}` | svc | ทีมบังคับ · ไม่มีทีม = รายการว่าง | `opportunity-sale-person-options.live.ts:44` · `opportunity-sale-person.live.ts:106` · engine `:7254` · `:7281` |
| เปลี่ยน/เพิ่มผู้รับผิดชอบ | `GET ../board/employees?leadId[&activityGroupId]` · `action=assign&op=responsible` | OP08 `GET …/assignee-options` · OP11 `POST …/responsible {version, responsibleEmployeeId \| returnToWaitlist+waitlistId, reason, activityGroupId+workflowStepId (MULTIPLE)}` + Idempotency-Key | svc | เหตุผลบังคับ (422 NOT_BLANK) · group param ส่งเฉพาะ MULTIPLE | `opportunity-assignees.live.ts:39` · `:84-93` · `opportunity-sale-person.live.ts:106` |
| เพิ่มผลิตภัณฑ์ | `GET ../board/material-groups?leadId` → `GET ../board/materials?groupId&leadId` → `POST ../board/lead-materials` | `GET …/product-type-options?perPage=100` · `GET …/product-options?materialGroupId&perPage=100` · `POST …/products {materialId}` + Idempotency-Key | svc | ตัวที่มีในใบแล้ว (`added`) ถูกตัดออกจากตัวเลือก · ปุ่มเพิ่มปิดจนกว่าจะเลือก | `opportunity-products.live.ts:94` · `:106` · `:147` · `access-buttons.ts:146` |
| ลบผลิตภัณฑ์ | `DELETE ../board/lead-materials {leadId, detailOrderNo}` | `DELETE /opportunities/{id}/products/{itemId}` | svc | ไม่มีกล่องยืนยัน | `opportunity-products.live.ts:151` · `access-buttons.ts:93` |
| สร้างเอกสารจากผลิตภัณฑ์ | เมนู 5 ตัว | ใบรับเงิน = เปิดแท็บใหม่หน้าสร้างใบรับเงิน · อีก 4 ตัว (เสนอราคา/จอง/ขาย/สั่งจ่าย) "ยังไม่มีการทำงานต่อ" | — | QT-04 ต้องมี `Pipeline_Opportunity_Edit` **และ** `MODULE_SMART_DOC` | `access-buttons.ts:147-151` · `:1961` · engine `:387` |
| บันทึกการติดต่อ | `POST ../board/contact-activities {leadId, channel, content, procedureGroupId?, procedureId?, workRecordDate?, move?, version?}` | OP14 `POST /opportunities/{id}/contact-activities` `{contactFrom, content, workRecordDate(+07:00), workflowStepId \| activityId [+activityGroupId]}` + Idempotency-Key | svc | `contactFrom` = channel ตัวใหญ่ อักขระอื่นเป็น `_` (`call_out` → `CALL_OUT`) · `workRecordDate` = datetime-local + ":00" | `opportunity-contact-save.live.ts:3-5` · `:169-202` · `web/src/app/core/live/contact-from.live.ts` |
| ย้ายขั้นตอน (เลือกขั้นตอนอื่นใน dropdown) | เหมือนบน + `move:true` | OP15 `POST …/step-moves {version(สด จาก GET /opportunities/{id}), toActivityId, toActivityGroupId(uuid), changedAt, responsibleEmployeeId, waitlistId, contactFrom, content}` | svc | ไม่มี `Pipeline_Opportunity_Close` → ซ่อนขั้นตอน probability 100/0 | `opportunity-contact-save.live.ts:78` · `:150` · `opportunity-detail.engine.ts:5969-5978` |
| ส่งต่องาน (MULTIPLE) | `GET /opportunities/{id}/step-move-options?fromActivityGroupId` (ถาม N7 ตรง) · `POST ../board/lead/forward` | M9 `POST …/step-moves {version, fromActivityGroupId, changedAt, contactFrom, content, targets:[{toActivityGroupId, toActivityId, responsibleEmployeeId, waitlistId, toWaitlist}]}` ครั้งเดียว | svc | จำนวนการ์ดผู้รับจำกัดตามจำนวนกลุ่มลำดับเดียวกัน · ผู้รับ = คน หรือ คิว (waitlist) | `opportunity-step-move.live.ts:4` · `:62` · `:108` · `access-buttons.ts:120-123` |
| ส่งต่องาน (SINGLE) | `POST ../board/lead/forward` | OP15 1 ครั้งต่อการ์ด เรียงกัน หยุดที่ตัวแรกที่ล้ม | svc | — | `web/src/app/core/live/opportunity-actions.live.ts` |
| ส่งกลับแก้ไข | `POST ../board/lead/return {leadId, currentActivityGroupId, returnToActivityGroupId, remark, contactFrom?, nextStep?, waitlistId?\|responsibleEmployeeId?}` | N3 `POST …/workflow-steps/{wfsId}/rework {version, toActivityGroupId, content, contactFrom, nextStep, waitlistId+toWaitlist \| responsibleEmployeeId}` + Idempotency-Key | svc | เหตุผลบังคับ · ขาด param = 400 | `opportunity-workflow-actions.live.ts:5` · `:163` |
| ปิดกลุ่มขั้นตอน | `POST ../board/lead/close-step {leadId, activityGroupId}` | N2 `POST …/workflow-steps/{wfsId}/close {version ของ step}` + Idempotency-Key | svc | กล่องยืนยันก่อน | `opportunity-workflow-actions.live.ts:4` · `:150` |
| ปิดโอกาสขาย | `POST ../board/lead/close {leadId, outcome sold\|lost, channel, content, activityGroupId?}` | `GET /opportunities/{id}?sections=HEADER,STEPS` หา step probability 100 (sold) / 0 (lost) ในกลุ่ม → OP15 `step-moves` | svc | content บังคับ (400 `close.needsContent`) · ไม่เจอ step = 422 `close.noStep` · MULTIPLE ปิดได้เมื่อกลุ่มอื่นไม่เปิดค้าง (409 `WFS_OPEN_STEPS_REMAIN`) · ไม่มี OP16 `/close` แล้ว | `opportunity-close.live.ts:5-8` · `:39-43` · `:65-72` · `:90-98` · `opportunity-actions.live.ts:6` |
| ดู/กรองประวัติการติดต่อ | `GET ../board/lead/contact-activities?leadId&page&perPage&channels&activityGroupId&activityId&responsibleEmployeeId` | OP04 `GET …/contact-activities?page&perPage(20, สูงสุด 100)&channels&include=SYSTEM_ENTRIES…` | svc | SINGLE ไม่ส่ง `activityGroupId` · แถวระบบ `SCHEDULE_CANCELLED` แสดงข้อความ `app.contactHistory.scheduleCancelled` · ไม่มีเนื้อหา → "ติดต่อด้วย <ช่องทาง>" | `opportunity-contact-history.live.ts:204` · `web/src/app/core/live/contact-system-entry.ts` |
| ลบการติดต่อ | `DELETE ../board/lead/contact-activities?leadId&id` | `DELETE /opportunities/{id}/contact-activities/{caId}` | svc | ไอคอนแสดงเมื่อมี `Pipeline_Opportunity_Contact_Activity_Delete` และยังไม่เกิน `deletableUntil` (= createdAt + 15 นาที) · ค่าเวลาที่ไม่มี zone ถือเป็น +07:00 · กวาดไอคอนทุก 30 วิ · 409 `CONTACT_ACTIVITY_DELETE_WINDOW_EXPIRED` / NOT_DELETABLE / OPPORTUNITY_CLOSED / IN_WAITLIST | `web/src/app/core/live/contact-delete-window.ts:5` · `opportunity-contact-history.live.ts:187` · engine `:4445` |
| ตารางมุมมอง Spread Sheet | `GET ../board/lead/contact-history?leadId` | `GET /opportunities/{id}?sections=HEADER,STEPS` + contact-activities ทั้งหมด (perPage 100 สูงสุด 10 หน้า) | svc | สร้าง กลุ่ม × ขั้นตอน · วันในขั้นตอน = รวม `duration` + เวลาที่ยังเปิดถึงตอนนี้/closedAt · `slaActual = Math.round(days)` · SLA กลุ่ม = รวมแล้วค่อยปัด (FAST-DEBT การปัด) | `opportunity-step-table.live.ts:27` · `:202` · `:285` |
| เอกสารประกอบ | `GET/POST/DELETE ../board/lead/attachments` | OP05/22/23 | svc | upload: ตรวจนามสกุล (`isAllowedUploadName`) + ต้องมีประเภทเอกสารใน session (ไม่มี = 422) · ส่ง multipart `file` + `attachFileTypeId` · ลบมีกล่องยืนยัน | `opportunity-attachments.live.ts:56-94` |
| เอกสารงานขาย | `GET ../board/prospect/rv-attachments?prospectId` | `GET /rv/attachments?prospectId=` | svc | — | `prospect.live.ts:678-684` |
| ข้อมูลหลัก (ลูกค้า) | `POST ../board/prospect/save` · `POST ../board/prospect-status-change` · `POST ../board/prospect/avatar` | `POST /prospects/duplicate-checks` → `PATCH /prospects/{id}` (diff + version) · `POST /prospects/{id}/status-changes` · avatar → `POST /prospects/{id}/attachments` | svc | ซ้ำ = ถามยืนยัน (CF-04/06) · รูป jpg/png ≤2MB (preview ก่อน) · สถานะ RELEASE ต้องระบุผู้รับผิดชอบ | `opportunity-main-save.live.ts` · `prospect-status-change.live.ts:5-30` · `access-buttons.ts:69-72` |
| ผู้มีสิทธิ์ | เหมือนหน้า opportunities (accessors / share-options / accessor-add / accessor-remove) | OP17-21 | svc | ดูตาราง 0.4 | engine `:9175-9450` |
| นัดหมาย/งาน | work modal (ดูหัวข้อ "work modal") + `GET ../board/lead-schedules?id&type` หลังบันทึก | OP06 · OP25-28 · OP09 | svc | — | `opportunity-schedules.live.ts:85-90` |
| แท็บประวัติ | — | `GET /opportunities/{id}/change-histories?page&perPage=20` | svc | แถว `{occurredAt, action, field{key,name}, oldValue, newValue, editor}` · meta.totalPages · maskedFields · ชื่อ tag จาก set `tags` | `opportunity-change-history.live.ts:20` · `opportunity-detail-view.ts:214` |
| แท็บขั้นตอน | (มาจาก OP03 STEPS) | — | — | event: STEP / WAITLIST_ENTER / WAITLIST_EXIT / REASSIGN · ออกจากคิว: CLAIM / ASSIGN / MOVE / CLOSE / CANCEL · 200 แถวล่าสุด เรียงเก่า→ใหม่ | `steps/step-history.model.ts:5-9` |
| รายงานใบรับเงิน | `open()` rvreport | — | — | แสดงข้อความแทน PDF · เลขที่ต้องตรง `^[A-Za-z0-9:-]+$` | `opportunity-detail-view.ts:229-242` · `receipt-report.ts:7-9` |

**การคำนวณ / ตรวจค่าฝั่ง client (สรุป)**
- ยอดเงิน: แสดง `toLocaleString()` · input กรองตัวเลข (`opportunity-detail.engine.ts:881-885` · `:4646-4680`)
- อัตราสำเร็จ: render แถบ (`opportunity-detail.engine.ts:806-808`) · ค่ามาจาก server (ดูแถว "แปลงหัวใบ")
- ไม่พบสูตร expected value = amount × probability ในหน้า (grep `weighted|expected` ไม่เจอ — ยังไม่ยืนยันว่าไม่มีที่อื่น)
- ขั้นตอนปิด (probability 100/0) ถูกซ่อนจาก dropdown ถ้าไม่มี role ปิดใบ (`opportunity-detail.engine.ts:5969-5997`)
- ลบการติดต่อ: หน้าต่าง 15 นาที ตาม BR-OPP-60 / BR-LD-45 (`contact-delete-window.ts:5`)

**สิทธิ์ / role ที่เช็คในหน้า**

| ตัวแปร / ปุ่ม | role | อ้างอิง |
|---|---|---|
| ดูประวัติการติดต่อ (ไม่มี = "ไม่มีข้อมูล") | `Pipeline_Opportunity_Contact_View` | engine `:136` |
| บันทึกการติดต่อ | `Pipeline_Opportunity_Contact_Activity_Create` OR `CRM_ContactActivity_Create_Sup` | engine `:164-166` |
| ส่งกลับแก้ไข | `Pipeline_Opportunity_WorkflowStep_Rework` | engine `:171` |
| ปิดโอกาสขาย | `Pipeline_Opportunity_Close` OR `CRM_Lead_Close_Sup` · ปุ่มไม่มี access code (ตาม role อย่างเดียว) | engine `:175-177` · html `:256` |
| ปิดกลุ่มขั้นตอน | `Pipeline_Opportunity_WorkflowStep_Close` | engine `:180` |
| สวิตช์ส่งต่อ / เพิ่มผู้รับผิดชอบ | `Pipeline_Opportunity_Assign,Pipeline_Opportunity_Change_Assign` OR `CRM_Lead_Assign_Sup` | engine `:184-190` |
| เปลี่ยนพนักงานขาย | `Pipeline_Opportunity_Change_Sales_Person` | engine `:195` |
| สร้างนัดหมาย/งาน | `Pipeline_Schedule_Appointment_Add_Edit,Pipeline_Schedule_Task_Add_Edit` (เริ่ม = เฉพาะ `CRM_Schedule_Create_Sup` แล้ว recompute) | engine `:202-208` |
| ดู/แก้นัดหมาย-งาน | `…_View` / `…_Add_Edit` | engine `:219` · `:224` |
| แก้หัวใบ / ข้อมูลหลัก | `Pipeline_Opportunity_Edit` / `Pipeline_Prospect_Edit` | engine `:1093` · `:1100` |
| ลบการติดต่อ | `Pipeline_Opportunity_Contact_Activity_Delete` | engine `:4445` |
| แผนที่ปุ่ม → role (Confirm) | View: DT-01/16/25/28/73 · Contact_Activity_Create: DT-34..45, BD-05 · Edit: DT-03..12, 29..33, TG, PD, QT · Change_Sales_Person: DT-13/14, AS · Change_Assign: DT-14, 43..45, FW, OW · Schedule_*: DT-17..24 · Prospect_View: DT-26 · Attachment_*: DT-27/62/64/65, CF-11/13 · WorkflowStep_Rework: DT-50, RT · WorkflowStep_Close: DT-51, CG · Prospect_Edit: DT-53/55/60/61/67, CF-01..06 · Contact_View: DT-68, HF · Assign: OW-03 · Share/Revoke_*: BD-10, DT-74, AC-01..05 | `access-buttons.ts:1362-1621` |
| แผนที่ปุ่ม → allowedActions | DT-09/TG-04 = OPPORTUNITY_EDIT · DT-43/44, FW-02/03, OW-01 = ASSIGN · DT-14 = ASSIGN+SALES_PERSON · DT-13/AS-03 = CHANGE_SALES_PERSON · AC-01 = SHARE · DT-68/HF-03/04 = CONTACT_VIEW · DT-45 = CONTACT_CREATE+ASSIGN · CA-AD-11 = CONTACT_CREATE · DT-27/62/65/64 = ATTACHMENT_VIEW/UPLOAD/DELETE/DOWNLOAD · DT-30, PD-01/05 = PRODUCT_ADD · DT-32 = PRODUCT_DELETE · DT-17/22 = SCHEDULE_APPOINTMENT/TASK_CREATE · DT-51 = WORKFLOWSTEP_CLOSE · DT-50 = WORKFLOWSTEP_REWORK · allowedActions ไม่มีมา = อนุญาต | `opportunity-allowed-actions.ts:19-55` |

**mock vs live**
- live: `composeRoutes` 36 ตัว (ลำดับ: pipelineSteps → historyStepGroup → assignees → attachments → contactHistory → stepTable → contactSave → salePersonOptions → productWrite → productOption → shares → saleTeam → salePerson → stepMove → workflowAction → close → header → … → detailV2 → boardMaster → scheduleWrite → scheduleOne → scheduleAssignee → scheduleList → … → mainSave → prospectStatusChange → prospectRoutes → activityRoutes → opportunityActionRoutes → forwardToOption) (`web/src/app/features/opportunity-detail/opportunity-detail.live.ts:176-212`)
- route ที่ตายแล้ว (ตอบว่าง) อยู่ใน `goneRoutes` (`opportunity-detail.live.ts:72-101`)
- mock: `opportunity-detail.mock.ts` สร้างกรณีพิเศษตาม n (n%9 = ไม่มี WF · n%11 = ไม่มีผู้รับผิดชอบ · n%13 = ไม่มีทีม · id 900-903 = 403/400/500/ว่าง) · ข้อความมี "[500]"/"#400" = บังคับ error · upload accept list คงที่ (`web/src/app/features/opportunity-detail/opportunity-detail.mock.ts:1-30`)

**หน้า JSF เดิมที่ตรงกัน**
- `jsf/lead_detail.xhtml` (7606 บรรทัด) · `jsf/components/lead_detail/{access_modal, add_product_modal, close_group_modal, close_lead_modal, history_filter_modal, next_group_modal, return_step_modal, sales_owner_modal, tag_modal}.xhtml` · `jsf/components/move_step_modal.xhtml` · `jsf/components/work_modal.xhtml` · `jsf/components/access_pop.xhtml` (มีไฟล์ — ไม่ได้อ่านเนื้อใน)

**ข้อสังเกต / ยังไม่ยืนยัน**
- tag สูงสุด 5 (live) vs 6 (UI/label) ขัดกัน
- ปุ่ม NEW ของความสนใจ (DT-08) — live ไม่ส่ง (รับแค่ HOT/WARM/COLD/INACTIVE)
- เอกสาร 4 ใน 5 ตัวของเมนูสร้างใบ "ยังไม่มีการทำงานต่อ" (`access-buttons.ts:147-151`)
- รายงานใบรับเงิน (rvreport) ยังเป็นข้อความ ไม่ใช่ PDF จริง (`opportunity-detail-view.ts:229-242`)
- ปิดใบด้วย content จากช่องบันทึกการติดต่อ = FAST-DEBT (`opportunity-close.live.ts`)
- step-move-options = "draft API" FAST-DEBT (`opportunity-step-move.live.ts`)
- `docs/integration/opportunity-detail.md` / `opportunity-detail-live.md` ยังอธิบาย `/leads` → ล้าสมัย

---

##### การติดต่อ (`activities`)

**Route / ไฟล์หลัก**
- route `crm/activities` (`web/src/app/app.routes.ts:45`) · registry `web/src/app/core/navigation/page-registry.json:475-502` (phase 2) · legacy `pages/activity.xhtml` + `work_modal.xhtml`
- ไฟล์: `activities.ts` · `activities-view.ts` · `activities.engine.ts` (3947) · `activities.html` (563) · `activities.live.ts` · `activities.mock.ts` · `activities.bff.ts` (= `export *` จาก `core/live/activities.live.parse.ts`) · core: `activities.live.ts`, `activities.live.parse.ts` (1055), `activities-summary.live.ts`

**สิทธิ์ที่ต้องมี**
- เข้าหน้า: `Pipeline_Opportunity_Contact_View` (`page-registry.json:475-502`) · ปุ่ม PL-CA-LS/FL/HP/HF ส่วนใหญ่ = role นี้ (`access-buttons.ts:1701-1732`)

**หน้าจอ / ส่วนประกอบ**

| ส่วน | รายละเอียด | ปุ่ม | อ้างอิง |
|---|---|---|---|
| แถบบน | dropdown ผลิตภัณฑ์ (pipeline) · สลับแถบสถิติ: สถานะความสนใจ (NEW/HOT/WARM/COLD) / WF Step (ปิดเมื่อไม่มี WF) | LS-02, LS-03, LS-06, LS-07 | `access-buttons.ts:187-190` |
| แท็บตาราง | A0 "แบ่งตามโอกาสขาย" · A1 "แบ่งตามขั้นตอน" (ซ่อนเมื่อไม่มี WF) | LS-08, LS-09 | `access-buttons.ts:191-192` · registry notes (Table A0/A1/Type B) |
| คอลัมน์ A0 | ติดต่อล่าสุด · ผู้ติดต่อ (= ผู้รับผิดชอบ) · ลูกค้า · ขั้นตอนปัจจุบัน · ตัวนับ 8 ช่องทาง (Note, LINE, FB, WhatsApp, Email, SMS, Call, Visit) · วันมอบหมาย · สถานะ | — | `web/src/app/core/live/activities-summary.live.ts:1-16` |
| เรียง | วันที่ล่าสุด/เก่าสุด · ชื่อลูกค้า ก-ฮ / ฮ-ก | LS-10..14 | `access-buttons.ts:193-197` |
| ค้นหา + ตัวกรอง | ชื่อ · วันติดต่อล่าสุด · วันมอบหมาย · กลุ่มขั้นตอน · สถานะความสนใจ · สวิตช์ดูที่ปิดแล้ว (SOLD/LOST) | LS-15, LS-16, LS-18, FL-01..05 | `access-buttons.ts:198-206` |
| แผงขวา | คลิกแถว → ข้อมูลลูกค้า + ประวัติการติดต่อ + นัดหมาย/งาน · ไปหน้าโอกาสขาย · เพิ่มการติดต่อ · กรองประวัติ | LS-21/22, HP-01..15, HF-01..04 | `access-buttons.ts:201-221` |
| modal เพิ่มการติดต่อ | ช่องทาง 8 ตัว · ข้อความ · เวลาอ้างอิง · บันทึก | AD-01..11 | `access-buttons.ts:222-231` |
| work modal | เพิ่ม/ดู/แก้นัดหมาย-งาน (ใช้ร่วมกับหน้า schedule) | HP-09/13 (ต้องมี View **และ** Add_Edit) | `access-buttons.ts:1963-1964` |

**ผู้ใช้ทำอะไรได้ + API ที่เรียก**

| การกระทำ | Page URL | Method + REST จริง | Backend | หมายเหตุ | อ้างอิง |
|---|---|---|---|---|---|
| โหลดผลิตภัณฑ์ | `GET ../board/movement-types` | `GET /prospects/options?sets=salesLines` | svc | `salesLineProducts` | `web/src/app/features/activities/activities.live.ts:10` · engine `:2373` |
| โหลดรายการ (A0) | `GET ../board/activity-list?viewMode=list&movementTypeId&…&page&perPage` | CA-G01 `GET /contact-activity-summaries?view=BY_OPPORTUNITY&include=CHILDREN,SUMMARY&opportunityConfigId&closed&page(1-based)&perPage&q&responsibleName&lastContactFrom/To&assignedFrom/To&activityGroupId&status` | svc | `closed=true` เฉพาะสวิตช์ดูปิด · `q` ตัด 1-50 ตัวอักษร · `sort` **ยังไม่ส่ง** (FAST-DEBT: เรียงตามชื่อ 403 บน DEV) · ทีมขายไม่ส่ง · SINGLE ใช้ view BY_STEP_GROUP และส่งขั้นตอนเป็น `activityId` | `core/live/activities.live.ts:101-180` · engine `:2210-2215` |
| โหลดแท็บ A1 | `…&groupBy=group` (ครั้งแรกที่เปิดแท็บ) | CA-G01 `view=BY_STEP_GROUP&include=SUMMARY` | svc | — | `core/live/activities.live.ts:108-112` · engine `:2198-2209` |
| เปิดแผงขวา | `GET ../board/activity-detail?id&wfsId&txNo&all&activityGroupId` | `GET /opportunities/{id}?sections=HEADER,STEPS` (`fetchOpportunityLead`) · ถ้าส่งกลุ่มแล้วใช้ไม่ได้ ลองใหม่ไม่ส่งกลุ่ม | svc | ไม่ใช่ 200 → ส่ง status/body ต่อ (popup แสดง `error.message`) | `core/live/activities.live.ts:191-192` · `:229-240` · `activities.live.parse.ts:1008-1018` |
| ตาราง นัดหมาย/งาน ในแผง | `GET ../board/activity-schedules?id[&type=appointment\|task]` | OP06 `GET /opportunities/{id}/appointments\|tasks?closed=false` | svc | หลังบันทึก work modal ถามเฉพาะชนิดที่เปลี่ยน | `core/live/activities.live.ts:242-252` · engine `:2053` · `:2064-2076` |
| ประวัติการติดต่อในแผง | `GET ../board/lead/contact-activities?…` · ลบ `DELETE …?leadId&id` | OP04 · `DELETE …/contact-activities/{id}` | svc | กติกาลบ 15 นาที เหมือน detail | engine `:1444` · `:1667-1717` |
| ตัวกรองประวัติ | `GET ../board/activity-groups?movementTypeId` · `GET ../board/activity-steps?leadId&activityGroupId` · `GET ../board/employees` | จาก pipelines ใน session (OP07) · employees = OP07 responsibleFilter | svc/session | `/board/master/activity-groups` = กลุ่มของ pipeline (MULTIPLE) หรือขั้นตอน (SINGLE) | `features/activities/activities.live.ts:36-59` · engine `:1550-1577` |
| เพิ่มการติดต่อ | `POST ../board/contact-activities {leadId, channel, content, procedureId, procedureGroupId?, move?, version?, workRecordDate?}` | OP14 (+OP15 ถ้า move) | svc | `workRecordDate` = ค่า input + ":00" · ช่องว่าง = null | engine `:3890-3927` |
| work modal | `../board/schedule/add` · `edit` · `status` · `one` · `assignees` · `lead` | OP26/27/28/25/09 · OP03 | svc | ดูหัวข้อ work modal | engine `:3595-3684` |
| จำตัวกรอง | `../board/detail-filter-state` | sessionStorage | client | `sessionFilterStore('activities', username)` | `activities-view.ts:115` · engine `:1496-1509` |

**การคำนวณ / ตรวจค่าฝั่ง client**

| เรื่อง | กติกา | อ้างอิง |
|---|---|---|
| perPage | ค่าเริ่ม 20 · สูงสุด 200 · แถวรวมสูงสุด 1000 (`maxRows`) | `activities.live.parse.ts:453-456` · `:869-870` |
| แถวซ้ำตอนต่อหน้า | key = `id\|step_group\|current_step` | engine `:2216-2221` |
| ตัวนับช่องทาง | อ่านจาก field ของ item (`visitCount` …) หรือ `summary` (ตามชื่อ) หรือ `activity.summary` (ตามชื่อ หรือตามลำดับคอลัมน์) · แต่ละช่องใช้ค่ามากกว่า | `activities-summary.live.ts:48-81` |
| map ช่องทาง → คอลัมน์ | LINE/ไลน์ → line · WHATSAPP · FACEBOOK/FB/เฟซ → fb · MAIL/อีเมล → email · SMS · CALL/PHONE/โทร → call · VISIT/เยี่ยม → visit · อื่น = note | `activities.live.parse.ts:269-279` |
| ป้ายสถานะ | `leadStatus` (ACTIVE → ใช้ `activeStatus`) · ว่าง = NEW | `activities.live.parse.ts:288-292` |
| สรุปสถานะ | total / new / success(closeSuccess) / lost(closeLoss) / inactive / active(hot, warm, cold) | `activities.live.parse.ts:294-310` |
| วันที่ | ISO → dd/mm/yyyy · เวลา 12 ชม. AM/PM · เวลาจาก service แปลงเป็นเวลาไทย (+07) ก่อนตัดวัน | `activities.live.parse.ts:281-340` · `activities-summary.live.ts:83-84` |
| ผู้ติดต่อของแถว | `responsible` ของ item → ของ opportunity → ลูกคนแรกที่มี | `activities-summary.live.ts:86-94` |
| กลุ่มขั้นตอนของแถว (MULTIPLE) | `activityGroup.name` → ชื่อจาก pipeline ตาม id → ว่าง (ไม่ fallback เป็นชื่อขั้นตอน) | `activities.live.parse.ts:834-848` |
| events ต่อกลุ่ม (แผง) | นับการติดต่อต่อกลุ่มต่อช่องทาง ข้าม system/forward_note · ชื่อกลุ่ม fallback "การติดต่อ" | `activities.live.parse.ts:1071-1111` |
| งานเสร็จ | `completed=true` หรือ status success/done/completed · ไม่มีเวลา/ทั้งวัน = "ทั้งวัน" | `activities.live.parse.ts:935-983` |

**สิทธิ์ / role ที่เช็คในหน้า**
- `can('Pipeline_Opportunity_Contact_Activity_Delete')` → ไอคอนลบ (engine `:1669`)
- `can('Pipeline_Schedule_Appointment_Add_Edit,Pipeline_Schedule_Task_Add_Edit')` OR `CRM_Schedule_Create_Sup` → สร้างนัดหมาย/งาน · View/Edit ของ schedule (engine `:2446-2451`)
- template: `can('Pipeline_Opportunity_Contact_Activity_Create')`, `access('PL-CA-*')`, `access('PL-OP-HF-03/04')` (`activities.html`)
- HP-09 / HP-13 ต้องมีทั้ง View และ Add_Edit (`access-buttons.ts:1963-1964`)

**mock vs live**
- live: `composeRoutes(salesLineProducts, pipelineStepOptions, historyStepGroupRoutes, noFilterLists, saleTeamRoutes, opportunityContactHistoryRoutes, opportunityContactSaveRoutes, activityRoutes, boardMasterRoutes, scheduleWriteRoutes, scheduleOneRoutes, scheduleAssigneeRoutes, opportunityDetailV2Routes, opportunityV2Routes, opportunitiesRoutes, prospectRoutes)` (`features/activities/activities.live.ts:70-73`)
- `/board/tags`, `/board/sale-groups`, `/board/provinces` ตอบ `[]` (service เดิม 404) (`features/activities/activities.live.ts:61-67`)
- `/leads/{id}/contact-history` หายจาก service → ตอบ 404 เสมอ (QA OTH-34) (`core/live/activities.live.ts:189-190`)
- servlet ที่ไม่ port: `ContactActivitiesListServlet`, `ScheduleStatusServlet` เดิม (`core/live/activities.live.ts:21-24`)
- mock: `activities.mock.ts` เล่นเป็น REST + ใช้ parser ตัวเดียวกับ live · input พิเศษ "~500", "~fail", ผลิตภัณฑ์ "ผลิตภัณฑ์จำกัดสิทธิ์" = 403 (`features/activities/activities.mock.ts:1-28`)

**หน้า JSF เดิมที่ตรงกัน**
- `jsf/activity.xhtml` (2691 บรรทัด) + `jsf/components/work_modal.xhtml` (ไม่ได้อ่านเนื้อใน)

**ข้อสังเกต / ยังไม่ยืนยัน**
- CA-G01 response "★ A GUESS" ยังไม่เห็นคำตอบจริง (`core/live/activities.live.ts:106`) · `activity.summary` shape ยังไม่เห็น (`activities-summary.live.ts:16`)
- `activityId` ของ CA-G01 สำหรับ SINGLE ยังไม่ยืนยัน (`core/live/activities.live.ts:132`)
- `/board/districts`, `/board/prospect-list` ที่ engine เรียก (`:1820`, `:1868`) — `prospectRoutes` ตอบ prospect-list · districts ไม่มี route ชัดในชุดนี้ (ยังไม่ยืนยัน → อาจ 404)
- `docs/integration/activities-live.md` / `activities.md` เขียนตามยุค `/contact-activities` + `/leads/{id}` (phase B, 2026-10) → ล้าสมัย

---

##### ปฏิทินงาน (`schedule`) + work modal

**Route / ไฟล์หลัก**
- route `crm/schedule` (`web/src/app/app.routes.ts:53`) · query `?source=opportunity|lead` (ไม่มี/ผิด → แก้ URL เป็น `opportunity`) · เปลี่ยน source หรือภาษา = สร้าง component ใหม่ (`web/src/app/features/schedule/schedule.ts:17-65` · `schedule-source.ts:1-10`)
- registry `web/src/app/core/navigation/page-registry.json:503-529` · legacy `pages/schedule.xhtml`
- ไฟล์: `schedule.ts` · `schedule-view.ts` · `schedule.engine.ts` (3719) · `schedule.html` (480) · `schedule.live.ts` · `schedule.mock.ts` · `schedule-backend.ts` · `schedule-source.ts` · core: `schedule-fetch.live.ts`, `schedule-write.live.ts`, `schedule-assignees.live.ts`, `schedule-customer.live.ts`, `schedule-pipelines.live.ts`

**สิทธิ์ที่ต้องมี**
- เข้าหน้า: `Pipeline_Schedule_Appointment_View` OR `Pipeline_Schedule_Task_View` (`page-registry.json:503-529`)
- live: ไม่มี pipeline ใดเลย → แสดง "ไม่มีสิทธิ์" ไม่เริ่ม engine (`schedule.live.ts:56-57` · `schedule-view.ts:82-85` · `:115-124`)

**หน้าจอ / ส่วนประกอบ**

| ส่วน | รายละเอียด | ปุ่ม | อ้างอิง |
|---|---|---|---|
| แถบบน | source (โอกาสขาย / Lead) · dropdown ผลิตภัณฑ์ (= pipeline, ซ่อนเมื่อ lead) · dropdown กลุ่มขั้นตอน (เฉพาะ MULTIPLE, ซ่อนเมื่อ lead) | MN-01..07 | `access-buttons.ts:233-239` |
| 3 มุมมอง | Calendar · Board · List | MN-08..10 | `access-buttons.ts:240-242` |
| Calendar | รายปี / รายเดือน / รายสัปดาห์ / รายวัน · ปุ่มวันนี้ · กระโดดวัน · ติ๊กแสดงนัดหมาย/งาน (สัปดาห์/วัน) · "อีก n รายการ" popover | CL-01..18, YR-01..03, PO-01/03 | `access-buttons.ts:249-268` |
| Board | 2 บอร์ด (นัดหมายซ้าย · งานขวา บนจอ ≥1024px) คอลัมน์ = สถานะ · ลากการ์ด = เปลี่ยนสถานะ · ⋮ เมนู (แก้ไข · ไปหน้าโอกาสขาย) | BD-01..12, KB-01..04 | `access-buttons.ts:269-292` |
| List | ตาราง (โหลดเพิ่มเมื่อเลื่อน) · หัวมีตัวนับต่อสถานะ | LT-01..10 | `access-buttons.ts:280-288` |
| เรียง | วันที่ล่าสุด/เก่าสุด · ลำดับขั้นตอน ↑↓ · สถานะ (Board/List เท่านั้น) | MN-11..16 | `access-buttons.ts:243-248` |
| ตัวกรอง | ทีมขาย (ซ่อนเมื่อ lead) · ผู้รับผิดชอบ · สถานะนัดหมาย · สถานะงาน | FL-01/03/04 | `access-buttons.ts:293-295` |
| work modal เพิ่ม | ค้นลูกค้า (ถ้าเปิดจากปฏิทิน) + กรองทีม/ผู้รับผิดชอบ · ผู้รับผิดชอบ · วันที่ · เวลา/ทั้งวัน · หัวข้อ · รายละเอียด · สถานะ | AD-01..13 | `access-buttons.ts:296-306` |
| work modal ดู/แก้ | ดู + เปลี่ยนสถานะ · ✏️ สลับเป็นแก้ไข · ไปหน้าโอกาสขาย | ED-01..12 | `access-buttons.ts:307-316` |

**สถานะ**

| ชนิด | ค่า (page) | API | อ้างอิง |
|---|---|---|---|
| นัดหมาย | `scheduled` · `re-schedule` · `success` · `cancel` | `SCHEDULED` · `RE_SCHEDULE` · `SUCCESS` · `CANCEL` (ตัวใหญ่ `-`→`_`) | `schedule.engine.ts:964` · `:2511-2516` · `schedule-write.live.ts:30` |
| งาน | `doing` · `success` · `cancel` | `DOING` · … | `schedule.engine.ts:965` · `:2517-2521` |
| ปิดจบ | `success` / `cancel` = แก้ไม่ได้ ลากไม่ได้ | — | `schedule.engine.ts:797` · `:2522-2527` |
| ป้าย board | appt มี `pending` / `doing` ใน label map ด้วย (ไม่อยู่ในลำดับคอลัมน์) | — | `schedule.engine.ts:791-792` |

**ผู้ใช้ทำอะไรได้ + API ที่เรียก**

| การกระทำ | Page URL | Method + REST จริง | Backend | หมายเหตุ | อ้างอิง |
|---|---|---|---|---|---|
| โหลดผลิตภัณฑ์ | `GET /board/master/movement-types?type=LD` | OP07 pipelines (session ก่อน) | svc | `{id, name, usesWorkflowStep}` ตัวแรก = ค่าเริ่ม | `schedule-pipelines.live.ts:36-41` · engine `:114` |
| กลุ่มขั้นตอน | `GET ../board/master/activity-groups?movementTypeId` | pipelines ใน session | session | SINGLE → ส่งต่อ route ถัดไป (ไม่มีกลุ่ม) | `schedule-pipelines.live.ts:42-49` · engine `:2636` |
| ทีมขาย (ตัวกรอง) | `GET /board/sale-groups` | OP07 saleGroups | svc | id → `saleGroupId` ของ OP24 | `schedule-pipelines.live.ts:26-30` · `:50` |
| ผู้รับผิดชอบ (ตัวกรอง/modal) | `GET /board/employees` · `GET ../board/schedule/assignees` | OP09 `GET /schedules/form-options?sets=assignees` (โหลดตอน `initial()` เก็บ session) | svc | `/board/employees` ของหน้านี้ = รายการเดียวกัน | `schedule.live.ts:43-62` · `schedule-assignees.live.ts:18-31` |
| ปฏิทิน เดือน/สัปดาห์/วัน | `GET /board/schedule/fetch?viewMode=month\|week\|day&dateFrom&dateTo[&movementTypeId&activityGroupId&serviceId&assignToId&appointmentStatus&taskStatus&search&source]` | OP24 ×2 (ขนาน) `GET /schedules/{appointments\|tasks}?view=CALENDAR&dateFrom&dateTo&opportunityConfigId&activityGroupId(MULTIPLE)&saleGroupId&assigneeId&status&q&source` | svc | ≤62 วัน · รวมผล 2 ชนิด · `truncated` | `schedule-fetch.live.ts:6` · `:197-205` · engine `:354-398` |
| ปฏิทินรายปี | `…viewMode=year&dateFrom=Y-01-01&dateTo=Y-12-31` | `GET /schedules/{kind}/summary?groupBy=DATE&dateFrom&dateTo` ×2 | svc | คืนเฉพาะวันที่ count>0 · unique · เรียง | `schedule-fetch.live.ts:207-215` · engine `:401-419` |
| Board | `…viewMode=board&sort&page&perPage[&type&appointmentStatus\|taskStatus]` | `GET /schedules/{kind}?view=BOARD&perColumn(≤50)` · โหลดเพิ่ม 1 คอลัมน์ = `column=<status>&columnOffset=(page-1)*perPage` | svc | perPage 20 ต่อคอลัมน์ · "มีหน้าต่อ" = หน้าเต็ม | `schedule-fetch.live.ts:246-265` · engine `:992-1001` |
| List | `…viewMode=list&sort&page&perPage` | `GET /schedules/{kind}?view=LIST&page&perPage(≤100)` + หน้า 1: `…/summary?groupBy=STATUS&dateFrom=<ปีนี้>-01-01&dateTo=<ปีนี้>-12-31` | svc | `sort` ถูกละเลย (API เรียงใหม่→เก่าอย่างเดียว FAST-DEBT) · ตัวนับหัวใช้ปีปัจจุบัน อาจไม่ตรงตาราง (FAST-DEBT) | `schedule-fetch.live.ts:267-297` · engine `:1353` |
| ลากการ์ด board | `POST /board/schedule/status {type, id, status, version, newDate?, newTime?, allDay?}` | OP28 `POST /schedules/{kind}/{id}/status {status, version, newDate, newTime(HH:mm:ss)}` + Idempotency-Key | svc | optimistic ย้ายการ์ดก่อน → สำเร็จ resync เงียบ / ล้ม alert + โหลดใหม่ · วางที่ "เลื่อนนัด" ส่งวัน/เวลาเดิมเป็นวันใหม่ · allDay ไม่ส่ง newTime | `schedule.engine.ts:1153-1190` · `schedule-write.live.ts:106-120` |
| เปิดรายการเพื่อแก้ | `GET ../board/schedule/one?type&id` | OP25 `GET /schedules/{kind}/{id}` | svc | ได้ `version` ล่าสุด | engine `:2667` · `:2829` · `schedule-fetch.live.ts:306-315` |
| เพิ่มนัดหมาย/งาน | `POST ../board/schedule/add {leadId, taskAssigneeId, subject, detail, date, time, type, status, allDay, remark, procedureGroupId?, workflowStepId?, movementTypeId?, activityGroupId?}` | OP26 `POST /schedules/{appointments\|tasks} {opportunityId \| leadId(source=lead), topic, detail, appointmentDate, appointmentTime(HH:mm), allDay, assigneeEmployeeId?, activityGroupId?(ไม่ใช่ SINGLE), workflowStepId?}` + Idempotency-Key | svc | **ไม่ส่ง status / remark** (FAST-DEBT) · ไม่มี leadId = 400 | `schedule-write.live.ts:47-83` · engine (activities) `:3620-3635` |
| แก้นัดหมาย/งาน | `PATCH ../board/schedule/edit {id, type, version, taskAssigneeId, subject, detail, date, time, status, allDay}` | OP27 `PATCH /schedules/{kind}/{id} {version, topic, detail, appointmentDate, appointmentTime\|null, allDay, assigneeEmployeeId?}` | svc | ไม่ส่ง status (ไปทาง OP28) · body ของ task เดาเอง (FAST-DEBT) | `schedule-write.live.ts:122-154` |
| เปลี่ยนสถานะใน popup ดู | `POST ../board/schedule/status` | OP28 | svc | สถานะเท่าเดิม (ยกเว้น re-schedule) = ปิด popup ไม่ยิง | engine `:3561-3574` |
| ค้นลูกค้าใน modal | `GET /board/leads?viewMode=list&search&page&perPage=20` | source=opportunity: `GET /opportunities?…&q` · source=lead: `GET /leads?q(≤100)&page&perPage&sort=-createdAt&statuses=NEW,CONTACTING,INACTIVE[&responsibleEmployeeId]` | svc | หน่วง 1 วิหลังหยุดพิมพ์ · ว่างไม่ยิง · เลื่อนถึงท้าย = หน้าถัดไป | `schedule-customer.live.ts:1-92` · engine `:2905-2937` |
| ไปหน้าโอกาสขาย | `lead_detail.face?…param_lead_id&activityGroupId` → `/crm/opportunities/:id` | — | — | แสดงเมื่อมี `leadId` (= `opportunity.canOpen !== false`) + `Pipeline_Opportunity_View` | `schedule-fetch.live.ts:155-156` · `schedule.engine.ts:134` |
| จำตัวกรอง | `POST /board/schedule-filter-state` (beacon) · `initial()` | sessionStorage key `schedule-<source>` ต่อ user | client | state = `{movementTypeId, activityGroupId, calView, calYear, calMonth, calDay, tab, filter{saleGroup, owner, appt[], task[], apptAll, taskAll}, listSort, search}` | `core/live/activities.live.ts:262-319` · `schedule-backend.ts:33-38` · `schedule-view.ts:101` |

**การคำนวณ / ตรวจค่าฝั่ง client**

| เรื่อง | กติกา | อ้างอิง |
|---|---|---|
| ช่วงวันที่ | เดือน = วันที่ 1 ถึงวันสุดท้ายของเดือน · สัปดาห์ = อาทิตย์ → เสาร์ · วัน = วันเดียว · ปี = 1 ม.ค.-31 ธ.ค. | `schedule.engine.ts:376-402` |
| เพดาน API | CALENDAR ≤62 วัน · summary ≤366 วัน · BOARD perColumn ≤50 · LIST perPage ≤100 · ค้นหา 1-50 ตัวอักษร | `schedule-fetch.live.ts:6-9` · `:39-41` · `:279` |
| ตัวกรองสถานะ | ติ๊กบางส่วนเท่านั้นที่ส่ง (ติ๊กหมด/ไม่ติ๊ก = ไม่ส่ง) · คั่น comma | `schedule.engine.ts:338-351` |
| source | `lead` → ไม่ส่ง opportunityConfigId/saleGroupId (OP24 ตอบ 400) · `OPPORTUNITY` ยังไม่ส่ง (`SEND_OPPORTUNITY_SOURCE=false` รอ DEV) | `schedule-fetch.live.ts:45-51` · `:67-73` |
| kind ที่ถูกปฏิเสธ | 403 ของชนิดใด = ส่วนนั้นว่าง ไม่ error ทั้งหน้า | `schedule-fetch.live.ts:14` · `:181-186` |
| สีกลุ่มขั้นตอน | palette ตามจำนวนกลุ่ม (1-12) | `schedule.engine.ts:191-209` |
| validation work modal | ต้องเลือกลูกค้า (เปิดจากปฏิทิน) · ต้องมีวันที่ · หัวข้อ + รายละเอียดบังคับทั้งเพิ่มและแก้ · ทั้งวัน = ไม่มีเวลา (ปิดทั้งวัน = เวลาเริ่ม 09:30) · ผู้รับผิดชอบต้องเป็น id ตัวเลข/uuid | engine (activities) `:3599-3615` · `schedule.engine.ts:2900-2903` |
| recurrence | **ไม่มี** (grep `recur\|repeat\|ทำซ้ำ` ใน schedule.engine / schedule.html ไม่พบ) | — |

**ใครถูกมอบหมายได้ (owner dropdown)**
- รายชื่อ = OP09 `assignees` (`schedule-assignees.live.ts:1-26`)
- เลือกคนอื่นได้เมื่อ `access('PL-SC-AD-11')` (เพิ่ม) / `access('PL-SC-ED-11')` (แก้) **และ** `can('Pipeline_Schedule_Appointment_Add_Edit_For_Other')` หรือ `…Task_Add_Edit_For_Other` ตามชนิด · ไม่มี = แสดงข้อความชื่อผู้รับผิดชอบของใบ เปลี่ยนไม่ได้ (`schedule.engine.ts:3281-3289`)
- เลือกลูกค้าแล้ว ใส่ผู้รับผิดชอบของใบเป็นค่าเริ่ม (`access-buttons.ts:303`)

**สิทธิ์ / role ที่เช็คในหน้า**

| ตัวเช็ค | ผล | อ้างอิง |
|---|---|---|
| `can('Pipeline_Schedule_Appointment_Add_Edit,Pipeline_Schedule_Task_Add_Edit')` | ปุ่ม + ทุกจุด (ไม่มี = ซ่อน) | `schedule.engine.ts:125-143` |
| `LD2_CAN_SCHEDULE_EDIT = true` | ไม่เช็ค role ตรง · ใช้ access code แทน | `schedule.engine.ts:131` |
| `can('Pipeline_Opportunity_View')` | ลิงก์ "ไปหน้าโอกาสขาย" | `schedule.engine.ts:134` |
| `access('PL-SC-CL-10' / 'CL-11')` | แสดงนัดหมาย / งาน ในปฏิทิน | `schedule.engine.ts:172-173` |
| `access('PL-SC-BD-08' / 'BD-12')` | ลากการ์ดนัดหมาย / งาน | `schedule.engine.ts:856` · `:913` · `:1155` |
| `access('PL-SC-ED-12' / 'ED-07' / 'ED-03')` | ปุ่มบันทึกแก้ / บันทึกสถานะ / ✏️ | `schedule.engine.ts:2893` · `:3555` · `:3594-3596` |
| `access('PL-LD-MN-20','PL-LD-DT-01')` | ไปหน้า Lead (source=lead) | `schedule.engine.ts:2124` · `:2749` |
| ปุ่ม SC ทั้งหมด → role | View ×2 สำหรับดู · Add_Edit สำหรับ BD-05/07/08/09/11/12, LT-05/06/08/09, KB-01/03, AD, ED · For_Other: AD-11, ED-11 · Opportunity_View: KB-02/04, ED-05 | `access-buttons.ts:1771-1952` |

**mock vs live**
- live: `composeRoutes(schedulePipelineRoutes, scheduleFetchRoutes(source), scheduleRoutes(store), boardMasterRoutes, opportunityDetailV2Routes, customerSearchRoute(source), scheduleAssigneeRoutes, prospectRoutes)` · `/board/employees` ถูกดักตอบด้วย assignees (`schedule.live.ts:31-63`)
- mock: `schedule.mock.ts` ใช้ `core/mock/schedule-seed.ts` · ทำ filter/search/sort (date_desc|date_asc|order_asc|order_desc|status)/paging 20 จริง · subject "~fail" = 400 · มี config `noProducts, failCalendar, …` (`schedule.mock.ts:1-26`)
- comment ใน `schedule.ts:9-13` ยังพูดถึง `CRM_Schedule_Create`/`CRM_Schedule_Edit` แต่โค้ด engine ใช้ `Pipeline_Schedule_*` แล้ว

**หน้า JSF เดิมที่ตรงกัน**
- `jsf/schedule.xhtml` (3238 บรรทัด) + `jsf/components/work_modal.xhtml` (ไม่ได้อ่านเนื้อใน)

**ข้อสังเกต / ยังไม่ยืนยัน**
- `saleGroupId` ใน OP24 backend ยังไม่รับ → เลือกทีมแล้วอาจได้ 400 (FAST-DEBT) (`schedule-fetch.live.ts:91-94`)
- OP25 response shape อ่านจากแผน ไม่ใช่คำตอบจริง (`schedule-fetch.live.ts:304`) · OP28 body อ่านจากแผน (`schedule-write.live.ts:89`)
- ชื่อ field `workflowStepId` ตอนสร้างนัดหมายยังไม่ยืนยันกับ DEV (`schedule-write.live.ts:71`)
- Lead ที่สร้างนัดหมายได้ = NEW/CONTACTING/INACTIVE ตีความเอง (`schedule-customer.live.ts:21-26`)
- `docs/integration/schedule.md` เขียนยุค `GET /schedules?viewMode=` (หายไปแล้วตามคอมเมนต์ `schedule-fetch.live.ts:4`)

---

#### 2.3.5 core/mock ที่เกี่ยวข้อง

| ไฟล์ | ทำอะไร | อ้างอิง |
|---|---|---|
| `crm-seed.ts` | ชุดคน/โอกาสขายปลอม (deterministic) ทุกหน้าใช้ร่วม · วัน "วันนี้" ของ mock = 2026-10-20 · สถานะความสนใจ HOT/WARM/COLD/INACTIVE/NEW/LOST/SUCCESS | `web/src/app/core/mock/crm-seed.ts:1-17` · `:60` |
| `shared-db.ts` | ชั้นแก้ไขที่ทุก mock เห็นร่วม (upsert ตาม id) + wait list | `web/src/app/core/mock/shared-db.ts:1-9` · `:226` |
| `schedule-seed.ts` | นัดหมาย/งานปลอม จากชุดเดียวกับ activities (id `5_000_000 + n*10 + k`) + แถวพิเศษ (id 6_000_000+) | `web/src/app/core/mock/schedule-seed.ts:2-17` |
| `step-probability.ts` | probability ของขั้นตอนตามชื่อ · เข้า 100% = SUCCESS · 0% = LOST · สูตรเริ่มมีขั้นตอน 100% ตัวเดียว ("จดทะเบียนหลักประกัน") ไม่มี 0% (FAST-DEBT) | `web/src/app/core/mock/step-probability.ts:8-24` |
| `opportunity-create.ts` | กติกาสร้าง OPP จากลูกค้า: ลูกค้าในคิว = 409 · ไม่มี pipeline / ผู้รับผิดชอบไม่อยู่ในกลุ่มแรก / ไม่มีพนักงานขาย = 422 · เริ่ม NEW amount 0 กลุ่มแรก · เตือนถ้ามีใบเปิดอยู่ | `web/src/app/core/mock/opportunity-create.ts:1-48` |
| `activity-group-seed.ts` | สมาชิกกลุ่มขั้นตอน (mock ใช้ employee ตรง · จริงผูกตำแหน่ง FAST-DEBT) | `web/src/app/core/mock/activity-group-seed.ts:1-15` |
| `sharing-groups.sample.ts` | 3 กลุ่มแชร์ตัวอย่าง · ส่งสมาชิก 3 คนแรก + `memberCount` | `web/src/app/core/mock/sharing-groups.sample.ts:29-51` |

#### 2.3.6 เอกสาร integration เทียบกับโค้ด

| เอกสาร | สถานะ |
|---|---|
| `docs/integration/opportunities.md` · `opportunities-live.md` | อธิบาย `/leads` ของ triplesale-service · โค้ดปัจจุบันใช้ `/opportunities/*` ของ triplesales-api → ล้าสมัย |
| `docs/integration/opportunity-detail.md` · `opportunity-detail-live.md` | เหมือนกัน (phase A/B ต.ค. 2026) → ล้าสมัย |
| `docs/integration/activities.md` · `activities-live.md` | อธิบาย `/contact-activities` + `/leads/{id}` · ตอนนี้ CA-G01 `/contact-activity-summaries` + `/opportunities/{id}` → ล้าสมัย |
| `docs/integration/schedule.md` | อธิบาย `GET /schedules?viewMode=` · ตอนนี้ OP24 แยก 2 endpoint → ล้าสมัย |
| `page-registry.json` (apis) | ยังเป็น page URL `/board/...` เดิม (ใช้เป็นสัญญาของหน้าได้ ไม่ใช่ REST) |

---

### 2.4 Dashboard · DrillDown · Report · Forecast

> อ่านโค้ดแบบอ่านอย่างเดียว · 18/12/2026 · repo `web/` = `C:\git\triple_sales_web`
> ขอบเขต: `features/sales-dashboard` (route `/dashboard`) · `features/dashboard` (port เก่า ไม่มี route) · `features/drilldown` · `features/report` · `features/forecast` · core ที่เกี่ยว (`core/live/dashboard-api.live.ts`, `core/live/reports.live.ts`, `core/mock/workbook-*.ts`, `core/mockup/*`)
> คำย่อ backend: **svc** = triplesales-api `{api.service}` (`/api/v1` บน dev-tps/live · `/tps-api/api/v1` บน docker/prod) · **dash** = `{api.dashboard}` = `/dashboard-triplesale-service/api/v1` (O2O เดิม) · **mockup** = `/mockup-api` (เซิร์ฟเวอร์ไฟล์ในเครื่อง)

#### 2.4.0 พื้นฐานร่วม (ใช้ทุกโมดูลในไฟล์นี้)

- base URL ต่อ env: `web/config/prod/app-config.json:4` `service = /tps-api/api/v1` · `:5` `dashboard = /dashboard-triplesale-service/api/v1` · `mock` true เฉพาะ `web/config/dev/app-config.json:12` (dev-tps / docker / live / prod = false: `web/config/dev-tps/app-config.json:18`, `web/config/docker/app-config.json:20`, `web/config/live/app-config.json:19`, `web/config/prod/app-config.json:11`)
- nginx docker: `/tps-api/` → triplesales-api (`web/docker/nginx.conf:67-77`) · `/dashboard-triplesale-service/` → host UAT O2O เดิม (`web/docker/nginx.conf:79-88`) · `/mockup-api/` ตอบ 404 ตั้งแต่ 15/12/2026 เพราะ "เมนู mockup ทั้งหมด (Forecast / Smart Doc / รายงาน / ตั้งค่า) ถูกลบแล้ว" (`web/docker/nginx.conf:105-107`)
- "live backend" แบบ servlet-ในเบราว์เซอร์: หน้า port จาก Java ยังยิง URL servlet เดิม (`/board/...`, `/report-pdf`, `/dashboard/chart-single`) แล้ว `*.live.ts` ตอบเองโดยเรียก REST · `service()` ต่อ `${serviceApi}/path` (`web/src/app/core/live/rest.ts:97-114`) · `get` (`:119-120`) · แกะซอง `result` (`:136-141`) · query ที่ว่าง/null ไม่ส่ง (`:60-72`) · route ที่ไม่มีคนตอบ = 404 `no live route for <path>` (`web/src/app/core/live/rest.ts:235-246`)
- `serviceApi` = `api.service`, `dashboardApi` = `api.dashboard` (`web/src/app/core/live/rest-deps.ts:61-62`)
- ทุก call ไป svc / dash มี Bearer + `X-Expected-Company` (`web/src/app/core/http/interceptors.ts:87-127`)
- สิทธิ์หน้า (page guard): `MODULE_DASHBOARD` (dashboard) · `MODULE_REPORT` (report, drilldown) · `FORECAST_VIEW` (forecast) (`web/src/app/core/navigation/page-registry.json:596-670`, `:778-801`) · ค่าคงที่ `web/src/app/core/permissions/roles.ts:69`, `:80`, `:82`

---

##### Sales Dashboard (`features/sales-dashboard`)

- **Route / ไฟล์หลัก**: `/dashboard` → `web/src/app/features/sales-dashboard/sales-dashboard.ts` (ออกแบบใหม่ 17/11/2026 แทน port 1:1 `features/dashboard` · `web/src/app/app.routes.ts:37-38`) · template `sales-dashboard.html` · API `sales-dashboard.api.ts` · ผังการ์ด `dashboard-layout.ts` · งวด `dash-period.ts` · รูปแบบตัวเลข `dash-format.ts` · ตัวแปลงคำตอบ `sales-dashboard.widget-view*.ts` · ตัววาด live `tabs/live-tab.ts` (+ `live-cards.ts`, `live-deals.ts`, `live-team.ts`, `live-activity.ts`) · drill `sales-dashboard.drill.ts` + `sales-dashboard.rows.ts` + `widgets/rows-dialog.ts`
- **สิทธิ์ที่ต้องมี**: เข้าหน้า = `MODULE_DASHBOARD` (`web/src/app/core/navigation/page-registry.json:645-670`) · ต่อการ์ด = `DASHBOARD_*` (เฉพาะเมื่อธง `dashboardCardPermission` เปิด — ดูหัวข้อสิทธิ์ข้างล่าง) · ฝั่ง API การ์ดที่ไม่มีรหัสของตัวเองตรวจ `DASHBOARD_VIEW` (`web/src/app/features/sales-dashboard/dashboard-card-permission.ts:19-61` คอมเมนต์ท้ายตาราง)

###### หน้าจอ / ส่วนประกอบ

| หน้าจอ / คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| แถบตัวกรองบน | ช่วงวันที่ 2 ช่อง `dd/mm/yyyy` · Pipeline · พนักงาน (ผู้รับผิดชอบ) · ปุ่ม "ปรับแดชบอร์ด" (+จำนวนการ์ดที่เพิ่ม) | `web/src/app/features/sales-dashboard/sales-dashboard.html:7-98` |
| ตัวกรอง popup (แหล่งที่มา / กลุ่ม / ประเทศ / สาขา) | มีเฉพาะ mock · live ซ่อนทั้ง 4 ตัว | `sales-dashboard.html:99-181` · `sales-dashboard.ts:87` |
| แท็บ | ภาพรวม · Lead · Pipeline · ทีม · กิจกรรม · แชท (live ซ่อนแชท) | `dashboard-layout.ts:29-37` · `sales-dashboard.ts:109` |
| เนื้อหาแท็บ live | `<ts-db-live-tab>` รับ tab / filter / layout / company / user / canSee | `sales-dashboard.html:204-218` · `tabs/live-tab.ts` |
| เนื้อหาแท็บ mock | lead-tab · pipeline-tab · team-tab · activity-tab · chat-tab + ภาพรวม inline | `sales-dashboard.html:219+` · `tabs/*-tab.ts` |
| ลิ้นชักปรับผัง | ติ๊กเพิ่ม/ซ่อนการ์ดต่อแท็บ | `widgets/customize-drawer.ts` · `sales-dashboard.html:489` |
| popup รายการ (rows) | กดจุด/แท่ง/ไทล์ → ตารางรายการแบ่งหน้า | `widgets/rows-dialog.ts` · `sales-dashboard.rows.ts` |
| popup drill (mock) | drill ของข้อมูลจำลอง | `widgets/drill-dialog.ts` · `sales-dashboard.html:501` |

###### ผู้ใช้ทำอะไรได้
- เปลี่ยนช่วงวันที่ (ปัดเป็นเดือนเต็มด้วย `wholeMonths`: `sales-dashboard.ts:515-524`, `dash-period.ts:98-100`) · ค่าเริ่ม live = 1 ม.ค. ปีนี้ → สิ้นเดือนนี้ (`sales-dashboard.ts:97-104`) · ค่าเริ่ม mock = 2026-01-01..2026-12-31 (`sales-dashboard.mock.ts:106-115`)
- เลือก Pipeline (`''` = ทุก Pipeline) และพนักงาน (มาจาก `responsibleFilter`) · ส่งเข้า API เฉพาะการ์ดที่เกี่ยว (`sales-dashboard.ts:556-570`)
- บริษัท: ไม่มีตัวเลือกบนหน้า ใช้ `auth.session().branch.id` (`sales-dashboard.ts:205-208`) · เปลี่ยนบริษัทที่ shell → โหลดตัวเลือก Pipeline/พนักงานใหม่ + ล้างค่าที่เลือก (`sales-dashboard.ts:581-598`)
- ไม่มีตัวกรองทีมใน live (ยังไม่ยืนยันว่ามีแผน — popup ซ่อนหมด)
- สลับแท็บ (จำใน sessionStorage `ts.dashboard.tab`: `sales-dashboard.ts:115-123`)
- ปรับผังต่อผู้ใช้ต่อแท็บ: localStorage `ts.dashboard.layout.<user>.<tab>` · การ์ดตั้งต้นที่ซ่อนเก็บเป็น `-<id>` (`dashboard-layout.ts:507`, `:522-534`)
- การ์ด fc เลือกจำนวนงวด 1–3 (ปัจจุบัน / +1 / +2) จำใน `ts.dashboard.fcPeriods.<user>` (`dashboard-layout.ts:572-594` · `sales-dashboard.api.ts:273`)
- การ์ด perf เลือกกลุ่มขั้นตอนได้ (`tabs/live-tab.ts:1460-1465`)
- กดจุดบนกราฟ / ไทล์ → popup รายการ (ไม่มี export / print / ไปหน้าเอกสาร — grep ไม่เจอใน `widgets/rows-dialog.ts`) · เลือก perPage 20/50/100 (`sales-dashboard.rows.ts:38-40`)

###### API ที่เรียก

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `{svc}/dashboard/widgets/{widgetKey}?from&to[&salesOwnerId][&opportunityConfigId][&activityGroupId][&tagId][&periodCount]` | svc | ข้อมูล 1 การ์ด / 1 กลุ่มการ์ด | `sales-dashboard.api.ts:444-455`, `:235-243`, `:335-342` |
| GET | `{svc}/dashboard/widgets/{widgetKey}/rows?segmentKey&<query ของการ์ด>&page&perPage&sort` | svc | รายการของจุดที่กด | `sales-dashboard.api.ts:461-479` · `sales-dashboard.rows.ts:189-197` |
| GET | `{svc}/opportunities/filter-options?sets=pipelines,responsibleFilter` | svc | ตัวเลือก Pipeline + พนักงาน | `sales-dashboard.api.ts:487-497` (FAST-DEBT(PERM): ต้องมี `OPPORTUNITY_LIST` · 403 = ซ่อนตัวกรอง) |
| GET | `{svc}/me/permissions` | svc | รหัส `DASHBOARD_*` (ผ่าน PermissionService) | `web/src/app/core/permissions/permission.service.ts:12` · `sales-dashboard.ts:195-200` |

- **ไม่ใช้ dash backend** (`/dashboard-triplesale-service`) เลย — `get()` ใช้ `serviceApi` (`web/src/app/core/live/rest.ts:119-120`)
- query: `salesOwnerId` ส่งเฉพาะเป็น UUID · `opportunityConfigId` ส่งเฉพาะ UUID และการ์ดในกลุ่ม `PIPELINE_FILTER_KEYS` (pipe, big, stuck, rot, stconv, tis, close30, psrc, tban, kpi, pkpi, pflow, pins) (`sales-dashboard.api.ts:312-326`, `:335-342`) · ไม่ส่ง branch · `marketingChannelId` ห้ามส่ง (API ตอบ 400) (`:235-243`) · `periodCount` ส่งเมื่อ > 1 และไม่ส่งกับ `/rows` (`:292-297`)
- ชื่อการ์ดในผัง ≠ ชื่อ widget ของ API บางตัว: `branch→terr`, `pipeGroup→pipe`, `convMonth→conv`, `avgMonth→avgsz`, `cycRep→cyc` (`sales-dashboard.api.ts:207-214`) · กลุ่มการ์ด 1 กลุ่ม = 1 call: `kpi→kpi`, `lkpi→okpi`, `pkpi→pkpi`, `ttiles→ttile`, `ccards→ckpi` (`:220-226`, `tabs/live-tab.ts:259-266`)
- การ์ดที่ผู้ใช้ไม่มีสิทธิ์ ไม่ถูกเรียกเลย (`tabs/live-tab.ts:255-264`) · cache ผลต่อ query (รวมบริษัท) ในหน้า · เปลี่ยนตัวกรอง = เรียกใหม่ ทิ้งผลเก่า (`tabs/live-tab.ts:1741-1805`)
- `READY_KEYS = ['trend','kpi','src','fun','conv','unasg']` (`sales-dashboard.api.ts:23`) ดูเก่ากว่าที่หน้าเรียกจริง (ยังไม่ยืนยันว่ายังใช้กั้นอะไร)

**รูปคำตอบที่หน้าอ่าน** (`sales-dashboard.api.ts:56-82`): `widgetKey`, `chartType` (LINE/BAR/STACKED_BAR/DONUT/FUNNEL/KPI/TABLE/null), `period`, `appliedFilters`, `labels`, `series`, `tiles{key,value,unit,compareValue,spark,status}`, `items{key,label{id,name},value,extra,status}`, `maskedFields`, `availability` (AVAILABLE/NOT_READY/HIDDEN), `notReadyReason` (WAITING_CHAT_API/WAITING_SALES_TARGET/WAITING_COLUMN_CONFIRM/NO_SOURCE_DATA/IN_DEVELOPMENT), `extra` (`currency`, `periods`, `comparePeriod`, `needsGroup` …) · ค่า `status` ต่อค่า: READY / CLOSE_DATE_PENDING / SOURCE_UNDEFINED / DEFERRED (`:30`)

**สถานะการ์ด** (`sales-dashboard.api.ts:100-190`): 200+NOT_READY → "ยังไม่พร้อม" · HIDDEN → ซ่อนแบบ masked · 403 → forbidden (ช่องว่างในผัง `tabs/live-tab.ts:1341-1348`) · 404 → notReady NOT_FOUND · 4xx อื่น (ไม่ใช่ 401) → notReady + code · อื่น ๆ → error · การ์ดเงินล้วน (goal/attain/ttgt/fc) ถ้าเงินถูกปิด = ซ่อน (`:117-139`)

###### การ์ดทั้งหมดต่อแท็บ (ผัง `dashboard-layout.ts` · รหัสสิทธิ์ `dashboard-card-permission.ts:19-61`)

ตัวหนา = แสดงตั้งต้น · ที่เหลือ = เพิ่มได้จากลิ้นชัก · ไม่มีรหัส = แสดงเสมอ (API ตรวจ `DASHBOARD_VIEW`)

| แท็บ | กลุ่ม (frame) | การ์ด → API key | รหัสสิทธิ์ | แสดงอะไร / คำนวณในหน้า | อ้างอิง |
|---|---|---|---|---|---|
| ภาพรวม | kpi (การ์ดตัวเลข) | **rev, won, win, pipe, lead** + avg, cyc, conv → `kpi` | `DASHBOARD_KEYMETRICS` | tile `CLOSED_SALES/WON_DEALS/WIN_RATE/OPEN_DEAL_AMOUNT/NEW_LEADS/AVG_DEAL_SIZE/AVG_CLOSE_DAYS/LEAD_TO_SALE_RATE` · Δ เทียบ `compareValue` · pipe ไม่มี Δ · cyc ลดลง = ดี | `sales-dashboard.widget-view.ts:18-57` · `dashboard-layout.ts:54-119` |
| ภาพรวม | sales | **closed** + qtr, rsrc | closed=`DASHBOARD_MONTHLYCLOSEDSALES` | closed: แท่งรายเดือน + chip ยอด/จำนวน · qtr: แท่งรายไตรมาส label `Q1` หรือ `Q1/26` · ยอด ÷1e6 ทศนิยม 2 | `sales-dashboard.widget-view.deals.ts:87-133` · `tabs/live-tab.ts:624-1332` |
| ภาพรวม | customers | **topc** + lbrd, pipeGroup(→pipe) | topc=`DASHBOARD_TOPCUSTOMERS` | topc แท่งนอน · lbrd อันดับ 10 คนแรก (+แถว NONE) | `widget-view.ts:794-811` · `widget-view.deals.ts:177-196` |
| ภาพรวม | monthly | **stm** + convMonth(→conv), trend | stm=`DASHBOARD_MONTHLYSALESTREND` | stm 4 โหมด rev/won/lead/win (rev ÷1e6 "x.xxM" · win 1 ตำแหน่ง% · null = ช่องว่าง) | `widget-view.deals.ts:57-73` · `tabs/live-deals.ts:387-409` |
| ภาพรวม | geo | **geo** + goal, cmp | geo=`DASHBOARD_SALESBYCUSTOMERCOUNTRY` | geo เป็นรายการประเทศ (ไม่มีแผนที่ · FAST-DEBT ไม่มี ISO) + chip ยอดขาย/จำนวนลีด · ชื่อประเทศจาก `Intl.DisplayNames` | `widget-view.ts:691-715` · `dash-format.ts:168-177` |
| ภาพรวม | (ซ่อน) | branch(→terr) | `DASHBOARD_SALESBYBRANCH` | ซ่อนตั้งแต่ 19/11 และอยู่ใน `LIVE_HIDDEN_WIDGETS` | `dashboard-layout.ts:72-74`, `:379-392` |
| Lead | lkpi (การ์ด) | **lnew, lnot, lconv** + lrev, lresp, lunasg → `okpi` | `DASHBOARD_LEADKEYMETRICS` | tile `NEW_LEADS/NOT_CONTACTED_LEADS/LEAD_TO_SALE_RATE/AVG_RESPONSE_TIME/UNASSIGNED_LEADS/SALES_FROM_LEADS` · lconv = %, lresp = ชั่วโมง, lrev = เงิน, อื่น = คน · lresp ซ่อนใน live | `widget-view.ts:368-423` · `tabs/live-tab.ts:1906-1934` |
| Lead | ldaily | **ldd, srcconv** + convMonth, fun | ldd=`DASHBOARD_DAILYCUMULATIVELEADS` · srcconv=`DASHBOARD_LEADVSWONBYSOURCE` | ldd เส้นสะสม · srcconv แท่งคู่ลีด/ปิดได้ ต่อแหล่ง (แหล่งที่ดีที่สุดต้องมี ≥5 ลีด · ถ้าไม่มี wonRate คิดเอง `won*100/deals`) · fun = funnel + หมายเหตุขั้นที่รอ | `widget-view.ts:433-497` |
| Lead | lsrc | **src** + leadst, unasg | src=`DASHBOARD_LEADSBYSOURCE` | src donut กลางแสดง TOTAL_LEADS · leadst donut สถานะ (NEW, CONTACTING, INACTIVE, DISQUALIFIED, DUPLICATE, CONVERTED, UNSPECIFIED) · unasg ตารางลีดไม่มีเจ้าของ (รอ >7 วัน = แดง, >2 = เหลือง) | `widget-view.ts:152-159`, `:272-291`, `:667` |
| Pipeline | pkpi (การ์ด) | **popen, pcount, pwon, pavg, pstuck** + pcyc, pexp, pnew → `pkpi` | `DASHBOARD_DEALKEYMETRICS` | tile `OPEN_DEAL_AMOUNT/OPEN_DEALS/CLOSED_SALES/AVG_DEAL_SIZE/STUCK_DEALS/AVG_CLOSE_DAYS/EXPECTED_CLOSE_DEALS/NEW_DEALS` · Δ = (value−prev)/prev×100 · pipe/popen/pcount ไม่เทียบเดือนก่อน (ไม่มี snapshot · DBR-2) | `widget-view.deals.ts:270-325` · `tabs/live-cards.ts:40`, `:166-209` |
| Pipeline | ptop | **pflow, pipeGroup(→pipe), psrc** + avgsz, prod | pflow=`DASHBOARD_NEWVSCLOSEDDEALVALUE` · pipe=`DASHBOARD_PIPELINEVALUEBYSTEPGROUP` · psrc=`DASHBOARD_OPENDEALSBYSOURCE` | pflow 2 เส้นใหม่/ปิด ÷1e6 · pipe แท่งนอนต่อกลุ่มขั้นตอน (เงินถูกปิด → แสดงจำนวนดีลแทน) · psrc donut กลาง = ยอดรวม M หรือจำนวนดีล · prod ซ่อนใน live | `widget-view.deals.ts:212-265` · `tabs/live-deals.ts:463-529` |
| Pipeline | pins | **pins** + fc, rot | pins=`DASHBOARD_KEYINSIGHTS` | pins ประโยคสรุป 5 แบบ CLOSED_SALES_MOM, TOP_OPEN_GROUP, TOP_CLOSING_CHANNEL, STUCK_DEALS, EXPECTED_CLOSE_THIS_MONTH · fc แท่งซ้อน CLOSED/COMMIT/BEST_CASE/PIPELINE + เส้น FINAL · rot ตารางดีลนิ่ง | `widget-view.deals.ts:330-398` · `tabs/live-deals.ts:541-629` · `widget-view.ts:1293-1336` |
| Pipeline | pbottom | **big, stconv, close30, tis** + stuck, cycRep(→cyc) | big=`DASHBOARD_TOP5DEALS` · stconv=`DASHBOARD_STEPGROUPPASSRATE` · close30=`DASHBOARD_EXPECTEDCLOSEBYMONTH` · tis=`DASHBOARD_DAYSINSTEPGROUP` | big ตาราง 5 ดีล (อายุ >60 วัน แดง, >30 เหลือง) · stconv อัตราผ่านขั้น · close30 แท่งรายเดือน + OVERDUE สีแดง · tis/cyc วันแท่งนอน | `widget-view.ts:761-780`, `:887-972` |
| ทีม | tplan | **tnext, tstat** + tlead, ttgt | tnext=`DASHBOARD_TEAMAPPOINTMENTS7DAYS` · tstat=`DASHBOARD_TEAMDEALSTATS` | tstat TOTAL/WON/OPEN/LOST · ttgt 4 ไทล์ + แถบ % (GAP แสดงค่าสัมบูรณ์, ขาด = แดง, ถึง/เกิน = เขียว) | `widget-view.team.ts:112-129` · `tabs/live-tab.ts:2303-2332` |
| ทีม | trank | **tstand** + perf, trm | `DASHBOARD_SALESREPSTANDINGS` | tstand อัตราชนะต่อคน (won+lost = 0 → null · ≥80 ดี, ≥50 เตือน) · trm แท่งซ้อน ÷1e6 | `widget-view.team.ts:134-188`, `:241-262` · `tabs/live-team.ts:719-742` |
| ทีม | ttiles (การ์ด) | **twin, trev, tpipe, tcyc** + tstuck, tact → `ttile` | `DASHBOARD_TEAMKEYMETRICS` | tile `WIN_RATE/CLOSED_SALES/OPEN_DEAL_AMOUNT/AVG_CLOSE_DAYS/STUCK_DEALS/RECENT_ACTIVITIES` | `widget-view.team.ts:41-48` · `tabs/live-cards.ts:215-250` |
| ทีม | talert | **tban** + lbrd, attain | `DASHBOARD_TEAMALERTS` | tban แถบเตือน STUCK_DEALS/STUCK_OWNERS/UNASSIGNED_STUCK_DEALS · attain แท่ง % (≥100 เขียว, ≥60 เหลือง, อื่นแดง) | `widget-view.team.ts:93-100` · `widget-view.ts:1215-1242` |
| กิจกรรม | aall | **abal, atiles, awk** + atype, heat | abal=`DASHBOARD_ALLACTIVITIES` · atiles=`DASHBOARD_ACTIVITYKEYMETRICS` · awk=`DASHBOARD_COMPLETEDVSPENDINGTASKS` | abal TOTAL/CALLS/APPOINTMENTS/EMAILS + "อื่น" = total−call−meet−email (≥0 · FAST-DEBT) · atiles OVERDUE_TASKS/CALLS/APPOINTMENTS/DONE_TASKS · awk ≤14 วัน = รายวัน, ≤14 สัปดาห์ = รายสัปดาห์ (จันทร์), เกิน = รายเดือน · heat ช่อง `HH:mm-HH:mm` จันทร์–อาทิตย์ | `widget-view.activity.ts:65-159`, `:285-333` |
| กิจกรรม | aprog | **aprog** + rep, ovd | `DASHBOARD_WEEKLYTASKPROGRESS` | TASK_DONE_RATE/DONE_TASKS/DUE_TASKS | `widget-view.activity.ts:173-189` |
| กิจกรรม | arec | **arec** + upc, rot | `DASHBOARD_RECENTACTIVITIES` | นัดหมาย 7 วันข้างหน้า + การติดต่อในช่วง | `widget-view.ts:595-628` |
| แชท (ซ่อนใน live) | ccards / cmain / cside | **cnew, cfrt, cconv** + csla, cbotc, cunread (→`ckpi`) · **chin, frt** + chfun, csat · **cbot, curg, cteam** + chsla, hand | `DASHBOARD_CHATKEYMETRICS`, `…DAILYNEWCHATSBYCHANNEL`, `…CHATRESPONDERPERFORMANCE`, `…AICHATBOT`, `…LONGESTWAITINGCHATS`, `…CHATTEAM` | live ซ่อนทั้งแท็บ (FAST-DEBT REQ รอ API แชท) → มีแต่ข้อมูลจำลอง | `dashboard-layout.ts:313-358` · `sales-dashboard.ts:109` · `sales-dashboard.mock.chat.ts` |

การ์ดที่ live ซ่อน: `branch, lresp, prod, cunread, chfun, csat, chsla, hand` (`dashboard-layout.ts:379-392`)

###### การคำนวณ / ตรวจค่าฝั่ง client
- **Δ ของ KPI** (`sales-dashboard.widget-view.ts:68-72`):
  ```ts
  if (rate) return cur - prev;                        // อัตรา = ต่างเป็น "จุด"
  return prev ? ((cur - prev) / prev) * 100 : null;  // ยอด/จำนวน = % · prev 0 = ไม่แสดง
  ```
  |Δ| < 0.05 = "เท่าเดิม" ▲/▼ ตามทิศดี/ไม่ดี (`widgets/stat-cards.ts:43-54`) · ไม่มีฐานเทียบ = "ไม่มีข้อมูลเทียบ" (`widgets/kpi-card.ts:222-275`)
- spark bar สูง = max(6, v/max×100) (`widgets/kpi-card.ts:222-275`)
- goal: % = closed×100/target ของงวดสุดท้าย · ความกว้างแถบตัด 0–100 · target 0 = null (`widget-view.ts:1044`, `:1189-1199`)
- ttgt: แถบตัด 0–100 · probability ถูกปิด = "—" (`tabs/live-tab.ts:2303-2332`)
- cmp: ตาราง ปัจจุบัน/ก่อน/ต่าง · เดือนยังไม่จบไม่ใส่สี (`tabs/live-tab.ts:1967-2082`)
- trend นับดีลเฉพาะ จ.–ศ. (`widget-view.ts:104-115`) · conv เส้นประสำหรับเดือนที่ยังไม่จบ (`widget-view.ts:124-142`)
- **สกุลเงิน**: หยิบ `extra.currency` จากคำตอบแรกของบริษัท แล้วใช้ทั้งหน้า (`tabs/live-tab.ts:1497-1512`) · THB/ไม่รู้จัก = ฿ (`dash-format.ts:29-65`) · สเปก `web/docs/fast-specs/fd-dsh-qa-1512-period-currency.md:11-23`
- **รูปแบบตัวเลข** (`dash-format.ts`):
  - `money()` ≥999,995,000 → `฿x.xxB` · ≥999,995 → `฿x.xxM` · ≥999.5 → `฿x.xxK` · อื่น ปัดเต็ม `en-US` · ลบอยู่หลังสัญลักษณ์ `฿-1.20M` (`:85-95`)
  - `num` ปัดเต็ม (`:98-101`) · `one` ทศนิยม 1 ตัด .0 (`:104-107`) · `pct` = one + % (`:110-112`) · วันที่ `dd/MM/yyyy` ค.ศ. (`:115-118`) · ไม่มีค่า `–` ต่างจากค่าถูกปิด `—` (`:11`)
- **งวดเวลาต่อการ์ด** (`dash-period.ts`): F = from, T = to, E = min(T, วันนี้ เวลาไทย) (`:9`, `:69-79`)
  - AXIS (ใช้แกนตามช่วง): closed, avgsz, conv, trend, ldd, pflow, close30, tnext, trm, awk · RANGE (F–E) ค่าตั้งต้นรวม qtr · OPEN_AS_OF (ณ วัน): pipe, psrc, big · TODAY: stuck, rot, tban · เดือนของ E: tlead · MONTH: cmp, okpi, pkpi · TARGET_COVER: ttgt, attain, fc · goal ทับช่วง F–T · WEEK (E−6..E): abal, atiles, aprog · rep = สัปดาห์สุดท้ายในช่วง · ovd = F..min(T, เมื่อวาน) · upc = 7 วันข้างหน้า · arec = นัด 7 วันข้างหน้า + ติดต่อ F–E · pins ต่อรายการ (`:157-198`, `:262-277`)
  - FAST-DEBT: ttile/tstat นับดีลเปิดต่างจาก kpi/pkpi (`dash-period.ts:139`)
- **drill** (`sales-dashboard.drill.ts`): segmentKey = `<point>` หรือ `<point>|<series>` (`:104-112`) · ไทล์ที่กดได้ abal CALLS/EMAILS/APPOINTMENTS, tban STUCK_DEALS, ttgt CLOSED/ATTAIN_PCT (`:164-169`) · อัตรา WIN_RATE / LEAD_TO_SALE_RATE เปิดตัวหาร, conv เปิดตัวตั้ง CONVERTED_LEADS (`:176-194`) · geo `<country>` หรือ `<country>|leads` (`:240-251`) · trend เฉพาะวันทำงาน · srcconv ไม่รวม UNSPECIFIED · attain ไม่รวม NONE (`:278-325`)
- **rows popup** (`sales-dashboard.rows.ts`): ชนิดแถว LEAD / OPPORTUNITY / SCHEDULE / CONTACT_ACTIVITY (`:78-134`) · sort ได้: LEAD createdAt,code · OPPORTUNITY txdate,amount,closedDate · SCHEDULE appointmentDate,dueDate · CONTACT_ACTIVITY workRecordAt (ช่องถูกปิด sort ไม่ได้) (`:157-162`) · 404 = ไม่มีรายการ, 403 = ไม่มีสิทธิ์ (`:205-231`) · เวลาแสดงเป็น UTC+7 (`:258-264`) · ซ่อนคอลัมน์ที่ว่างทั้งคอลัมน์ (`:402-416`)

###### สิทธิ์ / role ที่เช็กในหน้า
- ธง `features.dashboardCardPermission`: dev-tps = true (`web/config/dev-tps/app-config.json:24`) · docker = false (`web/config/docker/app-config.json:26`) · live = false (`web/config/live/app-config.json:25`) · prod ไม่มีธง (= ปิด) (`web/config/prod/app-config.json:13-17`) · ฝั่ง API ใช้สวิตช์ `TRIPLESALES_DASHBOARD_CARD_PERMISSION_ENABLED` (DEV เปิด · UAT/PRD ปิด) (`web/docs/fast-specs/fd-web-high.md:23`)
- `canSee` = `!mock && flag === true` → ตรวจ `perm.has(DASHBOARD_*)` ไม่งั้นเห็นทุกการ์ด (`sales-dashboard.ts:195-200`)
- การ์ดที่ไม่มีสิทธิ์: ไม่เรียก API · กลุ่มที่การ์ดหายหมด → ใช้การ์ดตั้งต้น · ไม่มีเลย → ช่องว่าง "กรุณาเลือกกราฟใหม่" (`dashboard-card-permission.ts:91-97`) · แท็บที่ไม่มีการ์ดเหลือ = ซ่อนแท็บ (`:108-119`) · ลิ้นชักแสดงเฉพาะการ์ดที่มีสิทธิ์ (`:122-131`)
- ตัวกรอง Pipeline/พนักงาน: 403 จาก filter-options = ซ่อนเงียบ (`sales-dashboard.ts:581-598`)
- ปิดบังข้อมูล: `maskedFields` → ชื่อ/ลูกค้า/เงินแสดง `—` (`widget-view.ts:208-248`)

###### mock vs live
- live (dev-tps/docker/live/prod): `tabs/live-tab.ts` เรียก svc ทุกการ์ด · ไม่มีการ์ดใดใช้ข้อมูลจำลองแทน (ยังไม่ยืนยันทุกการ์ดบน DEV — ไม่ได้เรียกจริง)
- mock (`config/dev` หรือ localStorage `ts.dev.mock`: `web/src/app/core/config/config.service.ts:39-47`): ข้อมูลจาก `core/mock/crm-seed.ts` (`sales-dashboard.mock.ts:1-11`) · สูตร mock (`sales-dashboard.mock.ts:289-309`): win = won/(won+lost)×100 · avg = sum/won · cyc = เฉลี่ย cycleDays · conv = newWon/new×100 · pipe = ดีลเปิดที่สร้าง ≤ openAt · ภาพรวม closed ÷1e6 ทศนิยม 2 · สัดส่วนสาขา value/total×100 (`sales-dashboard.ts:245-328`)
- `sales-dashboard.api-examples.ts` = ตัวอย่างคำตอบจาก OpenAPI ของ triplesales-api (ใช้ใน spec) (`sales-dashboard.api-examples.ts:1-4`)

###### หน้า JSF เดิมที่ตรงกัน
- `jsf/dashboard.xhtml`, `jsf/dashboard_company.xhtml`, `jsf/dashboard_calendar_frame.xhtml`, `jsf/dashboard_kpi_frame.xhtml` (`web/src/app/core/navigation/page-registry.json:645-670`) · มีอีก `jsf/dashboard_sun.xhtml`, `jsf/dashboard_gold.xhtml`, `jsf/tk_dashboard.xhtml` ในโฟลเดอร์ (ไม่ได้อ่าน)
- หน้าใหม่ไม่ใช่ port จาก JSF แต่ออกแบบใหม่ ("tripplesales-dashboard-final mockup") (`sales-dashboard.ts:126`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- prod config ไม่มี `dashboardCardPermission` → prod เห็นการ์ดทุกใบ (ตรงกับ UAT/PRD ปิด)
- แท็บแชทรอ API · ทีมไม่มีตัวกรอง · geo ไม่มีแผนที่
- ไม่มี export / print ของ dashboard

---

##### Dashboard เก่า (`features/dashboard`) — port 1:1 ของหน้า Java · **ไม่มี route แล้ว**

- **Route / ไฟล์หลัก**: ไม่มี route (เก็บไว้ · `web/src/app/app.routes.ts:37-38`) · `dashboard.ts` (reload เมื่อสลับภาษา `:23-35`) · `dashboard-view.ts` · engine ที่ generate `dashboard.engine.ts` (6,154 บรรทัด) · backend `dashboard.live.ts` / `dashboard.mock.ts` (`dashboard-view.ts:109-127`)
- **สิทธิ์**: `FEATURE_CRM_Dashboard` ตามคอมเมนต์ (`dashboard.ts:7`)
- **หน้าจอ**: "Dashboard ลีดเก็บเงิน" 10 แท็บ — ปฏิทินงาน, KPI, ภาพรวม, Lead, กลุ่มขั้นตอน, Pipeline, สถานะตามกลุ่มขั้นตอน, ลูกค้าตามกลุ่มขั้นตอน, สถานะตามลูกค้า, ตารางลีดทั้งหมด (`web/src/app/core/navigation/page-registry.json:645-670`) · กราฟ ECharts (`dashboard-view.ts:106`)
- **API ที่เคยเรียก (dash backend ทั้งหมด)** (`dashboard.live.ts`):

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `{dash}/dashboards/{daily_trend, activitygroup_summary, cs_performance, top_countries, funnel, latest_step, funnel_cs, funnel_country, stage_summary, lead_breakdown, overview}?<filter>` | dash | กราฟเดี่ยว (`/dashboard/chart-single?chart=`) + KPI | `dashboard.live.ts:235-311` |
| GET | `{dash}/sundashboard/{activitygroup, pipeline&page=1}` | dash | แผงกลุ่มขั้นตอน / ตาราง pipeline | `dashboard.live.ts:229-232`, `:278-284` |
| GET | `{dash}/sundashboard/<path>` (allow-list 31 path เช่น employee_performance, customer_status_list, lead_list) · `overview` ไปที่ `/dashboards/overview` | dash | proxy ของ `/dashboard/api/v1/sundashboard/*` | `dashboard.live.ts:58-65`, `:210-224` |
| GET | `{dash}/sundashboard/masterdata/{years, months?year, province, occupation, employee, country, chanel, activity_group, movementtype, activitystep?activitygroup}&ggwBranch=` | dash | master ของ dropdown | `dashboard.live.ts:68-78`, `:328-349`, `:428-429` |
| GET | `{dash}/calendar?date_type=&date_select=all&...&page=1&perPage=20` · `{dash}/my-task` · `/my-calendar-list` · `/my-task-list` | dash | iframe ปฏิทิน | `dashboard.live.ts:452-462`, `:500-506` |
| GET | `{dash}/eventmovements?...` + `{dash}/masters/{task-types, pillar-tasks, prospects, products, kpi-units, levels, kpi-tasks, employees, contacts, pillars}` | dash | iframe KPI | `dashboard.live.ts:81-92`, `:465-468`, `:528-537` |

- ผัง widget เก็บใน localStorage `ts.dashboard.layout.<employeeCode>.<page>` (Java เดิมเก็บไฟล์ JSON ต่อพนักงานบน server) (`dashboard.live.ts:353-376`)
- timeout เอง 35 s / 30 s (`dashboard.live.ts:168-171`) · ไม่มี cache 30 s ของ servlet เดิม (`:9-11`)
- **หน้า JSF เดิม**: `jsf/dashboard.xhtml` + frames · servlet เดิม `jsrc/com/ace/manage/content/DashboardView.java`, `DashboardChartSingleServlet.java`, `DashboardSunApiProxyServlet.java` …
- **ข้อสังเกต**: ใช้ dash backend (O2O เดิม) ทั้งหมด · page-registry บอกว่า API ชุดนี้ "ไม่ใช้แล้ว" (`page-registry.json:645-670`) · ทีมใหม่ไม่ควรตามแบบนี้

---

##### DrillDown (`features/drilldown`)

- **Route / ไฟล์หลัก**: `/crm/drilldown/:code` (`web/src/app/app.routes.ts:51` · `drilldown.ts:5-29`) · host `drilldown-view.ts` · engine generate จาก Java `drilldown.engine.ts` · backend `drilldown.live.ts` / `drilldown.mock.ts`
- **สิทธิ์ที่ต้องมี**: `MODULE_REPORT` (หน้า + ตรวจซ้ำใน live: ไม่มี = 403 "ไม่มีสิทธิ์ใช้งานรายงาน") (`drilldown.live.ts:65-66` · `roles.ts:80`) · ฝั่ง API ตรวจ `REPORT_VIEW` / `REPORT_ROW_LIST` (`drilldown.live.ts:8-9`)

###### หน้าจอ / ส่วนประกอบ

| หน้าจอ / คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| การ์ดหัว | รหัสรายงาน + จำนวนแถว + ปุ่ม export + ป้าย "ข้อมูลตัวอย่าง" (mock) | `drilldown.engine.ts:6-7`, `:135-151` |
| ตาราง | คอลัมน์/แถวจาก backend · ตรึงคอลัมน์ซ้ายถึง "ชื่อ-นามสกุล"/"ชื่อลูกค้า" (ไม่เจอ = 6 คอลัมน์ · จอแคบ <900px ไม่ตรึง) · ลากเลื่อน | `drilldown.engine.ts:105-113` · `drilldown-view.ts:75` |
| เมนูกรองต่อคอลัมน์ | ติ๊กเลือกค่า (เรียงไทย) หรือเลือกวันที่ (คอลัมน์วันที่) · กรองเฉพาะแถวในหน้าปัจจุบัน | `drilldown.engine.ts:408-541`, `:602-667` |
| แบ่งหน้า | 100 แถว/หน้า (ไม่มีตัวเลือก) · โชว์ 10 เลขหน้า · ถ้าหน้านี้เต็มให้ปุ่มถัดไปเปิดไว้ | `drilldown.engine.ts:105`, `:113`, `:303-329` |

###### ผู้ใช้ทำอะไรได้
- เปิดรายงานตาม `:code` (ไม่มี code = `T-CS-01` · engine แปลง code เป็นตัวใหญ่ก่อนส่ง) (`drilldown.engine.ts:102`, `:747-748`, `:778`)
- กรองคอลัมน์ในหน้า · เปลี่ยนหน้า · **Export CSV** ของหน้าปัจจุบันเท่านั้น: มี BOM, ทุกช่องครอบ `"`, ชื่อไฟล์ `<code>-<stamp>.csv` (`drilldown.engine.ts:712-735`)
- ไม่มีตัวเลือกช่วงวันที่บนหน้า (live ส่ง `fromdate/todate` ว่าง) (ยังไม่ยืนยันว่า engine มีช่องวันที่ซ่อนอยู่ — ไม่เห็นใน grep)

###### API ที่เรียก
หน้า engine ยิง `GET /board/drilldown?action=data&code=<CODE>&page=<n>&pageSize=100` (`drilldown.engine.ts:682-683`) → `drilldown.live.ts` ตอบเอง:

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `{svc}/reports/{reportKey}` | svc | ชื่อช่อง · มิติ (เรียงตาม `order`) | `web/src/app/core/live/reports.live.ts:78-90` · `drilldown.report-key.live.ts:45` |
| GET | `{svc}/reports/{reportKey}/rows?from&to&page&perPage` (perPage ≤100) | svc | แถวรายการ + `meta.total` | `reports.live.ts:92-104` · `drilldown.report-key.live.ts:46-52` |

- `code` = reportKey ตัวเล็ก kebab-case ≤80 ตัว เช่น `opportunity-analysis`, `opportunity-pipeline` (`drilldown.report-key.live.ts:17-24` · `page-registry.json:596-619`)
- รหัสเดิม 11 ตัว → **ไม่เรียก API** ตอบว่า "API ยังไม่มีรายงานนี้" (FAST-DEBT(REQ) รอ RP-0) (`drilldown.live.ts:11`, `:33-36`)
- `GET {dash}/drilldown/<apiPath>` เดิม เลิกเรียกแล้ว (MIG-RPT-02 · QA OTH-33) (`drilldown.live.ts:8`)
- `action=reports` = รายการ 11 รหัสเดิม (หน้าไม่ใช้) (`drilldown.live.ts:49-54`, `:70-75`)

###### รหัส drilldown เดิม 11 ตัว (`drilldown.reports.ts` · generate จาก `jsrc/com/ace/manage/content/DrilldownApiService.java`)

| code | apiPath เดิม | ช่วงวันที่ | อ้างอิง |
|---|---|---|---|
| T-CS-01 | tcs01 | ไม่รับ | `drilldown.reports.ts:24-26` |
| T-PLS-01 / 02 / 03 | tpls01 / 02 / 03 | รับ | `:55-118` |
| T-LS-01 … 05 | ls01 … ls05 | รับ | `:139-259` |
| T-LE-01 | tle01 | รับ | `:277-279` |
| T-FI-01 | tf1 | รับ | `:318-320` |

- แต่ละรายงานมีพจนานุกรมหัวคอลัมน์ (เช่น T-CS-01: MTH, วันที่รับแจก, ชื่อผู้รับผิดชอบ, PP-Code, ชื่อ-นามสกุล, ประเทศ, Profile, สถานะปัจจุบัน, จำนวนวันที่ใช้, เกิน SLA, วันที่อนุมัติ PL …) (`drilldown.reports.ts:27-52`) · คอลัมน์ซ่อนเสมอ "เป้าเดือน", "เป้าปี", "มีแบบบ้าน" (`:20`) · คอลัมน์รวม (composite) เช่น Profile = ประเภทบริการ + VIP + แปลเอกสาร + ประเภทรายได้ (`:52`) · ลำดับคอลัมน์ตามพจนานุกรม ช่องที่ไม่รู้จักต่อท้าย (`drilldown.columns.ts:77-114`) — ใช้เฉพาะ mock ตอนนี้

###### การคำนวณ / ตรวจค่าฝั่ง client
- คอลัมน์ live = ช่อง `defaultVisible` แล้วต่อด้วยทุกมิติ (`drilldown.report-key.live.ts:27-32`)
- ค่าเซลล์: `{id,name}` → name · มิติวันที่/enum ส่ง `name:null` → ใช้ id · id เป็น UUID ไม่มีชื่อ = ว่าง · `PERSON`/`JURISTIC` แปลเป็นข้อความ (`reports.live.ts:110-119`)
- แสดงผล: ISO date → `dd/MM/yyyy` (+`HH:mm`) · คอลัมน์ชื่อมี "วงเงิน|ราคา|ยอด|มูลค่า" ใส่คั่นหลักพัน · จำนวน `toLocaleString('en-US')` (`drilldown.engine.ts:160-179`)
- page / pageSize ตัดช่วง: pageSize 1..2000 ค่าเริ่ม 100 (แต่ส่ง API ≤100) (`drilldown.live.ts:19-29`, `:44-45` · `drilldown.report-key.live.ts:46`)
- error ของ API: ข้อความ `error.description` → `message` → "เรียกข้อมูลรายงานไม่สำเร็จ (HTTP n)" + traceId (`reports.live.ts:52-61`)

###### mock vs live
- mock: `drilldown.mock.ts` สร้างข้อมูลตัวอย่างตามพจนานุกรม 11 รายงาน + ป้าย "ข้อมูลตัวอย่าง" (`drilldown-backend.ts:10-12`, `:26-27`)
- live: เฉพาะ reportKey ของ API ใหม่ · รหัสเดิมได้ข้อความ "ยังไม่มีใน API"

###### หน้า JSF เดิมที่ตรงกัน
- `jsf/drilldown.xhtml`, `jsf/drilldown_tcs01.xhtml` · servlet `jsrc/com/ace/spring/servlet/DrilldownApiServlet.java` + `DrilldownT*Servlet.java` · service `jsrc/com/ace/manage/content/DrilldownApiService.java` · bean `Drilldown*Bean.java`

###### ข้อสังเกต / ยังไม่ยืนยัน
- รายงาน 11 ตัวเดิมยังไม่มีคู่ใน API ใหม่ (รอตัดสิน RP-0) — ถ้าต้องมี ทีมใหม่ต้องออกแบบ reportKey ใหม่
- Export CSV ได้แค่หน้าที่เห็น (≤100 แถว) ไม่ใช่ทั้งชุด
- ตัวกรองคอลัมน์ทำในเบราว์เซอร์ ไม่ส่ง API

---

##### Report (`features/report`)

- **Route / ไฟล์หลัก**: `/report` (`web/src/app/app.routes.ts:39`) · `report.ts` → host `report-view.ts` · engine generate จาก Java `report.engine.ts` · รายการรายงาน `report.data.generated.ts` (generate จาก `jsf/report.xhtml` + `resources/mock/report_mock.json`) · live `report.live.ts` + `report.api-doc.ts` · เอกสารพิมพ์ `report.print.ts` (+ `report.print.data.ts` สำหรับ mock)
- **สิทธิ์ที่ต้องมี**: เข้าหน้า `MODULE_REPORT` (`page-registry.json:778-801`) · ต่อรายงาน: รายงานที่ต่อ API ใหม่ = `MODULE_REPORT` · อื่น ๆ = `Report_<CODE>_View` (`report.live.ts:12`, `:36-37` · `web/src/app/core/permissions/report-roles.ts:5`, `:26`)

###### หน้าจอ / ส่วนประกอบ

| หน้าจอ / คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| รายการรายงาน 3 กลุ่ม | CRM · SUN · GGW · ซ่อน/ปิดปุ่มตาม `reportPermJson` | `report.data.generated.ts:368-567` · `report.engine.ts:89-91` |
| แผงตัวกรอง | ช่วงวันที่ `dd/MM/yyyy` (ค่าเริ่ม today-30 → today) · select ต่าง ๆ · ปุ่มล้างค่า | `report.engine.ts:300-333` · `report.data.generated.ts:13-20` |
| ปุ่มเรียกรายงาน | เปิดแท็บใหม่ `/report-pdf?code=...` | `report.engine.ts:338-392` |
| เอกสาร A4 ในแท็บใหม่ | หัว: โลโก้/สาขา, ชื่อรายงาน, รหัส, หน้า n/N, ช่วงวันที่ · แถบกลุ่มสีเทา · ท้ายหน้า บริษัท/Report By/Print Date · ปุ่ม "พิมพ์ / บันทึก PDF" | `report.print.ts:1-40` |

###### รายการรายงาน (`report.data.generated.ts:368-567`)

| กลุ่ม | code | ชื่อ | ตัวกรอง | ต่อ API ใหม่? |
|---|---|---|---|---|
| CRM | CRMG10 | รายงานรายชื่อโอกาสขาย (Lead) | dateRange, marketing, sort1 | ใช่ → `opportunity-analysis` groupBy `date,salePerson` |
| CRM | CRMG11 | รายงานสรุปรายชื่อโอกาสขายแยกตามสถานะ | dateRange | ใช่ → groupBy `oppStatus,salePerson` |
| CRM | CRMG12 | รายงานสรุปจำนวนโอกาสขาย | dateRange | ไม่ (501) |
| CRM | CRMG13 | รายงานการติดต่อประจำวันและการนัดหมาย | dateRange, salePerson | ไม่ |
| CRM | CRMG14 | รายงานสรุปจำนวนโอกาสขาย | dateRange | ไม่ |
| SUN | SUN-LD-01 / 02 / 03 / 05 / 07 / 09 | ตรวจการติดตามต่อเนื่อง (+รายละเอียด) · การติดต่อประจำวัน · สถานะการติดต่อ · Preparation Report · สถานะแยกตามขั้นตอน | dateRange, employeeSun | ไม่ |
| SUN | SUN-LD-04 | รายงานสถานะลูกค้าประจำเดือน | dateRange, employeeSun | ใช่ → groupBy `step,month` |
| SUN | SUN-LD-06 | ใบประวัติการติดตาม | prospect (บังคับ) | ไม่ |
| SUN | SUN-LD-08 | รายงานการชำระเงินประจำเดือน | month, saleGroup, format (PDF/Excel) · ไม่มี `pdf:true` | ไม่ (กดแล้วแค่ toast) |
| GGW | GGW-LD-01 / 02 | การติดต่อประจำวัน · รายชื่อลูกค้าตามผู้รับผิดชอบ | dateRange, employee, communicationType, activityStatus, sortGgw | ไม่ |

(mapping ใช่/ไม่ จาก `report.api-doc.ts:33-93` · ข้อ 501 จาก `report.live.ts:51-52`)

###### ผู้ใช้ทำอะไรได้
- เลือกรายงาน → กรอกตัวกรอง → กดเรียก · ไม่มีสิทธิ์ = toast ไม่ยิง (`report.engine.ts:354-357`) · รายงานไม่มี `pdf:true` = toast "ยังไม่ได้ต่อกับระบบรายงาน" (`:361-365`) · ตัวกรองบังคับว่าง = toast "กรุณาเลือก …" (`:369-379`) · popup ถูกบล็อก = toast (`:385-388`) · toast เป็น swal กลางจอ 3 วินาที (`:394-397`)
- URL ที่ส่ง: `/report-pdf?code=<CODE>&dateRange_from=yyyy-MM-dd&dateRange_to=yyyy-MM-dd&<key>=<value>` (`report.engine.ts:316-350`)
- พิมพ์ / บันทึก PDF จากแท็บใหม่ (print CSS A4) (`report.print.ts:7-10`)

###### API ที่เรียก (ผ่าน `report.live.ts`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `{svc}/reports/opportunity-analysis` | svc | ช่อง/มิติ | `report.api-doc.ts:226` · `reports.live.ts:78-90` |
| GET | `{svc}/reports/opportunity-analysis/rows?from&to&dateField=CONTACT_DATE&groupBy=<a,b>&page&perPage=100` | svc | แถวสรุปต่อกลุ่ม (นับ `count`) | `report.api-doc.ts:233-236` |
| GET | `{svc}/reports/opportunity-analysis/rows?from&to&dateField=CONTACT_DATE&sort=txdate&page&perPage=100` | svc | แถวรายการ | `report.api-doc.ts:237` |
| (ไม่เรียก) | `/board/chat-master-data?type=...` | — | ตัวเลือกตัวกรอง → ตอบ `{}` (service เดิมหายแล้ว) | `web/src/app/core/live/board-master.live.ts:62-93` |
| (ไม่เรียก) | `/board/employees` | — | ตัวเลือกพนักงาน → ไม่มี route ใน report = 404 | `report.live.ts:82` · `rest.ts:245` |

- อ่านสูงสุด 10 หน้า × 100 = 1,000 แถว/รายงาน · เกิน = โน้ต "แสดงบางส่วน (n / total)" (`report.api-doc.ts:98-99`, `:144-159`, `:245-248`)
- Jasper host ของ Java (`externalSQLWhere`) ไม่เรียกจากเบราว์เซอร์โดยตั้งใจ (`report.live.ts:9-10`)

###### การคำนวณ / ตรวจค่าฝั่ง client
- จัดกลุ่ม: แถบหัวกลุ่ม = มิติแรกของ groupBy + จำนวนจากแถวสรุป · แถวรายการเลขลำดับต่อกลุ่ม · กลุ่ม `date` เรียงตามวัน อื่นตามลำดับ API (`report.api-doc.ts:162-195`, `:238-242`)
- รูปแบบ: DECIMAL → `1,250,000.00` (ค่า `****` คงเดิม) · วันที่ → `dd/MM/yyyy` · จัดชิด DECIMAL ขวา, DATE/INTEGER กลาง, อื่นซ้าย (`report.api-doc.ts:119-142`)
- ตัวกรองที่ API ไม่รับ (ทุกตัวยกเว้น dateRange) → เขียนในเอกสารว่า "ไม่ได้ใช้ตัวกรอง …" (`report.api-doc.ts:208-214`, `:250-255`)
- ฟิลด์วันที่ของ API = `CONTACT_DATE` (รายงานเดิมใช้ TXDATE · มีคำถามค้าง) (`report.api-doc.ts:95-96`)
- code ต้องตรง `^[A-Za-z0-9_-]{2,24}$` ไม่งั้น 400 (`report.live.ts:32`, `:47-48`)

###### mock vs live
- mock: `report.mock.ts` ตอบรายการ master จาก seed + สร้างเอกสารจาก `report.print.data.ts` (`report.mock.ts:1-40`) · หัวกระดาษใช้โลโก้/ชื่อบริษัทจาก `core/mock/company-letterhead` (`report-view.ts:57-73`)
- live: 3 รหัส (CRMG10, CRMG11, SUN-LD-04) ใช้ API · ที่เหลือ 501 "API ยังไม่มีรายงานนี้" · โลโก้ = null, ชื่อบริษัท = `session.branch.name`, Report By = username/employeeCode (`report-view.ts:75-92`)

###### หน้า JSF เดิมที่ตรงกัน
- `jsf/report.xhtml` · `jsrc/com/ace/spring/servlet/ReportPdfServlet.java` (สร้าง PDF ผ่าน Jasper) · `jsrc/report_config.properties` · `jsrc/com/ace/utils/CommonBean.java` (`getReportPermJson`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- live: dropdown ตัวกรองว่างทุกตัว (master เดิมหาย) และตัวกรองนอกจากวันที่ไม่มีผลกับ API
- ผลลัพธ์เป็น HTML พิมพ์ได้ ไม่ใช่ไฟล์ PDF/Excel จริง · SUN-LD-08 รูปแบบ Excel ไม่มีทางทำงาน
- `filterDefs.owner` มีชื่อคนจริงในไฟล์ generate (ไม่คัดลอกมา)

---

##### Forecast (`features/forecast`)

- **Route / ไฟล์หลัก**: `/forecast` (`web/src/app/app.routes.ts:58`) · `forecast.ts` (หน้าเขียนใหม่จากต้นแบบ `TripleSales_Forecast_Prototype_v19.html` ไม่มีหน้า Java) (`forecast.ts:13-17`) · สถานะ/พฤติกรรม `forecast.store.ts` · ตัดสิน live/mock `forecast.backend.ts` · HTTP `forecast.api.ts` · ทะเบียน endpoint `forecast.endpoints.ts` · header `forecast.headers.ts` · แปลงคำตอบ `forecast.wire*.ts` · รูปแบบ `forecast.format.ts` · ข้อมูลจำลอง `forecast.mock.ts`
- **สิทธิ์ที่ต้องมี**: เข้าหน้า `FORECAST_VIEW` (`page-registry.json:620-644`) · ปุ่ม/แท็บใช้ธง `permissions` ของ EP-01 เท่านั้น (ไม่ใช่รหัสใน session) (`forecast.store.ts:370-376`)

###### หน้าจอ / ส่วนประกอบ

| หน้าจอ / คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| L1 Sales Forecast Listing | รายการ Configuration ต่อปี/สถานะ · สร้าง/คัดลอก/ลบ/Release/Block/ปลด Block/ดูประวัติ Version | `forecast-listing.ts` · `forecast.store.ts:46-52`, `:1638-1719` |
| L1 Sales Forecast Configuration → L2 Configuration | ฟอร์ม code, name, description, year, periodType (MONTHLY/QUARTERLY), hierarchyType (ORG_CHART/SALE_GROUP), openFormula (WEIGHTED/FULL_AMOUNT), overdueRule (SEPARATE/CURRENT_PERIOD/EXCLUDE), allowJudgment, allowCategoryOverride, allowManagerAdjustment | `forecast-config-form.ts` · `forecast.store.ts:68-70` · `forecast.ts:144-153` |
| L2 Sales Target | ตาราง Target รายเดือน × พนักงาน/ทีม × Pipeline · เลือกเดือน/ไตรมาส/ทั้งปี | `forecast-target.ts` · `forecast.store.ts:1799-1900` |
| L2 Adjustment → L3 Opportunity Judgment | ต่อดีล: IN/OUT, %, ยอด, หมวด, เหตุผล · bulk IN/OUT | `forecast-adjust.ts` · `forecast.store.ts:1912-1964` |
| L2 Adjustment → L3 Manager Adjustment | ต่อพนักงาน: Δ หรือกรอก Final + เหตุผล · "+ เพิ่มพนักงาน" | `forecast.store.ts:1966-2034`, `:341-348` |
| L2 Close Forecast Period | ปิด/เปิดงวด + เหตุผล · ดู Snapshot ตอนปิด | `forecast-close.ts` · `forecast.store.ts:2247-2299`, `:1176-1188` |
| L1 Forecast Overview | สรุป Target/Base/Judged/Adj/Final ต่อทีม/คน + ดีล · drill จาก dashboard | `forecast-overview.ts` · `forecast.store.ts:1323` |
| L1 Forecast Dashboard | Sales Outlook, Team Performance, Pipeline Health, Forecast Bridge, ฉากทัศน์, ดีลเลยกำหนดแยก | `forecast-dashboard.ts:80-138` · `forecast-scenario.ts` |
| L1 Forecast Change History | ตารางประวัติ กรองชนิด/Config/ช่วงวันที่ · Export XLSX | `forecast-history.ts` · `forecast.store.ts:1281`, `:1523-1552` |
| หน้าต่าง | review (ตรวจก่อนยืนยัน) · leave (ร่างค้าง) · period · cfgst · cfghist | `forecast.ts:75-91` |

###### API ที่เรียก (ทั้งหมด svc · `{svc}/forecast/...` · `forecast.endpoints.ts:85-277`, `:282`)

| EP | Method | Path จริง | ใช้ทำอะไร | สิทธิ์ (API) | Idempotency-Key | อ้างอิง |
|---|---|---|---|---|---|---|
| EP-01 | GET | `/forecast/context` | บริษัท (currency, timezone, fiscalYearStart) · ธงสิทธิ์ · currentConfigId | FORECAST_VIEW | ไม่ส่ง | `forecast.endpoints.ts:86-96` |
| EP-02 | GET | `/forecast/configs?year&status(CSV)` | รายการ Config + ปีงบที่ยังไม่มี (ไม่แบ่งหน้า) | FORECAST_CONFIG_VIEW | ไม่ส่ง | `:97-106` |
| EP-03 | GET | `/forecast/configs/{configId}?include=versions,mapping` | รายละเอียด / ประวัติ Version / mapping ขั้น | FORECAST_CONFIG_VIEW | ไม่ส่ง | `:108-117` |
| EP-04 | POST | `/forecast/configs` (+`copyFromId`) | สร้าง Draft / คัดลอก → 201 | FORECAST_CONFIG_EDIT | **บังคับ** | `:119-128` |
| EP-05 | PUT | `/forecast/configs/{configId}` | แก้เฉพาะช่องที่เปลี่ยน + `rowVersion` | FORECAST_CONFIG_EDIT | ไม่ส่ง | `:130-139` |
| EP-06 | POST | `/forecast/configs/{configId}/status` | Release · Block · ปลด Block · ลบ Draft (→ TRASH) · เหตุผลบังคับเมื่อ Block/Unblock | FORECAST_CONFIG_STATUS | ส่งทุกครั้ง | `:141-151` |
| EP-07 | GET | `/forecast/configs/{configId}/targets?periodIds(CSV)&pipelineId` | Target ต่อคน/ทีม/สรุป Pipeline | FORECAST_VIEW | ไม่ส่ง | `:153-164` |
| EP-08 | POST | `/forecast/summary` | คำนวณยอด Forecast สด + Preview ของร่าง | FORECAST_VIEW | ไม่ส่ง | `:166-175` · `forecast.api.ts:207-210` |
| EP-09 | GET | `/forecast/opportunities?periodId&pipelineId&teamId&employeeId&page&perPage` | ดีลของงวด (หน้าขอทีละ 100 ครบทุกหน้า) | FORECAST_VIEW | ไม่ส่ง | `:177-186` |
| EP-10 | POST | `/forecast/adjustments` | บันทึก Judgment + Manager Adjustment ทั้งชุด | FORECAST_JUDGMENT_EDIT **และ** FORECAST_ADJUST_EDIT | ส่งทุกครั้ง | `:188-198` |
| EP-11 | GET | `/forecast/configs/{configId}/periods?includeTotals` · `?snapshotOf={periodId}` | งวดของปี (+ยอด Target/Snapshot) · Snapshot ตอนปิด | FORECAST_VIEW | ไม่ส่ง | `:200-212` · `forecast.api.ts:224-233` |
| EP-12 | POST | `/forecast/periods/{periodId}/status` | ปิด / เปิดงวด (`action` close/reopen + reason + rowVersion) | CLOSE → FORECAST_PERIOD_CLOSE · REOPEN → FORECAST_PERIOD_REOPEN | ส่งทุกครั้ง | `:214-226` |
| EP-13 | GET | `/forecast/dashboard?year&level&quarter&periodId&pipelineId&teamId` | ข้อมูลกราฟ Dashboard | FORECAST_VIEW | ไม่ส่ง | `:228-241` |
| EP-14 | GET | `/forecast/history?type(CSV)&configId&periodId&fromDate&toDate&page&perPage` · `&format=XLSX` (ไม่ส่ง page) | ประวัติ (JSON) / ไฟล์ Excel | FORECAST_VIEW (+ธง exportHistory) | ไม่ส่ง | `:243-253` · `forecast.api.ts:247-267` |
| EP-15 | GET | `/forecast/filters?configId&periodId&purpose=TARGET\|ADJUST\|OVERVIEW\|DASHBOARD` | Pipeline · ทีม · พนักงาน · งวดปัจจุบัน · employeeCandidates | FORECAST_VIEW | ไม่ส่ง | `:255-264` · `forecast.api.ts:92-97` |
| EP-16 | PUT | `/forecast/configs/{configId}/targets` | บันทึก Target พนักงาน + ทีม (`version` ต่อช่อง) | FORECAST_TARGET_EDIT | ส่งทุกครั้ง | `:266-275` |

- header ทุกคำขอ: `Accept-Language` (th/en) · `X-Expected-Company` (บริษัทที่เลือก) · `Idempotency-Key` ตามตาราง · Authorization แนบโดย interceptor (`forecast.headers.ts:1-36`)
- Idempotency-Key: 1 key ต่อการกด · ส่งซ้ำ body เดิมหลังเน็ตหลุด/5xx/408/429 = key เดิม · ได้คำตอบชัด = ล้าง key (`forecast.headers.ts:38-65` · `forecast.api.ts:288-305`)
- query ที่ไม่อยู่ใน `allowedQuery` = throw ในหน้า (API ตอบ 400) · หลายค่า = comma ในพารามิเตอร์เดียว (`forecast.endpoints.ts:306-333`)
- คำตอบซอง `{timestamp,status,message,result,meta?}` · ผิดรูป = ForecastShapeError (`forecast.api.ts:127-135`, `:342-347`)
- Export XLSX: error มาเป็น Blob → อ่านเป็น JSON (เช่น 422 `FORECAST_HISTORY_EXPORT_EMPTY`) · ชื่อไฟล์จาก Content-Disposition · บันทึกด้วยลิงก์ `blob:` (`forecast.api.ts:252-267`, `:309-319` · `forecast.download.ts:10-20`)
- 409 = ล็อก (Block / งวดปิด) หรือ VERSION_CONFLICT ไม่ใช่ 423 (`forecast.endpoints.ts:82`)
- **page-registry เขียน path เก่า** (`/forecast/lookups`) ไม่ตรงโค้ดที่ใช้ `/forecast/context` + `/forecast/filters` (`page-registry.json:620-644` vs `forecast.endpoints.ts:90`, `:259`)

###### flow หลัก
- **เริ่มหน้า**: EP-01 + EP-02 พร้อมกัน → เลือก Config (Release ปีปัจจุบัน → Release ล่าสุด → ตัวแรก) → EP-15 + EP-03 `include=mapping` · ไม่มีสิทธิ์ดู Config = ใช้ `currentConfigId` ของ EP-01 (`forecast.backend.ts:118-129`, `:271-276`)
- **สถานะ Config**: draft → release → block (+ปลด block) · ลบได้เฉพาะ Draft · ปุ่มที่ทำได้มาจาก `actions[]` ของ EP-02 (VIEW, VERSIONS, EDIT, RELEASE, BLOCK, UNBLOCK, DELETE, COPY) (`forecast.types.ts:11`, `:17` · `forecast.endpoints.ts:106`)
- **ปุ่มบันทึกเดียวของ workspace** (`forecast.store.ts:2105-2203`): ตรวจ Target → ตรวจช่อง Config → EP-04 (ใหม่) หรือ EP-05 (แก้) → EP-16 (Target) → ถ้ามีร่าง Judgment/Adjustment: EP-08 Preview → เปิดหน้าตรวจสอบ → ยืนยัน = EP-10 (`:2220-2243`) · ล้มกลางทาง = บอกขั้นที่สำเร็จแล้ว ไม่ย้อน (`forecast.backend.ts:55-71`, `:164-181` · `forecast.store.ts:2209-2217`)
- Config ใหม่ยังไม่มี id งวด → จับคู่ Target กับงวดตาม "เดือนในช่วงวันที่ของงวด" (ไม่ใช้เลขเดือน · รองรับปีงบเริ่ม เม.ย.) (`forecast.backend.ts:285-317`)
- ทีมของ Target: hierarchy SALE_GROUP ส่ง `saleGroupId` · ORG_CHART ส่ง `positionId` (`forecast.store.ts:2143-2147`)
- **Review / รับทราบ**: EP-08 เตือน `FINAL_BELOW_CLOSED` = ต้องติ๊กรับทราบก่อนยืนยัน · `FINAL_NEGATIVE` = บันทึกไม่ได้ (`forecast.store.ts:1097-1101`, `:2224-2231`)
- **ปิดงวด**: ต้องมีเหตุผล · ปิดแล้วทิ้งร่าง Judgment/Adjustment + ร่าง Target ของเดือนนั้น · งวดสุดท้ายของปีปิดแล้วเปิดคืนไม่ได้ (เตือนก่อน) (`forecast.store.ts:2252-2299`, `:2264-2267` · `forecast.endpoints.ts:225`)
- ร่างเก็บในหน้าเท่านั้น (ไม่เก็บ server) · ปิด/Refresh แท็บมีเตือน (`forecast.ts:37-42`)
- Preview EP-08 หน่วง 200 ms ระหว่างพิมพ์ (`forecast.store.ts:137`, `:1129-1137`)

###### การคำนวณ / ตรวจค่าฝั่ง client
หน้า **ไม่คำนวณยอดรวมเอง** — ตัวเลขมาจาก EP-08/EP-13 · คิดเองเฉพาะร่างที่กำลังแก้ (`forecast.store.ts:189-194` · `forecast.api.ts:207`)
- Forecast Value ของดีลที่กำลังแก้ (`forecast.store.ts:1925-1931`):
  ```ts
  if (!e.in || d.overdue?.rule === 'separate') return 0;
  return cfgFor().openFormula === 'weighted' ? (amount * prob) / 100 : amount;
  ```
- แถว Manager Adjustment: `jd = judged − base` · `final = judged + adj` · กรอก Final → `delta = final − judged` · Pipeline "all" ใช้ `managerDelta` ของ Preview (`forecast.store.ts:1970-1976`, `:2005-2026`)
- ตรวจ Judgment: % ว่าง/<0/>100 ผิด · ยอดว่าง/<0 ผิด · เหตุผลบังคับ · Adjustment ที่ Δ≠0 ต้องมีเหตุผล (`forecast.store.ts:2059-2071`)
- ตรวจ Target: ติดลบ · ทศนิยม >2 · ≥15 หลัก = ผิด · แถว "รอโอน" กรอกได้แค่ 0 (`forecast.format.ts:37-44` · `forecast.store.ts:1872-1885`)
- ตรวจ Config: code บังคับ + ห้ามซ้ำ (ไม่สนตัวพิมพ์) · name บังคับ · ปีใหม่ต้องมีใน master ปีงบและยังไม่มี Config (`forecast.store.ts:2094-2103`)
- Dashboard (`forecast-dashboard.ts:80-138`): Target/Closed รวมเฉพาะเดือน `inRange` · กราฟเส้น Target/Final/Closed · แท่งทีม = Final, ขีด = Target · Pipeline Health วงกลม = committed+bestcase+pipeline+closed (omitted อยู่ในรายการแต่ไม่นับในวง) · Bridge = ก่อนปรับ → Judgment → Manager → Final · ซ่อนพนักงานที่ลาออกก่อนช่วง (ยกเว้นแถวรอโอน)
- ฉากทัศน์: % ของ Target = value/target×100 ปัดเต็ม · target 0 = `—` (`forecast-scenario.ts:49-50`)
- Coverage / Attainment = Final ÷ Target · Target 0 = `—` (`forecast.format.ts:57-60`)
- รูปแบบ: `B()` = จำนวนเต็มคั่นหลักพัน · `money2()` ทศนิยม 2 + รหัสสกุล (Dashboard) · `sgn()` `+150,000 / −50,000 / ±0` · `signedMoney` ทศนิยม 2 · `dateTime` `dd/MM/yyyy HH:mm` ปี พ.ศ. เมื่อภาษาไทย ตามเขตเวลาบริษัท (`forecast.format.ts:47-72`, `:151-157`)
- สกุลเงิน: `company.currency` ของ EP-01 · DEV ส่ง null → ใช้ THB (FAST-DEBT(API)) · เขตเวลา: `company.timezone` ไม่มี = Asia/Bangkok (`forecast.store.ts:358-364`, `:139`)
- ช่วงงวดนอก workspace = 12 เดือน (ปัจจุบัน −4 ถึง +7) (`forecast.store.ts:404-405`)

###### สิทธิ์ / role ที่เช็กในหน้า
- ธงจาก EP-01 (`forecast.wire.lookups.ts:31-39`, `:78-87`): canConfig (editConfig) · canConfigStatus · canTarget · canJudgment · canAdjust · canClose · canReopen · canExportHistory · canViewConfig
- ไม่มี canViewConfig → ซ่อนแท็บ Listing + Configuration (`forecast.store.ts:375-378`)
- ปุ่ม Export: ธง exportHistory และ EP-14 ต้องเป็น LIVE (mock ไม่มีไฟล์) (`forecast.store.ts:205-208` · `forecast.backend.ts:233-236`)
- EP-11 ตอบ 403 = ถือว่าไม่มีงวด (`forecast.store.ts:183-187`)
- ซ่อนปุ่มเพื่อ UX เท่านั้น ด่านจริงอยู่ที่ API (`forecast.store.ts:370-373`)

###### mock vs live (ตอบคำถาม nginx 15/12)
- **วันนี้ทุก endpoint เป็น LIVE** (`FORECAST_ENDPOINTS[*].mode = 'LIVE'` · FAST-DEBT ยังไม่ยืนยันว่า deploy DEV ครบ) (`forecast.endpoints.ts:84-277` · `forecast.backend.ts:265`)
- MOCK เกิดเมื่อ: `config.mock = true` (เครื่อง dev) หรือเส้นต้นทาง id เป็น MOCK (ลดตามสาย `EP_ID_SOURCES`) (`forecast.backend.ts:95-97` · `forecast.endpoints.ts:340-389`)
- **LIVE ไม่ตกไปข้อมูลจำลอง**: 404 = ไม่พบ · 0/5xx = ข้อผิดพลาด + traceId (`forecast.backend.ts:77-78`)
- คอมเมนต์ใน `forecast.ts:19` และ `page-registry.json:620-644` ยังเขียนว่า "เรียก API จริงก่อนแล้วตกไป mock" — **ตกรุ่น** ขัดกับ `forecast.backend.ts:77`
- ป้าย "ข้อมูลตัวอย่าง" ต่อส่วนจอ ตามเส้นที่ส่วนนั้นใช้ (`forecast.endpoints.ts:391-401` · `forecast.backend.ts:99-102`) · mock มีตัวเลือกบริษัท/บทบาทจำลอง (`forecast.backend.ts:104-112`)
- หน้า Forecast **ไม่เรียก `/mockup-api`** (ไม่มี import `core/mockup` ใน `features/forecast` · grep) · `forecast.mock.ts` import แค่ types (`forecast.mock.ts:1-40`)

###### core/mock/workbook-forecast.ts · workbook-cast.ts · core/mockup/*
- `buildWorkbookForecast()` สร้างดีล/พนักงาน/ทีม/Target รายเดือนจาก lead ของบริษัทใน Seed Workbook (HOT 80% committed · WARM 60% bestcase · COLD 40% pipeline · NEW/INACTIVE 20% · WON 100% closed · LOST 0% omitted · ดีล ≤60 · คน ≤8 · Target ≥300,000 ปัด 1,000) (`web/src/app/core/mock/workbook-forecast.ts:19-50`)
- ถูกเรียกจาก `mockup-workbook.ts` → เขียนเอกสาร `ref.forecast` (`web/src/app/core/mockup/mockup-workbook.ts:68-70`) · **แต่ `forecast.mock.ts` ไม่อ่าน `ref.forecast`** (grep ไม่เจอใน `features/forecast`) → ใช้ไม่ได้กับหน้า Forecast ปัจจุบัน (ยังไม่ยืนยันว่ามีตัวอ่านอื่น)
- `core/mockup/*` = client ของเซิร์ฟเวอร์ไฟล์ `/mockup-api` (`/health`, `/ds-all`, journal, uploads) (`web/src/app/core/mockup/mockup-client.ts:1-50`) · nginx ตอบ 404 แล้ว (`web/docker/nginx.conf:105-107`)

###### หน้า JSF เดิมที่ตรงกัน
- ไม่มี (ต้นแบบ HTML v19 เท่านั้น) (`forecast.ts:14`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- ไม่ได้ตรวจว่า DEV ตอบครบ 16 เส้น (FAST-DEBT ใน `forecast.endpoints.ts:84`)
- EP-01 `company.currency` = null บน DEV (`forecast.store.ts:361`)
- ร่างที่ยังไม่บันทึกหายเมื่อปิดแท็บ (ไม่มี draft บน server)
- chip ชั่วคราวของพนักงานที่เพิ่มยังไม่แสดง (FAST-DEBT REQ) (`forecast.store.ts:347`)

---

##### core/live/dashboard-api.live.ts (หน้า CRM home เดิม)
- route `/dashboardapi?action=summary|schedules` → `GET {svc}/dashboard?movementTypeId&startDate&endDate&page&perPage` และ `GET {svc}/dashboard/schedules?viewMode&date&dateFrom&dateTo&movementTypeId` · summary เติมรูปให้รายการที่ไม่มี `attachFile` จาก `GET {svc}/prospects?page=1&pageSize=500` (จับคู่ด้วยชื่อ) · ไม่ใช่ JSON = `{status:502}` (`web/src/app/core/live/dashboard-api.live.ts:1-83`)
- คอมเมนต์บอก "triplesale-service" แต่ใช้ `get()` = svc (`dashboard-api.live.ts:3`, `:69-73`)
- **ไม่มีไฟล์ใด (นอก spec) เรียก `dashboardApiRoutes`** (grep) → ไม่ได้ใช้ในหน้าที่อยู่ในขอบเขตนี้ (ยังไม่ยืนยันว่าหน้า home ใช้ทางอื่น)

---

### 2.5 เอกสารขาย: Smart Doc · เอกสารงานขาย (sales-docs) · เอกสารประกอบ (supporting-docs)

> ขอบเขต: `web/src/app/features/smart-doc`, `web/src/app/features/sales-docs`, `web/src/app/features/supporting-docs` และส่วนของ core ที่ 3 feature นี้ใช้
> prefix: `web/` = `C:\git\triple_sales_web` · `jsf/` = legacy-src/crm/web/pages · อ่านอย่างเดียว ไม่ได้ build / รัน
> คำว่า "svc (triplesales-api)" = `api.service` → `/api/v1` (dev-tps/live), `/tps-api/api/v1` (docker/prod) ตาม brief
> ข้อที่ไม่ได้เห็นเองในโค้ดติด `(ยังไม่ยืนยัน)`

#### ภาพรวมสั้น

| feature | route | ทำงานกับ backend จริงไหม | หมายเหตุ |
|---|---|---|---|
| smart-doc | `sales/smart-doc/:doc` · `sales/smart-doc/:doc/:id` (`:doc` = qt / so / do / rv) | **live** — svc (triplesales-api) ตรง ไม่มีทาง mock | เขียนใหม่ด้วยมือ · route เก่า `sales/receipts*` redirect มาที่ `sales/smart-doc/rv` (`web/src/app/app.routes.ts:124-126`) |
| sales-docs | `sales/docs/:type` · `sales/docs/:type/:id` (`:type` = qt / bk / ob / aq / ad) | **mock เท่านั้น** — live แสดง `<ts-live-missing />` | พอร์ต 1:1 จาก JSF (engine ที่ generate มา) · ไม่มี API บันทึก / ไม่มี API รายการ |
| supporting-docs | `crm/supporting-docs` · `crm/supporting-docs/:type` · `crm/supporting-docs/:type/:id` | **mock เท่านั้น** — live แสดง `<ts-live-missing />` | API เดิม `/documents` ถูกถอด 17/12/2026 รอ SPD-N01..05 |

route ทั้งหมดอยู่ที่ `web/src/app/app.routes.ts:40-42` (supporting-docs) และ `:54-57` (sales-doc-list/form, smart-doc-list/form)

#### ส่วนของ core ที่เกี่ยวข้อง

| ส่วนของ core | 3 feature นี้ใช้ไหม | อ้างอิง |
|---|---|---|
| `core/live/attach-file-type.live.ts` | **ไม่ใช้** — grep `core/` ในไฟล์ .ts ของ 3 feature ไม่พบ import นี้ · sales-docs โหลด `assets/java-js/attach_file_types.js` แทน | `web/src/app/features/sales-docs/form/sales-doc-form-base.ts:116` |
| `core/mock/company-letterhead.ts` | **ไม่ใช้** (grep ไม่พบ) · Smart Doc ใช้หัวบริษัทจาก `GET /smart-docs/options?sets=company` แทน | `web/src/app/features/smart-doc/smart-doc.wire.ts:381-414` |
| `core/mockup/*` | **ไม่ใช้** (grep ไม่พบ) | — |
| `core/http/file-url.ts` | **ไม่ใช้** (grep ไม่พบ) | — |
| `core/http/avatar-blob.service.ts` | Smart Doc ใช้โหลดโลโก้บริษัทเป็น blob (GET ผ่าน `serviceUrl` ตัด prefix `/api/v1`) | `web/src/app/core/http/avatar-blob.service.ts:21-35` · `web/src/app/features/smart-doc/smart-doc-form.store.ts:165-169` |
| `core/mock/crm-seed` | mock ของ sales-docs และ supporting-docs ใช้ชุดลูกค้า / พนักงาน / "วันนี้" ร่วมกัน | `web/src/app/features/sales-docs/form/sales-doc.mock.ts:22` · `web/src/app/features/supporting-docs/supporting-doc.mock.ts:17` |
| `upload.maxBytes` | supporting-docs ใช้เป็นเพดานไฟล์แนบ · ค่า 14,680,064 ไบต์ (14 MB) ทุก env · default `{ maxBytes: 14_680_064, hardCapBytes: 15_000_000 }` | `web/src/app/core/config/app-config.ts:107` · `web/config/dev/app-config.json:20` · `web/config/live/app-config.json:28` · `web/src/app/features/supporting-docs/form/supporting-doc-form-base.ts:75`, `:195` |
| `core/dom/load-script`, `core/dom/swal`, `core/dom/drag-scroll` | sales-docs / supporting-docs ใช้โหลด script JSF เดิม + SweetAlert | `web/src/app/features/sales-docs/form/sales-doc-form-base.ts:4-6` · `web/src/app/features/supporting-docs/form/supporting-doc-form-base.ts:4-5` |

---

##### Smart Doc — ใบเสนอราคา / ใบจอง / ใบส่งสินค้า / ใบรับเงิน (`smart-doc`)

**Route / ไฟล์หลัก**
- `sales/smart-doc/:doc` = รายการ · `sales/smart-doc/:doc/:id` = ฟอร์ม (`:id` = `new` คือสร้างใหม่) (`web/src/app/app.routes.ts:54-57`)
- page-registry: `smart-doc-list` `web/src/app/core/navigation/page-registry.json:672-696` (status live-ui · legacy = mockup HTML `docs/smartdoc/Triple_Sales_Smart_Doc_Mockup_QT_SO_DO_RV_v1.html`) · `smart-doc-form` `:698-722`
- ไฟล์ (ใต้ `web/src/app/features/smart-doc/`):
  - `smart-doc.kinds.ts` — นิยามชนิดเอกสาร 4 ชนิด
  - `smart-doc.api.ts` — เรียก API
  - `smart-doc.wire.ts` — แปลงค่าไป/กลับ + error
  - `smart-doc.calc.ts` — คำนวณยอดแบบ preview
  - `smart-doc.types.ts` · `smart-doc.form-model.ts` · `smart-doc-form.store.ts` · `smart-doc-form.ts/.html`
  - `smart-doc-list.ts/.html` · `smart-doc-pickers.ts` · `smart-doc.permissions.ts` · `smart-doc-error.ts`

**ชนิดเอกสาร** (`web/src/app/features/smart-doc/smart-doc.kinds.ts:40-104`, `resourcePath()` `:113-117`)

| slug | ชนิด | resource | สาขา | ลูกค้า | รายการ | ผู้ติดต่อ | ที่ส่งของ | เลขอ้างอิง (refDocNo) | หัก ณ ที่จ่าย | ร่างจาก | พนักงานขายบังคับ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| qt | QT ใบเสนอราคา | `quotations` | มี | `prospectId` | จำนวน × ราคา | มี | — | มี | — | — | ไม่ |
| so | SO ใบจอง | `sales-orders` | มี | `prospectId` | จำนวน × ราคา | มี | — | — | — | QT → `sales-order-draft` | ไม่ |
| do | OB ใบส่งสินค้า (บนจอเรียก DO) | `outbound-deliveries` | มี | `prospectId` | จำนวน × ราคา | มี | มี (`shippingPoint`) | — | — | SO → `outbound-delivery-draft` | **ใช่** (server ตอบ 422 ถ้าไม่ส่ง · OB-W2) |
| rv | RV ใบรับเงิน | `receipts` | **ไม่มี** (ส่ง branch = 400) | `payerProspectId` | ยอดเงิน (`amount`) | — | — | — | มี | SO หรือ OB → `receipt-draft` | ไม่ |

**สายเอกสาร (สายอ้างอิง)**
- QT → SO → OB → RV · RV ดึงร่างได้ทั้งจาก SO และ OB (`smart-doc.kinds.ts:40-104` · `docs/smartdoc/smartdoc-api-spec.md:55-58`)
- ร่าง (draft) ไม่บันทึกอะไร · หน้าจอเอาร่างมาเติมฟอร์ม แล้วตอนบันทึกส่ง POST ของเอกสารปลายทางพร้อม `items[].source{docType,docId,lineNo}` (`docs/smartdoc/smartdoc-api-spec.md:85-89`)
- บรรทัดที่มาจากร่างถูกล็อกการเลือกสินค้า (ปุ่มเลือกสินค้าถูก disable) (`smart-doc-form.html:394-584` · `smart-doc.form-model.ts:644-646` `linesLocked`)
- ล้างการอ้างอิงได้ด้วย `clearRef` (`smart-doc-form.store.ts:383-386`)
- รายละเอียดใบมี `flowRef.docId` ต่อบรรทัด (QA SMD-058) (`smart-doc.types.ts:128-155`)
- ข้อจำกัด: ไม่มี filter "ยังไม่ถูกอ้างอิง" / "ยอดค้างส่ง" → pop-up แสดงทุกใบของลูกค้า (FAST-DEBT `smart-doc-pickers.ts:243` · spec `:133`)

**status flow**
- สถานะเป็น master `trackingStatuses` ที่โหลดจาก `GET /smart-docs/options` ต่อชนิดเอกสาร · หน้าจอ**ไม่ฝังลำดับสถานะเอง**
- footer มี select สถานะ + ปุ่มเปลี่ยน → `POST /{resource}/{id}/status-changes` body `{trackingStatusId, version}` (`smart-doc.api.ts:206-223` · `smart-doc-form.store.ts:456-478` · `smart-doc-form.html:828-861`)
- server เป็นผู้ตรวจว่าสถานะเปลี่ยนได้ไหม (สถานะต้องเป็นของชนิดเอกสารนั้น · spec `:82`) · กติกาการเปลี่ยนจริง (ยังไม่ยืนยัน — อยู่ฝั่ง API)
- แสดงชื่อสถานะจาก `trackingStatus.name` ของ server (spec `:135`)

**สิทธิ์ที่ต้องมี** (เข้าหน้า)
- `MODULE_SMART_DOC` (`page-registry.json:672-696`, `:698-722` · ค่าคงที่ `web/src/app/core/permissions/roles.ts:78`)

**หน้าจอ / ส่วนประกอบ**

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| รายการ | ตัวกรอง txNo, ช่วงวันที่, สถานะ (จาก options), sort `-txDate/txDate/-txNo/txNo/±netAmountAfterVat` · perPage 20/50/100 · ปุ่มก่อน/ถัดไป · คอลัมน์ txNo, วันที่, ลูกค้า, ref (ไม่มีใน QT), พนักงานขาย (เฉพาะชนิดที่มีสาขา), ยอดรวม, สถานะ | `smart-doc-list.ts` · `smart-doc-list.html` |
| ฟอร์ม — หัว | โลโก้ + ชื่อบริษัท / เลขภาษี / สาขา / ที่อยู่ / โทร, เลขเอกสาร, สถานะ, เลือกสาขา | `smart-doc-form.html:1-49` |
| ฟอร์ม — แถบ error | banner ตามชนิด error + traceId + ปุ่มโหลดใหม่เมื่อ VERSION_CONFLICT · ข้อความเมื่อไม่มีสิทธิ์ / ลูกค้าถูกซ่อน | `smart-doc-form.html:51-61` · `smart-doc-error.ts` |
| ฟอร์ม — ลูกค้า | ปุ่มเลือกลูกค้า (prospect), แท็บย่อย ลูกค้า / ใบกำกับภาษี / ที่ส่งของ (ที่ส่งของเฉพาะ OB), ช่องที่ถูกปิดบังเป็น readonly `****`, ผู้ติดต่อ, เลขที่สัญญา (QT) | `smart-doc-form.html:63-244` |
| ฟอร์ม — ข้อมูลเอกสาร | ปุ่มหาเอกสารต้นทาง (ใบใหม่เท่านั้น), วันที่, พนักงานขาย (OB มี *), คลังสินค้า (SO/OB ไม่บันทึก), refDocNo (QT), ชนิด VAT, วิธีชำระ, เครดิตเทอม, วันครบกำหนด (มาจาก server) | `smart-doc-form.html:246-392` |
| ฟอร์ม — รายการ | QT/SO/OB: จำนวน / หน่วย / ราคา / ส่วนลด ("0 / 10%") · RV: ยอดเงิน · VAT (placeholder 7%) · ยอดบรรทัด · หมายเหตุ · ลบแถว | `smart-doc-form.html:394-584` |
| ฟอร์ม — ส่วน RV | หัก ณ ที่จ่าย ("3% / 500"), เลขใบกำกับภาษี (server ออก), ตารางรับชำระ (วิธี, ชนิดสื่อ, เลขสื่อ, วันที่, ยอด, หมายเหตุ), บรรทัดยอดที่รับแล้ว vs ยอดที่ต้องรับ | `smart-doc-form.html:586-737` |
| ฟอร์ม — ท้ายเอกสาร | หมายเหตุ, ส่วนลดท้ายบิล (QT/SO/OB "0 / 5%" · RV บาท), ข้อความ "ไฟล์แนบปิดอยู่", สรุปยอด server vs preview (ส่วนลดเอกสารก่อนหน้า, หัก ณ ที่จ่าย, payAmount) | `smart-doc-form.html:739-826` |
| ฟอร์ม — footer | กลับ, เลือกสถานะ + เปลี่ยนสถานะ, บันทึก | `smart-doc-form.html:828-861` |
| dialog เสร็จ | แสดงเลขเอกสาร / `netAmountAfterVat` / สถานะ จาก response | `smart-doc-form.html:889-918` |
| pop-up เลือกลูกค้า | ค้นด้วยคำค้น / รหัส · ไม่มีปุ่มสร้างลูกค้าใหม่ | `smart-doc-pickers.ts:97-130` |
| pop-up เลือกสินค้า | ค้น `materials` perPage 50 | `smart-doc-pickers.ts:206-238` |
| pop-up เอกสารต้นทาง | list ของชนิดต้นทาง perPage 50 · กรอง `prospectId` เมื่อเลือก "เฉพาะลูกค้านี้" | `smart-doc-pickers.ts:340-384` |
| print / preview / ลงนาม / ไฟล์แนบ | **ไม่มี** · ไม่มี API PDF / ไม่มี API อัปโหลด | FAST-DEBT(REQ) `smart-doc-form.ts:50-54` |

**ผู้ใช้ทำอะไรได้**
- ดูรายการ + กรอง + เรียง + แบ่งหน้า
- สร้างใบใหม่ (POST) · เปิดใบเดิม · แก้ (PATCH เฉพาะช่องที่เปลี่ยน)
- เลือกลูกค้า → ระบบเติมข้อมูลลูกค้า / ใบกำกับภาษี / ผู้ติดต่อให้ (`smart-doc.form-model.ts:305-337` `applyProspect` · `smart-doc-form.store.ts:286-298`)
- เลือกสินค้า → เติมหน่วยฐาน, ราคาขายมาตรฐาน (ถ้าไม่ถูกปิดบัง), VAT (`smart-doc-form.store.ts:311-331`)
- ดึงร่างจากเอกสารต้นทาง (SO/OB/RV) → เติมฟอร์ม · ระบบเรียก `materials?materialIds=` เพิ่มเพื่อเอาชื่อสินค้า (สูงสุด 100) (`smart-doc-form.store.ts:344-367` · `smart-doc.form-model.ts:340-398`)
- ถ้ามีสาขาเดียว ระบบเลือกให้ (`smart-doc-form.store.ts:186-191`)
- เปลี่ยนสถานะ
- RV: กรอกตารางรับชำระหลายแถว + หัก ณ ที่จ่าย 1 ค่า
- โหลดใหม่เมื่อมีคนแก้ก่อน (409 VERSION_CONFLICT) (`smart-doc-form.store.ts:211-224`)

**API ที่เรียก** (ทั้งหมดผ่าน `config.serviceUrl(path)` = svc (triplesales-api) `/api/v1` · page URL `sales/smart-doc/:doc[/:id]`)
- header: GET ใส่ `Accept-Language` · POST/PATCH ใส่ `Accept-Language` + `Content-Type` + `X-Expected-Company` = บริษัทใน session (`auth.session().branch.id`) (`smart-doc.api.ts:61-73`, `:237-245`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/api/v1/{quotations\|sales-orders\|outbound-deliveries\|receipts}?page&perPage&sort&txNo&fromDate&toDate&trackingStatusId&branchId&salePersonId&prospectId` | svc (triplesales-api) | รายการ · ตัดค่าว่าง · page 1 ไม่ส่ง · sort `-txDate` ไม่ส่ง · `branchId/salePersonId` ส่งเฉพาะชนิดที่มีสาขา | `smart-doc.api.ts:124` · `smart-doc.wire.ts:43-61` |
| GET | `/api/v1/{resource}/{id}` | svc | เปิดใบเดียว | `smart-doc.api.ts:129` |
| GET | `/api/v1/quotations/{id}/sales-order-draft` | svc | ร่างใบจองจาก QT | `smart-doc.api.ts:134-138` · `smart-doc.kinds.ts:40-104` |
| GET | `/api/v1/sales-orders/{id}/outbound-delivery-draft` | svc | ร่างใบส่งสินค้าจาก SO | เดียวกัน |
| GET | `/api/v1/sales-orders/{id}/receipt-draft` · `/api/v1/outbound-deliveries/{id}/receipt-draft` | svc | ร่างใบรับเงิน | เดียวกัน |
| GET | `/api/v1/smart-docs/options?txType=<QT\|SO\|OB\|RV>&sets=trackingStatuses,branches,salePersons,units,vatTypes,receiveMethods,company` | svc | master ของฟอร์ม + หัวบริษัท (`logoUrl`) | `smart-doc.api.ts:41-49`, `:141-145` · `smart-doc.wire.ts:381-414` |
| GET | `/api/v1/smart-docs/materials?q&materialIds&page&perPage` | svc | ค้นสินค้า / เติมชื่อสินค้าของร่าง | `smart-doc.api.ts:148-160` |
| GET | `/api/v1/smart-docs/prospects?q&prospectId&page` | svc | ค้นลูกค้า / ดึงลูกค้า 1 ราย (`prospect(id)`) · ผลมีแค่ id/code/name หลัง MR !949 | `smart-doc.api.ts:163-169`, `:175-177` |
| GET (blob) | `logoUrl` ของบริษัท (เช่น `/company-logo` ตาม SMD-082) | svc | โลโก้หัวเอกสาร | `smart-doc.types.ts:286-297` · `smart-doc-form.store.ts:165-169` |
| POST | `/api/v1/{resource}` + `Idempotency-Key` | svc | สร้าง · ใช้ key เดิมซ้ำถ้า body เดิมและ error แบบลองใหม่ได้ (status 0/408/429/≥500) | `smart-doc.api.ts:77-79`, `:85-102`, `:182-194` |
| PATCH | `/api/v1/{resource}/{id}` `Content-Type: application/merge-patch+json` | svc | แก้ · ส่งเฉพาะ diff + `version` | `smart-doc.api.ts:197-203` · `smart-doc.form-model.ts:566-635` |
| POST | `/api/v1/{resource}/{id}/status-changes` body `{trackingStatusId, version}` | svc | เปลี่ยนสถานะ | `smart-doc.api.ts:206-223` |

**การคำนวณ / ตรวจค่าฝั่ง client**
- **หลักการ**: ยอดฝั่ง client เป็น preview เท่านั้น ไม่ส่งไป server · server เป็นผู้ตัดสินยอดจริง (`smart-doc.calc.ts` ทั้งไฟล์ · spec `:80`, `:113`)
- หน้าจอแสดงยอดจาก server ถ้า RV ยังไม่แก้ยอด ไม่อย่างนั้นแสดง preview (`smart-doc-form.ts:100-106` `serverAmounts`)
- การปัดเศษ: `r2(n) = Math.round(n*100)/100` (`smart-doc.calc.ts:30`) — ไม่มีแก้ float noise แบบ sales-docs
- ส่วนลด `discountOf(text, base)`: ลงท้าย `%` = base × p / 100 · ไม่ใช่ = บาท · ตัดให้อยู่ในช่วง 0..base แล้ว r2 (`smart-doc.calc.ts:39-44`)
- อัตรา VAT `rateOf`: ช่องว่าง = 7% (เฉพาะ preview · server เติมจากกลุ่มสินค้าจริง) (`smart-doc.calc.ts:47-50`)
- แยก VAT `splitVat` (`smart-doc.calc.ts:52-59`):
  - `EXEMPT` → vat = 0
  - `INCLUDE` → before = r2(net / (1 + rate)) · vat = r2(net − before)
  - อื่น ๆ (`EXCLUDE`) → vat = r2(net × rate)
- `splitByRate`: รวมยอดของแต่ละอัตรา VAT ก่อน แล้วค่อยแยก VAT ต่ออัตรา (ไม่ใช่ทีละบรรทัด) (`smart-doc.calc.ts:62-76`)
- **QT / SO / OB `calcQty`** (`smart-doc.calc.ts:79-114`):
  - ต่อบรรทัด: a = r2(qty × price) · d = discountOf(ส่วนลดบรรทัด, a) · n = r2(a − d)
  - net = ผลรวม n · extra = discountOf(ส่วนลดท้ายบิล, net)
  - เฉลี่ยส่วนลดท้ายบิลลงบรรทัดตามสัดส่วน r2(extra × n / net) · บรรทัดบวกสุดท้ายรับเศษ
  - แยก VAT ต่ออัตรา → afterVat = beforeVat + vat · toReceive = afterVat · wht = 0
- **RV `calcAmount`** (`smart-doc.calc.ts:125-151`):
  - ยอดบรรทัดเป็น `amount` (ไม่มีจำนวน × ราคา) แยก VAT ต่ออัตรา
  - ส่วนลดท้ายบิลของ RV เป็น**บาทเท่านั้น** — `bahtDiscount` ถ้ามี `%` = 0 · ไม่ clamp (`smart-doc.calc.ts:117-119`)
  - wht = discountOf(ข้อความหัก ณ ที่จ่าย, beforeVat) — เช่น 3% ของ 832,710.28 = 24,981.31
  - toReceive = r2(afterVat − wht − extraDiscount)
  - ส่วนลดท้ายบิล**ไม่ลด**ฐานภาษีและฐานหัก ณ ที่จ่าย (QA SMD-12 · `docs/fast-specs/SMD-12-web-rv-extra-discount.md`)
- RV ยอดรับชำระ: `sumPayments` (`smart-doc.calc.ts:153-155`) · ยอดที่ต้องรับ `receiptDue` = payAmount − witholdingtaxAmount − extraDiscountAmount · ช่องไหนถูกปิดบัง = แสดง `****` (`smart-doc.calc.ts:161-167`) · หน้าจอแสดงส่วนต่าง `payDiff` (`smart-doc-form.ts:111`)
  - กติกา "ผลรวม payments ต้องเท่ายอดที่ต้องรับ" ตรวจที่ server → 422 `payments INVALID` (spec `:83`) · client แค่แสดงส่วนต่าง
- มัดจำ / ชำระล่วงหน้า / งวด: **ไม่มี** ใน Smart Doc — วิธีชำระมีแค่ `creditTerm` (FAST-DEBT(REQ) `smart-doc-form.ts:50-54`) · เปลี่ยนวิธีชำระล้างค่า creditTerm (`smart-doc-form.ts:161-166`) · COLLECT_TYPES `:35-42`
- ชนิดสื่อการชำระ `PaymediumType` = `-` / `PO` / `CPO` / `CO` / `CSH` (`smart-doc.types.ts:10` · `smart-doc-form.ts:43`)
- หลายสกุลเงิน: แถวรายการมีช่อง `currency` (`smart-doc.types.ts:37-38`) · **ไม่มีการแปลงสกุลเงิน**ในหน้าจอ · ยอดจัดรูปแบบด้วย `money()` en-US ทศนิยม 2 ตำแหน่ง (`smart-doc.wire.ts:106-111`)
- ตัวอักษรบาทไทย: **ไม่มี** ใน Smart Doc
- จำนวนแสดงด้วย `quantityText` ตัดศูนย์ท้าย ทศนิยมสูงสุด 5 ตำแหน่ง (`smart-doc.wire.ts:97-103`)
- ตัดคอมมา / ช่องว่างก่อนส่ง `cleanNumber` (`smart-doc.wire.ts:76-79`) · ตัวเลขทุกตัวส่งเป็น string (spec `:78`)
- ตรวจค่า:
  - RV ส่วนลดท้ายบิลต้องเป็นบาท: regex `BAHT_TEXT = /^\d{1,16}(\.\d{1,5})?$/` → ข้อความ `err.bahtFormat` (`smart-doc.wire.ts:82-88` · `smart-doc-form.store.ts:430-447`)
  - ตอนบันทึกตัดแถวว่างทิ้ง · PATCH ที่ไม่มีอะไรเปลี่ยน → toast "ไม่มีการเปลี่ยนแปลง" ไม่ยิง API (`smart-doc-form.store.ts:390-427`)
  - ห้ามส่งค่า `****` กลับ — ช่องที่ถูกปิดบังถูกตัดออกจาก body (`smart-doc.form-model.ts:484-514` · `isMasked` `smart-doc.wire.ts:533-537`)
  - ไม่ส่ง `customer` / `taxInvoice` ถ้าไม่ต่างจากค่าตั้งต้น (server คัดลอกให้เอง) · เปลี่ยนลูกค้าแล้วไม่ส่ง customer (`smart-doc.form-model.ts:484-514`, `:566-635`)
  - ส่ง `vatValue` เฉพาะเมื่อผู้ใช้เปลี่ยนจากค่าตั้งต้น (`smart-doc.form-model.ts:413-431`)
  - `creditTerm` ส่งเป็นตัวเลข · `contractNumber` ส่งเฉพาะ QT (`smart-doc.form-model.ts:520-536`)
  - ตรวจกติกาอื่น (บังคับกรอก ฯลฯ) ที่ server · 422 → ผูกข้อความเข้าช่องตาม `details[].field` (HEADER_FIELDS / NESTED_FIELD) (`smart-doc-form.store.ts:46-64`, `:482-496` · `smart-doc.wire.ts:518-530`)
- วันที่เริ่มต้น = วันนี้ตามเวลา Asia/Bangkok (`smart-doc-form.store.ts:66-69`)
- รายการ: เพดานหน้าต่าง `page × perPage ≤ 10,000` คุมปุ่มถัดไป (`smart-doc.wire.ts:32-36` · `smart-doc-list.ts:115-119`)

**สิทธิ์ / role ที่เช็กในหน้า**
- รหัส 16 ตัว: `SMART_DOC_<QUOTATION|SALES_ORDER|OUTBOUND_DELIVERY|RECEIPT>_<VIEW|CREATE|EDIT|STATUS_CHANGE>` (`smart-doc.permissions.ts`)
- ปุ่มสร้างในรายการ = `SMART_DOC_<X>_CREATE` (`smart-doc-list.ts:91-95`)
- ฟอร์ม: `mayWrite` = CREATE (ใบใหม่) / EDIT (ใบเดิม) · `mayChangeStatus` = STATUS_CHANGE (`smart-doc-form.store.ts:118-119`) · `canWrite` ต้องไม่ forbidden / ไม่กำลังบันทึก / ไม่กำลังโหลด / ลูกค้าไม่ถูกซ่อน (`:120-124`)
- ถ้า session **ไม่มีรหัสชุดนี้เลยสักตัว** → ไม่ซ่อนปุ่ม ปล่อยให้ API ตอบ 403 เอง · FAST-DEBT(PERM) (`smart-doc.permissions.ts:6`, `:28-42`)
- 403 `FIELD_NOT_EDITABLE` จากการแก้ลูกค้าที่ไม่มีสิทธิ์ → `customerHidden` (QA SMD-049) (`smart-doc.form-model.ts:652-654`)
- sort ตามยอดเงินถ้าได้ 403 → ซ่อนตัวเลือกยอดเงินแล้วถอยไป `-txDate` (`smart-doc-list.ts:229-237`) · ยอดที่ถูกปิดบังแสดง `****` (`:186-190`)
- error kind: `VALIDATION_ERROR`→VALIDATION · `FIELD_NOT_EDITABLE`→FORBIDDEN · `COMPANY_CHANGED` · `VERSION_CONFLICT` · `IDEMPOTENCY_KEY_MISSING`→BAD_REQUEST (`smart-doc.wire.ts:486-504`) · 400 log แค่ code + traceId (`smart-doc-form.store.ts:482-496`)
- ปุ่ม PL-OP-QT-01..05 ในหน้า Opportunity (เมนูสร้างเอกสาร) · QT-04 สร้างใบรับเงิน = `Pipeline_Opportunity_Edit` + `MODULE_SMART_DOC` (`web/src/app/core/permissions/access-buttons.ts:147-151`, `:1961`)

**mock vs live**
- **live ทั้งหมด** · ไม่พบโค้ด mock ใน feature นี้ (ไม่มีไฟล์ `*.mock.ts`) · ถ้ารันในโหมด `mock: true` ก็ยังยิง svc (ยังไม่ยืนยันว่าทำงานได้ใน env mock)

**หน้า JSF เดิมที่ตรงกัน**
- ไม่มีหน้า JSF ตรง ๆ · legacy = mockup HTML `docs/smartdoc/Triple_Sales_Smart_Doc_Mockup_QT_SO_DO_RV_v1.html` (`page-registry.json:672-696`)
- ใบรับเงินเดิมของ JSF: `jsf/sales_doc_rv.xhtml`, `jsf/sales_doc_rv_list.xhtml`, `jsf/sales_doc_rv2_form.xhtml` (มีไฟล์อยู่ · ไม่ได้อ่านเนื้อหา) · หน้าเว็บ `sales/receipts*` เดิม redirect มา Smart Doc RV แล้ว

**ข้อสังเกต / ยังไม่ยืนยัน**
- FAST-DEBT(REQ) (`smart-doc-form.ts:50-54`):
  - วิธีชำระอื่น (เงินสด / งวด / มัดจำ / ล่วงหน้า) ไม่ส่ง API
  - คลังสินค้า SO/OB ไม่ส่ง
  - ไฟล์แนบปิด
  - แท็บใบกำกับภาษีขาย / รายการลงบัญชีของ RV แสดงอย่างเดียว
  - หัก ณ ที่จ่ายได้ค่าเดียวทั้งใบ
  - **ไม่มีหน้า print**
- RV ส่วนลดท้ายบิลรับเฉพาะบาท แต่ QT/SO/OB รับทั้ง % และบาท — ระวังเวลาทำ mobile ให้ตรง
- สถานะ / การเปลี่ยนสถานะทั้งหมดขึ้นกับ master ของ server · ลำดับสถานะจริงต้องดูฝั่ง API
- `smart-doc.calc.ts` ใช้ `Math.round(n*100)/100` ตรง ๆ (ไม่แก้ float noise) → preview อาจต่างจาก server 0.01 ในเคสขอบ (ยังไม่ยืนยัน)

---

##### เอกสารงานขาย (แบบพอร์ตจาก JSF) (`sales-docs`)

**Route / ไฟล์หลัก**
- `sales/docs/:type` = รายการ · `sales/docs/:type/:id` = ฟอร์ม (`web/src/app/app.routes.ts:54-57`)
- `:type` = `qt` (ใบเสนอราคา) · `bk` (ใบจอง / ใบสั่งขาย) · `ob` (ใบส่งสินค้า) · `aq` (ใบเสนอราคารถยนต์ auto-dealer) · `ad` (ใบจองรถยนต์ auto-dealer) (`web/src/app/features/sales-docs/sales-doc-types.ts:6-8`)
- `:id` = `new` เสมอ (ไม่มี API บันทึก/เปิดใบ) · type ผิด → `/not-found` (`sales-doc-form.ts` · page-registry `:746-775`)
- page-registry: `sales-doc-list` `web/src/app/core/navigation/page-registry.json:724-744` ("ตารางว่างเสมอเพราะยังไม่มี API") · `sales-doc-form` `:746-775`
- ไฟล์ (ใต้ `web/src/app/features/sales-docs/`):
  - `list/sales-doc-list.ts` · `list/sales-doc-list-view.ts` · `list/sales-doc-list.engine.ts` · `list/sales-doc-list.mock.ts` · `list/sales-doc-list-backend.ts`
  - `form/sales-doc-form.ts` · `form/sales-doc-form-base.ts` · `form/sales-doc-{qt,bk,ob,aq,ad}-view.ts` + `.engine.ts` + `.html`
  - `form/sales-doc-libs.engine.ts` — ไลบรารีกลางที่พอร์ตจาก `resources/support/sales_doc_*.js` (validate, customer, pager, search, items, attach, payment, payload, preview, print, print_quote, saved, ref, finance, modal, pay_modal, auto)
  - `form/sales-doc-backend.ts` · `form/sales-doc.mock.ts` · `form/auto-dealer-master.ts`

**สายเอกสาร**
- QT → BK → OB → (RV) ตาม page-registry `:746-775` notes · AQ / AD เป็นชุดรถยนต์แยก ใช้ master จาก `auto_dealer_master.json` (mock)
- การอ้างอิงในฟอร์ม: BK อ้าง QT · OB อ้าง BK (`SalesDocRef` · `KIND_PREFIX = { qt: 'RefQt', bk: 'RefBk' }` `sales-doc-libs.engine.ts:3222-3223`)
  - **ใช้งานไม่ได้จริง**: แหล่งค้นเอกสาร (`SOURCES`) ต้องลงทะเบียนด้วย `setSource()` แต่ grep ไม่พบการเรียกใน feature → pop-up ค้นจะแสดงข้อความ "ยังไม่พร้อม" (`notReady`) (`sales-doc-libs.engine.ts:894`, `:3395-3402`, `:3408-3410`)
  - ตรรกะที่เตรียมไว้: เติมลูกค้า / สาขา / คลัง / พนักงาน / VAT / รายการ จากเอกสารต้นทาง · ส่วนลดท้ายบิลของ QT ไปเป็น "ส่วนลดเอกสารก่อนหน้า" (`data-prev`) ของแต่ละแถว · เตือนใน console ถ้ายอดรวมต่างจาก QT เกิน 0.01 (`sales-doc-libs.engine.ts:3225`, `:3308-3350`)
  - ถ้าลูกค้าต้นทางยังเป็นผู้มุ่งหวัง → เปิด pop-up สร้างลูกค้า (`:3310-3313`)
- payload ใบสั่งขาย: `init_type` = `Y` ถ้ามีเลขอ้างอิง ไม่งั้น `N` · `flow_refdoctype = 'QT'` · `flow_refdocno` (`sales-doc-libs.engine.ts:2228-2230`)

**status flow**
- ไม่มีการเปลี่ยนสถานะในฟอร์ม · คอลัมน์สถานะในรายการเป็นข้อความเท่านั้น (`SalesDocRow.status` `sales-doc-types.ts:16-30`) · รายการว่างเสมอ

**สิทธิ์ที่ต้องมี** (เข้าหน้า)
- `MODULE_SMART_DOC` (`page-registry.json:724-744`)

**หน้าจอ / ส่วนประกอบ**

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| รายการ | ตารางตามชนิด: เลขที่, วันที่, ลูกค้า, ref (เฉพาะ bk), พนักงาน, ยอดรวม, สถานะ, ปุ่มพิมพ์ · ค่า default = รายการแบบเดิม 10 คอลัมน์ · ค้น / กรองแบบเดิม · ปุ่มเพิ่มเอกสาร | `list/sales-doc-list.html:11-229` · `list/sales-doc-list.engine.ts` |
| ฟอร์ม QT | ลูกค้า, รายการสินค้า, VAT รายแถว, ส่วนลด, วิธีชำระ (pop-up เครดิต / ตารางงวด / มัดจำ / ล่วงหน้า), ไฟล์แนบ, preview, บันทึก (เลขชั่วคราว) + พิมพ์ | `form/sales-doc-qt.engine.ts` (EXPORTED `:257`) · `form/sales-doc-qt.html` |
| ฟอร์ม BK | เหมือน QT + คลังสินค้า + อ้างอิง QT + คอลัมน์คำนวณเพิ่ม (a/d/p/x/b/v/g) + หมายเหตุรายบรรทัด | `form/sales-doc-bk.engine.ts` (EXPORTED `:263`) |
| ฟอร์ม OB | อ้างอิง BK, รายการ, บล็อกไฟแนนซ์ (`SalesDocFinance`), pop-up รับชำระหลายวิธี (`SalesDocPayModal`), พิมพ์แบบทางการ | `form/sales-doc-ob.engine.ts` (EXPORTED `:442`) · `form/sales-doc-ob.html:239` |
| ฟอร์ม AQ / AD | ตารางรถ (ประเภท → รุ่น → สี → คัน), ของแถม, อุปกรณ์ซื้อเพิ่ม, ส่วนลดราย row (pop-up), เงินสด / เช่าซื้อ, เงินดาวน์ ⇄ %, ค่างวด, สรุปค่าใช้จ่าย · AD มีรับเงินมัดจำทันที | `form/sales-doc-aq.engine.ts:177` · `form/sales-doc-ad.engine.ts:177` · `sales-doc-libs.engine.ts:3643-4292` |
| pop-up บันทึกเรียบร้อย | แสดงเลขชั่วคราว + ข้อความ "ยังไม่ได้บันทึกเข้าระบบ" (`label.sdn.not_persisted`) · ปุ่มไปรายการ / พิมพ์ | `sales-doc-libs.engine.ts:3128-3216` · `form/sales-doc-qt.html:490` |
| หน้าตัวอย่างก่อนพิมพ์ | สร้างกระดาษใน iframe `srcdoc` แล้ว `window.print()` · แบบ quote (`SalesDocPrintQuote`) หรือแบบทางการ / รถยนต์ (`SalesDocPrint`) | `sales-doc-libs.engine.ts:3164-3194`, `:2415`, `:2968` |
| ลงนาม (sign) | ไม่พบ UI ลงนาม (grep "signature" / "ลายเซ็น" ไม่พบ) | — |

**ผู้ใช้ทำอะไรได้**
- เลือกลูกค้าจากรายชื่อ (หน้าละ 10) · สร้างลูกค้าใน pop-up (มีรายการอาชีพ) (`form/sales-doc-backend.ts:7-11` · `SalesDocCustomer` `sales-doc-libs.engine.ts:367-759` — รายละเอียดยังไม่ยืนยัน)
- เพิ่ม / ลบแถวสินค้า · เปลี่ยน VAT ทั้งเอกสารหรือรายแถว · ใส่ส่วนลดรายแถวและท้ายบิล (บาทหรือ %)
- เลือกวิธีชำระ: เงินสด · เครดิตเทอม (pop-up จำนวนวัน) · งวดสัญญา / มัดจำ / ล่วงหน้า (pop-up ตาราง) (`sales-doc-libs.engine.ts:1537-1889`)
- แนบไฟล์ต่อลูกค้า / ลบไฟล์ (`/board/prospect/attachments`) (`SalesDocAttach` `sales-doc-libs.engine.ts:1334-1534` — ยังไม่ได้อ่านเนื้อหา)
- กดบันทึก → **ไม่บันทึกจริง** แสดงเลขชั่วคราว แล้วพิมพ์ได้ (FAST-DEBT(API) `form/sales-doc-backend.ts:18` · `form/sales-doc-qt.engine.ts:226-231` · `form/sales-doc-bk.engine.ts:242-247` · `form/sales-doc-ob.engine.ts:407-408` · `sales-doc-libs.engine.ts:4285-4286`)
- QT/BK: สร้าง payload ตามสเปค ACE ไว้ แต่ไม่ส่ง (`SalesDocPayload.build` / `buildSalesOrder` `sales-doc-libs.engine.ts:2019-2105`, `:2178-2281`)

**API ที่เรียก** (สัญญา BFF ของ JSF เดิม · ในเว็บตอบโดย mock เท่านั้น)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| — | (รายการเอกสาร) | mock คืน `[]` ทุกครั้ง | ตารางรายการ | `list/sales-doc-list.mock.ts:8-12` · FAST-DEBT(API) somyot 2026-11-19 `list/sales-doc-list-backend.ts:11` |
| GET | `/board/prospect-list?page&perPage&enrich=1&searchText` | mock (BFF JSF เดิม) | ค้นลูกค้า หน้าละ 10 | `form/sales-doc-backend.ts:7-11` |
| GET | `/rvapi?action=materials` → `{result:[{code,name,salePrice}]}` | mock (servlet JSF เดิม) | รายการสินค้า + ราคาขาย | `form/sales-doc-backend.ts:7-11` · `sales-doc-libs.engine.ts:1047-1060` · `form/sales-doc.mock.ts:35-50` |
| GET | `/board/prospect/attachments?prospectId` | mock | รายการไฟล์แนบของลูกค้า | `form/sales-doc-backend.ts:7-11` |
| POST | `/board/prospect/attachments` body `{prospectId, fileContentBase64, fileName, description}` | mock | แนบไฟล์ | เดียวกัน |
| DELETE | `/board/prospect/attachments?prospectId&docNo` | mock | ลบไฟล์แนบ | เดียวกัน |
| GET | `/board/chat-master-data?type=occupations` | mock | อาชีพใน pop-up ลูกค้า | `form/sales-doc-backend.ts:7-11` · `form/sales-doc.mock.ts:52-61` |
| GET | `/resources/mock/auto_dealer_master.json` | ไฟล์ static (mock) | master รถ / อุปกรณ์ / ไฟแนนซ์ / ประกัน ของ AQ/AD | `sales-doc-libs.engine.ts:3649`, `:3733-3741` · `form/auto-dealer-master.ts` |
| — | (บันทึกเอกสาร) | **ไม่มี API** | — | `form/sales-doc-backend.ts:18` |

- mock ทำงานผ่าน `createMockSalesDoc({delayMs:150, fault})` · ใส่ `?mock=<fault>` ใน URL เพื่อจำลอง error (เช่น `prospects-error`, `attach-fail`, `master-down`) (`form/sales-doc-form-base.ts:83`, `:110-112` · `form/sales-doc.mock.ts:12-20`)
- ไฟล์แนบรับนามสกุล pdf jpg jpeg png doc docx xls xlsx (strict mode) (`form/sales-doc-backend.ts:33`)

**การคำนวณ / ตรวจค่าฝั่ง client** (`sales-doc-libs.engine.ts` · ยืนยันพฤติกรรมด้วย `form/sales-doc-calc.spec.ts:114-384`)
- **การปัดเศษ**: `round2(n) = Math.round(parseFloat((n*100).toPrecision(15)))/100` — ปัดครึ่งขึ้นแบบตัด float noise ก่อน (1,092.50 × 7% = 76.475 → 76.48) (`:919`, `:927` · payment `:1552` · payload `:1903`)
  - บางไลบรารีใช้ `Math.round((n + Number.EPSILON)*100)/100` แทน: finance `:3427` · ref `:3232` · auto `:3656` · list engine `list/sales-doc-list.engine.ts:88-92`
- **อัตรา VAT ตายตัว 7%** (`VAT_PCT = 7` `:917`) · โหมด `include` / `exclude` / `exempt` ต่อแถว · กล่อง VAT ทั้งเอกสารเปลี่ยนทุกแถว · แถวต่างกัน = "mixed" (`:957-983`, `:1140-1156`, `:1278-1287`) · แถวที่ไม่รู้โหมด = `include` (`:1076`)
- **ส่วนลด `discOf(text, base)`**: ลงท้าย `%` = base × p / 100 · ไม่ใช่ = บาท · ตัดให้อยู่ 0..base แล้ว round2 (`:936-941`)
- **ยอดบรรทัด `recalc()`** (`:1157-1218`):
  - a = round2(qty × price)
  - d = discOf(ส่วนลดบรรทัด, a)
  - p = ส่วนลดเพิ่มเติมจากเอกสารก่อนหน้า (`data-prev`, QT = 0) ตัดไม่เกิน a − d
  - n = round2(a − d − p)
  - ext = discOf(ส่วนลดท้ายบิล, ผลรวม n) · เฉลี่ยลงบรรทัด x = round2(ext × n / Σn) · บรรทัดสุดท้ายที่ n > 0 รับเศษ
  - net = round2(n − x) แล้วแยก VAT ต่อบรรทัด:
    - include: b = round2(net / 1.07) · v = round2(net − b)
    - exempt: b = net · v = 0
    - exclude: b = net · v = round2(net × 7%)
  - g = round2(b + v) · ยอดรวมเอกสาร = ผลรวม b / v / g (ปัดอีกครั้ง)
  - `discountTotal = max(0, round2(itemsGross − grand))` · `itemsGross` = Σ round2(a × 1.07 ถ้า exclude) (`:1190-1192`, `:1214`)
  - ตัวอย่างจาก spec: include 2,185 / 1.07 = 2,042.06 + 142.94 · exclude 1,092.50 × 7% = 76.48
- **เฉลี่ยส่วนลดจาก QT ลง BK `spreadPrev`** — วิธีเดียวกับการเฉลี่ยส่วนลดท้ายบิล (`:1121-1138`)
- **ต่อหน่วย (payload)**: ส่วนลดต่อหน่วย = ยอด ÷ จำนวน ปัด 5 ตำแหน่ง (`rUnit` `:1904`, `lineOf` `:1939-1972`) · `vat_type` code: include = 1, exclude = 2, exempt = 0 (`:1897`) · `vat_base` exempt = 0 (`:1961`)
- **ตรวจผลรวม payload** เทียบยอดบนจอ ทน 0.005 (`:1896`, `:2085-2097`, `:2243-2256`)
- **ตารางงวด / มัดจำ / ล่วงหน้า** (`:1538-1547`, `:1709-1842`):
  - งวดสัญญา: อัตรา VAT เลือกได้ 7% / 0% · ผลรวมงวด**ต้องเท่า**ยอดเอกสาร (ทน 0.005) → `label.pm.err_equal`
  - มัดจำ: VAT 7% ล็อก · ผลรวม**ไม่เกิน**ยอดเอกสาร
  - ล่วงหน้า: VAT 0% ล็อก · ผลรวมไม่เกินยอดเอกสาร
  - ต่อแถว: net = round2(gross / (1 + rate)) · vat = round2(gross − net) · แก้ net → gross = round2(net × (1 + rate)) (`psRow` `:1712-1715` · `psCalc` `:1716-1720`)
  - แถวใหม่: วันที่ = งวดก่อน + 30 วัน · ยอดเริ่ม = ยอดที่เหลือ (งวดสัญญา) (`:1798-1806`)
- **เครดิตเทอม**: ค่าเริ่ม 30 วัน · strict ต้อง 1..365 · วันครบกำหนด = วันที่เอกสาร + จำนวนวัน (`:1538-1540`, `:1556-1561`, `:1661-1693` · payload `duedate` `:2056`)
- **บล็อกไฟแนนซ์ (ใช้ใน OB)** `recalc(itemsNet, itemsDiscount)` (`:3443-3471`):
  - netAfterDiscount = itemsNet + อุปกรณ์เพิ่ม − ส่วนลด
  - netWithMarkup = netAfterDiscount + markup
  - เงินดาวน์: ตาม % (0..100) = netWithMarkup × % / 100 หรือ ตามจำนวนเงิน (ตัดไม่เกิน netWithMarkup)
  - ยอดจัดไฟแนนซ์ = max(0, netWithMarkup − ดาวน์)
  - ดาวน์คงเหลือ = max(0, ดาวน์ − มัดจำ − ส่วนลดดาวน์ − ส่วนลด markup) · ยอดสุทธิที่ต้องจ่าย = max(0, ดาวน์คงเหลือ − รถเทิร์น)
- **pop-up รับชำระ (OB)**: วิธี CASH / CREDIT / DEBIT / TRANSFER / CHEQUE / QR / GIFTCARD / POINTS / OTHER · ยอดเริ่ม = ยอดที่ยังต้องชำระ · ยอดต้อง > 0 (`:3549-3561`, `:3616-3618`, `:3626-3630`)
- **AQ / AD `calc()`** (`:3956-3992`):
  - ส่วนลดราย row (pct / amt) ตัด 0..ราคา (`:3673-3677`)
  - sumPrice = ราคารถรวม − ส่วนลด + อุปกรณ์รวม · netPrice = sumPrice + plus
  - ดาวน์ ⇄ % ยึดช่องที่ผู้ใช้กรอกล่าสุด (`downAnchor`)
  - ยอดจัด = max(0, netPrice − ดาวน์)
  - ค่างวดต่อเดือน = (ยอดจัด + ยอดจัด × ดอกเบี้ย% × งวด/12) / งวด (ดอกเบี้ยคงที่แบบ flat)
  - ยอดชำระวันรับรถ = (เงินสด ? netPrice : ดาวน์) + ค่าจดทะเบียน + พ.ร.บ. + ค่าใช้จ่ายอื่น 2 กลุ่ม
  - ยอดสุดท้าย S11 = ยอดชำระ − Dd − Td − รถเก่า − มัดจำ (ความหมายของ Dd / Td ยังไม่ยืนยัน)
  - เลือกเงินสด → ล้างไฟแนนซ์ / ดาวน์ / ดอกเบี้ย / งวด (`:3936-3951`)
- **ตัวอักษรบาทไทย** `SalesDocPrint.bahtText` (`:2433-2467`): อ่านเป็นกลุ่มละ 6 หลัก (ล้าน) · "เอ็ด" เมื่อหลักหน่วยเป็น 1 และมีหลักอื่นนำ · "ยี่สิบ" · สตางค์ปัดจาก × 100 · ไม่มีสตางค์ = "ถ้วน" · ค่าลบขึ้นต้น "ลบ" · ค่าไม่ใช่ตัวเลข = '' · ใช้บนใบเสนอราคาที่พิมพ์ (`:3097`)
- **หลายสกุลเงิน**: ไม่มี · payload ใส่ `currency: { code: 'THB', id: null }` ตายตัว (`:1899`, `:2070`, `:2219`)
- **ตรวจค่า (โหมด strict / มาตรฐานกลาง)** (`:1001-1034`):
  - จำนวน: ต้อง > 0 · ทศนิยม ≤ 5 ตำแหน่ง · ≤ 9,999,999.99999
  - ราคา: ทศนิยม ≤ 2 · ≤ 999,999,999.99
  - ส่วนลดรายแถว: บาทหรือ % ทศนิยม ≤ 2 · % ≤ 100 · บาท ≤ ยอดบรรทัด · ห้ามว่างถ้าแถวมีสินค้า
  - ส่วนลดท้ายบิล: เหมือนกันแต่เพดาน = ยอดหลังส่วนลดรายแถว · ว่างได้
  - ตารางงวด: วันที่บังคับและต้องไม่ก่อนวันที่เอกสาร / งวดก่อน · ยอดบังคับ > 0 ≤ 999,999,999.99 · หมายเหตุ ≤ 255 ห้าม `<>{}[]\|^~\`` (`:1808-1826`)
  - วิธีชำระที่ไม่ใช่เงินสดต้องกรอกรายละเอียด (`:1863-1885`)
  - ที่ spec ยืนยัน: qty เป็นตัวอักษร = 0, qty 0 ถูก flag · วันที่ badInput · ส่วนลดเกินยอดบรรทัดตัดที่ยอดบรรทัด + `qm-invalid` (`form/sales-doc-calc.spec.ts:114-384`)

**สิทธิ์ / role ที่เช็กในหน้า**
- ปุ่มสร้างเอกสารในรายการ: `can('FEATURE_CRM_Document')` (ชื่อเดิมของ JSF) (`list/sales-doc-list.html:11-12`, `:41`, `:71`, `:101`, `:131`, `:188`)
- ปุ่ม "เพิ่ม" แบบเดิม: `ADD_FORM_BY_DOC` มีแต่ `DOC_KEY = ''` → แจ้ง "ยังไม่พร้อม" (`list/sales-doc-list.engine.ts:205-215`)
- payload ส่ง `role_owner` = รายการ role ของผู้ใช้คั่น comma (`sales-doc-libs.engine.ts:1928-1936`, `:2066`)

**mock vs live**
- `live = !config.mock` → ทั้งรายการและฟอร์มแสดง `<ts-live-missing />` (`list/sales-doc-list.ts:34` · `form/sales-doc-form.ts:51`)
- ในโหมด mock: รายการว่างเสมอ · ฟอร์มใช้ mock BFF · บันทึกได้แค่เลขชั่วคราวรูป `QT:M00-YYMM-00000` (`sales-doc-libs.engine.ts:3130-3141`)

**หน้า JSF เดิมที่ตรงกัน**
- รายการ: `jsf/sales_doc_type_list.xhtml` (+ component `sales_doc_list_legacy.xhtml` ตาม page-registry `:724-744`)
- ฟอร์ม: `jsf/sales_doc_qt_form.xhtml`, `jsf/sales_doc_bk_form.xhtml`, `jsf/sales_doc_ob_form.xhtml`, `jsf/sales_doc_aq_form.xhtml`, `jsf/sales_doc_ad_form.xhtml` (+ components 22 ไฟล์ + `resources/support/sales_doc_*.js` ตาม page-registry `:746-775`)
- อื่นที่มีในโฟลเดอร์แต่ไม่ได้อ่าน: `jsf/sales_doc.xhtml`, `jsf/sales_doc_pay.xhtml`

**ข้อสังเกต / ยังไม่ยืนยัน**
- feature นี้**ซ้อนกับ Smart Doc** (QT / ใบจอง / ใบส่งสินค้า) แต่เป็นคนละโค้ด คนละสูตร:
  - sales-docs: VAT 7% ตายตัว · แยก VAT ทีละบรรทัด · ปัดแบบแก้ float · มีงวด / มัดจำ / ล่วงหน้า / ไฟแนนซ์ / ตัวอักษรบาท / พิมพ์
  - Smart Doc: VAT ต่อบรรทัดจาก server · แยก VAT ตามผลรวมต่ออัตรา · มีแค่เครดิตเทอม · ไม่มีพิมพ์
- ปุ่มสร้างใช้ `FEATURE_CRM_Document` ไม่ใช่ `SMART_DOC_*`
- อ้างอิงเอกสาร (BK←QT, OB←BK) ยังไม่มีแหล่งข้อมูล → ใช้ไม่ได้
- `SalesDocCustomer`, `SalesDocAttach`, `SalesDocValidate`, `SalesDocPreview` ไม่ได้อ่านละเอียด (ยังไม่ยืนยันรายละเอียด UI / ข้อความ)
- ความหมายของ OB ในชุดนี้มีทั้งรายการสินค้า + ไฟแนนซ์ + รับชำระ (ยังไม่ยืนยันว่าตรงกับ "ใบส่งสินค้า" ของ Smart Doc หรือเป็นใบส่งมอบรถ)

---

##### เอกสารประกอบ (supporting documents) (`supporting-docs`)

**Route / ไฟล์หลัก**
- `crm/supporting-docs` = หน้า hub · `crm/supporting-docs/:type` = รายการ · `crm/supporting-docs/:type/:id` = ฟอร์ม (`:id` = `new` หรือรหัส · `?action_type=edit|detail`) (`web/src/app/app.routes.ts:40-42` · `page-registry.json:574-595`)
- page-registry: hub `:530-550` (requires `Pipeline_Supporting_Document_View` · legacy `pages/supporting_documents.xhtml` · apis []) · list `:552-572` · form `:574-595`
- ไฟล์ (ใต้ `web/src/app/features/supporting-docs/`):
  - hub: `supporting-docs.ts` · `supporting-docs-view.ts` · `supporting-docs.html` · `supporting-docs.engine.ts`
  - ชนิด: `supporting-doc-types.ts`
  - logic: `supporting-doc.service.ts` · `supporting-doc.logic.ts` · `supporting-doc.bean.ts` · `supporting-doc.flash.ts`
  - backend: `supporting-doc-backend.ts` (สัญญาเดิม) · `supporting-doc.mock.ts`
  - list: `list/supporting-doc-list.ts` · `list/supporting-doc-list-view.ts` · `list/supporting-doc-list.engine.ts` · `.meta.ts` · `.html`
  - form 1–6: `form/supporting-doc-form.ts` · `form/supporting-doc-form-base.ts` · `form/supporting-doc-form-view.ts` · `form/supporting-doc-form.engine.ts` · `.meta.ts` · `.html`
  - form 7: `form/supporting-doc-form-7-view.ts` · `form/supporting-doc-form-7.engine.ts` · `.meta.ts` · `.html`

**ชนิดเอกสาร 7 ชนิด** (`supporting-doc-types.ts:98-106`)

| n | slug (`:type`) | formType | apiFormTypeNew | docCode | ฟอร์ม | ปุ่ม (BUTTON_CODE) | role ที่ใช้ดูหน้า |
|---|---|---|---|---|---|---|---|
| 1 | `letter-of-intent` (หนังสือแสดงเจตนา) | formintent | LetterofIntent | CA | ฟอร์ม 1–6 | PL-IT | `Pipeline_Document_*` ของ type นี้ |
| 2 | `legal-credit-request` | formloan | LegalCreditServiceRequest | CA | ฟอร์ม 1–6 | PL-LR | 〃 |
| 3 | `service-contract` | servicecontract | Servicecontract | CS | ฟอร์ม 1–6 | **SV** | 〃 |
| 4 | `loan-agreement` | loanagreement | LoanAgreement | LA | ฟอร์ม 1–6 | **LA** | 〃 |
| 5 | `preliminary-credit-approval` | preloanapprove | PreliminaryCreditApproval | CP | ฟอร์ม 1–6 | **PA** | 〃 |
| 6 | `property-project-contract` | propertycontract | PropertyProjectContract | PC | ฟอร์ม 1–6 | **PP** | 〃 |
| 7 | `credit-application` (ใบคำขอสินเชื่อ) | formsun | CreditApplication | LAF | ฟอร์ม 7 (~270 ช่อง ไม่มีแท็บเอกสาร) | PL-CP | 〃 |

- BUTTON_CODE อยู่ที่ `supporting-doc-types.ts:25-33` · role ชื่อแต่ละ type ที่ `web/src/app/core/permissions/roles.ts:166-206` (`Pipeline_Document_<Type>_{View,Create,Edit,Block}`) · prefix เดิม `CRM_Document_*` `:310-318`
- `supportingActionType`: `new` = add · `edit` = edit · อื่น ๆ = detail (`supporting-doc-types.ts:120-123`) · `supportingRole` `:126` · `supportingButton` `:129`

**status flow**
- สถานะแสดงอย่างเดียว (ไม่มีปุ่มเปลี่ยนสถานะที่เห็นในโค้ดที่อ่าน — ยังไม่ยืนยัน):
  - `ACTIVE` = สำเร็จ · `WAIT_APPROVE` = รออนุมัติ · `REJECTED` = ไม่อนุมัติ · `new` = สร้างใหม่ · `cancel` = ยกเลิก · อื่น ๆ แสดงตามค่า (`supporting-doc.logic.ts:77-92`, สี `:95-107`, แบบเดิม `:110-112`)
- อ้างอิงเอกสาร: ฟอร์ม 1–6 มีช่อง `flowRefDocType`, `existsTxNo`, `flowRefDocNo` (`form/supporting-doc-form.meta.ts:3-58`) · ความหมายของการอ้างอิง (ยังไม่ยืนยัน)

**สิทธิ์ที่ต้องมี** (เข้าหน้า)
- hub: `Pipeline_Supporting_Document_View` (`page-registry.json:530-550` · `roles.ts:215`)
- รายการ / ฟอร์ม: role `Pipeline_Document_<Type>_View` (ดู) / `_Create` / `_Edit` ตามชนิด (ยังไม่ยืนยันว่า page-registry ใส่ requires ของหน้า list / form หรือไม่)

**หน้าจอ / ส่วนประกอบ**

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| hub | รายชื่อ 7 ชนิด · แถวแสดงเมื่อ `can('Pipeline_Document_<X>_View')` · ค้นหาแบบ client-side | `supporting-docs.html:31-84` · `supporting-docs.engine.ts:77-123` |
| รายการ | โหลดทุกหน้า (หน้าละ 100 สูงสุด 50 หน้า) แล้วเรียงใหม่สุดก่อน · กรอง 6 ช่องแบบ contains ไม่สนตัวพิมพ์ · แบ่งหน้าฝั่ง client หน้าละ 20 | `supporting-doc.service.ts:34-37`, `:120-136`, `:147-176` · `supporting-doc.logic.ts:169-205` · `supporting-doc.bean.ts:60-159` |
| ฟอร์ม 1–6 | เลขอ้างอิง, วันที่ (sunRefDate / sunTxDate), หมายเหตุ, ลูกค้า, วันที่รับเอกสาร, ผู้รับ (พนักงาน), คำอธิบาย, เอกสารอ้างอิง, แท็บไฟล์แนบ | `form/supporting-doc-form.meta.ts:3-58`, `:134-138` |
| ฟอร์ม 7 (ใบคำขอสินเชื่อ) | ~307 ชื่อช่อง: `b_` ~140 (ประเภทสินเชื่อ, ราคา, มัดจำ, วงเงินกู้, ระยะเวลา, ดอกเบี้ย, MRTA, หลักประกัน, ข้อมูลส่วนตัว, ที่อยู่, งาน, รายได้, ผู้ติดต่อ), `c_` 80, `g_` 81 + ช่องร่วม · จังหวัด → อำเภอ → ตำบล · ไม่มีไฟล์แนบ | `form/supporting-doc-form-7.meta.ts:1973` · `form/supporting-doc-form-7.engine.ts` (cascade ที่อยู่ราว `:440-572` — ยังไม่ยืนยันเลขบรรทัด) |
| ไฟล์แนบ | เพดานขนาด → แจ้ง `label.sd.upload_too_big_*` · ชนิดไม่ถูก → `label.ld2.upload_failed` + รายการชนิดที่รับ | `form/supporting-doc-form.engine.ts:198-238` · `supporting-doc.logic.ts:458-460` |
| print / sign | ไม่พบ | — |

**ผู้ใช้ทำอะไรได้**
- ดูรายการ / ค้นหา / แบ่งหน้า
- สร้าง / แก้ / ดู (detail) เอกสาร · เลือกลูกค้า → วันรับ = วันนี้ · ผู้รับ = พนักงานที่ชื่อตรงกับพนักงานขายของลูกค้า (`supporting-doc.service.ts:248-258`)
- แนบไฟล์ (ส่งหลังบันทึกเอกสาร เป็น base64) (`supporting-doc.service.ts:261-276`)
- บันทึกแล้วกลับไปหน้ารายการ (`form/supporting-doc-form-base.ts:306-317` · `supporting-doc.bean.ts:333-345`)

**API ที่เรียก** (สัญญาเดิมของ triplesale-service · **ถอด live ออกแล้ว** · ตอนนี้ตอบโดย mock เท่านั้น)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/api/v1/documents?formType&page&pageSize` | mock (สัญญา triplesale-service เดิม · ถอด 17/12/2026) | รายการ | `supporting-doc-backend.ts:16-17` |
| GET | `/api/v1/documents/{id}?formType` | mock | เปิดใบ · หา customerId จากรหัส | `supporting-doc-backend.ts:18-19` · `supporting-doc.service.ts:226-242` |
| POST | `/api/v1/documents` | mock | สร้าง | `supporting-doc-backend.ts:20-21` |
| PUT | `/api/v1/documents/{id}?formType` | mock | แก้ | 〃 |
| POST | `/api/v1/documents/{id}/attachments?formType` body `{fileName, fileType, detail, contentBase64}` | mock | แนบไฟล์ | `supporting-doc-backend.ts:22-23` · `supporting-doc.service.ts:261-276` |
| GET | `/api/v1/master-data/prospects/search?key&page&perPage` | mock | ค้นลูกค้า (หน้าละ 20) | `supporting-doc-backend.ts:24-25` |
| GET | `/api/v1/master-data/employees` | mock | รายชื่อผู้รับ | `supporting-doc-backend.ts:26-27` |
| GET | `/api/v1/prospects/{id}` | mock | ข้อมูลลูกค้า | `supporting-doc-backend.ts:28-29` |
| GET | `/board/provinces` · `/board/districts` · `/board/sub-districts` | mock (BoardFetch) | dropdown ที่อยู่ของฟอร์ม 7 | `supporting-doc-backend.ts:32-33` · `form/supporting-doc-form-base.ts:412-417` |
| GET | `/docattach` | mock (fetchBrowser) | ไฟล์แนบเดิม (ยังไม่ยืนยันรูปแบบ) | `form/supporting-doc-form-base.ts:412-429` |

- `formTypeStyle` (`new` = PascalCase เช่น `LetterofIntent` · อื่น = ตัวเล็กเช่น `formintent`) (`supporting-doc-backend.ts:13-14` · `supporting-doc.logic.ts:210-212`)
- mock: จำนวนเอกสารต่อชนิด 53 · 20 · 7 · 0 · 41 · 3 · 12 · หมายเหตุมีคำ `X-FAIL` / `X-NOREPLY` / `X-INVALID` ทำให้บันทึกล้ม (`supporting-doc.mock.ts:8-16`, `:31`)

**การคำนวณ / ตรวจค่าฝั่ง client**
- ไม่มีการคำนวณเงิน (grep Math / age / interest ในฟอร์ม 7 ไม่พบ)
- ตรวจก่อนบันทึก: ใบใหม่ต้องเลือกลูกค้า · ต้องมีวันที่รับเอกสาร (`supporting-doc.logic.ts:353-357`)
- ตอนแก้ตัดบางช่องทิ้ง (`STRIP_ON_UPDATE` `:360`) · สร้าง body `buildSaveBody` `:383-429` · แปลผลบันทึก `saveOutcome` `:432-453` · ข้อความ error ภาษาไทย (`supporting-doc.service.ts:282-323`)
- ฟอร์ม 7 แยกช่องด้วย prefix `b_` / `c_` / `g_` (`supporting-doc.logic.ts:262-302`) · จัดชื่อคน `normalizePersonName` `:311-321`
- ไฟล์แนบ: ขนาด ≤ `upload.maxBytes` (14 MB) · ชนิดตาม regex `UPLOAD_ALLOW` (`supporting-doc.logic.ts:458-460` · `form/supporting-doc-form.meta.ts:134-138`)

**สิทธิ์ / role ที่เช็กในหน้า**
- ROLE_BUTTONS (`web/src/app/core/permissions/access-buttons.ts:643-796` · คำอธิบาย `:317-365`):
  - View → LS-01 (รายการ), LS-03, DT-03
  - Create → LS-02 (ปุ่มสร้าง)
  - Edit → DT-01, DT-02, DT-04 (ปุ่มบันทึก / แก้)
- role → prefix ปุ่มใน ROLE_BUTTONS: letter-of-intent → PL-IT · legal-credit-request → PL-LR · **service-contract → PL-LA** · **loan-agreement → PL-PA** · **preliminary-credit-approval → PL-PP** · **property-project-contract → PL-SV** · credit-application → PL-CP
- ฟอร์มใช้ `access(cfg.codes.save)` เช็กปุ่มผ่าน registry (`form/supporting-doc-form-base.ts:215`)

**mock vs live**
- `live = !config.mock` → `<ts-live-missing />` ทั้งรายการและฟอร์ม · FAST-DEBT(API) 2026-12-17 (`list/supporting-doc-list.ts:33` · `form/supporting-doc-form.ts:36`, ฟอร์ม 7 `:65`)
- backend = mock เสมอ (`form/supporting-doc-form-base.ts:105-108`)
- runtime ยังโหลด PrimeFaces + `assets/java-js/sd_customer_lazy.js` (`form/supporting-doc-form-base.ts:111-113`)

**หน้า JSF เดิมที่ตรงกัน**
- hub: `jsf/supporting_documents.xhtml`
- รายการ: `jsf/sales_document.xhtml`, `jsf/sales_document_2.xhtml` … `jsf/sales_document_7.xhtml`
- ฟอร์ม: `jsf/sales_document_sub_1.xhtml` … `jsf/sales_document_sub_6.xhtml` (ฟอร์มเดียวกัน) · `jsf/sales_document_sub_7.xhtml` (ใบคำขอสินเชื่อ)
- bean เดิม: `Sales_DocumentView` / `SalesDocumentListService` ผ่าน `Data_API` / `TriplesaleApi` (`supporting-doc-backend.ts:2-4`)

**ข้อสังเกต / ยังไม่ยืนยัน**
- **รหัสปุ่มไม่ตรงกับ role ของ 4 ชนิด**: BUTTON_CODE ใช้ service-contract = SV, loan-agreement = LA, preliminary = PA, property = PP (`supporting-doc-types.ts:25-33`) แต่ ROLE_BUTTONS แขวน PL-SV ไว้กับ role ของ property-project-contract, PL-LA กับ service-contract, PL-PA กับ loan-agreement, PL-PP กับ preliminary-credit-approval (`access-buttons.ts:643-796`) → ปุ่มของแต่ละหน้าถูกคุมด้วย role ของอีกชนิด (ผลจริงตอนรันยังไม่ยืนยัน)
- API ใหม่ SPD-N01..05 ยังไม่มี · ทุก endpoint ข้างบนเป็นสัญญาเก่าที่ถอดแล้ว — ห้ามใช้เป็นแบบของ API ใหม่โดยไม่ตรวจ
- docCode ของชนิด 1 และ 2 ซ้ำกัน (CA ทั้งคู่) (`supporting-doc-types.ts:98-106`) — ตั้งใจหรือพิมพ์ผิด (ยังไม่ยืนยัน)

---

### 2.6 แชท + AI (chat · AI HUB · Admin · นำเสนองานด้วยเสียง · แปลเอกสาร · ปุ่ม AI ลอย)

> อ่านจากโค้ดใน `C:\git\triple_sales_web` แบบอ่านอย่างเดียว · ไม่ได้ build / ไม่ได้รัน / ไม่ได้ต่อ network
> อ้างอิงแบบ `web/<path>:<line>` · ข้อที่อนุมานหรือไม่ได้อ่านเอง = (ยังไม่ยืนยัน)
> ไม่คัดลอกค่า key / token / รหัสผ่าน — เขียนแค่ชื่อตัวแปร

---

#### 2.6.0 ภาพรวม base URL และ backend ที่เกี่ยว

| ชื่อในเอกสารนี้ | ค่าใน config | ไปที่ไหน | อ้างอิง |
|---|---|---|---|
| **chat** (บริการแชท REST) | `api.chat` = `/triplesale-chat` ทุก env | nginx `^~ /triplesale-chat/` → `$TS_CHAT_UPSTREAM` (พอร์ต local 62320) | `web/src/app/core/config/app-config.ts:29,99` · `web/docker/nginx.conf:519-528` · `web/docs/DEPLOY-AI-ON-DEV.txt:11,50` |
| **chat-socket** (Socket.IO) | `api.chatSocket` = `/chat-socket` | nginx `/chat-socket/` → `$TS_CHAT_SOCKET_UPSTREAM` (62321) ตัด prefix + websocket upgrade | `web/src/app/core/config/app-config.ts:34,99` · `web/docker/nginx.conf:529-536` |
| **chat-ai** (วิเคราะห์ลูกค้าในแชท) | `api.chatAi` มีเฉพาะ `config/docker` = `/triplesale/chat-ai` | nginx njs `chat_ai.handle` → CHAT_BOT `/api/analytics/*` | `web/config/docker/app-config.json:9` · `web/src/app/core/config/app-config.ts:36` · `web/docker/nginx.conf:241-301` |
| **aihub** (บริการ AI HUB = aihub-api) | `apiBase` + `/aihub` = `/triplesale/aihub` | nginx → `$TS_AIHUB_UPSTREAM/aihub-api/...` (62396) · dev: `tools/aihub-dev-proxy.cjs` | `web/src/app/features/ai/ai-hub/ai-hub-view.ts:149` · `web/docker/nginx.conf:317-514` · `web/docs/DEPLOY-AI-ON-DEV.txt:10,49` |
| **aitran** (บริการแปลเอกสาร = aitran-api) | `apiBase` + `/aitran` = `/triplesale/aitran` | nginx `location =` → `$TS_AITRAN_UPSTREAM/aitran?…` (62395) · dev: `tools/aitran-dev-proxy.cjs` | `web/docker/nginx.conf:162-188` · `web/docs/DEPLOY-AI-ON-DEV.txt:9,48` |
| **help-api** (ผู้ช่วยการใช้งาน) | `apiBase` + `/help-api/*` | nginx → `$TS_CHATBOT_UPSTREAM/api/help/(ask\|topics\|steps)` | `web/docker/nginx.conf:193-217` |
| **assistant-api** (ห้องพนักงาน) | `apiBase` + `/assistant-api/ask` | nginx → CHAT_BOT `/api/assistant/ask` | `web/docker/nginx.conf:221-234` |
| **svc (triplesales-api)** | `api.service` (`/api/v1` หรือ `/tps-api/api/v1`) | ใช้ผ่าน live route `/board/*` ในหน้าแชท / translator / AI HUB | `web/src/app/core/live/rest.ts:97-114` (จาก brief) |

- `apiBase` = `/triplesale` ทุก env (`web/config/dev/app-config.json:11`, `web/config/dev-tps/app-config.json:10`, `web/config/docker/app-config.json:12`, `web/config/live/app-config.json:11`, `web/config/prod/app-config.json:10`)
- `mock: true` เฉพาะ `config/dev` (`web/config/dev/app-config.json:12`) · env อื่น `mock: false`
- `features.aiHubService` ไม่ถูกตั้งในไฟล์ config ใดใน repo (grep แล้วไม่พบใน `web/config/*`) · ค่าเริ่ม features = `{ aiHubEnabled: true, pageGuardEnabled: true, apiLog: false }` (`web/src/app/core/config/app-config.ts:106`) → ในโหมด mock ของ repo นี้ AI HUB / Admin / Present ใช้ mock ในเครื่อง (ยังไม่ยืนยันว่ามีใครตั้งค่านี้ผ่านไฟล์ local)
- `isBackendUrl` ใส่ Bearer ให้ `${chat}/api/*` และ `${chatAi}/api/*` แต่ **ไม่ใส่** ให้ `${chat}/files/*` (ไฟล์เปิดสาธารณะ) (`web/src/app/core/config/config.service.ts:76-87`)
- ทุกเรียก AI HUB / Admin / Present / Translator เป็น raw `fetch` (interceptor ไม่เห็น) จึงเติม Bearer + `X-Ts-*` เอง และต่ออายุ token เองเมื่อเหลือ ≤ 30 วิ (`web/src/app/core/ai/ai-hub-identity.ts:59-69`) · ได้ 401 → refresh แล้วส่งซ้ำ 1 ครั้ง (`web/src/app/core/ai/ai-hub-identity.ts:102-111`)

---

#### 2.6.1 แชท (`web/src/app/features/chat`)

##### แชท (`features/chat`)
- **Route / ไฟล์หลัก**:
  - `/chat` → `Chat` (`web/src/app/features/chat/chat.ts`) สร้าง `<ts-chat-view>` ใหม่เมื่อเปลี่ยนภาษา · อยู่ใน IMPLEMENTED (`web/src/app/app.routes.ts:33-36`)
  - `/chat-embed` (แชทย่อใน iframe) อยู่นอก Shell · `canActivate: [authGuard, pageGuard]` · ใช้ requires เดียวกับหน้า chat (`web/src/app/app.routes.ts:91-96`) · ตั้ง `window.CB_EMBED=true` อ่านห้องจาก sessionStorage `qc_room` `{room, open}` (`web/src/app/features/chat/chat-embed.ts`)
  - ตัวโฮสต์: `web/src/app/features/chat/chat-view.ts` (191 บรรทัด)
  - ตัวทำงาน: `web/src/app/features/chat/chat.engine.ts` (7342 บรรทัด, **generated** จาก `pages/chatbot.xhtml` ด้วย `tools/sync-chat.mjs` · ES5 + DOM ตรง + handler `window.cb*`)
  - template: `web/src/app/features/chat/chat.html` (819 บรรทัด)
  - live routes: `web/src/app/features/chat/chat-routes.ts:13-21` รวม `chatApiRoutes`, `chatLeadRoutes`, `prospectRoutes`, `chatEmployeeRoutes`, `boardMasterRoutes` · path ที่ไม่มี route = 404 "no live route"
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): page registry `requires: "MODULE_CHAT_BOX,MODULE_CHATBOX"` (OR) · status live · legacy `pages/chatbot.xhtml` (`web/src/app/core/navigation/page-registry.json:803-827`) · company-wide role ที่ครอบ `module_chat_box|chatbox` ได้ด้วย (`web/src/app/core/permissions/entity-roles.ts:55-58`)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| แถบแท็บช่องทาง | ทั้งหมด + LINE / Facebook / Instagram / WhatsApp / TikTok พร้อมตัวเลขยังไม่อ่าน · caret เลือกบัญชี (เพจ) ของช่องทาง | `web/src/app/features/chat/chat.html:40-50` · `web/src/app/features/chat/chat.engine.ts:166-167` |
| ตัวกรอง | ยังไม่อ่าน / ติดดาว / สถานะผูกลูกค้า | `web/src/app/features/chat/chat.html:52-57` · `web/src/app/features/chat/chat.engine.ts:4507-4519` |
| ปุ่ม/แผง "ตั้งค่าแชทบอท" + ปุ่ม KB | เปิดปิดบอทระดับบริษัท/แพลตฟอร์ม/เพจ | `web/src/app/features/chat/chat.html:59-89` |
| ช่องค้นหา | ค้นในฐานข้อมูล (ทุกข้อความ + ชื่อ/รหัสลูกค้า) หน่วง 350 ms | `web/src/app/features/chat/chat.html:90-93` · `web/src/app/features/chat/chat.engine.ts:4403-4424` |
| รายการห้อง (ซ้าย) | เรียง ล่าสุด/ยังไม่อ่าน/ติดดาว/ทีม · โหลดเพิ่มทีละ 20 | `web/src/app/features/chat/chat.html:100-113` · `web/src/app/features/chat/chat.engine.ts:416-460` |
| หัวห้อง | ชื่อ + ดินสอแก้ชื่อโปรไฟล์ (maxlength 255) · ปุ่มบอทของห้อง · ปุ่มสถานะผูกลูกค้า · ดาว · QR | `web/src/app/features/chat/chat.html:118-165` |
| ข้อความ (กลาง) | ฟองข้อความ, ตอบกลับ (quote), ข้อความภายใน | `web/src/app/features/chat/chat.html:167-176` |
| กล่องพิมพ์ | แท็บ "ตอบ"/"บันทึกภายใน", สติกเกอร์, รูป, ไฟล์, วิดีโอ, ตำแหน่ง, ข้อความด่วน, ส่ง | `web/src/app/features/chat/chat.html:177-218` |
| แผงขวา | ข้อมูลลูกค้าที่ผูก, ปุ่มเปิดลูกค้า `/crm/prospects`, สวิตช์ "AI mode" | `web/src/app/features/chat/chat.html:222-292` |
| แผง AI วิเคราะห์ลูกค้า | แท็บ ภาพรวม/ข้อมูล/กราฟ/insight/ถาม | `web/src/app/features/chat/chat.html:294-332` |
| ปุ่มลอยขวา | ซ่อนแผงขวา · ⚙ ตั้งค่าช่องทาง (admin) · KB บริษัท · ข้อความด่วน | `web/src/app/features/chat/chat.html:336-351` |
| โมดัล KB / QM / ช่องทาง / ผูกลูกค้า / เพิ่มลูกค้า / QR | ตั้งค่าต่าง ๆ | `web/src/app/features/chat/chat.html:356-819` |
| ตัวโหลดสื่อที่ต้องมี token | `<img>/<video>/<a>` ใต้ `/chat-api/api/` ดึงเป็น blob ด้วย HttpClient (Bearer) | `web/src/app/features/chat/chat-media.ts:15` · `web/src/app/features/chat/chat-view.ts:133` |
| ตัวสร้าง QR referral ของ LINE | ลิงก์ `https://line.me/R/oaMessage/@<basicId>/?REF%3A<code>` | `web/src/app/features/chat/chat-qr.ts:12,21-27` |

###### ผู้ใช้ทำอะไรได้
- ดูรายการห้องตามช่องทาง/บัญชี เรียง กรอง ค้นหา โหลดเพิ่ม (`web/src/app/features/chat/chat.engine.ts:416-460,4403-4424`)
- เปิดห้อง → โหลด 20 ข้อความล่าสุด เลื่อนขึ้นโหลดเก่ากว่า · คลิกเลือกห้อง = ทำเครื่องหมายอ่าน (เปิดอัตโนมัติตอนโหลดหน้าไม่นับ) · join socket room (`web/src/app/features/chat/chat.engine.ts:1876-1921`)
- ส่ง: ข้อความ, รูป, วิดีโอ, ไฟล์, ตำแหน่ง (geolocation + prompt), สติกเกอร์ LINE / emoji, ตอบกลับข้อความ (quote) (`web/src/app/features/chat/chat.engine.ts:1387-1508,1931-1945`)
- บันทึกภายใน (internal note) ที่ลูกค้าไม่เห็น (`web/src/app/features/chat/chat.engine.ts:1387-1508`)
- ข้อความด่วน: เลือกใช้ในห้อง · จัดการ (เพิ่ม/แก้/เปิดปิด/ลบ) (`web/src/app/features/chat/chat.engine.ts:1176-1205,6985-7298`)
- ติดดาวห้อง (`web/src/app/features/chat/chat.engine.ts:4560-4578`)
- แก้ชื่อที่แสดง / คืนชื่อจากผู้ให้บริการ (เฉพาะห้องที่ยังไม่ผูกลูกค้า) (`web/src/app/features/chat/chat.engine.ts:4580-4696,6302`)
- ผูกห้องกับลูกค้า (prospect หรือ lead) / ย้ายการผูก / ยกเลิกการผูก (`web/src/app/features/chat/chat.engine.ts:6332-6336,6435-6503,7327-7335`)
- สร้าง Lead / ลูกค้าเป้าหมาย / โอกาสขาย ใหม่จากห้อง (ฟอร์ม "+ เพิ่มใหม่") (`web/src/app/features/chat/chat.engine.ts:5752-6049`)
- ดูโอกาสขายของลูกค้าที่ผูก แล้วกดไป `/crm/opportunities/{id}?activityGroupId=` (`web/src/app/features/chat/chat.engine.ts:2426-2491`)
- เปิด/ปิดแชทบอท ระดับบริษัท/แพลตฟอร์ม/เพจ/ห้อง (`web/src/app/features/chat/chat.engine.ts:606-819`)
- จัดการ KB ของบอท (PROFILE / RULE) และลองถามบอท (`web/src/app/features/chat/chat.engine.ts:6519-6964`)
- ตั้งค่าช่องทาง (เพิ่ม/แก้/ลบบัญชี LINE OA, Facebook, IG, WhatsApp, TikTok · ทดสอบ token · ดู webhook · ให้สิทธิ์พนักงานเห็นบัญชี) (`web/src/app/features/chat/chat.engine.ts:4823-5741`)
- QR ของบัญชี LINE + QR พร้อมรหัสที่มา (referral) · บันทึกรหัสลงบัญชี · คัดลอกลิงก์ · ดาวน์โหลด PNG 640×640 (`web/src/app/features/chat/chat.engine.ts:4140-4331`)
- เปิด AI mode → วิเคราะห์ลูกค้าจากบทสนทนา + ถามคำถามเกี่ยวกับลูกค้า (`web/src/app/features/chat/chat.engine.ts:2733,2762-3188,3845-3876`)
- แชทย่อ (iframe): เปิดห้องตาม `qc_room`, ส่ง `postMessage({qcNavigate:url})` ให้หน้าแม่เปลี่ยนหน้า, รับ `{qcProspect:1, prospectId}` แล้วเปิดห้องของลูกค้านั้น (`web/src/app/features/chat/chat-view.ts:190-199` · `web/src/app/features/chat/chat.engine.ts:1805-1835`)
- เปิดห้องจาก URL `?conversationId=` (DBR-121) (`web/src/app/features/chat/chat-view.ts:81-86` · `web/src/app/features/chat/chat.engine.ts:1836-1870`)

###### API ที่เรียก
หน้าเรียก `<origin>/triplesale/chat-api/api/v1/...` (`CHAT_BASE = origin + ctx + '/chat-api'`, `web/src/app/features/chat/chat.engine.ts:135-142`) · live route `chat-api.live.ts` แปลงเป็น `{api.chat}/api/v1/...` = **`/triplesale-chat/api/v1/...`** พร้อม Bearer หลังเช็กสิทธิ์ฝั่ง browser · ในตารางเขียน path หลัง `/triplesale-chat/api/v1`

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/conversations?page&perPage&sort&q&unread&starred&linked` (+ ช่องทาง/บัญชี) | chat | รายการห้อง · ใช้ `meta.totalPages` | `web/src/app/features/chat/chat.engine.ts:452-460` |
| GET | `/conversations/counts?q&unread&starred&linked` | chat | ตัวเลขต่อช่องทาง ALL/LINE/FACEBOOK/INSTAGRAM/WHATSAPP/TIKTOK | `web/src/app/features/chat/chat.engine.ts:1600-1637` |
| GET | `/conversations/channels?platform=LINE\|FACEBOOK\|INSTAGRAM\|WHATSAPP` | chat | บัญชีของแต่ละแพลตฟอร์ม (TikTok ไม่มี) | `web/src/app/features/chat/chat.engine.ts:2588-2628` |
| GET | `/conversations/by-prospect?prospectId=` | chat | แชทย่อ: หาห้องของลูกค้า | `web/src/app/features/chat/chat.engine.ts:1805-1835` |
| GET | `/conversations/{id}/messages?page&perPage` | chat | ข้อความ (เรียง DESC แล้วกลับลำดับ) MSG_PER=20 | `web/src/app/features/chat/chat.engine.ts:566-572,1536` |
| POST | `/conversations/{id}/messages` | chat | ส่งข้อความ (ดู body ด้านล่าง) | `web/src/app/features/chat/chat.engine.ts:573-583,1387-1508` |
| PATCH | `/conversations/{id}/read` | chat | ทำเครื่องหมายอ่าน | `web/src/app/features/chat/chat.engine.ts:585,1917` |
| PATCH | `/conversations/{id}/star?starred=` | chat | ติดดาว | `web/src/app/features/chat/chat.engine.ts:4560-4578` |
| PATCH | `/conversations/{id}/profile-name` `{profileName}` | chat | แก้ชื่อที่แสดง · 409 = ผูกลูกค้าแล้ว | `web/src/app/features/chat/chat.engine.ts:4580-4696` |
| DELETE | `/conversations/{id}/profile-name` | chat | คืนชื่อจากผู้ให้บริการ | `web/src/app/features/chat/chat.engine.ts:4580-4696` |
| GET | `/conversations/{id}/quick-messages` | chat | ข้อความด่วนของห้อง (cache 60 วิ) | `web/src/app/features/chat/chat.engine.ts:1176-1205` |
| GET | `/messages/{id}/content` | chat | สื่อของข้อความ (fallback) ดึงด้วย Bearer | `web/src/app/features/chat/chat.engine.ts:237-286` · `web/src/app/features/chat/chat-media.ts:15` |
| GET | `/link-preview?url=` | chat | พรีวิวลิงก์ (พร้อมกันไม่เกิน 3, ต่อข้อความไม่เกิน 2 ลิงก์) | `web/src/app/features/chat/chat.engine.ts:327-372` |
| POST | `/uploads` (FormData `file`) | chat | อัปโหลดไฟล์ก่อนส่ง → `{url, previewUrl, filename}` · 413 = ใหญ่เกิน | `web/src/app/features/chat/chat.engine.ts:1366-1386` |
| GET | `/chatbot/status` | chat | `globalEnabled`, `serviceReachable` | `web/src/app/features/chat/chat.engine.ts:606-819` |
| GET | `/chatbot/switches` | chat | สวิตช์ BRANCH / PLATFORM | `web/src/app/features/chat/chat.engine.ts:606-819` |
| PATCH | `/chatbot/switches/{scope}/{key}` `{enabled}` | chat | เปิดปิดบอทระดับบริษัท/แพลตฟอร์ม | `web/src/app/features/chat/chat.engine.ts:606-819` |
| GET | `/chatbot/channels` | chat | สวิตช์ต่อเพจ | `web/src/app/features/chat/chat.engine.ts:606-819` |
| PATCH | `/chatbot/channels/{id}` `{enabled}` | chat | เปิดปิดบอทของเพจ | `web/src/app/features/chat/chat.engine.ts:606-819` |
| GET / PATCH | `/chatbot/conversations/{id}` `{enabled: true\|false\|null}` | chat | บอทของห้อง (วน inherit → on → off) | `web/src/app/features/chat/chat.engine.ts:606-819` |
| GET | `/chat-channels?page=1&perPage=100` | chat | ทะเบียนบัญชี (หน้าว่าง / ตั้งค่า) | `web/src/app/features/chat/chat.engine.ts:3941-3969,4823` |
| POST | `/chat-channels` | chat | เพิ่มบัญชี (`channelType`, `pageId`, …) | `web/src/app/features/chat/chat.engine.ts:5605-5729` |
| PATCH | `/chat-channels/{id}` | chat | แก้บัญชี · และบันทึก `referralCodes` ของ QR | `web/src/app/features/chat/chat.engine.ts:5605-5729,4260-4279` |
| DELETE | `/chat-channels/{id}` | chat | ลบบัญชี | `web/src/app/features/chat/chat.engine.ts:5731-5741` |
| GET | `/chat-channels/webhook-info` | chat | callbackUrl, verifyToken, oauthRedirectUrl, authorizeUrl, scopes, publicUrl, signatureCheck | `web/src/app/features/chat/chat.engine.ts:4899-4909` |
| POST | `/chat-channels/probe` `{channelType, accessToken, pageId?}` | chat | ทดสอบ token → pageId/displayName/pictureUrl/botBasicId/chatMode/markAsReadMode | `web/src/app/features/chat/chat.engine.ts:5498-5556` |
| GET | `/chat-channels/{id}/secrets` | chat | ดูค่าลับของบัญชี (admin) | `web/src/app/features/chat/chat.engine.ts:5565-5590` |
| POST | `/chat-channels/{id}/check` | chat | ตรวจการเชื่อมต่อ | `web/src/app/features/chat/chat.engine.ts:5038-5064` |
| POST | `/chat-channels/tiktok/connect` `{appId, appSecret, authCode}` | chat | ต่อ TikTok หลัง OAuth | `web/src/app/features/chat/chat.engine.ts:4978-5034` |
| GET | `/chat-channels/{id}/access` | chat | รายชื่อพนักงานที่เห็นบัญชี | `web/src/app/features/chat/chat.engine.ts:5254-5403` |
| POST | `/chat-channels/{id}/access` `{employeeId, employeeCode, employeeName}` | chat | ให้สิทธิ์เห็นบัญชี | `web/src/app/features/chat/chat.engine.ts:5254-5403` |
| DELETE | `/chat-channels/{id}/access/{employeeId}` | chat | ถอนสิทธิ์ | `web/src/app/features/chat/chat.engine.ts:5254-5403` |
| GET | `/master-data/branches` | chat | สาขาของบริการแชท (ฟอร์มเพิ่มลูกค้า) | `web/src/app/features/chat/chat.engine.ts:6212` |
| GET→**POST** | `/prospect-social/check?pageId&socialId` | chat | ห้องนี้ผูกลูกค้าแล้วไหม + สิทธิ์ของห้อง · live ส่งเป็น POST ถ้า 405 ถอยเป็น GET (QA OTH-14) | `web/src/app/features/chat/chat.engine.ts:6056-6071` · `web/src/app/core/live/chat-api.live.ts:112-115` |
| GET | `/prospect-social/contacts?perPage=100&q&type=prospect\|lead` | chat | รายชื่อให้เลือกผูก (มี linkedCount) | `web/src/app/features/chat/chat.engine.ts:6078-6108` |
| POST | `/prospect-social/link` `{channelType, socialId, pageId, prospectId\|leadId, visibility?, replacesId?}` | chat | ผูก / ย้ายการผูก | `web/src/app/features/chat/chat.engine.ts:6435-6503` |
| DELETE | `/prospect-social/link?pageId&socialId` | chat | ยกเลิกการผูก | `web/src/app/features/chat/chat.engine.ts:7327-7335` |
| GET | `/ai-companies/scopes` | chat | ขอบเขต KB (บัญชี/สาขา) | `web/src/app/features/chat/chat.engine.ts:6519-6964` |
| GET | `/ai-companies?type=PROFILE\|RULE&page&perPage&channelId\|branchId&q` | chat | รายการ KB (KB_PER 50) | `web/src/app/features/chat/chat.engine.ts:6519-6964` |
| POST / PATCH | `/ai-companies` · `/ai-companies/{id}` `{type, name, description, channelId, active, branchId?}` | chat | เพิ่ม/แก้ KB · PATCH `{active}` เปิดปิด | `web/src/app/features/chat/chat.engine.ts:6519-6964` |
| DELETE | `/ai-companies/{id}` | chat | ลบ KB | `web/src/app/features/chat/chat.engine.ts:6519-6964` |
| POST | `/ai-companies/try` `{message, channelId\|branchId, sessionId?}` | chat | ลองถามบอท → reply / reason `NO_KNOWLEDGE` | `web/src/app/features/chat/chat.engine.ts:6519-6964` |
| GET | `/quick-messages/scopes` | chat | ขอบเขตข้อความด่วน | `web/src/app/features/chat/chat.engine.ts:6985-7298` |
| GET | `/quick-messages?branchId&page&perPage&q` | chat | รายการ (QM_PER 50) | `web/src/app/features/chat/chat.engine.ts:6985-7298` |
| POST / PATCH | `/quick-messages` · `/quick-messages/{id}` `{title, message, branchId, active}` | chat | เพิ่ม/แก้ · PATCH `{active}` | `web/src/app/features/chat/chat.engine.ts:6985-7298` |
| DELETE | `/quick-messages/{id}` | chat | ลบ | `web/src/app/features/chat/chat.engine.ts:6985-7298` |
| (ไฟล์) GET | `/triplesale-chat/files/<name>` | chat (สาธารณะ ไม่มี token) | รูป/ไฟล์ที่อัปโหลด | `web/src/app/features/chat/chat-view.ts:124-131` · `web/docker/nginx.conf:519-528` |

**Socket.IO** (บริการ chat-socket)
| ทิศ | event | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|
| connect | `io(origin, {path: '/chat-socket/socket.io', transports: ['polling','websocket'], auth: {token}, query: {company}})` · token อยู่ใน CONNECT auth ไม่อยู่ใน URL · `company` อ่านสาขาปัจจุบันทุกครั้ง | | `web/src/app/features/chat/chat-view.ts:136-163` |
| emit | `conversation:join` (id ห้อง) | ตอน connect และตอนเปิดห้อง | `web/src/app/features/chat/chat.engine.ts:896-897,1898` |
| on | `message:new` | ข้อความใหม่ | `web/src/app/features/chat/chat.engine.ts:901` |
| on | `conversation:update` | ห้องเปลี่ยน (ยังไม่อ่าน, โปรไฟล์ ฯลฯ) | `web/src/app/features/chat/chat.engine.ts:902` |
| on | `socket:error` code `COMPANY_CHANGED` | เรียก `auth.notifyCompanyChanged()` | `web/src/app/features/chat/chat-view.ts:136-163` |
| on | `connect_error` | ต่อ token ใหม่ (`renewTokenForSocket`): token ยังดี = รอ 5 วิ · หมด = refresh · refresh ถูกปฏิเสธ = disconnect | `web/src/app/features/chat/chat-view.ts:170-187` |

**`/board/*` ที่หน้าแชทเรียก (live route ฝั่ง browser → svc)**
| Page URL | เรียกจริง | Backend | อ้างอิง |
|---|---|---|---|
| GET `/board/prospect?id=` | GET `/prospects/{id}` (+sections) | svc | `web/src/app/core/live/prospect.live.ts:7,825-830` · `web/src/app/features/chat/chat.engine.ts:2538-2566` |
| GET `/board/prospect-leads?prospectId&keyword` | ไม่มีสิทธิ์ดูโอกาสขาย = ตอบ `[]` เลย · id เป็น UUID → GET `/prospects/{id}?sections=OPPORTUNITIES` · ไม่ได้ → GET `/prospects/options?sets=salesLines` แล้ว GET `/opportunities?opportunityConfigId=<line>&tab=ALL&closed=false&q=` ต่อสาย (สายละ ≤ 5 หน้า) กรองเฉพาะลูกค้านี้ · ทุกสายล้ม = 502 | svc | `web/src/app/core/live/prospect.live.ts:187-254` · `web/src/app/features/chat/chat.engine.ts:2426-2491` |
| GET `/board/employees` | GET `/employees?usageStatus=RELEASE&perPage=100` สูงสุด 20 หน้า · ตัดชื่อ `****` ทิ้ง | svc | `web/src/app/features/chat/chat-employees.live.ts:4-33` · `web/src/app/features/chat/chat.engine.ts:5317-5325` |
| GET `/board/chat-master-data?type=branches` | **ไม่เรียกบริการ** ตอบ `{}` (type อื่นนอกชุด = 400) | — | `web/src/app/core/live/board-master.live.ts:62-93` · `web/src/app/features/chat/chat.engine.ts:5074-5084` |
| GET `/board/chat-customer-options` | GET `/prospects/options` + GET `/leads/options` + หา employeeId ของฉัน (GET `/forecast/context` → ถ้าไม่ได้ GET `/leads?ownerScope=MINE` → `/prospects?ownerScope=MINE`) | svc | `web/src/app/features/chat/chat-lead.live.ts:4,213-226` |
| GET `/board/chat-customer-line-options?salesLineId=` | GET `/prospects/options?sets=salePersons,responsibles&salesLineId=` | svc | `web/src/app/features/chat/chat-lead.live.ts:5` |
| POST `/board/chat-customer-create` | kind `lead` → POST `/leads` · `lead_opportunity` → POST `/leads` แล้ว POST `/leads/{id}/convert` · `prospect` → POST `/prospects` (mode RELEASE) · `opportunity` → POST `/prospects` พร้อม opportunity · ส่ง `Idempotency-Key` · สำเร็จบางส่วนคืน status ผิด + `result.link` | svc | `web/src/app/features/chat/chat-lead.live.ts:6-14,251,281,320,343,377-381` |

**วิเคราะห์ลูกค้า (chat-ai)** — หน้าเรียก `AI_BASE` = `window.TS_AI_BASE` || localStorage `ts_ai_base` || `ctx + '/ai-api'` (`web/src/app/features/chat/chat.engine.ts:161-163`) · live route ตัด `/ai-api` แล้วส่งไป `${chatAi}` (`web/src/app/core/live/chat-api.live.ts:99-104`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `/triplesale/chat-ai/api/analytics/customer` `{conversationId, channel, displayName, prospectName, prospectCode, phone, linked, locale, messages:[{from,type,text,sentAt,internal}]}` (ข้อความสูงสุด 100) | nginx njs → CHAT_BOT | วิเคราะห์ภาพรวม | `web/src/app/features/chat/chat.engine.ts:2762-3188` · `web/docker/nginx.conf:278-301` |
| POST | `/triplesale/chat-ai/api/analytics/customer/topics` `{conversationId}` | CHAT_BOT | หัวข้อ | `web/src/app/features/chat/chat.engine.ts:2762-3188` |
| POST | `/triplesale/chat-ai/api/analytics/customer/insight` `{conversationId}` | CHAT_BOT | insight | `web/src/app/features/chat/chat.engine.ts:2762-3188` |
| POST | `/triplesale/chat-ai/api/analytics/customer/ask` `{conversationId, question}` → `answer` | CHAT_BOT | ถามเรื่องลูกค้า | `web/src/app/features/chat/chat.engine.ts:3845-3876` |
| (ภายใน nginx) GET | `$TS_CHAT_UPSTREAM/triplesale-chat/api/v1/conversations/{uuid}/ai-context` | chat | njs เช็กว่าผู้ใช้เห็นห้องนี้ และเอาสาขา/บัญชี/ลูกค้าจากคำตอบนี้ทับค่าที่ browser ส่ง | `web/docker/nginx.conf:261-273` |
| (ภายใน nginx) GET | `TS_API_ORIGIN/api/v1/me/permissions` | svc | njs เช็กสิทธิ์ `Chat_Open_AI_Analytics_AI` | `web/docker/nginx.conf:241-256` |
| GET | `AI_BASE/product-images/<x>` | chat-ai (ยังไม่ยืนยันปลายทางจริง) | รูปสินค้าในฟองข้อความ | `web/src/app/features/chat/chat.engine.ts:232-233` |

- ไม่มี `chatAi` ใน config dev / dev-tps / live / prod → live route ตอบ 503 แผงขึ้น "ยังไม่พร้อม" (`web/src/app/core/live/chat-api.live.ts:99-104` · `web/src/app/core/config/app-config.ts:36`)

**เรียกภายนอกจาก browser ตรง**
- รูป QR ของ LINE OA: `https://qr-official.line.me/sid/L/<sid>.png` (`web/src/app/features/chat/chat.engine.ts:4147`)
- TikTok OAuth เปิด `authorizeUrl?client_key&response_type=code&scope&redirect_uri&state` (`web/src/app/features/chat/chat.engine.ts:4978-5034`)

###### การคำนวณ / ตรวจค่าฝั่ง client
- รูปภาพ ≤ `CB_IMG_MAX = 3*1024*1024` (3 MB) · ไฟล์/วิดีโอ ≤ `CB_UPLOAD_MAX = 10*1024*1024` (10 MB) (`web/src/app/features/chat/chat.engine.ts:1366-1386`) · nginx รับ body chat ≤ 12m (`web/docker/nginx.conf:527`)
- input เลือกไฟล์: รูป `accept="image/*"` · วิดีโอ `video/*` · ไฟล์ไม่จำกัดชนิด (`web/src/app/features/chat/chat.html:183-185`)
- ความยาวข้อความ `cbTextMax`: Facebook / Instagram 2000 · อื่น 4000 · แปลงขึ้นบรรทัดใหม่ให้เป็นแบบเดียว (`web/src/app/features/chat/chat.engine.ts:4703-4746`)
- ข้อความด่วนยาวไม่เกิน 2000 ตัว (มีตัวนับ) (`web/src/app/features/chat/chat.engine.ts:6985-7298`)
- `clientMessageId = 'web-' + Date.now() + '-' + สุ่ม 0-999` (`web/src/app/features/chat/chat.engine.ts:1387-1508`)
- นับยังไม่อ่าน: ข้อความขาเข้า +1 ยกเว้นห้องที่เปิดอยู่และผู้ใช้คลิกเลือกเอง · ที่เหลือใช้ค่าจาก server (`web/src/app/features/chat/chat.engine.ts:941-986`)
- รีเฟรช: ไม่มี socket = ถามรายการทุก 3 วิ · socket ต่ออยู่ = peek ทุก 30 วิ · sync ข้อความทุก 15 วิ (มี socket 30 วิ) · ล้ม = รอ `2^fail` (สูงสุด 19) (`web/src/app/features/chat/chat.engine.ts:822-904`)
- เปิดห้องจาก `conversationId`: ไล่หาไม่เกิน `CB_SEEK_MAX=5` หน้า (ยังไม่มี GET `/conversations/{id}` · FAST-DEBT) (`web/src/app/features/chat/chat.engine.ts:1836-1870`)
- สถานะบอทจริงของห้อง = global AND branch AND platform AND page AND (room ?? page) (`web/src/app/features/chat/chat.engine.ts:606-819`)
- คะแนนวิเคราะห์: สี ≥75 / ≥50 / ≥25 (`web/src/app/features/chat/chat.engine.ts:2762-3188`)
- ฟอร์มเพิ่มลูกค้า: ชื่อบังคับ · อีเมล `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` · เบอร์รูป 081-234-5678 ไม่เกิน 10 หลัก ขึ้นต้น 66 แปลงเป็น 0 ไม่บังคับ · เลือกผลิตภัณฑ์แล้วต้องมีพนักงานขาย + ผู้รับผิดชอบ (`web/src/app/features/chat/chat.engine.ts:5752-6049`)
- บันทึกช่องทาง: บังคับ ชื่อ · App ID (TikTok) · secret (LINE / TikTok ตอนยังไม่มี) · token · เปลี่ยน Page ID ต้องยืนยัน · ไม่ส่ง ggwBranchId (`web/src/app/features/chat/chat.engine.ts:5605-5729`)
- รหัส referral: `/^[A-Za-z0-9_-]{1,50}$/` (`web/src/app/features/chat/chat-qr.ts:12`) · ช่องกรอก maxlength 50 · ซ้ำในรายการ = ไม่บันทึก (`web/src/app/features/chat/chat.engine.ts:4169,4280-4287`)
- ค้นพนักงานให้สิทธิ์: แสดงไม่เกิน 8 คน (`web/src/app/features/chat/chat.engine.ts:5254-5403`)
- ช่อง "การเห็นแชท" (PRIVATE / LATEST_PERSON_VIEW / … ) ถูกซ่อน `LK_SHOW_VIS=false` (ไม่ส่ง = ใช้ค่าเริ่มของบริษัท) (`web/src/app/features/chat/chat.engine.ts:6388-6400`)
- live เพิ่มหมายเหตุ สาขา / ผู้ติดต่อ / วันนัด Demo เป็นบรรทัดใน remark (FAST-DEBT) (`web/src/app/features/chat/chat-lead.live.ts:20`)

###### สิทธิ์ / role ที่เช็กในหน้า
`can('A,B')` = OR, ไม่สนตัวพิมพ์ (`web/src/app/core/permissions/permission.service.ts:11,37-51`)

| สิทธิ์ | ผลในหน้า / ด่าน browser | อ้างอิง |
|---|---|---|
| `MODULE_CHATBOX` / `MODULE_Chat_Box` / `MODULE_CHAT_BOX` | ไม่มี = ทุก call ถูกปฏิเสธ 403 ใน browser | `web/src/app/core/live/chat-api.live.ts:23-34,39-60` |
| `Chat_View_Assigned` / `Chat_View_Unassigned` | ไม่มี = ปฏิเสธทุก call · ซ่อนปุ่มสถานะผูกและกล่องพิมพ์ | `web/src/app/core/live/chat-api.live.ts:23-60` · `web/src/app/features/chat/chat.html:153,187` |
| `Chat_Reply_Assigned` / `Chat_Reply_Unassigned` | POST ข้อความที่ไม่ใช่ internal note · PATCH/DELETE profile-name · ห้องผูกแล้วใช้ `_Assigned`, ยังไม่ผูกใช้ `_Unassigned` · server ส่ง `rights.canReply` มาทับได้ · ไม่มีสิทธิ์ = เหลือแท็บบันทึกภายใน | `web/src/app/core/live/chat-api.live.ts:39-60,107` · `web/src/app/features/chat/chat.engine.ts:6243-6266` |
| `Chat_New_Assigner` | POST `prospect-social/link` (ผูกห้องที่ยังไม่ผูก) | `web/src/app/core/live/chat-api.live.ts:39-60` · `web/src/app/features/chat/chat.engine.ts:6251` |
| `Chat_Change_Assigned` | ย้ายการผูก (ใช้ route link เดียวกัน) | `web/src/app/core/live/chat-api.live.ts:23-34` · `web/src/app/features/chat/chat.engine.ts:6252` |
| `Chat_Revoke_Assigned` | DELETE `prospect-social/link` · ปุ่มยกเลิกผูก | `web/src/app/core/live/chat-api.live.ts:39-60` · `web/src/app/features/chat/chat.html:800` |
| `Chat_Open_AI_Chat_Bot` | PATCH/PUT `/chatbot/*` · เขียน `ai-companies` · ปุ่มบอท/KB | `web/src/app/core/live/chat-api.live.ts:39-60` · `web/src/app/features/chat/chat.html:59,145` |
| `CONFIG_ALL` (ENTITY_ROLE.configAll) | เขียน `chat-channels`, `/secrets`, `/webhook-info`, `/{id}/access` · ปุ่ม ⚙ | `web/src/app/core/live/chat-api.live.ts:23-60` · `web/src/app/features/chat/chat-view.ts:59` · `web/src/app/features/chat/chat.html:340` |
| `Chat_Open_AI_Analytics_AI` | `/ai-api/*` (ต้องมี module ด้วย) · ปุ่ม AI mode · nginx เช็กซ้ำ | `web/src/app/core/live/chat-api.live.ts:99-104` · `web/src/app/features/chat/chat.html:238` · `web/docker/nginx.conf:241-256` |
| (Chat_New_Assigner หรือ Chat_Change_Assigned) และ (`Pipeline_Lead_Create` หรือ `Pipeline_Prospect_Create` หรือ `Pipeline_Opportunity_Create`) | ปุ่ม "+ เพิ่มใหม่" · แต่ละชนิดใช้สิทธิ์สร้างของตัวเอง | `web/src/app/features/chat/chat.engine.ts:6386-6387` · `web/src/app/features/chat/chat-lead.live.ts:191-192` |
| สิทธิ์ดูโอกาสขาย (`ROLE_OPPORTUNITY_VIEW`) | ไม่มี = แผงโอกาสขายว่าง (ไม่ถามบริการ) | `web/src/app/core/live/prospect.live.ts:243-244` |
| ข้อความด่วนในห้อง | `CB_CAN_QM=true` ทุกคน | `web/src/app/features/chat/chat.engine.ts:1176-1205` |

- method อื่นนอก GET/POST/PATCH/PUT/DELETE = 405 · ต่อบริการไม่ได้ (status 0) = 502 "chat backend unreachable" (`web/src/app/core/live/chat-api.live.ts:94,117`)

###### mock vs live
- `mock: true` → โหลด `./chat.mock` (`mockChatFetch`, `mockChatSocket`, `mockChatFileUrl`) (`web/src/app/features/chat/chat-view.ts:117-123`) · mock ตอบ `/conversations`, counts, channels, by-prospect, link-preview, uploads, chatbot, master-data/branches, prospect-social, chat-channels, ai-companies, quick-messages และ `/board/*` (`web/src/app/features/chat/chat.mock.routes.chat.ts:14-198` · `web/src/app/features/chat/chat.mock.routes.admin.ts:10-162` · `web/src/app/features/chat/chat.mock.routes.board.ts:10-51`) · `/ai-api/*` ใน mock = 404 (`web/src/app/features/chat/chat.mock.routes.board.ts:103`) · socket ปลอมยิง `message:new` + `conversation:update` (`web/src/app/features/chat/chat.mock.ts:160-162`)
- live → `chatLiveRoutes(deps, {chat, ai: chatAi})` (`web/src/app/features/chat/chat-view.ts:124-131`)
- สถานะรวม: **live** (registry status live) · แผงวิเคราะห์ live เฉพาะ docker ที่มี `chatAi`

###### หน้า JSF เดิมที่ตรงกัน
- `pages/chatbot.xhtml` (`web/src/app/core/navigation/page-registry.json:803-827`) · เดิมใช้ war proxy `/chat-api/*`, `/socket.io/*`, `/ai-api/*` (`web/docs/analysis/04-pages-documents-ai-chat.md:57,444-453`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- `/board/chat-master-data?type=branches` ตอบ `{}` เสมอใน live → รายชื่อสาขาในหน้าตั้งค่าช่องทางน่าจะว่าง (ยังไม่ยืนยันพฤติกรรมจริงบนจอ) (`web/src/app/core/live/board-master.live.ts:87-93`)
- page registry ยังเขียน `/board/chat-prospect-create` แต่ engine เรียก `/board/chat-customer-create` แล้ว (`web/src/app/core/navigation/page-registry.json:803-827` · `web/src/app/features/chat/chat.engine.ts:6026`)
- เอกสารเก่าใช้ชื่อสิทธิ์ `Chat_Reply`, `Chat_AI_Chat_Bot`, `Chat_AI_Analytics_AI`, `Chat_Social_Admin_View` (`web/docs/analysis/04-pages-documents-ai-chat.md:67`) — โค้ดปัจจุบันใช้ชื่อชุด `Chat_*_Assigned/Unassigned`, `Chat_Open_AI_*`, `CONFIG_ALL`
- ด่านสิทธิ์ใน browser เป็นแค่ด่านแรก · บริการแชทต้องเช็กเอง (ยังไม่ยืนยันฝั่งบริการ)
- `CUST_EXTRA_COMPANIES = ['DT26']` แสดงช่องพิเศษในฟอร์มเพิ่มลูกค้าเฉพาะบริษัทนี้ (`web/src/app/features/chat/chat-view.ts:27`)

---

#### 2.6.2 AI HUB (`web/src/app/features/ai/ai-hub`)

##### AI HUB (`features/ai/ai-hub`)
- **Route / ไฟล์หลัก**:
  - `/ai/hub` (หน้ารวม) · `/ai/hub/:tool` (เครื่องมือ) → `AiHub` (`web/src/app/features/ai/ai-hub/ai-hub.ts`) · `aiHub` route มี `data: { flag: undefined }` จึงไม่ 404 ตอนปิด flag แต่โชว์ "ปิดใช้งานอยู่" (`web/src/app/app.routes.ts:25,33-36`)
  - `:tool = admin` → `<ts-ai-admin>` (เขียนเอง) · `:tool = present` → `<ts-ai-present>` (เขียนเอง) · อื่น ๆ → `<ts-ai-hub-view>` (`web/src/app/features/ai/ai-hub/ai-hub.ts:47-61`)
  - `AiHubView` โฮสต์ `ai-hub.html` (3444 บรรทัด) + `ai-hub.engine.ts` (11128 บรรทัด, **generated** จาก `ai_hub.js` ด้วย `tools/sync-ai-hub.mjs`) (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:34-54` · `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:4-21`)
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): registry `ai-hub-home` + `ai-hub` = `requires: AI_ACCESS_USE`, flag `aiHubEnabled` (`web/src/app/core/navigation/page-registry.json:854-906`) · หน้าเครื่องมือต้องมี `AI_ACCESS_USE` **และ** สิทธิ์ของเครื่องมือ (`web/src/app/features/ai/ai-hub/ai-hub.ts:84-87` · `web/src/app/core/permissions/ai-hub-roles.ts:134-141`) · `VIEW_ALL` ครอบทุกสิทธิ์เปิดหน้า AI (`web/src/app/core/permissions/entity-roles.ts:62-69`) · flag `aiHubEnabled: true` ในทุก env (จาก summary: dev-tps:21, dev:15, docker:23, live:22, prod:14)

###### รายชื่อเครื่องมือ (33 ตัวใน engine + present ที่เขียนเอง)
แหล่ง: `TOOLS` + `INFO` (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:55-94`) · สิทธิ์: `AI_TOOL_ROLE` (`web/src/app/core/permissions/ai-hub-roles.ts:66-101`)

| กลุ่ม | tool id | ชื่อไทย (หน้าจอ) | สิทธิ์ | อ้างอิง |
|---|---|---|---|---|
| Document AI | `doc-analyze` | วิเคราะห์เอกสาร | `AI_DOC_ANALYZE_USE` | `ai-hub.engine.ts:61` |
| Document AI | `doc-summary` | สรุปเอกสาร | `AI_DOC_SUMMARY_USE` | `ai-hub.engine.ts:62` |
| Document AI | `data-analyze` | วิเคราะห์ข้อมูล | `AI_DATA_ANALYZE_USE` | `ai-hub.engine.ts:63` |
| Document AI | `meeting` | สรุปการประชุม (ไฟล์เสียง ≤ 100 MB · อัดเสียงสูงสุด 4 ชม.) | `AI_MEETING_USE` | `ai-hub.engine.ts:64,733,7572-7573` |
| Document AI | `doc-compare` | เปรียบเทียบเอกสาร (2 ช่อง: ฉบับเดิม / ฉบับใหม่) | `AI_DOC_COMPARE_USE` | `ai-hub.engine.ts:65,761-771` |
| Document AI | `doc-extract` | ดึงข้อมูลเป็นตาราง | `AI_DOC_EXTRACT_USE` | `ai-hub.engine.ts:66` |
| Document AI | `doc-check` | ตรวจเอกสารตาม checklist | `AI_DOC_CHECK_USE` | `ai-hub.engine.ts:67` |
| Document AI | `present` | นำเสนองานด้วยเสียง (หน้าแยก ดูข้อ 5) | `AI_PRESENT_USE` หรือ `AI_DOC_SUMMARY_USE` (fallback) | `ai-hub-roles.ts:51-52,100,107-109` |
| Content Creation | `slides` | ทำสไลด์ | `AI_SLIDES_USE` | `ai-hub.engine.ts:68` |
| Content Creation | `image` | สร้างรูปภาพ (คำบรรยาย ≤ 5000 ตัว · ภาพอ้างอิง 1 รูป / Gemini 10 รูป · แม่แบบภาพ) | `AI_IMAGE_USE` | `ai-hub.engine.ts:69,4767-4770,5008-5018` |
| Content Creation | `video` | สร้างคลิป | `AI_VIDEO_USE` | `ai-hub.engine.ts:70` |
| Content Creation | `music` | สร้างเพลง | `AI_MUSIC_USE` | `ai-hub.engine.ts:71` |
| Content Creation | `social` | โพสต์โซเชียล | `AI_SOCIAL_USE` | `ai-hub.engine.ts:72` |
| Content Creation | `article` | บทความ / SEO / ข่าว PR | `AI_ARTICLE_USE` | `ai-hub.engine.ts:73` |
| Content Creation | `voiceover` | เสียงพากย์ไทย | `AI_VOICEOVER_USE` | `ai-hub.engine.ts:74` |
| Content Creation | `gif` | สร้างไฟล์ GIF (วาดเฟรมด้วยเครื่องมือ image แล้วต่อใน browser) | `AI_GIF_USE` | `ai-hub.engine.ts:75` · `web/src/app/core/ai/ai-tool-availability.logic.ts:38-39` |
| Developer AI | `code` | เขียนโค้ด | `AI_CODE_USE` | `ai-hub.engine.ts:76` |
| Developer AI | `claude-code` | Claude Code (ออก/ถอน/เปลี่ยนชื่อ key ของผู้ใช้ + หน้าผู้ดูแล key) | `AI_CLAUDE_CODE_USE` (+ `AI_CLAUDE_CODE_MANAGE` ฝั่งบริการ) | `ai-hub.engine.ts:77,6624-7485` |
| Developer AI | `code-review` | รีวิวโค้ด | `AI_CODE_REVIEW_USE` | `ai-hub.engine.ts:78` |
| Developer AI | `sql-assist` | ภาษาไทยเป็น SQL | `AI_SQL_ASSIST_USE` | `ai-hub.engine.ts:79` |
| Developer AI | `log-doctor` | อ่าน log / error | `AI_LOG_DOCTOR_USE` | `ai-hub.engine.ts:80` |
| Developer AI | `code-docs` | เอกสาร API / unit test | `AI_CODE_DOCS_USE` | `ai-hub.engine.ts:81` |
| Knowledge & Strategy | `strategy` | วิเคราะห์กลยุทธ์ | `AI_STRATEGY_USE` | `ai-hub.engine.ts:82` |
| Knowledge & Strategy | `howto` | ศึกษาวิธีทำงาน | `AI_HOWTO_USE` | `ai-hub.engine.ts:83` |
| Knowledge & Strategy | `diagram` | สร้างแผนภาพ (draw.io ฝังในหน้า) | `AI_DIAGRAM_USE` | `ai-hub.engine.ts:84` · `web/docs/analysis/04-pages-documents-ai-chat.md:422` |
| Knowledge & Strategy | `library-ask` | ถามคลังเอกสาร (RAG + จัดการคลัง) | `AI_LIBRARY_USE` (+ `AI_LIBRARY_MANAGE` จัดการ) | `ai-hub.engine.ts:85,6325-6517` |
| Knowledge & Strategy | `quiz` | แบบทดสอบ / บทเรียน | `AI_QUIZ_USE` | `ai-hub.engine.ts:86` |
| Knowledge & Strategy | `faq` | สร้าง FAQ | `AI_FAQ_USE` | `ai-hub.engine.ts:87` |
| Knowledge & Strategy | `project-plan` | แผนโครงการ | `AI_PROJECT_PLAN_USE` | `ai-hub.engine.ts:88` |
| Knowledge & Strategy | `decision` | ช่วยตัดสินใจ | `AI_DECISION_USE` | `ai-hub.engine.ts:89` |
| Communication & Office | `formal-writer` | หนังสือ / จดหมายทางการ | `AI_FORMAL_WRITER_USE` | `ai-hub.engine.ts:90` |
| Communication & Office | `reply-draft` | ร่างข้อความตอบกลับ | `AI_REPLY_DRAFT_USE` | `ai-hub.engine.ts:91` |
| Communication & Office | `hr-docs` | เอกสาร HR | `AI_HR_DOCS_USE` | `ai-hub.engine.ts:92` |
| Sales & Customer AI | `customer-brief` | สรุปลูกค้า (เลือกลูกค้าก่อน) | `AI_CUSTOMER_BRIEF_USE` + กลุ่มต้องมี `Pipeline_Prospect_View` | `ai-hub.engine.ts:93,1067-1070` · `web/src/app/features/ai/ai-hub/ai-hub-view.ts:64-65` · `web/src/app/core/permissions/roles.ts:112` |
| (ไม่ใช่เครื่องมือ) | `admin` | หน้าผู้ดูแล (ดูข้อ 3) | `VIEW_ALL` | `ai-hub-roles.ts:115,137` |

(path ย่อ: `ai-hub.engine.ts` = `web/src/app/features/ai/ai-hub/ai-hub.engine.ts`, `ai-hub-roles.ts` = `web/src/app/core/permissions/ai-hub-roles.ts`)
- registry เขียนว่า 35 เครื่องมือ 6 กลุ่ม (`web/src/app/core/navigation/page-registry.json:880-906`) · โค้ดนับได้ 33 + present = 34 (ยังไม่ยืนยันว่าตัวที่ 35 คือการ์ดลิงก์ไปหน้าแปลเอกสารหรือไม่ — การ์ดที่ไม่มีใน dictionary ไม่ถูกตัด `web/src/app/features/ai/ai-hub/ai-hub-permissions.ts:3-6`)
- `HIDDEN_AI_TOOLS` ว่าง (ไม่ซ่อนเครื่องมือใด) (`web/src/app/core/permissions/ai-hub-roles.ts:127-132`)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| หน้ารวม | การ์ดเครื่องมือตามสิทธิ์ (ตัดการ์ด/กลุ่มที่ไม่มีสิทธิ์ แก้ตัวเลขจำนวน), ค้นเครื่องมือ, "งานล่าสุดของฉัน", การ์ด token เดือนนี้, การใช้งานแยกกลุ่ม, ปุ่ม ⚙ ตั้งค่า (เฉพาะ VIEW_ALL) | `web/src/app/features/ai/ai-hub/ai-hub-permissions.ts:9-28` · `web/src/app/features/ai/ai-hub/ai-hub-view.ts:118-143` · `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8955-9004` |
| หน้าเครื่องมือ | ซ้าย: drop zone / ช่องกรอก / ปุ่มรัน · ขวา: ผลลัพธ์ · แท็บประวัติ · เลือก model · แชทผู้ช่วย | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1046-1099,275-290,9575-9604,7946` |
| ป้ายเครื่องมือที่ใช้ไม่ได้ | การ์ดเทา + ป้ายเหตุผล · ลิงก์ตรงก็ถูกปิด | `web/src/app/features/ai/ai-hub/ai-hub.ts:31-40` · `web/src/app/features/ai/ai-hub/ai-hub-view.ts:96-104,211-216` |
| หน้าไม่มีสิทธิ์ / ปิด flag | ข้อความ + ปุ่มกลับ | `web/src/app/features/ai/ai-hub/ai-hub.ts:22-30,62-71` |
| popup ตั้งค่า AI HUB | แท็บ เชื่อม Google/Microsoft/Canva · ค่าแอป (client id/secret …) · ผู้ให้บริการ AI ภายนอก (image/voice/music) | `web/src/app/features/ai/ai-hub/ai-hub-settings.ts:39-60` · `web/src/app/features/ai/ai-hub/ai-hub-external.ts:33-185` |

###### ผู้ใช้ทำอะไรได้
- เลือกเครื่องมือ แนบไฟล์ (เลือก / ลากวาง / Google Drive / OneDrive / Canva) กรอกโจทย์ เลือก model แล้วรัน (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:741-790,1050-1099`)
- ดู / ดาวน์โหลด / ลบ ผลในแท็บประวัติ · ถามต่อจากเอกสารในประวัติ (reopen) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:9575-9925`)
- คุยกับผู้ช่วย AI ด้านขวา (ประวัติแชท list/get/delete/note) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:7946,8174-8282,8514`)
- ส่งออก PDF ของผล (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1435`)
- สรุปลูกค้า: ค้นลูกค้า (8 รายการ) เลือก แล้วรัน (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:3235-3275`)
- คลังเอกสาร: ดูรายการ อัปโหลด แก้ ลบ (ผู้มีสิทธิ์จัดการ) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:6325-6517`)
- แม่แบบภาพ: list / ใช้ภาพ / เพิ่ม (ภาพ ≤ 12 MB, ชื่อ 60, หมวด 30, คำบรรยาย 1500) / ลบ (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:5171-5306`)
- Claude Code: ดูสถานะ, ขอ key, ออก/เปิดดู/ถอน/เปลี่ยนชื่อ key, ผู้ดูแล: admin-list/update/revoke/budget/remove (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:6624-7485`)
- เชื่อมบัญชีของตัวเองกับ Google / Microsoft / Canva (status / start / finish / token / disconnect) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1747-3043` · `web/src/app/features/ai/ai-hub/ai-hub-settings.api.ts:98-110`)
- ผู้ดูแล (VIEW_ALL): ตั้งค่าแอปของผู้ให้บริการ และเปิด/ปิดผู้ให้บริการ AI ภายนอก + ใส่ API key (ถามยืนยันก่อนเปิดเพราะส่งข้อมูลออกนอก AWS) (`web/src/app/features/ai/ai-hub/ai-hub-settings.api.ts:112-138` · `web/src/app/features/ai/ai-hub/ai-hub-external.ts:128-162`)

###### API ที่เรียก
ทุก call = `fetch` ไป `/triplesale/aihub/...` พร้อม `X-Ts-*` + Bearer (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:149-168`) · เครื่องมือ = `POST /triplesale/aihub/tools/<tool>` multipart (customer-brief ส่งเป็น x-www-form-urlencoded) อ่าน `{ok, error, result, historyId}` (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:164-196`) · nginx ส่งต่อเป็น `$TS_AIHUB_UPSTREAM/aihub-api/<path>?actor&actorId&actorUser&branchId&branchCode&branchName&deptCode&deptName` + key + บังคับ admin flags = 0 (`web/docker/nginx.conf:430-456`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/triplesale/aihub/tools` | aihub | สถานะบริการ, version, models, รายชื่อเครื่องมือ + modelOptions, diagram/library/history cfg, webSearch, image/video/music/customerBrief flags | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:236-273` · `web/src/app/core/ai/ai-tool-availability.ts:47` |
| POST | `/triplesale/aihub/tools/<tool id>` (33 ตัวข้างบน) | aihub | รันเครื่องมือ | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:180-196,1079` |
| POST | `/triplesale/aihub/tools/voiceover-voices` (FormData ว่าง) | aihub | รายการเสียง + `enabled` | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1636` · `web/src/app/core/ai/ai-tool-availability.ts:67-77` |
| POST | `/triplesale/aihub/tools/export-pdf` | aihub | ส่งออก PDF | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1435` |
| POST | `/triplesale/aihub/tools/doc-ask` | aihub | ถามต่อเรื่องเอกสาร (ช่องถาม maxlength 1000) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:3414,8680` |
| POST | `/triplesale/aihub/tools/meeting-status` | aihub | สถานะงานถอดเสียง | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:4506` |
| POST | `/triplesale/aihub/tools/video-status` | aihub | สถานะงานคลิป | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8616` |
| POST | `/triplesale/aihub/tools/image` | aihub | สร้าง/แก้ภาพ (ใช้ทั้งหน้า image และ GIF) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:5669,5699,9430` |
| POST | `/triplesale/aihub/tools/image-template` action `list\|image\|add\|delete` | aihub | แม่แบบภาพ | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:5171-5306` |
| POST | `/triplesale/aihub/tools/library-docs` · `library-upload` · `library-update` · `library-delete` | aihub | คลังเอกสาร | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:6325,6470,6499,6517` |
| POST | `/triplesale/aihub/tools/claude-code` action `status\|reveal-key\|issue-key\|revoke-key\|rename-key\|request\|admin-list\|admin-update\|admin-revoke-key\|admin-key-budget\|admin-remove` | aihub | Claude Code key | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:6637,6759-7485` |
| POST | `/triplesale/aihub/tools/chat` | aihub (→ Bedrock) | ผู้ช่วย AI ข้างเครื่องมือ (ช่องพิมพ์ 4000 ตัว) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:7946,8385,8514,9366` |
| POST | `/triplesale/aihub/tools/chat-history` action `list\|get\|delete\|note` | aihub | ประวัติแชทผู้ช่วย | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8174-8282` |
| POST | `/triplesale/aihub/tools/history` action `list\|get\|reopen\|delete\|save-diagram` (save-diagram ตอนออกหน้าใช้ `navigator.sendBeacon`) | aihub | ประวัติผลงาน (S3 + ตาราง `aitran.aihub_history` ตามคอมเมนต์) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:4682-4686,9575-9925` |
| POST | `/triplesale/aihub/tools/customer-brief` (x-www-form-urlencoded, `prospectId`) | aihub (บริการอ่านลูกค้าจาก svc เองด้วย token ผู้ใช้ — ai-hub 1.0.116) | สรุปลูกค้า | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:184-185,3275` · `web/src/app/core/ai/ai-tool-availability.logic.ts:30-36` |
| POST | `/triplesale/aihub/tools/connect` action `status\|start\|finish\|token\|disconnect\|config-get\|config-save\|config-reset\|providers-get\|providers-save\|providers-reset` | aihub ผ่าน njs `aih_admin.connect` (หา employeeId จาก `/api/v1/forecast/context`) | เชื่อมบัญชี / ตั้งค่าผู้ให้บริการ (config-* / providers-* ต้อง VIEW_ALL ที่บริการ) | `web/src/app/features/ai/ai-hub/ai-hub-settings.api.ts:86-170` · `web/docker/nginx.conf:368-410` |
| GET | `/triplesale/aihub/usage` | aihub | การ์ด token / งานล่าสุด / การใช้แยกกลุ่ม (`me.recent`, `me.byGroup`, `me.runs`, `me.totalTokens`) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8955-9004` |
| GET | `/triplesale/aihub/files/{32hex}[?download=1]` | aihub | ไฟล์ผลลัพธ์ | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:154-156` |
| GET | `/triplesale/aihub/history/{32hex}[?download=1]` | aihub | ไฟล์จากประวัติ | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1514,3436,9783` |
| GET | `/triplesale/aihub/library/{32hex}[#page=n]` | aihub | ไฟล์ต้นฉบับในคลัง | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:6301` |
| POST / DELETE | `/triplesale/aihub/session` | nginx (`aih_admin.session`) | ฝาก token เป็น cookie `aih_t` (HttpOnly, SameSite=Strict, Path=/triplesale/aihub/, 30 นาที) ให้ลิงก์ files/history/library · sync ทุก 60 วิ และหลังทุก call | `web/src/app/features/ai/ai-hub/ai-hub-file-cookie.ts:1-39` · `web/src/app/features/ai/ai-hub/ai-hub-view.ts:189-202` · `web/docker/nginx.conf:498-512` |
| GET | `/triplesale/board/prospect-list?page=1&perPage=8&searchText=` | live route → svc GET `/prospects` (+ `/prospects/{id}/quick-view`) | ค้นลูกค้า (customer-brief) | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:3235` · `web/src/app/features/ai/ai-hub/ai-hub-lookup.ts:5-8` · `web/src/app/core/live/prospect-list.live.ts:1-13` |
| GET | `/triplesale/board/prospect?id=` | live route → svc GET `/prospects/{id}` | เลือกลูกค้า | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:3255` · `web/src/app/core/live/prospect.live.ts:7` |
| (ภายนอก) | Google Drive / Microsoft Graph / `https://api.canva.com/rest/v1/...` | ผู้ให้บริการ (ใช้ token ของผู้ให้บริการเอง ไม่แนบตัวตนเรา) | เลือก/อัปโหลดไฟล์ | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1962,2059,2269,2501` · `web/src/app/features/ai/ai-hub/ai-hub-own-request.ts:1-13` |
| (engine ไม่ได้ใช้ใน Angular) | `tools/admin-usage` action `reconcile\|save\|delete\|export-audit\|export` | aihub | ส่วน Admin เดิมใน engine — หน้า admin ถูกแทนด้วย `ai-admin` | `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:10860,11575-11664` · `web/src/app/features/ai/ai-hub/ai-hub.ts:47-49` |

**header ตัวตนที่แนบทุก call** (`web/src/app/core/ai/ai-hub-identity.ts:22-51`)
- `X-Ts-Super-Admin`, `X-Ts-Library-Admin` (`AI_LIBRARY_MANAGE`), `X-Ts-Claude-Code-Admin` (`AI_CLAUDE_CODE_MANAGE`), `X-Ts-Token-Admin` (`VIEW_ALL`), `X-Ts-Quota-Admin` (`AI_ADMIN_QUOTA_MANAGE`), `X-Ts-All-Branch` (`AI_ADMIN_USAGE_ALL_BRANCH`) = '1'/'0'
- `Authorization: Bearer <token>` · `X-Ts-Actor`, `X-Ts-Actor-Id`, `X-Ts-Actor-User`, `X-Ts-Branch-Id`, `X-Ts-Branch-Code`, `X-Ts-Branch-Name` (URI-encoded)
- nginx: แปลง header เป็น query ผ่าน map ที่กรองด้วย regex และ **บังคับ admin flags = 0** · ตัว admin-tokens ใช้ njs ตัดสินเองจาก `/api/v1/me/permissions` (`web/docker/nginx.conf:9-27,317-363,430-456`) · FAST-DEBT(SEC): header ปลอมได้ ใช้ได้เฉพาะ dev proxy ที่เปิด `AIHUB_CLIENT_IDENTITY=1` (`web/src/app/core/ai/ai-hub-identity.ts:21`)

###### การคำนวณ / ตรวจค่าฝั่ง client
- ไฟล์ต่อเครื่องมือ ≤ `MAX_FILES = 5` · ไฟล์ละ ≤ `MAX_BYTES = 20 MB` · `meeting` ≤ 100 MB · ไฟล์ชื่อ+ขนาดซ้ำไม่เพิ่ม (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:727-790`)
- ทุกไฟล์ผ่าน `screenFiles` ก่อนรับ (ว่าง / เสีย / ผิดประเภท ดูข้อ 8) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:741-755,792-799`)
- Google picker เลือกได้ ≤ 5 · OneDrive/Canva เลือก ≤ 5 · อัปโหลด Drive ≤ 4 MB แบบครั้งเดียว ใหญ่กว่านั้นแบ่งก้อน (`Content-Range`) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1945,2258,2269,2426-2427,2785-2786`)
- image: คำบรรยาย ≤ `IM_PROMPT_MAX = 5000` (ตรงกับ `ImageTool.MAX_PROMPT` ของ aihub-api) · ภาพอ้างอิง 1 รูป (Gemini 10) · แม่แบบภาพ ≤ 12 MB (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1058-1062,4767-4770,5008-5018,5274`)
- meeting อัดเสียง: ≤ 4 ชม. (`MT_MAX_MS`) และ ≤ 100 MB (`MT_MAX_BYTES`) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:7572-7573`)
- GIF > 8 MB ขึ้นคำเตือน (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:9315`)
- แถบความคืบหน้า: `92 * (1 - exp(-t/20000))` % · เปลี่ยนข้อความทุก 3.5 วิ · > 45 วิ ต่อท้าย "งานนี้ใช้เวลานานกว่าปกติ" (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:1019-1044`)
- ขนาดไฟล์: ≥ 1 MB แสดง MB ทศนิยม 1 ไม่งั้น KB (ขั้นต่ำ 1) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:144-146`)
- token ย่อ: ≥1e6 → M · ≥1e4 → K ปัด · ≥1e3 → K ทศนิยม 1 (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8935-8938`)
- แถบการใช้แยกกลุ่ม: `n * 100 / max` % · งานล่าสุด 6 รายการ ไม่นับ tool `chat` (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:8976-9001`)
- ชื่อไฟล์ดาวน์โหลด: ตัดอักขระต้องห้าม ยาว ≤ 80 (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:217-219`)
- เครื่องมือที่ใช้ไม่ได้ (`unavailableTools`): `music` ไม่มีเสียงร้อง (`music.vocals !== true`) = `no-vocals` · `customer-brief` ที่บริการไม่อ่านลูกค้าเอง = `not-wired` · ไม่อยู่ใน `/tools` = `not-installed` · image/video/voiceover ถูกปิด = `not-configured` · `gif` อิง `image` (`web/src/app/core/ai/ai-tool-availability.logic.ts:45-76`) · ถาม 1 ครั้งต่อ session · บริการไม่ตอบ = ไม่ปิดอะไร (`web/src/app/core/ai/ai-tool-availability.ts:14-55`)
- ข้อความ error: 401 / redirect = "หมดเวลาการเข้าสู่ระบบ" · ตอบไม่ใช่ JSON = "ระบบตอบกลับไม่ถูกต้อง (HTTP n)" (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:163-178`)

###### สิทธิ์ / role ที่เช็กในหน้า
- `AI_ACCESS_USE` เข้า hub · `AI_<TOOL>_USE` ต่อเครื่องมือ (OR กับ fallback) (`web/src/app/core/permissions/ai-hub-roles.ts:1-12,134-141`)
- `AI_CHAT_USE` (แผงผู้ช่วย), `AI_CONNECT_USE` (เชื่อม Drive/OneDrive/Canva), `AI_*_MANAGE` — บริการเป็นผู้บังคับ (`web/src/app/core/permissions/ai-hub-roles.ts:7-9`)
- กลุ่ม Sales & Customer AI ต้องมี `Pipeline_Prospect_View` · ปุ่ม ⚙ / Admin ต้อง `VIEW_ALL` (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:64-66,143`)
- super admin ผ่านทุกด่าน (`web/src/app/core/permissions/permission.service.ts:32-39`)

###### mock vs live
- `mock && !features.aiHubService` → `ai-hub.mock.ts` (`mockAiHubFetch`, `mockAiHubFileUrl`, `mockAiHubLibraryUrl`) (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:175-181`)
- `mock && features.aiHubService` → เรียกบริการจริงผ่าน dev proxy (`web/src/app/core/config/app-config.ts:73`)
- `!mock` → บริการจริง + `/board/prospect*` ตอบใน browser + cookie `aih_t` (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:182-203`)
- settings popup ใน mock: ทุกอย่างปิด แก้ไม่ได้ (`web/src/app/features/ai/ai-hub/ai-hub-settings.api.ts:173-228`)

###### หน้า JSF เดิมที่ตรงกัน
- `pages/ai_hub.xhtml` + `resources/js/ai_hub.js` (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:5` · `web/docs/analysis/04-pages-documents-ai-chat.md:404-425`) · เดิมเอกสารเขียน 13 เครื่องมือ 4 กลุ่ม — โค้ดปัจจุบันมากกว่านั้น

###### ข้อสังเกต / ยังไม่ยืนยัน
- FAST-DEBT(SEC): `/triplesale/aihub` ใช้ได้แค่ dev proxy หรือ nginx ของ docker · production ยังไม่มี gateway (`web/src/app/features/ai/ai-hub/ai-hub-view.ts:148`)
- dev proxy ไม่อนุญาต `/session` (ALLOWED ไม่มี) → cookie sync ใน dev proxy น่าจะได้ 403 แบบเงียบ (`web/tools/aihub-dev-proxy.cjs:27` · `web/src/app/features/ai/ai-hub/ai-hub-file-cookie.ts:26-29`) (ยังไม่ยืนยันพฤติกรรมจริง)
- ข้อความในหน้า AI HUB เป็นภาษาไทยฝังในโค้ด (ไม่ผ่าน i18n) (`web/src/app/core/navigation/page-registry.json:880-906` · `web/src/app/features/ai/ai-hub/ai-hub.engine.ts:61-93`)
- ไม่ได้อ่านทุกเครื่องมือว่าส่ง field อะไรบ้าง (`collect(v)` อ่านจาก `[data-field]` ใน `ai-hub.html`) (ยังไม่ยืนยันรายชื่อ field ต่อเครื่องมือ)

---

#### 2.6.3 AI HUB Admin — ตัวเลข token (`web/src/app/features/ai/ai-admin`)

##### AI HUB Admin (`features/ai/ai-admin`)
- **Route / ไฟล์หลัก**: `/ai/hub/admin?tab=usage|detail|audit` → `AiAdmin` (`web/src/app/features/ai/ai-admin/ai-admin.ts:25-56`) · เขียนเอง ไม่ใช้ส่วน Admin ของ engine (`web/src/app/features/ai/ai-admin/ai-admin.ts:32-36`)
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): `AI_ACCESS_USE` + `VIEW_ALL` (`web/src/app/core/permissions/ai-hub-roles.ts:111-115,137` · `web/src/app/features/ai/ai-hub/ai-hub.ts:84-87`)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| แท็บ usage | ใครใช้ token เท่าไร (เจาะ บริษัท → แผนก → คน), กราฟรายวัน/รายเดือน | `web/src/app/features/ai/ai-admin/ai-admin-usage.ts` |
| แท็บ detail | รายละเอียดการใช้ + โควตา (byTool, byGroup, byModel, quotaChain) | `web/src/app/features/ai/ai-admin/ai-admin-detail.ts` · `web/src/app/features/ai/ai-admin/ai-admin-quota.ts` |
| แท็บ audit | บันทึกการใช้ + ส่งออก CSV | `web/src/app/features/ai/ai-admin/ai-admin-audit.ts` |

###### ผู้ใช้ทำอะไรได้
- ดูภาพรวม/รายละเอียดรายเดือน, เจาะลึก, ตั้ง/ลบโควตา (ถ้ามีสิทธิ์), ดู audit, ส่งออก CSV (`web/src/app/features/ai/ai-admin/ai-admin.api.ts:60-128`)

###### API ที่เรียก
ทุก call = `POST /triplesale/aihub/tools/admin-tokens` multipart `action` + fields (`web/src/app/features/ai/ai-admin/ai-admin.api.ts:157-177`) · nginx: POST เท่านั้น → njs `aih_admin.handle` เช็กสิทธิ์เองจาก `/api/v1/me/permissions` แล้วส่ง `/aihub-api/tools/admin-tokens?…&$aih_flags` (`web/docker/nginx.conf:317-363`)

| Method | action | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `overview` (month, company?, department?) | aihub | ภาพรวม | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:70-72` |
| POST | `detail` | aihub | รายละเอียด | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:74-76` |
| POST | `quota-list` (month, level) | aihub | รายการโควตา | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:78-80` |
| POST | `quota-save` | aihub | ตั้งโควตา | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:82-84` |
| POST | `quota-delete` | aihub | ลบโควตา | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:86-88` |
| POST | `audit` (filter) | aihub | บันทึกการใช้ | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:90-92` |
| POST | `audit-export` → CSV ตรง หรือ `{fileId}` แล้ว GET `/triplesale/aihub/files/{fileId}?download=1` | aihub | ส่งออก `aihub_token_audit.csv` | `web/src/app/features/ai/ai-admin/ai-admin.api.ts:40,94-128` |

###### การคำนวณ / ตรวจค่าฝั่ง client
- token ย่อ: ≥1B → B · ≥1M → M · ≥10K → K (ทศนิยม 1) · ต่ำกว่านั้นใส่ comma (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:20-39`)
- `percentOf = part / total × 100` (total 0 = 0) · แสดงทศนิยม 1 (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:41-50`)
- เดือน = `yyyy-MM` ตามเวลา Asia/Bangkok · `shiftMonth` บวก/ลบเดือน (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:13,52-67`)
- สถานะโควตา: ปิด = ok · ≥ 100% = full · ≥ warnPercent (ค่าเริ่ม 80) = warn (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:17-18,105-113`)
- โควตาที่ตึงที่สุด = เหลือน้อยสุดในโควตาที่เปิดและ limit > 0 (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:115-119`)
- ความกว้างแท่ง = เทียบแถวที่มาก token สุด (`web/src/app/features/ai/ai-admin/ai-admin.logic.ts:179-181`)

###### สิทธิ์ / role ที่เช็กในหน้า
- แท็บ usage/detail: `AI_ADMIN_USAGE_VIEW` หรือ `AI_ADMIN_USAGE_ALL_BRANCH` หรือ `AI_ADMIN_USAGE_EXPORT` · แท็บ audit: `AI_ADMIN_SYSTEM_VIEW` หรือ `AI_ADMIN_USAGE_EXPORT` (`web/src/app/core/permissions/ai-hub-roles.ts:117-125` · `web/src/app/features/ai/ai-admin/ai-admin.ts:26-30`)
- caps: `quotaAdmin` = `AI_ADMIN_QUOTA_MANAGE` · `allBranch` = `AI_ADMIN_USAGE_ALL_BRANCH` · ส่งออก = `AI_ADMIN_USAGE_EXPORT` (`web/src/app/features/ai/ai-admin/ai-admin.api.ts:60-68`) · บริการบังคับซ้ำ (ตามคอมเมนต์)

###### mock vs live
- `mock && !aiHubService` → `ai-admin.mock.ts` (`adminTokensMock`) (`web/src/app/features/ai/ai-admin/ai-admin.api.ts:136-139,179-188`) · อื่น = live

###### หน้า JSF เดิมที่ตรงกัน
- ส่วน Admin ใน `ai_hub.xhtml` (mockup ของ Java) (`web/src/app/features/ai/ai-hub/ai-hub.engine.ts:59`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- คอมเมนต์ nginx บอกว่า admin-tokens ต้อง `VIEW_ALL` + `AI_ADMIN_USAGE_ALL_BRANCH` (จาก summary `web/docker/nginx.conf:314-315`) — ไม่ได้อ่าน njs `aih-admin.js` (ยังไม่ยืนยันกติกาจริง)
- หน้านี้แสดงแค่ตัวเลข token ไม่มีราคา/ต้นทุน (`web/src/app/features/ai/ai-admin/ai-admin.ts:32-33`)

---

#### 2.6.4 นำเสนองานด้วยเสียง (`web/src/app/features/ai/ai-present`)

##### นำเสนองานด้วยเสียง (`features/ai/ai-present`)
- **Route / ไฟล์หลัก**:
  - `/ai/hub/present` → `<ts-ai-present>` (`web/src/app/features/ai/ai-hub/ai-hub.ts:50-52`) · ไฟล์ `ai-present.ts` (2551 บรรทัด) + `ai-present.html`
  - `/present-screen` (จอผู้ฟัง หน้าต่างที่ 2) · authGuard · `AiPresentScreen` (`web/src/app/app.routes.ts:100-103` · `web/src/app/features/ai/ai-present/ai-present-screen.ts:9-13`)
  - `/present-ask/:room` (มือถือผู้ฟัง) · **ไม่มี guard** (ไม่ต้องล็อกอิน) · `AiPresentAsk` (`web/src/app/app.routes.ts:106-107` · `web/src/app/features/ai/ai-present/ai-present-ask.ts:62-68`)
  - `/present-watch/:token` (ดูย้อนหลังจากลิงก์ที่เพื่อนแชร์) · authGuard · `AiPresent` ในโหมด watching (`web/src/app/app.routes.ts:111-113` · `web/src/app/features/ai/ai-present/ai-present.ts:248-255`)
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): `/ai/hub/present` = `AI_ACCESS_USE` + (`AI_PRESENT_USE` หรือ `AI_DOC_SUMMARY_USE`) (`web/src/app/core/permissions/ai-hub-roles.ts:51-52,107-109`) · `/present-screen`, `/present-watch` = แค่ล็อกอิน (ยังไม่ยืนยันว่าบริการเช็กสิทธิ์เพิ่ม) · `/present-ask/:room` = ไม่ต้องล็อกอิน (guest)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ขั้นตอนหน้า | setup → building → ready → presenting → qa | `web/src/app/features/ai/ai-present/ai-present.ts:80-83` |
| จอผู้ฟัง | สไลด์/หน้า PowerPoint, มาสคอต, ซับไตเติล, คำถาม-คำตอบ, QR ห้องคำถาม, poll, quiz, reaction · คุยกับหน้าผู้นำเสนอผ่าน `BroadcastChannel('aihub-present-screen')` (ไม่ออกนอกเครื่อง) | `web/src/app/features/ai/ai-present/ai-present-screen.ts:9-13,220` · `web/src/app/features/ai/ai-present/ai-present.channel.ts:3-8` |
| หน้ามือถือผู้ฟัง | แท็บ ask / poll / quiz / subs / sum · โหวตคำถาม · reaction · เลือกภาษา th/en/zh/ja/ko | `web/src/app/features/ai/ai-present/ai-present-ask.ts:9,53-60` |
| persona / coach / recorder / speaker / hearer / follower / polite / mascot | ซ้อมกับผู้ฟังสมมุติ, โค้ช, อัดเสียง, เสียงพูด, ฟังเสียง, ตามจังหวะพูด | `web/src/app/features/ai/ai-present/*.ts` (ไม่ได้อ่านละเอียด) |

###### ผู้ใช้ทำอะไรได้
- อัปโหลดเอกสาร (≤ 5 ไฟล์ + ไฟล์ Q&A ≤ 10) → บริการเขียนบทพูด → นำเสนอทีละสไลด์ด้วยเสียง → รับคำถามด้วยไมค์/พิมพ์ → ตอบด้วยเสียง (`web/src/app/features/ai/ai-present/ai-present.ts:85-100` · `web/src/app/features/ai/ai-present/ai-present.api.ts:78-86`)
- เปิดห้องคำถาม → QR ลิงก์ `present-ask/<room>` · หน้าผู้นำเสนอดึงคำถามใหม่ทุก 4 วิ (`web/src/app/features/ai/ai-present/ai-present.ts:1020-1044`)
- ผู้ฟัง (guest ได้): ถามคำถาม (≤ 300 ตัว, ชื่อ ≤ 60), โหวต, ตอบ poll, ตอบ quiz, ส่ง reaction/สัญญาณ "ช้าไป/งง", อ่านซับในภาษาที่เลือก · ดึงข้อมูลทุก 1.2 วิ (ซับ) / 1.5 วิ (quiz) / 3 วิ (อื่น) (`web/src/app/features/ai/ai-present/ai-present-ask.ts:11-15,191-194,409`)
- แชร์บทนำเสนอจากประวัติเป็นลิงก์ `present-watch/<token>` · ดูสถิติผู้เปิดดู (`web/src/app/features/ai/ai-present/ai-present.ts:251-260` · `web/src/app/features/ai/ai-present/ai-present.api.ts:338-362`)
- ส่งออก PowerPoint, สรุปผู้ฟัง (หา buy signal), ตั้งคำอ่าน (lexicon) (`web/src/app/features/ai/ai-present/ai-present.api.ts:237-238,387,447-448`)

###### API ที่เรียก
ทุก call = `POST /triplesale/aihub/tools/<tool>` multipart (ไฟล์ชื่อ field `files`) พร้อมตัวตนเดียวกับ AI HUB (`web/src/app/features/ai/ai-present/ai-present.api.ts:54-58,465-490`) · guest = `POST /triplesale/aihub/guest/present-room` ไม่มี token/cookie (`credentials: 'omit'`) เติม `guest`, `guestName` (`web/src/app/features/ai/ai-present/ai-present.api.ts:492-508`) · nginx guest: ไม่ต้องล็อกอิน, body ≤ 64k, ตัด Authorization/Cookie/X-Expected-Company (`web/docker/nginx.conf:414-429`)

| Method | tool / action | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `present-info` | aihub | ข้อมูลบริการ (เสียง ฯลฯ) | `web/src/app/features/ai/ai-present/ai-present.api.ts:74-76` |
| POST | `present` (+files, qaFiles, presenter, options) | aihub | สร้างบทนำเสนอ · คืน `historyId` | `web/src/app/features/ai/ai-present/ai-present.api.ts:81-86` |
| POST | `present-fit` · `present-subtitle` | aihub | ย่อบทพูด / แปลซับ (แบ่งเป็นชุดยิงพร้อมกัน) | `web/src/app/features/ai/ai-present/ai-present.api.ts:91-104` |
| POST | `present-attach` · `present-detach` | aihub | เพิ่ม/ลบไฟล์ของบท | `web/src/app/features/ai/ai-present/ai-present.api.ts:113,121` |
| POST | `present-ask` · `present-recap` · `present-report` | aihub | ตอบคำถาม · สรุป · รายงาน (qa ≤ 60, timing ≤ 120) | `web/src/app/features/ai/ai-present/ai-present.api.ts:126-162` |
| POST | `present-room` action `open\|info\|send\|take\|moderate\|hide\|approve\|people\|react\|quiz\|quiz-step\|quiz-close\|quiz-answer\|handout\|list\|vote\|answered\|poll\|poll-close\|choose\|block\|cursor\|lines\|close` | aihub | ห้องคำถาม/poll/quiz/ซับ (block ≤ 40 บรรทัด) | `web/src/app/features/ai/ai-present/ai-present.api.ts:172-305,371` |
| POST | `present-live` · `present-merge` | aihub | ซับสด / รวม | `web/src/app/features/ai/ai-present/ai-present.api.ts:310,315` |
| POST | `present-quiz` · `present-leads` · `present-persona` (ask/score) · `present-coach` | aihub | ทำ quiz · หา buy signal (คำถาม ≤ 100) · ผู้ฟังสมมุติ · โค้ช (steps ≤ 120) | `web/src/app/features/ai/ai-present/ai-present.api.ts:232-329` |
| POST | `present-watch` action `share\|unshare\|get\|seen\|stats` | aihub | ลิงก์ดูย้อนหลัง | `web/src/app/features/ai/ai-present/ai-present.api.ts:338-362` |
| POST | `present-pptx` → แล้ว GET `/triplesale/aihub/files/{id}?download=1` | aihub | ส่งออก .pptx | `web/src/app/features/ai/ai-present/ai-present.api.ts:387-396` |
| POST | `history` action `list (tool=present, limit 30)\|get\|reopen\|chat-delete\|delete` | aihub | ประวัติ | `web/src/app/features/ai/ai-present/ai-present.api.ts:406-425` |
| GET | `/triplesale/aihub/history/{id}` | aihub | ไฟล์จากประวัติ | `web/src/app/features/ai/ai-present/ai-present.api.ts:430` |
| POST | `lexicon` action `list\|save\|delete` | aihub | คำอ่านเฉพาะ | `web/src/app/features/ai/ai-present/ai-present.api.ts:447-448` |
| POST | `present-voice` (text, voice, speed) | aihub (Azure / Google TTS เมื่อเปิดผู้ให้บริการภายนอก) | เสียงพูด | `web/src/app/features/ai/ai-present/ai-present.api.ts:453` · `web/src/app/features/ai/ai-present/ai-present.ts:98-99` |
| POST | `present-listen` (ไฟล์เสียง `question.<ext>`) | aihub (Amazon Transcribe) | ฟังคำถามจากไมค์ | `web/src/app/features/ai/ai-present/ai-present.api.ts:458` · `web/src/app/features/ai/ai-present/ai-present.ts:96-97` |

###### การคำนวณ / ตรวจค่าฝั่ง client
- ไฟล์บทพูด ≤ 5 · ไฟล์ Q&A ≤ 10 · ไฟล์ละ ≤ 50 MB · รวมทุกไฟล์ ≤ 250 MB (บริการรับ ~260 MB) · accept `.pdf,.docx,.doc,.xlsx,.xls,.csv,.pptx,.txt,.md,.png,.jpg,.jpeg,.webp` (`web/src/app/features/ai/ai-present/ai-present.ts:85-92,1799-1814`) · nginx body ≤ 265m (`web/docker/nginx.conf:451`)
- guest code = สุ่ม 20 ตัว a-z0-9 เก็บ localStorage `aihub.presentGuest` · ต้องตรง `/^[a-z0-9]{16,40}$/` · ชื่อ ≤ 60 (`web/src/app/features/ai/ai-present/ai-present-ask.ts:17-43`)
- lexicon เก็บ localStorage ≤ 500 คำ · คำ ≤ 80 · คำอ่าน ≤ 200 (`web/src/app/features/ai/ai-present/ai-present.ts:129-138`)
- QR วาดใน browser (`qrcode-generator`) ไม่ส่งลิงก์ออกนอกเครื่อง (`web/src/app/features/ai/ai-present/ai-present.ts:121-127`)
- คำถามที่ส่งให้ persona ≤ 15 ข้อ · ซับต่อชุด ≤ 40 บรรทัด (`web/src/app/features/ai/ai-present/ai-present.ts:1166,1580`)

###### สิทธิ์ / role ที่เช็กในหน้า
- `AI_PRESENT_USE` ยังไม่อยู่ใน Permission Dic → ใช้ `AI_DOC_SUMMARY_USE` แทนได้ (บริการเช็กรายการเดียวกัน `ToolRights`) (`web/src/app/core/permissions/ai-hub-roles.ts:51-52,103-109`)

###### mock vs live
- `mock && !aiHubService` → `ai-present.mock.ts` (`mockPresent`) (`web/src/app/features/ai/ai-present/ai-present.api.ts:466-470`) · อื่น = live

###### หน้า JSF เดิมที่ตรงกัน
- ไม่มี (เขียนใหม่ใน Angular 09/12/2026) (`web/src/app/features/ai/ai-present/ai-present.ts:94-100`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- `/present-ask/:room` เปิดสาธารณะ: ใครมีรหัสห้องก็ส่งคำถามได้ · ป้องกันด้วย rate limit 10r/s ของ nginx และ body 64k (`web/docker/nginx.conf:31-32,414-429`) · กติกาฝั่งบริการ (อายุห้อง, moderation) ยังไม่ยืนยัน
- คอมเมนต์ใน `ai-present-ask.ts:63` ยังเขียนว่า "after signing in" แต่บรรทัด 67 บอกว่าไม่ต้องล็อกอินแล้ว
- ไม่ได้อ่านไฟล์ speaker / hearer / follower / recorder / persona ละเอียด

---

#### 2.6.5 AI แปลเอกสาร (`web/src/app/features/ai/translator`)

##### AI แปลเอกสาร (`features/ai/translator`)
- **Route / ไฟล์หลัก**: `/ai/translator` → `Translator` → `TranslatorView` (`web/src/app/features/ai/translator/translator.ts:4-14` · `web/src/app/app.routes.ts:33-36`) · engine `translator.engine.ts` (1940 บรรทัด, **generated** จาก `pages/ai_translator.xhtml` ด้วย `tools/sync-ai-translator.mjs`) (`web/src/app/features/ai/translator/translator.engine.ts:5-28`)
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): `requires: null` = ผู้ใช้ที่ล็อกอินทุกคน (`web/src/app/core/navigation/page-registry.json:829-852` · `web/src/app/features/ai/translator/translator.ts:5-6`)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ค้น/เลือกลูกค้า | การ์ดลูกค้า (อีเมล, โซเชียล ฯลฯ) + เลือกบัญชี LINE ของลูกค้า | `web/src/app/features/ai/translator/translator.engine.ts:121-125,380-439,1657-1715` |
| อัปโหลดไฟล์/โฟลเดอร์ | ลากโฟลเดอร์ได้ (อ่าน recursive) · ลบรายไฟล์ · สรุปจำนวน/ขนาด | `web/src/app/features/ai/translator/translator.engine.ts:455-565` |
| ตารางเอกสาร + สถิติ + ตัวกรอง + หน้า | รายการใบงานแปล | `web/src/app/features/ai/translator/translator.engine.ts:94,1918-1939` |
| การ์ดรายละเอียด | แท็บไฟล์ต้นฉบับ / ไฟล์แปล / ไทม์ไลน์ · ปุ่มเดินงานตามสถานะ · แก้ไข · ยกเลิก · ใบเสนอราคา | `web/src/app/features/ai/translator/translator.engine.ts:786-793,860-914,1005-1049` |
| แชทผู้ช่วยแปล | ถามเรื่องใบที่เลือก (server ดึงตัวเลขจาก DB เอง) | `web/src/app/features/ai/translator/translator.engine.ts:1294-1335` |
| หน้าต่าง Log | บันทึกทุก call (ไม่บันทึกเนื้อไฟล์) เมื่อ `features.apiLog` | `web/src/app/features/ai/translator/translator.aitran.ts:11-12,77-97` · `web/src/app/features/ai/translator/translator-view.ts:107-111` |

###### ผู้ใช้ทำอะไรได้
- เลือกลูกค้า + บัญชี LINE → อัปโหลด PDF/PNG/JPG → ระบบนับหน้า ออกใบเสนอราคา (สถานะ "รอส่งเสนอราคา") → แสดงเลขที่ / จำนวนไฟล์ / หน้า / ราคา → เปิดใบเสนอราคาได้ (`web/src/app/features/ai/translator/translator.engine.ts:1388-1497`)
- ปุ่มเดินงานตามสถานะ (ถามยืนยันทุกครั้ง) (`web/src/app/features/ai/translator/translator.engine.ts:1007-1083`):

| สถานะ | ปุ่ม (action) | ผล |
|---|---|---|
| `quoted` | ส่งเอกสารให้ลูกค้า (`confirm`) | ส่งใบเสนอราคาทางอีเมล + LINE |
| `pending` | ยืนยันการชำระเงิน (`translate`) | ส่งไฟล์เข้าคิวแปล → "กำลังแปล" |
| `reviewing` | อนุมัติงานแปลและส่งลูกค้า (`send`) / ไม่อนุมัติ (`reject` + เหตุผล) | แจ้งลูกค้า / ตีกลับแปลใหม่ |
| `sent` | ลูกค้าอนุมัติ (`approve`) / ลูกค้าขอแก้ไข (`reject` + เหตุผล) | → รอรับรอง / ตีกลับ |
| `approved` | รับรองงานแปลเรียบร้อย (`certify`) | → รอส่งมอบ |
| `certified` | ส่งมอบงานลูกค้า (`complete`) | → เสร็จสมบูรณ์ แก้/ยกเลิกไม่ได้ |
| `translating` / เสร็จ / ยกเลิก | ไม่มีปุ่ม | |

- ยกเลิกใบ (ต้องกรอกเหตุผล) · แก้ไขใบ (contact, tel, email, docType, srcLang, dstLang, dueAt, remark) (`web/src/app/features/ai/translator/translator.engine.ts:996-997,1150-1157,1186-1205`)
- เปิดดู / ดาวน์โหลดไฟล์ต้นฉบับและไฟล์แปล (`web/src/app/features/ai/translator/translator.engine.ts:860-914`)
- คุยกับผู้ช่วยแปล (`web/src/app/features/ai/translator/translator.engine.ts:1302-1335`)

###### API ที่เรียก
ทุก call ไป `/triplesale/aitran?action=…` แนบ `X-Ts-Actor`, `X-Ts-Branch-Id`, `X-Ts-Session-Key` (= stateKey ของการล็อกอิน), Bearer (`web/src/app/features/ai/translator/translator-view.ts:120-138`) · nginx: ห้าม caller ส่ง `actor/sessionKey/company` เอง (400) · ไม่มีบริษัท = 403 · ส่งต่อ `$TS_AITRAN_UPSTREAM/aitran?$args&actor=&sessionKey=&company=` + key (`web/docker/nginx.conf:162-188`) · path อื่นใต้ `/triplesale/aitran*` = 403 (`web/docker/nginx.conf:188`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/triplesale/aitran?action=list` | aitran | ตาราง + สถิติ + รายละเอียด (ส่งครั้งละ 300 ใบตามคอมเมนต์) | `web/src/app/features/ai/translator/translator.engine.ts:94,900-901,1922` |
| POST (XHR, มี progress) | `/triplesale/aitran?action=save` FormData `customerId, customerCode, customerName, salesAgent, tel, email, linePageId, lineItemNo, file_i, path_i` | aitran | อัปโหลด + ออกใบเสนอราคา → `{quoteNo, files, pages, price, quotationPdfError?}` | `web/src/app/features/ai/translator/translator.engine.ts:1388-1466` |
| POST (XHR) | `/triplesale/aitran?action=edit` FormData `no, contact, tel, email, docType, srcLang?, dstLang?, dueAt, remark` | aitran | แก้ใบ | `web/src/app/features/ai/translator/translator.engine.ts:1186-1205` |
| POST (XHR) | `/triplesale/aitran?action=confirm\|translate\|send\|approve\|certify\|reject\|complete\|cancel` FormData `no, reason?` | aitran | เดินงาน · 409 `conflict` = โหลดใหม่ | `web/src/app/features/ai/translator/translator.engine.ts:1109-1129` |
| GET | `/triplesale/aitran?action=translated&no=` | aitran | รายการไฟล์แปล | `web/src/app/features/ai/translator/translator.engine.ts:905` |
| GET | `/triplesale/aitran?action=file&no=&kind=&name=[&disposition=inline]` | aitran | เปิดดู/ดาวน์โหลดไฟล์ (fetch เป็น blob เพราะ navigation แนบ header ไม่ได้) | `web/src/app/features/ai/translator/translator.engine.ts:867-881` · `web/src/app/features/ai/translator/translator.aitran.ts:99-140` |
| GET | `/triplesale/aitran?action=quotation&no=` | aitran | เปิด PDF ใบเสนอราคา | `web/src/app/features/ai/translator/translator.engine.ts:990,1493` |
| GET | `/triplesale/aitran?action=line-accounts&customerId=` | aitran (อ่านจากระบบแชท) | บัญชี LINE ของลูกค้า | `web/src/app/features/ai/translator/translator.engine.ts:380,439` |
| POST | `/triplesale/aitran?action=chat` (x-www-form-urlencoded `message, quoteNo`) | aitran → CHAT_BOT `/api/translator/chat` → Bedrock | ผู้ช่วยแปล | `web/src/app/features/ai/translator/translator.engine.ts:1294,1319-1329` |
| GET | `/triplesale/board/prospect-list?page=1&perPage=8&enrich=1&searchText=` | live route → svc GET `/prospects` + GET `/prospects/{id}/quick-view` ต่อแถว (cache 120 วิ) | ค้นลูกค้า | `web/src/app/features/ai/translator/translator.engine.ts:1657,1690` · `web/src/app/features/ai/translator/translator.customers.ts:1-70` · `web/src/app/features/ai/translator/translator-view.ts:94-104` |

- `/aitran-api/*` = ทางของเครื่อง (Activepieces / ตัวเฝ้าโฟลเดอร์) ไม่ใช่ของหน้าเว็บ (`web/src/app/features/ai/translator/translator.aitran.ts:41-42` · `web/src/app/features/ai/translator/translator.engine.ts:1013-1014`)

###### การคำนวณ / ตรวจค่าฝั่ง client
- รับเฉพาะ `/\.(pdf|png|jpe?g)$/i` · ไฟล์ละ ≤ `AIT_MAX_MB = 100` MB · ซ้ำ (path+size) ข้าม · ตรวจเนื้อไฟล์ด้วย `screenFiles` (`web/src/app/features/ai/translator/translator.engine.ts:459-506`)
- nginx รับ body ≤ 2048m (บริการปฏิเสธ > 100MB เอง ตามคอมเมนต์ใน summary) · read timeout 10 นาที (`web/docker/nginx.conf:182-185`)
- ขนาดไฟล์: `bytes/1048576` ≥ 1 → MB ทศนิยม 2 ไม่งั้น KB (`web/src/app/features/ai/translator/translator.engine.ts:463-466`) · รวม MB ของทุกไฟล์ (`web/src/app/features/ai/translator/translator.engine.ts:545-547`)
- ค่า `'-'` ในการ์ดลูกค้า ส่งขึ้นเป็นค่าว่าง (`dashless`) (`web/src/app/features/ai/translator/translator.engine.ts:1499-1503`)
- poll ทุก 20 วิ เฉพาะตอนมีใบสถานะ `translating` และแท็บมองเห็นอยู่ (`web/src/app/features/ai/translator/translator.engine.ts:1893-1916`)
- reject / cancel ต้องมีเหตุผลไม่ว่าง (`web/src/app/features/ai/translator/translator.engine.ts:1101-1105,1153-1155`)
- นับหน้า PDF ฝั่ง mock เลียน PDFBox: อ่าน `/Count` ของ `/Type /Pages` ใหญ่สุด · รูป = 1 หน้า · อ่านไม่ได้ = 0 (`web/src/app/features/ai/translator/translator.pages.ts:1-30`)
- header `X-Ts-Actor` / `X-Ts-Session-Key` เข้ารหัสแบบเข้ม (escape `!'()*` ด้วย) เพราะ proxy รับแค่ `[A-Za-z0-9%._~-]` (`web/src/app/features/ai/translator/translator-view.ts:120-125`)
- Log ตัดคำตอบที่ 4000 ตัว (`web/src/app/features/ai/translator/translator.aitran.ts:38-45`)

###### สิทธิ์ / role ที่เช็กในหน้า
- ไม่มีการเช็ก role ในหน้า · nginx เช็ก token ผ่าน `/_ait_auth` → `TS_API_ORIGIN/api/v1/me/permissions` และ `/_ait_co` เช็กบริษัท (`X-Expected-Company`) · บริษัทถูกเปลี่ยน = 409 · ไม่ล็อกอิน = 401 (`web/docker/nginx.conf:119-161`)

###### mock vs live
- `mock` → `translator.mock.ts` ตอบ `/aitran` และ `/board/prospect-list` · XHR ปลอม · ไฟล์ใบเสนอราคาเป็นหน้าแทน (`web/src/app/features/ai/translator/translator-view.ts:81-92`)
- live → fetch/XHR จริง + `withAitran` + `withCustomerDetails` (`web/src/app/features/ai/translator/translator-view.ts:94-114`)

###### หน้า JSF เดิมที่ตรงกัน
- `pages/ai_translator.xhtml` + `WEB-INF/pages/ai_menu.xhtml` (`web/src/app/core/navigation/page-registry.json:829-852`) · เดิมผ่าน `AiTranProxyServlet` (`web/src/app/features/ai/translator/translator.aitran.ts:4`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- เอกสารเก่าไม่มี action `certify` และ `line-accounts` (`web/docs/analysis/04-pages-documents-ai-chat.md:433`) — โค้ดปัจจุบันมีแล้ว
- ราคา/จำนวนหน้าคำนวณฝั่งบริการ ไม่ได้อยู่ในหน้าเว็บ (หน้าแสดงอย่างเดียว) (`web/src/app/features/ai/translator/translator.engine.ts:1470-1475`)

---

#### 2.6.6 ปุ่ม AI ลอย + ผู้ช่วยการใช้งาน + ห้องพนักงาน (`web/src/app/layout/ai-fab`)

##### ปุ่ม AI ลอย (`layout/ai-fab`)
- **Route / ไฟล์หลัก**: อยู่ทุกหน้าที่ล็อกอิน (Shell วาดครั้งเดียว) `AiFab` → `AiFabView` + `AiRoom` (`web/src/app/layout/ai-fab/ai-fab.ts:6-27`) · engine `ai-fab.engine.ts` (generated จาก `WEB-INF/pages/ai_menu.xhtml`) (`web/src/app/layout/ai-fab/ai-fab-view.ts:24-31`)
- **สิทธิ์ที่ต้องมี**: ไม่มีการเช็ก role (ยังไม่ยืนยันว่าเมนูในปุ่มกรองตามสิทธิ์)

###### หน้าจอ / ส่วนประกอบ
| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ปุ่มมาสคอตลอย | เมนูจาก `assets/ai-menu.json` (อ่านไม่ได้ใช้เมนูสำรองในโค้ด) · รายการชนิด page เปิด route (เช่นหน้าแปลเอกสาร) · ชนิด room เปิดห้องพนักงาน | `web/src/app/layout/ai-fab/ai-fab.engine.ts:64-69,1098` · `web/src/app/layout/ai-fab/ai-fab-view.ts:97-99,121-126` |
| หน้าต่าง "สอบถามการใช้งาน" | ถามวิธีใช้ระบบ · ส่งชื่อไฟล์หน้า Java (`<name>.face`) ไปด้วย · ล้มเหลวใช้ KB ในไฟล์ | `web/src/app/layout/ai-fab/ai-fab.engine.ts:404-439` · `web/src/app/layout/ai-fab/ai-fab-view.ts:115-119` |
| ห้อง "ถามสถานะการขาย" | อ่าน Leads / ลูกค้า / โอกาสขาย จาก svc แล้วส่งเป็น facts ให้ chat-bot | `web/src/app/layout/ai-fab/ai-room.data.ts:5-14,109-121` |
| ห้อง "ตรวจสอบสต็อก" | ยังไม่พร้อม (svc ยังไม่มีสต็อก) ตอบข้อความ notReady | `web/src/app/layout/ai-fab/ai-room.ts:295-297` |
| มาสคอต | สุ่มรูป 1 ใน 9 ทุกครั้งที่วาด | `web/src/app/core/mascot/mascot-images.ts:6-22` |

###### API ที่เรียก
| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `/triplesale/help-api/ask` `{sessionId, question, page, pageTitle}` → `{answer, images}` | nginx → CHAT_BOT `/api/help/ask` | ถามวิธีใช้ | `web/src/app/layout/ai-fab/ai-fab.engine.ts:413-434` · `web/docker/nginx.conf:193-204` |
| GET | `/triplesale/help-api/images/<file>` | CHAT_BOT (สาธารณะ GET เท่านั้น) | รูปประกอบคำตอบ | `web/src/app/layout/ai-fab/ai-fab.engine.ts:474-483` · `web/docker/nginx.conf:207-216` |
| (nginx เปิดไว้) | `/triplesale/help-api/topics` · `/steps` | CHAT_BOT | หน้าไม่ได้เรียก (รายการปุ่มคงไว้ในหน้า) | `web/src/app/layout/ai-fab/ai-fab.engine.ts:224` · `web/docker/nginx.conf:193` |
| POST | `/triplesale/assistant-api/ask` `{room, company, threadKey, facts, question}` → `answer` | nginx → CHAT_BOT `/api/assistant/ask` (body ≤ 1m, 90s) | ห้องพนักงาน | `web/src/app/layout/ai-fab/ai-room.api.ts:4-60` · `web/docker/nginx.conf:221-234` |
| GET | svc `/opportunities?opportunityConfigId&tab=ALL&closed` (≤ 10 สาย) · `/prospects` · `/leads` (ทีละ 100 ≤ 5 หน้า) · `/prospects/options?sets=salesLines` (ยังไม่ยืนยัน) | svc | facts ของห้องขาย · list ที่ได้ 403 = ข้าม | `web/src/app/layout/ai-fab/ai-room.data.ts:1,14-39,109,121` |

###### การคำนวณ / ตรวจค่าฝั่ง client
- facts ห้องขาย ตัดให้ไม่เกิน `FACTS_BUDGET = 55_000` ตัว ยอดรวมคำนวณในหน้า (`web/src/app/layout/ai-fab/ai-room-facts.ts:1-7,96`)
- สถานะโอกาสขายที่นับว่าเปิด: NEW / HOT / WARM / COLD / INACTIVE (`web/src/app/layout/ai-fab/ai-room.data.ts:18`)
- ชื่อที่ถูกปิดบัง `****` แปลงเป็นว่าง (`web/src/app/layout/ai-fab/ai-room.data.ts:25`)
- token: อ่านใหม่ทุก call · ต่ออายุก่อนหมด · 401 → ต่อแล้วส่งซ้ำ 1 ครั้ง (`web/src/app/layout/ai-fab/ai-fab-view.ts:73-89`)

###### mock vs live
- `mock` → `ai-fab.mock.ts` ตอบ `/help-api/*` (`web/src/app/layout/ai-fab/ai-fab-view.ts:103-108`) · ห้องพนักงานไม่มี mock ใน view (ยังไม่ยืนยัน)

###### หน้า JSF เดิมที่ตรงกัน
- `WEB-INF/pages/ai_menu.xhtml` (`web/src/app/layout/ai-fab/ai-fab-view.ts:25` · `web/docs/analysis/04-pages-documents-ai-chat.md:436`)

###### ข้อสังเกต / ยังไม่ยืนยัน
- `DEPLOY-AI-ON-DEV.txt` บอกว่า help-api ยังไม่มี route ใน nginx (`web/docs/DEPLOY-AI-ON-DEV.txt:118`) แต่ `nginx.conf` ปัจจุบันมีแล้ว (`web/docker/nginx.conf:193-217`) → เอกสาร deploy ตกรุ่น
- ห้องพนักงานเขียนว่า MOCKUP ในคอมเมนต์ (`web/src/app/layout/ai-fab/ai-fab-view.ts:98`) · FAST-DEBT(PERF) ดึงทั้งรายการทุกคำถาม (`web/src/app/layout/ai-fab/ai-room.data.ts:11-12`)

---

#### 2.6.7 ตรวจไฟล์กลาง (`web/src/app/features/ai/ai-file-check.ts`)
ใช้ใน AI HUB · นำเสนองานด้วยเสียง · แปลเอกสาร (`web/src/app/features/ai/ai-file-check.ts:1-13`)
- ผล 3 แบบ: `empty` ไม่พบข้อมูล · `broken` ไฟล์เสีย · `type` ไฟล์ไม่ถูกประเภท (`web/src/app/features/ai/ai-file-check.ts:14-20`)
- ตรวจ accept ก่อน (`.ext`, mime, `image/*`, `audio/*`, `video/*`) → 0 ไบต์ = empty (`web/src/app/features/ai/ai-file-check.ts:66-87`)
- PDF: หัว `%PDF-` ใน 1 KB แรก และท้ายไฟล์ต้องมี `%%EOF` / `startxref` / `trailer` (`web/src/app/features/ai/ai-file-check.ts:128-133`)
- docx/xlsx/pptx: ต้องเป็น zip ที่มีโฟลเดอร์ของตัวเอง · มีรหัสผ่าน (OLE + EncryptedPackage หรือ flag เข้ารหัส) = broken · docx ไม่มีข้อความ/ภาพ = empty · xlsx ไม่มีค่าในเซลล์ = empty · pptx ไม่มีสไลด์ = empty (`web/src/app/features/ai/ai-file-check.ts:135-171`)
- doc/xls/ppt: ต้องเป็น OLE (xls ที่จริงเป็น xlsx ยอมให้) (`web/src/app/features/ai/ai-file-check.ts:173-184`)
- ภาพ: PNG ต้องมี IEND · JPEG ต้องมี FFD9 · WebP ขนาดต้องพอ · ลอง decode ด้วย `createImageBitmap` (`web/src/app/features/ai/ai-file-check.ts:186-204`)
- ข้อความ: ≤ 2 MB อ่านทั้งไฟล์ ไม่งั้นหัว+ท้าย 64 KB · มี NUL ใน UTF-8 = type · มีแต่ช่องว่าง (CSV รวมตัวคั่น) = empty (`web/src/app/features/ai/ai-file-check.ts:41-46,206-216`)
- แจ้งไฟล์ไม่ผ่าน 5 ไฟล์แรก + "และอีก n ไฟล์" (`web/src/app/features/ai/ai-file-check.ts:118-124`)

---

#### 2.6.8 nginx และ dev proxy (ชื่อ env เท่านั้น)

##### docker/nginx.conf
- env: `TS_API_ORIGIN`, `TS_API_HOST`, `TS_AITRAN_UPSTREAM`, `TS_AIHUB_UPSTREAM`, `TS_CHAT_UPSTREAM`, `TS_CHAT_SOCKET_UPSTREAM`, `TS_CHATBOT_UPSTREAM` (จาก summary: `web/docker/nginx.conf:5,197,209,225,280`)
- ไฟล์ key ที่ git-ignore: `aitran-key*.conf`, `aihub-key.conf`, `chatbot-key.conf`, `analytics-key.conf` (เนื้อหา = `proxy_set_header X-Api-Key …`) (`web/docs/DEPLOY-AI-ON-DEV.txt:15-16,57-65`)
- rate limit `zone=ts_ai` 10r/s burst 30 ตอบ 429 ใช้กับ aitran / help / assistant / chat-ai / aihub (`web/docker/nginx.conf:31-32,183,202,231,295,342,391,426,452,503`)
- ด่านล็อกอิน: `/_ait_auth`, `/_chat_ai_perm`, `/_aih_perm`, `/_aih_dl_auth` ถาม `TS_API_ORIGIN/api/v1/me/permissions` ด้วย Bearer ผู้ใช้ (`web/docker/nginx.conf:119-153,241-256,317-332,479-494`)
- njs: `aih_admin` (admin-tokens, connect, session) · `chat_ai` (chat-ai) (`web/docker/nginx.conf:43,46,293-301,337-410,498-512`)
- ทุก path ที่ไม่อยู่ใน whitelist ใต้ `/triplesale/aitran*`, `/triplesale/help-api/`, `/triplesale/assistant-api/`, `/triplesale/chat-ai/`, `/triplesale/aihub` = 403 "path not allowed" (`web/docker/nginx.conf:188,217,234,301,513`)

| location | method | ด่าน | ปลายทาง | body / timeout | อ้างอิง |
|---|---|---|---|---|---|
| `= /triplesale/aitran` | ทุก method | auth + บริษัท · ห้ามส่ง actor/sessionKey/company | `TS_AITRAN_UPSTREAM/aitran?…` | 2048m / 10m | `web/docker/nginx.conf:162-187` |
| `~ /triplesale/help-api/(ask\|topics\|steps)` | | auth | `TS_CHATBOT_UPSTREAM/api/help/$1` | — / 60s | `web/docker/nginx.conf:193-204` |
| `~ /triplesale/help-api/images/<file>` | GET | ไม่มี | CHATBOT | | `web/docker/nginx.conf:207-216` |
| `= /triplesale/assistant-api/ask` | | auth | CHATBOT `/api/assistant/ask` | 1m / 90s | `web/docker/nginx.conf:221-233` |
| `^~ /triplesale/chat-ai/api/` | | njs (สิทธิ์ + ห้อง) | CHATBOT `/api/analytics/*` (+ analytics key) | 2m / 150s | `web/docker/nginx.conf:241-300` |
| `= /triplesale/aihub/tools/admin-tokens` | POST | njs | `/aihub-api/tools/admin-tokens` | 1m / 2m | `web/docker/nginx.conf:337-363` |
| `= /triplesale/aihub/tools/connect` | POST | njs + `/api/v1/forecast/context` | `/aihub-api/tools/connect` | 1m / 2m | `web/docker/nginx.conf:368-410` |
| `= /triplesale/aihub/guest/present-room` | POST | ไม่มี (ตัด Authorization/Cookie) | `/aihub-api/guest/present-room` | 64k / 30s | `web/docker/nginx.conf:414-429` |
| `~ /triplesale/aihub/(tools\|tools/<id>\|usage)` | GET/HEAD · POST เฉพาะ tools/<id> | auth · admin flags = 0 | `/aihub-api/<path>?…` | 265m / 6m | `web/docker/nginx.conf:430-456` |
| `~ /triplesale/aihub/(files\|library\|history)/<32hex>` | GET/HEAD | token จาก header หรือ cookie `aih_t` | aihub | — / 6m | `web/docker/nginx.conf:457-497` |
| `= /triplesale/aihub/session` | POST (ตั้ง cookie) / DELETE (ล้าง) | | njs | | `web/docker/nginx.conf:498-512` |
| `^~ /triplesale-chat/` | | ไม่มี (บริการเช็ก Bearer เอง) · ตัด Origin · `/files/` สาธารณะ | `TS_CHAT_UPSTREAM` | 12m | `web/docker/nginx.conf:519-528` |
| `/chat-socket/` | websocket | | `TS_CHAT_SOCKET_UPSTREAM` (ตัด prefix) | 75s | `web/docker/nginx.conf:529-536` |

##### tools/aihub-dev-proxy.cjs (เฉพาะ `ng serve`)
- prefix `/triplesale/aihub` → `${AIHUB_SERVICE_BASE}/aihub-api<path>?…` (`web/tools/aihub-dev-proxy.cjs:32` · summary :83)
- ALLOWED: `tools`, `tools/<id>`, `guest/present-room`, `files|library|history/<32hex>`, `usage` (ไม่มี `session`) (`web/tools/aihub-dev-proxy.cjs:26-27`)
- ตัด `Authorization` ทิ้ง · ไม่มี config = 503 · path ไม่อนุญาต = 403 (summary: `web/tools/aihub-dev-proxy.cjs:94-96,112`)
- env: `AIHUB_SERVICE_BASE`, `AIHUB_API_KEY`, `AIHUB_ACTOR`, `AIHUB_ACTOR_ID`, `AIHUB_ACTOR_USER`, `AIHUB_BRANCH_ID`, `AIHUB_BRANCH_CODE`, `AIHUB_BRANCH_NAME`, `AIHUB_LIBRARY_ADMIN`, `AIHUB_CLAUDE_CODE_ADMIN`, `AIHUB_SUPER_ADMIN`, `AIHUB_TOKEN_ADMIN`, `AIHUB_QUOTA_ADMIN`, `AIHUB_ALL_BRANCH`, `AIHUB_DEPT_CODE`, `AIHUB_DEPT_NAME`, `AIHUB_CLIENT_IDENTITY` (`web/tools/aihub-dev-proxy.cjs:12-21`) · อ่านจาก `.env.aihub.local`
- FAST-DEBT(SEC): proxy ถือ key + ตัวตน + สิทธิ์ admin จาก env · production ต้องมี gateway (`web/tools/aihub-dev-proxy.cjs:23`)

##### tools/aitran-dev-proxy.cjs (เฉพาะ `ng serve`)
- prefix `/triplesale/aitran` → `${AITRAN_SERVICE_BASE}/aitran?…` · ใส่ `actor`, `sessionKey` เอง · ตั้ง `X-Expected-Company` จาก `x-ts-branch-id` (uuid) (summary: `web/tools/aitran-dev-proxy.cjs:30,33,62,94-95`)
- env: `AITRAN_SERVICE_BASE`, `AITRAN_API_KEY`, `AITRAN_ACTOR`, `AITRAN_SESSION_KEY`, `AITRAN_CLIENT_IDENTITY` (summary)

## 3. Flutter mobile — ทีละหน้าจอ

**อ่านส่วนนี้ยังไง**

- แอป Flutter + GetX · โครง `lib/modules/<หน้า>/{controller,view,widget,binding}` · API อยู่ `lib/api/services/*.dart` → `lib/repositories/*.dart` → controller
- ทุก path ในตารางเขียนเป็น `API_URL` + path จริง (ดูค่า host ต่อ flavor ในข้อ 1.3) · แอปใช้ **sm เดิม** ไม่ใช่ triplesales-api ใหม่
- สถานะในแต่ละหน้า: **live** = ยิง API จริง · **mock** = ข้อมูลฝังในโค้ด / ไม่บันทึก · **ยังไม่เสร็จ** = ปุ่มไม่มี action

---


> อ่านอย่างเดียว ไม่ได้ build / รันแอป / ยิง API · ทุกข้อมาจากการอ่านโค้ด · ข้อที่อนุมานหรือไม่ได้เปิดดู = `(ยังไม่ยืนยัน)`
> ไม่คัดลอกค่า secret · ข้อมูลคนใน mock เขียนเป็น `<ชื่อ>` / `<เบอร์>` / `<ชื่อร้าน>`

### 3.0 สรุปสั้นที่สุด (อ่านตรงนี้ก่อน)

- แอปเป็น Flutter + GetX ใช้แพ็กเกจกลาง `gold_x_core` (ref `feature/support-triple-sales`) · `mobile/pubspec.yaml:25-28` · override `mobile/pubspec.yaml:78-81`
- **แอปไม่ได้เรียก triplesales-api ตัวใหม่ (`/api/v1/...` ของ repo นี้) เลย** · ทุก endpoint ธุรกิจยิงไป backend เดิม (O2O / suncrm) ที่ path `/triplesale-service/api/v1/...` · `/triplesale-auth/api/v1/...` · `/backoffice-service/...` · `mobile/lib/api/services/*.dart`
- แชทยิงตรงไป service แชท (`CHAT_API_URL` + Socket.IO `SOCKET_URL`) · `mobile/lib/api/http/http_service.dart:57-64` · `mobile/lib/services/chat_socket_service.dart:46-62`
- ใช้งานได้จริง (live): login 2 ขั้น + เลือกบริษัท · หน้าหลัก (ตัวเลข dashboard + donut) · โอกาสขาย (list + filter + detail + แก้ทีละช่อง + บันทึกการติดต่อ + ข้อมูลเพิ่มเติม + เอกสารประกอบ + เอกสารงานขาย) · ลูกค้าเป้าหมาย (list + detail + edit) · แชท (เต็มชุด)
- **mock ทั้งหมด** (ไม่มี API): เช็คอิน / เช็คเอาท์ / แผนที่ / คลังสินค้า / รายละเอียดสินค้า / QR LINE / สร้างลูกค้าเป้าหมาย / ค้นหาลูกค้าเป้าหมาย / ตารางนัดหมาย + ตารางงานบนหน้าหลัก
- ไม่มี refresh token · logout ไม่เรียก server · push ไม่ลงทะเบียน token กับ server · ไม่มี deep link ที่ใช้งานจริง

---

### 3.1 Backend ต่อ flavor

#### 3.1.1 flavor และ entry point

| Flavor | ชื่อแอป | bundle / app id | entry point | ไฟล์ค่า | อ้างอิง |
|---|---|---|---|---|---|
| `tripleSalesDev` | Triple Sales CRM Dev | `th.co.triplesales.dev` | `lib/main_dev.dart` | `.env_dev` | `mobile/pubspec.yaml:151-178` · `mobile/SETUP.md:153` |
| `tripleSalesUat` | Triple Sales CRM UAT | `th.co.triplesales.uat` | `lib/main_uat.dart` | `.env_uat` | `mobile/pubspec.yaml:151-178` · `mobile/SETUP.md:154` |
| `tripleSalesProd` | Triple Sales CRM | `th.co.triplesales.prod` | `lib/main_prod.dart` | `.env_prod` | `mobile/pubspec.yaml:151-178` · `mobile/SETUP.md:155` |

- `lib/main.dart` (ไม่ระบุ flavor) = ใช้ค่า Dev เป็นค่าเริ่ม · `mobile/lib/main_config.dart:29-38`
- ค่า env ถูกฝังตอน build ด้วย `envied` แบบ obfuscate · `mobile/lib/env/env_dev.dart:6` (เหมือนกันใน `env_uat.dart` / `env_prod.dart`)
- ไฟล์ `env` ที่ commit = template ชื่อ key เท่านั้น · `mobile/SETUP.md:162`

#### 3.1.2 ตัวแปร env (ชื่อ + host เท่านั้น)

| ตัวแปร | ใช้ทำอะไร | Dev | UAT | Prod | อ้างอิง |
|---|---|---|---|---|---|
| `API_URL` | gateway ของ service ธุรกิจทั้งหมด (`/triplesale-service`, `/backoffice-service`, branches, user-detail, roles) | `https://uattriplesaleo2o.acecloud.co.th` | เหมือน Dev | `https://suncrm.acecloud.co.th` | `mobile/.env_dev:1-8` · `mobile/.env_uat:1-8` · `mobile/.env_prod:1-8` |
| `AUTH_URL` | login + select-org (`/triplesale-auth`) · ว่าง = ใช้ `API_URL` | = API_URL | = API_URL | = API_URL | `mobile/lib/app_config.dart:19-22` · `mobile/lib/api/http/http_service.dart:15-17` |
| `CHAT_API_URL` | REST แชท · ไม่ตั้ง / ไม่ขึ้นต้น http(s) = ไม่ลงทะเบียน ChatApiService → หน้าแชทขึ้น "เชื่อมต่อระบบแชทไม่ได้" | `http://192.168.24.233:3320/triplesale-chat` | เหมือน Dev (UAT ยังไม่มี route แชทบน gateway) | `https://suncrm.acecloud.co.th/triplesale-chat` | `mobile/lib/app_config.dart:25-35` · `mobile/lib/api/http/http_service.dart:57-64` · `mobile/SETUP.md:154` |
| `SOCKET_URL` | Socket.IO แชท (path `<path ของ URL>/socket.io`) | `http://192.168.24.233:3321` | เหมือน Dev | `https://suncrm.acecloud.co.th/chat-socket` | `mobile/lib/services/chat_socket_service.dart:46-62` · `mobile/SETUP.md:157` |
| `APP_LINK_URL_SCHEME` | ค่า `triplesales` · ไม่พบโค้ดที่ใช้ทำ deep link (ยังไม่ยืนยัน) | `triplesales` | `triplesales` | `triplesales` | `mobile/.env_dev:1` |
| `APP_NAME_CONFIG` | ชื่อแอปส่ง header `X-APPNAME` ตอนเช็กเวอร์ชัน + key เก็บธีม | `triplesales` | `triplesales` | `triplesales` | `mobile/lib/api/services/backoffice_api_service.dart:7-16` · `mobile/lib/services/app_theme_service.dart:10-51` |
| `IS_PREVENT_SCREEN_BYPASS` | เปิดการกันจับภาพหน้าจอ (ใช้เฉพาะหน้า login) | `false` | `false` | (ยังไม่ยืนยันค่า) | `mobile/lib/utils/block_screenshot.dart:7-17` · `mobile/lib/main_app.dart:61-69` |
| `ALLOW_DEV_MODE` | `false` = ห้ามเครื่อง root / jailbreak / developer mode | `true` | `true` | `false` | `mobile/lib/modules/splash/controller/splash_controller.dart:105-114` · `mobile/SETUP.md:159` |

- ตัวแปร `SOCKET_DEVICE_URL` / `SOCKET_IO_URL` / `SOCKET_IO_CHAT_URL` ถูกลบแล้ว (29/09/2026) · `mobile/lib/env/env_interface.dart:1-21`
- Google Maps key อ่านจากชื่อ `GOOGLE_MAPS_API_KEY` ใน `local.properties` (Android) และ `GMS_API_KEY` (iOS) · `mobile/android/app/build.gradle:57` · `mobile/ios/Runner/Info.plist:71-72`

#### 3.1.3 Dio / base URL ในโค้ด

| Dio | baseUrl | ใช้กับ | อ้างอิง |
|---|---|---|---|
| `authDio` | `AppConfig.apiUrl` | `BackofficeApiService`, `AuthApiService` (ตัวไม่มี tag), `ProspectApiService`, `OpportunityApiService` | `mobile/lib/api/http/http_service.dart:12-13,40-51` |
| auth-server | `AppConfig.authUrl` | `AuthApiService` tag `auth-server` (login, select-org) | `mobile/lib/api/http/http_service.dart:15-17,52-55` |
| chat | `CHAT_API_URL` | `ChatApiService` | `mobile/lib/api/http/http_service.dart:57-64` |

- interceptor แนบ `Authorization: Bearer <token>` ทุก request ยกเว้นที่ส่ง header เองแล้ว · `mobile/lib/api/http/http_interceptor.dart:9-25`
- interceptor แกะซอง `{status, message, result}`: `result` เป็น list = ใช้เป็นข้อมูลเลย · เป็น map = ยกช่องขึ้นชั้นบน · คีย์อื่น (เช่น `meta`) ย้ายไปไว้ใน response header · `mobile/lib/api/http/http_interceptor.dart:28-71`
- log HTTP เฉพาะ debug และไม่พิมพ์ header / body · `mobile/lib/api/http/http_service.dart:26-33`
- Chuck inspector มีช่องเสียบ แต่ไม่พบที่กำหนดค่า (`AppConfig.chuck` เป็น null) · `mobile/lib/app_config.dart:11` · `mobile/lib/api/http/http_service.dart:36`
- `apiResult()`: timeout 30 วินาที · เช็ก 2xx · 401 ที่ `data['exp']=='token expired'` = เด้ง bottom sheet แล้วไปหน้า login · 401 อื่น = `UnauthorizedException` · `mobile/lib/api/http/response_extension.dart:35-41,54-65`

#### 3.1.4 เทียบกับเว็บ (ตาม brief)

| ส่วน | เว็บ (brief) | มือถือ |
|---|---|---|
| ธุรกิจ | svc = triplesales-api ใหม่ `/api/v1` | **ไม่ใช้** · ใช้ `/triplesale-service/api/v1` เดิม บน uattriplesaleo2o / suncrm |
| auth | `/triplesale-auth/api/v1` (บริการเดิม) | เหมือนกัน `/triplesale-auth/api/v1/auth/login` · `select-org` · `mobile/lib/api/services/auth_api_service.dart:15,25` |
| dashboard | `/dashboard-triplesale-service/api/v1` | **ไม่ใช้** · ใช้ `GET /triplesale-service/api/v1/dashboard` · `mobile/lib/api/services/opportunity_api_service.dart:111` |
| chat | `/triplesale-chat` + `/chat-socket` | เหมือนกัน (Prod) · Dev/UAT ใช้ IP ภายใน `192.168.24.233:3320/3321` |
| `/triplesale/...` BFF (AI HUB, translator, help, chat analytics) | มี | **ไม่มีเลย** |

---

### 3.2 การนำทาง

#### 3.2.1 ตาราง route (`mobile/lib/routes/app_routes.dart:2-36` · `mobile/lib/routes/app_pages.dart:1-185`)

| Route | หน้า | สถานะ | หมายเหตุ |
|---|---|---|---|
| `/splash` | SplashPage | live | route แรก · `mobile/lib/main_app.dart:59` |
| `/devmode` | DevModePage | live | เตือนความปลอดภัย + ปุ่มปิดแอป |
| `/login` | LoginPage | live | 2 ขั้น ชื่อผู้ใช้/รหัสผ่าน → เลือกบริษัท |
| `/ftl` | FTLPage | template เหลือ | splash ข้ามหน้านี้ |
| `/main` | MainPage | live | แท็บล่าง 5 แท็บ + drawer |
| `/chat/room` | ChatRoomPage | live | argument `{'id': conversationId}` · `mobile/lib/modules/chat/controller/chat_controller.dart:505-506` |
| `/biometric` | BiometricPage | ยังไม่เสร็จ | เลือกแล้วไม่ไปไหน |
| `/camera_screen` | CameraScreenPage | live (ใช้ในหน้า mock) | กล้องถ่ายรูป / วิดีโอ |
| `/check_in/create` | เพิ่มเช็คอิน | mock | |
| `/check_in/create/new_customer` | เพิ่มลูกค้าใหม่ | mock | |
| `/check_in/detail` | รายละเอียดเช็คอิน | mock | |
| `/check_out/detail` | เช็คเอาท์ | mock | |
| `/qrcode_line` | QR LINE | mock | ไม่มี binding |
| `/check_location/detail` | แผนที่ + ถ่ายรูปตอนเช็คอิน | mock (GPS จริง) | |
| `/prospect/search` | ค้นหาลูกค้าเป้าหมาย | mock | |
| `/prospect/create` | สร้างลูกค้าเป้าหมาย | mock | |
| `/prospect/detail` | รายละเอียดลูกค้า | live | argument `ProspectDetailArgs` |
| `/prospect/edit` | แก้ไขลูกค้า | live | argument `ProspectEditArgs` |
| `/opportunity/detail` | รายละเอียดโอกาสขาย | live | argument `Opportunity` หรือ `int` id |
| `/opportunity/detail/section` | หน้าย่อยของเมนูรายละเอียด | live | argument = section (+ `ExtraPageArgs`) · `mobile/lib/routes/app_pages.dart:127-150` |
| `/more/map` | แผนที่ | mock | |
| `/more/map/check_in_location_detail` | รายละเอียดจุดเช็คอิน | mock | |
| `/more/map/search` | ค้นหาบนแผนที่ | mock | |
| `/more/warehouse` | คลังสินค้า | mock | |
| `/more/warehouse/product_detail` | รายละเอียดสินค้า | mock | |

- `app_widgets.dart` มี key widget ของแอป Gold Gateway (wallet / gold / saving) = ของเหลือจาก template (ยังไม่ยืนยันว่าไม่ถูกใช้)

#### 3.2.2 แท็บล่าง + drawer

| ลำดับ | แท็บ | หน้า | อ้างอิง |
|---|---|---|---|
| 1 | `home` (หน้าหลัก) | HomePage | `mobile/lib/modules/main/enum/manu_enum.dart:6-22` |
| 2 | แชท | ChatPage · มี badge จำนวนยังไม่อ่าน `ChatController.unreadOf(ChatScope.all)` | `mobile/lib/modules/main/enum/manu_enum.dart:23-30,65-81` |
| 3 | เช็คอิน | CheckInPage (mock) | `mobile/lib/modules/main/enum/manu_enum.dart:93-99` |
| 4 | โอกาสขาย | ProspectPage (PageView 3 หน้า: เมนูงานขาย / ลูกค้าเป้าหมาย / โอกาสขาย) | `mobile/lib/modules/prospect/view/prospect_page.dart:9-19` |
| 5 | เพิ่มเติม | MorePage (แผนที่ / คลังสินค้า) | `mobile/lib/modules/more/view/more_page.dart:22-45` |

- ใช้ `PersistentTabView` style15 · รับ argument `tabIndex` เปิดแท็บที่ต้องการ · `mobile/lib/modules/main/controller/main_controller.dart:39-44`
- drawer: ตัวอักษรแรกของชื่อ + ชื่อโปรไฟล์ / username + รหัสสาขา · ปุ่ม "ช่วยเหลือ" **ไม่มี onTap** · สลับธีม · ออกจากระบบ (ยืนยันก่อน) · `mobile/lib/modules/home/widget/drawer_home_widget.dart:122-160`

#### 3.2.3 ลำดับตอนเปิดแอป

1. `main_*.dart` → `main_config.dart`: เริ่ม Firebase (fatal error เฉพาะ Prod) · ตั้งจอแนวตั้ง · `GetStorage.init` · Prod ถ้าไม่ใช่เครื่องจริงและไม่ใช่ debug = ปิดแอป · `mobile/lib/main_config.dart:22-24,41,47,60-76`
2. `/splash`:
   - เรียก `GET /backoffice-service/mobile/latest-version` (header `X-PLATFORM`, `X-APPNAME`) · ถ้า `forceUpdate` และเวอร์ชัน server ใหม่กว่า = dialog "Update Release" เปิด `updatedLink` แล้วปิดแอป · `mobile/lib/modules/splash/controller/splash_controller.dart:40-57,74-103` · เทียบเวอร์ชันด้วย `Version.isVersionGreaterThan` · `mobile/lib/utils/version.dart:2-14`
   - endpoint นี้ backend ยังไม่มี (404) แอปจับ error แล้วไปต่อ · `mobile/SETUP.md:268`
   - `ALLOW_DEV_MODE=false` → เช็ก root / jailbreak / developer mode ด้วย SafeDevice → `/devmode` · `mobile/lib/modules/splash/controller/splash_controller.dart:105-114`
   - บังคับภาษาไทยเสมอ · `mobile/lib/modules/splash/controller/splash_controller.dart:127-131`
   - เปิดครั้งแรก = ล้าง secure storage ทั้งหมด ยกเว้น `FMC_TOKEN` · `mobile/lib/modules/splash/controller/splash_controller.dart:177-181,210-218`
   - มี token ที่ยังไม่หมดอายุ → `/main` · ไม่มี → `/login` · `mobile/lib/modules/splash/controller/splash_controller.dart:133-137,197-203`
3. `/login` → (ถ้าต้องเลือกบริษัท) เลือกบริษัท → `/main`
4. ไม่มีหน้า "เลือกบริษัท" แยกหลัง login · เปลี่ยนบริษัทต้อง logout แล้ว login ใหม่ (ยังไม่ยืนยัน: ไม่พบเมนูเปลี่ยนบริษัท)

#### 3.2.4 Deep link

- Android มี intent-filter scheme `th.co.acecloud.triplesales` host `oauth2redirect` · `mobile/android/app/src/main/AndroidManifest.xml:18-23`
- iOS มี URL scheme `th.co.acecloud.triplesales` · `mobile/ios/Runner/Info.plist:35-47`
- **ไม่พบโค้ด Dart ที่รับ deep link / OAuth redirect** (ไม่มี appauth, uni_links, app_links) · login ใช้ username/password ตรง · scheme นี้น่าจะเตรียมไว้สำหรับ Keycloak (ยังไม่ยืนยัน)
- push แตะแล้วไปตาม `data['route']` (ดูส่วน 6)

---

### 3.3 โมดูลทีละหน้า

#### Splash (`lib/modules/splash`)
- **Route / ไฟล์หลัก**: `/splash` · `mobile/lib/modules/splash/controller/splash_controller.dart`
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): ไม่มี
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| SplashPage | โลโก้ระหว่างเช็กเวอร์ชัน / ความปลอดภัย / session | `mobile/lib/modules/splash/` |

- **ผู้ใช้ทำอะไรได้**: กด "อัปเดต" ใน dialog force update เท่านั้น
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `API_URL` + `/backoffice-service/mobile/latest-version` | backoffice เดิม | เช็กเวอร์ชัน / force update | `mobile/lib/api/services/backoffice_api_service.dart:7-16` |

- **การคำนวณ / ตรวจค่าฝั่ง client**: เทียบเวอร์ชันทีละส่วน (`split('.')`) · `mobile/lib/utils/version.dart:2-14` · ถ้าเวอร์ชันมีตัวอักษร `int.parse` จะ throw (ยังไม่ยืนยันว่าจับไว้)
- **mock vs live**: live (แต่ backend ตอบ 404)
- **ข้อสังเกต**: `VersionResp` = `{responseMessage, responseCode, appVersion, forceUpdate, updatedLink}` (โมเดลใน `lib/models`)

#### Dev mode (`lib/modules/dev_mode`)
- **Route / ไฟล์หลัก**: `/devmode` · `mobile/lib/modules/dev_mode/dev_mode_page.dart:1-167`
- **หน้าจอ**: คำเตือนความปลอดภัย + ปุ่มปิดแอป
- **API**: ไม่มี · **mock vs live**: live (ไม่ต้องใช้ API)

#### Login + เลือกบริษัท (`lib/modules/login`)
- **Route / ไฟล์หลัก**: `/login` · `mobile/lib/modules/login/controller/login_controller.dart` · `mobile/lib/modules/login/view/login_page.dart`
- **สิทธิ์ที่ต้องมี**: ไม่มี
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ขั้นที่ 1 | ช่อง "ชื่อผู้ใช้" "รหัสผ่าน" + ปุ่ม "เข้าสู่โปรแกรม" | `mobile/lib/modules/login/view/login_page.dart:98-120` |
| ขั้นที่ 2 | dropdown บริษัท ป้าย `nameTh → name → code (code)` | `mobile/lib/modules/login/view/login_page.dart:155-174` · `mobile/lib/models/auth/auth_models.dart:45-49` |
| สวิตช์ธีม | สว่าง/มืด มุมซ้ายบน | `mobile/lib/modules/login/view/login_page.dart:194-225` |
| เวอร์ชัน | แสดงเวอร์ชัน · dev แสดง build number | `mobile/lib/modules/login/view/login_page.dart:249-259` |
| `app_about_us.dart` | template เหลือ ไม่ใช้ (ยังไม่ยืนยัน) | `mobile/lib/modules/login/widget/app_about_us.dart` |

- **ผู้ใช้ทำอะไรได้**:
  - กรอก username / password → login
  - เลือกบริษัท (ถ้า server บอก `requires_org_selection`)
  - กลับไปขั้นแรก (ล้างรหัสผ่าน) · `mobile/lib/modules/login/controller/login_controller.dart:163-171`
  - "ลืมรหัสผ่าน" = dialog "กรุณาติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสผ่าน" · `mobile/lib/modules/login/controller/login_controller.dart:174-176`
  - ปลดล็อกด้วย biometric เฉพาะเมื่อ session ยังไม่หมดอายุ (ไม่ใช่ login แทนรหัสผ่าน) · `mobile/lib/modules/login/controller/login_controller.dart:263-292`
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `AUTH_URL` + `/triplesale-auth/api/v1/auth/login` body `{username, password}` | auth เดิม | login · ได้ `access_token`, `refresh_token`, `expires_in` (ไม่มี = 3600), `requires_org_selection` | `mobile/lib/api/services/auth_api_service.dart:15` · `mobile/lib/models/auth/auth_models.dart:7-33` |
| GET | `API_URL` + `/triplesale-service/api/v1/master-data/branches` (Bearer = token ชั่วคราว) | service เดิม | รายชื่อบริษัทที่ใช้ได้ | `mobile/lib/api/services/auth_api_service.dart:19` · `mobile/lib/repositories/auth_repository.dart:69-92` |
| POST | `AUTH_URL` + `/triplesale-auth/api/v1/auth/select-org` body `{org}` | auth เดิม | เลือกบริษัท → token จริง | `mobile/lib/api/services/auth_api_service.dart:25` · `mobile/lib/repositories/auth_repository.dart:94-120` |
| GET | `API_URL` + `/triplesale-service/api/v1/auth/user-detail` | service เดิม | ชื่อโปรไฟล์ / รหัสสาขา / employee id (ล้มได้ ไม่ทำให้ login ล้ม) | `mobile/lib/api/services/auth_api_service.dart:31` · `mobile/lib/repositories/auth_repository.dart:125-152` |
| GET | `API_URL` + `/triplesale-service/api/v1/me/roles` | service เดิม | รายชื่อ role (ใช้เช็กสิทธิ์แชท) | `mobile/lib/api/services/auth_api_service.dart:36` · `mobile/lib/repositories/auth_repository.dart:185-198` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - username / password ว่าง → "กรุณาระบุ Username และ Password" · `mobile/lib/modules/login/controller/login_controller.dart:73-104` · ซ้ำใน repository · `mobile/lib/repositories/auth_repository.dart:30-33`
  - 401 หรือข้อความ "Invalid user credentials" → "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" · `mobile/lib/repositories/auth_repository.dart:57-59`
  - รายชื่อบริษัทว่าง → "ไม่พบบริษัทที่ใช้งานได้" + dialog · `mobile/lib/modules/login/controller/login_controller.dart:107-128`
  - ไม่เลือกบริษัท = กดต่อไม่ได้ · `mobile/lib/modules/login/controller/login_controller.dart:133-160`
  - token ชั่วคราวเก็บในหน่วยความจำเท่านั้น · `mobile/lib/modules/login/controller/login_controller.dart:85-92`
  - อ่าน role จาก key `roleName → role → name → code` · `mobile/lib/repositories/auth_repository.dart:186-198`
  - error code `ERROR_REFRESHTOKEN_EXPIRE`, `device_notfound` · `mobile/lib/api/http/exception_handler.dart`
- **สิทธิ์ / role ที่เช็กในหน้า**: ไม่มี
- **mock vs live**: live
- **หน้าเดิมที่ตรงกัน**: `LoginProxyServlet` ของเว็บ `triple_sale_main` · `mobile/SETUP.md:208`
- **ข้อสังเกต / ยังไม่ยืนยัน**:
  - กันจับภาพหน้าจอเฉพาะหน้า login (และเฉพาะเมื่อ `IS_PREVENT_SCREEN_BYPASS=true`) · `mobile/lib/main_app.dart:61-69`
  - โค้ด OTP / login ซ้ำของ Gold Gateway ถูกคอมเมนต์ทิ้ง · `mobile/lib/api/http/exception_handler.dart:36-40`
  - UAT เคยตอบ 500 ที่ `/master-data/branches` (เว็บเลี่ยงด้วย `triplesale.api.branches.base`) · `mobile/SETUP.md:270`

#### Biometric (`lib/modules/biometric`)
- **Route / ไฟล์หลัก**: `/biometric` · `mobile/lib/modules/biometric/controller/biometric_controller.dart:8-29`
- **หน้าจอ**: ปุ่ม "อนุญาต" / "ไม่ใช่ตอนนี้"
- **ผู้ใช้ทำอะไรได้**: เลือกแล้ว **ไม่ไปหน้าไหนต่อ** (โค้ดนำทางถูกคอมเมนต์)
- **API**: ไม่มี
- **mock vs live**: **ยังไม่เสร็จ**
- **ข้อสังเกต**: ตัว biometric จริงอยู่ที่ `BiometricService` (local_auth `biometricOnly`) · `mobile/lib/services/biometric_service.dart:17-24` · iOS ไม่มี `NSFaceIDUsageDescription` ใน Info.plist (Face ID อาจใช้ไม่ได้ ยังไม่ยืนยัน) · `mobile/ios/Runner/Info.plist:1-80`

#### FTL (`lib/modules/ftl`)
- **Route**: `/ftl` · template "Gold Gateway" · splash ข้ามหน้านี้ · `mobile/SETUP.md:269` · ล้าง storage ยกเว้น `FMC_TOKEN` · `mobile/lib/modules/ftl/controller/ftl_controller.dart:40-52`
- **mock vs live**: ของเหลือจาก template ไม่ใช้

#### หน้าหลัก (`lib/modules/home`)
- **Route / ไฟล์หลัก**: แท็บ 1 ใน `/main` · `mobile/lib/modules/home/controller/home_controller.dart`
- **สิทธิ์ที่ต้องมี**: login แล้ว
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| Header | ปุ่มเมนูเปิด drawer | `mobile/lib/modules/home/widget/header_home_widget.dart` |
| การ์ดตัวเลข | ทั้งหมด / New / Success / Inactive / Lost / Active + จุด HOT / WARM / COLD · แตะเพื่อลองใหม่เมื่อ error | `mobile/lib/modules/home/widget/dashboard_stats_home_widget.dart:34-40` |
| donut ขั้นตอน | สัดส่วนจำนวนตามขั้นตอน · legend 3 อันดับแรก · "+ อีก N ขั้นตอน" เปิด sheet | `mobile/lib/modules/home/widget/dashboard_steps_home_widget.dart:74-78,169` |
| เลือกผลิตภัณฑ์ | bottom sheet ถ้ามี ≥ 2 ผลิตภัณฑ์ | `mobile/lib/modules/home/controller/home_controller.dart:79-93` |
| ตารางนัดหมาย / ตารางงาน | **ข้อมูลฝังในโค้ด** วันที่ / เวลา / `<ชื่อ>` / `<เบอร์>` คงที่ + การ์ด "ส่งใบเสนอราคา" | `mobile/lib/modules/home/widget/content_home_widget.dart:145-195,267-310` · `mobile/lib/modules/home/controller/home_controller.dart:11-12` |
| Drawer | โปรไฟล์ / ช่วยเหลือ (ไม่ทำงาน) / ธีม / ออกจากระบบ | `mobile/lib/modules/home/widget/drawer_home_widget.dart:122-160` |

- **ผู้ใช้ทำอะไรได้**: ดูตัวเลขโอกาสขาย · เปลี่ยนผลิตภัณฑ์ · เปิด drawer · ออกจากระบบ
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `API_URL` + `/triplesale-service/api/v1/master-data/movement-types/LD` | service เดิม | รายการผลิตภัณฑ์ (ตัด id 0 ทิ้ง) | `mobile/lib/api/services/opportunity_api_service.dart:122` · `mobile/lib/repositories/opportunity_repository.dart:44-47` |
| GET | `API_URL` + `/triplesale-service/api/v1/dashboard?movementTypeId&startDate&endDate&page=1&perPage=100` (วันที่ `yyyy-MM-dd`) | service เดิม | ตัวเลข dashboard | `mobile/lib/api/services/opportunity_api_service.dart:111` · `mobile/lib/repositories/opportunity_repository.dart:36-41` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - ช่วงวันที่ = `DateTime(now.year - 2, now.month, 1)` ถึงวันนี้ (ย้อน 2 ปี) · `mobile/lib/modules/home/controller/home_controller.dart:43-76`
  - `stepTotal = sum(steps.count)` · `mobile/lib/models/dashboard/dashboard_models.dart:80`
  - เปอร์เซ็นต์ใน sheet = `(step.count * 100 / total).round()` · `mobile/lib/modules/home/widget/dashboard_steps_home_widget.dart:169`
  - legend = เรียงตาม count มากสุด 3 อันดับ · `mobile/lib/modules/home/widget/dashboard_steps_home_widget.dart:74-78`
  - คีย์ที่อ่าน: `total, statusNew, statusSuccess, statusInactive, statusLost, statusActive, activeHot, activeWarm, activeCold, stepSummary[{name,count}]` · `mobile/lib/models/dashboard/dashboard_models.dart`
- **สิทธิ์ / role ที่เช็กในหน้า**: ไม่มี (403 → "ไม่มีสิทธิ์ดูข้อมูลโอกาสขาย") · `mobile/lib/repositories/opportunity_repository.dart:13,22`
- **mock vs live**: ตัวเลข + donut = live · ตารางนัดหมาย / ตารางงาน = **mock** · ช่วยเหลือ = **ไม่ทำงาน**
- **ข้อสังเกต**: ไม่มี pull-to-refresh ในหน้าหลัก (ไม่พบ RefreshIndicator) · ใช้ endpoint `/dashboard` ของ service เดิม ไม่ใช่ `dashboard-triplesale-service`

#### งานขาย / ลูกค้าเป้าหมาย (`lib/modules/prospect`)
- **Route / ไฟล์หลัก**: แท็บ 4 ใน `/main` · `mobile/lib/modules/prospect/view/prospect_page.dart:9-19` · `mobile/lib/modules/prospect/controller/prospect_controller.dart`
- **สิทธิ์ที่ต้องมี**: login แล้ว (ฝั่ง server ตัดสิน)
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| MenuProspectWidget | หัว "งานขาย" ปุ่ม "ลูกค้าเป้าหมาย" / "โอกาสขาย" (สลับหน้าใน PageView) | `mobile/lib/modules/prospect/view/prospect_page.dart:9-19` |
| ListProspectWidget | รายการลูกค้าเป้าหมาย เลื่อนโหลดต่อ · FAB สร้าง · ไอคอนค้นหา · ไอคอนกรอง | `mobile/lib/modules/prospect/widget/list_prospect_widget.dart:15-57` |
| CardProspectWidget | ชื่อ · รหัส (skeleton ระหว่างโหลด) · เบอร์ · ทีมขาย · พนักงานขาย · ผู้บันทึก · วันที่บันทึก · chip ที่มา · ปุ่ม "แก้ไขข้อมูล" | `mobile/lib/modules/prospect/widget/card_prospect_widget.dart:141-164` |
| OpportunityWidget | รายการโอกาสขาย (ดูโมดูลถัดไป) | `mobile/lib/modules/opportunity/` |

- **ผู้ใช้ทำอะไรได้**:
  - เลื่อนดูรายการ · แตะการ์ด → `/prospect/detail` · `mobile/lib/modules/prospect/widget/list_prospect_widget.dart:51-57`
  - "แก้ไขข้อมูล" → `/prospect/edit` · `mobile/lib/modules/prospect/widget/card_prospect_widget.dart:141-164`
  - FAB → `/prospect/create` (mock) · `mobile/lib/modules/prospect/widget/list_prospect_widget.dart:15`
  - ค้นหา → `/prospect/search` (mock) · `mobile/lib/modules/prospect/widget/list_prospect_widget.dart:27`
  - ไอคอนกรอง **ไม่มี action** · `mobile/lib/modules/prospect/widget/list_prospect_widget.dart:33-36`
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `API_URL` + `/triplesale-service/api/v1/prospects?page&perPage=20&searchText` | service เดิม | รายการ (คืน array ไม่มี total) · หน้าจอไม่ส่ง searchText | `mobile/lib/api/services/prospect_api_service.dart:20` · `mobile/lib/modules/prospect/controller/prospect_controller.dart:40-57` |
| GET | `API_URL` + `/triplesale-service/api/v1/prospects/{id}/quick-view` | service เดิม | ดึงรหัสลูกค้า **ทีละใบ** (ทีละ 6 พร้อมกัน) | `mobile/lib/api/services/prospect_api_service.dart:29` · `mobile/lib/modules/prospect/controller/prospect_controller.dart:59-70` · `mobile/lib/repositories/prospect_repository.dart:92-100` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - หน้าสุดท้าย = ได้น้อยกว่า 20 แถว · `mobile/lib/modules/prospect/controller/prospect_controller.dart:46-51`
  - คำค้น trim ก่อนส่ง · `mobile/lib/repositories/prospect_repository.dart:13-26`
  - วันที่บันทึก `dd/MM/yyyy` · เบอร์ `+<code> <phone>` (`formatPhoneWithCountry`) · `mobile/lib/utils/phone_format.dart:4-9` · `mobile/lib/models/prospect/prospect_models.dart:71`
  - ฟัง `updateTick` แล้วรีเฟรชเมื่อแก้ลูกค้าสำเร็จ · `mobile/lib/modules/prospect/controller/prospect_controller.dart:30`
- **สิทธิ์ / role ที่เช็กในหน้า**: ไม่มี
- **mock vs live**: list = live · filter / search / create = mock / ไม่ทำงาน
- **ข้อสังเกต**: รหัสลูกค้าดึงทีละใบ = N+1 ต่อหน้า (20 ครั้ง) เพราะ list ของ backend เดิมไม่ส่งรหัส · ถ้าย้ายมา API ใหม่ ควรให้ list คืน `code` มาเลย

#### ค้นหาลูกค้าเป้าหมาย (`lib/modules/prospect_search`)
- **Route**: `/prospect/search` · `mobile/lib/modules/prospect_search/controller/prospect_search_controller.dart:32-45`
- **หน้าจอ**: ช่องค้นหาบน AppBar + รายการ (แต่ละแถวแสดงคำว่า `test1`) · `mobile/lib/modules/prospect_search/view/prospect_search_page.dart:17-29`
- **API**: ไม่มี · รอ 3 วินาทีแล้วคืน list ว่าง
- **mock vs live**: **mock ทั้งหน้า**

#### สร้างลูกค้าเป้าหมาย (`lib/modules/prospect_create`)
- **Route / ไฟล์หลัก**: `/prospect/create` · `mobile/lib/modules/prospect_create/view/prospect_create_page.dart` · `mobile/lib/modules/prospect_create/controller/prospect_create_controller.dart`
- **หน้าจอ / ส่วนประกอบ**: ฟอร์ม 4 ขั้น (PageView เลื่อนเองไม่ได้)

| ขั้น | ช่อง | ไฟล์ |
|---|---|---|
| 1 ข้อมูลพื้นฐาน | รหัสลูกค้า / ผู้บันทึก / สถานะ (แสดง) · ประเภท บุคคลธรรมดา / นิติบุคคล · ชื่อ-สกุล (**บังคับ**) · เบอร์ (**บังคับ**) · เพศ ชาย/หญิง/อื่นๆ · วิธีสะดวกติดต่อ · เวลาสะดวก · วันที่ติดต่อครั้งแรก (วว/ดด/ปี ค.ศ.) · หมายเหตุ | `mobile/lib/modules/prospect_create/widget/basic_information_form_widget.dart:51-235` |
| 2 ข้อมูลติดต่อ | มือถือ 1-3 · โทร 1-3 · อีเมล · LINE · Facebook · X · Instagram · แฟกซ์ | `mobile/lib/modules/prospect_create/widget/contact_information_form_widget.dart:42-121` |
| 3 ลูกค้าบุคคลธรรมดา | เลขบัตร / พาสปอร์ต · วันเกิด · อายุ · อาชีพ · สัญชาติ · ที่ทำงาน · ตำแหน่ง · ที่อยู่ / เบอร์ที่ทำงาน · บุคคลอ้างอิง + เบอร์ + ความสัมพันธ์ | `mobile/lib/modules/prospect_create/widget/customer_information_form_widget.dart:45-154` |
| 4 ที่อยู่ | ที่อยู่ปัจจุบัน + ประเทศ / จังหวัด / อำเภอ / ตำบล / รหัสไปรษณีย์ · ที่อยู่ส่งเอกสาร ชุดเดียวกัน | `mobile/lib/modules/prospect_create/widget/address_information_form_widget.dart:48-165` |

- **ผู้ใช้ทำอะไรได้**: กรอก → "ถัดไป" (validate ฟอร์มขั้นนั้น) → ขั้นสุดท้าย "บันทึกและสร้าง Lead" → dialog "สร้าง Lead แล้ว" · `mobile/lib/modules/prospect_create/view/prospect_create_page.dart:33-82`
- **API ที่เรียก**: **ไม่มี** · ไม่บันทึกอะไรเลย
- **การคำนวณ / ตรวจค่าฝั่ง client**: บังคับเฉพาะชื่อ-สกุล และเบอร์ (`isRequired: true`) · `mobile/lib/modules/prospect_create/widget/basic_information_form_widget.dart:98-109`
- **mock vs live**: **mock** (dialog สำเร็จปลอม)
- **ข้อสังเกต**: dropdown ประเทศ / จังหวัด / อาชีพ / ที่มา ไม่มีข้อมูล master (ยังไม่ยืนยัน: ไม่พบการโหลด master) · ฟอร์มนี้ถูกใช้ซ้ำในหน้าแก้ไข

#### รายละเอียดลูกค้า (`lib/modules/prospect_detail`)
- **Route / ไฟล์หลัก**: `/prospect/detail` · `mobile/lib/modules/prospect_detail/controller/prospect_detail_controller.dart:3-49` · `mobile/lib/modules/prospect_detail/view/prospect_detail_page.dart`
- **สิทธิ์ที่ต้องมี**: login แล้ว
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| AppBar | หัวเรื่อง "รายละเอียด" (จากลูกค้าเป้าหมาย) หรือ "ข้อมูลหลัก" (จากโอกาสขาย) + ดินสอ → แก้ไข | `mobile/lib/modules/prospect_detail/view/prospect_detail_page.dart:14-33` · `mobile/lib/modules/prospect_detail/model/prospect_detail_args.dart:1-21` |
| MainInfoSections | 5 หัวข้อพับได้: ข้อมูลลูกค้า / ข้อมูลติดต่อ / ลูกค้าบุคคลธรรมดา / ที่อยู่ปัจจุบัน / ที่อยู่ส่งเอกสาร | `mobile/lib/modules/prospect_detail/widget/main_info_sections.dart:43-100` |
| ปุ่ม "สร้าง Lead" | ล่างจอ (เฉพาะเปิดจากลูกค้าเป้าหมาย) · **`onPressed: () {}` ไม่ทำงาน** | `mobile/lib/modules/prospect_detail/view/prospect_detail_page.dart:34-40` |

- **ผู้ใช้ทำอะไรได้**: ดูข้อมูล · ดึงลงรีเฟรช · ไปหน้าแก้ไข
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `API_URL` + `/triplesale-service/api/v1/prospects/{id}` | service เดิม | ข้อมูลเต็ม (ProspectFull) | `mobile/lib/api/services/prospect_api_service.dart:33` · `mobile/lib/modules/prospect_detail/controller/prospect_detail_controller.dart:25-39` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - วันที่ `yyyy-MM-dd` → `dd/MM/yyyy` · `mobile/lib/modules/prospect_detail/widget/main_info_sections.dart:18-22`
  - ประเภทลูกค้า `person/personal/individual` = บุคคลธรรมดา · `company/corporate/juristic/legal` = นิติบุคคล · `mobile/lib/modules/prospect_detail/widget/main_info_sections.dart:24-28`
  - เพศ `m/male/ชาย` = ชาย · `f/female/หญิง` = หญิง · `mobile/lib/modules/prospect_detail/widget/main_info_sections.dart:30-34`
  - ผู้บันทึกส่งต่อมาจากหน้าที่เปิด (ก้อนนี้มีแต่รหัสตัวเลข `createBy`) · `mobile/lib/modules/prospect_detail/model/prospect_detail_args.dart:18-19`
- **ช่องที่แสดง** (ชื่อ JSON): `code, usageStatus, customerType, name, customerTel, sex, convenient, convenientTime, contactDate, marketingChanelName, countryName, remark, prospectPhone1-3, prospectTel1-3, prospectEmail, prospectLine, prospectFacebook, prospectTwitter, prospectInstragram, prospectFax, idCard, birthdate, age, occupationName, nationality, workplaceName, workplacePosition, workplaceAddress, workplaceTel, refferal, referralTel, referralRelate, currentAddress, currentCountryName, currentCityName, currentDistrictName, currentSubDistrictName, currentPostId, sendDoc*` · `mobile/lib/modules/prospect_detail/widget/main_info_sections.dart:43-100`
- **mock vs live**: live · ปุ่ม "สร้าง Lead" = ไม่ทำงาน
- **ข้อสังเกต**: แสดงเลขบัตร / วันเกิด / เบอร์ทั้งหมดแบบไม่ปิดบัง (เทียบกฎ field masking ของ API ใหม่ ต้องรองรับ `maskedFields` ถ้าย้าย) (ยังไม่ยืนยันว่า backend เดิมปิดบังให้หรือไม่)

#### แก้ไขลูกค้า (`lib/modules/prospect_edit`)
- **Route / ไฟล์หลัก**: `/prospect/edit` · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:4-192` (สืบทอดจาก `ProspectCreateController`)
- **หน้าจอ**: ฟอร์ม 4 ขั้นเดียวกับหน้าสร้าง · ปุ่ม "อัปเดตข้อมูล" + "ถัดไป" · `mobile/lib/modules/prospect_edit/view/prospect_edit_page.dart:29-108`
- **ผู้ใช้ทำอะไรได้**: แก้เฉพาะช่องข้อความ / วันที่ · ช่องที่ต้องใช้รหัส master (ประเภท, เพศ, ที่มา, ประเทศ, จังหวัด / อำเภอ / ตำบล, อาชีพ, วิธีติดต่อ) แสดงค่าเดิมแต่แก้ไม่ได้ (`lockCodedFields = true`) · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:6-9,22-23,66-76`
- **API ที่เรียก**:

| Method | Path จริง (base + path) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `API_URL` + `/triplesale-service/api/v1/prospects/{id}` | service เดิม | โหลดฟอร์ม (ถ้าไม่ได้ส่งก้อนมา) + โหลดก้อนล่าสุดก่อนบันทึก | `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:95-110,181` |
| PUT | `API_URL` + `/triplesale-service/api/v1/prospects/{id}` body ทั้งก้อน (96 คีย์) | service เดิม | บันทึก | `mobile/lib/api/services/prospect_api_service.dart:37` · `mobile/lib/models/prospect/prospect_full_models.dart:33-50,68-85` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - ส่งเฉพาะช่องที่เปลี่ยน ทับบนก้อนล่าสุดจาก server (กันทับของคนอื่น) · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:155-185`
  - ไม่มีอะไรเปลี่ยน → "ไม่มีข้อมูลที่เปลี่ยน" · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:169-171`
  - ชื่อ หรือ เบอร์ ถูกลบเป็นค่าว่าง → "กรุณากรอกชื่อ-สกุลและเบอร์โทร" · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:173-176`
  - วันที่แสดง `dd/MM/yyyy` ส่ง `yyyy-MM-dd` (parse strict ไม่ผ่าน = ส่งค่าตามที่พิมพ์) · `mobile/lib/modules/prospect_edit/controller/prospect_edit_controller.dart:113-123`
  - body: `senddoc*` → `sendDoc*` · `attachFile = downloadAttachFile` · `mobile/lib/models/prospect/prospect_full_models.dart:68-85`
  - บันทึกสำเร็จ → `updateTick++` (หน้ารายการ / รายละเอียด / โอกาสขายรีเฟรชเอง) · `mobile/lib/repositories/prospect_repository.dart:35-38`
- **mock vs live**: live
- **ข้อสังเกต**: ไม่มี version / optimistic lock · ใช้ PUT ทั้งก้อน (API ใหม่ใช้ PATCH + version)

#### โอกาสขาย — รายการ (`lib/modules/opportunity`)
- **Route / ไฟล์หลัก**: หน้าที่ 3 ใน PageView ของแท็บ "โอกาสขาย" · `mobile/lib/modules/opportunity/controller/opportunity_controller.dart` · `mobile/lib/modules/opportunity/widget/opportunity_widget.dart`
- **สิทธิ์ที่ต้องมี**: ฝั่ง server (403 → "ไม่มีสิทธิ์ดูข้อมูลโอกาสขาย") · `mobile/lib/repositories/opportunity_repository.dart:13,17-22`
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| AppBar | หัว "โอกาสขาย" + ปุ่มกรองพร้อมจำนวนตัวกรองที่ใช้ | `mobile/lib/modules/opportunity/widget/opportunity_widget.dart` |
| `_ProductSelector` | เลือกผลิตภัณฑ์ (movement type) · เปลี่ยนแล้วล้างกลุ่มขั้นตอน | `mobile/lib/modules/opportunity/controller/opportunity_controller.dart:79-85` |
| `_SummaryHeader` | Total / New / Success / Lost / Inactive / Active + HOT / WARM / COLD | `mobile/lib/models/opportunity/opportunity_models.dart:341-379` |
| รายการ | infinite scroll (GgwListView) · ว่าง = "ยังไม่มีโอกาสขาย" | `mobile/lib/modules/opportunity/widget/opportunity_widget.dart` |
| CardOpportunityWidget | การ์ดพับ / ขยาย · สีสถานะ · pill แท็ก · avatar ผู้มีสิทธิ์ (3 คน + "N+") | `mobile/lib/modules/opportunity/widget/card_opportunity_widget.dart:5-45,89-416` |
| OpportunityFilterSheet | ตัวกรองเต็มรูปแบบ | `mobile/lib/modules/opportunity/widget/opportunity_filter_sheet.dart` |

- **ผู้ใช้ทำอะไรได้**:
  - เลือกผลิตภัณฑ์ · กรอง · ล้างตัวกรอง · เลื่อนโหลดต่อ
  - แตะการ์ด → `/opportunity/detail` (argument = Opportunity) · `mobile/lib/modules/opportunity/controller/opportunity_controller.dart:74-75`
  - แตะ avatar ผู้มีสิทธิ์ → ดูรายชื่อ · `mobile/lib/modules/opportunity/widget/card_opportunity_widget.dart:335-416`
- **ตัวกรอง** (`mobile/lib/modules/opportunity/widget/opportunity_filter_sheet.dart`):
  - ค้นหาข้อความ (กด submit = ใช้)
  - สวิตช์ "แสดงที่ปิดแล้ว"
  - ช่วงวันที่ จาก–ถึง (จาก > ถึง = สลับให้) · `:119-145`
  - แท็ก (เลือกหลายอัน)
  - สถานะ: เปิดอยู่ = NEW / INACTIVE / HOT / WARM / COLD · ปิดแล้ว = SUCCESS / LOST
  - ทีมขาย · พนักงาน · จังหวัด → อำเภอ · กลุ่มขั้นตอน (เฉพาะใช้ workflow) → ขั้นตอน
  - picker มีช่องค้นหาเมื่อเกิน 8 รายการ + แถว "ทั้งหมด" · `:560-671`
  - ปุ่ม "ล้างค่า" / "กรอง"
- **API ที่เรียก** (ทั้งหมด `API_URL` + `/triplesale-service/api/v1`):

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/leads?movementTypeId&viewMode=list&activityGroupId&activityStepId&showClosed=false&dateRangeType&dateFrom&dateTo&tagIds&activeStatus&saleGroupId&employeeId&provinceId&districtId&sortBy=txdate_desc&page&perPage=20&search` | service เดิม | รายการ + สรุปสถานะ + กลุ่มขั้นตอน | `mobile/lib/api/services/opportunity_api_service.dart:23-43` · `mobile/lib/repositories/opportunity_repository.dart:52-79` |
| GET | `/leads?viewMode=board&perPage=1&movementTypeId&activityGroupId` | service เดิม | ดึงรายชื่อขั้นตอน (kanban) สำหรับตัวกรอง | `mobile/lib/api/services/opportunity_api_service.dart:47-54` · `mobile/lib/repositories/opportunity_repository.dart:138-143` |
| GET | `/master-data/movement-types/LD` | service เดิม | ผลิตภัณฑ์ | `mobile/lib/api/services/opportunity_api_service.dart:122` |
| GET | `/master-data/tags?key=` | service เดิม | แท็ก | `mobile/lib/api/services/opportunity_api_service.dart:127` |
| GET | `/master-data/sale-groups?page&pageSize=1000` | service เดิม | ทีมขาย | `mobile/lib/api/services/opportunity_api_service.dart:132` |
| GET | `/master-data/employees?pageSize=1000` | service เดิม | พนักงาน | `mobile/lib/api/services/opportunity_api_service.dart:138` |
| GET | `/master-data/provinces?pageSize=3000` | service เดิม | จังหวัด | `mobile/lib/api/services/opportunity_api_service.dart:144` |
| GET | `/master-data/districts?provinceId&pageSize=1000` | service เดิม | อำเภอ | `mobile/lib/api/services/opportunity_api_service.dart:150` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - จำนวนตัวกรองที่ใช้ (`activeCount`) · `mobile/lib/models/opportunity/opportunity_filter.dart:46-58`
  - ส่งช่วงวันที่เฉพาะเมื่อมีครบสองฝั่ง → `dateRangeType=custom` + `yyyy-MM-dd` · `mobile/lib/models/opportunity/opportunity_filter.dart:69-75`
  - `tagIds` ต่อด้วย `,` · `mobile/lib/models/opportunity/opportunity_filter.dart:78`
  - `activityGroupId = groupId ?? (stepId == null ? 0 : null)` · `mobile/lib/models/opportunity/opportunity_filter.dart:82`
  - เปลี่ยนผลิตภัณฑ์ที่ไม่ใช้ workflow → ตัดตัวกรองกลุ่ม / ขั้นตอนทิ้ง (`withoutWorkflow`) · `mobile/lib/models/opportunity/opportunity_filter.dart:85-96`
  - โหลดหน้าที่ตอบช้ากว่าคำขอใหม่ = ทิ้งผล · หน้า 1 ตั้งค่าสรุป / กลุ่ม / ผลิตภัณฑ์ที่ server เลือก · `mobile/lib/modules/opportunity/controller/opportunity_controller.dart:161-194`
  - มีหน้าถัดไปไหม (`toPage`) · `mobile/lib/models/opportunity/opportunity_models.dart:603-620`
  - มูลค่า `NumberFormat('#,##0.##')` + ` THB` · `mobile/lib/models/opportunity/opportunity_models.dart:33-34`
  - ป้ายสถานะ · `mobile/lib/models/opportunity/opportunity_models.dart:27-31`
  - `forwardStatus` แยกด้วย ` - ` เป็นกลุ่ม / ขั้นตอน · `mobile/lib/models/opportunity/opportunity_models.dart:194-205`
  - ทีม · ที่อยู่ (ต่างประเทศ = ชื่อประเทศ · ไทย = "จังหวัด, อำเภอ") · วันที่แก้ล่าสุด `dd/MM/yyyy` · `mobile/lib/models/opportunity/opportunity_models.dart:234-272`
  - สี pill แท็ก: พื้นหลัง alpha 51 (20%) · ตัวอักษรปรับ lightness ≤ 0.32 · `mobile/lib/modules/opportunity/widget/card_opportunity_widget.dart:41-45`
  - master โหลด 4 ชุดพร้อมกัน · `mobile/lib/modules/opportunity/controller/opportunity_controller.dart:105-127`
- **โมเดล response**: `OpportunityListResp` = `id(productId), usesWorkflowStep, wfStepSummary, statusSummary, leads{items, meta}` · `mobile/lib/models/opportunity/opportunity_models.dart`
- **สิทธิ์ / role ที่เช็กในหน้า**: ไม่มี
- **mock vs live**: live
- **หน้า JSF เดิมที่ตรงกัน**: `lead.face` (แท็บ List, `GET /leads?viewMode=list`) · `mobile/lib/repositories/opportunity_repository.dart:5`
- **ข้อสังเกต**: master ใช้ `pageSize` 1000 / 3000 แบบดึงทีเดียว · ไม่มี sort ให้เลือก (ฝังเป็น `txdate_desc`)

#### โอกาสขาย — รายละเอียด (`lib/modules/opportunity_detail`)
- **Route / ไฟล์หลัก**: `/opportunity/detail` + `/opportunity/detail/section` · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart` · `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart` · `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart`
- **สิทธิ์ที่ต้องมี**: ฝั่ง server · การบันทึกการติดต่อใช้ `permissions.canAddContactActivity` จาก server · `mobile/lib/models/opportunity/opportunity_detail_models.dart:602,705-707`
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ส่วนหัว | avatar · ชื่อ · รหัสลูกค้า · ที่อยู่ · ป้ายสถานะ (แตะเปลี่ยน) · แท็ก · "เพิ่ม/แก้ไข Tag" · เป้าหมายในเดือน (เดือน + ปี) · มูลค่าดีล · เบอร์ · ติดต่อครั้งแรก · ทีมขาย · ผู้รับผิดชอบ · ผู้มีสิทธิ์เข้าถึง | `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:59-213` |
| ความคืบหน้ากลุ่มขั้นตอน | "ขั้นที่ i/n" + แถบ 1 ช่องต่อกลุ่ม + ขั้นตอนปัจจุบัน (ซ่อนถ้าไม่ใช้ workflow) | `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:415-477` |
| ตารางนัดหมาย / ตารางงาน | อ่านอย่างเดียวจาก `appointmentList` / `taskList` | `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:35-44,505-519` |
| เมนู 6 ปุ่ม | ข้อมูลติดต่อ / ข้อมูลหลัก / ข้อมูลเพิ่มเติม / เอกสารประกอบ / เอกสารงานขาย / ประวัติการติดต่อ (มีจำนวน) | `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:5-17,162-178` |
| ข้อมูลติดต่อ › ความต้องการ | แก้ข้อความความต้องการ + ปุ่มบันทึก · รายการผลิตภัณฑ์ (อ่านอย่างเดียว) | `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:119-149` |
| ข้อมูลติดต่อ › รายละเอียดติดต่อ | เลือกช่องทาง 8 แบบ + ขั้นตอน + ข้อความ → บันทึกการติดต่อ | `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:153-268` |
| ข้อมูลหลัก | เปิดหน้า `/prospect/detail` หัวเรื่อง "ข้อมูลหลัก" ไม่มีปุ่มสร้าง Lead | `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:162-176` |
| ข้อมูลเพิ่มเติม | 7 แท็บย่อย CS / PLS / LS / LE / CRM / ข้อมูลเพิ่มเติม / แบบสำรวจความพึงพอใจ → หัวข้อ → ฟอร์ม · ปุ่มบันทึกล่างจอ | `mobile/lib/modules/opportunity_detail/model/extra_info.dart:65-110` · `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:32-37,59-64` |
| เอกสารประกอบ | รายการไฟล์ · เปิด · อัปโหลดรูป (กล้อง / คลังภาพ) · ลบ | `mobile/lib/modules/opportunity_detail/controller/opportunity_docs_controller.dart` · `mobile/lib/modules/opportunity_detail/view/opportunity_docs_section.dart:57-139` |
| เอกสารงานขาย | รายการไฟล์แนบของใบรับเงิน (RV) · แตะเปิดไฟล์ (ดูอย่างเดียว) | `mobile/lib/modules/opportunity_detail/controller/opportunity_sale_docs_controller.dart` |
| ประวัติการติดต่อ | จัดกลุ่มตามกลุ่มขั้นตอน → ขั้นตอน · เนื้อหา · เวลาอ้างอิง · เวลาบันทึก · ผู้บันทึก · ปุ่มกรองบน AppBar | `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:273-377` · `mobile/lib/modules/opportunity_detail/widget/history_filter_sheet.dart` |

- **ผู้ใช้ทำอะไรได้**:
  - เปลี่ยนสถานะ HOT / WARM / COLD / INACTIVE / NEW · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:37,249-252`
  - เปลี่ยนเดือน / ปีเป้าหมาย · `:254-262`
  - แก้มูลค่าดีล (bottom sheet กรอกบาท) · `:264-267` · `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:205-212,320-341`
  - แก้ความต้องการ · `:269-272`
  - แก้แท็ก (ติ๊กหลายอัน ทับชุดเดิม) · `:276-293`
  - บันทึกการติดต่อ (ช่องทาง + ขั้นตอน + ข้อความ) · `:295-311`
  - แก้ข้อมูลเพิ่มเติม (ฟอร์มยาว) · `mobile/lib/modules/opportunity_detail/controller/opportunity_extra_controller.dart:76-106`
  - อัปโหลด / เปิด / ลบ เอกสารประกอบ · `mobile/lib/modules/opportunity_detail/controller/opportunity_docs_controller.dart:48-148`
  - เปิดไฟล์เอกสารงานขาย · `mobile/lib/modules/opportunity_detail/controller/opportunity_sale_docs_controller.dart:44-50`
  - กรองประวัติการติดต่อ (ฝั่งแอป) · ดึงลงรีเฟรชทุกหน้า
- **API ที่เรียก** (ทั้งหมด `API_URL` + `/triplesale-service/api/v1`):

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/leads/{id}?activityGroupId=` | service เดิม | รายละเอียดโอกาสขาย | `mobile/lib/api/services/opportunity_api_service.dart:60` · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:204-236` |
| GET | `/leads/{id}/activity-groups` | service เดิม | กลุ่มขั้นตอน (ล้ม = ไม่แสดงแถบ) | `mobile/lib/api/services/opportunity_api_service.dart:67` |
| GET | `/leads/{id}/activity-steps?activityGroupId=` | service เดิม | ขั้นตอนในกลุ่ม (กล่องบันทึก + ตัวกรองประวัติ) | `mobile/lib/api/services/opportunity_api_service.dart:72` |
| PATCH | `/leads/active-status` body `{leadId, activeStatus}` (ตัวเล็ก) | service เดิม | เปลี่ยนสถานะ | `mobile/lib/api/services/opportunity_api_service.dart:92` · `mobile/lib/repositories/opportunity_repository.dart:111-113` |
| PATCH | `/leads/target-month` body `{leadId, month}` | service เดิม | เดือนเป้าหมาย | `mobile/lib/api/services/opportunity_api_service.dart:86` · `mobile/lib/repositories/opportunity_repository.dart:102` |
| PATCH | `/leads/target-year` body `{leadId, yearCode}` (string) | service เดิม | ปีเป้าหมาย | `mobile/lib/api/services/opportunity_api_service.dart:89` · `mobile/lib/repositories/opportunity_repository.dart:106` |
| PATCH | `/leads/amount` body `{leadId, amount}` | service เดิม | มูลค่าดีล | `mobile/lib/api/services/opportunity_api_service.dart:83` · `mobile/lib/repositories/opportunity_repository.dart:98` |
| PATCH | `/leads/demand` body `{leadId, demand}` | service เดิม | ความต้องการ | `mobile/lib/api/services/opportunity_api_service.dart:80` · `mobile/lib/repositories/opportunity_repository.dart:95` |
| PUT | `/leads/{id}/tags` body `{tagIds}` | service เดิม | แท็ก | `mobile/lib/api/services/opportunity_api_service.dart:96` |
| POST | `/leads/{id}/contact-activities` body `{channel, content, procedureGroupId, procedureId, workRecordDate}` → 201 | service เดิม | บันทึกการติดต่อ | `mobile/lib/api/services/opportunity_api_service.dart:103` · `mobile/lib/models/opportunity/opportunity_req.dart:72-96` |
| GET | `/master-data/tags?key=` | service เดิม | ตัวเลือกแท็ก (โหลดครั้งแรกที่กด) | `mobile/lib/api/services/opportunity_api_service.dart:127` |
| GET | `/master-data/employees?pageSize=1000` | service เดิม | ตัวเลือกผู้รับผิดชอบในตัวกรองประวัติ | `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:185-190` |
| GET | `/prospects/{id}` | service เดิม | ข้อมูลเพิ่มเติม (`sunProspectInfo` + `satisfaction`) | `mobile/lib/api/services/prospect_api_service.dart:45` · `mobile/lib/modules/opportunity_detail/controller/opportunity_extra_controller.dart:52-74` |
| PUT | `/prospects/{id}/extra-info` body `{sunProspectInfo, satisfaction}` ทั้งก้อน | service เดิม | บันทึกข้อมูลเพิ่มเติม | `mobile/lib/api/services/prospect_api_service.dart:75` · `mobile/lib/repositories/prospect_repository.dart:47-58` |
| GET | `/prospects/{id}/attachments` | service เดิม | รายการเอกสารประกอบ | `mobile/lib/api/services/prospect_api_service.dart:49` |
| POST | `/prospects/{id}/attachments` body `{attachFileTypeCode: DOC, fileName, description=fileName, fileContentBase64}` → 201 | service เดิม | อัปโหลดรูปทีละไฟล์ | `mobile/lib/api/services/prospect_api_service.dart:59` · `mobile/lib/repositories/prospect_repository.dart:66-82` |
| DELETE | `/prospects/{id}/attachments/{docNo}` | service เดิม | ลบเอกสาร (path อนุมานจากเว็บ ไม่เคยเห็นใน log) (ยังไม่ยืนยัน) | `mobile/lib/api/services/prospect_api_service.dart:67` · `mobile/lib/repositories/prospect_repository.dart:87` |
| GET | `/rv/attachments?prospectId=` | service เดิม | เอกสารงานขาย (ไฟล์แนบใบรับเงิน) · ตอบ 500 บางครั้ง | `mobile/lib/api/services/prospect_api_service.dart:53` · `mobile/lib/modules/opportunity_detail/controller/opportunity_sale_docs_controller.dart:36` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - ส่วนหัวใช้ข้อมูลการ์ดที่กดเข้ามาก่อน แล้วแทนด้วยข้อมูล server · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:108-140`
  - `usesWorkflow = summary.usesWorkflowStep ?? detail.usesWorkflowStep ?? true` · `:126-129`
  - ตัวเลือกปี = `(ปีเป้าหมายถ้าน้อยกว่าปีนี้ ไม่งั้นปีนี้) - 1` ถึง `ปีนี้ + 2` (เว็บใช้ fiscal-years แต่แอปไม่รู้ path) · `:144-149`
  - ปุ่มบันทึกความต้องการกดได้เมื่อข้อความ (trim) ต่างจากเดิม · `:152`
  - บันทึกการติดต่อได้เมื่อข้อความไม่ว่าง และ (ไม่มีรายการขั้นตอน หรือ เลือกขั้นตอนแล้ว) · `:154-156`
  - ขั้นตอนเริ่มต้น = ขั้นตอนปัจจุบันถ้าอยู่ในรายการ · `:228-230`
  - `procedureGroupId` = กลุ่มปัจจุบัน (0 = ไม่ส่ง) · `:298-306`
  - `workRecordDate` = เวลาเครื่อง `yyyy-MM-ddTHH:mm:ss` · `mobile/lib/models/opportunity/opportunity_req.dart:72-96`
  - ช่องทาง (ป้าย → ค่า API): Note → `Manual` · บันทึกโทรเข้า → `Call In` · บันทึกโทรออก → `Call Out` · LINE → `Line` · Facebook · WhatsApp · ส่งอีเมล → `Email` · ข้อความ SMS → `SMS` · `mobile/lib/models/opportunity/opportunity_req.dart:54-68`
  - ค่าเดิมเท่ากับค่าใหม่ = ไม่ยิง API (สถานะ / เดือน / ปี / มูลค่า / แท็ก) · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:249-293`
  - บันทึกทุกครั้ง → โหลดใหม่ทั้งหน้า → snackbar "บันทึกเรียบร้อย" · ล้ม = dialog พร้อม message จาก server · `:314-329` · `mobile/lib/repositories/opportunity_repository.dart:25-33`
  - มูลค่าดีล: ตัด `,` แล้ว `double.tryParse` · ว่าง / ติดลบ / อ่านไม่ได้ = "กรุณากรอกจำนวนเงิน" · ไม่มีเพดานสูงสุด · `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:333-341`
  - แสดงมูลค่า `#,##0.## THB` · `mobile/lib/models/opportunity/opportunity_detail_models.dart:716`
  - เดือนแสดงชื่อเดือนไทย · `mobile/lib/models/opportunity/opportunity_detail_models.dart:14-27,721-731`
  - วันที่ `_dmy` (มี / ไม่มีเวลา) · `mobile/lib/models/opportunity/opportunity_detail_models.dart:31-36,196-199`
  - ที่อยู่ปัจจุบันมีลำดับสำรอง · `mobile/lib/models/opportunity/opportunity_detail_models.dart:746-757`
  - ตัวกรองประวัติ (ฝั่งแอป): กลุ่มขั้นตอน AND ขั้นตอน AND ผู้รับผิดชอบ AND ช่องทาง (ช่องทางเป็น OR · เลือกครบทุกช่องทาง = ไม่กรอง) · ช่องทาง: facebook, line, whatsapp, email, manual(Note), callin, callout, sms, forward · เทียบด้วยตัวเล็กและตัดอักขระที่ไม่ใช่ตัวอักษร / ตัวเลข · `mobile/lib/models/opportunity/opportunity_history_filter.dart:26-84`
  - เอกสารประกอบ: อัปโหลดได้เฉพาะรูป · กล้อง 1 รูป / คลังภาพหลายรูป · `imageQuality: 85`, `maxWidth: 2048` · อัปโหลดทีละไฟล์แล้วนับสำเร็จ / ล้ม · `mobile/lib/modules/opportunity_detail/controller/opportunity_docs_controller.dart:57-107`
  - ลบเอกสารได้เมื่อมี `detailOrderNo > 0` (ไม่มี = "ลบที่เว็บได้") + dialog ยืนยัน · `:110-131`
  - ชนิดไฟล์รูปดูจากนามสกุล · `mobile/lib/models/prospect/prospect_attachment_models.dart:12`
  - ข้อมูลเพิ่มเติม: เก็บเฉพาะช่องที่แก้ · ก่อนบันทึกโหลดก้อนล่าสุดแล้วทับเฉพาะช่องที่แก้ (`rebasedOn`) · ตัด `id`, `code` ออกจาก payload · `mobile/lib/modules/opportunity_detail/controller/opportunity_extra_controller.dart:76-106` · `mobile/lib/modules/opportunity_detail/model/extra_info.dart:851-883`
  - ข้อมูลเพิ่มเติม: ช่องตัวเลขเปิดแป้นตัวเลข แต่ **ไม่ตรวจรูปแบบ** · ช่องวันที่เลือกปี 2000–2100 (ขยายให้ครอบค่าเดิม) · `mobile/lib/modules/opportunity_detail/view/opportunity_extra_section.dart:339-370`
  - ฟอร์มข้อมูลเพิ่มเติม (ช่อง + ตัวเลือก) ฝังในโค้ดตาม dropdown ของเว็บ เช่น CS: วันที่วิจัย, ประเภทการกู้, ประเภททรัพย์, วงเงินกู้ที่ต้องการ, ผู้กู้หลัก / ผู้กู้ร่วม (อายุ, เพศ, รายได้, เอกสาร) · PLS · LS · LE · CRM · แบบสำรวจ (`satisfaction.*`) · `mobile/lib/modules/opportunity_detail/model/extra_info.dart:114-760` · `mobile/lib/modules/opportunity_detail/model/extra_info_extra2.dart:242`
- **สิทธิ์ / role ที่เช็กในหน้า**:
  - `canAddContactActivity = false` → "ไม่มีสิทธิ์บันทึกการติดต่อของโอกาสขายนี้" · `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:163-165`
  - 401 / 403 ตอนบันทึก → "ไม่มีสิทธิ์แก้ไขโอกาสขายนี้" · `mobile/lib/repositories/opportunity_repository.dart:14,25-26`
  - ช่องอื่นแก้ได้ทุกคน ให้ server ตัดสิน (ไม่มีการซ่อนปุ่มตามสิทธิ์)
- **mock vs live**: live ทั้งหมด · แท็บข้อมูลเพิ่มเติมที่ยังไม่มีข้อกำหนดช่อง = "ยังไม่รองรับในแอป ดูและแก้ไขได้ที่เว็บ" · `mobile/lib/modules/opportunity_detail/view/opportunity_extra_section.dart:112`
- **หน้า JSF เดิมที่ตรงกัน**: `lead_detail.face` (ชื่อป้ายตาม `label.ld2.*`) · `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:7-9` · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:3,29` · เอกสารงานขายบนเว็บเปิดผ่าน `/rvreport` · `mobile/lib/modules/opportunity_detail/controller/opportunity_sale_docs_controller.dart:7-8`
- **ข้อสังเกต / ยังไม่ยืนยัน**:
  - ทุกการแก้ = 1 request + โหลดใหม่ 2-3 request
  - ไม่มี version / กันแก้ชน
  - เปิดไฟล์ด้วยแอปภายนอก / เบราว์เซอร์ (`launchUrl` externalApplication) · `mobile/lib/modules/opportunity_detail/widget/detail_widgets.dart:21-22` · ลิงก์ไฟล์เป็น URL ของที่เก็บไฟล์โดยตรง (ยังไม่ยืนยัน: ไม่ได้ดู response จริง)
  - ดึงลงในหน้าเอกสาร = โหลดรายละเอียดโอกาสขายใหม่ ไม่ใช่รายการเอกสาร (ยังไม่ยืนยัน) · `mobile/lib/modules/opportunity_detail/view/opportunity_section_page.dart:40-41`
  - ตัวเลือกปีไม่ได้มาจาก fiscal-years

#### แชท (`lib/modules/chat`)
- **Route / ไฟล์หลัก**: แท็บ 2 ใน `/main` + `/chat/room` · `mobile/lib/modules/chat/controller/chat_controller.dart` · `mobile/lib/modules/chat/controller/chat_room_controller.dart` · `mobile/lib/repositories/chat_repository.dart`
- **สิทธิ์ที่ต้องมี** (เข้าหน้า): `MODULE_CHATBOX` และ (`Chat_Assigner_View` หรือ `Chat_Social_Admin_View`) · super admin ผ่านทุกด่าน · `mobile/lib/repositories/chat_repository.dart:29-40` · `mobile/lib/models/chat/chat_models.dart:628-632` · `mobile/lib/services/auth_session_service.dart:118-138`
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| ChatPage | รายการห้อง LINE / Facebook / Instagram รวมกัน · ช่องค้นหา "ค้นหาชื่อหรือข้อความ" · ตัวกรอง ทั้งหมด / ยังไม่อ่าน / ดาวของฉัน · เรียง ล่าสุด / ยังไม่อ่านขึ้นก่อน / ดาวขึ้นก่อน / ทีม · ดึงลงรีเฟรช · "โหลดเพิ่มเติม" | `mobile/lib/modules/chat/view/chat_page.dart:30-257` · `mobile/lib/modules/chat/controller/chat_controller.dart:9-25` |
| เลือกขอบเขต | ทั้งหมด / ทั้งช่องทาง / บัญชีเดียว (LINE OA, เพจ, IG) พร้อมจำนวนห้อง · บัญชีไม่มีห้อง = แสดง QR + ID กลางจอ | `mobile/lib/modules/chat/view/chat_page.dart:275,492-521` |
| ChatRoomPage | ข้อความ (ข้อความ / รูป / สติกเกอร์ / วิดีโอ / เสียง / ไฟล์ / ตำแหน่ง) · ตอบกลับ · คัดลอก · ติดดาว · สวิตช์บอท · ข้อมูลลูกค้า | `mobile/lib/modules/chat/view/chat_room_page.dart:28-57,506-521` |
| แผงเครื่องมือ (+) | สติกเกอร์ / กล้อง / รูปภาพ / วิดีโอ / โน้ตภายใน ↔ ตอบกลับ / ข้อมูลลูกค้า / ตำแหน่ง | `mobile/lib/modules/chat/view/chat_room_page.dart:568-599` |
| ข้อความสำเร็จรูป | ของสาขาที่ห้องสังกัด · แตะ = ส่งทันที | `mobile/lib/modules/chat/view/chat_room_page.dart:1316` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:423-461` |
| ข้อมูลลูกค้า | ช่องทาง + บัญชี · ชื่อโปรไฟล์ · รหัสลูกค้า · เบอร์ · อีเมล · สถานะ (ปิดเคส / กำลังดำเนินการ) · หมายเหตุ · การ์ด QR เพิ่มเพื่อน | `mobile/lib/modules/chat/view/chat_room_page.dart:844-919` |
| แก้ชื่อโปรไฟล์ | เฉพาะห้องที่ยังไม่ผูกลูกค้า · คืนชื่อจากผู้ให้บริการได้ | `mobile/lib/modules/chat/view/chat_room_page.dart:1151-1214` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:324-372` |

- **ผู้ใช้ทำอะไรได้**:
  - ค้นหา / กรอง / เรียง / เลือกบัญชี · ติดดาว (เปลี่ยนจอก่อน ล้มแล้วคืนค่า) · `mobile/lib/modules/chat/controller/chat_controller.dart:303-320`
  - เปิดห้อง → ถือว่าอ่าน (PATCH read) · `mobile/lib/modules/chat/controller/chat_room_controller.dart:62-77`
  - ส่งข้อความ (optimistic + `clientMessageId` กันซ้ำ) · LINE emoji (sticon) · ตอบกลับข้อความ · `:172-250,408-509`
  - โน้ตภายใน (ลูกค้าไม่เห็น · ส่งรูปไม่ได้) · `:558-562`
  - ส่งรูป (อัปโหลดก่อน) · วิดีโอ ≤ 10 MB · สติกเกอร์ LINE · Facebook / IG ส่งอีโมจิเป็นรูป · `:253-301,512-556,649-672`
  - ส่งตำแหน่งปัจจุบัน (GPS) + ชื่อสถานที่ / ที่อยู่ · `:273-301`
  - เปิด / ปิด / ตามเพจ บอทของห้อง (เฉพาะผู้มีสิทธิ์บอท) · `:615-647`
  - เลื่อนไปข้อความต้นทางของการตอบ (โหลดย้อนสูงสุด 40 รอบ) · `:380-405`
  - คัดลอกข้อความ / ID บัญชี · เปิดลิงก์เพิ่มเพื่อน LINE · `mobile/lib/modules/chat/view/chat_room_page.dart:521` · `mobile/lib/modules/chat/widget/chat_widgets.dart:736-744,1003`
- **API ที่เรียก** (ทั้งหมด `CHAT_API_URL` + path):

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/api/v1/conversations?page&perPage=20&platform&pageId&q&unread&starred&sort` | triplesale-chat | รายการห้อง | `mobile/lib/api/services/chat_api_service.dart:18` · `mobile/lib/repositories/chat_repository.dart:48-85` |
| GET | `/api/v1/conversations/channels?platform=` | triplesale-chat | บัญชีต่อช่องทาง + จำนวนยังไม่อ่าน | `mobile/lib/api/services/chat_api_service.dart:32` · `mobile/lib/repositories/chat_repository.dart:88-107` |
| GET | `/api/v1/conversations/{id}/messages?page&perPage=20` | triplesale-chat | ข้อความ (กลับลำดับเป็นเก่า → ใหม่) | `mobile/lib/api/services/chat_api_service.dart:38` · `mobile/lib/repositories/chat_repository.dart:111-122` |
| POST | `/api/v1/conversations/{id}/messages` body `{message, msgType, attachments(JSON string), clientMessageId, internalNote, replyToMessageId}` | triplesale-chat | ส่งข้อความ / สติกเกอร์ / ตำแหน่ง / โน้ต / รูป / วิดีโอ | `mobile/lib/api/services/chat_api_service.dart:46` · `mobile/lib/repositories/chat_repository.dart:174-278` |
| GET | `/api/v1/conversations/{id}/quick-messages` | triplesale-chat | ข้อความสำเร็จรูป (cache 1 นาที) | `mobile/lib/api/services/chat_api_service.dart:54` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:428` |
| PATCH | `/api/v1/conversations/{id}/read` | triplesale-chat | อ่านแล้ว (กันยิงซ้ำภายใน 1 วินาที) | `mobile/lib/api/services/chat_api_service.dart:57` · `mobile/lib/modules/chat/controller/chat_controller.dart:108-113` |
| PATCH | `/api/v1/conversations/{id}/profile-name` (409 = ผูกลูกค้าแล้ว) | triplesale-chat | แก้ชื่อโปรไฟล์ | `mobile/lib/api/services/chat_api_service.dart:61` |
| DELETE | `/api/v1/conversations/{id}/profile-name` | triplesale-chat | คืนชื่อจากผู้ให้บริการ | `mobile/lib/api/services/chat_api_service.dart:68` |
| GET | `/api/v1/chatbot/conversations/{id}` | triplesale-chat | สถานะบอทของห้อง | `mobile/lib/api/services/chat_api_service.dart:72` |
| PATCH | `/api/v1/chatbot/conversations/{id}` body `{enabled}` (true / false / null = ตามเพจ) | triplesale-chat | ตั้งบอท | `mobile/lib/api/services/chat_api_service.dart:76` |
| PATCH | `/api/v1/conversations/{id}/star?starred=` | triplesale-chat | ติดดาว | `mobile/lib/api/services/chat_api_service.dart:83` |
| POST | `/api/v1/uploads` multipart `file` | triplesale-chat | อัปโหลดรูป / วิดีโอ | `mobile/lib/api/services/chat_api_service.dart:90-92` · `mobile/lib/repositories/chat_repository.dart:230-253` |
| GET | `/api/v1/messages/{id}/content` (แนบ token) | triplesale-chat | รูป / ไฟล์จาก LINE ที่ backend proxy | `mobile/lib/models/chat/chat_models.dart:653-654` |
| GET | `/files/{filename}` | triplesale-chat | ไฟล์ที่อัปโหลดเอง | `mobile/lib/models/chat/chat_models.dart:657-663` |
| Socket.IO | `SOCKET_URL` path `<path>/socket.io` · websocket เท่านั้น · header Bearer + `auth.token` · รับ `message:new`, `conversation:update`, `socket:error` · ส่ง `conversation:join` | triplesale-chat | realtime | `mobile/lib/services/chat_socket_service.dart:46-88` |
| ภายนอก | `stickershop.line-scdn.net` (สติกเกอร์ / sticon) · `qr-official.line.me` (รูป QR) · `line.me/R/ti/p/` (ลิงก์เพิ่มเพื่อน) | LINE | แสดงผล | `mobile/lib/models/chat/chat_models.dart:451-458,666-671` |

- **การคำนวณ / ตรวจค่าฝั่ง client**:
  - socket ต่อไม่ได้ → poll ทุก 8 วินาที (หยุดเองเมื่อ socket กลับมา) · `mobile/lib/modules/chat/controller/chat_controller.dart:61-65,218-228`
  - ค้นหา debounce 400 ms · `:90`
  - มีหน้าถัดไป: อ่าน `meta.totalPages/page` จาก header ไม่มีก็ใช้ `จำนวน >= perPage` · `mobile/lib/repositories/chat_repository.dart:75-85`
  - เรียง: ล่าสุด = เวลาข้อความล่าสุด · ยังไม่อ่าน / ดาว ขึ้นก่อนแล้วตามด้วยล่าสุด · `mobile/lib/modules/chat/controller/chat_controller.dart:279-300`
  - จำนวนยังไม่อ่านต่อขอบเขต: ใช้ยอดจาก `/conversations/channels` · ไม่มีก็รวมจากที่โหลดมา · `:328-337` · ขอยอดใหม่หลังเหตุการณ์ 2 วินาที · `:340-343`
  - ข้อความใหม่จาก socket: ถ้ากำลังดูห้องอยู่ (แอปอยู่หน้าจอ) = อ่านทันที · ไม่งั้น `unread++` · บอท / แอดมินตอบ ไม่นับ · `:541-562`
  - กลับเข้าแอป → ต่อ socket + poll 1 รอบ + อ่านห้องที่เปิดค้าง · `:132-147`
  - `clientMessageId = 'mobile-<ms>-<สุ่ม 0-999>'` · `mobile/lib/repositories/chat_repository.dart:297`
  - ไฟล์ ≤ 10 MB (ตามคอมเมนต์เว็บ) · `mobile/lib/repositories/chat_repository.dart:233-253`
  - เติมรายการ / ข้อความอัตโนมัติจนเลื่อนได้ (จำกัด 10 รอบ) · `mobile/lib/modules/chat/controller/chat_controller.dart:439-452` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:153-170`
  - แก้ชื่อได้เมื่อ `canReply` และห้องยังไม่ผูกลูกค้า · `mobile/lib/modules/chat/controller/chat_room_controller.dart:324-328`
- **สิทธิ์ / role ที่เช็กในหน้า** (`mobile/lib/repositories/chat_repository.dart:29-40` · `mobile/lib/models/chat/chat_models.dart:628-632`):

| ทำอะไร | role ที่ต้องมี |
|---|---|
| เข้าเมนูแชท | `MODULE_CHATBOX` + (`Chat_Assigner_View` หรือ `Chat_Social_Admin_View`) |
| ตอบ / โน้ต / ส่งรูป / ตอบกลับ / แก้ชื่อ | + `Chat_Reply` |
| สวิตช์บอท | + `Chat_AI_Chat_Bot` |
| ทุกอย่าง | super admin (`super_admin`, `superadmin`, `super admin`, `role_super_admin`, `super_super_crm`) |

  - backend แชทไม่เช็ก role แอปต้องเช็กเอง · role มาจาก `/me/roles` ตอน login ได้สิทธิ์ใหม่ต้อง login ใหม่ · `mobile/SETUP.md:236`
  - 401 / 403 → "ไม่มีสิทธิ์ใช้งานระบบแชท" · อื่น ๆ → "เชื่อมต่อระบบแชทไม่ได้..." · `mobile/lib/repositories/chat_repository.dart:314-332`
- **mock vs live**: live ทั้งหมด
- **หน้า JSF เดิมที่ตรงกัน**: `pages/chatbot.xhtml` ของ `triple_sale_main` (`mapConv()`, `mapMsg()`, `cbSend()` ฯลฯ) · `mobile/lib/models/chat/chat_models.dart:1-2` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:7` · `ChatApiProxy` / `ChatSocketProxy` · `mobile/SETUP.md:235-236`
- **ข้อสังเกต / ยังไม่ยืนยัน**:
  - `SETUP.md` บอกว่ายังไม่ทำ สติกเกอร์ / วิดีโอ / ตำแหน่ง / บอท แต่โค้ดตอนนี้ทำแล้ว = เอกสารตกรุ่น · `mobile/SETUP.md:238`
  - ยังไม่ทำ: ผูก / สร้าง / แก้ข้อมูลลูกค้าจากแชท · Analytics AI · `mobile/SETUP.md:238`
  - Dev / UAT ใช้ `http://` IP ภายใน (cleartext) · Android ต้องเปิด cleartext ถึงจะต่อได้ (ไม่พบใน manifest · ยังไม่ยืนยัน) · `mobile/android/app/src/main/AndroidManifest.xml:7`

#### เช็คอิน (`lib/modules/check_in` + `check_in_create` + `check_in_create_new_customer` + `check_in_detail` + `check_out_detail` + `check_location_datail`)
- **Route / ไฟล์หลัก**: แท็บ 3 · `/check_in/create` · `/check_in/create/new_customer` · `/check_in/detail` · `/check_out/detail` · `/check_location/detail`
- **สิทธิ์ที่ต้องมี**: ไม่มี
- **หน้าจอ / ส่วนประกอบ**:

| หน้าจอ/คอมโพเนนต์ | ทำอะไร | ไฟล์ |
|---|---|---|
| CheckInPage | ค้นหาลูกค้า · รายการรอเช็คอิน (การ์ด 3 ใบเดิมทุกครั้ง) · ปุ่ม + → "เพิ่มรายการเช็คอินใหม่" / "สร้างจากแผนเดินตลาด" (รายชื่อแผนฝังในโค้ด) · ปุ่ม "ดูแผนที่" `onPressed: () {}` | `mobile/lib/modules/check_in/view/check_in_page.dart:29-261` · `mobile/lib/modules/check_in/controller/check_in_controller.dart:33-50` |
| CardCheckInWidget | วันที่กำหนด (ฝัง) · ปุ่ม ดูตำแหน่ง / เช็คอิน / เช็คเอาท์ · ชื่อร้าน `<ชื่อร้าน>` + ชื่อแผนฝังในโค้ด | `mobile/lib/modules/check_in/widget/card_check_in_widget.dart:13-212` |
| CheckInCreate | ฟอร์ม ลูกค้า (ค้นหา) · ช่องทางติดต่อ · เบอร์ · อีเมล · Facebook · LINE · ข้อความ · ปุ่ม "เพิ่มไปยังรอเช็คอิน" / "ดำเนินการต่อ" | `mobile/lib/modules/check_in_create/view/check_in_create_page.dart:17-44` · `mobile/lib/modules/check_in_create/widget/check_in_form_widget.dart:40-187` |
| CheckInCreateNewCustomer | ชื่อลูกค้า · เบอร์ · เวลาสะดวก · แหล่งที่มา / สาขา / ผู้รับผิดชอบ / พนักงานขาย (`onTap: () {}`) · ค่าเริ่มเป็น `<สาขา>` / `<ชื่อ>` ฝังในโค้ด | `mobile/lib/modules/check_in_create_new_customer/view/check_in_create_new_customer_page.dart:18-165` · `mobile/lib/modules/check_in_create_new_customer/controller/check_in_create_new_customer_controller.dart:11-15` |
| CheckLocationDetail | Google Map ตำแหน่งปัจจุบัน (zoom 19) · เวลาเช็คอิน / เช็คเอาท์ · "เพิ่มรูปถ่าย" (กล้องหลัง) | `mobile/lib/modules/check_location_datail/controller/check_location_datail_controller.dart:25-111` · `mobile/lib/modules/check_location_datail/view/check_location_datail_page.dart:27-289` |
| CheckOutDetail | ความสนใจลูกค้า สนใจมาก / สนใจ / ไม่สนใจ / สนใจแต่ไม่ใช่ตอนนี้ · "เปิดส่งต่องาน" · ช่อง "ระบุ" (`onTap: () {}`) · ค่าฝัง `<ชื่อ>` | `mobile/lib/modules/check_out_detail/view/check_out_detail_page.dart:18-208` · `mobile/lib/modules/check_out_detail/controller/check_out_detail_controller.dart:18-22` |
| CheckInDetail | ข้อมูลลูกค้า + ปุ่มเช็คอิน → แผนที่ | `mobile/lib/modules/check_in_detail/view/check_in_detail_page.dart:16-26` |

- **ผู้ใช้ทำอะไรได้**: กดผ่านหน้าต่าง ๆ ได้ · ถ่ายรูปได้สูงสุด 8 รูป (เกิน 7 แล้วกดเพิ่ม = เตือน `max_image`) · `mobile/lib/modules/check_location_datail/controller/check_location_datail_controller.dart:79-107`
- **API ที่เรียก**: **ไม่มี** · รูปเก็บในหน่วยความจำ ไม่อัปโหลด
- **การคำนวณ**: ขอสิทธิ์ตำแหน่ง → `getCurrentPosition(high)` · `mobile/lib/modules/check_location_datail/controller/check_location_datail_controller.dart:36-77`
- **mock vs live**: **mock ทั้งชุด** (GPS / กล้องทำงานจริง แต่ไม่บันทึก)
- **ข้อสังเกต**: "แผนเดินตลาด" ตรงกับ market plan ของรายการเว็บ · Android ขอ `ACCESS_BACKGROUND_LOCATION` แต่ไม่พบโค้ดติดตามเบื้องหลัง · `mobile/android/app/src/main/AndroidManifest.xml:5-6`

#### แผนที่ (`lib/modules/map` + `map_search` + `check_in_location_detail`)
- **Route**: `/more/map` · `/more/map/search` · `/more/map/check_in_location_detail`
- **หน้าจอ**: Google Map เริ่มที่พิกัดฝัง (กรุงเทพฯ) + marker "จุดที่ตั้งของฉัน" / "Marker ที่กำหนดเอง" · ปุ่มค้นหา · ตัวกรอง ทีมขาย / ผู้รับผิดชอบ / วันที่เริ่ม–สิ้นสุด / เช็คอินแล้ว / แผนเดินตลาด · `mobile/lib/modules/map/view/map_page.dart:21-267` · ย้ายกล้องไปตำแหน่งปัจจุบัน · `mobile/lib/modules/map/controller/map_controller.dart:34-38`
- **รายละเอียดจุด**: ชื่อร้าน / แผน / ผู้รับผิดชอบ ฝังในโค้ด (`<ชื่อร้าน>`, `<ชื่อ>`) · `mobile/lib/modules/check_in_location_detail/view/general_information_section.dart:12-42` · `mobile/lib/modules/check_in_location_detail/view/contact_information_section.dart:12-23`
- **API**: ไม่มี
- **สิทธิ์**: มี TODO "ต้องมี logic เช็กว่ามีสิทธิ์ใช้ filter นี้หรือไม่" · `mobile/lib/modules/map/view/map_page.dart:134`
- **mock vs live**: **mock** · ค้นหา (`map_search`) = หน้าเปล่ามีช่องค้นหา · `mobile/lib/modules/map_search/view/map_search_page.dart:29`

#### คลังสินค้า + รายละเอียดสินค้า (`lib/modules/warehouse` + `product_detail`)
- **Route**: `/more/warehouse` · `/more/warehouse/product_detail`
- **หน้าจอ**: รายการสินค้า 10 ใบว่าง (รอ 1 วินาที) ราคาฝัง `฿1,290` · ตัวกรอง ช่วงราคา / รุ่นรถ / สีรถ / กลุ่มสินค้า (sheet ว่าง) · รายละเอียดสินค้า: วิธีใช้ / ปริมาณ / วันหมดอายุ / เลข อย. / ส่วนผสม / Stock ต่อคลัง (สั่งซื้อ / จอง / รอโอน) · "สอบถามเพิ่มเติม" · `mobile/lib/modules/warehouse/controller/warehouse_controller.dart:22-87` · `mobile/lib/modules/warehouse/view/warehouse_page.dart:16-408` · `mobile/lib/modules/product_detail/view/content_stock_section.dart:19-357` · `mobile/lib/modules/product_detail/view/content_product_section.dart:20-36`
- **API**: ไม่มี
- **mock vs live**: **mock ทั้งหมด** (เนื้อหาเหมือน template ร้านค้า / รถยนต์ ไม่ตรงธุรกิจ CRM)

#### QR LINE (`lib/modules/qrcode_line`)
- **Route**: `/qrcode_line` (ไม่มี binding) · เปิดจากหน้าเช็คเอาท์ · `mobile/lib/modules/check_out_detail/view/check_out_detail_page.dart:24-25`
- **หน้าจอ**: "เลือก QR Code" · "สแกน QR Code" · "สแกนคิวอาร์โค้ดนี้เพื่อเพิ่มเพื่อนไลน์" · รูป QR = TODO · `mobile/lib/modules/qrcode_line/view/qrcode_line_page.dart:19-58`
- **mock vs live**: **mock** (QR จริงอยู่ในแชท · การ์ด `ChatAccountQrCard` · `mobile/lib/modules/chat/widget/chat_widgets.dart:753-1028`)

#### กล้อง (`lib/modules/camera_screen`)
- **Route**: `/camera_screen` · argument `CameraScreenArgument{cameraLensDirection, isSwitchCamera, type: picture|video}` · `mobile/lib/modules/camera_screen/argument/camera_screen_argument.dart:5-22`
- **หน้าจอ**: กล้องเต็มจอ · ขอสิทธิ์กล้อง + ไมโครโฟน ไม่ได้ = dialog "ไปที่ตั้งค่า" · `mobile/lib/modules/camera_screen/controller/camera_screen_controller.dart:54-59`
- **API**: ไม่มี · คืน `{'file': XFile}` ให้หน้าที่เรียก
- **mock vs live**: ทำงานจริง แต่ใช้เฉพาะหน้า mock เช็คอิน

#### เพิ่มเติม (`lib/modules/more`)
- **Route**: แท็บ 5 · ปุ่ม "แผนที่" → `/more/map` · "คลังสินค้า" → `/more/warehouse` · `mobile/lib/modules/more/view/more_page.dart:22-45`
- **mock vs live**: หน้าเมนู live · ปลายทาง mock ทั้งคู่

---

### 3.4 Auth และ session

| เรื่อง | พฤติกรรม | อ้างอิง |
|---|---|---|
| ที่เก็บ token | secure storage key `TS_ACCESS_TOKEN`, `TS_REFRESH_TOKEN`, `TS_TOKEN_EXPIRES`, `TS_USERNAME`, `TS_USER_DETAIL`, `TS_BRANCH_CODE`, `TS_EMPLOYEE_ID`, `TS_PROFILE_NAME`, `TS_ROLES` | `mobile/lib/services/auth_session_service.dart:24-32` |
| หมดอายุ | `expiresAt = now + expires_in * 1000` (ไม่มี = 3600 วินาที) · login อยู่ = มี token และยังไม่ถึงเวลาหมด | `mobile/lib/services/auth_session_service.dart:61-63,75-76` |
| ข้อมูลผู้ใช้ | อ่าน `employee.branch.code`, `employee.id`, `profile.name` จาก user-detail | `mobile/lib/services/auth_session_service.dart:89-104` |
| refresh token | **ไม่มี** · เก็บไว้แต่ไม่ใช้ · หมดอายุ = กลับหน้า login | `mobile/SETUP.md:222` |
| 401 | `data['exp']=='token expired'` → bottom sheet `unauthorized_title` / `unauthorized_message` → `Get.offAndToNamed('/login')` · ไม่ล้าง session ตรงนี้ (ยังไม่ยืนยัน) | `mobile/lib/api/http/response_extension.dart:35-41` · `mobile/lib/utils/components/custom_bottomsheet.dart:59-77` |
| logout | ตัด socket แชท + ลบ key `TS_*` · **ไม่เรียก API logout ฝั่ง server** · ไม่แตะ FCM token | `mobile/lib/repositories/auth_repository.dart:154-160` · `mobile/lib/services/auth_session_service.dart:148-158` |
| biometric | ปลดล็อก session ที่ยังไม่หมดอายุเท่านั้น · หน้า `/biometric` ยังไม่เสร็จ | `mobile/lib/modules/login/controller/login_controller.dart:263-292` |
| login ที่เดียว / ห้ามซ้ำเครื่อง | **ไม่ทำ** · โค้ด duplicate login ของ Gold Gateway ถูกคอมเมนต์ | `mobile/lib/api/http/exception_handler.dart:36-40` |
| role | fail-closed · ส่งหลายชื่อคั่น `,` = มีอันใดอันหนึ่งพอ · super admin ผ่าน | `mobile/lib/services/auth_session_service.dart:118-138` |
| ความปลอดภัยเครื่อง | Prod: emulator (ไม่ใช่ debug) = ปิดแอป · root / jailbreak / dev mode = หน้าเตือน | `mobile/lib/main_config.dart:60-76` · `mobile/lib/modules/splash/controller/splash_controller.dart:105-114` |
| UDID | `IdentifierService` อ่าน UDID · มีค่า UDID ฝังสำหรับ debug (ไม่คัดลอกค่า) | `mobile/lib/services/identifier_service.dart:20` |
| เปลี่ยนบริษัท | ไม่มีเมนู · ต้อง logout (ยังไม่ยืนยัน) | — |

---

### 3.5 Offline / ที่เก็บในเครื่อง

- ไม่มี offline mode · ไม่มี cache ข้อมูลธุรกิจลงเครื่อง (ไม่พบ sqlite / hive) (ยังไม่ยืนยันใน gold_x_core)
- secure storage = session (`TS_*`) + `FMC_TOKEN` (ชื่อ key ถูกอ้าง แต่ไม่พบที่เขียนค่า) · `mobile/lib/modules/splash/controller/splash_controller.dart:210-218`
- GetStorage = ธีม (key `appGoldplusThemeMode` + key ของ GOLD_X) + ภาษา · `mobile/lib/services/app_theme_service.dart:10-51` · `mobile/SETUP.md:227`
- cache ในหน่วยความจำ: รหัสลูกค้าต่อ id (`prospectCodes`) · ข้อความสำเร็จรูป 1 นาที · รายการแท็ก / master ตัวกรอง · `mobile/lib/modules/prospect/controller/prospect_controller.dart:59-70` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:428`
- รูปเช็คอินเก็บใน list ชั่วคราว ไม่บันทึก

### 3.6 Push notification

| เรื่อง | พฤติกรรม | อ้างอิง |
|---|---|---|
| provider | Firebase Cloud Messaging + flutter_local_notifications · channel `high_importance_channel` | `mobile/lib/utils/firebase_setting.dart:29-34` · `mobile/android/app/src/main/AndroidManifest.xml:29` |
| ขอสิทธิ์ | alert / badge / sound · iOS แสดง banner ตอนแอปเปิดอยู่ | `mobile/lib/utils/firebase_setting.dart:57-70` |
| topic | **ไม่มี** `subscribeToTopic` | (grep ไม่พบ) |
| token | `getToken()` แล้ว **แค่ print ใน debug** · ไม่เก็บ · ไม่ส่ง server | `mobile/lib/utils/firebase_setting.dart:85-88` |
| API ลงทะเบียน token | **ไม่มี** | — |
| แอปเปิดอยู่ | แสดง local notification · payload = `message.data` | `mobile/lib/utils/firebase_setting.dart:103-137` |
| แตะ | `data['route']` → `navigatorKey.pushNamed(route)` (ทั้งแอปปิด / พื้นหลัง / เปิดอยู่) | `mobile/lib/utils/firebase_setting.dart:139-156` · `mobile/lib/main_app.dart:74` |
| background | log อย่างเดียว | `mobile/lib/utils/firebase_setting.dart:11-19` |
| Crashlytics | บันทึก error · fatal เฉพาะ Prod | `mobile/lib/utils/firebase_setting.dart:39-53` · `mobile/lib/main_config.dart:22-24` |

- สรุป: โครง push มีแล้ว แต่ server ไม่รู้ token ของเครื่อง = ส่ง push หาคนรายคนไม่ได้ (ยังไม่ยืนยันว่า backend ส่งผ่านช่องทางอื่น)
- แจ้งเตือนแชทใหม่ใช้ socket + badge ในแอป ไม่ใช่ push · `mobile/lib/modules/main/enum/manu_enum.dart:65-81`

### 3.7 ความสามารถของเครื่อง

| ความสามารถ | ใช้ที่ไหน | live / mock | อ้างอิง |
|---|---|---|---|
| กล้อง (image_picker) | แนบเอกสารประกอบโอกาสขาย · ส่งรูปแชท | live | `mobile/lib/modules/opportunity_detail/controller/opportunity_docs_controller.dart:57-69` · `mobile/lib/modules/chat/controller/chat_room_controller.dart:512-556` |
| กล้อง (camera, หน้าเต็มจอ) | ถ่ายรูปตอนเช็คอิน | mock | `mobile/lib/modules/check_location_datail/controller/check_location_datail_controller.dart:79-92` |
| คลังภาพ | เอกสารประกอบ (หลายรูป) · แชท | live | เหมือนบรรทัดบน |
| วิดีโอ | แชท (ถ่าย / เลือก ≤ 10 MB) | live | `mobile/lib/modules/chat/controller/chat_room_controller.dart:649-672` |
| GPS | ส่งตำแหน่งในแชท | live | `mobile/lib/modules/chat/controller/chat_room_controller.dart:273-301` · `mobile/lib/services/get_location_service.dart:5-44` |
| GPS + Google Maps | เช็คอิน / แผนที่ | mock | `mobile/lib/modules/map/controller/map_controller.dart:34-38` |
| OCR | ไม่มี | — | — |
| อัปโหลดไฟล์ | รูปเท่านั้น (base64 ใน JSON) · ไม่มีตัวเลือก PDF / ไฟล์อื่น | live | `mobile/lib/repositories/prospect_repository.dart:66-82` · `mobile/lib/modules/opportunity_detail/controller/opportunity_docs_controller.dart:8` |
| ลายเซ็น | ไม่มี | — | — |
| โทร / LINE / อีเมล จากเบอร์ | **ไม่มีปุ่มโทร (`tel:`)** · เปิดลิงก์เพิ่มเพื่อน LINE ได้ในแชท | LINE live | `mobile/lib/modules/chat/widget/chat_widgets.dart:1003` |
| แชร์ | ไม่มี (มีแต่คัดลอก) | — | `mobile/lib/modules/chat/view/chat_room_page.dart:521` |
| QR | แสดง QR เพิ่มเพื่อน LINE (รูปจาก `qr-official.line.me`) · ไม่มีสแกน | แชท live · หน้า QR mock | `mobile/lib/models/chat/chat_models.dart:451` |
| biometric | ปลดล็อก session | partly | `mobile/lib/services/biometric_service.dart:17-24` |
| กันจับภาพ | หน้า login | live (ตาม env) | `mobile/lib/utils/block_screenshot.dart:7-17` |
| เปิดไฟล์ | แอปภายนอก / เบราว์เซอร์ | live | `mobile/lib/modules/opportunity_detail/widget/detail_widgets.dart:21-22` |

- สิทธิ์ที่ประกาศ: Android `INTERNET, CAMERA, RECORD_AUDIO, ACCESS_FINE_LOCATION, ACCESS_BACKGROUND_LOCATION` · `mobile/android/app/src/main/AndroidManifest.xml:2-6` · iOS กล้อง / ไมค์ / คลังภาพ / ตำแหน่ง (whenInUse + always) · `mobile/ios/Runner/Info.plist:7-14,73-78`

### 3.8 ภาษา วันที่ ตัวเลข แบ่งหน้า error

- **ภาษา**: รองรับ th / en ใน `GetMaterialApp` (fallback th) · `mobile/lib/main_app.dart:41-49` · แต่ splash บังคับไทยทุกครั้ง · `mobile/lib/modules/splash/controller/splash_controller.dart:127-131` · ข้อความส่วนใหญ่ฝังภาษาไทยในโค้ด ไม่ผ่าน `.tr` (`.tr` ใช้แค่ 64 จุด ส่วนมากในหน้า template) · ไฟล์แปล th 1,916 บรรทัด / en 1,835 บรรทัด ส่วนใหญ่เป็น key ของ Gold Gateway (ยังไม่ยืนยัน) · `mobile/lib/l10n/translation.dart:7-17`
- **ขนาดตัวอักษร**: ล็อก scale = 1.0 · `mobile/lib/main_app.dart:55`
- **วันที่**: แสดง `dd/MM/yyyy` (ค.ศ.) · ชื่อเดือนไทยในหน้ารายละเอียดโอกาสขาย · ส่ง API `yyyy-MM-dd` / `yyyy-MM-ddTHH:mm:ss` · มีตัวช่วยแปลง พ.ศ. (`+543`) แต่ไม่ได้ใช้ในหน้าธุรกิจ (ยังไม่ยืนยัน) · `mobile/lib/utils/common.dart:27-31`
- **ตัวเลข / เงิน**: `#,##0.##` + ` THB` · เงินเป็น `double` (ไม่ใช่ string ทศนิยม) · `mobile/lib/models/opportunity/opportunity_models.dart:33-34`
- **เบอร์**: `+<รหัสประเทศ> <เบอร์>` · ไม่มีเบอร์ = `-` · `mobile/lib/utils/phone_format.dart:4-9`
- **แบ่งหน้า**: `infinite_scroll_pagination` · page เริ่ม 1 · perPage 20 (โอกาสขาย / ลูกค้าเป้าหมาย / แชท) · ลูกค้าเป้าหมายไม่มี total = ได้ < 20 คือหน้าสุดท้าย · โอกาสขายใช้ `leads.meta` · แชทอ่าน `meta` จาก header · `mobile/lib/modules/opportunity/controller/opportunity_controller.dart:52` · `mobile/lib/models/opportunity/opportunity_models.dart:603-620` · `mobile/lib/repositories/chat_repository.dart:43-44,75-85`
- **แสดง error**:
  - โหลดไม่ได้ครั้งแรก = ข้อความกลางจอ + "ลองอีกครั้ง" · โหลดซ้ำล้ม = คงข้อมูลเดิม · `mobile/lib/modules/prospect_detail/view/prospect_detail_page.dart:43-57`
  - บันทึกล้ม = `CommonDialog` ไอคอนเตือน + ข้อความ server (ถ้ามี `message` / `error`) · `mobile/lib/modules/opportunity_detail/controller/opportunity_detail_controller.dart:331-342` · `mobile/lib/repositories/opportunity_repository.dart:25-33`
  - สำเร็จ = `Get.rawSnackbar` 2 วินาที · แชทใช้ toast 2.4 วินาที
  - ข้อความกลาง: "เชื่อมต่อระบบไม่ได้ กรุณาลองใหม่อีกครั้ง" · "ไม่มีสิทธิ์ดูข้อมูลโอกาสขาย" · "ไม่มีสิทธิ์แก้ไขโอกาสขายนี้" · "บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" · `mobile/lib/repositories/opportunity_repository.dart:12-15`
  - แอปอ่าน error ของ backend เดิม (`message` / `error` เป็น string) · ไม่รองรับรูป error ของ API ใหม่ `{error: {code, description, details[]}}` (ยังไม่ยืนยันว่าจะแสดงอะไรถ้าได้รูปใหม่)
- **ดึงลงรีเฟรช**: รายการแชท · รายละเอียดโอกาสขาย + หน้าย่อย · รายละเอียดลูกค้า · `mobile/lib/modules/chat/view/chat_page.dart:30-31` · `mobile/lib/modules/opportunity_detail/view/opportunity_detail_page.dart:23-24` · `mobile/lib/modules/prospect_detail/view/prospect_detail_page.dart:59-60` · รายการโอกาสขาย / ลูกค้าเป้าหมายใช้ `GgwListView` ของ gold_x_core (ยังไม่ยืนยันว่ามีดึงลงรีเฟรช)
- **ธีม**: สว่าง / มืด สลับได้ที่หน้า login และ drawer · `mobile/lib/theme/dark.dart` · `mobile/lib/theme/light.dart`

### 3.9 CI / เอกสาร

- `.github` มีแค่ `.github/modernize/java-upgrade/` (hook script ของเครื่องมือ) ไม่มี workflow build / test · ไม่พบ `.gitlab-ci.yml` ที่ root (ยังไม่ยืนยันว่ามี CI ที่อื่น)
- `README.md` = template GitLab ไม่มีเนื้อหาโปรเจกต์ · `mobile/README.md:1-93`
- `SETUP.md` = คู่มือจริง (FVM Flutter 3.27.4, flavor, env, login, แชท, troubleshooting) · `mobile/SETUP.md:1-282` · บางข้อตกรุ่น (คำสั่ง flavor GoldX ใน `:45-57` และรายการ "ยังไม่ได้ทำ" ของแชทใน `:238`)
- คู่มือเต็มอ้างถึง `trunk/Mobiles/manual/index.html` ข้อ 31, 34 (ไม่ได้เปิดดู) · `mobile/SETUP.md:229,249`

### 3.10 มือถือ vs เว็บ (เทียบกับรายการใน brief)

| โมดูลธุรกิจ | มือถือ | เว็บ (ตาม brief) | หมายเหตุ |
|---|---|---|---|
| login / เลือกบริษัท | มี (live) | มี | ใช้ `/triplesale-auth` เหมือนกัน · มือถือไม่มีเปลี่ยนบริษัทหลัง login |
| home | มี (partly) | มี | ตัวเลขจริง · ตารางนัดหมาย / งาน mock |
| opportunity / lead | มี (live) | มี | มือถือใช้ `/triplesale-service/leads` เดิม |
| prospect | มี (partly) | มี | list / detail / edit live · create / search / filter mock |
| contact activity | มี (live, อยู่ในโอกาสขาย) | มี | เพิ่ม + ประวัติ + กรองฝั่งแอป |
| schedule | ดูอย่างเดียวในรายละเอียดโอกาสขาย · หน้าหลัก mock | มี | ไม่มีหน้าตารางนัดหมายแยก ไม่มีสร้างนัด |
| dashboard | เฉพาะการ์ดในหน้าหลัก | มี | ใช้ `/triplesale-service/api/v1/dashboard` ไม่ใช่ dashboard service |
| drilldown | ไม่มี | มี | |
| report | ไม่มี | มี | |
| sales documents QT / BK / OB / AQ / AD | ไม่มี | มี | "เอกสารงานขาย" มีแค่ไฟล์แนบ RV · การ์ด "ส่งใบเสนอราคา" ในหน้าหลักเป็น mock |
| RV / payment | ดูไฟล์แนบ RV อย่างเดียว | มี | `/rv/attachments` |
| supporting docs | มี (live, เอกสารประกอบของลูกค้า) | มี | อัปโหลดได้แต่รูป |
| smart doc | ไม่มี | มี | |
| forecast | ไม่มี | มี | |
| waitlist | ไม่มี | มี | |
| promotion | ไม่มี | มี | |
| market plan | mock (เช็คอิน "แผนเดินตลาด") | มี | |
| petitions | ไม่มี | มี | |
| chat | มี (live) | มี | ตรงกับ `chatbot.xhtml` · ไม่มี analytics |
| AI hub | ไม่มี | มี | |
| AI translator | ไม่มี | มี | |
| settings | มีแค่สลับธีม | มี | |

**มีเฉพาะมือถือ** (ไม่อยู่ในรายการเว็บ): เช็คอิน / เช็คเอาท์ GPS + รูป (mock) · แผนที่จุดเช็คอิน (mock) · คลังสินค้า / รายละเอียดสินค้า (mock) · หน้า QR LINE (mock) · ปลดล็อก biometric · force update · ตรวจ root / jailbreak · push FCM (ยังไม่ลงทะเบียน token)

## 4. ตาราง module matrix

> แถว = โมดูลธุรกิจ · ช่องสถานะเขียน `JSF / web / mobile` · **live** = เรียก backend จริง · **partly** = บางส่วน mock / ล้มแล้วใช้ค่าตัวอย่าง / response ยังเดา · **mock** = ไม่มี backend · **—** = ไม่มีหน้าจอ
> รายละเอียดและบรรทัดอ้างอิงอยู่ในข้อที่ชี้ไว้ (2.x = Angular · 3.x = mobile · A.x = JSF) · คำว่า "Lead" ใน JSF / mobile / sm = **โอกาสขาย (Opportunity)** ส่วน "Lead" ในเว็บใหม่ = ข้อมูลลูกค้าก่อนเป็น Prospect (CLAUDE.md ส่วน 2)
> backend: **sm** = `/triplesale-service/api/v1` เดิม · **svc** = triplesales-api ใหม่ `/api/v1` · **auth** = `/triplesale-auth` · **dash** = `/dashboard-triplesale-service` · **chat** = `/triplesale-chat` + Socket.IO

### 4.1 ตารางหลัก

| # | โมดูลธุรกิจ | JSF (หน้า) | Angular (route / feature) | mobile (หน้าจอ) | backend + endpoint หลัก | สถานะ JSF / web / mobile |
|---|---|---|---|---|---|---|
| 1 | Login + เลือกบริษัท | `index.xhtml` (root) · A.2 | `login` (`features/auth/group-login`) + `auth/callback` · 2.1 | `/login` 2 ขั้น · 3.4 | JSF / mobile: auth `POST /auth/login` → sm `GET /master-data/branches` → auth `POST /auth/select-org` → `GET /auth/user-detail`, `/me/roles` · web: Keycloak PKCE (realm `ace`) + svc `POST /me/session`, `GET /me/permissions` | live / live / live |
| 2 | หน้าแรก CRM (สรุปตัวเลข + งานวันนี้) | `pages/index.xhtml` + `dashboard.js` · A.5.1 | `crm/home` (`features/home`) · 2.2 | `/main` แท็บ home · 3.3 | JSF: sm `GET /dashboard`, `/dashboard/schedules`, `/leads`, `PATCH /leads/assign` · web: svc `GET /opportunities/summary`, `/opportunities?status=NEW`, `/schedules/{appointments,tasks}?view=CALENDAR` · mobile: sm `GET /dashboard`, `/master-data/movement-types/LD` | live / partly (summary ล้ม = ตัวเลขตัวอย่าง) / partly (นัดหมาย / งาน mock) |
| 3 | Lead (ข้อมูลก่อนเป็น Prospect · คำใหม่) | — | `crm/lead` (`features/leads`) · 2.2 | — | svc `/leads` CRUD · `/leads/{id}/status-changes`, `/assignments`, `/convert`, `/contact-activities`, `/attachments` · `/leads/options` · `/lead-exports`, `/lead-imports` | — / live / — |
| 4 | Wait list (คิวรอมอบหมาย) | — (ใกล้เคียง: มอบหมายใบใหม่ในหน้าแรก `PATCH /leads/assign`) | `crm/waitlist` 4 แท็บ · 2.2 | — | svc `GET /waitlists`, `/waitlists/{id}/{leads,prospects,opportunities,workflow-steps}`, `assignee-options` · `POST /leads/{id}/assign`, `/prospects/{id}/assign`, `/opportunities/{id}/waitlist-assignment`, `/workflow-steps/{id}/waitlist-assignment` | — / live / — |
| 5 | ลูกค้าเป้าหมาย: รายการ | `contracts` · A.5.2 | `crm/prospects` · 2.2 | แท็บโอกาสขาย หน้า 2 · 3.3 | JSF / mobile: sm `GET /prospects` (mobile + `/prospects/{id}/quick-view` ทีละใบ = N+1) · web: svc `GET /prospects` (+ ถังขยะ, `POST /prospects/search`), `/prospect-exports`, `/prospect-imports` | live / live / partly (ตัวกรองไม่ทำงาน) |
| 6 | ลูกค้าเป้าหมาย: สร้าง / แก้ | `contracts_master_data` · A.5.2 | `crm/prospects/:id` (`prospects/form`) · 2.2 | `/prospect/edit` · `/prospect/create` · 3.3 | JSF: sm `PUT /prospects/{id}` (+ `/board/prospect/update` JDBC ตรง) · web: svc `POST /prospects/duplicate-checks`, `POST /prospects`, `PATCH /prospects/{id}` (path เก่ายังมี `PUT`) · mobile: sm `PUT /prospects/{id}` ทั้งก้อน · สร้าง = ไม่มี API | live / live / edit live · create mock |
| 7 | ลูกค้าเป้าหมาย: รายละเอียด + ประวัติ + เปลี่ยนสถานะ / ถังขยะ | `contracts_master_data` · A.5.2 | `crm/prospects/:id/detail` · 2.2 | `/prospect/detail` · 3.3 | web: svc `GET /prospects/{id}` (`allowedActions`), `/change-histories`, `/status-changes`, `/trash-actions`, `/assignments` · mobile: sm `GET /prospects/{id}` | live / live / partly (ปุ่ม "สร้าง Lead" ไม่ทำงาน) |
| 8 | ลูกค้าเป้าหมาย: ข้อมูลเพิ่มเติม (extra info · CS / PLS / LS / LE / CRM / แบบสำรวจ) | `contracts_master_data` · A.5.2 | ฟอร์ม Prospect (แท็บซ่อน) · 2.2 | section "ข้อมูลเพิ่มเติม" ในโอกาสขาย · 3.3 | JSF / mobile: sm `PUT /prospects/{id}/extra-info` · web: **ไม่มี endpoint · ไม่บันทึก** | live / partly / live |
| 9 | ลูกค้าเป้าหมาย: ไฟล์แนบ / เอกสารประกอบ | `contracts`, `contracts_master_data`, ฟอร์มเอกสารขาย · A.7 | prospect list / form / detail · 2.2 | section "เอกสารประกอบ" · 3.3 | JSF: `/board/prospect/attachments` → sm `GET/POST/DELETE /prospects/{id}/attachments[/{no}]` · web: svc `/prospects/{id}/attachments` · mobile: sm เดียวกัน (รูปเท่านั้น · base64) | live / live / live |
| 10 | ลูกค้าเป้าหมาย: ค้นหา / ค้นซ้ำ | `contracts` | `POST /prospects/search` · `duplicate-checks` · 2.2 | `/prospect/search` · 3.3 | svc ตามช่องก่อนหน้า · mobile ไม่มี API | live / live / mock |
| 11 | โอกาสขาย: รายการ (Board / List) | `lead` · A.5.3 | `crm/opportunities` · 2.3 | แท็บโอกาสขาย หน้า 3 · 3.3 | JSF / mobile: sm `GET /leads?viewMode=list\|board` · web: svc `GET /opportunities` (BOARD / list) + filter-options + `/opportunities/sharing-groups` | live / live / live |
| 12 | โอกาสขาย: สร้าง | modal ใน `lead` / `contracts` (ยังไม่ยืนยัน) | modal ในหน้า Prospects / Prospect detail / Leads / Waitlist · 2.2 | — | web: svc `POST /prospects/{id}/opportunities` หรือรวมใน `POST /prospects` / `/leads/{id}/convert` (3–4 ทาง) | live / live / — |
| 13 | โอกาสขาย: หัวเอกสาร (สถานะ · มูลค่า · เป้า · tag · ความต้องการ) | `lead_detail` · A.5.3 | `crm/opportunities/:id` · 2.3 | `/opportunity/detail` · 3.3 | web: svc `PATCH /opportunities/{id}` · mobile: sm `PATCH /leads/{demand,amount,target-month,target-year,active-status}`, `PUT /leads/{id}/tags` (แก้ทีละช่อง · ไม่มี version) | live / live / live |
| 14 | โอกาสขาย: ทีม / พนักงานขาย / ผู้รับผิดชอบ / แชร์สิทธิ์ | `lead_detail` (`POST /leads/{id}/accessors`) | detail + list · 2.3 | — | web: svc sale-person · responsible · assignee-options · shares + share-options · DELETE shares | live / live / — |
| 15 | โอกาสขาย: ผลิตภัณฑ์ | `lead_detail` + `components/lead_detail/add_product_modal` · A.5.3 | detail · 2.3 | — | JSF: `/board/lead-materials` → sm `POST /leads/materials` + `/master-data/material-groups[/{id}/materials]` · web: svc `/opportunities/{id}/products` (+ type / product options) | live / live / — |
| 16 | โอกาสขาย: workflow (ส่งต่อ · ส่งกลับ · ปิดกลุ่ม · ย้ายขั้นจากการลากการ์ด · ปิดสำเร็จ / ไม่สำเร็จ) | `lead_detail` (`POST /leads/{id}/{forward,return,close,close-step}`) | detail + board · 2.3 | ไม่พบปุ่ม (ยังไม่ยืนยัน) · มีแค่ดูขั้น `/activity-groups`, `/activity-steps` | web: svc step-moves · rework · close · step-move-options (ปิด = ย้ายไปขั้น probability 100 / 0) | live / live (draft API) / — |
| 17 | โอกาสขาย: ประวัติการแก้ไข · ประวัติขั้นตอน · ตาราง SLA | `lead_detail` | detail · 2.3 | ประวัติการติดต่ออยู่ใน `GET /leads/{id}` | web: svc change-histories · STEPS.history · SLA คำนวณฝั่ง client | live / live / partly |
| 18 | การติดต่อ (contact activity): บันทึก / ลบ / รายการ | `activity` (+ รุ่นเก่า `activity_step`, `contact_history`) · A.5.4 | บันทึกใน detail · รายการ `crm/activities` · 2.3 | section "ข้อมูลติดต่อ" + "ประวัติการติดต่อ" · 3.3 | JSF / mobile: sm `POST /leads/{id}/contact-activities` · JSF `GET /contact-activities` · web: svc contact-activities (ลบได้ใน 15 นาที) + `/contact-activity-summaries` | live / บันทึก live · รายการ partly / live |
| 19 | ปฏิทินงาน: นัดหมาย / งาน | `schedule`, `work_modal` · A.5.5 | `crm/schedule?source=` (ปี / เดือน / สัปดาห์ / วัน · Board · List) + work modal · 2.3 | — (หน้าแรกแสดงตาราง mock) | JSF: sm `GET/POST /schedules`, `PATCH /schedules/{id}` · web: svc `/schedules/{appointments,tasks}` + `/summary` | live / live / — |
| 20 | Dashboard ผู้บริหาร / Sales Dashboard | `dashboard`, `dashboard_company`, `dashboard_gold`, `dashboard_sun` + frame ปฏิทิน / KPI · A.5.1 | `/dashboard` (`features/sales-dashboard`) 6 แท็บ · 2.4 (`features/dashboard` เก่า = ไม่มี route) | — | JSF: dash `/dashboards/*`, `/sundashboard/*`, `kpi-gold-service/.../golddashboard/*` · web: svc `GET /dashboard/widgets/{key}` + `/rows` | live (KPI partly) / partly (แท็บแชท mock) / — |
| 21 | DrillDown | `drilldown` · A.5.6 | `/crm/drilldown/:code` · 2.4 | — | JSF: sm `GET /drilldown/{code}` · web: svc `GET /reports/{reportKey}` + `/rows` (รหัสเดิม 11 ตัวไม่มีใน API) | live / partly / — |
| 22 | รายงาน | `report` (Jasper `/red/rpt/jasperReport` · รายการจาก mock JSON) · A.5.7 | `/report` 18 รายงาน 3 กลุ่ม · 2.4 | — | web: svc `GET /reports/opportunity-analysis` + `/rows` (ต่อแค่ CRMG10, CRMG11, SUN-LD-04 · ที่เหลือ 501) | partly / partly / — |
| 23 | Forecast (Listing · Config · Target · Adjustment · Close Period · Overview · Dashboard · History) | — | `/forecast` · 2.4 | — | svc `/forecast/*` 16 เส้น | — / live / — |
| 24 | Smart Doc: QT · SO · OB (จอเรียก DO) · RV | — | `sales/smart-doc/{qt,so,do,rv}` (`sales/receipts*` redirect มา) · 2.5 | — | svc `/quotations`, `/sales-orders`, `/outbound-deliveries`, `/receipts` + `.../{id}/...-draft` + `/smart-docs/options\|materials\|prospects` | — / live / — |
| 25 | เอกสารงานขายแบบ JSF: QT · BK · OB · AQ · AD · RV-02 | `sales_doc_type_list`, `sales_doc_{qt,bk,ob,aq,ad,rv2}_form` · A.5.8 · A.6 | `sales/docs/{qt,bk,ob,aq,ad}` · 2.5 | — | **ไม่มี API บันทึก** (JSF = localStorage · web = mock) · ใช้จริงแค่ค้นลูกค้า / สินค้า / ไฟล์แนบ | mock / mock / — |
| 26 | ใบรับเงินเดิม (RV-01 · `/rv`) | `sales_doc_rv_list`, `sales_doc_rv` (+ Jasper RV-01) · A.5.8 | แทนด้วย Smart Doc RV · ในหน้าโอกาสขายดูไฟล์ `GET /rv/attachments` · 2.3 | section "เอกสารงานขาย" (ดูอย่างเดียว) · 3.3 | JSF: sm `GET/POST /rv`, `/rv/{id}`, `/rv/approve` · mobile: sm `GET /rv/attachments?prospectId=` | live / partly (rvreport เป็นข้อความ) / partly |
| 27 | เอกสารประกอบ / เอกสารสินเชื่อ 7 ชนิด | `supporting_documents`, `sales_document{,_2.._7}`, `sales_document_sub_1.._7` · A.5.9 | `crm/supporting-docs[/:type[/:id]]` · 2.5 | — (section "เอกสารประกอบ" ของมือถือ = ไฟล์แนบของ Prospect ไม่ใช่เรื่องนี้) | JSF: sm `GET/POST/PUT /documents?formType=`, `/documents/{id}/attachments` · web: สัญญาเดิมถูกถอด (17/12) → mock | live / mock / — |
| 28 | โปรโมชั่น | `promotion*` · A.5.10 | `promotions` ยังไม่ทำ (placeholder) · 2.1 | — | ไม่มี | mock / — / — |
| 29 | แผนเดินตลาด | `market_plan*` (เมนูซ่อน) · A.5.11 | `market-plan` ยังไม่ทำ (แท็บซ่อน) | ปุ่ม "สร้างจากแผนเดินตลาด" ในเช็คอิน · 3.3 | ไม่มี | mock / — / mock |
| 30 | คำร้อง (petition / ticket) | `pt_*`, `tk_petition_detail` (เมนูซ่อน) · A.5.12 | `petitions` ยังไม่ทำ | — | JSF: JDBC ตรง (ไม่ผ่าน REST) | legacy / — / — |
| 31 | แต้มสะสม | `tk_dashboard` (mock JSON · เมนูซ่อน) · A.5.12 | `points` ยังไม่ทำ | — | ไม่มี | mock / — / — |
| 32 | แชทลูกค้า omnichannel (LINE / FB / IG / WhatsApp / TikTok) | `chatbot` · A.5.13 | `/chat`, `/chat-embed` · 2.6 | แท็บแชท + `/chat/room` · 3.3 | chat `/api/v1/conversations*`, `/uploads`, `/messages/{id}/content`, `/link-preview` + Socket.IO (`message:new`, `conversation:update`) | live / live / live |
| 33 | ผูกแชทกับลูกค้า / สร้างลูกค้าจากแชท | `chatbot` (`/prospects/chat`) | `/chat` · 2.6 | (ยังไม่ยืนยัน) | chat `/prospect-social/check\|contacts\|link` · svc `POST /leads`, `/leads/{id}/convert`, `/prospects` | live / live / ? |
| 34 | ข้อความด่วน · แชทบอท + KB · ตั้งค่าช่องทาง · QR referral | `chatbot` | `/chat` · 2.6 | ข้อความสำเร็จรูป (ใช้ได้) · ส่วนอื่นไม่มี | chat `/quick-messages*`, `/chatbot/*`, `/ai-companies*`, `/chat-channels*` | live / live / partly |
| 35 | วิเคราะห์ลูกค้าด้วย AI (ในหน้าแชท) | `chatbot` แผง AI | `/chat` AI mode · 2.6 | — | JSF: ai `/api/analytics/customer[/insight,/topics,/ask]` · web: `/triplesale/chat-ai/...` (ผ่าน nginx · มีเฉพาะ config docker) | live / partly / — |
| 36 | ผู้ช่วยการใช้งาน (help) | `WEB-INF/pages/ai_menu.xhtml` | ปุ่ม AI ลอย (FAB) ทุกหน้า · 2.6 | — | chatbot `/help-api/ask`, `/help-api/images/*` | live / live / — |
| 37 | ผู้ช่วยพนักงาน: ถามสถานะการขาย · ตรวจสต็อก | — | FAB → ห้อง sales / stock · 2.6 | — | chatbot `/triplesale/assistant-api/ask` + svc `/opportunities`, `/prospects`, `/leads` · stock = ยังไม่มี | — / partly · stock mock / — |
| 38 | AI HUB (33 เครื่องมือ) | `ai_hub` (สวิตช์ `aihub.menu.enabled`) · A.5.14 | `/ai/hub`, `/ai/hub/:tool` · 2.6 | — | aihub `/tools`, `/tools/<tool>`, `/usage`, `/files\|history\|library` | live / live (docker / dev proxy) / — |
| 39 | AI HUB Admin (token · โควตา · audit) + นำเสนองานด้วยเสียง | Admin: แท็บใน `ai_hub` (super_admin เท่านั้น · overview / company / quota / audit / system · `jsf/../WEB-INF/pages/topbar.xhtml:48-227`) · นำเสนองาน: ไม่พบ (ยังไม่ยืนยัน) | `/ai/hub/admin`, `/ai/hub/present`, `/present-screen`, `/present-ask/:room`, `/present-watch/:token` · 2.6 | — | aihub `/tools/admin-tokens`, `/tools/present*`, `/guest/present-room` | Admin live · นำเสนอ — / live / — |
| 40 | AI แปลเอกสาร | `ai_translator` · A.5.15 | `/ai/translator` · 2.6 | — | aitran `?action=list\|save\|edit\|translated\|file\|...` (≤ 100 MB · PDF / PNG / JPG) | live / live / — |
| 41 | ตั้งค่า / master data (องค์กร · ขั้นขาย · ลูกค้า · การเงิน · อื่น ๆ · สิทธิ์ตั้งต้น) | — (ไม่พบหน้าตั้งค่าใน JSF CRM · registry บอกว่าเดิมคือ configmaster / master-service · ยังไม่ยืนยัน) | `/settings` + `/settings/v2/{initial,organization,sales-flow,customer,finance,extra}` + `/settings/v2/phase/:phase` · 2.1.7 | drawer: สลับธีมอย่างเดียว | svc (`api.master`) `GET /master-setup/{entities,steps}` · `/master-tables/{t}` · `/records` (+ `POST .../search`) · `/form` · `/record` (GET / PATCH / DELETE) · `/record/usage` · `/record/restore` · `/fields/{f}/options[/search]` · `/imports/{template,validate}` · `POST /imports` (`web/src/app/features/settings/settings.api.ts:318-447`) | — / live / — |
| 42 | จัดการ role / สิทธิ์ | — | แคตตาล็อก 185 สิทธิ์ · role 69 · ตำแหน่ง 25 (`role-model.ts`) · 2.1 | — | **ไม่มี backend** (`web/src/app/core/mock/role-store.ts:7` FAST-DEBT(API)) | — / mock / — |
| 43 | เช็คอิน / เช็คเอาท์ GPS + รูป | — | — | แท็บเช็คอิน · `/check_in/*`, `/check_out/detail`, `/check_location/detail` · 3.3 | ไม่มี (GPS + กล้องจริง แต่ไม่บันทึก) | — / — / mock |
| 44 | แผนที่จุดเช็คอิน | (`market_plan_map` · mock) | — | `/more/map*` · 3.3 | ไม่มี | mock / — / mock |
| 45 | คลังสินค้า / สินค้า | `underconstruction` | rail `inventory` ซ่อน | `/more/warehouse*` · 3.3 | ไม่มี | ยังไม่ทำ / — / mock |
| 46 | QR เพิ่มเพื่อน LINE | — | ในหน้าแชท (QR referral) | `/qrcode_line` (mock) · QR จริงอยู่ในแชท | chat `PATCH /chat-channels/{id}` `{referralCodes}` | — / live / mock |
| 47 | push / แจ้งเตือน | — | (แชทใช้ socket + badge) | FCM · 3.6 | **ไม่มี API ลงทะเบียน token** | — / — / partly |
| 48 | ตรวจเวอร์ชันแอป / force update | — | — | `/splash` · 3.3 | `GET /backoffice-service/mobile/latest-version` (backend ตอบ 404) | — / — / partly |
| 49 | ปลดล็อก biometric · กันจับภาพ · ตรวจ root / jailbreak | — | — | `/login`, `/biometric` · 3.4 · 3.7 | ไม่มี | — / — / partly |
| 50 | หน้า Log API (เครื่องมือ dev) | `WEB-INF/pages/api_log.xhtml` (`isApiLogVisible`) · A.5.16 | หน้าต่าง API log (`features.apiLog`) · 2.1 | — | JSF `/board/api-log` · web เก็บในเบราว์เซอร์ | live / live / — |

### 4.2 โมดูลที่มีในหน้าจอชุดเดียว

| มีเฉพาะ | โมดูล (เลขแถวจาก 4.1) | ความหมายต่อระบบใหม่ |
|---|---|---|
| **Angular เท่านั้น** | Lead คำใหม่ (3) · Wait list (4) · Forecast (23) · Smart Doc QT / SO / OB / RV (24) · ผู้ช่วยพนักงาน (37) · นำเสนองานด้วยเสียง (39 · JSF ยังไม่ยืนยัน) · ตั้งค่า master data (41) · จัดการ role (42, mock) | เป็นของใหม่ที่ทำบน triplesales-api แล้ว · ไม่มีหน้าเดิมให้เทียบพฤติกรรม = ใช้ spec + โค้ดเว็บเป็นตัวตั้ง |
| **JSF เท่านั้น** | คำร้อง (30, JDBC ตรง) · แต้มสะสม (31, mock) · โปรโมชั่น (28, mock) · เอกสารสินเชื่อ 7 ชนิดแบบบันทึกได้จริง (27 · เว็บเป็น mock) · Dashboard แยก GOLD / SUN (20) · รายงาน Jasper (22) · ใบรับเงินเดิม RV-01 (26) | เว็บมีหน้าว่าง (placeholder) หรือ mock · ต้องตัดสินว่าจะทำต่อหรือเลิก (ยังไม่ยืนยันกับเจ้าของงาน) |
| **mobile เท่านั้น** | เช็คอิน / เช็คเอาท์ (43) · แผนที่ (44) · คลังสินค้า (45) · QR LINE หน้าแยก (46) · push FCM (47) · force update (48) · biometric / กันจับภาพ / ตรวจ root (49) | ทุกตัวเป็น mock หรือครึ่งเดียว · ไม่มี API ทั้งใน sm และ svc |
| **ไม่มีใน mobile แต่มีทั้ง JSF และ web** | ปฏิทินงาน (19) · Dashboard (20) · DrillDown (21) · รายงาน (22) · เอกสารขาย (25, 26) · แชร์ / ทีมของโอกาสขาย (14) · workflow โอกาสขาย (16) · AI ทุกตัว (35–40) | มือถือยังไม่ครบสำหรับงานภาคสนาม · ต้องเลือกว่าระบบใหม่จะทำบนมือถือตัวไหนก่อน |

### 4.3 จุดซ้อน / ขัดกันระหว่างหน้าจอ

- **เอกสารขาย 2 ตระกูลในเว็บ**: Smart Doc (live · QT / SO / OB / RV) กับ `sales/docs` (mock · QT / BK / OB / AQ / AD · มีงวด / มัดจำ / ไฟแนนซ์ / ตัวอักษรบาท / พิมพ์) · Smart Doc ยังไม่มีพิมพ์ / ไฟล์แนบ / ไฟแนนซ์ · ระบบใหม่ต้องรวมเป็นชุดเดียว (ข้อ 2.5)
- **สร้างโอกาสขายได้ 3–4 ทาง** (prospect form · prospect detail · lead convert · waitlist) ใช้ endpoint ต่างกัน · ควรให้ API ใช้ logic เดียว (ข้อ 2.2)
- **มอบหมาย Lead 2 path**: `/leads/{id}/assignments` (หน้า Leads) กับ `/leads/{id}/assign` (Waitlist) (ข้อ 2.2)
- **แก้ Prospect 2 วิธี**: `PATCH /prospects/{id}` กับ `PUT /prospects/{id}` (path เก่า) ในเว็บ · มือถือ `PUT` ทั้งก้อนบน sm (ข้อ 2.2 · 3.3)
- **ข้อมูลเพิ่มเติม (extra info)**: JSF + มือถือบันทึกได้ · เว็บใหม่บันทึกไม่ได้ → ถ้าย้ายผู้ใช้ไปเว็บ ข้อมูลส่วนนี้หยุดเดิน
- **เอกสารสินเชื่อ 7 ชนิด**: JSF บันทึกจริง · เว็บเป็น mock เพราะ API ถูกถอด 17/12 (ข้อ 2.5)
- **คำว่า Lead**: JSF / mobile / sm ใช้ `lead` = โอกาสขาย · เว็บใหม่ redirect `crm/leads` → `crm/opportunities` (`web/src/app/app.routes.ts:122-123`) แต่มี `crm/lead` = Lead คำใหม่ · ระวังตอนอ่าน spec

## 5. ข้อตกลง UI ร่วมที่ควรเก็บไว้

> แต่ละข้อ: ของเดิมทำอย่างไร (JSF / web / mobile) → ข้อเสนอให้ระบบใหม่ใช้ตรงกันทุกหน้าจอ · ข้อเสนอ = ความเห็นจากการอ่านโค้ด ยังไม่ใช่ข้อตัดสินของ BA

### 5.1 แบ่งหน้า / โหลดเพิ่ม

| ชุด | ทำอย่างไร | อ้างอิง |
|---|---|---|
| API ใหม่ (มาตรฐาน) | `page` เริ่ม 1 · `perPage` ค่าเริ่ม 20 สูงสุด 100 · `meta {page, perPage, total, totalPages}` · เพดาน `page × perPage ≤ 10,000` | CLAUDE.md ส่วน 5 (API-26–31) |
| web: ตารางรายการหลัก | 20 ต่อหน้า · เลื่อนถึงท้าย = โหลดหน้าถัดไป (infinite scroll) · หน้าแรก CRM: ระยะ 80px + ปุ่ม "โหลดเพิ่ม" หลังได้หน้าว่าง 5 ครั้ง | `web/src/app/features/home/home.engine.ts:2649-2654,2667-2669` · `web/src/app/features/leads/leads.live.ts:198-262` |
| web: Board (โอกาสขาย / ปฏิทิน) | โหลดเพิ่มทีละคอลัมน์ · โอกาสขาย = `activityId` + `page` · ปฏิทิน = `perColumn ≤ 50`, หน้าละ 20 ต่อคอลัมน์, `column` + `columnOffset` | `web/src/app/core/live/opportunities-v2.live.ts:499-514` · `web/src/app/features/schedule/schedule-fetch.live.ts:246-265` (ข้อ 2.3) |
| web: Smart Doc · popup ของ Sales Dashboard | ปุ่ม ก่อน / ถัดไป + เลือก perPage 20 / 50 / 100 | `web/src/app/features/smart-doc/smart-doc-list.ts` (ข้อ 2.5) · `web/src/app/features/sales-dashboard/sales-dashboard.rows.ts:38-40` |
| web: ประวัติ / ตัวเลือกใน popup | ประวัติ 20 ต่อหน้าเลื่อนโหลดต่อ · ตัวเลือกสินค้า / เอกสารต้นทาง 50 · ตัวเลือก master 100 · รายชื่อพนักงาน วน 100 × สูงสุด 20 หน้า | ข้อ 2.2 · 2.3 · 2.5 · 2.6 |
| web: แชท | รายการห้องโหลดเพิ่มทีละ 20 | `web/src/app/features/chat/chat.engine.ts:416-460` |
| mobile | `infinite_scroll_pagination` · page เริ่ม 1 · 20 ต่อหน้า · ลูกค้าเป้าหมายไม่มี total = ได้ < 20 คือหน้าสุดท้าย · แชทอ่าน `meta` จาก header | ข้อ 3.8 |
| JSF (sm เดิม) | ส่วนใหญ่ `page` + `perPage` (ค่าเริ่ม 20) · ใบรับเงินเดิมใช้ `page=0&pageSize=` (**เริ่ม 0**) · บางจุดดึงก้อนใหญ่ `pageSize=500` / `1000` | `jsrc/com/ace/manage/content/RvApiService.java:180-187` · `jsrc/com/ace/manage/content/DashboardApiService.java:35-43` · ภาคผนวก A.7 |

- ข้อเสนอ: ใช้ `page` เริ่ม 1 + `perPage` ทุก endpoint · รายการยาวบนเว็บ = infinite scroll 20 · ตารางเอกสาร = ปุ่มหน้า + 20/50/100 · Board = โหลดเพิ่มต่อคอลัมน์ · ห้าม UI วนดึงทุกหน้าเพื่อทำ dropdown (ให้ API มี search + เพดาน)

### 5.2 วันที่ / เวลา / เขตเวลา

| ชุด | แสดง | ส่ง API | อ้างอิง |
|---|---|---|---|
| web ทั่วไป | `dd/MM/yyyy h:mm AM` แบบ en-GB ปี ค.ศ. (`formatBangkokDateTime`) · ทุกเวลาแปลงเป็น `+07:00` | `withBangkokOffset` / `bangkokWallClockJson` | `web/src/app/core/time/bangkok-time.ts:196,213-265` |
| web ตั้งค่า (master) | `dd/MM/yyyy` · วันเวลา `dd/MM/yyyy HH:mm` | `YYYY-MM-DD` | `web/src/app/features/settings/settings.util.ts` |
| web DrillDown | `dd/MM/yyyy` (+ `HH:mm`) · บังคับปฏิทินเกรกอเรียน `th-TH-u-ca-gregory` | — | `web/src/app/features/drilldown/drilldown.engine.ts:160-179,546-548` |
| web Forecast | `dd/MM/yyyy HH:mm` **ปี พ.ศ. (+543) เมื่อภาษาไทย** ค.ศ. เมื่ออังกฤษ (BRD FC-46) · ตามเขตเวลาบริษัท | — | `web/src/app/features/forecast/forecast.format.ts:47-108,151-157` |
| web แชท | ภาษาไทยแสดง พ.ศ. | — | `web/src/app/features/chat/chat.engine.ts:2171-2173` |
| mobile | `dd/MM/yyyy` ปี ค.ศ. · ชื่อเดือนไทยในรายละเอียดโอกาสขาย · มีตัวช่วย +543 แต่ไม่ได้ใช้ (ยังไม่ยืนยัน) | `yyyy-MM-dd` / `yyyy-MM-ddTHH:mm:ss` | `mobile/lib/utils/common.dart:27-31` |
| JSF | ตัวกรองรายงาน `dd/MM/yyyy` | (ตาม servlet) | `jsf/report.xhtml:325-329` |
| API ใหม่ | — | วันที่ `YYYY-MM-DD` (Asia/Bangkok) · เวลาเกิดเหตุการณ์ RFC 3339 UTC มีมิลลิวินาที ลงท้าย `Z` | CLAUDE.md ส่วน 5 (API-14–18, API-36–43) |

- ข้อเสนอ: แสดง `dd/MM/yyyy` + `HH:mm` (24 ชม.) ทุกหน้า · เลือกให้ชัดว่าภาษาไทยใช้ พ.ศ. หรือ ค.ศ. (ตอนนี้ Forecast + แชทใช้ พ.ศ. · DrillDown บังคับ ค.ศ. · ส่วนอื่น ค.ศ. = **ไม่มีกติกากลาง** · ยังไม่ยืนยันว่า BA ต้องการแบบไหน) · แปลงเขตเวลาจุดเดียวในชั้นกลางของ client

### 5.3 ตัวเลข / เงิน / ปัดเศษ

| ชุด | ทำอย่างไร | อ้างอิง |
|---|---|---|
| web โอกาสขาย | `toLocaleString()` (ตาม locale ของเบราว์เซอร์) · input กรองตัวเลข | `web/src/app/features/opportunity-detail/opportunity-detail.engine.ts:881-885,4646-4680` |
| web DrillDown | คอลัมน์ชื่อมี "วงเงิน / ราคา / ยอด / มูลค่า" = คั่นหลักพัน · `toLocaleString('en-US')` | `web/src/app/features/drilldown/drilldown.engine.ts:160-179` |
| web Forecast / Dashboard | `B()` จำนวนเต็มคั่นหลักพัน · `money2()` ทศนิยม 2 + รหัสสกุลเงิน · `sgn()` แสดง `+` / `−` / `±0` | `web/src/app/features/forecast/forecast.format.ts:47-72` |
| web sales-docs (mock) + JSF | `round2(n) = Math.round(parseFloat((n*100).toPrecision(15))) / 100` (ปัดครึ่งขึ้นหลังแก้เศษ float) · จำนวนแสดงได้ 5 ตำแหน่ง · VAT 7% ตายตัว · ตัวอักษรบาทไทย (`bahtText`) | `jsf/../resources/support/sales_doc_items.js:44-58` (ภาคผนวก A.6.1) · ข้อ 2.5 |
| web Smart Doc | คำนวณยอดแสดงผล แต่ server ตรวจผลรวม · **ไม่มี** ตัวอักษรบาท | ข้อ 2.5 |
| mobile | `#,##0.##` + ` THB` · เงินเป็น `double` | `mobile/lib/models/opportunity/opportunity_models.dart:33-34` |
| API ใหม่ | เงิน = string ทศนิยม + สกุลเงินแยก · `BigDecimal` + `RoundingMode` ตามชนิด | CLAUDE.md ส่วน 5 · 5.6 |

- ข้อเสนอ: server เป็นเจ้าของยอดเงินทุกตัว (client คำนวณเพื่อแสดงตัวอย่างเท่านั้น) · รูปแบบแสดงเงิน = คั่นหลักพัน ทศนิยม 2 ตามสกุลเงิน · ห้ามใช้ `toLocaleString()` ที่ไม่ระบุ locale · ตัวอักษรบาทไทย + จุดปัดของ VAT ต่อแถว / ต่อเอกสาร ต้องตัดสินที่ API (ภาคผนวก A.6.2)

### 5.4 ภาษา

| ชุด | ทำอย่างไร | อ้างอิง |
|---|---|---|
| web | th / en · พจนานุกรม 3 ชุดต่อภาษา (`{lang}.json` แปลงจาก messages ของ Java เดิม · `app.{lang}.json` · `master-data.{lang}.json`) · หาคำ: ภาษาที่เลือก → ไทย → แสดง key · สลับไม่ต้อง reload · จำใน localStorage `ts.lang` · ข้อความไทยบางส่วนยังฝังในโค้ด (AI HUB) | `web/src/app/core/i18n/i18n.service.ts:13-17,42-51` · `web/src/app/core/prefs/prefs.service.ts:8,64-66` · ข้อ 2.6 |
| mobile | ประกาศ th / en แต่ splash บังคับไทยทุกครั้ง · ข้อความส่วนใหญ่ฝังไทยในโค้ด | `mobile/lib/main_app.dart:41-49` · `mobile/lib/modules/splash/controller/splash_controller.dart:127-131` |
| JSF | ใช้ resource bundle ของ Java (`label.*`) ผ่าน template (ยังไม่ยืนยันว่ามีปุ่มสลับภาษา) | ภาคผนวก A.4 |
| API ใหม่ | ข้อความ error 2 ภาษาตาม `Accept-Language` (ไม่ส่ง = ไทย) | CLAUDE.md ส่วน 5 (API-21, API-25) |

- ข้อเสนอ: client ส่ง `Accept-Language` ตามภาษาที่เลือก · ข้อความทุกจุดผ่านพจนานุกรม (รวมมือถือ) · master data มีชื่อ 2 ภาษาจาก server

### 5.5 การแสดง error

| ชุด | ทำอย่างไร | อ้างอิง |
|---|---|---|
| web | ลำดับเลือกข้อความ: (1) รหัสที่รู้จัก เช่น `VERSION_CONFLICT`, `FIELD_NOT_EDITABLE`, `OPPORTUNITY_*`, `CONTACT_ACTIVITY_DELETE_WINDOW_EXPIRED` (2) ประโยคจาก service ถ้าเป็น 4xx (ไม่ใช่ 401) + หน้าเป็นไทย + ≤ 200 ตัวอักษร (3) ประโยคตาม status 400 / 401 / 403 / 404 / 409 / 413 / 422 / 429 / 500 / 502 / 503 / 504 · ต่อท้าย `(รหัสอ้างอิง: <traceId>)` · popup SweetAlert | `web/src/app/core/http/user-error.ts:22-42` · `web/public/assets/i18n/app.th.json:2197-2222` · `web/src/app/core/dom/swal.ts` |
| web ตรวจค่าก่อนส่ง | ห้ามพิมพ์อักขระพิเศษ ``<>"'`\;\|{}[]$^~`` (ช่อง url / email ผ่อน) · รูปเบอร์ตามประเทศ (เตือนอย่างเดียว server ตัดสิน 422 `INVALID_PHONE_FORMAT`) | `web/src/app/core/dom/input-guard.ts:41-50` · `web/src/app/core/dom/phone-rules.ts:10-13` |
| mobile | โหลดครั้งแรกล้ม = ข้อความกลางจอ + "ลองอีกครั้ง" · บันทึกล้ม = `CommonDialog` + ข้อความ server · สำเร็จ = snackbar 2 วินาที · อ่านได้แค่รูป error เดิม (`message` / `error` string) | ข้อ 3.8 |
| JSF | `crmErrText()` ต่อ `failMessage` / `message` / `error.message` / `description` / `details` ด้วย " - " (เว็บ port มาเป็น `errorText`) · API ที่ไม่มี session ตอบ `{authRequired:true}` | `web/src/app/core/http/api-error.ts:33-60` · `jsrc/com/ace/spring/servlet/login/SessionTokenFilter.java:24,129` |
| API ใหม่ | `{timestamp, status, message, error: {code, description, details[{field, code, message}], traceId}}` ทุกกรณี | CLAUDE.md ส่วน 5 (API-20–24) |

- ข้อเสนอ: client ทุกชุดแสดงจาก `error.code` ก่อน (มีพจนานุกรมรหัส) แล้วค่อย `description` · 422 ชี้ช่องตาม `details[].field` · แสดง `traceId` ให้ผู้ใช้แจ้งทีมได้ · การกันอักขระพิเศษเป็นแค่ UX ฝั่ง server ต้องตรวจเอง · มือถือต้องอ่านรูป error ใหม่ก่อนย้ายมา svc

### 5.6 session หมดอายุ / login ที่เดียว / เปลี่ยนบริษัท

| เรื่อง | JSF | web | mobile |
|---|---|---|---|
| ที่เก็บ token | HttpSession (`ss_access_token` …) · ภาคผนวก A.2 | sessionStorage `ts_auth` (แต่ละแท็บแยก · ยังไม่ยืนยันบนเบราว์เซอร์จริง) · `web/src/app/core/auth/token.store.ts:5-23` | secure storage `TS_*` · ข้อ 3.4 |
| อายุ session / ไม่มีการใช้งาน | HttpSession 180 นาที (`jsf/../WEB-INF/web.xml:80-84`) | เตือน 25 นาที · ออก 30 นาที · นับเฉพาะ `pointerdown` `keydown` `wheel` `touchmove` · แชร์ข้ามแท็บด้วย localStorage `ts_last_activity` · `web/src/app/core/auth/idle-activity.ts:5-9` · `web/src/app/core/auth/idle-timeout.service.ts:10,54,93-114` | ไม่มี idle timeout · token หมด = กลับหน้า login |
| ต่ออายุ token | (ยังไม่ยืนยัน) | refresh ก่อนหมด 90 วินาที · ใกล้หมด < 30 วินาที refresh ก่อนส่ง · Web Locks `ts-refresh:<username>` กันหลายแท็บ · `web/src/app/core/auth/session-renewal.service.ts:6-10` · `web/src/app/core/auth/auth.service.ts:171-214` | **ไม่มี refresh** · `mobile/SETUP.md:222` |
| เข้าได้ที่เดียว | ไม่มี (ยังไม่ยืนยัน) | 401 `SESSION_REPLACED` → popup "มีการเข้าสู่ระบบจากที่อื่น" | ไม่ทำ (โค้ด duplicate login ถูกคอมเมนต์) |
| employee ถูกปิด / บริษัทเปลี่ยน | — | 401 `EMPLOYEE_INACTIVE` / 409 `COMPANY_NOT_SELECTED` → เลือกบริษัทใหม่ · 409 `COMPANY_CHANGED` → อ่านสิทธิ์ใหม่ + reload · ส่ง `X-Expected-Company` ทุกคำขอ · `web/src/app/core/http/interceptors.ts:109-118,146-222` · `web/src/app/core/auth/auth.service.ts:335-375` | ไม่มีเมนูเปลี่ยนบริษัท (ยังไม่ยืนยัน) |
| ไม่มี session | เปิดหน้า = redirect `/index.face?auth=<code>` · API = 401 `{authRequired:true}` | `authGuard` → `/login?returnUrl=` · popup ตามเหตุ `app.session.<replaced,inactive,idle,expired>` | 401 `token expired` → bottom sheet → `/login` |
| ออกจากระบบ | (ยังไม่ยืนยัน) | ล้าง UI ที่ค้าง + token → Keycloak logout · ออกเพราะ idle = บังคับ `prompt=login` | ลบ `TS_*` + ตัด socket · **ไม่เรียก server** |

- ข้อเสนอ: ใช้ชุดรหัส 401 / 409 ของเว็บเป็นสัญญากลาง (มือถือต้องรองรับด้วย) · บริษัทที่เลือกเก็บฝั่ง server (CLAUDE.md ส่วน 2) · idle 30 นาทีบนเว็บ (FAST-DEBT(REQ) ใช้เท่ากันทุกหน้า) · มือถือต้องมี refresh + logout ฝั่ง server + ลงทะเบียน / ถอด push token

### 5.7 สิทธิ์บนหน้าจอ

- ทุกชุด **fail-closed** (ไม่มีรายการสิทธิ์ = ปิดหมด) และ "หลายรหัสคั่น comma = มีตัวใดตัวหนึ่งพอ" · JSF `commonBean.hasFeature` (`jsrc/com/ace/utils/CommonBean.java:1033-1041`) · web `PermissionService.has` (`web/src/app/core/permissions/permission.service.ts:37-52`) · mobile (`mobile/lib/services/auth_session_service.dart:118-138`)
- ที่มา: JSF / mobile = sm `GET /me/roles` · web = svc `GET /me/permissions` ของบริษัทที่เลือก (`web/src/app/core/auth/keycloak.ts:312-330`)
- ไม่มีสิทธิ์: JSF = หน้า 403 จาก `PageAccessRules` · web = `/forbidden` (pageGuard) และเมนูซ้ายแสดงแต่กดไม่ได้ (`web/src/app/core/navigation/nav.service.ts:45-50`) · mobile = ข้อความ "ไม่มีสิทธิ์ดูข้อมูลโอกาสขาย"
- ข้อเสนอ: UI ใช้สิทธิ์ซ่อน / ปิดปุ่มเท่านั้น · server ตัดสินจริง (403 · 404) · ปุ่มต่อรายการใช้ `allowedActions` ที่ server ส่งมากับเอกสาร (เว็บใช้แล้วกับ Prospect / โอกาสขาย)

### 5.8 อื่น ๆ ที่ควรเก็บ

| เรื่อง | ของเดิม | อ้างอิง |
|---|---|---|
| จำตัวกรองต่อหน้า | sessionStorage `ts.<page>.filter-state:<username>` · ล้างตอน logout | `web/src/app/core/prefs/session-filter.ts:88-90` · `web/src/app/core/dom/session-ui.ts` |
| ขนาดตัวอักษร / ธีม | web: -1 / 0 / +1 = ±2px (`--ts-fs-adj`) + ธีม · mobile: ล็อก scale 1.0 + ธีมสว่าง / มืด | `web/src/app/core/prefs/prefs.service.ts:42` · `mobile/lib/main_app.dart:55` |
| ไฟล์แนบ | web เพดาน 14,680,064 / hard cap 15,000,000 ไบต์ · API ใหม่ 10 MB · มือถือส่งรูป base64 ใน JSON · แปลเอกสาร ≤ 100 MB | `web/config/dev/app-config.json:19-22` · CLAUDE.md 5.1 · ข้อ 3.7 · ข้อ 2.6 |
| กันกดซ้ำ | web ส่ง `Idempotency-Key` กับ POST บางตัว (เช่น เพิ่มผลิตภัณฑ์) · API ใหม่บังคับทุก POST ใน pipeline | ข้อ 2.3 · CLAUDE.md ส่วน 10 S7 |
| ลบภายในเวลา | ลบการติดต่อได้ใน 15 นาที | `web/src/app/core/live/contact-delete-window.ts:5` · ข้อ 2.3 |
| ดึงลงรีเฟรช | มือถือ: แชท · รายละเอียดโอกาสขาย · รายละเอียดลูกค้า | ข้อ 3.8 |
| ชื่อแท็บเบราว์เซอร์ | `<title> · Triple Sale` | `web/src/app/core/navigation/title.strategy.ts` |
| dropdown / autofill | dropdown เปิดลงล่าง · ปิด autofill ยกเว้นหน้า schedule และกลุ่ม lead | `web/src/app/core/dom/open-down-select.ts:43` · `web/src/app/core/dom/no-autofill.ts:29-34` |

## 6. ช่องว่าง / ยังไม่ยืนยัน

### 6.1 ช่องว่างใหญ่ (หน้าจอมีแต่ backend ไม่มี / ยังเป็น mock)

| # | เรื่อง | สภาพตอนนี้ | อ้างอิง |
|---|---|---|---|
| G1 | เอกสารงานขายแบบเต็ม (QT / BK / OB / AQ / AD / RV-02) | JSF บันทึกลง localStorage · เว็บ `sales/docs` เป็น mock · สูตรครบ (งวด · มัดจำ · ไฟแนนซ์ · VAT ต่อแถว · ตัวอักษรบาท · พิมพ์) แต่ไม่มี API · Smart Doc ที่ live ยังไม่มีพิมพ์ / ไฟล์แนบ / วิธีชำระอื่น / ไฟแนนซ์ | ข้อ 2.5 · ภาคผนวก A.5.8 · A.6 · `smart-doc-form.ts:50-54` (FAST-DEBT(REQ)) |
| G2 | เอกสารประกอบ / เอกสารสินเชื่อ 7 ชนิด | JSF ใช้ sm `/documents?formType=` ได้จริง · เว็บ mock เพราะสัญญา API ถูกถอด 17/12 (รอ SPD-N01..05) · ฟอร์ม 7 มี ~300 ช่อง | ข้อ 2.5 · ภาคผนวก A.5.9 |
| G3 | ข้อมูลเพิ่มเติมของ Prospect (extra info) | เว็บบันทึกไม่ได้ (ไม่มี endpoint) · JSF + มือถือใช้ sm `PUT /prospects/{id}/extra-info` | ข้อ 2.2 · 3.3 |
| G4 | รายงาน | เว็บต่อ API ได้ 3 จาก 18 (CRMG10, CRMG11, SUN-LD-04) ที่เหลือ 501 · ผลเป็น HTML ไม่ใช่ PDF / Excel · ตัวกรองนอกจากวันที่ไม่มีผล · DrillDown รหัสเดิม 11 ตัวไม่มีใน API (รอ RP-0) | ข้อ 2.4 · `web/src/app/core/live/report.live.ts:52` |
| G5 | มือถือยังอยู่บน backend เดิมทั้งหมด | ไม่เรียก triplesales-api เลย · login ด้วย auth เดิม · ไม่รองรับรูป error ใหม่ / `maskedFields` / `X-Expected-Company` · ไม่มี refresh · ไม่ลงทะเบียน push token | ข้อ 1.3 · 3.4 · 3.6 · 3.8 |
| G6 | งานภาคสนามบนมือถือ | เช็คอิน / เช็คเอาท์ · แผนที่ · แผนเดินตลาด · คลังสินค้า · สร้าง / ค้นลูกค้า · ตารางนัดหมายหน้าแรก = mock ทั้งหมด · ไม่มีปฏิทินงานบนมือถือ | ข้อ 3.3 |
| G7 | โปรโมชั่น · แผนเดินตลาด · คำร้อง · แต้มสะสม | JSF = mock / JDBC ตรง + เมนูซ่อน · เว็บยังไม่ทำ (ระยะ 7 เลื่อน) | ภาคผนวก A.5.10–A.5.12 · `web/src/app/core/navigation/page-registry.json:908-976` |
| G8 | จัดการ role / สิทธิ์ | เว็บมีแคตตาล็อก + UI แบบ mockup · ไม่มี backend | `web/src/app/core/mock/role-store.ts:7` |
| G9 | แท็บแชทของ Sales Dashboard + การ์ดซ่อน 8 ใบ | mock / ซ่อน · ไม่มี export / print | ข้อ 2.4 |
| G10 | AI HUB / แปลเอกสาร / help / chat-ai บน production | ใช้ได้ผ่าน nginx ของ docker หรือ dev proxy เท่านั้น · FAST-DEBT(SEC) ยังไม่มี gateway production · chat-ai มีแค่ config docker (env อื่นตอบ 503) | ข้อ 2.6 · `web/src/app/features/ai/ai-hub/ai-hub-view.ts:148` |
| G11 | ผู้ช่วยพนักงาน "ตรวจสต็อก" | svc ไม่มีข้อมูลสต็อก · ตอบ notReady | ข้อ 2.6 |
| G12 | ปฏิทินงาน | ไม่มี recurrence · `saleGroupId` ยังไม่รับ (อาจได้ 400) · sort ของ List ถูกละเลย · ตอนสร้างไม่ส่ง status / remark | ข้อ 2.3 |

### 6.2 จุดที่ขัดกัน / เสี่ยงทำผิด

- เพดานไฟล์แนบ: เว็บ 14,680,064 / 15,000,000 ไบต์ กับ API ใหม่ 10 MB (CLAUDE.md 5.1) · ฟอร์ม Prospect กับหน้า list ใช้เพดานต่างกัน (ข้อ 2.2)
- tag ของโอกาสขาย: สูงสุด 5 หรือ 6 ขัดกันในโค้ดเว็บ (ข้อ 2.3)
- มอบหมาย Lead 2 path · แก้ Prospect ทั้ง `PUT` และ `PATCH` · สร้างโอกาสขาย 3–4 ทาง (ข้อ 4.3)
- รูปวันที่: Forecast ใช้ พ.ศ. ส่วนอื่นใช้ ค.ศ. · เงิน: `toLocaleString()` ไม่ระบุ locale ในหน้าโอกาสขาย (ข้อ 5.2 · 5.3)
- การปัดเศษ: JSF / sales-docs ใช้ `round2` ที่แก้เศษ float · Smart Doc ใช้ `Math.round(n*100)/100` ตรง ๆ → preview อาจต่างจาก server 0.01 (ข้อ 2.5)
- RV ส่วนลดท้ายบิลรับเฉพาะบาท แต่ QT / SO / OB รับทั้ง % และบาท (ข้อ 2.5)
- เอกสารประกอบ: รหัสปุ่ม 4 ชนิดผูกกับ role ของอีกชนิด (SV / LA / PA / PP สลับกัน) · docCode ชนิด 1 กับ 2 ซ้ำกัน (CA) (ข้อ 2.5)
- เมนูสร้างเอกสารในหน้าโอกาสขาย: 4 จาก 5 เมนูใช้ไม่ได้ · rvreport ได้ข้อความ ไม่ใช่ PDF (ข้อ 2.3)
- Home: summary ล้ม = แสดงตัวเลขตัวอย่าง `SAMPLE_SUMMARY` (ผู้ใช้อาจเข้าใจว่าเป็นตัวเลขจริง) (ข้อ 2.2)
- page-registry note ของหลายหน้าล้าสมัย (บอก mock แต่โค้ด live แล้ว) · ชื่อสิทธิ์ในเอกสารเก่าของแชทไม่ตรงโค้ด (ข้อ 2.1 · 2.6)
- config เว็บทุก env ชี้ svc ไป `dev-tps` · `config/prod` ไม่มีบล็อก `keycloak` (ข้อ 1.2)
- เว็บไม่มีปุ่มเปลี่ยนบริษัทใน shell (มีแค่หน้า callback ที่เรียก `chooseCompany`) แม้คอมเมนต์ในหน้าตั้งค่าจะพูดถึง · `employeeId` ใน session ฝั่งเว็บเป็น `null` เสมอ (ข้อ 2.1.1)
- หน้า report / sales-dashboard (tabs, `widgets/drill-dialog.ts`) import `core/mock` ตรง → อาจแสดงข้อมูลปลอมแม้โหมด live (ยังไม่ยืนยัน · ข้อ 2.1.6)
- กติกาตั้งค่าที่ฝังในเว็บ (`settings.overrides.ts` · FAST-DEBT(API)): ด่านก่อนสร้าง position / activity · dropdown ที่เว็บเติมเอง · ชื่อ reference ที่ขาด → ควรย้ายไป API (ข้อ 2.1.7)
- `web/CLAUDE.md:100` ยังเขียนว่า master data ผ่าน `/master-service` (ตกรุ่นตั้งแต่ 23/11/2026) (ข้อ 2.1.7)
- มือถือแสดงเลขบัตร / วันเกิด / เบอร์ไม่ปิดบัง (ยังไม่ยืนยันว่า sm ปิดให้หรือไม่) · ลิงก์ไฟล์อาจเป็น URL ที่เก็บไฟล์ตรง (ขัด CLAUDE.md 5.1 ถ้าย้ายมา API ใหม่) (ข้อ 3.3)
- มือถือดึงรหัสลูกค้าทีละใบ (N+1 · 20 ครั้งต่อหน้า) · ห้องผู้ช่วยพนักงานดึงทั้งรายการทุกคำถาม (FAST-DEBT(PERF)) (ข้อ 3.3 · 2.6)
- `/present-ask/:room` เปิดสาธารณะ (กันด้วย rate limit ของ nginx เท่านั้น) (ข้อ 2.6)
- หนี้ JSF ที่ห้ามลอก: JDBC ตรงใน bean / servlet · ต่อ string เข้า SQL (`rvJasperReportUrl`, `SignatureServlet`) · สิทธิ์ชั่วคราวเมื่อดึง roles ไม่ได้ · เลือก dashboard ตามชื่อสาขา · เก็บการจัดวาง widget เป็นไฟล์บน server (ภาคผนวก A.9)

### 6.3 ยังไม่ยืนยัน (ต้องตรวจกับระบบจริง / เจ้าของงาน)

| เรื่อง | ทำไมยังไม่ยืนยัน |
|---|---|
| พฤติกรรมตอนรันจริงทุกหน้า | ไฟล์นี้อ่านโค้ดอย่างเดียว ไม่ได้เปิดแอป / ยิง API |
| DEV ตอบ `/forecast/*` ครบ 16 เส้น · `company.currency` = null บน DEV | FAST-DEBT ในโค้ด (`forecast.endpoints.ts:84`, `forecast.store.ts:361`) |
| response ของ activities summary · board · filter-options · assignee-options · body N4 ของ waitlist | โค้ดเว็บเขียนจากการเดารูป response (ข้อ 2.2 · 2.3) |
| confirm import ของ Lead | ยังไม่เคยยิงจริง (ข้อ 2.2) |
| `/board/chat-master-data?type=branches` ตอบ `{}` → รายชื่อสาขาในตั้งค่าช่องทางแชทว่าง | ไม่ได้เห็นบนจอ (ข้อ 2.6) |
| กติกา admin-tokens ของ AI HUB (`VIEW_ALL` + `AI_ADMIN_USAGE_ALL_BRANCH`) | ไม่ได้อ่าน njs `aih-admin.js` (ข้อ 2.6) |
| field ที่แต่ละเครื่องมือของ AI HUB ส่ง | อ่านจาก `[data-field]` ไม่ครบทุกตัว (ข้อ 2.6) |
| ปลายทางจริงของ `/dashboard/*` และ `/golddashboard/*` ใน JSF · ชื่อบริการ `kpi-gold-service` | ภาคผนวก A.5.1 |
| หน้า JSF `sales_doc_type_list`, `sales_doc_*_form`, `ai_hub` ไม่อยู่ในตารางด่าน = ผ่านโดยไม่เช็กหรือไม่ | ภาคผนวก A.3 |
| JSF มีปุ่มสลับภาษาหรือไม่ · logout ฝั่ง server ของ JSF | ไม่ได้อ่าน template ส่วนนั้น |
| `DELETE /prospects/{id}/attachments/{docNo}` ของมือถือ | path อนุมานจากเว็บ (ข้อ 3.3) |
| sessionStorage ของเว็บทำให้ต้อง login แยกทุกแท็บจริงไหม | ไม่ได้ทดสอบบนเบราว์เซอร์ |
| มือถือ: Face ID บน iOS (ไม่มี `NSFaceIDUsageDescription`) · cleartext HTTP บน Android Dev / UAT · deep link / Keycloak | ไม่พบโค้ด / ค่าใน manifest (ข้อ 3.4 · 3.7) |
| ข้อมูลใน `gold_x_core` (offline cache · ดึงลงรีเฟรชของ `GgwListView`) | ไม่ได้อ่านแพ็กเกจนี้ละเอียด |
| CI ของมือถือ | ไม่พบ workflow ใน repo (ข้อ 3.9) |
| ปี พ.ศ. / ค.ศ. ที่ BA ต้องการ · จะทำต่อหรือเลิกโมดูล G7 | ต้องถามเจ้าของงาน |

### 6.4 ขอบเขตที่ไฟล์นี้ยังไม่ครอบคลุม

- ข้อ 2.1.7 (ตั้งค่า): ยังไม่ได้อ่าน `flow-scroll.ts` · `master-field.ts` · `master-import.ts` ทั้งไฟล์ · `defperm-form.logic.ts` · เลขบรรทัดของ `address-places.ts`
- JSF: ข้ามไฟล์ backup / ตัวอย่าง (`*_bk*`, `example.xhtml`, `AA.xhtml` ฯลฯ · ภาคผนวก A.5.16) · component เอกสารขายบางตัวยังไม่ได้อ่านละเอียด (`sales_doc_vatmode`, `sales_doc_finance_block`, `sales_doc_terms`, `sales_doc_sign`)
- web: `SalesDocCustomer`, `SalesDocAttach`, `SalesDocValidate`, `SalesDocPreview` ไม่ได้อ่านละเอียด · ไฟล์ speaker / hearer / persona ของงานนำเสนอไม่ได้อ่าน (ข้อ 2.5 · 2.6)
- ไม่ได้เทียบกับฝั่ง backend (sm / svc) ว่ากติกาที่ client ตรวจ server ตรวจซ้ำหรือไม่ — ดูไฟล์อื่นในโฟลเดอร์ `docs/legacy-crm/`

## 7. สิ่งที่ระบบใหม่ต้องมี (checklist)

> เกณฑ์ "ครบทุกโมดูล ทำงานเหมือนระบบจริง" = ทุกแถวในข้อ 4.1 ที่ JSF หรือเว็บ **live** ต้องมี API ใหม่รองรับ · แถวที่ mock ทุกชุด = ต้องให้เจ้าของงานตัดสินก่อน · ช่องเลขข้อในวงเล็บ = ที่มาในไฟล์นี้

### 7.1 ส่วนกลาง (ทุกหน้าจอใช้ร่วม)

- [ ] login ผ่าน Keycloak (realm `ace`) ทั้งเว็บและมือถือ + `POST /me/session` เลือกบริษัท + `GET /me/permissions` (2.1.1 · 1.4)
- [ ] รหัส 401 / 409 ชุดเดียวทุก client: `SESSION_REPLACED` · `EMPLOYEE_INACTIVE` · `COMPANY_CHANGED` · `COMPANY_NOT_SELECTED` · `TOKEN_EXPIRED` + header `X-Expected-Company` (5.6)
- [ ] เข้าได้ที่เดียว (เว็บ + แอปนับรวม · CLAUDE.md ส่วน 2) · ปุ่มเปลี่ยนบริษัทใน shell (6.2)
- [ ] refresh token + logout ฝั่ง server บนมือถือ · idle 25 / 30 นาทีบนเว็บ (5.6)
- [ ] รูป response / error ตามมาตรฐาน + พจนานุกรม `error.code` 2 ภาษา + แสดง `traceId` (5.5)
- [ ] `maskedFields` ใน get / list และ client แสดงช่องปิดบังได้ (มือถือยังไม่รองรับ · 6.2)
- [ ] แบ่งหน้า `page` เริ่ม 1 + `perPage` 20 / สูงสุด 100 ทุก list · board โหลดเพิ่มต่อคอลัมน์ (5.1)
- [ ] กติกาวันที่ / ปี พ.ศ.–ค.ศ. / รูปเงิน ชุดเดียว (5.2 · 5.3)
- [ ] `Accept-Language` + master data ชื่อ 2 ภาษา · มือถือเลิกฝังข้อความไทย (5.4)
- [ ] `Idempotency-Key` ทุก POST · `version` + 409 `VERSION_CONFLICT` ทุกการแก้ (2.1.5)
- [ ] ไฟล์แนบ: เพดานเดียวกันทุก client (ตอนนี้ 15 MB / 10 MB / base64) · ดาวน์โหลดผ่าน `downloadUrl` ของ API (5.8 · CLAUDE.md 5.1)
- [ ] ปุ่มต่อเอกสารจาก `allowedActions` ที่ server ส่ง · UI แค่ซ่อนปุ่ม (5.7)
- [ ] export / import (Lead · Prospect · โอกาสขาย · master) ฝั่ง server (2.1.5 · 2.1.7)
- [ ] push: API ลงทะเบียน / ถอด token ของเครื่อง + ส่งตามคน (3.6)
- [ ] ตรวจเวอร์ชันแอป (`latest-version`) ที่ตอบได้จริง (3.3)

### 7.2 CRM

- [ ] หน้าแรก: สรุปตัวเลขโอกาสขาย + ใบใหม่ + นัดหมาย / งานวันนี้ · ไม่แสดงตัวเลขตัวอย่างเมื่อ API ล้ม (4.1 แถว 2)
- [ ] Lead (คำใหม่): CRUD · เปลี่ยนสถานะ · มอบหมาย (path เดียว) · convert · ติดต่อ · ไฟล์แนบ · export / import (แถว 3)
- [ ] Wait list 4 แท็บ + มอบหมาย (แถว 4)
- [ ] Prospect: list / search / duplicate-check / สร้าง / แก้ (`PATCH` อย่างเดียว) / รายละเอียด / ประวัติ / ถังขยะ / ไฟล์แนบ / export / import (แถว 5–10)
- [ ] **ข้อมูลเพิ่มเติมของ Prospect (extra info · CS / PLS / LS / LE / CRM / แบบสำรวจ)** — ยังไม่มีใน API ใหม่ (G3)
- [ ] โอกาสขาย: board / list + filter · สร้าง (logic เดียว) · หัวเอกสาร · tag (ตัดสิน 5 หรือ 6) · ทีม / ผู้รับผิดชอบ / แชร์ · ผลิตภัณฑ์ · workflow (ส่งต่อ / ส่งกลับ / ปิดกลุ่ม / ปิดสำเร็จ–ไม่สำเร็จ) · ประวัติ · ตาราง SLA (แถว 11–17)
- [ ] การติดต่อ: บันทึก · ลบภายใน 15 นาที · รายการรวม (response ให้ชัด) (แถว 18)
- [ ] ปฏิทินงาน: นัดหมาย / งาน · มุมมองปี / เดือน / สัปดาห์ / วัน / board / list · `saleGroupId` · sort · recurrence (ถ้าต้องมี) · บนมือถือด้วย (แถว 19 · G12)

### 7.3 Dashboard · รายงาน · Forecast

- [ ] Sales Dashboard ครบทุกการ์ด + แท็บแชท + สิทธิ์รายการ์ด + export (แถว 20 · G9)
- [ ] Dashboard แยกตามธุรกิจ (GOLD / SUN / บริษัท) แบบตั้งค่าได้ ไม่ผูกชื่อสาขา (ภาคผนวก A.9)
- [ ] DrillDown รหัสเดิม 11 ตัว (T-CS-01 … T-FI-01) หรือ reportKey ใหม่ที่แทนได้ · export ทั้งชุด (แถว 21 · G4)
- [ ] รายงาน 18 ตัว (CRM / SUN / GGW) เป็น PDF / Excel จริง + ตัวกรองครบ + สิทธิ์ `Report_<CODE>_View` (แถว 22 · G4)
- [ ] Forecast 16 endpoint ยืนยันบน DEV · สกุลเงินบริษัท (แถว 23)

### 7.4 เอกสารขาย

- [ ] Smart Doc QT / SO / OB / RV: พิมพ์ · ไฟล์แนบ · วิธีชำระอื่น (เงินสด / งวด / มัดจำ / ล่วงหน้า) · คลังสินค้า · หัก ณ ที่จ่ายหลายค่า (G1)
- [ ] รวมสูตรของเอกสารงานขายแบบ JSF เข้า API: VAT ต่อแถว + จุดปัด · ส่วนลดท้ายบิลเฉลี่ยลงแถว · งวด / มัดจำ / ไฟแนนซ์ / รถเก่า · ตัวอักษรบาทไทย (ภาคผนวก A.6 · 2.5)
- [ ] ใบจอง (BK) · เอกสารรถยนต์ AQ / AD · RV-02 — ตัดสินว่าเป็นชนิดเอกสารใน Smart Doc หรือไม่ (แถว 25)
- [ ] ใบรับเงินเดิม (RV-01 · อนุมัติ · พิมพ์) และไฟล์แนบ RV ที่หน้าโอกาสขาย / มือถือเปิดดู (แถว 26)
- [ ] เมนูสร้างเอกสารจากหน้าโอกาสขายใช้ได้ครบ 5 ตัว · rvreport เป็น PDF (6.2)
- [ ] เอกสารประกอบ / สินเชื่อ 7 ชนิด (รวมใบคำขอสินเชื่อ ~300 ช่อง) + ไฟล์แนบ + สิทธิ์ `Pipeline_Document_<X>_*` ที่ผูกถูกชนิด (แถว 27 · G2)

### 7.5 แชท + AI

- [ ] แชท omnichannel (5 ช่องทาง) + Socket.IO + ผูกแชทกับลูกค้า / สร้างลูกค้าจากแชท + ข้อความด่วน + แชทบอท / KB + ตั้งค่าช่องทาง + QR referral (แถว 32–34 · 46)
- [ ] วิเคราะห์ลูกค้าด้วย AI ใช้ได้ทุก env (ไม่ใช่แค่ docker) (แถว 35 · G10)
- [ ] help assistant · ผู้ช่วยพนักงาน (สถานะการขาย + สต็อก) (แถว 36–37 · G11)
- [ ] AI HUB 33 เครื่องมือ + Admin (token / โควตา / audit) + นำเสนองาน + แปลเอกสาร ผ่าน gateway production ที่ตรวจสิทธิ์ (แถว 38–40 · G10)
- [ ] ห้อง `/present-ask` สาธารณะ: กติกาอายุห้อง / rate limit / moderation ฝั่ง server (6.2)

### 7.6 ตั้งค่า / สิทธิ์

- [ ] master data แบบ metadata (ขั้น · ตาราง · คอลัมน์ · ฟอร์ม · ระดับ S / E / U) ฝั่ง server + ย้ายกติกา overrides ออกจากเว็บ (แถว 41 · 2.1.7)
- [ ] จัดการ role / ตำแหน่ง / สิทธิ์ต่อบริษัท (SEC-50) — ตอนนี้มีแค่ mockup (แถว 42 · G8)
- [ ] สิทธิ์เริ่มต้น Lead / Prospect (defperm) (2.1.7)

### 7.7 มือถือ / งานภาคสนาม (ต้องตัดสินขอบเขตก่อน)

- [ ] ย้ายมือถือมา triplesales-api (G5) — รายการ / รายละเอียดโอกาสขาย · Prospect · การติดต่อ · ไฟล์แนบ · แชท
- [ ] สร้าง / ค้น Prospect บนมือถือ (ตอนนี้ mock) · ปุ่ม "สร้าง Lead" (แถว 6 · 7 · 10)
- [ ] เช็คอิน / เช็คเอาท์ GPS + รูป · แผนที่ · แผนเดินตลาด (แถว 29 · 43 · 44)
- [ ] คลังสินค้า / สินค้า (แถว 45)
- [ ] biometric · กันจับภาพ · ตรวจ root — คงไว้หรือไม่ (แถว 49)

### 7.8 โมดูลที่ต้องให้เจ้าของงานตัดสิน (ทุกชุดเป็น mock / legacy)

- [ ] โปรโมชั่น (แถว 28) · คำร้อง (แถว 30 · เดิม JDBC ตรง) · แต้มสะสม (แถว 31) — ทำต่อ / เลิก / เลื่อน
- [ ] หน้า Log API สำหรับ dev (แถว 50) — คงไว้หรือใช้ log กลางแทน

### 7.9 ห้ามลอกจากระบบเดิม

- [ ] ไม่มี JDBC ตรง / ต่อ string เข้า SQL / สิทธิ์ชั่วคราวเมื่อดึง roles ไม่ได้ / เก็บ layout เป็นไฟล์บน server (ภาคผนวก A.9)
- [ ] ไม่ให้ client เป็นเจ้าของยอดเงิน · ไม่กรองข้อมูลฝั่ง client แทน server (ตัวกรองจังหวัด / อำเภอของ Lead · ตัวกรองคอลัมน์ DrillDown) (2.2 · 2.4)
- [ ] ไม่ดึงทีละแถว (N+1) เพื่อเติมรหัส / ชื่อ (มือถือ Prospect · master list ของเว็บ) (6.2 · 2.1.7)

---

## ภาคผนวก A — หน้า JSF เดิมทีละหน้า

> ใช้กรอกคอลัมน์ "JSF" ในข้อ 4 · ละเอียดกว่านี้ (servlet ทุกตัว · config) ดู `20-bff-servlets-and-pages.md`
> ขอบเขต: หน้า JSF ใน war `crm` (โฟลเดอร์ที่แตกไว้ใน scratchpad `legacy-src/crm`) — อ่านอย่างเดียว ไม่ได้รันระบบจริง
> ทุกข้อมาจากการอ่านโค้ด · พฤติกรรมตอนรันจริงที่ไม่ได้เห็น = (ยังไม่ยืนยัน)

### วิธีอ้างอิงในไฟล์นี้
- `jsf/<ไฟล์>.xhtml:บรรทัด` = `crm/web/pages/...`
- ไฟล์ที่อยู่นอก `web/pages` อ้างแบบ relative จาก `jsf/`:
  - เมนู/แม่แบบจริง = `jsf/../WEB-INF/pages/<ไฟล์>` (ไม่ใช่ `web/WEB-INF/menu.xhtml` ซึ่งเป็นของตัวอย่าง Pandora)
  - หน้า login = `jsf/../index.xhtml`
  - JS = `jsf/../resources/support/<ไฟล์>.js`, `jsf/../resources/js/<ไฟล์>.js`
- `jsrc/com/ace/...:บรรทัด` = `crm/src/java/com/ace/...`
- `jsrc/config.properties:บรรทัด` = ไฟล์ค่าตั้ง (อ้างแค่ "ชื่อ property" ไม่คัดค่า)

### A.1 ภาพรวมสถาปัตยกรรม
- JSF (Jakarta Faces) + PrimeFaces ธีม Pandora · bean เป็น CDI `@Named @ViewScoped` · Faces Servlet map `*.face` และ `*.xhtml` (`jsf/../WEB-INF/web.xml:149-152`, `:201-204`) · session หมดอายุ 180 นาที (`web.xml:80-84`) · state เก็บฝั่ง client (`web.xml:97-100`)
- หน้าส่วนใหญ่เป็น XHTML + JS ก้อนใหญ่ในหน้า ยิง `fetch` ไปที่ **servlet ใน war เดียวกัน** (`/board/*`, `/dashboard/*`, `/golddashboard/*`, `/goldapi/*`, `/rvapi`, `/dashboardapi`, `/chat-api/*`, `/socket.io/*`, `/ai-api/*`, `/aihub/*`, `/aitran`, `/help-api/*`, `/docproxy`, `/docattach`, `/report-pdf`, `/rvreport`, `/rvreceipt`)
- servlet ทำหน้าที่ BFF: แนบ `Authorization: Bearer <ss_access_token>` จาก HttpSession แล้วส่งต่อไป REST เดิม (`jsrc/com/ace/utils/TriplesaleApi.java:94-111`, `jsrc/com/ace/utils/Data_API.java`)
- หน้า "รุ่นเก่า" บางหน้าใช้ JSF action + bean ต่อฐานข้อมูลตรงด้วย JDBC (ดูข้อ 6 "หนี้เดิม")

#### ชื่อ property ของปลายทาง (ไม่คัดค่า)
| property | ใช้ทำอะไร | อ้างอิง |
|---|---|---|
| `triplesale.api.base` | ฐานของ `triplesale-service` (`/triplesale-service/api/v1/...`) | `jsrc/config.properties:11`, `jsrc/com/ace/utils/TriplesaleApi.java:31-33` |
| `triplesale.file.base` | ฐาน URL ไฟล์แนบ | `jsrc/config.properties:15` |
| `triplesale.auth.base` + `triplesale.auth.org` | ฐาน `triplesale-auth` (login / select-org / me/preference) | `jsrc/config.properties:59-61`, `TriplesaleApi.java:39-56` |
| `triplesale.api.dashboard` (+ `.cache.ttl`) | ฐาน `dashboard-triplesale-service` และ `kpi-gold-service` | `jsrc/config.properties:64-67` |
| `triplesale.chat.base` / `triplesale.chat.socket` | บริการแชท + Socket.IO | `jsrc/config.properties:38-43` |
| `triplesale.ai.base` + `triplesale.ai.key` | บริการวิเคราะห์ลูกค้า (chatbot analytics) + help assistant | `jsrc/config.properties:48-49` |
| `aitran.service.base` + `aitran.api.key` | บริการ AI แปลเอกสาร | `jsrc/config.properties:54-55` |
| `aihub.service.base` + `aihub.api.key` + `aihub.menu.enabled` | บริการ AI HUB + สวิตช์เมนู | `jsrc/config.properties:84-86` |
| `triplesale.page.guard.enabled` | เปิด/ปิดด่านสิทธิ์รายหน้า | `jsrc/config.properties:33` |
| `triplesale.api.documents.formtype.style` | ชุดค่า formType เก่า/ใหม่ ของเอกสารประกอบ | `jsrc/config.properties:75` |
| `triplesale.api.branches.base` (ไม่บังคับ) | ฐานแยกของ master branches ตอนเลือกบริษัท | `jsrc/com/ace/spring/servlet/login/LoginProxyServlet.java:436` |
| `triplesale.report.base`, `triplesale.report.<CODE>.jasper`, `triplesale.report.path_logo` | report server Jasper (ไฟล์ `report_config.properties`) | `TriplesaleApi.java:531-579` |
| `drilldown.mock` | เปิดข้อมูลตัวอย่างของ DrillDown | `jsrc/com/ace/manage/content/DrilldownApiService.java:59`, `:386-389` |
| `jdbc*.properties` | ต่อฐานข้อมูลตรง (หน้า/บีนรุ่นเก่า) | ดูข้อ 6 |

### A.2 Login + เลือกบริษัท (`jsf/../index.xhtml`)
- Route: `/<ctx>/index.xhtml` (นอก `pages`) · ไม่ต้องมีสิทธิ์
- ผู้ใช้ทำได้: กรอก Username/Password → ถ้าระบบตอบ `ORG_REQUIRED` ให้เลือกสาขา/บริษัท → เข้าหน้า Dashboard
- ตรวจค่าฝั่ง client: ว่าง = "กรุณาระบุ Username และ Password" (`jsf/../index.xhtml:493-496`) · ต้องเลือกบริษัทก่อนกด (`:598-602`) · ลืมรหัส = แค่ข้อความให้ติดต่อผู้ดูแล (`:452-455`)
- จำ login ใน `sessionStorage` (`ts_login`, `ts_username`) แล้ว redirect อัตโนมัติ (`:33-44`, `:476-477`)
- หลังสำเร็จไป `pages/index.face?pid=1&page_id=1&act=1&navbar_menu=navbar_menu_home` (`:414`)

| Method | Path จริง (หน้าเรียก) | Backend ปลายทาง | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| POST | `/login_proxy` `{action:"login",...}` | POST `{auth}/triplesale-auth/api/v1/auth/login` | login | `jsf/../index.xhtml:409,458-471` · `jsrc/com/ace/spring/servlet/login/LoginProxyServlet.java:172,254` |
| POST | `/login_proxy` `{action:"branches"}` | GET `{api}/triplesale-service/api/v1/master-data/branches` (ใช้ pending token) | รายการบริษัทให้เลือก (`id/nameTh/name/code`) | `index.xhtml:562,572-585` · `LoginProxyServlet.java:414-496` |
| POST | `/login_proxy` `{action:"select-org",org}` | POST `/triplesale-auth/api/v1/auth/select-org` | ยืนยันบริษัท ได้ token จริง | `index.xhtml:607` · `LoginProxyServlet.java:506-572` |
| (server ทำต่อเอง) | — | GET `/triplesale-service/api/v1/auth/user-detail` | เก็บ `ss_user_detail`, `ss_branch_code`, `ss_employee_id`, `ss_profile_name` | `LoginProxyServlet.java:178,699-767` |
| (server ทำต่อเอง) | — | GET `/triplesale-service/api/v1/me/roles` | เก็บรายชื่อสิทธิ์ใน `ss_roles` | `LoginProxyServlet.java:183,788-836` |

- token เก็บใน HttpSession: `ss_access_token`, `ss_refresh_token`, `ss_token_expires` (`LoginProxyServlet.java:654-667`) · มี "สิทธิ์ชั่วคราว" ตอนดึง roles ไม่ได้ (`:847-862`) (ควรตัดทิ้งในระบบใหม่)
- ทางเข้าอื่นที่ยังมีในโค้ด: `/loginsso`, `/login_do`, `/login_error` (`jsrc/com/ace/spring/servlet/login/loginsso.java:32`, `login_do.java:20`, `login_error.java:20`) · หน้า `jsf/../dev.xhtml` มีลิงก์ SSO สำหรับ dev (ไม่คัดค่า)

### A.3 โมเดลสิทธิ์ของหน้า JSF
1. **สิทธิ์มาจาก backend** — GET `/me/roles` ตอน login → `ss_roles` (`LoginProxyServlet.java:788-836`)
2. **เช็กในหน้า** — `#{commonBean.hasFeature('KEY')}` → `SessionRoles.hasRole` (`jsrc/com/ace/utils/CommonBean.java:1033-1035`) · รับหลาย key คั่น comma = มีตัวใดตัวหนึ่งพอ (เช่น `CRM_RV_View,CRM_RV_Edit,FEATURE_CRM_Document`) · `hasFeaturePrefix` (`:1041`) · `isSuperAdmin` (`:1050`) · `isApiLogVisible` (`:1063`) · `isAiHubEnabled` = property `aihub.menu.enabled` (`:1074-1076`)
3. **ด่านรายหน้า (server)** — `SessionTokenFilter` + `PageAccessRules` (`jsrc/com/ace/spring/servlet/login/SessionTokenFilter.java:46-53`, `jsrc/com/ace/spring/servlet/login/PageAccessRules.java:49-125`)
   - filter ครอบ `/pages/*`, `/board/*`, `/rvapi`, `/dashboardapi`, `/dashboard/*`, `/golddashboard/*`, `/api/*`, `/chat-api/*`, `/ai-api/*`, `/help-api/*`, `/rvreceipt`, `/rvreport`, `/report-pdf`, `/docproxy`, `/docattach`
   - ไม่มี session: เปิดหน้า = redirect `/index.face?auth=<code>` (`SessionTokenFilter.java:101,120-125`) · เรียก API = 401 JSON `{authRequired:true}` (`:24,129`) · ไม่มีสิทธิ์ = หน้า 403 (`:230-252`) · ปิดด่านได้ด้วย `triplesale.page.guard.enabled` (`:201`)
   - ตารางหน้า → สิทธิ์ (`PageAccessRules.java:49-125`):

| หน้า | สิทธิ์ที่ต้องมี |
|---|---|
| `chatbot` | `MODULE_CHATBOX` |
| `dashboard`, `dashboard_sun`, `dashboard_gold`, `dashboard_company`, `dashboard_kpi_frame`, `dashboard_calendar_frame` | `FEATURE_CRM_Dashboard` |
| `drilldown`, `drilldown_tcs01` | `CRM_Dashboard_View` |
| `contracts`, `contracts_master_data`, `supporting_documents` | `FEATURE_CRM_Prospect` |
| `lead`, `lead_detail`, `lead_detail_step`, `lead_detail_sub1`, `lead_detail_sub3`, `lead_step` | `FEATURE_CRM_Lead` |
| `activity`, `activity_step`, `contact_history` | `FEATURE_CRM_ContactActivity` |
| `schedule` | `FEATURE_CRM_Calendar` |
| `sales_document`, `_2`…`_7`, `sales_document_sub_2`…`_7`, `sales_doc`, `sales_doc_pay`, `sales_doc_rv`, `sales_doc_rv_list`, `quotation`, `AA` | `FEATURE_CRM_Document` |
| `report` | `FEATURE_CRM_Report` |
| ตั้งใจไม่กั้น: `index`, `ai_translator`, `market_plan*`, `promotion*`, `pt_*`, `tk_dashboard`, `underconstruction` | — (คอมเมนต์ `PageAccessRules.java:116-124`) |

   - `super_admin` ผ่านทุกหน้า · หน้า `sales_doc_type_list`, `sales_doc_*_form`, `index`, `ai_hub` ไม่อยู่ในตาราง (ยังไม่ยืนยันว่าผ่านโดยไม่เช็ก)
4. **ด่านใน servlet** (ตัวอย่าง) — `/board/leads`, `/board/lead` ต้อง `CRM_Lead_View` (`jsrc/com/ace/manage/content/LeadsBoardServlet.java:49`, `LeadDetailServlet.java:51`) · `/rvapi?action=create|attach` ต้อง `CRM_RV_View,CRM_RV_Edit,FEATURE_CRM_Document` (`jsrc/com/ace/spring/servlet/RvApiServlet.java:66,128,135`) · `/report-pdf` ต้อง `Report_<CODE>_View` (`jsrc/com/ace/spring/servlet/ReportPdfServlet.java:108`) · `/board/drilldown` ต้อง `CRM_Dashboard_View` (ยกเว้นโหมด mock) · `/board/chat-prospect-create` ต้อง `Chat_Prospect_Create` (`ChatProspectCreateServlet.java:47`) · `/ai-api/*` ต้อง `MODULE_CHATBOX` + `Chat_AI_Analytics_AI` (`jsrc/com/ace/spring/servlet/AnalyticsApiProxy.java:111`) · `/chat-api/*` เช็ก `MODULE_CHATBOX` + สิทธิ์ย่อยตาม path (`ChatApiProxy.java:108-146`)

### A.4 โครงเมนู
> ไฟล์เมนูใน `web/WEB-INF/menu.xhtml`, `groupedMenu.xhtml`, `ungroupedMenu.xhtml`, `topbar.xhtml`, `template.xhtml` (ชั้นบนสุดของ WEB-INF) เป็นของตัวอย่าง Pandora (UI Kit / Prime Blocks / โปรไฟล์ตัวอย่าง) ไม่ใช่เมนูจริง · เมนูจริงอยู่ `web/WEB-INF/pages/`

#### A.4.1 แถบซ้าย (`jsf/../WEB-INF/pages/groupedMenu.xhtml`)
| ลำดับ | ป้าย | เปิดหน้า | เงื่อนไขแสดง | อ้างอิง |
|---|---|---|---|---|
| โลโก้ | — | `dashboard.face?pid=1&page_id=1&act=1&navbar_menu=navbar_menu_sun` | `hasFeature('FEATURE_CRM_Dashboard')` (ไม่มี = กดไม่ได้) | `:234-245` |
| 1 | แต้มสะสม (`label.tk.title`) | `tk_dashboard.face?...navbar_menu=navbar_menu_point` | `rendered="false"` (ซ่อนถาวร) | `:253-260` |
| 2 | คำร้อง (`label.menu.petition`) | `underconstruction.xhtml?navbar_menu=navbar_menu_ticket` | `rendered="false"` | `:263-270` |
| 3 | CRM | `index.face?...navbar_menu=navbar_menu_home` | `hasFeature('MODULE_CRM')` | `:272-279` |
| 4 | งานขาย (`label.menu.sales`) | `sales_doc_rv_list.xhtml?navbar_menu=navbar_menu_sale` | `hasFeature('FEATURE_CRM_Document')` | `:282-289` |
| 5 | คลังสินค้า / การตลาด | `underconstruction.xhtml` | `rendered="false"` | `:291-304` |
| 6 | รายงาน (`label.template.report`) | `report.xhtml?navbar_menu=navbar_menu_report` | `hasFeature('FEATURE_CRM_Report')` | `:315-322` |
| 7 | AI HUB | `ai_hub.face?pid=1&page_id=16&act=16&navbar_menu=navbar_menu_aihub` | `commonBean.aiHubEnabled` | `:329-336` |
| ล่าง | ปุ่มแชท | `chatbot.face?...page_id=14&act=14&navbar_menu=navbar_menu_chat` (หรือ overlay แชทย่อ) | `hasFeature('MODULE_CHATBOX')` | `:340-348` |
- สคริปต์ไฮไลต์เมนูตาม `navbar_menu` (`:364-476`) · เมนู `po:menu` เดิมของ Pandora ถูกปิด `rendered="false"` (`:480+`)

#### A.4.2 แถบบน (`jsf/../WEB-INF/pages/topbar.xhtml`)
- แท็บที่แสดงขึ้นกับ "กลุ่มเมนูซ้าย" ที่เลือก (`navbar_menu` เก็บใน session `ss_param_navbar`, ค่าระบบ `CRM_OPEN_TOPBAR_PAGES`) — `CommonBean.viewTopbarPage` (`jsrc/com/ace/utils/CommonBean.java:435-532`):
  - `navbar_menu_home` → แท็บ 001, 002, 003, 004, 005, 007, 012 · `navbar_menu_ticket` → 008, 009, 010 · `navbar_menu_point` → 008, 011 · `navbar_menu_chat` → 013 · `navbar_menu_ai` → 014 · `navbar_menu_sun` → 001 · ค่าอื่น = เปิดทุกแท็บ

| แท็บ | ป้าย | เปิดหน้า | สิทธิ์ | อ้างอิง (topbar.xhtml) |
|---|---|---|---|---|
| 008 | Home | `tk_dashboard.face` | — | `:25-30` |
| 014 | AI แปลเอกสาร | `ai_translator.face?...navbar_menu_ai` | — | `:33-38` |
| 001 | Dashboard | `index.face?pid=1&page_id=1&act=1` | `FEATURE_CRM_Dashboard` | `:233-238` |
| 002 | ลูกค้าเป้าหมาย | `contracts.face?...page_id=2&act=2&action_type=list` | `FEATURE_CRM_Prospect` | `:239-244` |
| 003 | โอกาสขาย | `lead.face?...page_id=3` | `FEATURE_CRM_Lead` | `:245-250` |
| 004 | การติดต่อ | `activity.face?...page_id=4` | `FEATURE_CRM_ContactActivity` | `:251-256` |
| 005 | ปฏิทินงาน | `schedule.face?...page_id=5&sub_id=1` | `FEATURE_CRM_Calendar` | `:257-262` |
| 006 | เอกสารการขาย (dropdown) | `quatat.face` (qt), `AA.face?tx_type=so/ob/rv/pv` | ซ่อน `display:none` | `:263-279` |
| 007 | ข้อมูลประกอบ | `sales_document.face` (ใบเจตจำนง act 71), `_2` (นิติกรรม/สินเชื่อ 72), `_3` (Service Contract 73), `_4` (สัญญากู้ 74), `_5` (อนุมัติสินเชื่อเบื้องต้น 75), `_6` (สัญญาโครงการ 76), `_7` (ใบคำขอสินเชื่อ 77) | `FEATURE_CRM_Document` | `:280-296` |
| 007 › DrillDown | — | `drilldown.face?code=` T-CS-01, T-PLS-01..03, T-LS-01..05, T-LE-01, T-FI-01 (act 78-88) | `CRM_Dashboard_View` | `:297-314` |
| 009 | รายการลูกค้า | `pt_customer_list.face` | — | `:320-325` |
| 010 | รายการคำร้อง | `pt_petition_list.face` | — | `:326-331` |
| 012 | แผนเดินตลาด | `market_plan.face`, `market_plan_map.face` | `rendered="false"` | `:334-346` |
| 011 | โปรโมชั่น | `promotion.face` | — | `:347-352` |
| 013 | แชท | `chatbot.face` | — | `:353-358` |
| AI HUB (เมื่อ `navbar_menu_aihub` + `aiHubEnabled`) | Admin (super_admin เท่านั้น: overview/company/quota/audit/system) · Document AI (act 17) · Content Creation (18) · Developer AI (19) · Knowledge & Strategy (20) · งานเขียน/HR (22) · Customer brief (21, ต้อง `CRM_Prospect_View`) | `ai_hub.face?tool=...` | ตามที่ระบุ | `:48-227` |

- หน้า "งานขาย" มีแถบแท็บของตัวเองแทน topbar (`jsf/components/sales_doc_tabs.xhtml:25-36`): ใบรับเงิน (`sales_doc_rv_list`) · ใบรับเงิน RV-02 · ใบเสนอราคา · ใบจอง · ใบส่งสินค้า · ใบเสนอราคารถยนต์ · ใบจองรถยนต์ (ทั้งหมดยกเว้นใบรับเงินเดิม เปิด `sales_doc_type_list.xhtml?doc=<key>`) · ใบสั่งขาย (`so`) ถูกถอดออก (`jsf/sales_doc_type_list.xhtml:14`)
- ส่วนเสริมใน template: ผู้ช่วย Help (`jsf/../WEB-INF/pages/ai_menu.xhtml` → `/help-api/ask` `:854`, `/help-api/images/` `:922`, เมนูจาก `resources/mock/ai_menu.json` `:540`) · หน้า Log API (`jsf/../WEB-INF/pages/api_log.xhtml` → `/board/api-log` `:196`) · แชทย่อ (`quickchat.xhtml`)

### A.5 รายหน้า แยกตามโมดูลธุรกิจ
> ทุก path ฝั่ง backend ด้านล่างต่อท้ายฐาน `triplesale.api.base` เว้นแต่เขียนไว้ · `svc` = `/triplesale-service/api/v1` · `dash` = `/dashboard-triplesale-service/api/v1` (ฐาน `triplesale.api.dashboard`)
> servlet อยู่ `jsrc/com/ace/manage/content/` เว้นแต่ระบุ `spring/servlet/`

#### A.5.1 หน้าแรก / Dashboard
- Route/ไฟล์หลัก: `jsf/index.xhtml` (หน้าแรก CRM, title "CRM Dashboard" `:8`) · `jsf/dashboard.xhtml` (แดชบอร์ดผู้บริหาร) · fragment `dashboard_company.xhtml`, `dashboard_gold.xhtml`, `dashboard_sun.xhtml` · frame `dashboard_calendar_frame.xhtml`, `dashboard_kpi_frame.xhtml` · `tk_dashboard.xhtml`
- สิทธิ์: `FEATURE_CRM_Dashboard` (ด่านหน้า dashboard*) · หน้าแรก `index` ไม่อยู่ในตารางด่าน

| หน้า | ทำอะไร | bean หลัก | servlet ที่เรียก |
|---|---|---|---|
| `index.xhtml` | หน้าแรก CRM: การ์ดสรุปโอกาสขาย, ปฏิทินนัดรายเดือน/วัน, ตารางโอกาสขายแบบแบ่งหน้า, มอบหมายงาน, เพิ่มนัดหมาย (work_modal) · โค้ดอยู่ `jsf/../resources/js/dashboard.js` (`jsf/index.xhtml:1077`) | `commonBean` (i18n) | `/dashboardapi`, `/board/leads`, `/board/lead`, `/board/lead-assign`, `/board/master/activity-groups`, `/board/movement-types`, `/board/sale-groups`, `/board/sale-persons`, `/board/employees`, `/docproxy`, (work_modal) `/board/schedule/add`, `/board/schedule/edit` |
| `dashboard.xhtml` | ตัวห่อ: ถ้า `ss_branch_code` เป็น Gold ใช้ `dashboard_gold` ไม่งั้น `dashboard_company` (`:2014-2015`) · โหลด ECharts 5.6.0 (`:20`) | — | — |
| `dashboard_company.xhtml` | แดชบอร์ดสาขาทั่วไป/SUN: กราฟแนวโน้ม, กลุ่มงาน, CS, ประเทศ, funnel, pipeline, KPI สถานะ, ผลงานพนักงาน, รายการ pending/completed · จัดวาง widget ได้ (บันทึกต่อพนักงาน) · ฝังปฏิทินและ KPI เป็น iframe srcdoc (`:6992`, `:7021`) | `dashboardView` | `/dashboard/chart-single` (`:1733`), `/dashboard/widget-layout` (`:1818`), `/dashboard/months` (`:2318`), `/dashboard/masterdata-all` (`:3882`), `/dashboard/employee-performance` (`:4054`), `/dashboard/pipeline` (`:4624`), `/dashboard/employee-leads` (`:5815`), `/dashboard/customer_status_list` (`:6850`), `/dashboard/masterdata-activitystep` (`:6951`), `/dashboard/api/v1/sundashboard/*` (`:7271-7280`) |
| `dashboard_gold.xhtml` | แดชบอร์ดสาขา GOLD: ตัวกรองปี/เดือน/แหล่งที่มา/กลุ่ม/อาชีพ/ประเทศ (`:25-108`), modal ตัวกรอง (`:114`), แท็บปฏิทินงาน + KPI-EventMovement (`:212-219`, `:752`) | `goldDashboardView` | `/golddashboard/*` (`:827`), `/goldapi/*` (แทน `__GOLDAPI__` ใน frame `:4951-4960`) |
| `dashboard_sun.xhtml` | fragment แดชบอร์ดสาขา SUN: radio ฐานวันที่, ปี/เดือน/ช่วงวัน/ประเภทรายการ (`:6-111`) · ยังอยู่ในตารางด่าน แต่ `dashboard.xhtml` include แค่ gold/company (ยังไม่ยืนยันว่ายังใช้) | `dashboardView` | `/dashboard` (`:963`), `dash` ตรง (`:6257`), `/api/v1/sundashboard/` (`:6292`) |
| `dashboard_calendar_frame.xhtml` | ปฏิทินงาน/งานของฉัน (title `:7`) สร้าง/แก้นัดและงาน | `calendarDashboardView` | URL จาก `#{calendarDashboardView.calendarApiUrl}` (`:2371`) + `/dashboard/masterdata-all` (`:1209`) |
| `dashboard_kpi_frame.xhtml` | รายการงาน KPI (EventMovement) เพิ่ม/แก้/ลบ/ค้น (title `:20`) · ถ้า API ใช้ไม่ได้ทั้งหมด → mock (`:14`) | `calendarDashboardView` | `__GOLDAPI__` = `/goldapi` |
| `tk_dashboard.xhtml` | แดชบอร์ดแต้มสะสม/คำร้อง (Home ของกลุ่ม ticket/point) | `commonBean`, `petitionView` | อ่าน `tk_dashboard_mock.json` (`:794`) = **mock** |

| Method | Path จริง (หน้าเรียก) | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/dashboardapi?action=summary&page=1&perPage=100` | GET `svc/dashboard` (+ GET `svc/prospects?page=1&pageSize=500` เติมรูป) | การ์ดสรุป/โอกาสขายหน้าแรก | `jsf/../resources/js/dashboard.js:207` · `jsrc/com/ace/spring/servlet/DashboardApiServlet.java:32-42` · `jsrc/com/ace/manage/content/DashboardApiService.java:24,35-43,88` |
| GET | `/dashboardapi?action=schedules&viewMode=year\|list\|day&dateFrom\|date` | GET `svc/dashboard/schedules` | ปฏิทินนัดหน้าแรก | `dashboard.js:603,617,637` · `DashboardApiService.java:117-126` |
| GET | `/board/leads?viewMode=list&activityGroupId=0&...` | GET `svc/leads` | ตารางโอกาสขายหน้าแรก | `dashboard.js:252` |
| POST | `/board/lead-assign` | PATCH `svc/leads/assign` | มอบหมายงาน | `dashboard.js:1444` · `AssignLeadServlet.java:53-54` |
| GET | `/board/lead?id=&activityGroupId=` | GET `svc/leads/{id}?activityGroupId=` | เปิดรายละเอียดก่อนไป lead_detail | `dashboard.js:1538` · `LeadDetailServlet.java:76` |
| GET | `/dashboard/chart-single?chart=<trend\|group\|cs\|topCountries\|sourceFunnel\|step\|csFunnel\|countryFunnel\|groupPanels\|pipelineTable\|statusKpis\|leadBreakdown>&year&month&cs&chanel&country&occupation&province&activitygroup&fromdate&todate&datebasis&employee&movementtype&group` | GET `dash/dashboards/{daily_trend\|activitygroup_summary\|cs_performance\|top_countries\|latest_step\|lead_breakdown?dimension=occupation,businesstype,district,channel,country,team,saleperson\|stage_summary\|funnel\|funnel_cs\|funnel_country\|overview}` และ `dash/sundashboard/{employee_performance\|steps\|pending_list\|completed_list\|lead_list\|lead_list/detail\|activitygroup\|pipeline\|pipeline/detail\|customer_step_groups\|customer_status_list}` | กราฟทีละตัว · cache 30 วิ แยกตามสาขา | `DashboardChartSingleServlet.java:25-127` · `DashboardView.java:426-515,1332-1345,1460-1598,1768,1951,2066,2180,2448,2929,2992,3744,4085` |
| GET/POST | `/dashboard/widget-layout?page=overview` | ไม่มี REST — เขียนไฟล์ JSON ต่อ (employeeId,page) ใต้ `<catalina.base>/dashboard-widget-layout/` | จำการจัดวาง widget | `DashboardWidgetLayoutServlet.java:2-14,79-141` |
| GET | `/dashboard/{months\|masterdata-all\|masterdata-activitystep\|employee-performance\|employee-performance-steps\|employee-leads\|pipeline\|pipeline-detail\|customer_status_list\|customer_step_groups\|overview\|leads\|lead-detail\|charts}` | `dash/...` ผ่าน `DashboardView` (ยังไม่ยืนยัน path รายตัว) | ข้อมูลประกอบแดชบอร์ด | ดูตาราง servlet ข้อ 7 |
| GET | `/dashboard/api/v1/sundashboard/*` | GET `dash/sundashboard/*` หรือ `dash/dashboards/*` | proxy ตรงของแดชบอร์ด | `DashboardSunApiProxyServlet.java:125,147` |
| GET | `/golddashboard/*` | GET `{dashboard}/kpi-gold-service/api/v1/golddashboard[/overview\|/funnel\|/funnel_cs\|/funnel_province\|/activitygroup\|/pipeline\|/pipeline/detail\|/masterdata/]` | แดชบอร์ด GOLD | `GoldDashboardView.java:80-3195` |
| GET/POST/PUT/DELETE | `/goldapi/masters/{branches\|levels\|kpi-tasks\|kpi-units\|...}?ggwBranch=`, `/goldapi/eventmovements[?search=]`, `/goldapi/eventmovements/{id}` | `{dashboard}/dashboard-triplesale-service/api/v1/<path>` (ตามโค้ด proxy · คอมเมนต์หน้าเรียกว่า kpi-gold-service — ยังไม่ยืนยันชื่อบริการจริง) | งาน KPI | `jsf/dashboard_kpi_frame.xhtml:2077-2108,2146-2201,2467,2522,2552,2606` · `GoldApiProxyServlet.java:85-96` |
| GET/POST/PUT | `<calendarApiUrl>` = `.../calendar`, `.../my-task`, `.../calendar-task` (POST สร้าง, PUT แก้), `.../my-calendar-list`, `.../my-task-list`, รายชื่อพนักงาน | `dash/calendar`, `dash/calendar-task` (+ `{dashboard}/kpi-gold-service/api/v1/`) | ปฏิทิน/งาน | `jsf/dashboard_calendar_frame.xhtml:884-944,1108-1145,1213,1341-1346` · `CalendarDashboardView.java:69,154,171,1078` |

- mock vs live: index/dashboard_company/gold = live · KPI frame มี mock สำรอง · `tk_dashboard` = mock ทั้งหน้า
- ข้อสังเกต: `fetch` ของ calendar frame ไม่แนบ credentials และ URL มาจาก bean — อาจยิงตรงไปบริการแดชบอร์ดจากเบราว์เซอร์ (ยังไม่ยืนยัน) · การจัดวาง widget เก็บเป็นไฟล์บนเครื่อง server (ไม่ใช่ฐานข้อมูล)

#### A.5.2 ลูกค้าเป้าหมาย (Prospect)
- Route: `jsf/contracts.xhtml` (รายการ) · `jsf/contracts_master_data.xhtml` (รายละเอียด/แก้ไข · ถูก include ใน `lead_detail_sub1` ด้วย)
- สิทธิ์: ด่านหน้า `FEATURE_CRM_Prospect` · ในหน้า `CRM_Prospect_Create` (`jsf/contracts.xhtml:591`), `CRM_Prospect_View` (`jsf/contracts_master_data.xhtml:1953`), `aiHubEnabled` (`:1970`)

| หน้า | ทำอะไร | bean | servlet |
|---|---|---|---|
| `contracts.xhtml` | รายการลูกค้าเป้าหมาย เลื่อนโหลดต่อ, ค้นหาพร้อมรายการแนะนำ, สร้างโอกาสขาย (modal "สร้าง Lead" ใช้ swal แจ้ง error `:15`), แนบไฟล์ | `commonBean`, `contractView` | `/board/prospect-list` (`:1178`), `/board/prospect-enrich` (`:1180`), `/board/chat-master-data` (`:1181`), `/board/provinces` (`:1182`), `/board/districts` (`:1183`), `/board/sale-persons` (`:1189`), `/board/lead-create` (`:1911`), `/board/prospect/attachments` (`:2053`), `/docproxy` (`:2169`) + สคริปต์ `jsf/../js/lead/lead_create_dropdowns.js` (`:903`), `phone_format.js` (`:905`), `attach_file_types.js` (`:907`) |
| `contracts_master_data.xhtml` | ข้อมูลลูกค้า (ข้อมูลหลัก/ที่อยู่/ข้อมูลเพิ่มเติม/ไฟล์แนบ) แก้ไขและบันทึก | `contractView` (318 จุด) | `/board/prospect` (`:5795`), `/board/prospect/save` (`:5669`), `/board/prospect/attachments` (`:4587`), `/board/employees` (`:5715`), `/docproxy` (`:4641`) |

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/prospect-list?page&perPage&enrich=1&searchText` | GET `svc/prospects` + GET `svc/prospects/{id}/quick-view` | รายการ/ค้นหาลูกค้า | `ProspectListServlet.java:26` · `ProspectListService.java:64,239,468` |
| GET | `/board/prospect-enrich?ids=` | (ผ่าน `ProspectListService.fetchDetails`) | เติมเบอร์/ที่อยู่/รูป | `ProspectEnrichServlet.java:50-68` |
| GET | `/board/prospect?id=` | GET `svc/prospects/{id}` | รายละเอียดลูกค้า (มีจุด merge DB ตรง ปิดอยู่) | `ProspectDetailServlet.java:11-15,55-92` |
| POST | `/board/prospect/save` | PUT `svc/prospects/{id}` แล้ว PUT `svc/prospects/{id}/extra-info` | บันทึกลูกค้า | `ProspectSaveServlet.java:131,141` |
| GET/POST/DELETE | `/board/prospect/attachments` | GET/POST `svc/prospects/{id}/attachments` · DELETE `svc/prospects/{id}/attachments/{detailOrderNo}` | ไฟล์แนบลูกค้า | `ProspectAttachmentsServlet.java:56-58,120-128,216` |
| POST | `/board/prospect/avatar` | POST `svc/prospects/{id}/attachments` แล้ว GET `svc/prospects/{id}` | เปลี่ยนรูปโปรไฟล์ | `ProspectAvatarServlet.java:95-102,129,158` |
| POST | `/board/lead-create` | POST `svc/leads` แล้ว `svc/leads/assign` | สร้างโอกาสขายจากลูกค้า | `jsrc/com/ace/spring/servlet/LeadCreateServlet.java:76-77,129-131` |
| GET | `/board/chat-master-data?type=<marketing-channels\|employees\|sale-persons\|branches\|products\|countries\|business-types\|occupations\|communication-types\|prospects>` | GET `svc/master-data/<...>` (products = `movement-types/LD`, prospects = `prospects/search`, บางตัว `?page=1&pageSize=1000`) | dropdown master (whitelist) | `ChatMasterDataServlet.java:74-75,96-128` |
| GET | `/board/provinces`, `/board/districts?provinceId=`, `/board/sub-districts?districtId=`, `/board/sale-persons`, `/board/employees` | GET `svc/master-data/{provinces\|districts\|sub-districts\|sale-persons\|employees}` | dropdown | `ProvincesServlet.java:70` · `DistrictsServlet.java:43` · `SubDistrictsServlet.java:47` · `SalePersonsServlet.java:50` · `EmployeesServlet.java:43` |
| GET | `/board/movement-types`, `/board/master/activity-groups?movementTypeId`, `/board/master/employees-by-activity-group?activityGroupId` | GET `svc/master-data/movement-types/LD`, `svc/master-data/activity-groups?movementTypeId=`, `svc/master-data/employees/by-activity-group?activityGroupId=` | dropdown ตอนสร้างโอกาสขาย | `jsf/../js/lead/lead_create_dropdowns.js:87-150` · `MovementTypesServlet.java:37` · `MasterActivityGroupsServlet.java:49-50` · `MasterEmployeesByActivityGroupServlet.java:53-54` |

- ค่าตั้งที่เกี่ยว: `triplesale.api.prospect_creates_lead`, `triplesale.api.prospect_send_employee_id`, `contracts.list.enrich.threads` (`jsrc/config.properties:18-20`)
- หนี้เดิม: `/board/prospect/update` เขียนฐานข้อมูลตรง (`ProspectBoDao.updateProspect`) ไม่ผ่าน REST (`ProspectUpdateServlet.java:66`) · ไม่พบหน้าที่เรียกในรอบสแกน (ยังไม่ยืนยัน)

#### A.5.3 โอกาสขาย (Opportunity · ในโค้ดเรียก Lead)
- Route: `jsf/lead.xhtml` (กระดาน kanban/รายการ) · `jsf/lead_detail.xhtml` (รายละเอียด) + modal ใน `jsf/components/lead_detail/*`, `jsf/components/lead/filter_modal.xhtml`, `jsf/components/move_step_modal.xhtml`, `jsf/components/access_pop.xhtml`, `jsf/components/work_modal.xhtml`
- รุ่นเก่า (JSF ล้วน ไม่มีลิงก์ในเมนู): `lead_step.xhtml`, `lead_detail_step.xhtml`, `lead_detail_sub1.xhtml`, `lead_detail_sub3.xhtml` (bean `leadView`) · `index_1.xhtml` (หน้าแรกเก่า bean `dealerView`)
- สิทธิ์: ด่านหน้า `FEATURE_CRM_Lead` · servlet `/board/leads`, `/board/lead` ต้อง `CRM_Lead_View`

| หน้า | ทำอะไร | bean | servlet |
|---|---|---|---|
| `lead.xhtml` | กระดานโอกาสขายตามขั้นตอน (คอลัมน์ = step โหลดทีละคอลัมน์แบบแบ่งหน้า `:1160-1264`) หรือโหมดรายการ (`:1452`, `:1536-1588`) · ตัวกรองสินค้า/จังหวัด/อำเภอ/แท็ก/ทีม/พนักงาน · ลากเลื่อนขั้นตอน = บันทึกการติดต่อ (move_step_modal) · จำตัวกรองใน session | `commonBean`, `leadBoardView` | `/board/leads` (`:1227`), `/board/master/movement-types` (`:2101`), `/board/filter-state` (`:2180`), `/docproxy` (`:577`) + modal |
| `lead_detail.xhtml` | รายละเอียดโอกาสขาย: ข้อมูลหลัก (เป้าปี/เดือน, ยอด, แท็ก, ผู้ดูแล, สถานะใช้งาน, ความต้องการ), สินค้า, ประวัติติดต่อ+ตัวกรอง, บันทึกการติดต่อ, ส่งต่อ/ส่งกลับขั้นตอน, ปิดขั้นตอน/ปิดงาน (ขาย/ไม่ขาย), ผู้เข้าถึง, ข้อมูลลูกค้า (แก้ไข/รูป/ไฟล์แนบ/ที่อยู่), ใบรับเงินของลูกค้า | `commonBean` (818 จุด) | ดูตาราง API |
| `lead_step` / `lead_detail_step` / `lead_detail_sub1` / `lead_detail_sub3` | รุ่นเก่า: ขั้นตอนโอกาสขายแบบ JSF form (sub1 include แชท + `contracts_master_data` + `contracts_additional_data` + `lead_detail_sub3`) | `leadView`, `contractView` | JSF action (ไม่ใช่ fetch) · `LeadView` ใช้ทั้ง REST และ JDBC ตรง (`LeadView.java:613`, `:3346`) |

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/leads?viewMode=board\|list&movementTypeId&activityGroupId&activityStepId&search&showClosed&dateRangeType&dateFrom&dateTo&provinceId&districtId&activeStatus&saleGroupId&salePersonId&employeeId&tagIds&sortBy&page&perPage` | GET `svc/leads?...` (ค่าเริ่ม `sortBy=txdate_desc`, `perPage=20`) | กระดาน/รายการ | `jsf/lead.xhtml:1227,1536` · `LeadsBoardServlet.java:78` · `LeadBoardView.java:125-192` |
| GET | `/board/master/movement-types?type=LD` | GET `svc/master-data/movement-types/LD` | สินค้า (ประเภทโอกาสขาย) | `jsf/lead.xhtml:2101` · `MovementTypeServlet.java:35-38` |
| GET/POST | `/board/filter-state`, `/board/detail-filter-state` | ไม่มี REST — HttpSession `ld_filter_state`, `ld_detail_filter_state` | จำตัวกรอง | `jsf/lead.xhtml:2162-2182` · `LeadBoardView.java:42` |
| GET | `/board/districts`, `/board/tags`, `/board/sale-groups`, `/board/provinces`, `/board/employees` | GET `svc/master-data/{districts?provinceId\|tags?key=\|sale-groups\|provinces\|employees}` | ตัวกรอง | `jsf/components/lead/filter_modal.xhtml:191,461-464` · `TagsServlet.java:39` · `SaleGroupsServlet.java:39` |
| POST | `/board/contact-activities` `{leadId, channel, content, procedureGroupId, procedureId, workRecordDate}` | POST `svc/leads/{id}/contact-activities` | บันทึกการติดต่อ / เลื่อนขั้นตอน | `jsf/components/move_step_modal.xhtml:24,298` · `jsf/lead_detail.xhtml:7657` · `ContactActivitiesServlet.java:85-86` |
| GET | `/board/lead?id=&activityGroupId=` | GET `svc/leads/{id}?activityGroupId=` | โหลดใบ | `jsf/lead_detail.xhtml:5185` · `LeadDetailServlet.java:76` |
| POST | `/board/lead-update` | `svc/leads/target-year`, `svc/leads/target-month`, `svc/leads/amount`, `svc/leads/{id}/tags`, `svc/leads/assign`, `svc/leads/active-status`, `svc/leads/demand` (PATCH/PUT ตาม helper — ยังไม่ยืนยันรายตัว · `demand` = PATCH ตาม `TriplesaleApi.java:302`) | แก้ข้อมูลหลัก | `jsf/lead_detail.xhtml:5686` · `LeadUpdateServlet.java:51,61,73,92,106,116,126` |
| GET | `/board/activity-groups?id=`, `/board/activity-steps?id=` | GET `svc/leads/{id}/activity-groups`, `svc/leads/{id}/activity-steps` | กลุ่ม/ขั้นตอนของใบ | `jsf/lead_detail.xhtml:5866,6258` · `ActivityGroupsServlet.java:51-52` · `ActivityStepsServlet.java:41` |
| GET | `/board/lead/contact-history` | GET `svc/leads/{id}/contact-history` | ประวัติติดต่อ | `jsf/lead_detail.xhtml:6294` · `LeadContactHistoryServlet.java:50-51` |
| POST | `/board/lead-materials` | POST `svc/leads/materials` | เพิ่มสินค้าในใบ | `jsf/lead_detail.xhtml:6845` · `jsf/components/lead_detail/add_product_modal.xhtml:143` · `LeadMaterialsServlet.java:54-55,80-83` |
| GET | `/board/material-groups`, `/board/materials?groupId=` | GET `svc/master-data/material-groups`, `svc/master-data/material-groups/{groupId}/materials` | เลือกสินค้า | `add_product_modal.xhtml:70,110` · `MaterialGroupsServlet.java:29` · `MaterialsServlet.java:33` |
| GET / POST | `/board/lead/forward-groups`, `/board/lead/forward-employees`, `/board/lead/forward` | GET `svc/leads/{id}/forward-groups`, GET `svc/leads/{id}/forward-employees`, POST `svc/leads/{id}/forward` | ส่งต่อขั้นตอนถัดไป | `jsf/lead_detail.xhtml:1753,7007,7572` · `jsf/components/lead_detail/next_group_modal.xhtml:186` · `LeadForwardServlet.java:83-84` |
| GET / POST | `/board/lead/return-groups`, `/board/lead/return` | GET `svc/leads/{id}/return-groups`, POST `svc/leads/{id}/return` | ส่งกลับขั้นตอน | `jsf/lead_detail.xhtml:1696` · `return_step_modal.xhtml:213` · `LeadReturnServlet.java:71-76` |
| POST | `/board/lead/close-step` | POST `svc/leads/{id}/close-step` | ปิดกลุ่มขั้นตอน | `close_group_modal.xhtml:72` · `LeadCloseStepServlet.java:68-72` |
| POST | `/board/lead/close` `{outcome: sold\|lost}` | POST `svc/leads/{id}/close` | ปิดงาน ขายได้/ไม่ได้ | `close_lead_modal.xhtml:101` · `LeadCloseServlet.java:66-67` · `TriplesaleApi.java:325` |
| GET / POST | `/board/lead/accessors`, `/board/lead/accessor-add` | GET `svc/leads/{id}/accessors?all=true`, POST `svc/leads/{id}/accessors` | ผู้เข้าถึงใบ | `access_modal.xhtml:114,248` · `LeadAccessorsSearchServlet.java:49-50` · `LeadAccessorAddServlet.java:61-62` |
| GET | `/board/forward-assignees` | GET `svc/leads/{id}/forward-assignees` | ผู้รับงานต่อ | `ForwardAssigneesServlet.java:45-49` (ไม่พบหน้าเรียกในรอบสแกน) |
| GET | `/board/fiscal-years` | GET `svc/master-data/fiscal-years` | dropdown ปีงบ | `jsf/lead_detail.xhtml:2079` · `FiscalYearsServlet.java:29` |
| GET | `/board/metro-geo` | ไม่มี REST — อ่าน `metro_geo.json` ใน classpath | ข้อมูลเขต กทม./ปริมณฑล | `jsf/lead_detail.xhtml:4373` · `MetroGeoServlet.java:26` |
| GET | `/board/prospect/rv-attachments?prospectId=` | GET `svc/rv/attachments?prospectId=` | ไฟล์แนบใบรับเงินของลูกค้า | `jsf/lead_detail.xhtml:2951` · `RvAttachmentsServlet.java:44-46` |
| GET | `/rvreport?txno=&format=png` | report server Jasper (RV-01) | พิมพ์ใบรับเงิน | `jsf/lead_detail.xhtml:2971` · `jsrc/com/ace/spring/servlet/RvJasperReportServlet.java:46-85` |

- สิทธิ์ที่เช็กใน `lead_detail.xhtml`: `CRM_ContactActivity_View` (`:1532`), `CRM_ContactActivity_Create`/`_Sup` (`:1560-1561`), `CRM_Lead_WorkflowStep_Rework`/`_Sup` (`:1567-1568`), `CRM_Lead_Close`/`_Sup` (`:1572-1573`), `CRM_Lead_WorkflowStep_Close`/`_Sup` (`:1577-1578`), `CRM_Lead_Assign`/`_Sup` (`:1582-1583`), `CRM_Lead_Sales_Person_Assign` (`:1593`), `CRM_Schedule_Create`/`_Sup` (`:1600-1601`), `CRM_Schedule_View` (`:1617`), `CRM_Schedule_Edit` (`:1622`), `CRM_Lead_Edit` (`:2449`), `CRM_Prospect_Edit` (`:2456`), `CRM_Lead_View` (`:2636`) · `lead.xhtml`: `CRM_ContactActivity_Create`/`_Sup` (`:465-466`)
- รูปแบบ `_Sup` = สิทธิ์ของหัวหน้า (ทำแทนลูกทีม) (ยังไม่ยืนยันความหมายจาก backend)
- ข้อสังเกต: ปุ่มส่งกลับเปิดไว้ก่อนถ้าไม่มี `currentStep.canReturn` (`jsf/lead_detail.xhtml:3169`) · `svc/leads/schedules/cancel` ยังไม่มีบน backend (404) (`TriplesaleApi.java:354`)

#### A.5.4 การติดต่อ (Contact activity)
- Route: `jsf/activity.xhtml` · รุ่นเก่า `activity_step.xhtml`, `contact_history.xhtml` (bean `activityView` ใช้ JDBC ตรง `ActivityView.java:696`)
- สิทธิ์: ด่านหน้า `FEATURE_CRM_ContactActivity` · ในหน้า `CRM_ContactActivity_View` (`jsf/activity.xhtml:750`), `CRM_ContactActivity_Create` (`:754`), `CRM_Schedule_View` (`:764`), `CRM_Schedule_Create` (`:768`), `CRM_Schedule_Create_Sup` (`:2735`), `CRM_Schedule_Edit` (`:2739`) · backend ต้อง `CRM_ContactActivity_View` (`TriplesaleApi.java:383`)
- ผู้ใช้ทำได้: ดูรายการติดต่อแบบจัดกลุ่ม, ค้นหา/เรียง/กรอง (วันติดต่อล่าสุด, วันมอบหมาย, สถานะ, ทีม, พนักงาน), เปิดแผงรายละเอียด, บันทึกการติดต่อ, มอบหมายงาน, เพิ่มนัดหมาย

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/activity-list?viewMode&movementTypeId&saleGroupId&employeeName&search&sortBy&activeStatus&lastContactFrom&lastContactTo&assignDateFrom&assignDateTo&showClosed` | GET `svc/contact-activities?groupBy&movementTypeId&leadId&saleGroupId\|employeeName&pageSize&pageNo` (request ใช้ `pageNo/pageSize` แต่ response ตอบ `meta.page/perPage`) | รายการติดต่อ | `jsf/activity.xhtml:2537` · `ActivityListServlet.java:43-70` · `ContactActivityApiService.java:409-440,420-428` |
| GET | `/board/activity-detail?id&wfsId&txNo&all&activityGroupId` | GET `svc/leads/{id}` แล้วจัดรูปใหม่ | แผงรายละเอียด | `jsf/activity.xhtml:1550` · `ActivityDetailServlet.java:31-81` · `LeadBoardView.java:1426-1485` |
| POST | `/board/contact-activities` | POST `svc/leads/{id}/contact-activities` | บันทึกการติดต่อ | `jsf/activity.xhtml:2298` |
| POST | `/board/lead-assign` | PATCH `svc/leads/assign` | มอบหมาย | `jsf/activity.xhtml:2321` |
| POST | `/board/schedule/add` | POST `svc/schedules` | เพิ่มนัด | `jsf/activity.xhtml:2362` · `AddScheduleServlet.java:73-74` |
| GET | `/board/master/activity-groups`, `/board/movement-types`, `/board/tags`, `/board/sale-groups`, `/board/provinces`, `/board/employees`, `/board/districts` | `svc/master-data/...` | ตัวกรอง/dropdown | `jsf/activity.xhtml:995,2113-2127,2653` |
| GET | `/api/v1/contact-activities` (servlet ใน war) | ผ่าน `LeadBoardView.fetchContactActivitiesJson` → GET `svc/contact-activities` | รายการ+รวมกลุ่ม | `ContactActivitiesListServlet.java:20,60` · `LeadBoardView.java:1633-1672` (ไม่พบหน้าเรียก — ยังไม่ยืนยัน) |

- ค่าตั้ง: `activity.list.group.topup`, `activity.list.source` (`jsrc/config.properties:78-79`)
- `activity_step.xhtml`: เคยมี mock ใน `init()` ถอดออกแล้ว (`jsf/activity_step.xhtml:517-518`)

#### A.5.5 ปฏิทินงาน (Schedule)
- Route: `jsf/schedule.xhtml` + `jsf/components/work_modal.xhtml` · สิทธิ์ด่านหน้า `FEATURE_CRM_Calendar` · ในหน้า `CRM_Schedule_Create`/`_Sup` (`:961-962`), `CRM_Schedule_View` (`:965`), `CRM_Schedule_Edit` (`:966`), `CRM_Lead_View` (`:969`)
- ผู้ใช้ทำได้: ดูปฏิทิน (มี skeleton แยกตามมุมมอง `:1078`), กรองทีม/พนักงาน/สินค้า/กลุ่มงาน, เพิ่ม/แก้นัดหมายและงาน, เปลี่ยนสถานะ

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/schedule/fetch?viewMode&dateFrom&dateTo&...` | GET `svc/schedules?viewMode&dateFrom&dateTo` | โหลดนัด | `jsf/schedule.xhtml:948` · `ScheduleFetchServlet.java:60-79` · `TriplesaleApi.java:508-514` |
| POST | `/board/schedule/add` | POST `svc/schedules` | เพิ่มนัด | `jsf/components/work_modal.xhtml:1424` · `AddScheduleServlet.java:73-74` |
| POST/PATCH | `/board/schedule/edit` | PATCH `svc/schedules/{id}` | แก้นัด | `jsf/schedule.xhtml:949` · `work_modal.xhtml:1421` · `EditScheduleServlet.java:56-57` |
| POST | `/board/schedule/status` | PATCH `svc/schedules/{id}` | เปลี่ยนสถานะ | `ScheduleStatusServlet.java:66-67` (ไม่พบหน้าเรียก — ยังไม่ยืนยัน) |
| GET/POST | `/board/schedule-filter-state` | HttpSession `sc_filter_state` | จำตัวกรอง | `jsf/schedule.xhtml:952` |
| GET | `/board/master/movement-types`, `/board/master/activity-groups`, `/board/master/employees-by-activity-group`, `/board/sale-groups`, `/board/employees`, `/board/leads`, `/board/lead` | `svc/master-data/...`, `svc/leads...` | dropdown / เลือกใบโอกาสขาย | `jsf/schedule.xhtml:950-951,3259,3267` · `work_modal.xhtml:563,814,1141,1279-1280` |

#### A.5.6 DrillDown
- Route: `jsf/drilldown.xhtml?code=<รหัส>` (title "DrillDown" `:23`) · รุ่นเก่า `jsf/drilldown_tcs01.xhtml` (bean `contractView`, `sales_documentView`; ลิงก์ไป `sales_document_sub_1` `:497-553`)
- สิทธิ์: ด่านหน้า `CRM_Dashboard_View` · servlet ก็เช็กซ้ำ (ยกเว้นโหมด mock) (`jsrc/com/ace/spring/servlet/DrilldownApiServlet.java:36-62`)
- ผู้ใช้ทำได้: เลือกรายงาน, เลือกช่วงวันที่ (เฉพาะรายงานที่รองรับ), ดูตารางแบ่งหน้า, ตรึงคอลัมน์ซ้าย (`jsf/drilldown.xhtml:110`), ลากเลื่อนตาราง

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/drilldown?action=reports` | — (รายการจาก `ReportDef` ในโค้ด) | รายชื่อรายงาน | `jsf/drilldown.xhtml:399` · `DrilldownApiService.java:283-293,321` |
| GET | `/board/drilldown?action=data&code&fromdate&todate&page&pageSize` | GET `svc/drilldown/{tcs01\|tpls01\|tpls02\|tpls03\|ls01\|ls02\|ls03\|ls04\|ls05\|tle01\|tf1}?fromdate&todate&page&pageSize` | ข้อมูลรายงาน (normalize เป็น `{code, columns[], rows[], page, pageSize, total}`) | `DrilldownApiService.java:336-381` |

- รายงาน: T-CS-01 (ไม่มีช่วงวัน), T-PLS-01..03, T-LS-01..05, T-LE-01, T-FI-01 (มีช่วงวัน) (`DrilldownApiService.java:283-293`)
- mock: `drilldown.mock=true` → ข้อมูลตัวอย่าง (`DrilldownApiService.java:345-347,386-389`)
- หนี้เดิม: servlet `/T-CS-01` … `/T-FI-01` (`jsrc/com/ace/spring/servlet/Drilldown*Servlet.java:32`) + bean `Drilldown*View` ต่อ JDBC ตรง

#### A.5.7 รายงาน (Report)
- Route: `jsf/report.xhtml` · สิทธิ์ด่านหน้า `FEATURE_CRM_Report` · รายรายงาน `Report_<CODE>_View` (หน้าแค่ซ่อน, ด่านจริงอยู่ servlet) (`jsf/report.xhtml:255-261` · `jsrc/com/ace/spring/servlet/ReportPdfServlet.java:108`)
- ผู้ใช้ทำได้: ค้นรายงานตามรหัส/ชื่อ, เลือกรายงาน, กรอกตัวกรอง (วันที่แสดง dd/MM/yyyy `:325-329`), เปิด PDF · บางรายงานต้องระบุลูกค้า (เช่น SUN-LD-06) ไม่งั้นได้ไฟล์ 0 ไบต์ (`:534`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/resources/mock/report_mock.json` | ไฟล์ static | รายการรายงาน + ตัวกรองของแต่ละรายงาน (`groups[].reports[]`, `filterDefs`) | `jsf/report.xhtml:11,251,573` |
| — | `#{commonBean.reportPermJson}` | session roles | map รหัส → เห็นได้ | `jsf/report.xhtml:258` |
| GET | `/board/chat-master-data?type=` | `svc/master-data/...` | dropdown ตัวกรอง | `jsf/report.xhtml:420-424` |
| GET | `/report-pdf?code=&<ตัวกรอง>` | GET `{triplesale.report.base หรือ base ต่อรายงาน}/red/rpt/jasperReport?...` (Jasper ของระบบ ERP เดิม) | PDF รายงาน | `jsf/report.xhtml:516` · `ReportPdfServlet.java:67,127,259` · `TriplesaleApi.java:640-645` |

- mock vs live: รายการรายงานมาจากไฟล์ mock แต่ PDF ออกจาก report server จริง → partly
- หนี้เดิม: report server รับ `externalSQLWhere` ที่ประกอบด้วยการต่อ string (`TriplesaleApi.java:610`) = เสี่ยง SQL injection · ระบบใหม่ห้ามทำแบบนี้

#### A.5.8 เอกสารงานขาย (Sales documents)
- เมนู: ซ้าย "งานขาย" → `sales_doc_rv_list.xhtml` · แถบแท็บเอกสาร (`jsf/components/sales_doc_tabs.xhtml:25-36`)
- สิทธิ์: ด่านหน้า `FEATURE_CRM_Document` (หน้า `sales_doc`, `sales_doc_pay`, `sales_doc_rv`, `sales_doc_rv_list`, `quotation`) · ปุ่มเพิ่ม/บันทึกใบรับเงิน `CRM_RV_View,CRM_RV_Edit,FEATURE_CRM_Document` (`jsf/sales_doc_rv_list.xhtml:52-57` · `jsf/sales_doc_rv.xhtml:619`) · ฟอร์ม mockup เช็ก `FEATURE_CRM_Document` ในหน้า (`jsf/sales_doc_qt_form.xhtml:62`, `sales_doc_ob_form.xhtml:54`, `sales_doc_aq_form.xhtml:47`, `sales_doc_ad_form.xhtml:48`, `sales_doc_rv2_form.xhtml:48`)

| หน้า | ทำอะไร | สถานะ | bean / JS | อ้างอิง |
|---|---|---|---|---|
| `sales_doc_rv_list.xhtml` | รายการใบรับเงิน (ค้นหา/สถานะ/ช่วงวัน/แบ่งหน้า), พิมพ์ PNG/PDF | live | `commonBean` | `:8`, `:242`, `:572`, `:581` |
| `sales_doc_rv.xhtml` | สร้างใบรับเงิน: เลือกผู้ชำระ (ลูกค้า/โอกาสขาย), สาขา, สกุลเงิน+อัตราแลกเปลี่ยน, รายการ (สินค้า + รูปแบบภาษี + หัก ณ ที่จ่าย%), วิธีรับเงิน (numpad, บัตร/โอน ล็อกยอด), แนบไฟล์, ยืนยันก่อนบันทึก | live | inline JS | `:530-2297` |
| `sales_doc_pay.xhtml` | หน้ารายละเอียดใบรับเงินแบบตัวอย่าง (ข้อมูลลูกค้าเขียนตายตัว, แท็บเป็น placeholder) | **mock** | — | `:145-199` |
| `sales_doc.xhtml` | รายการ "ใบเสนอราคา" แบบตัวอย่าง (แถวเขียนตายตัว 16 แถว) | **mock** | — | `:225-349` |
| `sales_doc_type_list.xhtml?doc=qt\|bk\|ob\|aq\|ad\|rv2` | หน้ารายการเอกสารแต่ละชนิด (Mockup QT v25 / SO v2) · แถวมาจาก localStorage | **mock** | `components/sales_doc_list_mockup.xhtml` + `sales_doc_list_mockup.js` | `:8-24` · `jsf/components/sales_doc_list_mockup.xhtml:79-89` |
| `sales_doc_qt_form.xhtml` | ฟอร์มใบเสนอราคา (76 ฟิลด์ตาม Spec · `:23`) | **mock save** | `SalesDocItems/Customer/Attach/Payment/Saved` | `:8-28`, `:180-237` |
| `sales_doc_bk_form.xhtml` | ฟอร์มใบจอง (= ใบสั่งขาย) อ้างอิงใบเสนอราคาได้ | **mock save** | + `SalesDocRef` (`kinds:['qt']`) | `:9-21`, `:183-246` |
| `sales_doc_ob_form.xhtml` | ฟอร์มใบส่งสินค้า อ้างอิงใบจอง (ยอดค้างส่ง) | **mock save** | + `SalesDocRef` (`kinds:['bk'], deliver:true`) | `:8-87`, `:180-234` |
| `sales_doc_aq_form.xhtml` | ใบเสนอราคารถยนต์ (Auto Dealer) | **mock** | `sales_doc_auto.js` | `:9-46` |
| `sales_doc_ad_form.xhtml` | ใบจองรถยนต์ ("สัญญาจองรถยนต์") + รับมัดจำทันที | **mock** | `sales_doc_auto.js` | `:9-47` |
| `sales_doc_rv2_form.xhtml` | ใบรับเงิน RV-02 (รับชำระอื่น ๆ) อ้างอิงใบจอง/ใบส่งสินค้า | **mock save** | `sales_doc_rv2.js` | `:8-73`, `:121-136` |
| `quotation.xhtml` | หน้าใบเสนอราคารุ่นเก่า (JSF form, `#{bean.save}`) + `quotation.js` | legacy | `QuotationView` ใช้ JDBC ตรง (`QuotationView.java:147`) | `jsf/quotation.xhtml:23,216-592` |

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/rvapi?action=list&search&status&dateFrom&dateTo&page&pageSize` | GET `svc/rv?...` | รายการใบรับเงิน | `jsf/sales_doc_rv_list.xhtml:242` · `jsrc/com/ace/spring/servlet/RvApiServlet.java:75-80` · `RvApiService.java:144-154` |
| GET | `/rvapi?action=detail&id=` | GET `svc/rv/{id}` | รายละเอียด | `RvApiServlet.java:81-83` · `RvApiService.java:163-165` |
| GET | `/rvapi?action=leads&search=` | GET `svc/rv/leads?page=0&pageSize=` | ผู้ชำระ/โอกาสขาย | `jsf/sales_doc_rv.xhtml:1896` · `RvApiService.java:180-187` |
| GET | `/rvapi?action=materials` | GET `svc/master-data/materials?page=1&pageSize=` | รายการสินค้า | `jsf/sales_doc_rv.xhtml:1928` · `jsf/../resources/support/sales_doc_items.js:201` · `RvApiService.java:34,121` |
| GET | `/rvapi?action=products` | GET `svc/master-data/movement-types/LD` | ประเภทสินค้า | `RvApiService.java:36` |
| GET | `/rvapi?action=branches` | GET `svc/master-data/business-branches?page=1&perPage=500` (cache ฝั่ง server) | สาขา (บังคับ) | `jsf/sales_doc_rv.xhtml:530,2274` · `RvApiService.java:39,289-299` |
| GET | `/rvapi?action=currencies` | GET `svc/master-data/currencies` | สกุลเงิน | `jsf/sales_doc_rv.xhtml:2297` · `RvApiService.java:42` |
| GET | `/rvapi?action=receiveMethods` | GET `svc/master-data/receive-methods?txType=` | วิธีรับเงิน | `jsf/sales_doc_rv.xhtml:914` · `RvApiService.java:44,127` |
| GET | `/rvapi?action=attachFileTypes` | GET `svc/master-data/attach-file-types` | ชนิดไฟล์แนบที่อนุญาต | `jsf/sales_doc_rv.xhtml:1688` · `RvApiService.java:47,336` |
| POST | `/rvapi?action=create` | POST `svc/rv` แล้ว GET `svc/rv/{id}` ตรวจซ้ำ | บันทึกใบรับเงิน (แนบไฟล์ base64 ในคำขอเดียว) | `jsf/sales_doc_rv.xhtml:2202-2228` · `RvApiServlet.java:127-133` · `RvApiService.java:379-381,449` |
| POST | `/rvapi?action=attach&id=` | POST `svc/rv/{id}/attachments` (คอมเมนต์ว่าเคยตอบ 500) | แนบไฟล์ภายหลัง | `RvApiServlet.java:134-140` · `RvApiService.java:411-413` |
| POST | `/rvapi?action=calculate` | POST `svc/rv/calculate` | คำนวณฝั่ง backend | `RvApiServlet.java:141-143` · `RvApiService.java:352-353` (ไม่พบหน้าเรียก) |
| POST | `/rvapi?action=approve&txno=` | POST `svc/rv/approve?txno=` | อนุมัติ | `RvApiServlet.java:144` · `RvApiService.java:369-370` |
| GET | `/rvreport?txno=&format=png` | Jasper `/red/rpt/jasperReport?...reportFileName=/form/rv/.../page_rv.jasper&st_reportCode=RV-01&exportTo=pdf...` | พิมพ์ใบรับเงิน RV-01 | `jsf/sales_doc_rv_list.xhtml:572` · `RvJasperReportServlet.java:46-85` · `TriplesaleApi.java:606-621` |
| GET | `/rvreceipt?id=` | ใช้ `RvApiService.detailJson` แล้วสร้าง PDF ใน war | ใบเสร็จ PDF | `jsf/sales_doc_rv_list.xhtml:581` · `RvReceiptPdfServlet.java:54-62` |
| GET | `/board/prospect-list`, `/board/lead`, `/board/prospect` | `svc/prospects`, `svc/leads/{id}`, `svc/prospects/{id}` | ค้นลูกค้า/เติมข้อมูลผู้ชำระ | `jsf/sales_doc_rv.xhtml:1821,1963,1988` · `jsf/../resources/support/sales_doc_customer.js:135,349` |
| GET/POST/DELETE | `/board/prospect/attachments?prospectId=` | `svc/prospects/{id}/attachments` | เอกสารแนบของฟอร์ม mockup (แนบกับ "ลูกค้า" ไม่ใช่กับเอกสาร) | `jsf/../resources/support/sales_doc_attach.js:10,127,164,174` |
| GET | `/resources/mock/sales_doc_products.json` | ไฟล์ static | สินค้าตัวอย่างเมื่อ `/rvapi?action=materials` ว่าง/ล้ม | `sales_doc_items.js:193-196` · `sales_doc_rv2.js:118-120` |
| GET | `/resources/mock/auto_dealer_master.json` | ไฟล์ static | master รถ/อุปกรณ์/ไฟแนนซ์/ประกัน | `jsf/../resources/support/sales_doc_auto.js:16-17,30,115` |

- payload สร้างใบรับเงิน (`jsf/sales_doc_rv.xhtml:2136-2168,2220`): `payerCode, txDate, referenceDocNo, taxInvoiceNo, remark, branchCode, currencyCode, exchangeRate, items[{materialCode, detail, value, taxPercent, withholdingPercent}], payments[{methodCode, amount}], attachments[{fileName, fileType, contentBase64}]`
- ตรวจค่าก่อนบันทึกใบรับเงิน: ต้องเลือกผู้ชำระ (`:2119`), ยอดสุทธิ > 0 (`:2122`), มีรายการที่เลือกภาษี+สินค้า+มูลค่า (`:2145`), มีวิธีรับเงิน (`:2147`), รับเงิน ≥ ยอดสุทธิ (`:2149`), ต้องเลือกสาขา (`:2151`), popup ยืนยันพร้อมยอด (`:2185-2193`) · สร้างแล้วแก้ไม่ได้ (ไม่มี endpoint แก้) (`:2170-2172`)
- ฟอร์ม mockup (QT/BK/OB/AQ/AD/RV-02):
  - บันทึก = เก็บใน localStorage คีย์ `sdMock.v1` ได้เลขที่จำลองเรียงลำดับ (เช่นรูป `QT:M00-<yymm>-<5 หลัก>`), อ้างอิงต่อกัน (QT→BK→OB→RV-02), ตัดยอดค้างส่ง/ค้างรับ (`jsf/../resources/support/sales_doc_mock.js:2-8,54`) · ข้อมูลอยู่เฉพาะเบราว์เซอร์นั้น
  - หัวไฟล์ฟอร์มยังเขียนว่า "ห้ามเก็บ localStorage" (`jsf/sales_doc_qt_form.xhtml:15`, `sales_doc_bk_form.xhtml:16`) แต่โค้ดรอบ 20/10 เรียก `SalesDocMock` แล้ว (`sales_doc_qt_form.xhtml:229-237`) — คอมเมนต์ขัดกับโค้ด
  - ตัวประกอบ payload สำหรับ API ในอนาคต (ชื่อฟิลด์ตาม Spec ส่วนที่ 1-3, ใบสั่งขายมี `init_type`, `flow_refdoctype`, `flow_refdocno` ฯลฯ) (`jsf/../resources/support/sales_doc_payload.js:2-13`) · RV-02 มี `rv.buildPayload()` (`sales_doc_rv2.js:21,573-581`)
  - กฎกรอกข้อมูลกลาง (A1 ข้อความใต้ช่อง, A3 แถบแดง "ยังบันทึกไม่ได้" 3 วิ, A7 แถบ error ระบบ 5 วิ, G1 ตัดช่องว่าง, G2 ดอกจันช่องบังคับ) (`jsf/../resources/support/sales_doc_validate.js:2-15`)
  - รายการสินค้า: จำนวน > 0 ถึง 9,999,999.99999 (ทศนิยม ≤ 5) · ราคา 0.00–999,999,999.99 (ทศนิยม ≤ 2) · ส่วนลดรายแถว = จำนวนเงิน (≤ มูลค่าแถว) หรือ % (0–100) · ส่วนลดเพิ่มเติม ≤ ยอดหลังส่วนลดรายแถว (`sales_doc_items.js:26-28`)
  - วิธีชำระ (QT/BK): `cash | credit_term | schedule | deposit | prepaid` · เครดิตเทอมจำนวนเต็ม 1–365 วัน (ค่าเริ่ม 30) · ตารางงวด: วันครบกำหนดไม่ก่อนวันเอกสาร/งวดก่อน, มูลค่า > 0 ≤ 999,999,999.99, หมายเหตุ ≤ 255 ห้าม `< > { } [ ] \ | ^ ~ \`` (`jsf/../resources/support/sales_doc_payment.js:6-11,25-29`)
  - ไฟล์แนบ: PDF JPG JPEG PNG DOC DOCX XLS XLSX (`sales_doc_attach.js:14`)
- component ที่ยังไม่ได้อ่านละเอียด: `components/sales_doc_vatmode.xhtml`, `sales_doc_finance_block.xhtml`, `sales_doc_terms.xhtml`, `sales_doc_sign.xhtml`, `sales_doc_list_legacy.xhtml` (ยังไม่ยืนยันเนื้อหา)
- แท็บ topbar 006 (ซ่อน) ลิงก์ `quatat.face` และ `AA.face?tx_type=...` (`jsf/../WEB-INF/pages/topbar.xhtml:263-279`) · `AA.xhtml` ข้ามตาม brief

#### A.5.9 ข้อมูลประกอบ (Supporting documents · เอกสารสินเชื่อ/สัญญา)
- Route: `jsf/supporting_documents.xhtml` (หน้า hub ตาราง 7 ชนิด) → รายการ `sales_document.xhtml`, `_2`…`_7` → รายละเอียด `sales_document_sub_1`…`_7`
- สิทธิ์: ด่านหน้า `FEATURE_CRM_Prospect` (hub) / `FEATURE_CRM_Document` (รายการ/รายละเอียด) · รายชนิด `CRM_Document_<ชนิด>_View|_Create|_Edit` (`jsf/supporting_documents.xhtml:142-190`, `jsf/sales_document.xhtml:65,84`, `jsf/sales_document_sub_1.xhtml:21,401`, `jsf/sales_document_sub_7.xhtml:24,1680`)

| หน้า (รายการ / รายละเอียด) | เอกสาร | formType ภายใน → ชุดใหม่ | สิทธิ์ |
|---|---|---|---|
| `sales_document` / `_sub_1` | ใบเจตจำนง | `formintent` → `LetterofIntent` | `CRM_Document_LetterofIntent_*` |
| `_2` / `_sub_2` | ใบขอใช้บริการนิติกรรมและสินเชื่อ | `formloan` → `LegalCreditServiceRequest` | `CRM_Document_LegalCreditServiceRequest_*` |
| `_3` / `_sub_3` | Service Contract | `servicecontract` → `Servicecontract` | `CRM_Document_Servicecontract_*` |
| `_4` / `_sub_4` | สัญญากู้ | `loanagreement` → `LoanAgreement` | `CRM_Document_LoanAgreement_*` |
| `_5` / `_sub_5` | อนุมัติสินเชื่อเบื้องต้น | `preloanapprove` → `PreliminaryCreditApproval` | `CRM_Document_PreliminaryCreditApproval_*` |
| `_6` / `_sub_6` | สัญญาโครงการอสังหา | `propertycontract` → `PropertyProjectContract` | `CRM_Document_PropertyProjectContract_*` |
| `_7` / `_sub_7` | ใบคำขอสินเชื่อ (LAF) | `formsun` → `CreditApplication` | `CRM_Document_CreditApplication_*` |
(mapping: `Sales_DocumentView.java:280-307` · เลือกชุดด้วย `triplesale.api.documents.formtype.style` `:318-322`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/board/sales-document-list?formType&page&perPage` (เลื่อนโหลดทีละ 20) | GET `svc/documents?formType=` | รายการเอกสาร | `jsf/../resources/support/sales_doc_list.js:106` · `SalesDocumentListService.java:42-43` · `SalesDocumentListServlet.java:86-96` |
| (JSF bean) | — | GET `svc/documents/{id}?formType=` | เปิดรายละเอียด | `Sales_DocumentView.java:547-550` |
| (JSF bean) | — | POST `svc/documents` (ใหม่) / PUT `svc/documents/{id}?formType=` (แก้) · body มี `formType` และก้อน `formsun` สำหรับใบคำขอสินเชื่อ | บันทึก | `Sales_DocumentView.java:790-907` |
| (JSF bean) | — | POST `svc/documents/{id}/attachments?formType=` | แนบไฟล์หลังบันทึก | `Sales_DocumentView.java:712-733` |
| (JSF bean) | — | GET `svc/master-data/prospects/search?key=`, `svc/master-data/employees`, `svc/prospects/{id}` | dropdown ลูกค้า (lazy `sd_customer_lazy.js`) / พนักงาน / ข้อมูลลูกค้า | `Sales_DocumentView.java:1227,1307,1369` |
| GET | `/board/provinces`, `/board/districts`, `/board/sub-districts` | `svc/master-data/...` | ที่อยู่ใน `_sub_7` | `jsf/sales_document_sub_7.xhtml:1768,1849,1854` |

- หนี้เดิม: `Sales_DocumentView` ยังมี JDBC ตรงบางส่วน (`Sales_DocumentView.java:1449-1627`) · endpoint รายละเอียดต้องส่ง `formType` ไม่งั้น backend ตอบ 500 (`:514`) · `GET /documents/{id}` ไม่คืน `customerId` (`:568`)

#### A.5.10 โปรโมชั่น (Promotion) — mock
- Route: `jsf/promotion.xhtml` (รายการ), `promotion_create.xhtml`, `promotion_create_data.xhtml`, `promotion_detail.xhtml`, `promotion_detail_data.xhtml` · เมนู topbar 011 (`topbar.xhtml:347-352`) · ไม่อยู่ในด่านหน้า
- สิทธิ์ในหน้า: `CRM_Prospect_View` (`jsf/promotion.xhtml:192`, `promotion_create.xhtml:434`, `promotion_detail.xhtml:158`), `CRM_Prospect_Create` (`promotion_create.xhtml:465`, `promotion_detail.xhtml:189`) (ใช้สิทธิ์ลูกค้าแทน — ไม่มีสิทธิ์ของโปรโมชั่นเอง)
- ข้อมูล: `fetch('promotion_mock.json')` (`jsf/promotion.xhtml:627`, `promotion_create_data.xhtml:1515`, `promotion_detail_data.xhtml:702`) · bean `promotionView` สร้างข้อมูลตัวอย่างใน `init()` (`jsrc/com/ace/manage/content/PromotionView.java:32-35`) · ไม่มี REST
- ฟิลด์ที่เห็นใน bean: สถานะผู้ใช้, จำนวน license, license ต่อผู้ใช้, วันเริ่ม/สิ้นสุด, แคมเปญ, วันประกาศ (`PromotionView.java:57-109`)

#### A.5.11 แผนเดินตลาด (Market plan) — mock, เมนูซ่อน
- Route: `jsf/market_plan.xhtml`, `market_plan_map.xhtml`, `market_plan_create.xhtml`, `market_plan_detail.xhtml`, `market_plan_land.xhtml`, `market_plan_map_land.xhtml` · topbar 012 `rendered="false"` (`topbar.xhtml:334-346`)
- ข้อมูล: `resources/mock/market_plan_mock.json` (`jsf/market_plan.xhtml:340`), `market_plan_map_mock.json` (`jsf/market_plan_map.xhtml:269`) · bean `marketPlanView` ข้อมูลตัวอย่าง + แผนที่ PrimeFaces (marker, กรองสถานะ/ทีม/วันที่) (`jsrc/com/ace/manage/content/MarketPlanView.java:49,98,243-326`) · ไม่มี REST

#### A.5.12 คำร้อง / แต้มสะสม (Petition / Ticket / Point) — legacy DB ตรง
- Route: `jsf/pt_customer_list.xhtml` (รายการลูกค้า), `pt_petition_list.xhtml` (รายการคำร้อง), `pt_petition_detail.xhtml`, `tk_petition_detail.xhtml`, `tk_dashboard.xhtml`
- เมนู: แท็บ 009/010 ของกลุ่ม `navbar_menu_ticket`, แท็บ 008/011 ของ `navbar_menu_point` แต่เมนูซ้ายของสองกลุ่มนี้ `rendered="false"` (`groupedMenu.xhtml:253-270`) → เข้าจากเมนูปกติไม่ได้ (ยังไม่ยืนยันว่ามีทางเข้าอื่น)
- สิทธิ์ในหน้า: `CRM_Prospect_View` (`jsf/pt_customer_list.xhtml:93`, `pt_petition_list.xhtml:84`, `pt_petition_detail.xhtml:67`, `tk_petition_detail.xhtml:115`, `tk_dashboard.xhtml:548`)
- ข้อมูล: bean `petitionView` query ตาราง `contactactivity*` ผ่าน JDBC ตรง (`PetitionView.java:2876-2966,3345,4593`) · servlet `/pt_petition` (ส่งออก Excel) และ `/pt_petition_detail` (`jsrc/com/ace/spring/servlet/PTPetitionServlet.java:32`, `PTPetitionDetailServlet.java:32,60`) · `tk_dashboard` ใช้ `tk_dashboard_mock.json`

#### A.5.13 แชท (Chatbot / Omnichannel)
- Route: `jsf/chatbot.xhtml` (หน้าเต็ม) + แชทย่อแบบ overlay (หน้าแม่ฉีด `CB_ORIGIN`/`CB_CTX` แล้วโหลดใส่ iframe srcdoc `:3949-3952`)
- สิทธิ์: ด่านหน้า `MODULE_CHATBOX` · ในหน้า `Chat_AI_Chat_Bot` (`:2561`), `Chat_Prospect_Create` (`:2657`), `Chat_Reply` (`:2693`), `Chat_AI_Analytics_AI` (`:2748`), `Chat_Social_Admin_View` (`:3358`) · proxy เช็กซ้ำตาม path (`ChatApiProxy.java:108-146`)
- ผู้ใช้ทำได้: ดูรายการสนทนาตามช่องทาง (LINE/Facebook/Instagram/WhatsApp/TikTok `:3981-3982`) และ OA, อ่าน/ตอบข้อความ, ส่งไฟล์, ข้อความด่วน, ดูตัวอย่างลิงก์, ผูกแชทกับลูกค้า/สร้างลูกค้าจากแชท, ดูโอกาสขายของลูกค้า, วิเคราะห์ลูกค้าด้วย AI (insight/topics/ถามตอบ), ตั้งค่าช่องทาง (admin)
- ฐาน: `CHAT_BASE = <origin><ctx>/chat-api`, `API_BASE = CHAT_BASE + /api/v1`, `FILES_BASE = CHAT_BASE + /files`, Socket.IO path `<ctx>/socket.io` (polling) (`:3953-3957`) · `AI_BASE = <ctx>/ai-api` (ทับได้ด้วย `window.TS_AI_BASE` หรือ localStorage `ts_ai_base` สำหรับ dev `:3972-3978`)

| Method | Path จริง (ผ่าน proxy) | Backend | ใช้ทำอะไร | อ้างอิง (chatbot.xhtml) |
|---|---|---|---|---|
| GET | `/chat-api/api/v1/conversations?...` · `/conversations/{id}` · `/conversations/counts?` · `/conversations/by-prospect?prospectId=` · `/conversations/channels?platform=` | `{triplesale.chat.base}/api/v1/...` | รายการ/รายละเอียด/ตัวนับสนทนา | `:4280`, `:4382`, `:5365`, `:5534`, `:6243` |
| GET/POST | `/chat-api/api/v1/messages/...` · `/uploads` · `/files/...` | เดียวกัน | ข้อความ/อัปโหลด/ไฟล์ | `:4074`, `:5111`, `:4042` |
| GET | `/chat-api/api/v1/link-preview?url=` · `/quick-messages` | เดียวกัน | ตัวอย่างลิงก์ / ข้อความด่วน | `:4178`, `:4918` |
| GET/POST | `/chat-api/api/v1/chat-channels` (+`/secrets`, `/webhook-info`) · `/ai-companies` · `/master-data/branches` | เดียวกัน (มีกฎสิทธิ์พิเศษ) | ตั้งค่าช่องทาง/บริษัท AI | `:8133`, `:8588`, `:9455`, `:9245` · `ChatApiProxy.java:124-176` |
| GET/POST | `/chat-api/api/v1/prospect-social/check?pageId=` · `/prospect-social/contacts` · `/prospect-social/link` · `/conversations/{id}/profile-name` | เดียวกัน | ผูกโปรไฟล์โซเชียลกับลูกค้า | `:9130`, `:9153`, `:9382` |
| WS | `/socket.io` events `connect`, emit `conversation:join`, on `message:new`, `conversation:update` | `{triplesale.chat.socket}` | ข้อความเรียลไทม์ | `:4641-4646` · `ChatSocketProxy.java:45,62` |
| GET/POST | `/ai-api/api/analytics/customer` · `/insight` · `/topics` · `/ask` · `/ai-api/product-images/...` | `{triplesale.ai.base}` + X-Api-Key (`triplesale.ai.key`) | วิเคราะห์ลูกค้า (Bedrock) | `:6726`, `:6755`, `:7062`, `:7442`, `:4047` · `AnalyticsApiProxy.java:78,100,111` |
| GET | `/board/prospect-leads?prospectId&keyword` | GET `svc/master-data/movement-types/LD` + GET `svc/leads?...` | โอกาสขายของลูกค้าในแชท | `:6097` · `ProspectLeadsServlet.java:147-149,175-186` |
| GET | `/board/prospect`, `/board/chat-master-data`, `/board/employees` | `svc/prospects/{id}`, `svc/master-data/...` | ข้อมูลลูกค้า/dropdown | `:6180`, `:8389`, `:8634` |
| POST | `/board/chat-prospect-create` | POST `svc/prospects/chat` + GET `svc/master-data/activity-groups?movementTypeId=` | สร้างลูกค้าจากแชท | `:9088` · `ChatProspectCreateServlet.java:47,84,134-135` |
- mock: `chatbot_mock.json` ไม่ถูกใช้แล้ว (เรียก API ไม่ได้ = แสดงว่าง) (`:3468-3470`, `USE_BACKEND=true` `:3958`) → live

#### A.5.14 AI HUB
- Route: `jsf/ai_hub.xhtml?tool=<id>` + `jsf/../resources/support/ai_hub.js` · เมนูซ้าย/แถบบน (ข้อ 4) · สิทธิ์: `aiHubEnabled` (`jsf/ai_hub.xhtml:2353`), `CRM_Prospect_View` (customer brief `:2624`), `superAdmin` (Admin `:2689`) · ไม่อยู่ในด่านหน้า แต่ proxy เช็ก session ทุกคำขอ
- เครื่องมือ: Document AI (วิเคราะห์/สรุป/วิเคราะห์ข้อมูล/ประชุม/เทียบ/ดึงข้อมูล/ตรวจเอกสาร), Content Creation (สไลด์/ภาพ/วิดีโอ/เพลง/โซเชียล/บทความ/เสียง/GIF), Developer AI (code, claude-code, code-review, sql-assist, log-doctor, code-docs), Knowledge & Strategy, งานเขียน/HR, Customer brief (`topbar.xhtml:137-227`)

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET | `/aihub/tools` | `{aihub.service.base}/aihub-api/tools` + X-Api-Key + actor | รายชื่อเครื่องมือ | `jsf/../resources/support/ai_hub.js:29` · `jsrc/com/ace/spring/servlet/AiHubProxyServlet.java:4-10,179,241` |
| POST | `/aihub/tools/{id}` (multipart ค่าในฟอร์ม + `files`) | `.../aihub-api/tools/{id}` | ใช้เครื่องมือ | `AiHubProxyServlet.java:6,163` |
| GET | `/aihub/files/{id}[?download=1]`, `/aihub/library/{id}`, `/aihub/history/{id}` | `.../aihub-api/...` | ไฟล์ผลลัพธ์/คลังเอกสาร/ประวัติ | `AiHubProxyServlet.java:7-9,144` |
| GET | `/board/prospect-list`, `/board/prospect` | `svc/prospects`, `svc/prospects/{id}` (+ leads ถ้ามี `CRM_Lead_View`) | Customer brief | `ai_hub.js:3126,3146` · `jsrc/com/ace/spring/servlet/AiHubCustomerData.java:86-126` |
- proxy แนบธง `libraryAdmin` (`AIHUB_Library_Manage` + ชื่อเดิม `RICHAI_*`/`AIRICH_*`), `claudeCodeAdmin` (`AIHUB_ClaudeCode_Manage`), `superAdmin` (`AiHubProxyServlet.java:77-94,314-319`) · ปิดเมนู = proxy ตอบบล็อก (`:158`)

#### A.5.15 AI แปลเอกสาร (AI translator)
- Route: `jsf/ai_translator.xhtml` · topbar 014 · ไม่อยู่ในด่านหน้า (proxy เช็ก `ss_access_token` เอง `AiTranProxyServlet.java:16`)
- ผู้ใช้ทำได้: ดูรายการงานแปล, อัปโหลดไฟล์, แก้ไข, ใบเสนอราคางานแปล, ส่ง LINE, สถานะแปลแล้ว, คุยกับผู้ช่วย AI

| Method | Path จริง | Backend | ใช้ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| GET/POST | `/aitran?action=list\|chat\|line\|file\|translated\|quotation\|edit\|save` | `{aitran.service.base}/aitran?...` + X-Api-Key + `actor` + `sessionKey` (ตัดค่าที่ผู้เรียกแอบใส่) | ทุก action ของหน้า | `jsf/ai_translator.xhtml:14-16,1143-1145,1428,1885,1923,2008,2214,2430` · `AiTranProxyServlet.java:15-25,166,204` |
| * | `/aitran-api/*` (pending-translation / quotation-pdf / mark-translated) | ส่งต่อพร้อม X-Api-Key ของผู้เรียก | ให้ระบบภายนอก (Activepieces) เรียก | `AiTranProxyServlet.java:4-6,27-29,206-208` |
| GET | `/board/prospect-list` | `svc/prospects` | เลือกลูกค้า | `jsf/ai_translator.xhtml:1176` |
- `ai_translator_mock.json` ไม่ถูกใช้แล้ว (`jsf/ai_translator.xhtml:17`) · กฎธุรกิจงานแปลย้ายไปบริการ aitran แล้ว (`AiTranProxyServlet.java:8-13`)

#### A.5.16 อื่น ๆ
- `jsf/underconstruction.xhtml`: หน้า "อยู่ระหว่างการพัฒนา" + ปุ่มกลับหน้าแรก (`:119-124`) · ใช้กับเมนูคำร้อง/คลังสินค้า/การตลาด (ซ่อนอยู่)
- ผู้ช่วย Help (ทุกหน้า): `/help-api/ask`, `/help-api/images/` → `{triplesale.ai.base}` (`jsf/../WEB-INF/pages/ai_menu.xhtml:854,922` · `jsrc/com/ace/spring/servlet/HelpApiProxy.java:43,66`)
- หน้า Log API (เห็นเฉพาะคนที่ `isApiLogVisible`): `/board/api-log` GET/DELETE/POST (`jsf/../WEB-INF/pages/api_log.xhtml:196` · `jsrc/com/ace/spring/servlet/ApiLogServlet.java:33,110-131`) · debug สิทธิ์ `/board/debug/session-roles` (super admin `SessionRolesDebugServlet.java:38`)
- ไฟล์/เอกสาร: `/docproxy?url=` ส่งต่อไฟล์จากที่เก็บ (`jsrc/com/ace/spring/servlet/DocProxy.java:38,51`) · `/docattach?action=download|describe&docId&i` (`DocAttachServlet.java:29,48-106`; ใช้ใน `jsf/inc/save_confirm_dialog.xhtml:418`)
- ไฟล์ backup/ตัวอย่างที่ข้าม (มีอยู่จริง): `activity_bk*`, `contracts_21012026BK`, `contracts_241030`, `contracts_bk*`, `contracts_master_data_21012026BK`, `index_bk*`, `lead_bk*`, `lead_detail_bak`, `lead_detail_bk_20260602`, `lead_detail_sub2-.xhtml`, `market_plan_bk*`, `market_plan_map_bk*`, `schedule_bk*`, `tk_dashboard_bk_tae20260115`, `example.xhtml`, `AA.xhtml`, `chatbot.xhtml.el.js`, `dashboard_sun-xxx.xhtml` · mock JSON ในโฟลเดอร์ pages: `promotion_mock.json`, `tk_dashboard_mock.json`

### A.6 การคำนวณฝั่ง client
> ทั้งหมดคิดในเบราว์เซอร์ · ฟอร์ม QT/BK/OB/AQ/AD/RV-02 ยังไม่ได้ส่งเข้าระบบ (mock) แต่สูตรใช้เป็นต้นแบบ Spec ได้ · ระบบใหม่ต้องคิดซ้ำฝั่ง server (ห้ามเชื่อยอดจาก client)
> ไฟล์ JS อยู่ `jsf/../resources/support/`

#### A.6.1 ตัวปัดเศษกลาง
- `round2(n) = Math.round(parseFloat((n*100).toPrecision(15))) / 100` = ปัดครึ่งขึ้น 2 ตำแหน่ง แบบตัดเศษ float ก่อน (แก้เคส 1092.50 × 7% = 76.475 ต้องได้ 76.48) (`sales_doc_items.js:44-45,52-53`) · ตัวเดียวกันใน `sales_doc_payment.js:46` (`r2`)
- จำนวน: แสดงทศนิยมได้ถึง 5 ตำแหน่ง ไม่ปัด (`sales_doc_items.js:56-58`)
- ส่วนลดแบบพิมพ์: ลงท้าย `%` = ฐาน × % / 100 · อื่น = จำนวนเงิน · ผลถูกบีบ 0 ≤ ส่วนลด ≤ ฐาน (`sales_doc_items.js:62-67`)

#### A.6.2 ตารางสินค้า + VAT (QT / BK / OB) — `sales_doc_items.js`
- `VAT_PCT = 7` (`:43`) · รูปแบบ VAT รายแถว: `include` (ค่าเริ่ม) / `exclude` / `exempt` (`:8-13,46`)
- ต่อแถว (`:351-353`):
  - `a = round2(qty × price)` (มูลค่าก่อนส่วนลด)
  - `d = discOf(ส่วนลดแถว, a)`
  - `p = clamp(0, round2(a − d), ส่วนลดจากเอกสารต้นทาง)` (ใช้ตอนอ้างอิงเอกสารก่อนหน้า)
  - `n = round2(a − d − p)`
- รวม: `S.n = Σn` · ส่วนลดเพิ่มเติม (ท้ายบิล) `ext = discOf(ช่องส่วนลดเพิ่มเติม, S.n)` (`:357-360`)
- เฉลี่ยส่วนลดท้ายบิลลงแถวตามสัดส่วน: `x_i = round2(ext × n_i / S.n)` · แถวสุดท้ายที่ n > 0 ได้ "ส่วนที่เหลือ" กันเศษหาย (`:361-365`)
- ต่อแถวหลังเฉลี่ย `net = round2(n − x)` แล้ว (`:366-370`):
  - `include`: `b = round2(net / 1.07)`, `v = round2(net − b)`
  - `exempt`: `b = net`, `v = 0`
  - `exclude`: `b = net`, `v = round2(net × 7 / 100)`
  - `g = round2(b + v)`
- ยอดเอกสาร: `base = Σb`, `vat = Σv`, `grand = Σg` (ปัดหลังรวม) (`:371,384`) · `subtotal = S.n`, `extra = ext`
- ค่าส่งต่อให้บล็อกไฟแนนซ์: `itemsNet += round2(n × gf)`, `itemsGross += round2(a × gf)` โดย `gf = 1.07` เฉพาะแถว `exclude` (`:373-375`) · `discountTotal = max(0, round2(itemsGross − grand))` (`:402`)
- ใบส่งสินค้าอ้างใบจอง: ส่วนลดตามสัดส่วนจำนวนส่ง `round2(full × qty / maxQty)` (ส่งครบ = ใช้เต็ม) (`:323,330`) · จำนวนเกินค้างส่ง = แจ้งเตือน (`:37-38`)

#### A.6.3 บล็อกไฟแนนซ์ (รูปแบบขาย FINANCE) — `sales_doc_finance.js`
- `netAfterDiscount = round2(itemsNet + อุปกรณ์เพิ่ม − itemsDiscount)` (`:42`)
- `netWithMarkup = round2(netAfterDiscount + Markup)` (`:47`)
- เงินดาวน์: โหมด % → `down = round2(netWithMarkup × pct / 100)` (pct บีบ 0–100) · โหมดจำนวนเงิน → `down = min(netWithMarkup, max(0, จำนวน))` แล้ว `pct = round2(down × 100 / netWithMarkup)` (`:51-62`)
- `FinanceAmount = max(0, round2(netWithMarkup − down))` (`:63`)
- `RemainingDown = max(0, round2(down − Deposit − DownDiscount − MarkupDiscount))` (`:65`)
- `NetPayable = max(0, round2(RemainingDown − TradeIn))` (`:68`)

#### A.6.4 วิธีการชำระเงิน (QT / BK) — `sales_doc_payment.js`, `sales_doc_paydetail.js`
- `credit_term`: วันครบกำหนด = วันที่เอกสาร + จำนวนวัน (ค่าเริ่ม 30) (`sales_doc_payment.js:8,32` · `sales_doc_paydetail.js:50`)
- ตารางงวด/มัดจำ/ล่วงหน้า: กรอกช่องใดช่องหนึ่ง อีกช่องคำนวณ: `net = r2(gross / (1 + rate/100))`, `gross = r2(net × (1 + rate/100))` (`sales_doc_payment.js:207-212`) · อัตรา: งวดสัญญาเลือก 7%/0%, มัดจำ 7% ตายตัว, ล่วงหน้า 0% ตายตัว (`:9-11`)
- ผลรวมงวดสัญญาต้อง "เท่ากับ" ยอดเอกสาร (`|รวม − grand| < 0.005`) · มัดจำ/ล่วงหน้า "ไม่เกิน" ยอดเอกสาร (`รวม − grand < 0.005`) (`:254-258,326-327,364-375`)
- ใบจอง (paydetail): มัดจำ `net = gross / 1.07`, `vat = gross − net` (`sales_doc_paydetail.js:27,389`) · `balance = round2(max(0, total − paidNow))` (`:474`) · งวดค่าเริ่ม 3 งวด ห่าง 30 วัน (`:32-33`)

#### A.6.5 เอกสารรถยนต์ (AQ / AD) — `sales_doc_auto.js`
- `sumPrice = ราคารถรวม − (ส่วนลดรถ + ส่วนลดอุปกรณ์) + ราคาอุปกรณ์รวม` · `netPrice = sumPrice + บวกเพิ่มอื่น` (`:8-9,338-343`)
- ดาวน์ ⇄ % ยึดช่องที่ผู้ใช้กรอกล่าสุด: `rate = down / netPrice × 100` หรือ `down = netPrice × rate / 100` · ขายเงินสด = ดาวน์ 0 (`:347-356`)
- `finAmt = max(0, netPrice − down)` (`:358`)
- ค่างวด Flat Rate: `monthly = (finAmt + finAmt × rate/100 × n/12) / n` (`:11,360-361`)
- ยอดรวมที่ต้องชำระ: `payAll = (เงินสด ? netPrice : down) + จดทะเบียน + พ.ร.บ. + บวกอื่น + บวกค่าใช้จ่าย` (`:12,368`)
- ยอดสุทธิ: `S11 = payAll − ส่วนลดดาวน์ − ยอดรวมส่วนลด − ราคารถเก่า − เงินมัดจำ` (`:13,372`) · ใบเสนอราคารถ (aq) ไม่มีจดทะเบียน/พ.ร.บ./บวกอื่น/รถเก่า/มัดจำ (= 0) (`:13`)
- หมายเหตุ: ตรงนี้ไม่ได้เรียก `round2` ระหว่างทาง ปัดตอนแสดงผล (`fmt`)

#### A.6.6 ใบรับเงิน RV-02 — `sales_doc_rv2.js`
- อัตราภาษีรายแถวตามประเภทการรับชำระ: `PAY-INST`/`PAY-DEP`/`PAY-GOODS`/`PAY-SVC` = 7% · `PAY-ADV`/`PAY-OTH` = 0% (`:34-37`) · รหัสรูปแบบภาษี `include=1, exclude=2, exempt=0` (`:40`)
- ต่อแถว (`:63-73`): `a = r2(amt)` · include `b = r2(a/(1+rt))`, `v = r2(a−b)` · exempt `b = a`, `v = 0` · exclude `b = a`, `v = r2(a × rt)` · `g = r2(b+v)`
- หัก ณ ที่จ่าย: ประเภท `svc3`=3%, `trn1`=1%, `rent5`=5%, `adv2`=2% (`:32`) · ฐานภาษีแถวที่ยังไม่แก้ = ยอดก่อนภาษีรวม · `wht_i = r2(base × rate / 100)` · `wht = r2(Σwht_i)` (`:319-320`)
- `toPay = r2(grand − wht)` (`:321`) · ถ้ามีวิธีรับเงินแถวเดียวที่ยังไม่แก้ ระบบเติม = `toPay` (`:323`)
- `recv = r2(Σ รับชำระ)` · ยอดคงค้าง `t_out = r2(toPay − recv)` ต้องเป็น 0 (เกิน 0.005 = แดง) (`:10,324-329`)
- แถวที่ดึงจากเอกสารต้นทาง: ค่าเริ่ม = ยอดคงค้าง รับบางส่วนได้แต่ไม่เกินยอดคงค้าง (`:7`)

#### A.6.7 ใบรับเงินเดิม (live) — `jsf/sales_doc_rv.xhtml`
- ต่อแถวตามรูปแบบภาษี (`:1183-1185`):
  - `excl`: `before = value`, `vat = value × 7/100`, `charge = before + vat`
  - `incl`: `before = value × 100/107`, `vat = value − before`, `charge = value`
  - `none`: `before = value`, `vat = 0`, `charge = value` (แต่ช่องอัตราแสดง 7 — ข้อบกพร่องการแสดงผล)
- หัก ณ ที่จ่าย `whtAmt = before × wht% / 100` (`:1186`)
- `netAmount = Σcharge − Σwht` (`:1195`) · แปลงสกุลเงิน `netTHB = netAmount × exchangeRate` (`:1303,2121`)
- `ค้างชำระ = max(0, netTHB − Σรับ)` · `เงินทอน = max(0, Σรับ − netTHB)` · ป้าย "ยอดชำระสุทธิ" = `netTHB` (ไม่ใช่เงินที่รับ) (`:1302-1314`)
- บัตรเครดิต/โอน: ล็อกยอด = ยอดค้าง (`due = netTHB − Σรับ`) (`:1352-1357`)
- ส่ง backend: แถว `incl` แปลงเป็นยอดก่อนภาษี `value × 100/107` (backend คิด value เป็นก่อนภาษีเสมอ ไม่สน vatType) · `taxPercent = none ? 0 : 7` (`:2133-2141`)
- ไม่มี `round` ระหว่างคำนวณ (ปัดตอนแสดงผลด้วย `fmt` · ส่งทศนิยมเต็ม) → ระบบใหม่ต้องกำหนดจุดปัดให้ชัด

#### A.6.8 อื่น ๆ
- ไม่พบสูตรเงินในหน้าโอกาสขาย/แดชบอร์ด (ยอดมาจาก backend) · ตัวกรองวันที่/แบ่งหน้าคิดฝั่ง backend

### A.7 ตาราง servlet (BFF ใน war)
> แพ็กเกจ: `mc/` = `jsrc/com/ace/manage/content/` · `ss/` = `jsrc/com/ace/spring/servlet/` · `svc` = `/triplesale-service/api/v1` · `dash` = `/dashboard-triplesale-service/api/v1` · บรรทัดหลังชื่อไฟล์ = บรรทัด `@WebServlet`

| servlet (ไฟล์:บรรทัด) | URL | ปลายทาง (method + path) | หน้าที่ใช้ |
|---|---|---|---|
| `ss/login/LoginProxyServlet.java:62` | `/login_proxy` | POST `/triplesale-auth/api/v1/auth/login`, GET `svc/master-data/branches`, POST `/triplesale-auth/api/v1/auth/select-org`, GET `svc/auth/user-detail`, GET `svc/me/roles` | `index.xhtml` (login) |
| `ss/login/SessionTokenFilter.java:46` | (filter) | — ด่าน session/สิทธิ์ | ทุกหน้า/API |
| `ss/DashboardApiServlet.java:23` | `/dashboardapi?action=summary\|schedules` | GET `svc/dashboard`, `svc/dashboard/schedules`, `svc/prospects?page=1&pageSize=500` | `index` (dashboard.js) |
| `mc/DashboardChartSingleServlet.java:25`, `DashboardChartsServlet.java:30` | `/dashboard/chart-single`, `/dashboard/charts` | GET `dash/dashboards/*`, `dash/sundashboard/*` ผ่าน `DashboardView` | `dashboard_company` |
| `mc/Dashboard{Months,MasterdataServlet,ActivityStep,EmployeePerformance,EmployeeSteps,EmployeeLeads,Pipeline,PipelineDetail,CustomerStatusList,CustomerStepGroups,Overview,Leads,LeadDetail}Servlet.java` | `/dashboard/{months\|masterdata-all\|masterdata-activitystep\|employee-performance\|employee-performance-steps\|employee-leads\|pipeline\|pipeline-detail\|customer_status_list\|customer_step_groups\|overview\|leads\|lead-detail}` | `dash/...` (ยังไม่ยืนยัน path รายตัว) | `dashboard_company`, `dashboard_calendar_frame` |
| `mc/DashboardSunApiProxyServlet.java:11-41` | `/dashboard/api/v1/sundashboard/*` | GET `dash/sundashboard/*` หรือ `dash/dashboards/*` | `dashboard_company`, `dashboard_sun` |
| `mc/DashboardWidgetLayoutServlet.java:39` | `/dashboard/widget-layout` | ไม่มี REST (ไฟล์บน server) | `dashboard_company` |
| `mc/GoldDashboard*Servlet.java` (13 ตัว) | `/golddashboard/{chart-single\|charts\|customer_status_list\|customer_step_groups\|employee-leads\|employee-performance\|employee-performance-steps\|lead-detail\|leads\|months\|overview\|pipeline\|pipeline-detail}` | `{dashboard}/kpi-gold-service/api/v1/golddashboard/*` ผ่าน `GoldDashboardView` | `dashboard_gold` |
| `mc/GoldApiProxyServlet.java:46` | `/goldapi/*` | `{dashboard}/dashboard-triplesale-service/api/v1/<path>` | `dashboard_kpi_frame`, frame ใน gold/company |
| `mc/LeadsBoardServlet.java:30` | `/board/leads` | GET `svc/leads?...` | `lead`, `index`, `work_modal`, `filter_modal` |
| `mc/LeadDetailServlet.java:31` | `/board/lead` | GET `svc/leads/{id}?activityGroupId=` | `lead_detail`, `index`, `work_modal`, `sales_doc_rv` |
| `mc/LeadUpdateServlet.java:26` | `/board/lead-update` | `svc/leads/{target-year\|target-month\|amount\|assign\|active-status\|demand}`, `svc/leads/{id}/tags` | `lead_detail` |
| `mc/AssignLeadServlet.java:25` | `/board/lead-assign` | PATCH `svc/leads/assign` | `index`, `activity` |
| `ss/LeadCreateServlet.java:26` | `/board/lead-create` | POST `svc/leads` → `svc/leads/assign` | `contracts` |
| `mc/LeadCloseServlet.java:24` / `LeadCloseStepServlet.java:25` | `/board/lead/close` / `/board/lead/close-step` | POST `svc/leads/{id}/close` / `.../close-step` | `lead_detail` modal |
| `mc/LeadForward{,Groups,Employees}Servlet.java` | `/board/lead/forward`, `/forward-groups`, `/forward-employees` | POST `svc/leads/{id}/forward`, GET `.../forward-groups`, GET `.../forward-employees` | `lead_detail` |
| `mc/LeadReturn{,Groups}Servlet.java` | `/board/lead/return`, `/return-groups` | POST `svc/leads/{id}/return`, GET `.../return-groups` | `lead_detail` |
| `mc/LeadAccessorsSearchServlet.java:24` / `LeadAccessorAddServlet.java:26` | `/board/lead/accessors` / `/accessor-add` | GET `svc/leads/{id}/accessors?all=true` / POST `.../accessors` | `lead_detail` (access_modal) |
| `mc/LeadContactHistoryServlet.java:24` | `/board/lead/contact-history` | GET `svc/leads/{id}/contact-history` | `lead_detail` |
| `mc/LeadMaterialsServlet.java:18` | `/board/lead-materials` | POST `svc/leads/materials` | `lead_detail` |
| `mc/ActivityGroupsServlet.java:26` / `ActivityStepsServlet.java:17` | `/board/activity-groups` / `/board/activity-steps` | GET `svc/leads/{id}/activity-groups` / `.../activity-steps` | `lead_detail`, history_filter_modal |
| `mc/ForwardAssigneesServlet.java:22` | `/board/forward-assignees` | GET `svc/leads/{id}/forward-assignees` | (ไม่พบหน้าเรียก) |
| `mc/ContactActivitiesServlet.java:30` | `/board/contact-activities` (POST) | POST `svc/leads/{id}/contact-activities` | `lead`, `lead_detail`, `activity`, move_step_modal |
| `mc/ContactActivitiesListServlet.java:20` | `/api/v1/contact-activities` | GET `svc/contact-activities` | (ไม่พบหน้าเรียก) |
| `mc/ActivityListServlet.java:23` / `ActivityDetailServlet.java:22` | `/board/activity-list` / `/board/activity-detail` | GET `svc/contact-activities?...` / GET `svc/leads/{id}` | `activity` |
| `mc/FilterStateServlet.java:24`, `DetailFilterStateServlet.java:23`, `ScheduleFilterStateServlet.java:21` | `/board/filter-state`, `/board/detail-filter-state`, `/board/schedule-filter-state` | HttpSession | `lead`, `lead_detail`, `schedule` |
| `mc/ScheduleFetchServlet.java:22` | `/board/schedule/fetch` | GET `svc/schedules?viewMode&dateFrom&dateTo` | `schedule` |
| `mc/AddScheduleServlet.java:24` | `/board/schedule/add` | POST `svc/schedules` | `work_modal`, `activity` |
| `mc/EditScheduleServlet.java:15` / `ScheduleStatusServlet.java:29` | `/board/schedule/edit` / `/board/schedule/status` | PATCH `svc/schedules/{id}` | `schedule`, `work_modal` |
| `mc/ProspectListServlet.java:26` / `ProspectEnrichServlet.java:33` | `/board/prospect-list` / `/board/prospect-enrich` | GET `svc/prospects`, `svc/prospects/{id}/quick-view` | `contracts`, `ai_translator`, `ai_hub`, `sales_doc_rv`, ฟอร์มเอกสารขาย |
| `mc/ProspectDetailServlet.java:42` | `/board/prospect` | GET `svc/prospects/{id}` | `contracts_master_data`, `lead_detail`, `chatbot`, `sales_doc_rv`, `ai_hub` |
| `mc/ProspectSaveServlet.java:62` | `/board/prospect/save` | PUT `svc/prospects/{id}` + PUT `.../extra-info` | `contracts_master_data`, `lead_detail` |
| `mc/ProspectUpdateServlet.java:26` | `/board/prospect/update` | **JDBC ตรง** (`ProspectBoDao`) | (ไม่พบหน้าเรียก) |
| `mc/ProspectAttachmentsServlet.java:37` | `/board/prospect/attachments` | GET/POST/DELETE `svc/prospects/{id}/attachments[/{no}]` | `contracts`, `contracts_master_data`, `lead_detail`, ฟอร์มเอกสารขาย |
| `mc/ProspectAvatarServlet.java:37` | `/board/prospect/avatar` | POST `svc/prospects/{id}/attachments` + GET `svc/prospects/{id}` | `lead_detail` |
| `mc/ProspectLeadsServlet.java:50` | `/board/prospect-leads` | GET `svc/master-data/movement-types/LD` + GET `svc/leads` | `chatbot` |
| `mc/RvAttachmentsServlet.java:26` | `/board/prospect/rv-attachments` | GET `svc/rv/attachments?prospectId=` | `lead_detail` |
| `mc/ChatMasterDataServlet.java:41` | `/board/chat-master-data?type=` | GET `svc/master-data/<whitelist>` | `contracts`, `lead_detail`, `chatbot`, `report`, `phone_format.js`, `sales_doc_customer.js` |
| `mc/ChatProspectCreateServlet.java:34` | `/board/chat-prospect-create` | POST `svc/prospects/chat` + GET `svc/master-data/activity-groups` | `chatbot` |
| `mc/{Provinces,Districts,SubDistricts,Employees,SaleGroups,SalePersons,Tags,FiscalYears,MaterialGroups,Materials}Servlet.java` | `/board/{provinces\|districts\|sub-districts\|employees\|sale-groups\|sale-persons\|tags\|fiscal-years\|material-groups\|materials}` | GET `svc/master-data/{provinces\|districts?provinceId\|sub-districts?districtId\|employees\|sale-groups\|sale-persons\|tags?key\|fiscal-years\|material-groups\|material-groups/{id}/materials}` | หลายหน้า |
| `mc/MovementTypeServlet.java:19` / `MovementTypesServlet.java:22` | `/board/master/movement-types` / `/board/movement-types` | GET `svc/master-data/movement-types/{type}` / `.../LD` | `lead`, `schedule`, `index`, `activity` |
| `mc/MasterActivityGroupsServlet.java:24` / `MasterEmployeesByActivityGroupServlet.java:28` | `/board/master/activity-groups` / `/board/master/employees-by-activity-group` | GET `svc/master-data/activity-groups?movementTypeId` / `svc/master-data/employees/by-activity-group?activityGroupId` | `activity`, `schedule`, `index`, `work_modal`, `contracts` |
| `mc/MetroGeoServlet.java:26` | `/board/metro-geo` | ไฟล์ classpath | `lead_detail` |
| `mc/SalesDocumentListServlet.java:28` | `/board/sales-document-list` | GET `svc/documents?formType=` | `sales_document*` (sales_doc_list.js) |
| `ss/RvApiServlet.java:35` | `/rvapi?action=` | GET `svc/rv`, `svc/rv/{id}`, `svc/rv/leads`, `svc/master-data/{materials\|movement-types/LD\|business-branches\|currencies\|receive-methods\|attach-file-types}` · POST `svc/rv`, `svc/rv/{id}/attachments`, `svc/rv/calculate`, `svc/rv/approve?txno=` | `sales_doc_rv`, `sales_doc_rv_list`, ฟอร์มเอกสารขาย (materials) |
| `ss/RvJasperReportServlet.java:34` | `/rvreport` | Jasper `/red/rpt/jasperReport` (RV-01) | `sales_doc_rv_list`, `lead_detail` |
| `ss/RvReceiptPdfServlet.java:38` | `/rvreceipt` | GET `svc/rv/{id}` → PDF ใน war | `sales_doc_rv_list` |
| `ss/ReportPdfServlet.java:58` | `/report-pdf` | Jasper `/red/rpt/jasperReport` ต่อรายงาน | `report` |
| `ss/DrilldownApiServlet.java:30` | `/board/drilldown` | GET `svc/drilldown/{apiPath}` | `drilldown` |
| `ss/Drilldown{TCS01,TPLS01-03,TLS01-05,TLE01,TFI01}Servlet.java:32` | `/T-CS-01` … `/T-FI-01` | **JDBC ตรง** (รุ่นเก่า) | (เดิม) |
| `ss/ChatApiProxy.java:44` | `/chat-api/*` | `{triplesale.chat.base}<path>` | `chatbot` |
| `ss/ChatSocketProxy.java:45` | `/socket.io/*` | `{triplesale.chat.socket}` | `chatbot` |
| `ss/AnalyticsApiProxy.java:55` | `/ai-api/*` | `{triplesale.ai.base}` + X-Api-Key | `chatbot` |
| `ss/HelpApiProxy.java:43` | `/help-api/*` | `{triplesale.ai.base}` | `ai_menu` (ทุกหน้า) |
| `ss/AiHubProxyServlet.java:50` | `/aihub/*` | `{aihub.service.base}/aihub-api/*` + X-Api-Key | `ai_hub` |
| `ss/AiTranProxyServlet.java:69` | `/aitran`, `/aitran-api/*` | `{aitran.service.base}/aitran`, `/aitran-api/*` | `ai_translator`, ระบบภายนอก |
| `ss/DocProxy.java:38` / `DocAttachServlet.java:29` | `/docproxy` / `/docattach` | ที่เก็บไฟล์ | หลายหน้า / `inc/save_confirm_dialog` |
| `ss/ApiLogServlet.java:33` / `mc/SessionRolesDebugServlet.java:22` | `/board/api-log` / `/board/debug/session-roles` | log ในหน่วยความจำ / session | `api_log` |
| `ss/PTPetitionServlet.java:32` / `PTPetitionDetailServlet.java:32` | `/pt_petition` / `/pt_petition_detail` | **JDBC ตรง** ผ่าน `PetitionView` | `pt_*` |
| `ss/SignatureServlet.java:36` | `/SignatureServlet` | **JDBC ตรง** (ต่อ string SQL `:82-89`) | (เดิม) |
| อื่น ๆ (ไม่ได้ใช้จากหน้า CRM ในขอบเขต) | `/QRCodeServlet`, `/BarCodeServlet`, `/DownloadFile`, `/g_ocr`, `/slip_ocr` (`jsrc/com/ace/spring/api/`), `/send_otp`, `/verify_otp`, `/linewebhook`, `/fbwebhook`, `/webhook`, `/webhook_old`, `/line_page_id`, `/lineupdateprofile`, `/lineupdateavatar`, `/fbupdateprofile`, `/testapi`, `/testreport`, `/loginsso`, `/login_do`, `/login_error` | — | — |

### A.8 โมดูลที่ยังไม่เสร็จ / เป็น mock
| โมดูล | หลักฐาน | ระดับ |
|---|---|---|
| โปรโมชั่น | `promotion_mock.json` (`jsf/promotion.xhtml:627`) + `PromotionView` ข้อมูลตัวอย่าง (`PromotionView.java:35`) | mock ทั้งโมดูล |
| แผนเดินตลาด | `market_plan_mock.json`, `market_plan_map_mock.json` (`jsf/market_plan.xhtml:340`, `market_plan_map.xhtml:269`) + `MarketPlanView.java:98` · เมนูซ่อน | mock + ซ่อน |
| แต้มสะสม (tk_dashboard) | `tk_dashboard_mock.json` (`jsf/tk_dashboard.xhtml:794`) · เมนูซ่อน | mock + ซ่อน |
| คำร้อง (pt_*, tk_petition_detail) | JDBC ตรง (`PetitionView.java:2876-2966`) · เมนูซ่อน | legacy (ไม่ผ่าน REST) |
| คลังสินค้า / การตลาด / คำร้อง (เมนูซ้าย) | ชี้ `underconstruction.xhtml` + `rendered="false"` (`groupedMenu.xhtml:263-304`) | ยังไม่ทำ |
| ฟอร์มเอกสารขาย QT/BK/OB/AQ/AD/RV-02 + หน้ารายการ `sales_doc_type_list` | บันทึกลง localStorage `sdMock.v1` (`sales_doc_mock.js:2-8`) · ยังไม่มี API (`sales_doc_payload.js:3`, `sales_doc_auto.js:18`, `sales_doc_paydetail.js:8`, `sales_doc_pay_modal.js:4`) · ค้นใบจอง/ใบส่งสินค้าจริงยังไม่เชื่อม (`sales_doc_rv2.js:12`) | UI ครบ, backend ไม่มี |
| master รถยนต์/อุปกรณ์/ไฟแนนซ์/ประกัน | `auto_dealer_master.json` (`sales_doc_auto.js:16-17`) | mock |
| สินค้าในฟอร์มเอกสารขาย | API จริงก่อน · ว่าง/ล้ม → `sales_doc_products.json` (`sales_doc_items.js:193-201`) | partly |
| `sales_doc.xhtml`, `sales_doc_pay.xhtml` | แถว/ข้อมูลเขียนตายตัว + แท็บ placeholder | mock (รุ่นแรก) |
| รายงาน | รายการรายงานจาก `report_mock.json` (`jsf/report.xhtml:251`) แต่ PDF จริง | partly |
| DrillDown | โหมด `drilldown.mock` | live (มีสวิตช์ mock) |
| KPI EventMovement | fallback mock (`jsf/dashboard_kpi_frame.xhtml:14`) | partly |
| Help assistant เมนู | `resources/mock/ai_menu.json` (`ai_menu.xhtml:540`) — เป็นไฟล์ตั้งค่าเมนู ไม่ใช่ข้อมูลธุรกิจ | live |
| ยกเลิกนัดผ่านโอกาสขาย | `svc/leads/schedules/cancel` ยังไม่มีบน backend (`TriplesaleApi.java:354`) | ยังไม่ทำ |
| แชท / AI HUB / AI แปล | mock เดิมถูกตัดแล้ว (`chatbot.xhtml:3468`, `ai_translator.xhtml:17`) | live |

### A.9 หนี้เดิมที่ระบบใหม่ไม่ควรลอก
- bean/servlet ต่อฐานข้อมูลตรงด้วย JDBC: `LeadView`, `ActivityView`, `Sales_DocumentView`, `QuotationView`, `DealerView`, `PetitionView`, `Drilldown*View`, `ProspectUpdateServlet`, `SignatureServlet` (ดูบรรทัดในข้อ 5/7)
- ต่อ string เข้า SQL: `TriplesaleApi.rvJasperReportUrl` (`externalSQLWhere` `:610`), `SignatureServlet.java:82-89`
- สิทธิ์ชั่วคราวเมื่อดึง roles ไม่ได้ (`LoginProxyServlet.java:847-862`) · ด่านหน้าไม่ครอบทุกหน้า (`PageAccessRules.java:116-124`) · หน้า promotion/pt ใช้ `CRM_Prospect_View` แทนสิทธิ์ของตัวเอง
- เลือก dashboard ตามชื่อสาขา (`ss_branch_code` เป็น Gold) ฝังในหน้า (`jsf/dashboard.xhtml:2014-2015`)
- ยอดเงินคิดใน client และไม่มีจุดปัดชัดเจน (ใบรับเงินเดิม) · backend เมิน `vatType` ต้องแปลงฝั่ง client (`jsf/sales_doc_rv.xhtml:2133-2140`)
- การจัดวาง widget เก็บเป็นไฟล์บนเครื่อง server (`DashboardWidgetLayoutServlet.java:2-14`)
