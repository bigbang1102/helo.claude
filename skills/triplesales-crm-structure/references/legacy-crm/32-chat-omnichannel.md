# 32 · บริการแชท Omnichannel (triplesales-enterprise-chat) — สเปกระบบเดิม

> เอกสารนี้อธิบายบริการแชทของ Triple Sales CRM เดิม ให้ทีมสร้างระบบใหม่ได้โดยไม่ต้องเปิดโค้ดเก่า
> อ่านจากซอร์สแบบอ่านอย่างเดียว (สำเนา `git archive HEAD` จากเครื่อง dev) · ไม่ได้ต่อฐาน / เซิร์ฟเวอร์ / อินเทอร์เน็ต
> ทุกข้อเท็จจริงมีที่มา `ไฟล์:บรรทัด` · ข้อที่อนุมานหรือยังไม่ได้อ่าน = `(ยังไม่ยืนยัน)`
> ไม่มีค่าลับ (token / secret / password / key) ในเอกสารนี้ — มีแต่ชื่อ property

## 0. ที่มาและวิธีอ้างอิง

| ชื่อย่อ | ที่มา |
|---|---|
| `chat/` | repo `triplesales-enterprise-chat` branch `develop-urgent` @`cd680e5` (Spring Boot · context `/triplesale-chat`) |
| `chat/…/` | ย่อของ `chat/src/main/java/com/crm/ace/triplesale/` |
| `crm/` | repo `triplesale-crm` (BFF / war · context `/triplesale`) — ผู้เรียกผ่าน proxy |
| `chatbot/` | บริการบอท (Spring Boot แยก) — บันทึกเฉพาะเส้นที่แชทเรียก |
| `WEB/` | `C:\git\triple_sales_web` (Angular) — ผู้เรียก |
| `MOB/` | `C:\git\triple_sales_mobile\lib` (Flutter) — ผู้เรียก |

- ภาษาในเอกสาร: ไทยง่าย ๆ · ชื่อ field / path / ตาราง คงภาษาอังกฤษ
- "บริษัท" = `businessentityid` (UUID) · "กลุ่ม" = `entitygroup_id` (UUID) · "สาขา (ggwbranch)" = รุ่นเก่า (ตัวเลข) ซึ่งตอนนี้ถูกแทนด้วยบริษัทแล้วในหลายจุด

---

## 1. ภาพรวมสถาปัตยกรรม

### 1.1 ส่วนประกอบ

```
ลูกค้า (LINE / Facebook / Instagram / WhatsApp / TikTok)
        │ webhook (HTTPS ขาเข้า)                       ▲ ส่งข้อความ (REST ของ provider)
        ▼                                              │
┌──────────────────────────── triplesale-chat ───────────────────────────────┐
│  Tomcat :3320  context /triplesale-chat  (REST /api/v1/** · /files/** ·    │
│                                            /product-images/**)            │
│  Netty-SocketIO :3321  path /socket.io (ตั้งได้)  (realtime ไปหน้าจอ)       │
│  PostgreSQL schema `chat` (+ อ่าน backoffice.*)                             │
│  ดิสก์ uploads/ (ไฟล์ที่แอดมินส่ง)                                           │
└────────────────────────────────────────────────────────────────────────────┘
   ▲ REST (Bearer)        ▲ Socket.IO           │ POST /api/chat (X-Api-Key)
   │                      │                     ▼
 war ChatApiProxy /   Angular / Flutter /    chatbot (AWS Bedrock)
 Angular / Flutter    war ChatSocketProxy
   │
   └─ ตรวจ token กับ triplesales-api  POST /me/session + GET /me/permissions
      (หรือ triplesale-service  GET /auth/user-detail + /me/permission-context ในโหมดเก่า)
```

| เรื่อง | ค่า | ที่มา |
|---|---|---|
| ภาษา / framework | Java 25 · Spring Boot 4.1.1 (Spring 7 · Hibernate 7 · Tomcat 11) | `chat/pom.xml:9`, `chat/pom.xml:32` |
| Socket.IO server | `com.corundumstudio.socketio:netty-socketio:2.0.12` (Jackson 2 เฉพาะส่วนนี้ · ที่อื่น Jackson 3) | `chat/pom.xml:157-160`, `chat/…/config/SocketIOConfig.java:10` |
| พอร์ต REST | `server.port` = `${SERVER_PORT:3320}` · context `/triplesale-chat` | `chat/src/main/resources/application.yml:42-45` |
| พอร์ต Socket.IO | `socketio.port` = `${SOCKETIO_PORT:3321}` · host `${SOCKETIO_HOST:0.0.0.0}` | `chat/src/main/resources/application-dev.yml:52-54`, `application-prod.yml:37-39` |
| path ของ socket | `socketio.context` ค่าเริ่ม `/socket.io` (ตั้ง `SOCKETIO_CONTEXT=/chat-socket/socket.io` ได้ถ้า gateway ไม่ตัด prefix) | `chat/…/config/SocketIOConfig.java:59-75` |
| profile | `spring.profiles.active=${SPRING_PROFILES_ACTIVE:dev}` · มี `dev` และ `prod` | `application.yml:4-5` |
| Docker | build `eclipse-temurin:25-jdk` → run `eclipse-temurin:25-jre` · `TZ=Asia/Bangkok` · user `chat` · `EXPOSE 3320 3321` · `tini` | `chat/Dockerfile:7,26,46,49,50,54` |
| compose dev | map `62320:3320`, `62321:3321`, profile `dev` | `chat/docker-compose.yml:20-32` |
| compose prod | map `3320:3320`, `3321:3321`, profile `prod` | `chat/Deploy/docker-compose.yml:18-20,39` |
| ฐานข้อมูล | PostgreSQL · `postgres.datasource.url` (dev ชี้ฐาน `tse` schema `backoffice` บน 192.168.24.185) · ตารางแชทอยู่ schema `chat` | `application.yml:47-52`, `application-dev.yml:127`, `chat/…/model/entity/postgres/ChatConversation.java:33` |
| JPA | `ddl-auto: none` (ไม่สร้างตารางเอง) · `open-in-view: false` | `application.yml:58-62` |
| Swagger | `/v3/api-docs`, `/swagger-ui.html` (ปิดใน prod) | `application.yml:84-91`, `application-prod.yml:45-49` |
| Vault | Spring Cloud Vault ต่อไว้แต่ `kv.enabled: false` (ยังไม่ได้อ่านค่าจริง) · `fail-fast: false` | `application.yml:19-40` |
| Async | `@EnableAsync` · executor ชื่อ `CHATBOT_EXECUTOR` ใช้กับบอท | `chat/…/config/AsyncConfig.java:17`, `chat/…/service/impl/ChatbotAutoReplyListener.java:27` |
| Scheduler | `@EnableScheduling` · งานเดียว = ต่ออายุ token TikTok ทุก 1 ชม. (เริ่มหลัง 2 นาที) | `chat/…/config/MessagingConfig.java:35`, `chat/…/messaging/tiktok/TikTokTokenService.java:92` |
| log | pattern ใส่ `[traceId]` ทุกบรรทัด | `application.yml:76-77` |

### 1.2 ที่เก็บไฟล์

| property | ค่าเริ่ม | ความหมาย | ที่มา |
|---|---|---|---|
| `app.upload-dir` | `uploads` (dev ตั้ง absolute path · prod = `${APP_UPLOAD_DIR}`) | โฟลเดอร์เก็บไฟล์ที่แอดมินอัปโหลด | `chat/…/config/AppProperties.java:17`, `application-prod.yml:23` |
| `app.public-base-url` | `http://localhost:3320/triplesale-chat` (prod = `${APP_PUBLIC_BASE_URL}`) | URL สาธารณะ (รวม context) ใช้ประกอบลิงก์รูปที่ส่งให้ LINE และ Webhook URL ที่หน้าตั้งค่าแสดง | `AppProperties.java:19-34`, `application-prod.yml:29` |
| `app.max-image-size` | 3MB | เพดานรูปที่แอดมินส่ง | `AppProperties.java:36-42` |
| `spring.servlet.multipart.max-file-size` / `max-request-size` | `10MB` / `12MB` | เพดานไฟล์ทุกชนิด | `application.yml:11-14` |

- ไฟล์เก็บบนดิสก์ของเครื่องเอง ไม่มี S3 · container รันเป็น uid 10001 ต้อง chown โฟลเดอร์ (`chat/…/controller/MediaController.java:108-123`)

### 1.3 ระบบที่บริการนี้เรียกออก

| ปลายทาง | ใช้ทำอะไร | property | ที่มา |
|---|---|---|---|
| triplesales-api `POST /me/session` | ยืนยัน token (Keycloak) + บริษัทที่เลือก | `auth.session-url` | `chat/…/service/impl/TokenAuthServiceImpl.java:229-280` |
| triplesales-api `GET /me/permissions` | รหัสสิทธิ์ของผู้ใช้ | `auth.permissions-url` (ว่าง = เดาจาก session-url) | `TokenAuthServiceImpl.java:432-474` |
| triplesale-service `GET /auth/user-detail` | ยืนยัน token โหมดเก่า | `auth.verify-url` | `TokenAuthServiceImpl.java:164-214` |
| triplesale-service `GET /me/permission-context` | สาขาที่เลือก + ดูทุกสาขา (โหมดเก่า) | `auth.permission-context-url` | `TokenAuthServiceImpl.java:386-425` |
| LINE Messaging API | ส่ง / โปรไฟล์ / เนื้อไฟล์ / bot info | `line.api-base` (`https://api.line.me`) | `chat/…/config/LineProperties.java:16` |
| Meta Graph API | Facebook / Instagram / WhatsApp | `meta.api-base`, `meta.api-version` (`v21.0`) | `chat/…/config/MetaProperties.java:16-19` |
| TikTok Business API | ส่ง / token / webhook | `tiktok.api-base` (`…/open_api/v1.3`) | `chat/…/config/TikTokProperties.java:21` |
| chatbot `POST /api/chat` | บอทตอบอัตโนมัติ | `chatbot.base-url`, `chatbot.chat-path`, `chatbot.api-key` | `chat/…/config/ChatbotProperties.java:21-39` |
| chatbot `GET /product-images/{id}` | proxy รูปสินค้า | `chatbot.base-url` | `chat/…/controller/ProductImageProxyController.java:55` |
| เว็บภายนอกใด ๆ | ดึง Open Graph ทำ link preview | — | `chat/…/service/impl/LinkPreviewServiceImpl.java` (ดูข้อ 12) |

---

## 2. ด่านความปลอดภัยของทุกคำขอ

### 2.1 ลำดับ filter

1. `TraceIdFilter` (ลำดับสูงสุด) — รับ `X-Request-Id` ถ้ารูปถูก (`[A-Za-z0-9-]{8,64}`) ไม่งั้นสร้าง UUID ไม่มีขีด · ใส่ MDC `traceId` · ตอบ header `X-Request-Id` ทุกคำตอบ (`chat/…/filter/TraceIdFilter.java:24-44`)
2. `InboundKeyFilter` — เฉพาะ `/api/v1/inbound` และลูก (`chat/…/filter/InboundKeyFilter.java:41-51`)
   - `auth.inbound-api-key` ว่าง → **503** `SERVICE_UNAVAILABLE` ทุกคำขอ (`:56-60`)
   - header `X-Api-Key` ไม่ตรง (เทียบแบบ constant-time `MessageDigest.isEqual`) → **401** `UNAUTHORIZED` (`:61-66`)
   - ทำงานแม้ `auth.enabled=false` (`:28-29`)
3. `TokenAuthFilter` — path ที่ขึ้นต้น `/api/` ยกเว้น `auth.public-paths` (ค่าเริ่ม `/api/v1/webhook,/api/v1/health,/api/v1/inbound`) และ `OPTIONS` (`chat/…/filter/TokenAuthFilter.java:44-64`, `application.yml:130`)
   - path ที่ไม่ขึ้นต้น `/api/` (`/files/**`, `/product-images/**`, swagger) ไม่ถูกตรวจ token เลย (`TokenAuthFilter.java:54-56`)

### 2.2 การตรวจ token (`TokenAuthServiceImpl`)

- ตัด `Bearer ` ออก · ว่าง → `MISSING` (`TokenAuthServiceImpl.java:87-91,133-146`)
- ถ้า token เป็น JWT (3 ส่วน) ตรวจ `exp` ก่อน หมดอายุ → `EXPIRED` (`:93-101`)
- `auth.verify-remote=false` → รับทุก token ที่ไม่ว่าง (เตือน log ครั้งเดียว) (`:103-112`)
- `auth.verify-mode=session` (**ค่าเริ่มต้นตั้งแต่ 02/12/2026**, `application.yml:127`):
  1. ไม่ได้ตั้ง `auth.session-url` → `UNAVAILABLE` (503) (`:230-234`)
  2. cache ตาม SHA-256 ของ token อายุ `auth.cache-seconds` (300 วินาที) (`:235-240`, `:534-541`)
  3. `POST {session-url}` header `Authorization: Bearer …`, `Idempotency-Key: <uuid ใหม่>` timeout 10s (`:242-249`)
  4. 401/403 → `INVALID` (401) · 409 → `COMPANY_NOT_SELECTED` (409) · อื่นนอก 2xx → `UNAVAILABLE` (503) (`:251-263`)
  5. อ่าน `result.user.id`, `result.user.username`, `result.selectedCompanyId`, `result.companies[].{id,code,name}` (`:283-306`) · ไม่มีบริษัทที่เลือก → `COMPANY_NOT_SELECTED` (`:268-270`)
  6. หา `entitygroup_id` + `employee.id` + `employee.code` จากฐาน (`backoffice.businessentity` LEFT JOIN `backoffice.employee` ที่ `user_id = :userId AND status='ACTIVE'`) (`chat/…/service/tenant/JdbcTenantDirectory.java:18-27`)
  7. โหลดรหัสสิทธิ์ `GET /me/permissions` + header `X-Expected-Company` → เก็บใน memory map key = `companyId|username` (ตัวพิมพ์ใหญ่) · ล้มเหลว = ลบทิ้ง (ผู้ใช้ = ไม่มีสิทธิ์) (`:432-464`, `chat/…/util/UserPermissions.java:22-60`)
- `auth.verify-mode=user-detail` (โหมดเก่า): `GET {verify-url}` → อ่าน `result.userName`, `result.userId`, `result.employee.{id,code,branch{id,code,name}}` แล้วเรียก `/me/permission-context` อ่าน `activeBranchId`, `viewAllBranch` (`:164-214`, `:337-425`)

### 2.3 การตอบเมื่อไม่ผ่าน (`TokenAuthFilter`)

| สถานะผล | HTTP | `error.code` | หมายเหตุ | ที่มา |
|---|---|---|---|---|
| `MISSING` / `EXPIRED` / `INVALID` | 401 | `UNAUTHORIZED` | เหตุผลย่อยอยู่ `error.details[0].code` (field `Authorization`) | `TokenAuthFilter.java:92-98,149-153` |
| `UNAVAILABLE` | 503 | `SERVICE_UNAVAILABLE` | details `[]` | `:93,150-153` |
| `COMPANY_NOT_SELECTED` | 409 | `COMPANY_NOT_SELECTED` | body มี `code` ระดับบนด้วย | `:94,135-147` |
| header `X-Expected-Company` ไม่ตรงบริษัทใน session (ตรวจซ้ำ 1 ครั้งหลังล้าง cache) | 409 | `COMPANY_CHANGED` | | `:70-79,102-107` |

- ผ่าน → ตั้ง `CurrentUser` (ThreadLocal) + request attribute `triplesale.authUser` · ล้างเมื่อจบคำขอ (`TokenAuthFilter.java:80-89`)

### 2.4 รหัสสิทธิ์ที่บริการแชทตรวจเอง (`ChatPermission`)

| รหัส | ใช้ทำอะไร | ที่มา |
|---|---|---|
| `CHAT_VIEW_UNASSIGNED` / `CHAT_REPLY_UNASSIGNED` | เห็น / ตอบห้องที่ยังไม่ผูกลูกค้า | `chat/…/util/ChatPermission.java:18-19` |
| `CHAT_VIEW_ASSIGNED` / `CHAT_REPLY_ASSIGNED` | เห็น / ตอบห้องที่ผูกแล้ว | `:20-21` |
| `CHAT_NEW_ASSIGNER` / `CHAT_CHANGE_ASSIGNED` / `CHAT_REVOKE_ASSIGNED` | ผูก / เปลี่ยนการผูก / ยกเลิกการผูก | `:22-24` |
| `CHAT_OPEN_AI_CHAT_BOT` | เขียนสวิตช์บอท + เขียน / ทดลองความรู้บอท (ข้อ 9) | `:25` |
| `PIPELINE_LEAD_CREATE` / `PIPELINE_PROSPECT_CREATE` | ประกาศไว้ (`MASTER_EDIT_ALL` ครอบ) แต่**ไม่มีที่ใดเรียกใช้แล้ว** (dead code) | `:28-29,61-63` |
| `CONFIG_ALL` (ตั้งได้ที่ `auth.channel-config-permission-codes`) | ตั้งค่าบัญชีแชททุกอย่าง | `:77-82`, `application.yml:135` |

กติกา `granted(user, code)` (`ChatPermission.java:43-58`):
- ไม่รู้สิทธิ์ของผู้ใช้ = ไม่ได้ (fail-closed)
- ถือรหัสตรง หรือถือ `TRANSACTION_EDIT_ALL` = ได้ทุกรหัส
- ถือ `VIEW_ALL` = ได้ `CHAT_VIEW_ASSIGNED` + `CHAT_VIEW_UNASSIGNED`
- ถือ `PIPELINE_LEAD_RESPONSIBLE_PERSON` / `PIPELINE_PROSPECT_RESPONSIBLE_PERSON` / `PIPELINE_OPPORTUNITY_RESPONSIBLE_PERSON` = ได้ `CHAT_VIEW_ASSIGNED` + `CHAT_REPLY_ASSIGNED`
- `configuresChannels` เทียบตรงตัวกับ `CONFIG_ALL` เท่านั้น (ไม่ให้ `TRANSACTION_EDIT_ALL` ผ่าน) · บังคับเฉพาะ `verify-mode=session` (`:77-82`)
- `enforced()` = `auth.enabled && auth.enforce-chat-permission && verify-mode=session` (`:85-88`) · โหมดอื่นให้ผ่านหมด (war ตรวจ role ก่อน)

### 2.5 รูปคำตอบมาตรฐาน

- สำเร็จ: `{timestamp, status, message:"success"|"created", result, meta?}` · `timestamp` = UTC มีมิลลิวินาที ลงท้าย `Z` · field ที่เป็น null ไม่ส่ง (`@JsonInclude NON_NULL`) (`chat/…/model/dto/ApiResponse.java:14-65`)
- `meta` = `{page, perPage, total, totalPages}` (`chat/…/model/dto/Meta.java`)
- error: `{timestamp, status, message:<code>, error:{code, description, details[], traceId, message}}` · `error.message` = ค่าเดียวกับ `description` (เพื่อหน้าจอเก่า) (`ApiResponse.java:74-86`, `chat/…/model/dto/ErrorDTO.java:24-46`, `chat/docs/error-codes.md:5-39`)

| exception | HTTP | code | ที่มา |
|---|---|---|---|
| `ValidatorException`, `IllegalArgumentException` | 400 | `BAD_REQUEST` | `chat/…/exception/GlobalExceptionHandler.java:19-28,90-99` |
| Bean Validation (`@Valid`) | 400 | `BAD_REQUEST` · ทุกช่องใน `details` (`field`, `code` เช่น `NOT_BLANK`, `SIZE`) | `:68-88` |
| ชนิด param ผิด / ขาด param / JSON อ่านไม่ได้ | 400 | `BAD_REQUEST` · details code `INVALID_TYPE` / `REQUIRED` / `MALFORMED` | `:105-158` |
| `ForbiddenException` | 403 | `FORBIDDEN` | `:34-43` |
| `DataNotFoundException` | 404 | `NOT_FOUND` | `:57-66` |
| path ไม่มีจริง | 404 | `NOT_FOUND` | `chat/…/exception/RoutingExceptionHandler.java:37-48` |
| `ConflictException` | 409 | `CONFLICT` | `GlobalExceptionHandler.java:46-55` |
| `StorageException` (เขียนไฟล์ไม่ได้) | 500 | `INTERNAL_ERROR` (description บอกเหตุผล) | `:161-170` |
| อื่น ๆ | 500 | `INTERNAL_ERROR` (ข้อความกลาง) | `:172-181` |

---

## 3. โครงข้อมูล (schema `chat`)

> ตารางทั้งหมดอยู่ schema `chat` ของฐาน `tse` · ทุกตารางมี `id uuid` (UUID v7 สร้างจากแอป), `entitygroup_id uuid NOT NULL`, `businessentityid uuid NOT NULL` และ unique `(id, businessentityid)` (`chat/sql/chat_schema_chat.sql:1-37`)
> แอปเติม id + บริษัทให้เองตอน persist จากผู้ใช้ของคำขอ · งานที่ไม่มีผู้ใช้ (webhook) ต้องเรียก `tenant(group, company)` ก่อน ไม่งั้นล้ม (fail-closed) (`chat/…/model/entity/postgres/TenantEntity.java:19-74`)
> FK ไป `backoffice.businessentity` / `entitygroup` แยกไว้ในไฟล์ให้เจ้าของฐานรัน (`chat/sql/chat_schema_chat.sql:2`, `chat/sql/chat_schema_chat_fks.sql`)
> สคริปต์เก่า `chat/sql/chat_unified_schema.sql` (id เป็น bigint identity · schema backoffice) = รุ่นก่อน ไม่ใช่โครงปัจจุบัน

### 3.1 `chat.chat_channel` — บัญชี / เพจที่เชื่อมต่อ

| คอลัมน์ | ชนิด | ความหมาย |
|---|---|---|
| `channel_type` | varchar(20) NOT NULL · CHECK `LINE/FACEBOOK/INSTAGRAM/WHATSAPP/TIKTOK` | ช่องทาง |
| `page_id` | varchar(255) NOT NULL | id บัญชีฝั่ง provider (LINE = bot userId/destination · Meta = page id / IG id · WhatsApp = phone number id · TikTok = business open_id) |
| `display_name`, `picture_url` | | ชื่อ / รูปบัญชี |
| `channel_secret` | varchar(255) | LINE channel secret / Meta app secret / TikTok app secret (ค่าลับ) |
| `access_token` | text | token ส่งข้อความ (ค่าลับ) |
| `bot_basic_id` | varchar(255) | LINE `@xxxx` / TikTok username |
| `chat_mode`, `mark_as_read_mode` | varchar(50) | ค่าจาก LINE bot info |
| `referral_codes` | jsonb | array รหัสที่มาของ QR (24/11/2026) |
| `is_active` | bool NOT NULL default true | เปิดใช้บัญชี |
| `chatbot_enabled` | bool NOT NULL default false | บอทตอบของบัญชีนี้ |
| `raw` | jsonb | ใช้เก็บ `appId`, `refreshToken`, เวลาหมดอายุ (TikTok) |
| `ggwbranchid/code/name` | numeric/varchar default 0/'' | สาขาแบบเก่า |
| `created_at`, `updated_at`, `deleted_at` | timestamptz | soft delete ด้วย `deleted_at` |

- unique `(channel_type, page_id) WHERE deleted_at IS NULL` (ทั้งระบบ ไม่แยกบริษัท) (`chat/sql/chat_schema_chat.sql:614-617`)
- ที่มา: `chat/sql/chat_schema_chat.sql:72-99`, `chat/sql/chat_channel_referral_codes_20261124.sql:11`, `chat/…/model/entity/postgres/ChatChannel.java:28-123`

### 3.2 `chat.chat_conversation` — ห้องแชท (1 ห้อง = 1 ลูกค้า ต่อ 1 บัญชี)

| คอลัมน์ | ชนิด | ความหมาย |
|---|---|---|
| `channel_type`, `page_id`, `user_id` | NOT NULL | คีย์ของห้อง (`user_id` = id ลูกค้าฝั่ง provider: LINE userId / PSID / IGSID / wa_id / TikTok conversation id) |
| `profile_name`, `profile_image`, `profile_status` | | โปรไฟล์ลูกค้า |
| `contact_email`, `contact_phone`, `location`, `note` | | ข้อมูลติดต่อ (ไม่มี endpoint แก้ — ยังไม่ยืนยันว่าใช้) |
| `status` | varchar(20) default `OPEN` · CHECK `OPEN/PENDING/CLOSED` | สถานะห้อง (ไม่มี endpoint เปลี่ยน — ดูข้อ 5.5) |
| `unread_count` | int4 NOT NULL default 0 | จำนวนข้อความขาเข้าที่ยังไม่อ่าน (ของทั้งทีม ไม่แยกรายคน) |
| `last_message_at`, `last_message_preview`, `last_message_type`, `last_message_dir` | | ข้อมูลข้อความล่าสุด (ใช้เรียง inbox) |
| `lead_id` | int8 | ของระบบเก่า (เลิกส่งออก API แล้ว) |
| `assigned_to` | varchar(255) | ผู้รับผิดชอบ (ยังไม่ยืนยันว่ามีที่เขียนค่า) |
| `chatbot_enabled` | bool NULL | สวิตช์บอทรายห้อง (`NULL` = ตามบัญชี) |
| `source` | varchar(100) | รหัสที่มา (referral) ที่ลูกค้าส่งมา |
| `starred` | bool | **เลิกใช้** (ย้ายไป `chat_conversation_star`) |
| `raw` | jsonb | ใช้เก็บธงชื่อที่แอดมินแก้เอง (ดูข้อ 5.7) |
| `ggwbranchid/code/name` | | สาขาแบบเก่า (คัดลอกจากบัญชี) |
| `created_at`, `updated_at`, `deleted_at` | | |

- unique ปัจจุบัน `(businessentityid, channel_type, page_id, user_id)` (02/12/2026 แทน unique เดิมที่ไม่มีบริษัท) (`chat/Deploy/sql/2026-12-02_chat_conversation_unique_per_company.sql:16-19`)
- index: `last_message_at DESC`, `(channel_type, last_message_at DESC)`, `assigned_to`, GIN trigram บน `profile_name` และ `last_message_preview` (ต้องมี extension `pg_trgm`) (`chat/sql/chat_schema_chat.sql:670-688`)
- ที่มา: `chat/sql/chat_schema_chat.sql:132-172`, `chat/…/model/entity/postgres/ChatConversation.java:31-185`

### 3.3 `chat.chat_message` — ข้อความ

| คอลัมน์ | ชนิด | ความหมาย |
|---|---|---|
| `conversation_id` | uuid NOT NULL · FK `(conversation_id, businessentityid)` → conversation ON DELETE CASCADE | |
| `channel_type` | varchar(20) | คัดลอกจากห้อง |
| `direction` | varchar(3) CHECK `IN/OUT` | IN = ลูกค้าส่ง · OUT = ร้านส่ง |
| `msg_type` | varchar(30) default `TEXT` | `TEXT/IMAGE/VIDEO/AUDIO/FILE/STICKER/LOCATION/PRODUCT/TEMPLATE/SYSTEM` |
| `body` | text | เนื้อข้อความ |
| `attachments` | jsonb | ไฟล์ / สติกเกอร์ / ตำแหน่ง |
| `meta` | jsonb | ข้อมูลเสริม (เช่น การตอบกลับ `replyTo`, โน้ตภายใน, emoji) |
| `provider_message_id` | varchar(255) | id ฝั่ง provider (ใช้กันซ้ำ) |
| `sent_at`, `read_at` | timestamptz | |
| `delivery_status` | varchar(20) default `SENT` | `PENDING/SENT/DELIVERED/READ/FAILED` |
| `sender_type` | varchar(20) | `AGENT/BOT/SYSTEM` (null = ขาเข้า หรือข้อความก่อน 08/10/2026) |
| `sender_username`, `sender_employee_id`, `sender_name` | | ผู้ส่งฝั่งร้าน (ชื่อเป็น snapshot · บอท = `AI`) |
| `raw` | jsonb | payload ดิบ |
| `ggwbranch*`, `created_at`, `deleted_at` | | |

- unique `(channel_type, provider_message_id) WHERE provider_message_id IS NOT NULL` (กัน webhook ซ้ำ) (`chat/sql/chat_schema_chat.sql:881-884`)
- index `(conversation_id, created_at)`, GIN trigram บน `body`, `(sender_employee_id, created_at DESC)` (`:870-880`)
- ที่มา: `chat/sql/chat_schema_chat.sql:383-416`, `chat/…/model/entity/postgres/ChatMessage.java:31-145`, `chat/…/model/enums/*.java`

### 3.4 ตารางอื่น

| ตาราง | หน้าที่ | คอลัมน์สำคัญ | ที่มา |
|---|---|---|---|
| `chat_conversation_star` | ดาวรายผู้ใช้ (1 แถว = ผู้ใช้คนนั้นติดดาวห้องนั้น) | `conversation_id`, `username`, `employee_id`, `created_at` · unique `(conversation_id, username)` | `chat/sql/chat_schema_chat.sql:181-196`, `chat/sql/chat_schema_chat_changes_20261122.sql:7-8` |
| `chat_conversation_link` | การผูกห้องกับ Lead / ลูกค้าเป้าหมาย + ค่าการเห็นแชท | `conversation_id`, `document_type` (`lead`/`prospect`), `document_id`, `visibility` (`private`, `latestperson_view`, `latestperson_view_chat`, `related_public_view`, `related_public_view_chat`), `linked_by_employee_id`, `linked_at`, `usagestatus` (`active`/`removed`), `removed_at`, `removed_by` · unique `(conversation_id) WHERE usagestatus='active'` | `chat/sql/chat_schema_chat_link_20261123.sql:9-39` |
| `chat_quick` | ข้อความสำเร็จรูป | `name` (text = **ตัวข้อความ**), `description` (varchar 250 = **หัวข้อ**), `code`, `message_type`=`TEXT`, `usagestatus` (`active`/`inactive`), `removestatus` (`remove` = ลบแล้ว), `status`, `createby` (เลิกใช้), `created_by uuid` | `chat/sql/chat_schema_chat.sql:425-444`, `chat/…/model/entity/postgres/ChatQuick.java:15-95` |
| `chat_ai_company` | ความรู้ของบอท (ข้อมูลร้าน / กฎ) | `message_type` (`PROFILE`/`RULE`), `name` (หัวข้อ), `description` (รายละเอียด text), `usagestatus`, `removestatus`, `code` (unique ต่อบริษัท ไม่สนตัวพิมพ์), `channel_uuid` (NULL = ทั้งบริษัท), `chat_channel_id` (เลิกใช้), `created_by` | `chat/sql/chat_schema_chat.sql:12-37,552-555`, `chat/sql/chat_schema_chat_changes_20261122.sql:12-25`, `chat/…/model/entity/postgres/ChatAiCompany.java:15-102` |
| `chat_bot_switch` | สวิตช์บอทระดับช่องทาง / บริษัท (ไม่มีแถว = เปิด) | `switch_key` (`PLATFORM:LINE` / `COMPANY:<uuid>`), `scope`, `scope_key`, `enabled`, `updated_at`, `updated_by` · unique `(businessentityid, lower(switch_key))` | `chat/sql/chat_schema_chat.sql:46-63,581-584`, `chat/…/model/entity/postgres/ChatBotSwitch.java:16-64` |
| `chat_channel_access` | สิทธิ์เข้าบัญชีรายพนักงาน (เลิก endpoint แล้ว · ยังถูกอ่านในโหมด ASSIGNED) | `channel_id`, `employee_id`, `employee_code`, `employee_name`, `granted_at`, `granted_by` · unique `(channel_id, employee_id)` | `chat/sql/chat_schema_chat.sql:108-123,654`, `chat/…/controller/ChatChannelController.java:153-154` |
| `chat_line_*`, `chat_facebook_*`, `chat_shop_*` | ตารางรุ่นเก่า (ไม่มี entity ใช้) | — | `chat/sql/chat_schema_chat.sql:205-548` |

### 3.5 ตารางนอก schema `chat` ที่บริการนี้อ่าน / เขียน

| ตาราง | ใช้ทำอะไร | ที่มา |
|---|---|---|
| `backoffice.businessentity`, `backoffice.employee` | หา group + พนักงานของผู้ใช้ | `chat/…/service/tenant/JdbcTenantDirectory.java:18-27` |
| `backoffice.prospect`, `backoffice.prospect_social_item`, `backoffice.lead`, `backoffice.lead_social_item` (+ ตารางผู้รับผิดชอบ) | ผูกแชทกับลูกค้า / Lead, การมองเห็นแบบทีม | ดูข้อ 7 และข้อ 6 |
| `backoffice.branch`, `backoffice.outlet` | dropdown สาขา / หน้าร้าน | ดูข้อ 13 |
| `backoffice.opportunity` (+ ตารางผู้ขาย / แชร์) | กติกาการเห็นแชทแบบ latest-person / related-public และ funnel ใน dashboard | ดูข้อ 6, 10 |

---

## 4. ช่องทาง (channel) — เชื่อมต่อ · webhook · แปลงข้อความ · ส่งออก · ไฟล์

> ช่องทางที่มีจริงในโค้ด: `LINE`, `FACEBOOK`, `INSTAGRAM`, `WHATSAPP`, `TIKTOK` (`chat/…/model/enums/PlatformType.java`) · **ไม่มี web widget / live chat บนเว็บ / email / SMS**
> 1 บัญชี = 1 แถว `chat_channel` ของบริษัทหนึ่ง · webhook ทุกช่องทางหาบริษัทจาก `(channel_type, page_id)` ของแถวนี้ (`chat/…/service/impl/ChatServiceImpl.java:1285-1294`)

### 4.1 ตารางสรุปความสามารถ

| ช่องทาง | webhook (POST) | ตรวจลายเซ็น | reply ฟรี | quote | sticker | LINE emoji | รูป | วิดีโอ | ตำแหน่ง | ไฟล์ (ส่งเป็นลิงก์) | ดึงเนื้อไฟล์ขาเข้า | ดึงโปรไฟล์ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LINE | `/api/v1/webhook/line` | `x-line-signature` | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Facebook | `/api/v1/webhook/meta` | `x-hub-signature-256` | ✘ | ✔ | ✘ | ✘ | ✔ | ✔ | ✔ (ส่งเป็นข้อความ + ลิงก์ Google Maps) | ✔ | ✘ (ได้ URL CDN มาตรงใน webhook) | ✔ |
| Instagram | `/api/v1/webhook/meta` | `x-hub-signature-256` | ✘ | ✔ | ✘ | ✘ | ✔ | ✔ | ✔ (ข้อความ) | ✔ | ✘ (URL ตรง) | ✔ |
| WhatsApp | `/api/v1/webhook/whatsapp` | `x-hub-signature-256` | ✘ | ✔ | ✘ | ✘ | ✔ | ✔ | ✔ | ✔ | ✘ (เก็บแค่ media id) | ✘ (ชื่อมากับ webhook) |
| TikTok | `/api/v1/webhook/tiktok` | `Tiktok-Signature` | ✘ | ✘ | ✘ | ✘ | ✔ (อัปโหลดก่อน) | ✘ | ✘ | ✔ | ✘ (เก็บแค่ media id) | ✘ (ชื่อมากับ webhook) |

ที่มา: `chat/…/messaging/MessageSender.java:22-141` (ค่าเริ่ม = ไม่รองรับ), `chat/…/messaging/line/LineMessageSender.java`, `chat/…/messaging/meta/MetaMessageSender.java`, `chat/…/messaging/whatsapp/WhatsAppMessageSender.java`, `chat/…/messaging/tiktok/TikTokMessageSender.java`, `chat/…/config/MessagingConfig.java:38-84`
- "ไฟล์" ไม่มีเมธอดส่งไฟล์จริงในทุกช่องทาง → ส่งเป็นข้อความ `📎 <fileName>\n<url>` (`ChatServiceImpl.java:989-996`)
- ตัวส่งทุกตัวไม่จับ error เอง · ผู้เรียก (`dispatchToProvider`) เปลี่ยน exception เป็น `FAILED` (`ChatServiceImpl.java:1029-1033`)
- ส่งกับชนิดที่ช่องทางไม่รองรับ = สถานะ `PENDING` ค้าง (ไม่ส่ง ไม่ error) (`ChatServiceImpl.java:946-988`)

### 4.2 การตรวจลายเซ็น webhook

- เปิด / ปิดทั้งระบบด้วย `webhook.verify-signature` (dev ค่าเริ่ม `false` · prod ค่าเริ่ม `true`) (`application-dev.yml:64`, `application-prod.yml:93`, `chat/…/service/impl/WebhookServiceImpl.java:40`)
- ตรวจไม่ผ่านทุกแบบ = `ValidatorException` → **400** `BAD_REQUEST` (ไม่ใช่ 401) (`WebhookServiceImpl.java:497-517`, `GlobalExceptionHandler.java:19-28`)
- body ต้องเป็น string ดิบ (ห้าม parse ก่อน) เพราะ HMAC คำนวณจาก byte ดิบ

| ช่องทาง | วิธี | secret มาจาก | ที่มา |
|---|---|---|---|
| LINE | `Base64(HMAC-SHA256(secret, body))` เทียบ header `x-line-signature` แบบเวลาคงที่ | `chat_channel.channel_secret` ของแถวที่ `page_id = body.destination` · ไม่มี = ค่ากลาง `webhook.line.channel-secret` · ไม่มีทั้งคู่ = 400 | `WebhookServiceImpl.java:467-519`, `chat/…/util/HmacUtil.java:17-19` |
| Facebook / Instagram / WhatsApp | `"sha256=" + hex(HMAC-SHA256(secret, body))` เทียบ `x-hub-signature-256` · ลองทุก secret ที่เกี่ยวข้อง ตรงตัวใดตัวหนึ่ง = ผ่าน | secret ของทุกบัญชีใน payload (`entry[].id` หรือ `changes[].value.metadata.phone_number_id`) + ค่ากลาง `webhook.meta.app-secret` | `WebhookServiceImpl.java:529-583` |
| TikTok | header `Tiktok-Signature: t=<epoch วินาที>,s=<hex>` · `hex(HMAC-SHA256(secret, t + "." + body))` · เวลาห่างจากเครื่องเกิน `tiktok.signature-tolerance-seconds` (300) = 400 `stale` | `chat_channel.channel_secret` ของบัญชี `user_openid` (ไม่มีค่ากลาง) | `WebhookServiceImpl.java:598-643` |

- ยืนยัน URL ของ Meta / WhatsApp: `GET …?hub.mode=subscribe&hub.verify_token=…&hub.challenge=…` → token ตรง `webhook.meta.verify-token` = คืน `challenge` ดิบ (text) · ไม่ตรง = 400 (`WebhookServiceImpl.java:450-456`, `chat/…/controller/WebhookController.java`)
- secret ถูก cache ในหน่วยความจำ ไม่มีอายุ · หน้าแอดมินแก้แล้วล้าง cache ให้ในเครื่องนั้น · หลายเครื่อง = ค่าเก่าค้าง (`chat/…/messaging/ChannelCredentialRegistry.java:81-134`)

### 4.3 แปลง webhook → ข้อความขาเข้า (`InboundMessageRequest`)

ทุกช่องทางสร้างก้อนเดียวกันแล้วเรียก `ChatService.receiveInbound` (ข้อ 5.2) · ตอบ webhook = `ApiResponse<Integer>` จำนวนข้อความที่บันทึก

**LINE** (`WebhookServiceImpl.java:49-99`)
- `pageId` = `destination` (bot userId) · ไม่มี = `"line"`
- event `follow` → `handleFollow` · `unfollow` → `handleUnfollow` (ข้อ 5.6) · event อื่นที่ไม่ใช่ `message` = ข้าม (เช่น postback, join, memberJoined)
- `userId` = `source.userId` (ไม่มี = ข้าม → แชทกลุ่ม / room ที่ไม่มี userId ไม่เข้า)
- ชนิด: `image/video/audio/file/sticker/location` → ชนิดเดียวกัน · อื่น = `TEXT` (`:712-725`)
- `providerMessageId` = `message.id` · `timestamp` = `event.timestamp` (ms) · `raw` = event ทั้งก้อน · `replyToken` = `event.replyToken`
- attachments (`:651-710`):
  - sticker → `{packageId, stickerId}`
  - image/video/audio → `contentProvider.type=external` = `{originalContentUrl, previewImageUrl?}` · อื่น = `{contentProvider:"line"}` (ต้องดึงผ่าน content API) · + `duration`
  - file → `{fileName, fileSize}`
  - location → `{title, address, latitude, longitude}`
  - text ที่มี LINE emoji → `{emojis:[{index,length,productId,emojiId}]}`

**Facebook / Instagram** (`WebhookServiceImpl.java:102-139`, `:404-447`)
- `object = "instagram"` → INSTAGRAM · อื่น → FACEBOOK
- วน `entry[].messaging[]` · มีแต่ `message` เท่านั้นที่รับ (postback / read / delivery / reaction = ข้าม)
- `pageId` = `entry.id` · `userId` = `sender.id` (PSID / IGSID) · `providerMessageId` = `message.mid` · `timestamp` (ms)
- ชนิดจาก attachment ตัวแรก: `image/video/audio/file/location` · ไม่มี = TEXT · **เก็บแค่ attachment ตัวแรก**
- attachments: location → `{title, latitude, longitude}` · file → `{url, fileName:"ไฟล์แนบ"}` · image/video/audio → `{originalContentUrl:<url CDN ของ Meta>}`
- ⚠️ echo ของข้อความที่เพจส่งเอง (`message.is_echo`) ไม่ได้กรอง (ยังไม่ยืนยันว่า Meta ส่ง echo มาหรือไม่ ขึ้นกับการ subscribe)

**WhatsApp** (`WebhookServiceImpl.java:152-192`, `:293-402`)
- วน `entry[].changes[].value.messages[]` · ข้าม `statuses[]`
- `pageId` = `value.metadata.phone_number_id` · `userId` = `from` (เบอร์ wa_id) · `profileName` = `contacts[0].profile.name`
- ชนิด: image/video/audio+voice→AUDIO/document→FILE/sticker/location · อื่น = TEXT
- ข้อความ: `text.body` · ปุ่ม = `button.text` · interactive = `button_reply.title` หรือ `list_reply.title` · สื่อ = `caption`
- attachments: location → `{latitude, longitude, title?, address?}` · สื่อ → `{mediaId, mimeType?, filename?}` (ไม่มี URL → หน้าจอโหลดไฟล์ไม่ได้)
- `timestamp` เป็นวินาทีแบบ string → ×1000

**TikTok** (`WebhookServiceImpl.java:207-291`)
- รับเฉพาะ `event = im_receive_msg` (ข้าม `im_send_msg`, `im_mark_read_msg`) · `content` เป็น JSON ในรูป string ต้อง parse ซ้อน
- `pageId` = `user_openid` (บัญชีธุรกิจ) · `userId` = `content.conversation_id` · ข้ามถ้า `from_user.id` = บัญชีธุรกิจเอง
- `profileName` = `content.from` · ชนิด image → IMAGE `{contentProvider:"tiktok", mediaId}` · อื่น TEXT: `text.body` / `share_post.embed_url` / `"[<type>]"`
- ⚠️ TikTok "ยังไม่เคยใช้กับบัญชีจริง" ตามคอมเมนต์ใน enum (`PlatformType.java`) (ยังไม่ยืนยันพฤติกรรมจริง)

### 4.4 ส่งข้อความออก — HTTP ต่อช่องทาง

**LINE** (`LineMessageSender.java`)
- base `line.api-base` · header `Authorization: Bearer <channel access token ของ OA>` (`:69-74`) · ไม่ตั้ง timeout
- push `POST /v2/bot/message/push` body `{to:<userId>, messages:[…]}` · reply `POST /v2/bot/message/reply` body `{replyToken, messages:[…]}` (`:32-33`, `:78-80`, `:182-184`)
- ก้อนข้อความ: text `{type:"text", text}` · quote = เพิ่ม `quoteToken` · sticker `{type:"sticker", packageId, stickerId}` · emoji `{type:"text", text, emojis}` · image/video `{type, originalContentUrl, previewImageUrl}` · location `{type:"location", title ("Location"), address (""), latitude, longitude}` (`:104-253`)
- id ที่ได้ = `sentMessages[0].id` + เก็บ `sentMessages[0].quoteToken` (ใช้ quote ข้อความของร้านทีหลัง) (`:273-288`)
- **reply token** (ฟรี ไม่กินโควตา): ใช้กับ TEXT เท่านั้น · หา IN ล่าสุดของห้องที่ `meta.replyToken` ยังไม่ใช้ และอายุ < 55 วินาที · ใช้แล้วติด `replyTokenUsed=true` · reply ล้ม = ตกไป push (`ChatServiceImpl.java:80`, `:1006-1028`, `:1144-1185`)
- ดึงไฟล์ขาเข้า: `GET https://api-data.line.me/v2/bot/message/{messageId}/content` (`LineMessageSender.java:261-270`)
- โปรไฟล์: `GET /v2/bot/profile/{userId}` → `displayName`, `pictureUrl`, `statusMessage` (ตัด 50) (`chat/…/messaging/line/LineProfileResolver.java:65-85`)
- token ของ OA: `chat_channel.access_token` · ไม่มี = ค่ากลาง `line.channel-access-token` (`chat/…/messaging/line/LineChannelRegistry.java:72-96`)

**Facebook / Instagram** (`MetaMessageSender.java`)
- `POST {meta.api-base}/{meta.api-version}/me/messages?access_token=<page token>` (token อยู่ใน query string) (`:151-158`)
- body `{recipient:{id:<PSID/IGSID>}, messaging_type:"RESPONSE", message:{…}}` · text `{text}` · quote `{text, reply_to:{mid}}` · รูป / วิดีโอ `{attachment:{type, payload:{url, is_reusable:true}}}` · ตำแหน่ง = ข้อความ `<title>\n<address>\nhttps://www.google.com/maps?q=<lat>,<lng>` (`:81-146`)
- ใช้ `RESPONSE` เสมอ ไม่มี tag `HUMAN_AGENT` → ตอบหลัง 24 ชม. จาก Meta = ล้ม → `FAILED`
- id ที่ได้ = `message_id` · โปรไฟล์ `GET /{psid}?fields=name,profile_pic` · สำรอง `GET /me/conversations?platform=instagram|messenger&fields=participants&limit=100` (`chat/…/messaging/meta/MetaProfileResolver.java:62-118`)

**WhatsApp** (`WhatsAppMessageSender.java`)
- `POST {api-base}/{version}/{phoneNumberId}/messages` header Bearer (`:166-172`)
- body `{messaging_product:"whatsapp", recipient_type:"individual", to, type, …}` · text `{text:{preview_url:false, body}}` · quote `context:{message_id}` · รูป / วิดีโอ `{<type>:{link}}` · location `{location:{latitude, longitude, name?, address?}}` (`:77-151`)
- ไม่มี template message → ส่งนอกหน้าต่าง 24 ชม. ไม่ได้

**TikTok** (`TikTokClient.java`, `TikTokMessageSender.java`)
- header `Access-Token` · connect 5s / read 20s (`TikTokClient.java:52-58`)
- text: `POST /business/message/send/` body `{business_id, recipient_type:"CONVERSATION", recipient:<conversation_id>, message_type:"TEXT", text:{body}}` (`:153-156`, `:188-195`)
- รูป: ดาวน์โหลด URL ก่อน (≤ 10 MB) → `POST /business/message/media/upload/` (multipart `business_id`, `media_type=IMAGE`, `file`) → ส่ง `message_type:"IMAGE", image:{media_id}` (`TikTokMessageSender.java:79-87`, `TikTokClient.java:160-186`)
- error ที่ดูเป็นปัญหา token (HTTP 401 / code 40100–40199) = refresh token แล้วลองใหม่ 1 ครั้ง (`TikTokMessageSender.java:102-127`)

### 4.5 ตั้งค่าบัญชี (หน้าแอดมิน)

**สิทธิ์**: ทุกคำสั่งเขียน + probe / check / webhook-info / secrets / tiktok connect ต้องมี `CONFIG_ALL` (403 "ไม่มีสิทธิ์ตั้งค่าบัญชีแชท") · list / get ไม่ตรวจ · ไม่ได้เลือกบริษัท = 403 (`chat/…/service/impl/ChatChannelAdminServiceImpl.java:336-359`)
**ข้ามบริษัท / ไม่มี / ลบแล้ว** = 404 "ไม่พบบัญชีนี้" (`ChatChannelAdminServiceImpl.java:370-376`)

| ขั้น | กติกา | ที่มา |
|---|---|---|
| probe ก่อนบันทึก (`POST /chat-channels/probe`) | LINE: `GET /v2/bot/info` → pageId=`userId`, `displayName`, `pictureUrl`, `basicId`, `chatMode`, `markAsReadMode` · `chatMode="chat"` = เตือนว่าข้อความไม่เข้า webhook · FB: `GET /me?fields=id,name,picture.type(large)` · IG: `GET /me?fields=id,name,instagram_business_account{…}` (pageId = IG account id) · WA: `GET /{phoneNumberId}?fields=display_phone_number,verified_name` · TikTok: business info · ล้ม = 400 พร้อมข้อความจาก provider | `ChatChannelAdminServiceImpl.java:510-592`, `chat/…/service/impl/ChannelSetupServiceImpl.java:76-156` |
| สร้าง (`POST /chat-channels`) | `pageId` trim · ซ้ำ `(channel_type, page_id)` **ทั้งระบบทุกบริษัท** = 409 "มีบัญชีนี้อยู่แล้ว" · ต้องมี access token ทุกช่องทาง · secret บังคับ LINE + TikTok · TikTok ต้องมี `appId` · ค่าเริ่ม `is_active=true`, `chatbot_enabled=false` · สร้างไม่รับ `referralCodes` | `ChatChannelAdminServiceImpl.java:186-228`, `:451-463` |
| แก้ (`PATCH /chat-channels/{id}`) | ช่อง string: `null` = ไม่แตะ · `""` = ล้าง · เปลี่ยน `pageId` = ย้ายห้องแชท (`UPDATE chat_conversation SET page_id=:new WHERE channel_type AND page_id=:old AND businessentityid=:company`) · pageId ใหม่ซ้ำ = 409 · ว่าง = 400 · `referralCodes`: `null`=ไม่แตะ, `[]`=ล้าง, รหัส `^[A-Za-z0-9_-]{1,50}$` ไม่เกิน 100 ตัว ตัดซ้ำ · **ไม่ตรวจ credential ซ้ำ (ล้าง token ได้)** | `ChatChannelAdminServiceImpl.java:230-318`, `chat/…/service/impl/ReferralCodes.java:20-58` |
| ลบ (`DELETE /chat-channels/{id}`) | soft: `deleted_at=now`, `is_active=false` · ห้องแชทไม่แตะ แต่หายจากรายการ (กรองบัญชีที่ลบแล้ว) · 204 | `ChatChannelAdminServiceImpl.java:320-333`, `chat/…/repository/postgres/ChatConversationQueryRepository.java:48-57` |
| ตรวจการเชื่อม (`POST /chat-channels/{id}/check`) | ไม่ throw · คืน `{ok, accountId, displayName, message, warning}` · LINE: bot `userId` = pageId ที่เก็บ · FB/IG: id ที่ probe ได้ = pageId · WA: ok เสมอ · TikTok: refresh ถ้าจำเป็น + เตือน refresh token เหลือ < 7 วัน | `ChannelSetupServiceImpl.java:161-235`, `ChatChannelAdminServiceImpl.java:659-699` |
| Webhook URL (`GET /chat-channels/webhook-info`) | `{app.public-base-url}/api/v1/webhook/{line|meta|whatsapp|tiktok}` + สถานะตั้ง secret · ⚠️ คืนค่า verify token ของ Meta แบบเปิด · TikTok คืน `oauthRedirectUrl`, `authorizeUrl`, `scopes` | `ChannelSetupServiceImpl.java:240-265` |
| ดูค่าลับ (`GET /chat-channels/{id}/secrets`) | คืน `channelSecret`, `accessToken`, `refreshToken` แบบเปิด · header `Cache-Control: no-store, private` + `Pragma: no-cache` · log ว่าใครดู (ไม่ log ค่า) | `ChatChannelAdminServiceImpl.java:390-401`, `chat/…/controller/ChatChannelController.java:126-133` |
| ปิดบังใน list / get | `hasChannelSecret`, `hasAccessToken`, `channelSecretMask` / `accessTokenMask` = `••••••••` + 4 ตัวท้าย (ค่ายาว > 8) | `ChatChannelAdminServiceImpl.java:594-625` |
| list | เรียง `id DESC` · แบ่งหน้า (perPage 1–100) · LINE ที่ขาดรูป / ชื่อ / basicId = เรียก `/v2/bot/info` เติมให้ (ทุก 30 นาทีต่อบัญชี) ระหว่าง GET | `ChatChannelAdminServiceImpl.java:101-168` |

**TikTok connect** (`POST /chat-channels/tiktok/connect`, `ChannelSetupServiceImpl.java:269-319`)
1. รับ `appId`, `appSecret`, `authCode` (ผู้ใช้คัดลอกจากหน้า `GET /api/v1/webhook/tiktok/oauth` ที่ TikTok redirect มา)
2. `POST /tt_user/oauth2/token/` (`grant_type=authorization_code`, `redirect_uri={public-base}/api/v1/webhook/tiktok/oauth`)
3. ดึง business info · ลงทะเบียน webhook `POST /business/webhook/update/` (`event_type=DIRECT_MESSAGE`, `callback_url={public-base}/api/v1/webhook/tiktok`)
4. คืน token ทั้งหมดให้หน้าจอ แล้วหน้าจอเรียก "สร้างบัญชี" อีกที (ขั้นนี้ไม่บันทึก)
- ต่ออายุ token: งานตั้งเวลา ทุก 1 ชม. (เริ่มหลัง 2 นาที) · บัญชีที่ `is_active` + token เหลือ < 6 ชม. = refresh (`POST /tt_user/oauth2/refresh_token/`) แล้วเขียน `access_token` + `raw.refreshToken/accessTokenExpiresAt/refreshTokenExpiresAt` (`TikTokTokenService.java:64-138`)

---

## 5. โมเดลห้องแชทและข้อความ

### 5.1 สถานะ / ตัวนับ / ผู้รับผิดชอบ

| เรื่อง | พฤติกรรมจริง | ที่มา |
|---|---|---|
| `status` | ห้องใหม่ = `OPEN` · follow = ตั้ง `OPEN` · **ไม่มี endpoint เปลี่ยนเป็น PENDING / CLOSED** | `ChatServiceImpl.java:712`, `:1243`, `chat/docs/dashboard-chat-contract.md:152` |
| `unread_count` | ขาเข้าแต่ละข้อความ +1 · `PATCH /{id}/read` = 0 · **เลขเดียวของห้อง (ทุกคนเห็นเท่ากัน)** · ไม่ตั้ง `read_at` ของข้อความ | `ChatServiceImpl.java:746-747`, `:453-463` |
| `assigned_to` | มีคอลัมน์ + ส่งออก API แต่**ไม่มีโค้ดเขียนค่า** · "ผู้รับผิดชอบ" จริง = เจ้าของลูกค้า / Lead ที่ผูก (ข้อ 6, 7) | `chat/docs/dashboard-chat-contract.md:152` |
| ดาว | รายผู้ใช้ (ตาราง `chat_conversation_star` ตาม username) · ไม่ส่ง socket | `ChatServiceImpl.java:479-501` |
| SLA / เวลาตอบครั้งแรก | ไม่เก็บในห้อง · คำนวณสดใน dashboard (ข้อ 10) | `chat/…/service/impl/ChatDashboardService.java:87-169` |
| แท็ก | **ไม่มีระบบแท็ก** · มีแค่ `source` (รหัส referral) | `ChatServiceImpl.java:749-761` |
| preview | ข้อความตัด 200 ตัว · ชนิดอื่น = `[สติกเกอร์]`, `[รูปภาพ]`, `[วิดีโอ]`, `[เสียง]`, `[ไฟล์]`, `[ตำแหน่งที่ตั้ง]` · โน้ตภายใน = `📝 ` + ข้อความ · follow = `เพิ่มเพื่อนแล้ว` · unfollow = `เลิกติดตาม/บล็อกแล้ว` (ข้อความไทยฝังในโค้ด) | `ChatServiceImpl.java:892-910`, `:1245`, `:1272` |

### 5.2 รับข้อความขาเข้า (`receiveInbound`, `@Transactional`) — `ChatServiceImpl.java:681-793`

1. `providerMessageId` ซ้ำใน `(channel_type, provider_message_id)` = ข้าม คืน `null` (กัน webhook ส่งซ้ำ)
2. หา `chat_channel` ด้วย `(channel_type, page_id)` · ไม่พบ = log แล้วคืน `null` (ไม่บันทึกอะไร)
3. เวลา = `timestamp` (ms) หรือเวลาปัจจุบัน
4. หาห้อง `(channel_type, page_id, user_id, businessentityid ของบัญชี)` · ไม่มี = สร้าง `OPEN`, `unread_count=0`
5. ห้องยังไม่มีชื่อ และ webhook ไม่ส่งชื่อ → ดึงโปรไฟล์จาก provider ด้วย token ของบัญชีนั้น
6. ชื่อจาก webhook ทับได้ ยกเว้นแอดมินแก้ชื่อเอง (`raw.profileNameManual=true`) · รูปทับเสมอถ้ามี
7. ตั้ง `last_message_at/preview/type`, `last_message_dir='IN'`, `unread_count += 1`, ใส่บริษัทจากบัญชี
8. LINE + TEXT ที่ตรง `^REF:([A-Za-z0-9_-]{1,50})$` = ข้อความ referral → `source = <code>` (`chat/…/service/impl/LineReferralParser.java:17-28`)
9. บันทึกข้อความ `IN`, `delivery_status=DELIVERED`, `raw`, `meta` = `{replyToken, replyTokenAt}` (+ `replyTo` ถ้าลูกค้า quote ข้อความ)
10. ส่ง socket `message:new` (ห้อง) + `conversation:update` (บริษัท) หลัง commit
11. ไม่ใช่ referral → publish `InboundMessageEvent` → บอททำงานหลัง commit (ข้อ 9)

ลูกค้า quote: อ่าน id ที่ถูกอ้าง (LINE `message.quotedMessageId` · FB/IG `message.reply_to.mid` · WA `context.id`) → หาในห้องจาก `provider_message_id` หรือ `meta.providerId` → เก็บ `meta.replyTo` = `{messageId, providerMessageId, direction, type, preview (≤120), senderName?}` · ไม่พบ = `{providerMessageId, unknown:true}` (`ChatServiceImpl.java:1073-1132`, `chat/…/util/ReplyMeta.java:23-43`)

### 5.3 ส่งข้อความ (`POST /conversations/{id}/messages`) — `ChatServiceImpl.java:345-451`

1. ห้องต้องมองเห็น (ไม่เห็น = 404) · ไม่ใช่โน้ตภายใน → ต้องมีสิทธิ์ตอบ (`assertCanReply` → 403 "ไม่มีสิทธิ์ตอบแชทห้องนี้")
2. ผู้ส่ง = ผู้ใช้จาก token (`SenderInfo.ofCurrentUser`: `AGENT`, username, employeeId, ชื่อ) · ไม่รับจาก body
3. ชนิด: โน้ตภายใน = TEXT เสมอ · ไม่ส่ง = TEXT
4. ตรวจตามชนิด (400): STICKER ต้อง `packageId`+`stickerId` · IMAGE/VIDEO ต้อง `originalContentUrl` · FILE ต้อง `url` · LOCATION ต้อง `latitude`+`longitude` · อื่น ต้องมี `message` (`:866-890`)
5. `clientMessageId` (กันกดซ้ำ): ห้องนี้มีแล้ว = คืนข้อความเดิม (200/201 เดิม) · มีในห้องอื่นของช่องทางเดียวกัน = 409 (`:376-387`)
6. `replyToMessageId` ต้องเป็นข้อความในห้องเดียวกัน (ไม่ใช่ = 400) → `meta.replyTo` snapshot · โน้ตภายใน = `meta.internal=true`
7. **transaction 1**: บันทึก OUT `PENDING` + อัปเดต last message ของห้อง (`last_message_dir='OUT'`) · **ไม่แตะ unread**
8. **นอก transaction**: ส่ง provider (ข้อ 4.4) → `SENT` / `FAILED` / `PENDING` · โน้ตภายใน = `SENT` ไม่ส่งออก · บัญชีไม่ใช่ของบริษัทห้องแล้ว (ถูกลบ / ย้าย) = `FAILED`
9. **transaction 2**: บันทึกสถานะ + `meta.providerId` / `meta.quoteToken`
10. socket `message:new` + `conversation:update` · คืน 201 + `MessageResponse`
- ส่งไม่สำเร็จ**ไม่มี retry / ไม่มีปุ่มส่งซ้ำฝั่ง server** (ยังไม่ยืนยันว่าหน้าจอมี)

### 5.4 ข้อความที่ระบบอื่นส่งไปแล้ว (`POST /api/v1/inbound/sent-messages`) — `ChatServiceImpl.java:802-863`

- ใช้ `X-Api-Key` · `providerMessageId` ซ้ำ = 200 `null` · บัญชีไม่ลงทะเบียน / ไม่มีห้อง = 200 `null` (ไม่สร้างห้อง)
- บันทึก OUT `TEXT`, `SENT`, `sender_type=SYSTEM`, `sender_name=senderName`, `meta={sentElsewhere:true, origin?}` · ไม่ส่ง provider · ไม่แตะ unread · อัปเดต last message (`OUT`) · ส่ง socket

### 5.5 อ่าน / ดาว / ชื่อโปรไฟล์

| คำสั่ง | กติกา | ที่มา |
|---|---|---|
| `PATCH /{id}/read` | มองเห็น → `unread_count=0` → socket `conversation:update` (คนอื่นเลขหายด้วย) · ไม่ตรวจสิทธิ์ตอบ | `ChatServiceImpl.java:453-463` |
| `PATCH /{id}/star?starred=` | มองเห็น · ไม่รู้ username = 403 · true = INSERT ถ้ายังไม่มี · false = DELETE · ไม่ส่ง socket | `ChatServiceImpl.java:479-501`, `chat/…/repository/postgres/ChatConversationRepository.java:82-111` |
| `PATCH /{id}/profile-name` | มองเห็น + สิทธิ์ตอบ · ชื่อ trim 1–255 (400) · ห้องผูกลูกค้าแล้ว = 409 (ให้แก้ที่ลูกค้า) · จำชื่อเดิมจาก provider ใน `raw.providerProfileName` ครั้งแรก · ตั้ง `raw.profileNameManual=true`, `profileNameBy`, `profileNameAt` · socket | `ChatServiceImpl.java:512-547` |
| `DELETE /{id}/profile-name` | มองเห็น + สิทธิ์ตอบ · ถ้าเคยแก้: ดึงชื่อสดจาก provider (ไม่ได้ = ใช้ชื่อที่จำไว้) · ลบ 4 คีย์ใน raw · socket | `ChatServiceImpl.java:549-579` |

### 5.6 follow / unfollow (LINE)

- follow: สร้าง / หาห้อง · ดึงโปรไฟล์สดทุกครั้ง (ชื่อไม่ทับถ้าแอดมินแก้เอง) · `status=OPEN` · preview `เพิ่มเพื่อนแล้ว`, type `SYSTEM`, dir `IN` · **ไม่เพิ่ม unread · ไม่สร้างแถวข้อความ** · socket `conversation:update` (`ChatServiceImpl.java:1207-1259`)
- unfollow: มีห้อง → preview `เลิกติดตาม/บล็อกแล้ว`, type `SYSTEM` · socket (`:1261-1279`)

### 5.7 อ่านรายการห้อง / ข้อความ

- `GET /conversations` (`ChatServiceImpl.java:150-191`, `ChatConversationQueryRepository.java:60-158`)
  - กรอง: `platform` (ALL/combined/ว่าง = ทุกช่องทาง · ค่าอื่นผิด = 400), `pageId`, `unread=true` (`unread_count>0`), `starred=true` (ดาวของฉัน), `linked=true/false` (มี / ไม่มีแถวใน `prospect_social_item` หรือ `lead_social_item`)
  - `q`: escape `% _ \` แล้ว ILIKE `%q%` บน `profile_name`, `user_id`, `contact_phone`, `last_message_preview`, **body ของทุกข้อความในห้อง**, ชื่อ / รหัสลูกค้าและ Lead ที่ผูก
  - เรียง (`sort`): `latest` (ค่าเริ่ม) · `unread` (ค้างอ่านก่อน) · `starred` (ดาวก่อน) · `team` (ดาว → ค้างอ่าน → ล่าสุด) · ปิดท้าย `last_message_at DESC NULLS LAST, id DESC`
  - ซ่อนห้องของบัญชีที่ลบแล้ว (ถ้าไม่มีแถวบัญชีที่ยังไม่ลบซ้อนอยู่)
  - แบ่งหน้า page ≥ 1, perPage 1–100 (ค่าเริ่ม 20) · เติม `prospectName/prospectCode` (query เดียวทั้งหน้า) และ `starred` ของผู้ถาม
- `GET /conversations/counts` = `{"LINE":n,…,"ALL":รวม}` ด้วยเงื่อนไขเดียวกัน (ช่องทางไม่มีห้อง = ไม่มีคีย์) (`ChatServiceImpl.java:218-246`)
- `GET /conversations/channels?platform=` = บัญชีของบริษัท + จำนวนห้อง / ค้างอ่านที่มองเห็น · แสดงบัญชีที่มีห้อง + บัญชีที่มี token และ active · เรียงชื่อ (`ChatServiceImpl.java:278-327`)
- `GET /conversations/by-prospect?prospectId=` = ห้องที่ผูก `prospect_social_item` ของลูกค้านั้น · LINE ก่อน → FACEBOOK → อื่น → ล่าสุด (`ChatConversationQueryRepository.java:205-224`)
- `GET /conversations/{id}/messages` = ล่าสุดก่อน (`created_at DESC, id DESC`) · page 1 · perPage ค่าเริ่ม 50 สูงสุด 100 (`ChatServiceImpl.java:329-342`)

### 5.8 รูปข้อมูลที่ส่งออก

**ConversationResponse** (`chat/…/model/dto/response/ConversationResponse.java:20-84`): `id, channelType, pageId, userId, profileName, profileImage, profileStatus, contactEmail, contactPhone, location, note, status, unreadCount, starred (ของผู้ถาม), lastMessageAt, lastMessagePreview, lastMessageType, lastMessageDirection, prospectName, prospectCode, profileNameManual, providerProfileName, assignedTo, source, businessEntityId, ggwBranchId, ggwBranchCode, ggwBranchName, createdAt, updatedAt`
- `prospectName` / `prospectCode` = `""` ใน socket เมื่อยกเลิกการผูก (แยกจาก `null` = ไม่ได้ส่งช่องนี้) (`ChatServiceImpl.java:587-603`)

**MessageResponse** (`chat/…/model/dto/response/MessageResponse.java:22-41`): `id, conversationId, channelType, direction, msgType, body, attachments (JSON), meta (JSON), providerMessageId, sentAt, readAt, deliveryStatus, createdAt, senderType, senderUsername, senderEmployeeId, senderName`

**meta ที่เจอได้**: `replyToken`, `replyTokenAt`, `replyTokenUsed` (ขาเข้า LINE) · `replyTo{…}` · `internal:true` · `providerId`, `quoteToken` (ขาออก) · `sentElsewhere`, `origin`

---

## 6. ใครเห็น / ตอบห้องไหนได้ (visibility)

> ตัวตัดสินอยู่ที่ `chat/…/access/resource/ConversationAccessRules.java` (ชนิด `CONVERSATION` = ดู, `CONVERSATION_REPLY` = ตอบ) · ใช้ทั้งใน SQL รายการ (`Visibility.forList`) และตรวจทีละห้อง (`SELECT EXISTS … FROM chat.chat_conversation r WHERE r.id=:id AND r.deleted_at IS NULL AND (<เงื่อนไข>)`) (`ConversationAccessRules.java:315-358`)

### 6.1 ผลเมื่อไม่ผ่าน

| ตรวจ | ไม่ผ่าน | ที่มา |
|---|---|---|
| `assertVisible` (มี + เห็น) | 404 "ไม่พบห้องแชทนี้" (ข้อความเดียวกันทั้งไม่มี / ไม่เห็น / ข้ามบริษัท) | `chat/…/service/impl/ConversationAccessServiceImpl.java:29`, `:60-65` |
| `assertCanReply` | เห็นก่อน (404) แล้ว 403 "ไม่มีสิทธิ์ตอบแชทห้องนี้" | `ConversationAccessServiceImpl.java:69-75` |
| `assertPermission(code)` | 403 "ไม่มีสิทธิ์ใช้งานส่วนนี้" | `:78-83` |
| `assertChannelVisible` | 404 "ไม่พบบัญชีนี้" | `:87-96` |

### 6.2 โหมด (`auth.access-scope.mode` · yml = `TEAM` · ค่าเริ่มในโค้ด `BRANCH`)

ทุกโหมด: `c.businessentityid = <บริษัทที่เลือก>` · ไม่มีบริษัท = ไม่เห็นอะไรเลย · username ใน `auth.access-scope.admin-usernames` = เห็นทั้งบริษัท (`chat/…/access/CurrentAccess.java:31-42`)

**TEAM (ใช้จริง)** (`ConversationAccessRules.java:177-261`, `chat/…/access/resource/CustomerTeamSql.java`)
- **เห็นทั้งบริษัท** เมื่อ: admin · (ดู) มี `VIEW_ALL` ใน `user_profile_roles` · (ตอบ) มี `TRANSACTION_EDIT_ALL` (`:198-207`, `chat/…/access/internal/PeopleScopes.java:90-92`)
- ไม่อย่างนั้น = OR ของกิ่งต่อไปนี้ (ไม่มีกิ่ง = ไม่เห็น):
  - **ห้องยังไม่ผูก / ลูกค้าอยู่ในคิว** (ต้องมี `CHAT_VIEW_UNASSIGNED` / `CHAT_REPLY_UNASSIGNED`): ไม่มีแถวใน `prospect_social_item` และ `lead_social_item` ของ `(page_id, user_id)` · หรือลูกค้า `waitlist_status IN ('wait','lock')` · หรือ Lead ในคิวที่ยังไม่แปลง
  - **ห้องผูกแล้ว** (ต้องมี `CHAT_VIEW_ASSIGNED` / `CHAT_REPLY_ASSIGNED`):
    - เจ้าของลูกค้า: `res_employee_id ∈ ทีม` (ใบร่างที่ `res_employee_id` ว่าง ดู `employee_id`)
    - เจ้าของ Lead (ยังไม่แปลง ไม่อยู่ในคิว): `res_employee_id ∈ ทีม`
    - latest-person: บริษัทตั้ง `businessentity.default_permission_prospect` ขึ้นต้น `latestperson_` / `related_public_` และ `default_permission_chat` อยู่ในชุดที่อนุญาต (ดู: 4 ค่า · ตอบ: เฉพาะ `*_view_chat`) → ผู้ใช้เป็น `employee_id` / sale person ของ OPP ล่าสุดที่เปิดอยู่ หรือทีมเป็นเจ้าของ Lead ต้นทาง
    - related-public: `default_permission_prospect` ขึ้นต้น `related_public_` → ผู้ใช้เกี่ยวกับ OPP ที่เปิดอยู่ (เจ้าของ · แชร์ด้วย `view_chat` (ดู) / `answer_chat` (ตอบ) · sale person · อดีตผู้รับผิดชอบที่ติ๊ก)
- **ทีม** = ตัวเอง + คนที่ฉันรักษาการแทนวันนี้ (`employee_cover_for_item`) + ทุกคนในตำแหน่งลูกตาม `position_parent_position_item` (ลึกไม่เกิน 30 ชั้น · กันวน) · cache 30 วินาที (`PeopleScopes.java:35-142`)
- `default_permission_chat` ว่าง = เหลือแค่กิ่งเจ้าของ (เท่ากับ `private`)

**BRANCH / ASSIGNED (เดิม)** (`ConversationAccessRules.java:338-346`)
- บริษัท + (โหมด ASSIGNED: ห้องไม่ผูก `prospect_social_item` · หรือฉันเป็นเจ้าของลูกค้า · หรือมีแถว `chat_channel_access` ของฉันกับบัญชีนั้น)
- + (ถ้า `auth.chat-visibility.enforce=true`) กติกาจาก `chat_conversation_link.visibility`
- + ชั้นรหัสสิทธิ์: มีทั้งคู่ = ไม่กรอง · มีแค่ UNASSIGNED = เฉพาะห้องไม่ผูก · มีแค่ ASSIGNED = เฉพาะห้องผูก · ไม่มี = ไม่เห็น (`:274-287`)

⚠️ คำว่า "ผูกแล้ว" นิยามไม่ตรงกันในแต่ละจุด (ตาราง social_item vs `chat_conversation_link`) — ดูข้อ 18

---

## 7. ผูกห้องแชทกับลูกค้า (ProspectSocial) — `/api/v1/prospect-social`

> ข้อมูลการผูก "จริง" = แถวใน `backoffice.prospect_social_item` หรือ `backoffice.lead_social_item` (`social_key`, `social_id` = user_id ของห้อง, `page_id`) · `chat.chat_conversation_link` = ประวัติ + ค่า visibility (`chat/…/service/impl/ProspectSocialServiceImpl.java:404-504`, `:762-784`)
> สิทธิ์ใช้สวิตช์ `auth.enforce-link-permission` (ค่าเริ่ม true) แยกจากตัวอื่น (`ProspectSocialServiceImpl.java:826-832`)

| endpoint | ขั้นตอน | ผิดพลาด |
|---|---|---|
| `GET /check?pageId&socialId` | อ่านอย่างเดียว · หาแถว `prospect_social_item` → คืน `{linked, targetType:PROSPECT, prospectId, name (ชื่อ+นามสกุล หรือ `****`), tel (เบอร์แรกที่มี · ไทยใส่ 0 นำ), visibility, originLead{id,code,name}, maskedFields}` · ไม่มี → หา `lead_social_item` (Lead ไม่อยู่ถังขยะ ไม่ใช่สำเนาโซ่) → `convertedProspect{id,code}` · ไม่มีทั้งคู่ = `{linked:false}` · ห้องเห็นแต่ลูกค้าไม่เห็น = ชื่อแสดง เบอร์ null · สิทธิ์ปุ่ม: `canReply` (ผ่านกติกาตอบ) · `canLink` = เห็น + ยังไม่ผูก + `CHAT_NEW_ASSIGNER` · `canChange` = เห็น + ผูก + ทีมฉันเป็นเจ้าของเอกสาร + `CHAT_CHANGE_ASSIGNED` · `canRevoke` = … + `CHAT_REVOKE_ASSIGNED` | 400 ขาด param | `ProspectSocialServiceImpl.java:217-309` |
| `POST /check` | เหมือน GET + ถ้าห้องผูก Lead ที่แปลงเป็นลูกค้าแล้ว → คัดลอกแถวไป `prospect_social_item` (`detail_order_no = MAX+1`) โดย**ไม่ลบ**แถว Lead (เป็น "สำเนาโซ่") แล้วบันทึก link ใหม่ (ต้องมี `CHAT_NEW_ASSIGNER` หรือ `CHAT_CHANGE_ASSIGNED`) | ล้ม = log แล้วข้าม | `:225-229`, `:862-902` |
| `GET /contacts?type=prospect|lead&q&page&perPage` | ต้องมี `CHAT_NEW_ASSIGNER` หรือ `CHAT_CHANGE_ASSIGNED` · type ผิด = 400 · ลูกค้า: `usagestatus='release'`, ค้น `name/lastname/code/เบอร์` (เบอร์ `0xxx` → `xxx%`), กติกาการเห็นลูกค้า, เรียง `code DESC, id DESC`, คืน `{targetType, prospectId, code, name, linkedCount, maskedFields}` · Lead: ไม่ trash/block, สถานะ new/contacting/inactive | 403 / 400 | `:317-364`, `:954-998` |
| `POST /link` → 201 | body `{prospectId | leadId (อย่างใดอย่างหนึ่ง), channelType, socialId, pageId, conversationId?, replacesId?}` (`visibility` ถูกละ) · 1) สิทธิ์ผูก 2) ลูกค้ามี / ไม่ใช่ draft / trash และเห็นได้ (404) · Lead: แปลงแล้ว / block / สถานะไม่ใช่ new·contacting·inactive = 409 3) หาห้อง (ไม่มี = 400 · `conversationId` ไม่ตรง = 400 · ไม่เห็น = 404) แล้วล็อกแถวห้อง 4) ผูกเป้าหมายเดิมอยู่แล้ว = คืนผลเดิม (201) 5) มีคนผูกอยู่: ไม่ส่ง `replacesId` = 409 · `replacesId` ไม่ตรง = 409 "การผูกของห้องนี้เปลี่ยนไปแล้ว" · ตรง = ต้อง `CHAT_CHANGE_ASSIGNED` + ทีมเป็นเจ้าของเดิม แล้ว **ลบจริง** แถว social_item เดิม · ไม่มีใครผูก = ต้อง `CHAT_NEW_ASSIGNER` 6) INSERT `prospect_social_item`/`lead_social_item` (`detail_order_no = MAX+1`, `created_by = employee`) 7) `chat_conversation_link`: แถว active เดิม → `removed` แล้ว INSERT แถวใหม่ `visibility = businessentity.default_permission_chat` (ไม่อยู่ใน 5 ค่า = `private`) 8) event → socket `conversation:update` พร้อมชื่อลูกค้า | 400/403/404/409 | `:404-459`, `:1079-1168`, `chat/…/model/dto/request/ProspectSocialLinkRequest.java:15-31` |
| `DELETE /link?pageId&socialId` | ต้อง `CHAT_REVOKE_ASSIGNED` + เห็นห้อง + ทีมเป็นเจ้าของเอกสาร · **ลบจริง**แถว social_item ทั้ง prospect และ lead ของคู่นี้ · `chat_conversation_link` → `removed` · socket · คืน `{linked:false}` | 403/404/400 | `:466-504` |

- ชื่อที่แสดงในรายการห้อง: `prospect_social_item` JOIN `prospect` (ระดับบริษัท ไม่ดูการเห็นรายแถว) · ไม่พบ → Lead (`linkedProspects`, `:520-570`)
- การปิดบังช่อง: นโยบาย `triplesales.access.field-policy` = `LEGACY_ALL` (ค่าเริ่ม · ไม่ปิดอะไร · `FAST-DEBT(SEC)`) หรือ `STRICT` · ชื่อ / เบอร์ลูกค้าเป็น `customer_critical` · ปิด = `'****'` (`chat/…/access/resource/ChatFieldRule.java:19-49`, `chat/…/access/resource/ProspectFields.java:37-54`)

---

## 8. ข้อความสำเร็จรูป (Quick messages) — `/api/v1/quick-messages`

- ขอบเขต = บริษัทที่เลือก (ไม่มี = 400) · **ไม่ตรวจสิทธิ์ฝั่ง server** (พึ่ง war ตรวจ role `Chat_Social_Admin_View`) (`chat/…/controller/QuickMessageController.java:42-43`, `chat/…/service/impl/QuickMessageServiceImpl.java:197-203`)
- ไม่มี template ตัวแปร / ปุ่ม / รูป · ชนิด `TEXT` อย่างเดียว

| endpoint | กติกา | ที่มา |
|---|---|---|
| `GET /scopes` | 1 แถว `{companyId, companyCode, companyName, total, active, channelCount}` | `QuickMessageServiceImpl.java:57-79` |
| `GET ?q&page=1&perPage=50` | ไม่รวมที่ลบ (รวม inactive) · ค้น ILIKE `name`, `description`, `code` · เรียง `id` · perPage 1–100 · คืน `{id, code, title, message, active, companyId}` | `:81-94`, `chat/…/repository/postgres/ChatQuickRepository.java:34-55` |
| `GET /{id}` | ไม่มี / ข้ามบริษัท = 404 | `:206-211` |
| `POST` → 201 | `message` 1–2000 · `title` ≤ 100 · รหัส = `"QM"` + 12 ตัวท้ายของ UUIDv7 (ตัวใหญ่) ลอง 5 ครั้ง ชน = 409 · active ค่าเริ่ม | `:102-128`, `:213-223` |
| `PATCH /{id}` | `message` ว่าง = 400 · `title` `""` = ล้าง · `active` | `:130-150` |
| `DELETE /{id}` → 204 | soft: `removestatus='remove'` | `:152-160` |
| `GET /conversations/{id}/quick-messages` | ห้องต้องมองเห็น · บริษัทของห้อง · เฉพาะ active · ไม่แบ่งหน้า สูงสุด 200 · คืน `{conversationId, companyId, items[{id,title,message}]}` | `:164-192` |

---

## 9. ความรู้บอท (AI company) และบอทตอบอัตโนมัติ

### 9.1 ข้อมูลความรู้ — `/api/v1/ai-companies`

- 1 แถว = 1 หัวข้อ · `type` = `PROFILE` (ข้อมูลร้าน) หรือ `RULE` (กฎการตอบ) · ขอบเขต = ทั้งบริษัท (`channel_uuid` NULL) หรือเฉพาะบัญชี (`channel_uuid`)
- เขียน (POST / PATCH / DELETE / try) ต้องมี `CHAT_OPEN_AI_CHAT_BOT` · อ่านไม่ตรวจ · `branchId` ที่ส่งมาถูกละ (บริษัทมาจาก session · ไม่มี = 400) (`chat/…/service/impl/AiCompanyServiceImpl.java:349-371`)

| endpoint | กติกา | ที่มา |
|---|---|---|
| `GET /scopes` | 1 แถวบริษัท + `counts{profile, rule, activeProfile, activeRule}` + `channels[]` (เรียงชื่อ) แต่ละตัวมี `counts`, `chatbotEnabled`, `ready` (มีรายการ active ระดับบริษัทหรือบัญชีอย่างน้อย 1) | `AiCompanyServiceImpl.java:80-120`, `:398-401` |
| `GET ?type&channelId&q&page=1&perPage=50` | `type` บังคับ (400) · ขอบเขตตรงตัว (`channel_uuid IS NOT DISTINCT FROM`) · ไม่รวมที่ลบ รวม inactive · ค้น `name/description/code` · เรียง `id` | `:122-137`, `chat/…/repository/postgres/ChatAiCompanyRepository.java:39-66` |
| `GET /{id}` | ไม่มี / ข้ามบริษัท / ลบแล้ว = 404 · คืน `{id, code, type, name, description, active, channelId}` | `:374-381` |
| `POST` → 201 | `type` PROFILE/RULE · `name` 1–500 · `description` 1–8000 · `code` ≤ 50 (ว่าง = `"AIC"` + 12 ตัวท้าย UUIDv7) · ซ้ำในบริษัท (รวมที่ลบแล้ว · ไม่สนตัวพิมพ์) = 409 · `channelId` ต้องเป็นบัญชีของบริษัท (404) · nil UUID = ทั้งบริษัท | `:145-180` |
| `PATCH /{id}` | null = ไม่แตะ · เปลี่ยน `code` ไม่ได้ · ย้ายขอบเขตได้ | `:182-213` |
| `DELETE /{id}` → 204 | soft `removestatus='remove'` (รหัสยังจอง) | `:215-224` |
| `POST /try` | `message` 1–1000 · `sessionId` ≤ 80 (ใช้ซ้ำเฉพาะที่ขึ้นต้น `ts-try-` · ไม่งั้นสร้าง `ts-try-` + 16 hex) · ส่งความรู้ของขอบเขตที่เลือกไปบอท · **200 เสมอ** `{sessionId, reply?, profileCount, ruleCount, reason?}` · `reason` = `NO_KNOWLEDGE` / `BOT_UNAVAILABLE` · ไม่สนสวิตช์บอท | `:230-251` |

### 9.2 สวิตช์บอท (5 ชั้น ต้องเปิดทุกชั้น)

| ชั้น | ที่เก็บ | ไม่มีค่า = | ที่มา |
|---|---|---|---|
| 1 ทั้งระบบ | `chatbot.enabled` | เปิด | `chat/…/config/ChatbotProperties.java:21` |
| 2 บริษัท | `chat_bot_switch` key `COMPANY:<uuid>` | เปิด | `chat/…/service/impl/ChatbotServiceImpl.java:216`, `:230-238` |
| 3 ช่องทาง | `chat_bot_switch` key `PLATFORM:<TYPE>` | เปิด | `:219-221` |
| 4 บัญชี | `chat_channel.chatbot_enabled` (บัญชีต้องเป็นของบริษัทห้อง) | **ปิด** (ไม่พบบัญชี) · ค่าเริ่มบัญชีใหม่ = ปิด | `:256-262` |
| 5 ห้อง | `chat_conversation.chatbot_enabled` | `NULL` = ตามชั้นบน · `false` = ปิด · `true` เปิดทับชั้นล่างที่ปิด**ไม่ได้** | `:199-201`, `:226` |

endpoint สวิตช์ (`chat/…/controller/ChatbotController.java`) · เขียนต้องมี `CHAT_OPEN_AI_CHAT_BOT`:
- `GET /chatbot/status` → `{globalEnabled, serviceUrl, serviceReachable (GET {chat-path}/health), channelsTotal, channelsEnabled}` (`ChatbotServiceImpl.java:264-282`)
- `GET /chatbot/channels` → ⚠️ **เขียนฐานด้วย**: คู่ `(channel_type, page_id)` ในห้องแชทที่ไม่มีแถวบัญชี = สร้างแถวบัญชีใหม่ (`chatbot_enabled=false`) · คืน `{id, channelType, pageId, displayName, pictureUrl, isActive, chatbotEnabled}` (`:284-343`, `:496-506`)
- `PATCH /chatbot/channels/{id}` body `{enabled}` (บังคับ · 400) → ตั้ง `chat_channel.chatbot_enabled` (`:345-359`)
- `GET /chatbot/switches` → 4 แถว PLATFORM (LINE, FACEBOOK, INSTAGRAM, WHATSAPP · ไม่มี TIKTOK) + 1 แถว COMPANY (`:404-437`)
- `PATCH /chatbot/switches/{scope}/{scopeKey}` body `{enabled}` → scope ตัวใหญ่ · `BRANCH` → `COMPANY` · scope อื่น = 400 · COMPANY ต้องเป็นบริษัทตัวเอง (403) · PLATFORM ไม่ตรวจชื่อ · upsert พร้อม `updated_by` (`:440-481`)
- `GET /chatbot/conversations/{id}` → `{conversationId, chatbotEnabled (ค่าห้อง), channelEnabled, effectiveEnabled}` · `PATCH` body `{enabled: true|false|null}` (`:361-396`, `:484-494`)

### 9.3 บอทตอบอัตโนมัติ — เมื่อไหร่บอทตอบ / เมื่อไหร่คนรับ

ลำดับ (`chat/…/service/impl/ChatbotAutoReplyListener.java:27-36`, `ChatbotServiceImpl.java:76-136`):
1. ข้อความขาเข้าบันทึก + commit สำเร็จ (rollback = บอทไม่ตอบ) · ข้อความ referral (`REF:`) = ไม่ส่ง event
2. ทำงานแยก thread (`chatbotExecutor`: core 4, max 16, queue 200 · เต็ม = ทิ้ง) (`chat/…/config/AsyncConfig.java:22-34`)
3. เฉพาะ `TEXT` · trim แล้วไม่ว่าง · ยาวไม่เกิน `chatbot.max-inbound-length` (2000)
4. สวิตช์ 5 ชั้นเปิดครบ (ข้อ 9.2)
5. มีความรู้ (`chat_ai_company` active ไม่ลบ ของบริษัท และ `channel_uuid` NULL หรือ = บัญชีของห้อง · สูงสุด 400 แถว เรียง `message_type, channel_uuid NULLS FIRST, id`) · ไม่มีเลย = ไม่ตอบ (`ChatAiCompanyRepository.java:29-37`)
6. `POST {chatbot.base-url}{chatbot.chat-path}` (ค่าเริ่ม `/api/chat`) header `X-Api-Key` (ถ้าตั้ง) · connect 10s · read `chatbot.timeout-ms` (30000) · body:
   ```json
   {"sessionId":"ts-chat-<conversationId>","message":"<ข้อความ>",
    "company":{"key":"c-<companyId>","channelType":"LINE",
               "profile":[{"title":"…","detail":"…","specific":false}],
               "rules":[{"title":"…","detail":"…","specific":false}]}}
   ```
   (`chat/…/messaging/chatbot/ChatbotClient.java:90-136`)
7. คำตอบใช้ได้ = มี `reply` ไม่ว่าง และ `error` เป็น null · `images[].imageUrl` ที่เป็น https = ส่งเป็นรูป (ทางนี้แทบไม่เกิด เพราะบอทโหมดบริษัทคืน `[]`)
8. ส่งตอบด้วย `sendMessage(…, SenderInfo.bot())` → `sender_type=BOT`, `sender_name="AI"`, `clientMessageId = "chatbot-<inboundMessageId>"` (กันตอบซ้ำ) · ไม่ตรวจการเห็นห้อง (`ChatbotServiceImpl.java:120-129`, `chat/…/model/dto/SenderInfo.java:25-44`)

**hand-off ไปคน**: **ไม่มีธง / สถานะ hand-off ในระบบ**
- บอทล้ม / timeout / ไม่มีความรู้ / ปิดสวิตช์ / ชนิดไม่ใช่ข้อความ = เงียบ → ห้องยังค้างอ่าน → พนักงานเห็นแล้วตอบเอง
- พนักงานตอบแล้ว**บอทยังตอบข้อความถัดไปต่อ** (ไม่มีกติกา "คนรับแล้วบอทหยุด") · จะหยุดต้องปิดสวิตช์ห้อง (`PATCH /chatbot/conversations/{id}` `enabled=false`) (ยังไม่ยืนยันว่าหน้าจอปิดให้อัตโนมัติ)
- dashboard นับ "hand-off" = ห้องที่บอทตอบแล้วมีพนักงานตอบตามหลัง (ข้อ 10)
- ฝั่งบอท: prompt บอกให้ตอบว่า "เจ้าหน้าที่จะติดต่อกลับ" เมื่อตอบไม่ได้ (ตามรายงานการอ่าน `chatbot/`) · ประวัติสนทนาเก็บในหน่วยความจำของบอท 20 ข้อความ / 60 นาที ต่อ `sessionId` (หายเมื่อ restart)

### 9.4 บริบท AI สำหรับระบบอื่น — `GET /conversations/{id}/ai-context?knowledge=true`

- ผู้เรียก: `AnalyticsApiProxy` ของ war (server-to-server · timeout 15s) และ nginx njs ของเว็บ Angular
- ห้องต้องมองเห็น (404) · คืน `{conversationId, branch{id=companyId, code:"", name:""}, channel{id, channelType, displayName}, prospect{linked, usable, id, code, name, tel | reason:"OTHER_BRANCH"}, company (ความรู้แบบข้อ 9.3 เฉพาะ knowledge=true)}` · **ไม่มีข้อความแชท** (`AiCompanyServiceImpl.java:267-315`)

---

## 10. Dashboard แชท — `/api/v1/dashboard/chat`

> ที่มาหลัก: `chat/…/service/impl/ChatDashboardService.java` (ย่อ `DS`) · `chat/…/controller/DashboardChatController.java` · สัญญา `chat/docs/dashboard-chat-contract.md` (ย่อ `K` · บางข้อตกรุ่น)

### 10.1 คำขอ / ตรวจค่า

- `GET /{key}?from=YYYY-MM-DD&to=YYYY-MM-DD[&employeeId=<uuid>]` · `GET /{key}/rows?from&to&segmentKey[&employeeId][&channel][&page=1][&perPage=20]`
- `key` ไม่รู้จัก = 404 · `from`/`to` ขาด = 400 · `from > to` = 400 · ช่วง ≥ 366 วัน (`DAYS.between ≥ 366`) = 400 · `employeeId` ไม่ใช่ UUID = 400 · ไม่มีบริษัท = 403 (`DS:195-215`, `DS:561-571`)
- rows: `page<1` / `perPage<1` = 400 · perPage สูงสุด 100 · `page×perPage > 10,000` = 400 · `segmentKey` ว่าง / ไม่รู้จัก = 400 (`DS:491-502`, `:433-477`)
- สิทธิ์: มีแค่การเห็นห้อง (กติกาข้อ 6) · **ไม่มีรหัส DASHBOARD_*** · ไม่ตรวจว่า `employeeId` เป็นลูกทีม (`K:146-147`)
- ค่าตั้ง: `dashboard.chat.sla-minutes` = 15 · `dashboard.chat.ongoing-hours` = 24 (`DS:181-182`) · ไม่มี cache
- ตอบ `result` = `{chartType, period{from,to}, tiles[{key, value, unit, compareValue:null, spark:[], status:"READY"}], items[{key, label{id,name}, value, extra, status}], labels[], series[], extra, maskedFields:[], availability:"AVAILABLE"}` (`chat/…/model/dto/response/ChatWidgetResult.java:28-66`)

### 10.2 ชุดข้อมูลกลาง (CTE ใช้ทุก widget) — `DS:70-169`

**ขอบเขตห้อง (scope)**
- `RANGE` = ห้องที่**สร้าง** (`chat_conversation.created_at` เวลาไทย) อยู่ในวัน `from` ถึง `to` รวมทั้งสองวัน: `(c.created_at AT TIME ZONE 'Asia/Bangkok') >= from AND < to + 1`
- `WAITING` = `c.last_message_dir = 'IN'` (ไม่ดูวันที่)
- `ONGOING` = `c.last_message_at >= now() - interval '<ongoing-hours> hours'` (ไม่ดูวันที่)
- ทุก scope: `deleted_at IS NULL`, บริษัทที่เลือก, กติกาการเห็นห้อง (`Visibility.forList`)

**ค่าต่อห้อง** (`m` = `chat_message` ของห้อง, `deleted_at IS NULL`)

| ค่า | สูตร |
|---|---|
| `t_in` | `min(m.created_at)` ที่ `direction='IN'` |
| `t_out`, `first_type`, `first_emp`, `first_name` | ข้อความ OUT แรกที่ `created_at >= t_in` และ `COALESCE(sender_type,'') <> 'SYSTEM'` (นับ AGENT, BOT, null เก่า) · ไม่มี IN = ไม่มี `t_out` |
| `first_bot` | `min(created_at)` ของ OUT ที่ `sender_type='BOT'` |
| `has_agent` | มี OUT `AGENT` |
| `agent_after_bot` | มี OUT `AGENT` ที่ `created_at > first_bot` |
| `last_agent` | `sender_employee_id` ของ OUT `AGENT` ล่าสุด |
| `wait_start` | (เฉพาะ `last_message_dir='IN'`) `min` IN หลัง `max(OUT)` ทุกชนิดผู้ส่ง |
| `msgs` | จำนวนข้อความทั้งหมด |
| `frt_min` | `round((t_out - t_in) นาที, 1)` · ไม่มี `t_out` = null |
| `waiting_min` | `floor((now() - COALESCE(wait_start, t_in, last_message_at)) นาที)` เฉพาะห้องรอ |
| `first_key` | null (ยังไม่ตอบ) · `'BOT'` · `'UNKNOWN'` (ไม่มี employee) · `sender_employee_id` |
| `bot` | `first_bot IS NOT NULL` |
| `handoff` | `bot AND agent_after_bot` |
| `bot_solved` | `bot AND NOT has_agent` |
| `linked` | มีแถว `chat_conversation_link` active |
| `owner` | ผูกแล้ว = `COALESCE(lead.res_employee_id, prospect.res_employee_id, prospect.employee_id)` · ไม่ผูก = `last_agent` |
| `is_lead` | ผูก Lead หรือลูกค้าที่มี `lead_id` |
| `has_opp` / `sold` | มี `backoffice.opportunity` ของลูกค้านั้น (หรือลูกค้าที่มาจาก Lead นั้น) / มี `opp_status='sold'` (ไม่ดูวันที่) |

- ข้อความ "ส่งจากระบบอื่น" (SYSTEM) ไม่นับเป็นการตอบครั้งแรก แต่ทำให้ห้องไม่ "รอ" แล้ว (`DS:116`, `:127-129`)
- กรองพนักงาน: `BY_RESPONDER` = `first_key = employeeId` (ckpi, chin, frt, chfun, cbot, hand) · `BY_OWNER` = `owner = employeeId` (curg, cteam, chsla, ไทล์ SLA_OVER ของ ckpi) (`DS:171-173`)
- ตัวช่วย: `rate(a,b) = round(a×1000/b)/10` (% ทศนิยม 1 · b=0 → null) · `band`: ≤5 นาที GOOD · ≤30 WARN · มากกว่า BAD (`DS:610-620`)

### 10.3 สูตรแต่ละ widget

| key | ชนิด | scope | ผลลัพธ์ | segmentKey ของ rows |
|---|---|---|---|---|
| `ckpi` | KPI | RANGE + WAITING | ไทล์ `NEW` = จำนวนห้อง · `FRT_AVG` = `round(avg(frt_min),1)` (เฉพาะห้องที่ตอบแล้ว) · `TO_LEAD_RATE` = rate(is_lead, ทั้งหมด) · `SLA_OVER` = ห้อง WAITING ที่ `waiting_min > sla` (BY_OWNER) · `BOT_SOLVED_RATE` = rate(bot_solved, ทั้งหมด) · `UNREAD` = ห้องในช่วงที่ `unread_count > 0` · `SLA_MINUTES` · `extra{slaMinutes}` | `NEW`, `FRT_AVG` (ตอบแล้ว), `TO_LEAD_RATE`, `SLA_OVER`, `__more`, `BOT_SOLVED_RATE`, `UNREAD` |
| `chin` | STACKED_BAR | RANGE (เฉพาะ 14 วัน: `to-13` ถึง `to` · `from` ไม่ใช้) | `labels` = 14 วัน · series ต่อช่องทางที่มีข้อมูล = จำนวนห้องที่สร้างต่อวัน (เติม 0) | `YYYY-MM-DD` (+ `channel`) |
| `frt` | BAR | RANGE | ต่อผู้ตอบคนแรก (`first_key`): `value` = จำนวนห้อง · `extra{count, leads, frtAvg, band}` · เรียงจำนวนมากก่อน | `BOT` / `UNKNOWN` / employee UUID |
| `chfun` | FUNNEL | RANGE | `ALL` แชทใหม่ → `LINKED` ผูกลูกค้า → `OPPORTUNITY` มีโอกาสขาย → `SOLD` ขายได้ | `ALL`, `LINKED`, `OPPORTUNITY`, `SOLD` |
| `cbot` | KPI | RANGE | `BOT_SOLVED`, `BOT_SOLVED_RATE` (หารทุกห้อง), `BOT_HANDOFF` | `solved`, `handoff` |
| `curg` | KPI | WAITING | `WAITING` = จำนวนห้องรอ · `items[0]` = ห้องรอนานสุด `{conversationId, channel, waitingMinutes, profileName}` | `WAITING` |
| `cteam` | BAR | ONGOING | ต่อ `owner` (null = `NONE`): `ongoing`, `unread` (ห้อง unread>0) · ชื่อ = `sender_name` ล่าสุดของพนักงานนั้น · `extra{ongoingHours}` | `NONE` / employee UUID |
| `chsla` | TABLE | WAITING | ห้องที่ `waiting_min > sla` เรียงรอนานสุด 20 แถว · ไทล์ `SLA_OVER` (ทั้งหมด), `SLA_MINUTES` · item `extra{conversationId, channel, waitingMinutes, ownerEmployeeId}` | `__more` (ทั้งรายการ) |
| `hand` | KPI | RANGE | `BOT` (ห้องที่บอทตอบ), `HANDOFF`, `UNREAD` (handoff + unread>0), `AVG_MSGS` = `round(avg(msgs),1)` ทุกห้อง | `b`, `h`, `u` |

ที่มา: `DS:239-419`, `DS:437-472`

### 10.4 rows (drill-down)

- SQL เดียวกับการ์ด + `count(*) OVER ()` · RANGE เรียง `created_at DESC, id DESC` · WAITING เรียง `waiting_min DESC NULLS LAST, id` · หน้าเกิน = 200 รายการว่าง (`DS:489-538`)
- แถว `{rowType:"CHAT", id, channel, pageId, profileName (ไม่ปิดบัง), createdAt (+07:00), firstResponseMinutes, firstResponder{type BOT|AGENT, employeeId, name}, waitingMinutes, bot, handoff, unread, link{documentType, documentId, code}}` (`chat/…/model/dto/response/ChatDashboardRow.java:14-26`, `DS:540-557`)
- `meta{page, perPage, total, totalPages}`

---

## 11. ไฟล์ / สื่อ

### 11.1 อัปโหลดไฟล์ที่แอดมินจะส่ง — `POST /api/v1/uploads` (multipart `file`, ต้องมี token)

(`chat/…/controller/MediaController.java:41-164`)
1. นามสกุลต้องอยู่ในรายการ: `.jpg .jpeg .png .gif .webp .mp4 .mov .m4a .mp3 .pdf .txt .csv .doc .docx .xls .xlsx .ppt .pptx .zip` · ไม่ใช่ = 400
2. ตรวจ magic bytes 1024 byte แรกให้ตรงนามสกุล (เช่น jpg `FF D8 FF`, png `89 50 4E 47…`, pdf `%PDF-`, office ใหม่ = zip `PK 03 04`, office เก่า `D0 CF 11 E0…`, txt/csv ห้ามมี NUL / `<script` / `<html` / `<svg` / `<iframe` / `<!doctype` / `javascript:`) · ไม่ตรง = 400 (`chat/…/util/FileSignature.java:21-48`)
3. รูป (`image/*`) ใหญ่กว่า `app.max-image-size` (3MB) = 400 · ไฟล์ทุกชนิด ≤ 10MB (multipart)
4. เก็บที่ `{app.upload-dir}/<uuid ไม่มีขีด><ext>` · เขียนไม่ได้ = 500 พร้อมเหตุผล
5. รูป > 1,000,000 byte → ทำ preview JPEG `<ชื่อ>_preview.jpg` (ด้านยาว 1024 → 800 → 640 px · คุณภาพ 0.85 → 0.75 → 0.6 · ≤ 1MB · หมุนตาม EXIF · พื้นโปร่งใส = ขาว) (ข้อจำกัด preview ของ LINE) (`chat/…/util/ImagePreview.java:31-174`)
6. วิดีโอ preview = `/video-thumb.png`
7. คืน `{url, previewUrl, filename}` (URL เต็มจาก `app.public-base-url` + `/files/<ชื่อ>`) → หน้าจอใส่ลง `attachments.originalContentUrl` / `previewImageUrl` / `url` แล้วเรียก `POST /messages`

### 11.2 เสิร์ฟไฟล์ — `GET /files/{filename}` (**ไม่ต้องมี token** เพราะ LINE / Meta ต้องดึงได้)

- กัน path traversal · Content-Type จากนามสกุล · รูป / mp4 / mov / m4a / mp3 / pdf = `inline` · อื่น = `attachment` · header CSP sandbox + `X-Content-Type-Options: nosniff` (`MediaController.java`)
- ⚠️ ใครรู้ชื่อไฟล์ก็โหลดได้ (ชื่อเป็น UUID สุ่ม)

### 11.3 ไฟล์ที่ลูกค้าส่งมา — `GET /api/v1/messages/{id}/content` (ต้องมี token)

- ข้อความต้องมี (404) · ห้องต้องมองเห็น (404) · ช่องทางต้องมีตัวดึง · ต้องมี `provider_message_id` (404) · ใช้ token ของบัญชีของห้อง (`ChatServiceImpl.java:1187-1205`)
- **ได้เฉพาะ LINE** (`GET https://api-data.line.me/v2/bot/message/{id}/content`) · FB/IG ใช้ URL CDN ใน `attachments` ตรง ๆ · WhatsApp / TikTok เก็บแค่ `mediaId` = **หน้าจอเปิดไฟล์ไม่ได้** (ยังไม่มีเส้นดึง)

### 11.4 รูปสินค้าจากบอท — `GET /product-images/{id}` (ไม่ต้องมี token)

- `id` ต้องตรง `[a-zA-Z0-9._-]{1,64}` · proxy ไป `{chatbot.base-url}/product-images/{id}` (connect 5s, request 15s) · ต้นทางไม่ใช่ 200 = 404 · exception = 502 · สำเร็จ = `Cache-Control` public 7 วัน (`chat/…/controller/ProductImageProxyController.java`)

---

## 12. Link preview — `GET /api/v1/link-preview?url=`

(`chat/…/service/impl/LinkPreviewServiceImpl.java`, `chat/…/util/OpenGraphParser.java`)
- ต้องมี token · ไม่พบข้อมูล = `result: null`
- ตรวจ URL (ผิด = 400): ไม่ว่าง ≤ 2048 · http/https · มี host · ห้าม user-info · port = ค่าเริ่ม / 80 / 443 / 8080 / 8443 (`:68`, `:112-140`)
- กัน SSRF: resolve DNS ทุก IP ต้องเป็น public (ห้าม loopback, link-local รวม 169.254.169.254, private, CGNAT 100.64/10, multicast, TEST-NET, IPv6 ULA ฯลฯ) · redirect ≤ 3 ครั้งตรวจทุกครั้ง · connect 3s / socket 5s · อ่านเฉพาะ 2xx ที่เป็น HTML ≤ 512 KB · ไม่มี cookie / retry (`:208-312`)
- User-Agent มี `facebookexternalhit/1.1` (`:73`)
- cache ในหน่วยความจำ: มีผล 6 ชม. · ว่าง / ล้ม 30 นาที · เกิน 2000 รายการ = ล้างทั้งหมด (`:69-110`)
- แยก OG จาก `<head>`: title = `og:title` → `twitter:title` → `<title>` · description = `og:description` → `twitter:description` → `description` · image = `og:image:secure_url` → `og:image` → `og:image:url` → `twitter:image` → `twitter:image:src` (ต้องเป็น https) · siteName = `og:site_name` → `application-name` · ตัดยาว 200/300/100 · ไม่มีทั้ง title และ description = null (`OpenGraphParser.java:20-116`)
- คืน `{url, domain (ไม่มี www.), siteName, title, description, image}`

---

## 13. Master data / Health

| endpoint | ผล | ที่มา |
|---|---|---|
| `GET /api/v1/master-data/branches` | `SELECT id, code, name FROM backoffice.branch WHERE businessentityid=:companyId AND usagestatus='release' ORDER BY name` · ไม่มีบริษัท = `[]` | `chat/…/service/impl/MasterDataServiceImpl.java:30-54` |
| `GET /api/v1/master-data/outlets` | `[]` เสมอ | `MasterDataServiceImpl.java:43-46` |
| `GET /api/v1/health` (สาธารณะ) | `result:"ok"` | `chat/…/service/impl/HealthServiceImpl.java:19-22` |
| `GET /api/v1/health/db` (สาธารณะ) | `SELECT 1` → `{database:"UP", currentSchema, detail}` · ล้ม = `{database:"DOWN", detail:<ข้อความ exception>}` HTTP 200 | `HealthServiceImpl.java:24-43` |
| `GET /api/v1/health/uploads` (สาธารณะ) | เขียน / ลบไฟล์ทดสอบ · ได้ = 200 `{writable:true}` · ไม่ได้ = 503 `{writable:false, reason}` | `chat/…/controller/HealthController.java:45-57` |

---

## 14. Socket.IO (realtime)

### 14.1 การเชื่อมต่อ

| เรื่อง | ค่า | ที่มา |
|---|---|---|
| เซิร์ฟเวอร์ | netty-socketio · Socket.IO protocol v4 · namespace เดียว (`/` ค่าเริ่ม) | `chat/…/config/SocketIOConfig.java:86-102`, `chat/…/socket/ChatSocketService.java:74` |
| ที่อยู่ | `socketio.host:socketio.port` (0.0.0.0:3321) · path `socketio.context` (`/socket.io` หรือ `/chat-socket/socket.io`) | `SocketIOConfig.java:53-84` |
| transport | polling + websocket (ตามที่ client เลือก) | (ค่าเริ่มของ netty-socketio · ยังไม่ยืนยันว่าตั้งจำกัด) |
| Origin | ต้องอยู่ใน `socketio.allowed-origins` (dev ใช้ค่าเดียวกับ `cors.allowed-origins` · prod ค่าเริ่มว่าง) · ไม่มี header Origin = ผ่าน (แอปมือถือ) · ไม่ผ่าน = ปฏิเสธ handshake | `SocketIOConfig.java:158-161`, `:249-255`, `application-dev.yml:56`, `application-prod.yml:42` |
| วันที่ใน JSON | เขียนเป็น ISO string | `SocketIOConfig.java:113-124` |

### 14.2 ยืนยันตัวตน (`auth.enabled && auth.socket-required` · ค่าเริ่ม true ทั้งคู่ · `application.yml:116-117`)

1. **ตอน HTTP handshake**: token จาก header `Authorization: Bearer …` หรือ query `?token=` (`SocketIOConfig.java:258-265`)
   - มี token → ตรวจแบบเดียวกับ REST (ข้อ 2.2) · ไม่ผ่าน = `FAILED_AUTHORIZATION` (ปฏิเสธการเชื่อม)
   - **ไม่มี token = ให้ผ่าน แต่ยังไม่เข้าห้องใด** (`:162-169`)
2. **ตอน CONNECT packet ของ v4**: อ่าน `auth: {token}` → ตรวจ → ผ่าน = เก็บผู้ใช้ + เข้าห้อง · ไม่ผ่าน / ไม่มี = `CONNECT_ERROR` `{message:"unauthorized"}` (`SocketIOConfig.java:180-198`, `ChatSocketService.java:95-104`)
3. query `?company=<uuid>`: ไม่ตรงบริษัทใน session → ตรวจ session ใหม่ 1 ครั้ง → ยังไม่ตรง = ปฏิเสธ (`SocketIOConfig.java:220-227`)
4. เก็บกับ client: `username`, `companyId`, `authUser`, `authToken` (`:229-235`)

### 14.3 ห้อง (rooms)

| ห้อง | เข้าเมื่อ | ใช้ส่ง |
|---|---|---|
| `company:<companyId ตัวเล็ก>` (ไม่มีบริษัท = `company:none`) | ทุก client ที่ยืนยันตัวแล้ว | `conversation:update` |
| `conversation:<uuid>` | query `?conversationId=` ตอนเชื่อม หรือ event `conversation:join` · ต้องผ่าน `isVisible` | `message:new` |
| `platform:<TYPE>` | query `?platform=` | **ไม่มีการส่งเข้าห้องนี้** (เหลือจากรุ่นเก่า) |

ที่มา: `ChatSocketService.java:106-149`, `:271-281`

### 14.4 Events

| ทิศ | event | payload | กติกา | ที่มา |
|---|---|---|---|---|
| client → server | `conversation:join` | `String` conversationId | ต้องยืนยันตัวแล้ว (ไม่ = `socket:error` "ยังไม่ได้ยืนยันตัวตน") · ไม่ใช่ UUID = `socket:error` "conversationId ไม่ถูกต้อง" · ไม่เห็น = `socket:error` "ไม่มีสิทธิ์เข้าถึงห้องแชทนี้" · ไม่มี ack | `ChatSocketService.java:83-91`, `:131-149` |
| server → client | `message:new` | `MessageResponse` (ข้อ 5.8) | ส่งเข้าห้อง `conversation:<id>` เมื่อ: ข้อความขาเข้า · ส่งออก (คน / บอท) · โน้ตภายใน · sent-elsewhere | `:152-158` |
| server → client | `conversation:update` | `ConversationResponse` (ข้อ 5.8) | ส่งเข้าห้อง `company:<id>` เมื่อ: ข้อความเข้า / ออก · mark read · แก้ / คืนชื่อโปรไฟล์ · follow / unfollow · ผูก / ยกเลิกผูก (`prospectName` = `""` เมื่อยกเลิก) · **ไม่ส่งตอนติดดาว** | `:168-179` |
| server → client | `socket:error` | string ข้อความ หรือ `{code:"COMPANY_CHANGED", message}` | COMPANY_CHANGED: บริษัทใน session เปลี่ยน (สลับบริษัทในแท็บอื่น) → ส่งแล้ว**ตัดการเชื่อม** | `:244-257` |

**การส่ง (deliver)** (`ChatSocketService.java:187-238`)
- รอให้ transaction commit ก่อน แล้วส่งในเธรดเดียว (ลำดับคงที่ · webhook ไม่ต้องรอ)
- ทุก client ในห้อง: เช็ก COMPANY_CHANGED → เช็กว่าผู้ใช้**เห็นห้องนี้ตอนนี้** (`isVisible`) · ผู้ใช้เดียวหลายแท็บตรวจครั้งเดียวต่อการส่ง · ตรวจล้ม = ไม่ส่ง
- ไม่มี event `message:read`, `typing`, `delivery status update` (สถานะ FAILED ไม่ push แยก — มากับ `message:new` ของข้อความนั้นเอง)

---

## 15. รายการ endpoint ทั้งหมด (68 เส้น · 14 controller)

> base = `{host}/triplesale-chat` · "token" = Bearer ผ่าน `TokenAuthFilter` (ข้อ 2) · "key" = `X-Api-Key` · "สาธารณะ" = ไม่ตรวจ
> ทุกเส้นที่มี token: 401 / 409 COMPANY_* / 503 จากด่านกลางได้เสมอ (ไม่เขียนซ้ำในตาราง) · ห้องไม่เห็น = 404 เสมอ

### 15.1 Conversation — `/api/v1/conversations` (`chat/…/controller/ConversationController.java`)

| # | method path | auth / สิทธิ์ | request | response | error เฉพาะ | ข้อ |
|---|---|---|---|---|---|---|
| 1 | `GET /conversations` | token · กติกาเห็นห้อง | `platform, pageId, q, unread, starred, linked, sort(latest/unread/starred/team), page=1, perPage=20` | `ConversationResponse[]` + meta | platform ผิด 400 | 5.7 |
| 2 | `GET /conversations/counts` | token | `q, unread, starred, linked` | `{LINE:n,…,ALL:n}` | | 5.7 |
| 3 | `GET /conversations/by-prospect` | token | `prospectId` (UUID) | `ConversationResponse[]` | ขาด 400 | 5.7 |
| 4 | `GET /conversations/channels` | token | `platform` | `ChannelAccountResponse[] {channelType, pageId, displayName, botBasicId, total, unread, active, pictureUrl}` | | 5.7 |
| 5 | `GET /conversations/{id}/messages` | token · เห็นห้อง | `page=1, perPage=50` | `MessageResponse[]` + meta (ใหม่ก่อน) | 404 | 5.7 |
| 6 | `POST /conversations/{id}/messages` → 201 | token · เห็น + ตอบได้ (โน้ตภายในแค่เห็น) | `{message ≤4000, msgType, attachments (JSON string), clientMessageId, internalNote, replyToMessageId}` | `MessageResponse` | 400 ตามชนิด · 403 · 404 · 409 clientMessageId | 5.3 |
| 7 | `PATCH /conversations/{id}/read` | token · เห็น | — | `null` / success | 404 | 5.5 |
| 8 | `PATCH /conversations/{id}/star?starred=true` | token · เห็น | query `starred` | `ConversationResponse` | 403 ไม่รู้ผู้ใช้ | 5.5 |
| 9 | `PATCH /conversations/{id}/profile-name` | token · เห็น + ตอบได้ | `{profileName ≤255}` | `ConversationResponse` | 400 · 403 · 409 ผูกลูกค้าแล้ว | 5.5 |
| 10 | `DELETE /conversations/{id}/profile-name` | token · เห็น + ตอบได้ | — | `ConversationResponse` | 403 · 404 | 5.5 |
| 11 | `GET /conversations/{id}/quick-messages` | token · เห็น | — | `{conversationId, companyId, items[{id,title,message}]}` | 404 | 8 |
| 12 | `GET /conversations/{id}/ai-context?knowledge=` | token · เห็น | `knowledge` bool | `AiContextResponse` | 404 | 9.4 |

### 15.2 บัญชีแชท — `/api/v1/chat-channels` (`chat/…/controller/ChatChannelController.java`)

| # | method path | auth / สิทธิ์ | request | response | error | ข้อ |
|---|---|---|---|---|---|---|
| 13 | `GET /chat-channels` | token | `page, perPage` | `ChatChannelResponse[]` (ค่าลับปิดบัง) + meta | | 4.5 |
| 14 | `GET /chat-channels/{id}` | token | — | `ChatChannelResponse` | 404 | 4.5 |
| 15 | `POST /chat-channels/probe` | token · `CONFIG_ALL` | `{channelType (บังคับ), accessToken (บังคับ), pageId ≤255 (WA / TikTok ต้องมี)}` (`chat/…/model/dto/request/ChatChannelProbeRequest.java:19-34`) | `{pageId, displayName, pictureUrl, botBasicId, chatMode, markAsReadMode, chatModeWarning}` | 400 provider ปฏิเสธ · 403 | 4.5 |
| 16 | `GET /chat-channels/webhook-info` | token · `CONFIG_ALL` | — | array 1 แถวต่อช่องทาง `{channelType, webhookUrl, publicUrl, signatureCheck, defaultSecretSet, verifyToken?, verifyTokenSet, oauthRedirectUrl?, authorizeUrl?, scopes?}` (`ChatChannelController.java:108-111`) | 403 | 4.5 |
| 17 | `POST /chat-channels/{id}/check` | token · `CONFIG_ALL` | — | `{ok, accountId, displayName, message, warning}` | 403 · 404 | 4.5 |
| 18 | `POST /chat-channels/tiktok/connect` | token · `CONFIG_ALL` | `{appId, appSecret, authCode}` | `TikTokConnectResponse` (มี token เปิด) | 400 · 403 | 4.5 |
| 19 | `GET /chat-channels/{id}/secrets` | token · `CONFIG_ALL` | — | `{channelSecret, accessToken, refreshToken}` + no-store | 403 · 404 | 4.5 |
| 20 | `POST /chat-channels` → 201 | token · `CONFIG_ALL` | `{channelType, pageId, displayName, accessToken, channelSecret?, botBasicId?, pictureUrl?, chatMode?, markAsReadMode?, appId?, refreshToken?, accessTokenExpiresAt?, refreshTokenExpiresAt?}` | `ChatChannelResponse` | 400 · 403 · 409 ซ้ำ | 4.5 |
| 21 | `PATCH /chat-channels/{id}` | token · `CONFIG_ALL` | ช่องเดียวกัน + `isActive, chatbotEnabled, referralCodes[]` | `ChatChannelResponse` | 400 · 403 · 404 · 409 | 4.5 |
| 22 | `DELETE /chat-channels/{id}` → 204 | token · `CONFIG_ALL` | — | — | 403 · 404 | 4.5 |
| — | `GET/POST/DELETE /chat-channels/{id}/access` | **ลบแล้ว 08/12/2026** (QA OTH-40) → 404 | | | | 18 |

### 15.3 บอท — `/api/v1/chatbot` และ `/api/v1/ai-companies`

| # | method path | auth / สิทธิ์ | request | response | error | ข้อ |
|---|---|---|---|---|---|---|
| 23 | `GET /chatbot/status` | token | — | `{globalEnabled, serviceUrl, serviceReachable, channelsTotal, channelsEnabled}` | | 9.2 |
| 24 | `GET /chatbot/channels` | token (⚠️ เขียนฐาน) | — | `[{id, channelType, pageId, displayName, pictureUrl, isActive, chatbotEnabled}]` | | 9.2 |
| 25 | `PATCH /chatbot/channels/{id}` | token · `CHAT_OPEN_AI_CHAT_BOT` | `{enabled}` บังคับ | channel | 400 · 403 · 404 | 9.2 |
| 26 | `GET /chatbot/switches` | token | — | `[{scope, scopeKey, label, enabled, channels}]` | | 9.2 |
| 27 | `PATCH /chatbot/switches/{scope}/{scopeKey}` | token · `CHAT_OPEN_AI_CHAT_BOT` | `{enabled}` | `{scope, scopeKey, label, enabled}` | 400 · 403 | 9.2 |
| 28 | `GET /chatbot/conversations/{id}` | token · เห็น | — | `{conversationId, chatbotEnabled, channelEnabled, effectiveEnabled}` | 404 | 9.2 |
| 29 | `PATCH /chatbot/conversations/{id}` | token · `CHAT_OPEN_AI_CHAT_BOT` + เห็น | `{enabled: bool|null}` | เหมือน #28 | 403 · 404 | 9.2 |
| 30 | `GET /ai-companies/scopes` | token | — | `[{branchId:0, branchCode, branchName, counts, channels[]}]` | | 9.1 |
| 31 | `GET /ai-companies` | token | `type (บังคับ), channelId, q, page=1, perPage=50` (`branchId` ถูกละ) | `AiCompanyResponse[]` + meta | 400 · 404 channel | 9.1 |
| 32 | `GET /ai-companies/{id}` | token | — | `AiCompanyResponse` | 404 | 9.1 |
| 33 | `POST /ai-companies` → 201 | token · `CHAT_OPEN_AI_CHAT_BOT` | `{type, name ≤500, description ≤8000, code ≤50, channelId?, active?}` | `AiCompanyResponse` | 400 · 403 · 404 · 409 | 9.1 |
| 34 | `PATCH /ai-companies/{id}` | token · `CHAT_OPEN_AI_CHAT_BOT` | ช่องเดียวกัน (ไม่มี code) | `AiCompanyResponse` | 400 · 403 · 404 | 9.1 |
| 35 | `DELETE /ai-companies/{id}` → 204 | token · `CHAT_OPEN_AI_CHAT_BOT` | — | — | 403 · 404 | 9.1 |
| 36 | `POST /ai-companies/try` | token · `CHAT_OPEN_AI_CHAT_BOT` | `{message ≤1000, sessionId ≤80, channelId?}` | `{sessionId, reply, profileCount, ruleCount, reason}` (200 เสมอ) | 400 · 403 | 9.1 |

### 15.4 ข้อความสำเร็จรูป / ลูกค้า / dashboard / ไฟล์ / อื่น ๆ

| # | method path | auth / สิทธิ์ | request | response | error | ข้อ |
|---|---|---|---|---|---|---|
| 37 | `GET /quick-messages/scopes` | token | — | `[{companyId, companyCode, companyName, total, active, channelCount}]` | | 8 |
| 38 | `GET /quick-messages` | token | `q, page=1, perPage=50` | `[{id, code, title, message, active, companyId}]` + meta | | 8 |
| 39 | `GET /quick-messages/{id}` | token | — | item | 404 | 8 |
| 40 | `POST /quick-messages` → 201 | token (ไม่ตรวจสิทธิ์) | `{message ≤2000, title ≤100, active?}` | item | 400 · 409 | 8 |
| 41 | `PATCH /quick-messages/{id}` | token | `{message?, title?, active?}` | item | 400 · 404 | 8 |
| 42 | `DELETE /quick-messages/{id}` → 204 | token | — | — | 404 | 8 |
| 43 | `GET /prospect-social/check` | token | `pageId, socialId` | `ProspectSocialCheckResponse` | 400 | 7 |
| 44 | `POST /prospect-social/check` | token | `pageId, socialId` (query) | `ProspectSocialCheckResponse` (+ ย้าย Lead → ลูกค้า) | 400 | 7 |
| 45 | `GET /prospect-social/contacts` | token · `CHAT_NEW_ASSIGNER`/`CHAT_CHANGE_ASSIGNED` | `type, q, page, perPage` | `ProspectContactResponse[]` + meta | 400 · 403 | 7 |
| 46 | `POST /prospect-social/link` → 201 | token · ข้อ 7 | `ProspectSocialLinkRequest` | `ProspectSocialCheckResponse` | 400 · 403 · 404 · 409 | 7 |
| 47 | `DELETE /prospect-social/link` | token · `CHAT_REVOKE_ASSIGNED` + เจ้าของ | `pageId, socialId` | `{linked:false}` | 400 · 403 · 404 | 7 |
| 48 | `GET /dashboard/chat/{key}` | token · เห็นห้อง | `from, to, employeeId?` | `ChatWidgetResult` | 400 · 403 · 404 | 10 |
| 49 | `GET /dashboard/chat/{key}/rows` | token | `from, to, segmentKey, employeeId?, channel?, page, perPage` | `ChatDashboardRow[]` + meta | 400 · 403 · 404 | 10 |
| 50 | `POST /uploads` | token | multipart `file` | `{url, previewUrl, filename}` | 400 · 500 | 11.1 |
| 51 | `GET /files/{filename}` (นอก `/api`) | **สาธารณะ** | — | ไฟล์ | 404 | 11.2 |
| 52 | `GET /messages/{id}/content` | token · เห็นห้อง | — | เนื้อไฟล์ (LINE) | 404 | 11.3 |
| 53 | `GET /product-images/{id}` (นอก `/api`) | **สาธารณะ** | — | รูป | 404 · 502 | 11.4 |
| 54 | `GET /link-preview` | token | `url` | `LinkPreviewResponse` / null | 400 | 12 |
| 55 | `GET /master-data/branches` | token | — | `[{id, code, name}]` | | 13 |
| 56 | `GET /master-data/outlets` | token | — | `[]` | | 13 |
| 57 | `GET /health` | สาธารณะ | — | `"ok"` | | 13 |
| 58 | `GET /health/db` | สาธารณะ | — | `{database, currentSchema, detail}` | | 13 |
| 59 | `GET /health/uploads` | สาธารณะ | — | `{writable, reason?}` | 503 | 13 |

### 15.5 เส้นขาเข้าจากระบบนอก

| # | method path | auth | request | response | error | ข้อ |
|---|---|---|---|---|---|---|
| 60 | `POST /webhook/line` | สาธารณะ + `x-line-signature` | body ดิบของ LINE | `ApiResponse<Integer>` | 400 ลายเซ็น / JSON | 4.2–4.3 |
| 61 | `GET /webhook/meta` | สาธารณะ + verify token | `hub.mode, hub.verify_token, hub.challenge` | challenge (text) | 400 | 4.2 |
| 62 | `POST /webhook/meta` | สาธารณะ + `x-hub-signature-256` | body ของ Messenger / Instagram | `ApiResponse<Integer>` | 400 | 4.3 |
| 63 | `GET /webhook/whatsapp` | สาธารณะ + verify token เดียวกับ Meta | เหมือน #61 | challenge | 400 | 4.2 |
| 64 | `POST /webhook/whatsapp` | สาธารณะ + `x-hub-signature-256` | body ของ WhatsApp Cloud | `ApiResponse<Integer>` | 400 | 4.3 |
| 65 | `POST /webhook/tiktok` | สาธารณะ + `Tiktok-Signature` | body ของ TikTok | `ApiResponse<Integer>` | 400 | 4.3 |
| 66 | `GET /webhook/tiktok/oauth` | สาธารณะ | `code` ฯลฯ | หน้า HTML แสดง code ให้คัดลอก (ไม่แลก token) | | 4.5 |
| 67 | `POST /inbound/messages` | key (`auth.inbound-api-key`) | `InboundMessageRequest {channelType, pageId, userId (บังคับ), profileName, profileImage, msgType, message, attachments, providerMessageId, timestamp, raw, replyToken}` | 201 `MessageResponse` · 200 `null` (ซ้ำ / บัญชีไม่ลงทะเบียน) | 400 · 401 · 503 | 5.2 |
| 68 | `POST /inbound/sent-messages` | key | `SentMessageRequest {channelType, pageId, userId, message ≤5000, providerMessageId?, timestamp?, senderName ≤100}` | 201 `MessageResponse` · 200 `null` | 400 · 401 · 503 | 5.4 |

---

## 16. ผู้เรียก (callers)

| ผู้เรียก | ต่ออย่างไร | ใช้อะไร | ข้อสังเกต | ที่มา |
|---|---|---|---|---|
| war `ChatApiProxy` (`/triplesale/chat-api/*`) | forward ไป `triplesale.chat.base` (ค่าเริ่ม `http://localhost:3320/triplesale-chat`) · GET/POST/PATCH/PUT/DELETE · ส่ง Content-Type, Accept, Bearer จาก session `ss_access_token` · **ไม่ส่งบริษัท** · connect 10s / request 30s · ปลายทางล่ม = 502 | ทุก REST ของหน้า `chatbot.xhtml` | ตรวจ role ของ war ก่อน: ทุกเส้นต้อง `MODULE_CHATBOX` + (`Chat_Assigner_View` หรือ `Chat_Social_Admin_View`) · ส่ง / แก้ชื่อ = `Chat_Reply` · ผูกลูกค้า = `Chat_Prospect_Create` · เปิดปิดบอท / เขียน ai-companies = `Chat_AI_Chat_Bot` · เขียน chat-channels / secrets / webhook-info / quick-messages = `Chat_Social_Admin_View` · ⚠️ log Bearer token ลง log (สร้างคำสั่ง curl) | `crm/src/java/com/ace/spring/servlet/ChatApiProxy.java:107-182`, `:251`, `:268` |
| war `ChatSocketProxy` (`/triplesale/socket.io/*`) | forward polling (GET/POST) ไป `triplesale.chat.socket` (ค่าเริ่ม `http://localhost:3321`) + ใส่ Bearer · ไม่มี token = 401 `NO_TOKEN` · timeout 70s · ไม่รองรับ websocket | socket ของหน้า `chatbot.xhtml` | `SessionTokenFilter` ครอบ `/chat-api/*` แต่ไม่ครอบ `/socket.io` | `crm/src/java/com/ace/spring/servlet/ChatSocketProxy.java`, `crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java` |
| หน้า `chatbot.xhtml` (JSF + JS) | socket.io client 4.7.5 `io(origin, {path: ctx+'/socket.io', transports:['polling']})` · on connect → emit `conversation:join` · ฟัง `message:new`, `conversation:update` | REST แทบทุกเส้น รวม `GET /chatbot/switches` | ยังเรียก `/chat-channels/{id}/access` ที่ลบแล้ว · หน้าเก่า `chat/index.xhtml`, `chat.html` (event `send-to-line`, `message-status`, `line-message` ไม่มีแล้ว) และ `chatbot.xhtml.el.js` = ไม่ใช้ | `crm/web/pages/chatbot.xhtml` |
| `AnalyticsApiProxy` (war) | server-to-server `GET /conversations/{id}/ai-context?knowledge=` · timeout 15s | 9.4 | | `crm/src/java/com/ace/spring/servlet/AnalyticsApiProxy.java` |
| เว็บ Angular | `chat.engine.ts` (พอร์ตจาก chatbot.xhtml) → `chat-api.live.ts` → `${api.chat}/api/v1/...` ตรง · interceptor ใส่ `Authorization` + `X-Expected-Company` · socket `io(origin, {path:'${chatSocket}/socket.io' (ค่าเริ่ม /chat-socket), transports:['polling','websocket'], auth:{token}, query:{company}})` · จัดการ `socket:error` COMPANY_CHANGED และ `connect_error` (ต่ออายุ token) · `/prospect-social/check` ใช้ POST แล้วถอยไป GET ถ้า 405 · โหลดสื่อเป็น blob · nginx njs เรียก `/ai-context` ฝั่ง server | ครบเกือบทุกเส้น | client เดียวที่ส่งบริษัท | `C:\git\triple_sales_web\src\app\features\chat\chat.engine.ts`, `C:\git\triple_sales_web\src\app\core\live\chat-api.live.ts` |
| แอป Flutter | เรียกตรงด้วย `CHAT_API_URL`, `SOCKET_URL` · Bearer อย่างเดียว ไม่ส่งบริษัท · socket transport websocket อย่างเดียว + extraHeader `Authorization` + `auth.token` · socket หลุด = poll ทุก 8 วินาที | conversations (platform/pageId), channels, messages, send (TEXT, STICKER, LOCATION, note, IMAGE/VIDEO), quick-messages, read, profile-name, chatbot/conversations, star, uploads, messages/{id}/content, files | ⚠️ ใช้ conversation id เป็น **int** แต่ server เป็น UUID | `C:\git\triple_sales_mobile\lib\api\services\chat_api_service.dart` |
| LINE / Meta / WhatsApp / TikTok | webhook ขาเข้า #60–#66 · ดึงไฟล์ `/files/*` ตอนส่งรูป | | | ข้อ 4 |
| ระบบอื่น (gateway / AI แปลเอกสาร) | `/inbound/*` ด้วย `X-Api-Key` | #67–#68 | ยังไม่ยืนยันว่าใครเรียก #67 จริง | ข้อ 5.2, 5.4 |

---

## 17. Sequence diagrams

### 17.1 ข้อความเข้า → บันทึก → push ถึงพนักงาน → พนักงานตอบ

```mermaid
sequenceDiagram
    autonumber
    participant C as ลูกค้า (LINE)
    participant L as LINE Platform
    participant W as WebhookController /api/v1/webhook/line
    participant S as ChatServiceImpl
    participant DB as PostgreSQL (chat.*)
    participant IO as ChatSocketService (:3321)
    participant A as หน้าจอพนักงาน (web / app)
    participant B as ChatbotAutoReplyListener

    C->>L: พิมพ์ข้อความ
    L->>W: POST webhook + x-line-signature
    W->>W: HMAC-SHA256(secret ของ OA จาก destination) เทียบลายเซ็น (ไม่ตรง = 400)
    W->>S: receiveInbound(InboundMessageRequest) ต่อ event
    S->>DB: มี provider_message_id แล้ว? (ซ้ำ = ข้าม)
    S->>DB: หา chat_channel (channel_type, page_id) (ไม่พบ = ข้าม)
    S->>DB: upsert chat_conversation (unread+1, last_message_*, source ถ้า REF:)
    opt ห้องยังไม่มีชื่อ
        S->>L: GET /v2/bot/profile/{userId}
    end
    S->>DB: INSERT chat_message (IN, DELIVERED, meta.replyToken)
    S-->>IO: emit message:new / conversation:update (รอ commit)
    S-->>B: InboundMessageEvent (AFTER_COMMIT)
    W-->>L: 200 {result: จำนวนที่บันทึก}
    IO->>IO: ต่อ client ในห้อง: COMPANY_CHANGED? isVisible?
    IO-->>A: conversation:update (ห้อง company:<id>)
    IO-->>A: message:new (ห้อง conversation:<id>)
    A->>S: PATCH /conversations/{id}/read
    S->>DB: unread_count = 0
    S-->>IO: conversation:update
    A->>S: POST /conversations/{id}/messages {message, clientMessageId}
    S->>S: assertVisible (404) + assertCanReply (403)
    S->>DB: tx1: INSERT chat_message OUT PENDING + update ห้อง
    alt reply token สด (< 55 วินาที, ยังไม่ใช้)
        S->>L: POST /v2/bot/message/reply
    else
        S->>L: POST /v2/bot/message/push
    end
    S->>DB: tx2: delivery_status = SENT / FAILED + meta.providerId
    S-->>IO: message:new + conversation:update
    S-->>A: 201 MessageResponse
    L->>C: ข้อความของร้าน
```

### 17.2 บอทตอบ และการส่งต่อให้คน (hand-off)

```mermaid
sequenceDiagram
    autonumber
    participant S as ChatServiceImpl.receiveInbound
    participant E as chatbotExecutor (async)
    participant BS as ChatbotServiceImpl
    participant DB as PostgreSQL
    participant BOT as chatbot POST /api/chat
    participant P as Provider (LINE / Meta …)
    participant A as พนักงาน

    S-->>E: InboundMessageEvent (หลัง commit · ไม่ใช่ REF:)
    E->>BS: autoReply(event)
    BS->>BS: TEXT? ไม่ว่าง? ≤ 2000 ตัว?
    BS->>DB: สวิตช์: chatbot.enabled · COMPANY:<id> · PLATFORM:<type> · chat_channel.chatbot_enabled · chat_conversation.chatbot_enabled
    alt ปิดชั้นใดชั้นหนึ่ง / ไม่ใช่ข้อความ
        BS-->>A: (เงียบ) ห้องค้างอ่าน → พนักงานตอบเอง
    else เปิดครบ
        BS->>DB: chat_ai_company (active, ไม่ลบ, ทั้งบริษัท + บัญชีนี้, ≤400)
        alt ไม่มีความรู้
            BS-->>A: (เงียบ) พนักงานตอบเอง
        else มีความรู้
            BS->>BOT: {sessionId:"ts-chat-<id>", message, company{key, channelType, profile[], rules[]}} + X-Api-Key
            alt error / timeout (30s) / reply ว่าง
                BOT-->>BS: ล้ม
                BS-->>A: (เงียบ) พนักงานตอบเอง
            else ได้คำตอบ
                BOT-->>BS: {reply, images[]}
                BS->>DB: sendMessage(clientMessageId="chatbot-<inboundId>", sender=BOT "AI")
                BS->>P: ส่งข้อความ (reply token / push)
                BS-->>A: socket message:new (senderType=BOT)
            end
        end
    end
    Note over A: ไม่มีสถานะ hand-off ในระบบ · พนักงานตอบได้ทุกเมื่อ<br/>บอทยังตอบข้อความถัดไปจนกว่าจะปิดสวิตช์ห้อง<br/>PATCH /chatbot/conversations/{id} {enabled:false}
    A->>S: POST /conversations/{id}/messages (AGENT)
    Note over DB: dashboard นับ handoff = บอทตอบแล้ว มี AGENT ตอบตามหลัง
```

---

## 18. ช่องว่าง / ยังไม่ยืนยัน

### 18.1 ฟีเจอร์ที่ "ไม่มี" ในระบบเดิม (ระบบใหม่ต้องตัดสินว่าจะทำหรือไม่)

1. **ไม่มี web widget / live chat บนเว็บ / email / SMS** — มีแค่ LINE, FACEBOOK, INSTAGRAM, WHATSAPP, TIKTOK (`PlatformType.java`)
2. **ไม่มีการมอบหมายห้องให้พนักงาน** — `assigned_to` ไม่มีใครเขียน · ผู้รับผิดชอบจริง = เจ้าของลูกค้า / Lead ที่ผูก (`chat/docs/dashboard-chat-contract.md:152`)
3. **ไม่มีการเปลี่ยนสถานะห้อง** (PENDING / CLOSED ไม่เคยถูกตั้ง)
4. **ไม่มีแท็ก / หมวด / SLA ต่อห้อง** — SLA คำนวณสดใน dashboard เท่านั้น (ค่าเดียวทั้งระบบ 15 นาที)
5. **ไม่มีธง hand-off** — บอทกับคนตอบพร้อมกันได้ · ไม่มีกติกา "คนตอบแล้วบอทหยุด" (ข้อ 9.3)
6. **unread เป็นของห้อง ไม่ใช่รายคน** · mark read ไม่ตั้ง `read_at` (`FAST-DEBT(REQ)` ใน `ChatServiceImpl.java:462`)
7. **ไม่มี template message / message tag** → ตอบนอกหน้าต่าง 24 ชม. (Meta / WhatsApp) หรือ 48 ชม. (TikTok) ไม่ได้ → `FAILED`
8. **ไม่มี retry การส่ง** · ข้อความ `FAILED` / `PENDING` ค้าง
9. **ไฟล์ขาเข้าของ WhatsApp / TikTok เปิดไม่ได้** (เก็บแค่ `mediaId`)
10. **ไม่มี event typing / read receipt / delivery update** ใน socket
11. **ไม่มีการค้นหาข้อความในห้อง** (ค้นได้แค่ระดับรายการห้อง)
12. **ไม่มีประวัติการแก้ไข (audit)** ของการตั้งค่าบัญชี / ความรู้บอท / ข้อความสำเร็จรูป (มีแค่ log)

### 18.2 ความไม่สอดคล้อง / bug ที่พบในโค้ด (ไม่ควรลอกไป)

| # | เรื่อง | ที่มา |
|---|---|---|
| 1 | หน้า `chatbot.xhtml` ยังเรียก `/chat-channels/{id}/access` ที่ลบแล้ว (404) | `ChatChannelController.java:153-154` |
| 2 | แอป Flutter ใช้ conversation id เป็น int · server เป็น UUID (ยังไม่ยืนยันว่าแอปเวอร์ชันนี้ใช้กับ server นี้ได้) | `C:\git\triple_sales_mobile\lib\api\services\chat_api_service.dart` |
| 3 | มีแค่ Angular ที่ส่ง `X-Expected-Company` / `?company=` · war และแอปไม่ส่ง → ไม่ได้รับการกัน COMPANY_CHANGED ฝั่ง REST | ข้อ 16 |
| 4 | การส่ง token ของ socket ต่างกัน 3 แบบ (war: header บน polling · Angular: `auth.token` ใน CONNECT · Flutter: ทั้งคู่) | ข้อ 14.2, 16 |
| 5 | ชื่อ role ของ war (`Chat_*`) กับรหัสสิทธิ์ของ server (`CHAT_*`, `CONFIG_ALL`) คนละชุด · Quick messages และ AI company (อ่าน) ไม่ตรวจสิทธิ์ฝั่ง server เลย | `ChatApiProxy.java:107-182`, `QuickMessageController.java:42-43` |
| 6 | ค่าเริ่มในโค้ดไม่ตรง yml: `verifyRemote` (โค้ด false / yml true) · `access-scope.mode` (โค้ด BRANCH / yml TEAM) | `AuthProperties.java`, `application.yml:118` |
| 7 | สิทธิ์บัญชี / บอทถูกข้ามเมื่อ `verify-mode` ไม่ใช่ `session` | `ChatPermission.java:77-88` |
| 8 | นิยาม "ผูกแล้ว" 4 แบบ (social_item / `chat_conversation_link` / เฉพาะ prospect / ไม่รวม Lead ถังขยะ) | ข้อ 6, 7 · `ConversationAccessRules.java:53-164`, `ProspectSocialServiceImpl.java:269-300` |
| 9 | รายการห้องซ่อนห้องของบัญชีที่ลบ แต่เปิดด้วย id ได้ · `by-prospect` ไม่ซ่อน | `ChatConversationQueryRepository.java:48-57`, `ConversationAccessRules.java:315-316` |
| 10 | ค้นรายการห้องด้วยชื่อ / รหัสลูกค้าโดยไม่ตรวจการเห็นช่อง (STRICT อาจเดาชื่อที่ปิดบังได้) · นามสกุลลูกค้า / ชื่อ Lead ไม่ผ่านตัวปิดบัง | `ChatConversationQueryRepository.java:98-107`, `ProspectSocialServiceImpl.java:95`, `:554-566`, `:914-925` |
| 11 | `starred` ใน `chat_conversation` เลิกใช้แต่ยังมีใน response (ถูกเขียนทับด้วยดาวรายคน) · `chat_conversation_star` ไม่มี unique ใน DB ใหม่ตามคอมเมนต์ (แต่สคริปต์ 22/11 เพิ่ม `uq_chat_conv_star_user` — ยังไม่ยืนยันว่ารันแล้ว) | `ChatConversationRepository.java:78`, `chat/sql/chat_schema_chat_changes_20261122.sql:7-8` |
| 12 | `GET /chatbot/channels` และ `GET /chat-channels` เขียนฐาน (สร้างแถวบัญชี / เติมโปรไฟล์ LINE) และเรียกระบบนอกใน transaction | `ChatbotServiceImpl.java:284-343`, `ChatChannelAdminServiceImpl.java:101-168` |
| 13 | token ใช้ค่ากลางของเครื่อง (`line.channel-access-token`, `meta.*.page-access-token`) เมื่อบัญชีไม่มี token ของตัวเอง → เสี่ยงส่งข้ามบริษัท · cache ไม่มีอายุ ไม่ sync หลายเครื่อง | `ChannelCredentialRegistry.java:104-114`, `LineChannelRegistry.java:72-96` |
| 14 | ค่าลับออกนอกเครื่องแบบเปิด: `/secrets`, TikTok connect, verify token ใน webhook-info · token ของ Meta อยู่ใน query string | `ChatChannelAdminServiceImpl.java:400`, `ChannelSetupServiceImpl.java:244-316`, `MetaMessageSender.java:152-154` |
| 15 | war log Bearer token · ตัวส่ง LINE / WA / Meta log id ลูกค้า | `ChatApiProxy.java:251`, `:268`, `LineMessageSender.java:286`, `WhatsAppMessageSender.java:183-184` |
| 16 | ไม่ตั้ง timeout ตัวส่ง LINE / Meta / WhatsApp | `LineMessageSender.java:69-74`, `MetaMessageSender.java:47-49`, `WhatsAppMessageSender.java:54-56` |
| 17 | executor บอทไม่มี rejection policy ตามคอมเมนต์ (เต็ม = ทิ้งงาน) · บอทถูกเรียกก่อนตรวจ clientMessageId ซ้ำ | `AsyncConfig.java:22-34`, `ChatServiceImpl.java:376-386` |
| 18 | `KnowledgeItem.specific` = false เสมอ · LIMIT 400 อาจตัด RULE ทิ้งถ้า PROFILE มาก · ฟังก์ชันรูปสินค้าของบอทแทบไม่ทำงาน (บอทคืน `images=[]`) | `AiCompanyServiceImpl.java:337`, `ChatAiCompanyRepository.java:35-36` |
| 19 | dashboard: `chin` ใช้ 14 วันคงที่ไม่สน `from` · `segmentKey` วันที่ที่ไม่มีจริงทำให้ 500 · active link ซ้ำทำให้นับซ้ำ · `frt` ชื่อใช้ `max()` · `cteam` หาชื่อไม่กรองบริษัท · สัญญาเขียน `data` แต่จริงเป็น `result` | `ChatDashboardService.java:264-265`, `:508-509`, `:133-134`, `:294`, `:367-369`, `chat/docs/dashboard-chat-contract.md:62` |
| 20 | POST `/prospect-social/check` จับ exception ภายใน transaction (PostgreSQL abort แล้วคำสั่งถัดไปล้ม — ยังไม่ยืนยันด้วยการรัน) · `*_social_item` ไม่มี unique → ผูกซ้ำแล้วเปลี่ยนไม่ได้ (409 ตลอด) | `ProspectSocialServiceImpl.java:898-901`, `:1087-1095` |
| 21 | `/health/db` สาธารณะและคืนข้อความ exception · `/health/uploads` 503 แต่ห่อเป็น success | `HealthServiceImpl.java:24-43`, `HealthController.java:45-57` |
| 22 | ข้อความผู้ใช้เห็นหลายจุดฝังภาษาไทยในโค้ด (preview, ป้าย funnel, error) — ไม่รองรับหลายภาษา | `ChatServiceImpl.java:892-910`, `ChatDashboardService.java:320-323` |
| 23 | webhook ตรวจลายเซ็นไม่ผ่านตอบ 400 (LINE / Meta จะ retry) · ไม่ใช่ 401 | `WebhookServiceImpl.java:497-517` |
| 24 | unique ของ `chat_channel` เป็นทั้งระบบ → บริษัทอื่นรู้ได้ว่า page นี้มีคนลงทะเบียนแล้ว (409) | `ChatChannelAdminServiceImpl.java:194-199` |
| 25 | TikTok: ล็อก refresh เป็น JVM เดียว · token ที่ไม่รู้วันหมดอายุไม่ถูก refresh · ดาวน์โหลดรูปไม่จำกัด host (SSRF) | `TikTokTokenService.java:64`, `:117-118`, `TikTokMessageSender.java:79-87` |

### 18.3 สิ่งที่ยังไม่ได้ตรวจ / ยังไม่ยืนยัน

- ค่าจริงของ property บน UAT / PRD (เช่น `auth.access-scope.mode`, `field-policy`, `chat-visibility.enforce`, `webhook.verify-signature`) — อ่านแค่ yml ใน repo · `ops.env` บนเครื่องจริงไม่ได้เปิด
- สคริปต์ SQL ใน `chat/sql/` และ `chat/Deploy/sql/` รันบนฐานจริงครบหรือยัง (เช่น unique ดาว, `referral_codes`, `chat_conversation_link`, unique ห้องรายบริษัท)
- จำนวนแถว / ข้อมูลจริง (ไม่ได้ต่อฐาน)
- Meta ส่ง echo / postback / reaction มาหรือไม่ (โค้ดไม่รองรับ)
- TikTok ไม่เคยทดสอบกับบัญชีจริง (ตามคอมเมนต์)
- พฤติกรรมฝั่งบอท (`chatbot/`) อ่านเฉพาะเส้นที่แชทเรียก · prompt / Bedrock model ไม่ได้ลงรายละเอียด
- หน้าจอปิดบอทรายห้องอัตโนมัติเมื่อพนักงานตอบหรือไม่ — ไม่พบในฝั่ง server
- `transports` ของ socket server ถูกจำกัดหรือไม่ (ใช้ค่าเริ่มของ netty-socketio)
- `db-seed/`, `manual/index.html`, `sql/register_line_oa.ps1`, `docs/keycloak-tenant-migration.md` อ่านผ่าน ๆ / ไม่ได้อ่านละเอียด
- ข้อความ hint เดิม (`C:\git\triple_sales_web\docs\analysis\02-backend-auth-api-i18n.md` §4.11, §7) เป็นของ ต.ค. 2569 — ใช้เป็นแค่จุดเริ่ม ไม่ใช้เป็นข้อเท็จจริง

---

## 19. สิ่งที่ระบบใหม่ต้องมี (checklist)

### โครงสร้าง / ข้อมูล
- [ ] ตาราง: บัญชีช่องทาง · ห้อง · ข้อความ · ดาวรายคน · การผูกห้อง-เอกสาร (มี visibility + ประวัติ) · ข้อความสำเร็จรูป · ความรู้บอท · สวิตช์บอท · (ถ้าจะทำ) สิทธิ์รายบัญชี
- [ ] ทุกตารางมีบริษัท + กลุ่ม · id UUID v7 · soft delete ตามชนิด
- [ ] unique: บัญชี `(channel_type, page_id)` ที่ยังไม่ลบ · ห้อง `(บริษัท, channel_type, page_id, user_id)` · ข้อความ `(channel_type, provider_message_id)` · ดาว `(ห้อง, ผู้ใช้)` · link active 1 แถวต่อห้อง · social_item ต่อ `(บริษัท, page_id, social_id)` (เดิมไม่มี)
- [ ] ค้นข้อความแบบไม่สนตัวพิมพ์บน body / ชื่อ / preview (เดิมใช้ `pg_trgm` GIN)
- [ ] เก็บ `raw` payload, `meta` (reply token, quote, providerId, internal, sentElsewhere) และผู้ส่ง (AGENT / BOT / SYSTEM + username + employee + ชื่อ snapshot)

### ช่องทาง
- [ ] webhook 5 ช่องทาง + ยืนยัน URL ของ Meta / WhatsApp + หน้า OAuth ของ TikTok
- [ ] ตรวจลายเซ็นด้วย secret รายบัญชี แบบเวลาคงที่ · body ดิบ · TikTok ตรวจอายุลายเซ็น
- [ ] แปลง payload ทุกชนิด (text, sticker, emoji, image, video, audio, file, location, ปุ่ม WhatsApp, quote) ตามข้อ 4.3
- [ ] กันซ้ำด้วย provider message id · webhook ของบัญชีที่ไม่ลงทะเบียน = ไม่บันทึก
- [ ] follow / unfollow ของ LINE · ดึงโปรไฟล์ด้วย token ของบัญชีนั้น
- [ ] ส่งออกต่อช่องทางตามข้อ 4.4 รวม LINE reply token (≤ 55 วินาที, ใช้ครั้งเดียว) → push · quote · ไฟล์เป็นลิงก์
- [ ] ส่ง provider นอก transaction · ตั้ง timeout ทุกตัว · บันทึก SENT / FAILED / PENDING
- [ ] ตัดสินเรื่องหน้าต่าง 24 / 48 ชม. (template / tag) และ retry
- [ ] ดึงไฟล์ขาเข้า (LINE content API · เพิ่ม WhatsApp / TikTok media)
- [ ] หน้าตั้งค่าบัญชี: probe · สร้าง / แก้ / ลบ · ตรวจการเชื่อม · webhook info · ดูค่าลับ (ต้องมีสิทธิ์ + audit) · ปิดบังค่าลับ · referral codes · ย้าย page id
- [ ] TikTok: แลก code → token · ลงทะเบียน webhook · ต่ออายุ token อัตโนมัติ (ล็อกระดับฐาน)
- [ ] ไม่ใช้ token กลางข้ามบริษัท · ค่าลับอยู่ Vault หรือเข้ารหัส

### ห้อง / ข้อความ
- [ ] รายการห้อง: กรอง platform / page / unread / ดาวของฉัน / ผูกหรือไม่ · ค้น `q` · เรียง latest / unread / starred / team · นับต่อช่องทาง · สรุปต่อบัญชี
- [ ] ประวัติข้อความแบ่งหน้า เรียงคงที่ (`created_at, id`)
- [ ] ส่งข้อความ: ผู้ส่งจาก token · ตรวจตามชนิด · กันกดซ้ำ (`clientMessageId`) · quote ข้อความในห้องเดียวกัน · โน้ตภายใน (ไม่ส่งออก ต้องแค่เห็นห้อง)
- [ ] mark read (ตัดสินว่าจะรายคนหรือรายห้อง) · ดาวรายคน · แก้ / คืนชื่อโปรไฟล์ (ห้ามเมื่อผูกลูกค้าแล้ว · ไม่ให้ webhook ทับ)
- [ ] ข้อความ referral `REF:<code>` → `source` และไม่ส่งให้บอท
- [ ] รับข้อความที่ระบบอื่นส่งไปแล้ว (`/inbound/sent-messages`) และรับข้อความผ่าน gateway (`/inbound/messages`) ด้วย API key
- [ ] อัปโหลดไฟล์ (ตรวจนามสกุล + magic bytes + ขนาด + preview รูป ≤ 1MB) · เสิร์ฟไฟล์สาธารณะให้ provider ดึงได้ (พิจารณา URL มีอายุ)

### สิทธิ์ / การมองเห็น
- [ ] ด่านกลาง: token → บริษัทที่เลือก → employee · 404 รูปเดียวเมื่อไม่เห็น · 403 เมื่อเห็นแต่ตอบไม่ได้
- [ ] รหัสสิทธิ์: ดู / ตอบ ห้องผูก-ไม่ผูก · ผูก / เปลี่ยน / ยกเลิก · ตั้งค่าบัญชี · บอท · (ใหม่) ข้อความสำเร็จรูป · dashboard
- [ ] กติกาเห็นห้องแบบทีม (ตัวเอง + รักษาการแทน + ตำแหน่งลูก) + ห้องไม่ผูก / คิว + latest-person / related-public ตาม `default_permission_chat` / `default_permission_prospect` ของบริษัท (ข้อ 6.2)
- [ ] นิยาม "ผูกแล้ว" เดียวทั้งระบบ
- [ ] ปิดบังช่องลูกค้า (ชื่อ / นามสกุล / เบอร์) ทุกทางรวมการค้น

### ผูกลูกค้า
- [ ] check (รวมปุ่ม canReply / canLink / canChange / canRevoke) · ค้นลูกค้า / Lead · ผูก (กันชนด้วย `replacesId` + ล็อกห้อง) · ยกเลิก · ย้ายการผูกจาก Lead ที่แปลงแล้วไปลูกค้า
- [ ] บันทึกประวัติการผูก + visibility · ส่ง socket เมื่อเปลี่ยน

### บอท
- [ ] ความรู้ PROFILE / RULE ระดับบริษัท / บัญชี · ทดลองถาม (`try`)
- [ ] สวิตช์ 5 ชั้น (ระบบ · บริษัท · ช่องทาง · บัญชี · ห้อง) + สถานะบริการบอท
- [ ] ตอบอัตโนมัติหลัง commit แบบ async (คิวจำกัด · ไม่ทิ้งงานเงียบ) · session ต่อห้อง · กันตอบซ้ำ
- [ ] ตัดสินกติกา hand-off (เช่น หยุดบอทเมื่อพนักงานตอบ / ลูกค้าขอคน) — เดิมไม่มี
- [ ] บริบท AI (`ai-context`) สำหรับระบบอื่น

### Realtime
- [ ] Socket.IO (หรือเทียบเท่า) · ยืนยันตัวทั้ง header และ `auth.token` · ตรวจ Origin · ตรวจบริษัทของแท็บ
- [ ] ห้องบริษัท / ห้องแชท · join ต้องผ่านการเห็น · ส่งหลัง commit · กรองรายผู้ใช้ตอนส่ง
- [ ] events `message:new`, `conversation:update`, `socket:error` (COMPANY_CHANGED แล้วตัด) · พิจารณาเพิ่ม read / status / typing
- [ ] ผ่าน gateway ได้ (path prefix, long-polling timeout ≥ 90s)

### Dashboard
- [ ] 9 widget + drill-down ตามสูตรข้อ 10 (หรือออกแบบใหม่โดยเทียบตัวเลขกับของเดิม) · ค่าตั้ง SLA / ongoing hours · ช่วงวัน ≤ 366 วัน เวลาไทย
- [ ] สิทธิ์ dashboard + ตรวจ employeeId อยู่ในทีม

### อื่น ๆ
- [ ] link preview กัน SSRF ครบ (รวม IPv6 6to4 / Teredo) + cache
- [ ] proxy รูปสินค้าของบอท (หรือให้บอทเสิร์ฟผ่าน gateway ที่มี auth)
- [ ] dropdown สาขาของบริษัท
- [ ] health (ไม่คืนข้อความ exception สู่สาธารณะ)
- [ ] รูป response / error มาตรฐาน + traceId (`X-Request-Id`) · ข้อความหลายภาษา
- [ ] ห้าม log token / ข้อมูลลูกค้า
