# 01 · ภาพรวมระบบ Triple Sales CRM เดิม — service, repo, พอร์ต, สภาพแวดล้อม

> เขียนเมื่อ 18 ธ.ค. 2569 จากซอร์สที่ดึงจากเครื่อง dev 192.168.24.233 (`git archive HEAD` อ่านอย่างเดียว) + `config.properties` / `application*.yml` / `docker-compose.yml` ของแต่ละ repo
> ไม่มีค่า secret ในไฟล์นี้ (มีแต่ชื่อ property) · ข้อที่ไม่ได้เห็นในโค้ดเอง = "(ยังไม่ยืนยัน)"

## 1. ภาพใหญ่

ระบบเดิมเป็น **หน้าเว็บ JSF + BFF (war) ตัวเดียว** ที่ส่งต่อคำขอไปหา service หลังบ้านหลายตัว
เบราว์เซอร์ไม่คุยกับ service หลังบ้านตรง ๆ — token อยู่ใน HTTP session ของ war (`ss_access_token`) แล้ว war แนบ `Authorization: Bearer` / `X-Api-Key` ให้เอง

```mermaid
flowchart LR
  subgraph Client
    B[เบราว์เซอร์<br/>JSF pages /triplesale/pages/*.face]
    W[Angular web<br/>triple_sales_web develop-v3]
    M[Flutter mobile<br/>triple_sales_mobile]
  end
  subgraph BFF["war /triplesale (Tomcat 11, JSF + PrimeFaces)"]
    S[~140 servlets<br/>/board/* /dashboard/* /chat-api/* /aihub/* /rvapi /docproxy ...]
  end
  B -->|JSESSIONID cookie| S
  S -->|login 3 ขั้น| AUTH[triplesale-auth<br/>:3310 /triplesale-auth<br/>+ Keycloak]
  S -->|Bearer| SM[triplesale-service = triplesale-sm<br/>:3300 /triplesale-service/api/v1]
  S -->|ไม่มี/Bearer| DASH[dashboard-triplesale-service<br/>:3307 ไม่มีซอร์ส]
  S -->|Bearer| CHAT[triplesale-chat<br/>REST :3320 + Socket.IO :3321]
  S -->|Bearer + X-Analytics-Key| BOT[chatbot<br/>:8082 analytics / help]
  S -->|X-Api-Key| AIT[aitran-api :8095<br/>+ aitran-engine]
  S -->|X-Api-Key| HUB[aihub-api :8096<br/>AI HUB]
  S -->|IP allow-list| RPT[JasperReports server เดิม<br/>/red/rpt/jasperReport]
  S -->|/docproxy| FILE[File server O2O]
  CHAT --> BOT
  HUB --> BR[(Amazon Bedrock<br/>Claude / Stability / Luma / Nova<br/>+ Transcribe)]
  AIT --> BR
  OCR[ocr-service :8181] --> BR
  W -.-> AUTH & DASH & CHAT
  W -.->|/api/v1 ระบบใหม่| NEW[triplesales-api<br/>dev-tps]
  M -.-> SM & AUTH & CHAT
```

- `SM`, `AUTH`, `DASH` อยู่หลัง gateway เดียวกัน (UAT `uattriplesaleo2o.acecloud.co.th`, PRD `suncrm.acecloud.co.th`) แยกด้วย path prefix
- `CHAT`, `BOT`, `AIT`, `HUB`, `OCR` รันบนเครื่อง 233 / acedemo ผ่าน docker (พอร์ตภายนอกดูข้อ 3)
- Angular web (`C:\git\triple_sales_web`) เป็นตัวใหม่ที่กำลังทำ — เรียกทั้ง service เดิม และ `triplesales-api` ระบบใหม่ (ดู `40-frontends-web-mobile.md`)

## 2. repo และซอร์ส

| ชื่อในเอกสาร | repo (GitLab `gitlab2435.acecloud.co.th`) | branch @ commit ที่ใช้เขียน | ที่อยู่บนเครื่อง 233 | เทคโนโลยี |
|---|---|---|---|---|
| `crm` (BFF + JSF) | `triplesale/triplesale-crm` (ชื่อเดิม `triple_sale_main`, SVN) | `develop-v3` @ `7c282c0` (15 ธ.ค.) | `D:\Dev-Project\CRM_PROJECT\GIT\triplesale-crm` · SVN `...\triple_sale_main` | Jakarta Faces + PrimeFaces, Java release 26, Tomcat 11, มี jasperreports / mysql / postgresql driver |
| `sm` (CRM service) | `triplesale/triplesale-sm` | `develop` @ `a1ba378` (14 ต.ค.) | `D:\Dev-Project\CRM_PROJECT\Service\triplesale-sm` | Spring Boot 3.5.3, Java 24, JPA + PostgreSQL, Redis cache, Hazelcast, Vault |
| `auth` | `triplesale/triplesale-auth` | `develop` @ `c51aabd` (3 ก.ย.) — มี branch ใหม่กว่า `feat/login-requires-org-selection-multibranch` (25 ก.ย.) ที่ไม่ได้อยู่ในชุดนี้ | `...\Service\triplesale-auth` | Spring Boot, Keycloak + keycloak-spi |
| `common` | `triplesale/triplesale-common` | `develop` @ `2defe5f` | `...\Service\triplesale-common` | lib กลางของ sm/auth (Spring Boot 3.5.3, Java 24) |
| `chat` | `triplesales-enterprise/triplesales-enterprise-chat` | `develop-urgent` @ `cd680e5` (17 ธ.ค.) | `D:\Dev-Project\AWS_SageMaker\GIT\triplesales-enterprise-chat` | Spring Boot, Java 25, Netty Socket.IO, PostgreSQL |
| `chatbot` | `triplesales-enterprise/triplesales-enterprise-chat-bot` | `develop-urgent` @ `d58a739` | `...\AWS_SageMaker\GIT\triplesales-enterprise-chat-bot` | Spring Boot, Java 25, Bedrock runtime, PostgreSQL + MySQL driver |
| `ai` (AI HUB + แปลภาษา + OCR) | `triplesales-enterprise/triplesales-ai` | `develop-urgent` @ `f930d34` (17 ธ.ค.) | `...\AWS_SageMaker\GIT\triplesales-ai` | Spring Boot multi-module, Java 25, Bedrock, Lucene |
| web | `triplesale/triple_sales_web` | `develop-v3` @ `e1c630c8` (18 ธ.ค.) | เครื่องนี้ `C:\git\triple_sales_web` | Angular |
| mobile | `triplesale/triple_sales_mobile` | `69d4a97` (6 พ.ย.) | เครื่องนี้ `C:\git\triple_sales_mobile` | Flutter |

สำเนาที่ใช้อ่าน (ชั่วคราว ลบได้): `C:\Users\Dev\AppData\Local\Temp\claude\471dfc7fa17db752\8dc14c17-4009-48c3-98a8-9aa1446e064b\scratchpad\legacy-src\{crm,sm,auth,common,chat,chatbot,ai}`
ดึงใหม่ได้ด้วย (อ่านอย่างเดียว ไม่เขียนอะไรบนเครื่อง 233):

```bash
ssh red233 "git -c safe.directory=* -C D:/Dev-Project/CRM_PROJECT/Service/triplesale-sm archive --format=tar HEAD" > sm.tar
```

**ไม่มีซอร์ส** (เอกสารเขียนจากฝั่งผู้เรียกเท่านั้น):
- `dashboard-triplesale-service` — ไม่พบบนเครื่อง 233 (โฟลเดอร์ `backup\261112-2025\triple_sale_dashboard` เป็นหน้าเว็บเก่า ไม่ใช่ service นี้)
- ไฟล์ `.jrxml` / SQL ของรายงาน JasperReports (อยู่บนเครื่องรายงานเดิม)
- ส่วนของ O2O / ERP เดิมที่ service อ้างถึง

## 3. พอร์ตและ context path

| service | พอร์ตใน container / app | context path | พอร์ตภายนอกบน docker 233 / acedemo | ที่มา |
|---|---|---|---|---|
| triplesale-service (`sm`) | `${SERVER_PORT:3300}` | `/triplesale-service` | ผ่าน gateway | `sm/src/main/resources/application.yml:54-56` |
| triplesale-auth | `3310` | `/triplesale-auth` | ผ่าน gateway | `auth/app/src/main/resources/application*.yml:2-4` |
| dashboard-triplesale-service | `3307` (ยังไม่ยืนยัน · จากผลสำรวจ ต.ค.) | `/dashboard-triplesale-service` | ผ่าน gateway | ไม่มีซอร์ส |
| triplesale-chat REST | `${SERVER_PORT:3320}` | `/triplesale-chat` | `52341` (acedemo) | `chat/src/main/resources/application*.yml` |
| triplesale-chat Socket.IO | `${SOCKETIO_PORT:3321}` | — | `52341`/`52342` · PRD `.../chat-socket` | เดียวกัน |
| chatbot | `8082` | — | `52343` (acedemo) | `chatbot/src/main/resources/application*.yml:30` |
| aitran-api | `8095` | `/aitran-api` (ยังไม่ยืนยัน) | `62395` (compose) · `52334` (acedemo) | `ai/docker-compose.yml:144-150` |
| aihub-api | `8096` | `/aihub-api` | `62396` (compose, bind `AIHUB_BIND`) · `52339` (acedemo) | `ai/docker-compose.yml:11-20`, `ai/README.md` |
| ocr-service | `8181` | `/api/*` (ไม่มี login) | `62381` (bind `OCR_BIND`) | `ai/docker-compose.yml:201-210` |
| draw.io (ใช้กับ AI HUB diagram) | — | — | ตาม `aihub.diagram.editor-url` | `ai/docker-compose.yml:62` |

## 4. ที่อยู่ของ service ตาม `config.properties` ของ war (ค่าที่เปิดใช้อยู่ใน commit นี้)

ไฟล์ `crm/src/java/config.properties` — ค่าที่ไม่ comment (= ชี้ UAT + เครื่อง acedemo):

| key | ค่า | ใช้กับ |
|---|---|---|
| `triplesale.api.base` | `https://uattriplesaleo2o.acecloud.co.th` | triplesale-service |
| `triplesale.file.base` | `https://uattriplesaleo2o.acecloud.co.th` | ไฟล์แนบ (ผ่าน `/docproxy`) |
| `triplesale.auth.base` | `https://uattriplesaleo2o.acecloud.co.th` | triplesale-auth |
| `triplesale.auth.org` | `triplesale` | ชื่อ org ตอน login |
| `triplesale.api.dashboard` | `https://uattriplesaleo2o.acecloud.co.th` | dashboard-triplesale-service · cache `triplesale.api.dashboard.cache.ttl=30` |
| `triplesale.chat.base` | `https://acedemo.acecloud.co.th:52341/triplesale-chat` | chat REST |
| `triplesale.chat.socket` | `https://acedemo.acecloud.co.th:52341` | chat Socket.IO |
| `triplesale.ai.base` | `https://acedemo.acecloud.co.th:52343` | chatbot (analytics / help) · key `triplesale.ai.key` |
| `aitran.service.base` | `https://acedemo.acecloud.co.th:52334` | AI แปลภาษา · key `aitran.api.key` |
| `aihub.service.base` | `https://acedemo.acecloud.co.th:52339` | AI HUB · key `aihub.api.key` · เปิดเมนู `aihub.menu.enabled=true` |
| `aihub.claudecode.bedrock-base-url` | `https://acedemo.acecloud.co.th:52339` | Claude Code gateway |
| `triplesale.upload.max.bytes` | `14680064` (14 MB) | เพดานไฟล์แนบฝั่งหน้าเว็บ |
| `triplesale.page.guard.enabled` | `true` | ตัวกันหน้าตามสิทธิ์ |
| `triplesale.api.prospect_creates_lead` | `true` | สร้างลูกค้าแล้วสร้างโอกาสขายด้วย |
| `triplesale.api.prospect_send_employee_id` | `false` | |
| `triplesale.api.documents.formtype.style` | `old` | รูปแบบฟอร์มเอกสาร |
| `activity.list.source` / `activity.list.group.topup` | `api` / `true` | รายการกิจกรรม |
| `contracts.list.enrich.threads` | `1` | จำนวน thread เติมข้อมูลรายการลูกค้า |
| `triplesale.apilog.*` | `enabled=true`, `max=300` | log การเรียก API ในหน้า admin |

ค่าที่ comment ไว้ (สภาพแวดล้อมอื่น): PRD = `https://suncrm.acecloud.co.th` (+ `/triplesale-chat`, `/chat-socket`, `/ai-base`, `/ai-translator`, `/ai-hub`) · dev LAN = `192.168.24.177:3300` (api) / `:3310` (auth) · ไฟล์ = `acedemo.acecloud.co.th:51774` · chat สำรอง `chat.goldgateway.co.th:52341-52343`

## 5. ฐานข้อมูล

- `sm`, `chat`, `chatbot`, `ai` ใช้ PostgreSQL (`jdbc:postgresql` ใน `application*.yml`) — โครงตารางของ CRM ดู `19-db-schema-sm.md` · ของ chat / AI ดูเอกสารแต่ละตัว
- `sm` มี Redis cache + Hazelcast (k8s discovery) · ค่าตั้งลับอ่านจาก Vault (`VAULT_PORT:8200`)
- `crm` (war) มี driver MySQL / PostgreSQL ใน pom — ใช้ที่ไหนดูใน `20-bff-servlets-and-pages.md`
- **ระบบใหม่ห้ามเขียนลงฐานระบบเดิม** (O2O · ERP · suncrm) ตาม CLAUDE.md ของ `triplesales-api`

## 6. สารบัญเอกสารชุดนี้

ดู [`00-README.md`](00-README.md)
