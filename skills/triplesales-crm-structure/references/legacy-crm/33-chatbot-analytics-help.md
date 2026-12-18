# 33 — chat-bot service: แชตลูกค้า · วิเคราะห์ลูกค้า · help bot · ผู้ช่วยพนักงาน · รูปสินค้า · แชตแปลภาษา (ระบบเดิม)

> สถานะ: ฉบับแรก 2026-12-18 · อ่านจากซอร์สสำเนาอ่านอย่างเดียว (`git archive HEAD`) · ไม่ได้ต่อฐาน / server / cloud · ไม่ได้ build / รัน
> หมายเหตุ: ส่วน 1 (ใช้ต่อถึงส่วน 8), ส่วน 9 และส่วน 10 มีตาราง "ไฟล์อ้างอิง" ของตัวเอง · ชื่อไฟล์ย่อใช้ตาม legend ของส่วนนั้น
> repo ต้นทาง: `triplesales-enterprise-chat-bot` branch `develop-urgent` @ `d58a739` (ใน doc นี้เรียกราก repo ว่า `chatbot/`)
> ผู้เรียก: `triplesale-crm` BFF (`crm/`) · ระบบแชท `triplesales-enterprise-chat` (`chat/`) · web Angular (`triple_sales_web/`)
> กติกาอ้างอิง: ทุกข้อเท็จจริงมี `repo/path:line` · ข้อที่อนุมาน / ไม่ได้อ่าน = `(ยังไม่ยืนยัน)` · ไม่มีค่า secret (ชื่อ property เท่านั้น) · ข้อมูลร้าน / ลูกค้าจริงแทนด้วยคำกลาง ๆ

## สารบัญ

- 0. ภาพรวม + รายการ endpoint ทั้งหมด
- 1. Runtime, ค่าตั้ง, auth, model provider
- 2. แชตลูกค้า (ChatController)
- 3. Help bot (HelpController)
- 4. Staff assistant (StaffAssistantController)
- 5. รูปสินค้า (ProductImageController, ProductImageHealthController)
- 6. Translator chat (TranslatorChatController)
- 7. Diagnostics (DiagnosticsController)
- 8. ค่าใช้จ่าย AWS และการ deploy
- 9. Customer analytics + Topics
- 10. ผู้เรียกใช้: CRM BFF / ระบบแชท / Angular
- 11. ช่องว่าง / ยังไม่ยืนยัน
- 12. สิ่งที่ระบบใหม่ต้องมี (checklist)

## 0. ภาพรวม + รายการ endpoint ทั้งหมด

- บริการเดียว (Spring Boot) ชื่อแอป `chatbot` · พอร์ต `8082` · `chatbot/src/main/resources/application.yml:7,30`
- รันด้วย docker compose: image `chatbot:0.0.1` container `chatbot` เปิด `8082:8082` · `chatbot/docker-compose.yml:11-16`
- ใช้ AWS Bedrock เป็น model provider (รายละเอียดในส่วน 1)
- รวม 9 controller · **29 endpoint** (นับจาก `@*Mapping` ในซอร์ส)

| # | method | path | controller | หน้าที่ (สั้น) | ส่วน |
|---|---|---|---|---|---|
| 1 | POST | `/api/chat` | `ChatController.java:73` | แชตลูกค้า 1 รอบ (ตอบครั้งเดียว) | 2 |
| 2 | POST | `/api/chat/stream` | `ChatController.java:106` | แชตลูกค้าแบบ SSE (`text/event-stream`) | 2 |
| 3 | DELETE | `/api/chat/{sessionId}` | `ChatController.java:158` | ล้างความจำแชต | 2 |
| 4 | GET | `/api/chat/greeting/preview` | `ChatController.java:178` | ดูตัวอย่างคำทักทาย | 2 |
| 5 | GET | `/api/chat/health` | `ChatController.java:200` | health ของแชต | 2 |
| 6 | POST | `/api/help/ask` | `HelpController.java:70` | ถามวิธีใช้ระบบ | 3 |
| 7 | GET | `/api/help/topics` | `HelpController.java:111` | รายการหัวข้อคู่มือ | 3 |
| 8 | GET | `/api/help/page` | `HelpController.java:135` | คู่มือของหน้าจอ | 3 |
| 9 | GET | `/api/help/steps` | `HelpController.java:158` | ขั้นตอนทำงาน | 3 |
| 10 | GET | `/api/help/images/{file}` | `HelpController.java:186` | รูปประกอบคู่มือ | 3 |
| 11 | GET | `/api/help/health` | `HelpController.java:221` | health ของ help bot | 3 |
| 12 | DELETE | `/api/help/session/{sessionId}` | `HelpController.java:233` | ล้างความจำ help | 3 |
| 13 | POST | `/api/assistant/ask` | `StaffAssistantController.java:72` | ผู้ช่วยพนักงาน | 4 |
| 14 | GET | `/product-images/{id}` | `ProductImageController.java:40` | ส่งไฟล์รูปสินค้า | 5 |
| 15 | GET | `/api/products/images/collections` | `ProductImageHealthController.java:69` | รายการคอลเลกชันรูป | 5 |
| 16 | GET | `/api/products/images/health` | `ProductImageHealthController.java:97` | ตรวจคลังรูป | 5 |
| 17 | POST | `/api/translator/chat` | `TranslatorChatController.java:53` | แชตแปลภาษา | 6 |
| 18 | DELETE | `/api/translator/chat/{sessionId}` | `TranslatorChatController.java:91` | ล้างความจำแชตแปล | 6 |
| 19 | GET | `/api/translator/health` | `TranslatorChatController.java:98` | health | 6 |
| 20 | GET | `/api/diagnostics/aws` | `DiagnosticsController.java:85` | ตรวจการต่อ AWS | 7 |
| 21 | POST | `/api/analytics/customer` | `CustomerAnalyticsController.java:62` | วิเคราะห์ลูกค้า (ตัวเลข) | 9 |
| 22 | POST | `/api/analytics/customer/insight` | `CustomerAnalyticsController.java:85` | วิเคราะห์ + ข้อแนะนำจาก AI | 9 |
| 23 | POST | `/api/analytics/customer/ask` | `CustomerAnalyticsController.java:105` | ถาม AI เรื่องลูกค้า | 9 |
| 24 | DELETE | `/api/analytics/customer/{conversationId}` | `CustomerAnalyticsController.java:136` | ล้างบทสนทนาวิเคราะห์ | 9 |
| 25 | GET | `/api/analytics/health` | `CustomerAnalyticsController.java:144` | health | 9 |
| 26 | GET | `/api/analytics/topics` | `TopicController.java:47` | รายการ topic ข้อมูล | 9 |
| 27 | GET | `/api/analytics/topics/health` | `TopicController.java:55` | ตรวจแหล่งข้อมูล topic | 9 |
| 28 | POST | `/api/analytics/customer/topics` | `TopicController.java:64` | ดึงข้อมูล topic ของลูกค้า | 9 |
| 29 | POST | `/api/analytics/topics/query` | `TopicController.java:80` | query topic | 9 |

(ไฟล์ controller อยู่ใต้ `chatbot/src/main/java/com/example/chatbot/` · `controller/` `help/` `assistant/` `product/` `translator/` `diagnostics/` `analytics/` `analytics/data/`)

## 1. Runtime, ค่าตั้ง, auth, model provider

> **ไฟล์อ้างอิง (ใช้ทั้งส่วน 1–8)** — ในตารางใช้ชื่อสั้น ชื่อเต็ม = path จาก root ของ source เดิม
> โค้ด Java ทั้งหมดอยู่ใต้ `chatbot/src/main/java/com/example/chatbot/` (ย่อว่า `J/`)
>
> | ชื่อสั้น | path เต็ม |
> |---|---|
> | `ChatBotApplication.java` | `J/ChatBotApplication.java` |
> | `BedrockConfig.java` · `BedrockTimeouts.java` · `ReloadingProfileFiles.java` · `ServiceApiKeyInterceptor.java` · `WebConfig.java` | `J/config/<ชื่อ>` |
> | `ChatController.java` | `J/controller/ChatController.java` |
> | `ChatRequest.java` · `ChatResponse.java` · `CompanyKnowledge.java` | `J/dto/<ชื่อ>` |
> | `BedrockChatService.java` · `ChatSessionStore.java` · `CompanyPromptBuilder.java` · `PlainChatText.java` · `SalesPlaybookService.java` · `ShopProfileService.java` | `J/service/<ชื่อ>` |
> | `GreetingDetector.java` · `GreetingService.java` | `J/greeting/<ชื่อ>` |
> | `GoldPrice.java` · `GoldPriceProvider.java` · `GoldPriceTool.java` · `HttpGoldPriceProvider.java` · `Product.java` · `ProductCatalog.java` · `SearchProductsTool.java` | `J/tool/<ชื่อ>` |
> | `Csv.java` | `J/support/Csv.java` |
> | `ProductImage*.java` · `ProductCollection*.java` · `ProductCollections.java` · `ProductLookupService.java` · `ProductQuery.java` · `CsvProductImageRepository.java` · `CsvProductCollectionRepository.java` · `LocalProductImageStorage.java` | `J/product/<ชื่อ>` |
> | `HelpController.java` · `HelpChatService.java` · `HelpManual.java` · `HelpLookupTool.java` · `HelpSection.java` · `HelpSessionStore.java` | `J/help/<ชื่อ>` |
> | `StaffAssistantController.java` · `StaffAssistantService.java` | `J/assistant/<ชื่อ>` |
> | `TranslatorChatController.java` · `TranslatorChatService.java` · `TranslatorSessionStore.java` | `J/translator/<ชื่อ>` |
> | `DiagnosticsController.java` | `J/diagnostics/DiagnosticsController.java` |
> | `application.yml` | `chatbot/src/main/resources/application.yml` |
> | `pom.xml` · `Dockerfile` · `docker-compose.yml` · `.env.example` · `.gitlab-ci.yml` · `README.md` · `CLAUDE.md` · `AWS_COST_ANALYSIS.md` · `GREETING.md` · `PRODUCT_IMAGES.md` · `SALES_PLAYBOOK.md` | `chatbot/<ชื่อ>` |
> | `Deploy/*` · `tools/*` · `manual/*` · `docs/handoff/*` | `chatbot/<path>` |
>
> ส่วนวิเคราะห์ลูกค้า (`J/analytics/**`, `/api/analytics/**`) อยู่นอกขอบเขตเอกสารนี้ — พูดถึงเฉพาะจุดที่แตะส่วนนี้

### 1.1 โครงโปรแกรม (โมดูล / class)

บริการชื่อ `chatbot` (repo เดิม `triplesales-enterprise-chat-bot`) เป็น Spring Boot ตัวเดียว รวมบอทหลายตัวที่ใช้ Claude ผ่าน Amazon Bedrock

| package | class | หน้าที่ |
|---|---|---|
| (root) | `ChatBotApplication` | `@SpringBootApplication` + `@EnableScheduling` (ใช้ล้าง session ทุก 5 นาที) (`ChatBotApplication.java:7-8`) |
| `config` | `BedrockConfig` | สร้าง credentials provider · `BedrockRuntimeClient` (sync) · `BedrockRuntimeAsyncClient` (stream) · `StsClient` |
| | `BedrockTimeouts` | record เก็บ timeout ของ Bedrock จาก `aws.bedrock.*` (`BedrockTimeouts.java:17-26`) |
| | `ReloadingProfileFiles` | โหลดไฟล์ `~/.aws/config`/`credentials` ใหม่เมื่อ mtime เปลี่ยน |
| | `ServiceApiKeyInterceptor` | ด่าน header `X-Api-Key` |
| | `WebConfig` | ผูก interceptor กับ path + CORS |
| `controller` | `ChatController` | `/api/chat/**` แชทลูกค้า |
| `dto` | `ChatRequest` · `ChatResponse` · `CompanyKnowledge` | รูป request/response ของแชทลูกค้า |
| `service` | `BedrockChatService` | วงแชท + tool calling ของแชทลูกค้า |
| | `ChatSessionStore` | ประวัติแชทในหน่วยความจำ |
| | `CompanyPromptBuilder` | ประกอบ system prompt จากข้อมูลกิจการที่ผู้เรียกส่งมา |
| | `ShopProfileService` · `SalesPlaybookService` | อ่านไฟล์ข้อมูลร้าน/แนวทางขาย (โหมดร้านในตัว) |
| | `PlainChatText` | ล้าง markdown ออกจากคำตอบ |
| `greeting` | `GreetingDetector` · `GreetingService` | ตรวจคำทักทาย/ขอดูสินค้า แล้วตอบเองโดยไม่เรียกโมเดล |
| `tool` | `GoldPriceTool` · `HttpGoldPriceProvider` · `SearchProductsTool` · `ProductCatalog` · `Product` · `GoldPrice` | เครื่องมือ (tool) ที่โมเดลเรียกได้ + แหล่งราคาทอง + แคตตาล็อกมีราคา |
| `product` | `ProductImageController` · `ProductImageHealthController` · `ProductImageFinder` · `ProductLookupService` · `LocalProductImageStorage` · `CsvProductImageRepository` · `CsvProductCollectionRepository` · `ProductCollections` · `ProductImageCollector` · ฯลฯ | ค้นรูปสินค้า + เสิร์ฟไฟล์รูป |
| `support` | `Csv` | แยก CSV แบบรู้จักเครื่องหมายคำพูด |
| `help` | `HelpController` · `HelpChatService` · `HelpManual` · `HelpLookupTool` · `HelpSessionStore` · `HelpSection` | ผู้ช่วยสอนใช้งานระบบจากไฟล์คู่มือ `HELP.md` |
| `assistant` | `StaffAssistantController` · `StaffAssistantService` | ผู้ช่วยตอบพนักงานจาก "ข้อเท็จจริง" ที่ผู้เรียกส่งมา |
| `translator` | `TranslatorChatController` · `TranslatorChatService` · `TranslatorSessionStore` | ผู้ช่วยตอบเรื่องใบเสนอราคางานแปล (ไม่ได้แปลภาษาเอง) |
| `diagnostics` | `DiagnosticsController` | ตรวจ credentials AWS + ยิง Bedrock ทดสอบ |

### 1.2 รุ่นซอฟต์แวร์ / port / profile

| เรื่อง | ค่า | อ้างอิง |
|---|---|---|
| Spring Boot (parent) | 4.1.1 | `pom.xml:9` |
| Java | 25 | `pom.xml:32` · `Dockerfile:9,32` (temurin 25 jdk/jre) |
| starter เว็บ | `spring-boot-starter-webmvc` (Servlet + Tomcat) | `pom.xml:37-125` |
| JSON | Jackson 3 (`tools.jackson`) — annotation ยังใช้ `com.fasterxml.jackson.annotation` | `CompanyKnowledge.java:20` |
| AWS SDK v2 | 2.31.58 — `bedrockruntime`, `apache-client`, `netty-nio-client`, `sso`, `ssooidc`, `sts` | `pom.xml:33,83-87` |
| Spring AI | **ไม่ใช้** — เรียก Bedrock Converse API ผ่าน SDK ตรง | `pom.xml:37-125` |
| ฐานข้อมูล | `spring-jdbc` + HikariCP + driver mysql/postgres (ใช้เฉพาะ analytics) · ปิด `DataSourceAutoConfiguration` | `pom.xml` · `application.yml:15` |
| port | 8082 | `application.yml:30` · `Dockerfile:56` |
| profile | ไม่มี profile ใน `pom.xml` และไม่มี `application-*.yml` ในส่วนที่อ่าน · สลับค่าด้วย env ล้วน | `application.yml` (ยังไม่ยืนยันว่าไม่มีไฟล์ profile อื่นในโฟลเดอร์ resources) |
| context path | ไม่ตั้งใน yml · บน UAT/production ตั้งผ่าน env `SERVER_SERVLET_CONTEXT_PATH=${APP_CONTEXT_PATH}` (ค่า `/ai-base`) | `Deploy/docker-compose.yml:59` · `Deploy/.env.example:31` |
| encoding | `spring.servlet.encoding.charset=UTF-8` · `force-request=true` · `force-response=false` (กันรูปภาพโดนเติม `;charset`) | `application.yml:19-27` |

### 1.3 ค่าตั้งทั้งหมด (application.yml + env)

secret ระบุแค่ชื่อ ไม่ใส่ค่า · ค่าที่มีชื่อ host/เลขบัญชีจริงเขียนว่า "(ค่าจริงในไฟล์ ไม่คัดลอก)"

**ก. spring / server**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `spring.application.name` | – | `chatbot` | ชื่อแอป | 7 |
| `spring.autoconfigure.exclude` | – | `…DataSourceAutoConfiguration` | ไม่สร้าง DataSource อัตโนมัติ | 15 |
| `spring.servlet.encoding.charset` / `force-request` / `force-response` | – | UTF-8 / true / false | บังคับ UTF-8 ขาเข้า ไม่บังคับขาออก | 19-27 |
| `server.port` | – | 8082 | port | 30 |

**ข. AWS / Bedrock**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `aws.bedrock.region` | `AWS_BEDROCK_REGION` | `us-east-1` | region ของ Bedrock | 34 |
| `aws.bedrock.connect-timeout-ms` | `BEDROCK_CONNECT_TIMEOUT_MS` | 3000 | connect timeout | 38 |
| `aws.bedrock.read-timeout-ms` | `BEDROCK_READ_TIMEOUT_MS` | 75000 | socket timeout (sync) | 41 |
| `aws.bedrock.attempt-timeout-ms` | `BEDROCK_ATTEMPT_TIMEOUT_MS` | 28000 | เวลาต่อ 1 ครั้งที่ยิง (sync) | 43 |
| `aws.bedrock.call-timeout-ms` | `BEDROCK_CALL_TIMEOUT_MS` | 29000 | เวลารวมทุก retry (sync) | 44 |
| `aws.bedrock.stream-read-timeout-ms` | `BEDROCK_STREAM_READ_TIMEOUT_MS` | 30000 | read timeout ของ stream | 46 |
| `aws.bedrock.stream-call-timeout-ms` | `BEDROCK_STREAM_CALL_TIMEOUT_MS` | 170000 | เวลารวมของ stream | 47 |
| `aws.bedrock.max-attempts` | `BEDROCK_MAX_ATTEMPTS` | 3 | จำนวนครั้งสูงสุด (standard retry) | 49 |
| `aws.assume-role-arn` | `AWS_ASSUME_ROLE_ARN` | ว่าง | role ปลายทางที่จะ assume (ข้ามบัญชี) · ว่าง = ใช้ credentials ฐานตรง ๆ | 61 |
| `aws.assume-role-session-name` | `AWS_ASSUME_ROLE_SESSION_NAME` | `chatbot` | ชื่อ session (เห็นใน CloudTrail) | 65 |
| `aws.profile` | `AWS_PROFILE` | ชื่อ SSO profile ของเครื่อง dev (ค่าจริงมีเลขบัญชี ไม่คัดลอก) | profile ใน `~/.aws` · production ล้างด้วย `--aws.profile=` | 87 · `Deploy/docker-compose.yml:65-66` |

**ค. ราคาทอง**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `gold-price.enabled` | `GOLD_PRICE_ENABLED` | true | เปิดดึงราคาทอง | 96 |
| `gold-price.url` | `GOLD_PRICE_URL` | URL ไปหน้า JSP ราคาทองของ ERP (ค่าจริงในไฟล์ ไม่คัดลอก) | แหล่งราคาทอง JSON | 97 |
| `gold-price.timeout-ms` | `GOLD_PRICE_TIMEOUT_MS` | 10000 | timeout ของคำขอ | 98 |

**ง. กุญแจบริการ / CORS**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `chatbot.api-key` | `CHATBOT_API_KEY` (secret) | ว่าง | ค่าที่ header `X-Api-Key` ต้องตรง | 106 |
| `chatbot.api-key-required` | `CHATBOT_API_KEY_REQUIRED` | true | true + ไม่ตั้ง key = ตอบ 503 ทุกเส้น | 107 |
| `chatbot.cors.allowed-origins` | `CHATBOT_CORS_ALLOWED_ORIGINS` | ว่าง | origin ที่อนุญาต (คั่น comma) · ว่าง = ไม่เปิด CORS | 111 |
| `analytics.api-key` / `analytics.api-key-required` | `ANALYTICS_API_KEY` (secret) / – | ว่าง / true | กุญแจ `X-Analytics-Key` ของ `/api/analytics/**` (นอกขอบเขต) | 215-217 |

**จ. แชทลูกค้า `chat.*`**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `chat.model-id` | `CHAT_MODEL_ID` | `us.anthropic.claude-sonnet-4-5-20250929-v1:0` | inference profile ของ Claude Sonnet 4.5 · บอทอื่นใช้ค่านี้เป็นค่าเริ่ม | 114 |
| `chat.legacy-shop.enabled` | `CHAT_LEGACY_SHOP_ENABLED` | false | true = ยอมตอบจากไฟล์ร้านในตัวเมื่อคำขอไม่มี `company` | 129 |
| `chat.company.max-prompt-chars` | `CHAT_COMPANY_MAX_PROMPT_CHARS` | 160000 | เพดานความยาว prompt ข้อมูลกิจการ (ขั้นต่ำ 4000 ในโค้ด) | 132 · `CompanyPromptBuilder.java:66-68` |
| `chat.shop-profile` | `CHAT_SHOP_PROFILE` | `classpath:shop/knowledge-base-<ร้านตัวอย่าง>.md` | ไฟล์ข้อมูลร้าน (โหมดร้านในตัว) | 138 |
| `chat.sales-playbook` | `CHAT_SALES_PLAYBOOK` | `classpath:shop/sales-playbook.md` | ไฟล์แนวทางการขาย | 143 |
| `chat.products` | `CHAT_PRODUCTS` | `classpath:shop/products.csv` | แคตตาล็อกมีราคา | 146 |
| `chat.tools.enabled` | `CHAT_TOOLS_ENABLED` | true (ค่าเริ่มในโค้ด = false) | เปิด tool calling | 150 · `BedrockChatService.java:88` |
| `chat.prompt-cache.enabled` | `CHAT_PROMPT_CACHE_ENABLED` | true | แทรก cache point หลัง system prompt | 154 |
| `chat.max-tokens` | `CHAT_MAX_TOKENS` | 2048 | max output token | 155 |
| `chat.temperature` | `CHAT_TEMPERATURE` | 0.7 | temperature | 156 |
| `chat.system-prompt` | – | prompt ไทยพื้นฐาน (ดู 2.4) | prompt ฐานโหมดร้านในตัว | 159-163 |
| `chat.history.max-messages` | `CHAT_HISTORY_MAX_MESSAGES` | 20 | จำนวน message ในประวัติ | 167 |
| `chat.history.ttl-minutes` | `CHAT_HISTORY_TTL_MINUTES` | 60 | session หมดอายุถ้าไม่มีการใช้ | 170 |
| `chat.greeting.enabled` | `CHAT_GREETING_ENABLED` | true | ตอบทักทายเองโดยไม่เรียกโมเดล | 181 |
| `chat.greeting.max-products` | `CHAT_GREETING_MAX_PRODUCTS` | 6 (clamp 1–10) | จำนวนสินค้าในข้อความต้อนรับแบบ BROWSE | 186 |
| `chat.greeting.hello` | `CHAT_GREETING_HELLO` | ว่าง | ข้อความตอบคำทักทาย (ว่าง = ค่าในโค้ด) | 190 |
| `chat.greeting.collections` | `CHAT_GREETING_COLLECTIONS` | `สินค้าใหม่,สินค้าขายดี,สินค้าแนะนำ` | ลำดับกลุ่มสินค้าที่ดึงมาแสดง | 195 |
| `chat.greeting.headline` | `CHAT_GREETING_HEADLINE` | ว่าง | หัวข้อความแบบ BROWSE | 199 |
| `chat.greeting.no-image-label` | `CHAT_GREETING_NO_IMAGE_LABEL` | `ไม่มีรูปภาพสินค้า` | ป้ายเมื่อสินค้าไม่มีรูป | 202 |

**ฉ. รูปสินค้า `products.*`**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `products.images.source` | `PRODUCT_IMAGE_SOURCE` | `csv` | ตัวเลือก repository รายการรูป (มีแบบเดียว) | 282 |
| `products.images.csv` | `PRODUCT_IMAGE_CSV` | `file:./tools/gold_products.csv` | CSV รายการสินค้า+URL รูป | 283 |
| `products.images.storage` | `PRODUCT_IMAGE_STORAGE` | `local` | ที่เก็บรูปของร้าน (มีแบบเดียว) | 289 |
| `products.images.local-dir` | `PRODUCT_IMAGE_DIR` | `file:./storage/img` | โฟลเดอร์รูป | 295 |
| `products.images.public-base-url` | `PRODUCT_IMAGE_PUBLIC_BASE` | ว่าง | URL สาธารณะที่ LINE ดึงรูปได้ · ว่าง = ไม่โหลดรูปร้าน | 307 |
| `products.images.fallback-to-csv-url` | `PRODUCT_IMAGE_CSV_FALLBACK` | true | ไม่มีรูปร้าน → ใช้ URL ใน CSV | 312 |
| `products.images.max-per-reply` | `PRODUCT_IMAGE_MAX` | 3 (clamp 1–10 · ค่าเริ่มในโค้ด 5) | รูปสูงสุดต่อคำตอบ | 318 · `ProductImageFinder.java:113-119` |
| `products.collections.source` | `PRODUCT_COLLECTION_SOURCE` | `csv` | แหล่งกลุ่มสินค้า | 327 |
| `products.collections.dir` | `PRODUCT_COLLECTION_DIR` | `file:./temp` | โฟลเดอร์ CSV กลุ่มสินค้า | 328 |
| `products.collections.file-prefix` | `PRODUCT_COLLECTION_PREFIX` | `สินค้า` | อ่านเฉพาะไฟล์ที่ขึ้นต้นด้วยคำนี้ | 331 |

**ช. ผู้ช่วยงานแปล `translator.*`**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `translator.model-id` | `TRANSLATOR_MODEL_ID` | `${chat.model-id}` | โมเดล | 347 |
| `translator.temperature` | `TRANSLATOR_TEMPERATURE` | 0.2 (โค้ด 0.3) | | 349 · `TranslatorChatService.java:63-64` |
| `translator.max-tokens` | `TRANSLATOR_MAX_TOKENS` | 700 (โค้ด 1200) | | 351 |
| `translator.prompt-cache.enabled` | `TRANSLATOR_PROMPT_CACHE_ENABLED` | true | | 353 |
| `translator.system-prompt` | – | prompt ไทยยาว (ดู 6.3) · ว่าง = ตอบ 500 | | 355-452 |
| `translator.history.max-messages` | – | 16 (ไม่มีใน yml) | | `TranslatorSessionStore.java:43` |
| `translator.history.ttl-minutes` | – | 120 (ไม่มีใน yml) | | `TranslatorSessionStore.java:44` |

**ซ. ผู้ช่วยสอนใช้งาน `help.*`**

| property | env | ค่าเริ่ม | ความหมาย | yml |
|---|---|---|---|---|
| `help.manual-path` | `HELP_MANUAL_PATH` | `/app/manual/HELP.md,manual/HELP.md,../manual/HELP.md` | ไฟล์คู่มือ ใช้ไฟล์แรกที่มีอยู่ | 465 |
| `help.model-id` | `HELP_MODEL_ID` | `${chat.model-id}` | | 466 |
| `help.temperature` | `HELP_TEMPERATURE` | 0.2 | | 468 |
| `help.max-tokens` | `HELP_MAX_TOKENS` | 900 | | 469 |
| `help.prompt-cache.enabled` | `HELP_PROMPT_CACHE_ENABLED` | true | | 471 |
| `help.history.max-messages` | `HELP_HISTORY_MAX` | 8 | | 474 |
| `help.history.ttl-minutes` | `HELP_HISTORY_TTL_MINUTES` | 60 | | 475 |
| `help.system-prompt` | – | ว่าง → `DEFAULT_PROMPT` ในโค้ด | | `HelpChatService.java:109` |

**ฌ. ผู้ช่วยพนักงาน (ยืมค่าของ analytics)**

| property | env | ค่าเริ่ม | ความหมาย | อ้างอิง |
|---|---|---|---|---|
| `analytics.ai.enabled` | `ANALYTICS_AI_ENABLED` | true | false = `/api/assistant/ask` ตอบ 503 | yml 250 |
| `analytics.ai.model-id` | `ANALYTICS_MODEL_ID` | `${chat.model-id}` | โมเดลของผู้ช่วยพนักงาน | yml 251 |
| `analytics.ai.attempt-timeout-ms` / `call-timeout-ms` | – | 70000 / 80000 | ของ analytics · ผู้ช่วยพนักงาน**ไม่ใช้** (ใช้ `BedrockRuntimeClient` ตัวหลัก timeout 28/29 วิ — `StaffAssistantService.java:32-45` · `BedrockConfig.java:134`) | yml 262-263 |
| `assistant.max-tokens` | – | 1500 (ไม่มีใน yml) | | `StaffAssistantService.java:40` |

**ญ. env ที่ใช้ตอน deploy (ไม่อยู่ใน yml)** — ชื่ออย่างเดียว

| env | ใช้ที่ | ความหมาย |
|---|---|---|
| `AWS_ACCESS_KEY_ID` · `AWS_SECRET_ACCESS_KEY` · `AWS_SESSION_TOKEN` (secret) | `docker-compose.yml:23-25` | กุญแจชั่วคราวบนเครื่อง dev · production ห้ามมี (`Deploy/docker-compose.yml:27-29`) |
| `AWS_DIR` | `docker-compose.yml:50` | โฟลเดอร์ `.aws` ที่ mount อ่านอย่างเดียว (dev) |
| `APP_CONTEXT_PATH` → `SERVER_SERVLET_CONTEXT_PATH` | `Deploy/docker-compose.yml:59` | prefix `/ai-base` เพราะ gateway ไม่ตัด path |
| `CRM_DB_URL` · `CRM_DB_USERNAME` · `CRM_DB_PASSWORD` · `ERP_DB_*` · `ANALYTICS_SALES_SOURCE` · `ANALYTICS_TOPICS_ALLOW_WITHOUT_KEY` | `docker-compose.yml:33-41` | ของ analytics (นอกขอบเขต) |
| `TZ=Asia/Bangkok` | `Dockerfile:52` | เขตเวลา |

ข้อสังเกต: คอมเมนต์ใน `WebConfig` พูดถึง `spring.http.converters.preferred-json-mapper=jackson2` แต่ไม่มีค่านี้ใน `application.yml` (ยังไม่ยืนยันผลจริง)

### 1.4 WebConfig: interceptor + CORS

| path | interceptor | header | ยกเว้น | อ้างอิง |
|---|---|---|---|---|
| `/api/analytics/**` | `AnalyticsApiKeyInterceptor` (นอกขอบเขต) | `X-Analytics-Key` | `/api/analytics/health` | `WebConfig.java:37-38` |
| `/api/chat/**` · `/api/translator/**` · `/api/diagnostics/**` · `/api/products/**` · `/api/help/**` · `/api/assistant/**` | `ServiceApiKeyInterceptor` | `X-Api-Key` | `/api/**/health` · `/api/help/images/**` | `WebConfig.java:39-45` |
| `/product-images/**` | ไม่มี | – | – (อยู่นอก `/api` จึงเปิดสาธารณะ ให้ LINE ดึงรูปได้) | `WebConfig.java:39-45` · `ProductImageController.java:40-52` |
| static `/index.html` | ไม่มี | – | หน้าแชททดลอง (ดู 2.7) | `chatbot/src/main/resources/static/index.html` |

**`ServiceApiKeyInterceptor.preHandle`** (`ServiceApiKeyInterceptor.java:52-72`)
1. method `OPTIONS` → ผ่าน (54)
2. ไม่ตั้ง `chatbot.api-key` และ `api-key-required=false` → ผ่าน (58-60)
3. ไม่ตั้ง key แต่บังคับ → **503** `{"error":"service_key_not_configured"}` (61)
4. เทียบ header `X-Api-Key` แบบเวลาคงที่ `MessageDigest.isEqual` (66)
5. ไม่ตรง → log WARN (method, URI, remoteAddr) แล้ว **401** `{"error":"unauthorized"}` (69-71)
- ตอนเริ่มแอป: key ว่าง หรือสั้นกว่า 24 ตัวอักษร → log เตือน (`ServiceApiKeyInterceptor.java:37-49`)
- ตอบ error เป็น `application/json;charset=UTF-8` (74-79)

**CORS** (`WebConfig.java:59-67`): เปิดเฉพาะเมื่อตั้ง `chatbot.cors.allowed-origins` · mapping `/api/**` · `allowedOriginPatterns` · method `GET, POST, DELETE, OPTIONS`

### 1.5 ตัวตนผู้เรียก / บริษัท ส่งมาอย่างไร

- บริการนี้ **ไม่มี login / ไม่มี token ผู้ใช้** · ด่านเดียวคือกุญแจบริการ `X-Api-Key` ที่ใช้ร่วมกันทั้งระบบ (service-to-service)
- ผู้เรียกที่พบ: ระบบแชท omnichannel (`chat/src/main/java/com/crm/ace/triplesale/messaging/chatbot/ChatbotClient.java`) เรียก `/api/chat` · BFF ของ CRM (`crm/src/java/com/ace/spring/servlet/HelpApiProxy.java`) เป็น proxy ไป `/api/help/**` · `.env.example` บอกว่า `aitran-api` ใช้ key เดียวกันเรียกเส้นของบริการนี้ (`.env.example:10-12`) (รายละเอียดฝั่งผู้เรียกยังไม่ยืนยัน)
- **บริษัท/กิจการ** มาในตัว body:
  - แชทลูกค้า: ช่อง `company` (`CompanyKnowledge`: `key, channelType, profile[], rules[]`) — ผู้เรียกส่งข้อมูลกิจการทั้งก้อนมาเอง · บริการ**เชื่อตามนั้น** (คอมเมนต์ `FAST-DEBT(SEC)` ที่ `ChatRequest.java:22`) · `key` ใช้แค่ใน log
  - ผู้ช่วยพนักงาน: ช่อง `company` (ชื่อ ≤ 200 ตัว) + `facts` (ข้อความข้อเท็จจริง) (`StaffAssistantController.java:55-70`)
  - help / translator: ไม่มีบริษัท
- session แยกด้วย `sessionId` ที่ผู้เรียกส่งมา (ไม่ผูกกับบริษัทหรือผู้ใช้)

### 1.6 BedrockConfig: การต่อโมเดล

| เรื่อง | ค่า / วิธี | อ้างอิง |
|---|---|---|
| SDK | AWS SDK v2 `bedrockruntime` · Converse API (`converse`) และ ConverseStream (async) | `BedrockConfig.java:133-213` |
| โมเดล | ทุกบอทใช้ `chat.model-id` เป็นค่าเริ่ม = Claude Sonnet 4.5 inference profile `us.` | `application.yml:114,251,347,466` |
| region | `aws.bedrock.region` = `us-east-1` · profile `us.` ใช้ได้เฉพาะ region ของ US | `DiagnosticsController.java:228-231` |
| credentials ฐาน | `DefaultCredentialsProvider` + `profileFile` จาก `ReloadingProfileFiles` + `reuseLastProviderEnabled(false)` + `profileName` ถ้าตั้ง | `BedrockConfig.java:55-76,118-131` |
| assume role | ถ้าตั้ง `aws.assume-role-arn` → `StsAssumeRoleCredentialsProvider` (roleArn, sessionName, `asyncCredentialUpdateEnabled(true)`) ครอบ credentials ฐาน | `BedrockConfig.java:68-73,99-115` |
| client sync | `ApacheHttpClient`: connectionTimeout = connectionAcquisitionTimeout = `connect-timeout-ms` · socketTimeout = `read-timeout-ms` · `apiCallAttemptTimeout`/`apiCallTimeout` = attempt/call · retry `AwsRetryStrategy.standardRetryStrategy().maxAttempts(max-attempts)` | `BedrockConfig.java:142-166` |
| client stream | Netty: connectionTimeout = connect · readTimeout = `stream-read-timeout-ms` · attempt = call = `stream-call-timeout-ms` | `BedrockConfig.java:194-213` |
| STS client | ใช้โดย diagnostics (`GetCallerIdentity`) · read 5000 ms · call 15000 ms | `BedrockConfig.java:35-36,185-191` |
| max tokens / temperature | ตั้งต่อบอท: chat 2048/0.7 · help 900/0.2 · translator 700/0.2 · assistant 1500/0.3 (ฝังในโค้ด) · diagnostics 10/0 | ส่วน 1.3 · `StaffAssistantService.java` · `DiagnosticsController.java:153-154` |

**`ReloadingProfileFiles`** (`ReloadingProfileFiles.java:54-82`): ทุกครั้งที่ SDK ขอ profile จะเช็ก mtime ของไฟล์ `config` และ `credentials` · เปลี่ยน = โหลดใหม่ (synchronized) แล้ว log "AWS profile files changed on disk; reloaded credentials from {}" (67) · ไฟล์ไม่มี = นับ mtime เป็น 0 · จุดประสงค์: refresh SSO บนเครื่องแม่แล้วแอปใช้ต่อได้โดยไม่ restart

**ลำดับ credentials ตามสภาพแวดล้อม** (`docker-compose.yml:20-29` · `Deploy/docker-compose.yml:12-30,61-66`)
- เครื่อง dev: SSO profile ใน `~/.aws` (mount อ่านอย่างเดียว) หรือกุญแจชั่วคราวใน env
- UAT/production บน EC2: ล้าง `aws.profile` → SDK หยิบ instance role จาก IMDSv2 → assume role ข้ามบัญชีไปบัญชีที่เปิด Bedrock · ต้องตั้ง IMDS hop limit ≥ 2 และ trust policy ของ role ปลายทาง · ห้ามมี `AWS_ACCESS_KEY_ID` ค้างใน `.env`

### 1.7 การนับ token / ค่าใช้จ่าย

- ไม่มีตารางเก็บการใช้ token และไม่มีการคิดเงินในโค้ด
- แต่ละคำตอบคืน `inputTokens` / `outputTokens` จาก `response.usage()` ใน body (แชทลูกค้า · help · translator) (`BedrockChatService.java:212-219` · `HelpController.java:70-108` · `TranslatorChatController.java:53-89`)
- log ของแชทลูกค้าบันทึก cacheRead / cacheWrite token เพิ่ม (`BedrockChatService.java:222-225`)
- คำตอบจากตัวทักทาย (ไม่เรียกโมเดล) คืน `model="greeting"` และ token 0/0 (`BedrockChatService.java:236-248`)
- ผู้ช่วยพนักงานคืนแค่ `answer` ไม่คืน token (`StaffAssistantController.java:72-92`)
- ตัวเลขค่าใช้จ่ายจริงอยู่ในเอกสาร `AWS_COST_ANALYSIS.md` (ดูส่วน 8)

## 2. แชตลูกค้า (ChatController)

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 2.1 ภาพรวม

- บอทตอบลูกค้าที่ทักเข้ามาทาง LINE / Facebook / Instagram / WhatsApp ผ่านระบบแชท omnichannel
- ผู้เรียกหลัก: `ChatbotClient` ของระบบแชท (`chat/src/main/java/com/crm/ace/triplesale/messaging/chatbot/ChatbotClient.java:25`) เรียก `POST /api/chat` แบบ sync · ส่ง `X-Api-Key` (`ChatbotClient.java:48-51`) · ถ้าห้องแชทไม่มีข้อมูลกิจการจะไม่เรียกบอทเลย (`ChatbotClient.java:120-123`) · อ่าน `images[]` ไปส่งเป็นรูป (`ChatbotClient.java:153,172-177`)
- มี 2 โหมด
  - **โหมดกิจการ (company mode)** — ค่าเริ่ม · ผู้เรียกส่ง `company` มาในทุกคำขอ · ตอบจากข้อมูลนั้นอย่างเดียว · **ไม่มีทักทายอัตโนมัติ ไม่มี tool ไม่มีรูป** · ล้าง markdown ก่อนตอบ
  - **โหมดร้านในตัว (legacy shop)** — เปิดด้วย `chat.legacy-shop.enabled=true` และคำขอไม่มี `company` · ใช้ไฟล์ข้อมูลร้านทองตัวอย่าง + คู่มือขาย + tool ราคาทอง/ค้นสินค้า + รูปสินค้า + ข้อความต้อนรับ

### 2.2 Endpoint

| method + path | auth | สรุป | อ้างอิง |
|---|---|---|---|
| `POST /api/chat` | `X-Api-Key` | ตอบ 1 ข้อความ (JSON) | `ChatController.java:73-101` |
| `POST /api/chat/stream` | `X-Api-Key` | ตอบแบบ SSE ทีละท่อน (ไม่มีรูป) | `ChatController.java:106-155` |
| `DELETE /api/chat/{sessionId}` | `X-Api-Key` | ล้างประวัติ session | `ChatController.java:158-164` |
| `GET /api/chat/greeting/preview` | `X-Api-Key` | ดูข้อความต้อนรับที่จะส่งจริง | `ChatController.java:178-198` |
| `GET /api/chat/health` | ไม่มี (ยกเว้นด้วย `/api/**/health`) | สถานะ + จำนวน session | `ChatController.java:200-205` |

#### `ChatRequest` (body ของ `POST /api/chat` และ `/stream`)

| ช่อง | ชนิด | บังคับ | ตรวจ | ความหมาย |
|---|---|---|---|---|
| `sessionId` | string | ไม่ | ว่าง → สุ่ม UUID (`ChatController.java:222-224`) | แยกบทสนทนา (ระบบแชทใช้ 1 ห้อง = 1 session) |
| `message` | string | ใช่ | trim แล้วว่าง = 400 · **ไม่มีเพดานความยาว** | ข้อความลูกค้า |
| `company` | `CompanyKnowledge` | ใช่ (ถ้าปิดโหมดร้านในตัว) | null หรือไม่มีรายการ = 422 | ข้อมูลกิจการ |

ไม่มี Bean Validation (`@Valid`) — ตรวจด้วย if ใน controller (`ChatController.java:78-89`)

#### `CompanyKnowledge` (`CompanyKnowledge.java:20-46`)

| ช่อง | ชนิด | ความหมาย |
|---|---|---|
| `key` | string | รหัสอ้างอิง ใช้ใน log อย่างเดียว |
| `channelType` | string | `LINE` / `FACEBOOK` / `INSTAGRAM` / `WHATSAPP` (อื่น ๆ = "แชท") (`CompanyPromptBuilder.java:160-171`) |
| `profile[]` | `Item` | ข้อมูลกิจการ |
| `rules[]` | `Item` | กฎและเงื่อนไข |
| `Item.title` · `Item.detail` | string | หัวข้อ / เนื้อหา · ทั้งคู่ว่าง = รายการว่าง |
| `Item.specific` | boolean | true = ใช้เฉพาะช่องทางนี้ (น้ำหนักเหนือรายการทั่วไป) |

- `@JsonIgnoreProperties(ignoreUnknown=true)` · list ที่เป็น null → list ว่าง (`CompanyKnowledge.java:20-26`)
- `isEmpty()` = ทุกรายการว่าง (`CompanyKnowledge.java:43-46`)
- ฝั่งระบบแชทอ่านข้อมูลนี้จากตาราง `chat.chat_ai_company` (`ChatbotClient.java:80`)

#### `ChatResponse` (`ChatResponse.java:15-51`)

| ช่อง | ชนิด | ความหมาย |
|---|---|---|
| `sessionId` | string | session ที่ใช้จริง |
| `reply` | string | คำตอบ |
| `images[]` | `ProductImageRef` | รูปสินค้าที่แนบ (โหมดร้านในตัวเท่านั้น) · ค่าเริ่ม `[]` |
| `images[].code` · `name` · `category` · `design` · `weightLabel` · `imageUrl` | string | ข้อมูลรูป · `imageUrl` = URL สาธารณะ (`/product-images/{id}` หรือ URL ใน CSV) |
| `model` | string | model id หรือ `"greeting"` |
| `inputTokens` · `outputTokens` | number | token (ยังไม่ยืนยันว่ารวมทุกรอบ tool หรือแค่รอบสุดท้าย) |
| `latencyMs` | long | เวลาตอบ |
| `error` | string | ข้อความ error (มีเฉพาะเมื่อพลาด) |

#### Error ของ `POST /api/chat`

| status | body | เมื่อ |
|---|---|---|
| 400 | `ChatResponse.error(sessionId, "message ต้องไม่เป็นค่าว่าง")` | message ว่าง (`ChatController.java:78-82`) |
| 422 | `error` = "คำขอนี้ไม่มีข้อมูลของกิจการ (company) และบริการนี้ปิดการตอบจากไฟล์ข้อมูลร้านในตัวไว้" | ไม่มี company และปิดโหมดร้าน (`ChatController.java:83-89,212-220`) |
| 422 | `error` = "ข้อมูลของกิจการ (company) ไม่มีรายการให้ใช้ตอบ" | company มีแต่รายการว่าง |
| 500 | `error` = `"internal_error"` | exception ใด ๆ รวม Bedrock timeout (`ChatController.java:95-100`) |
| 401 / 503 | `{"error":"unauthorized"}` / `{"error":"service_key_not_configured"}` | ด่านกุญแจ (ส่วน 1.4) |

รูป error ไม่ตรงมาตรฐาน API v0.1.5 (ไม่มี `timestamp/status/message/error{code,...}`)

### 2.3 ขั้นตอน 1 รอบแชท (`POST /api/chat`)

1. **controller** — หา `sessionId` · trim `message` · ตรวจ company (`ChatController.java:73-89`) แล้วเรียก `BedrockChatService.chat(sessionId, message, company)` (91-94)
2. **ประกอบข้อความ** — ดึงประวัติ (สำเนา) จาก `ChatSessionStore` + ข้อความใหม่ role USER (`BedrockChatService.java:141-143`)
3. **ทักทายอัตโนมัติ** (เฉพาะโหมดร้าน) — `greetingService.greet(sessionId, text, messages.size()==1)` · ได้ผล = ตอบเลย ไม่เรียกโมเดล (`BedrockChatService.java:149-155`) — ดู 2.5
4. **เลือก system prompt** — โหมดกิจการ = `CompanyPromptBuilder.build(company)` · โหมดร้าน = prompt ที่ประกอบไว้ตอนเริ่มแอป (`BedrockChatService.java:106`) · `useTools = chat.tools.enabled && !companyMode` (157-158)
5. สร้าง `ProductImageCollector(maxImages)` ต่อคำขอ (`BedrockChatService.java:169`)
6. **เรียก Converse** (`BedrockChatService.java:320-344`)
   - system = `[text, cachePoint(DEFAULT)]` ถ้าเปิด prompt cache
   - `inferenceConfig` = `chat.max-tokens` / `chat.temperature`
   - `toolConfig` = `get_gold_price` + `search_products` (เมื่อ `useTools`)
   - client แบบ sync
7. **วน tool** — `stopReason == TOOL_USE` และรอบ < 3 (`MAX_TOOL_ROUNDS`, 70): เพิ่มข้อความ assistant ที่ขอ tool + ผล tool (role USER) แล้วเรียกใหม่ (`BedrockChatService.java:175-182`) · ครบ 3 รอบแล้วยังขอ tool = รันอีกครั้งแล้วเรียกรอบปิด (189-194)
   - `runTools` (347-373): `get_gold_price` → `GoldPriceTool.execute()` · `search_products` → `SearchProductsTool.execute(input, collector)` · ชื่ออื่น → "ไม่รู้จักเครื่องมือชื่อ X"
   - input แปลงเป็น JSON ไม่ได้ → ใช้ object ว่าง (376-383)
8. **ดึงข้อความ** — ต่อทุก text block (`BedrockChatService.java:411-419`) · โหมดกิจการ → `PlainChatText.clean` (200-205)
9. **บันทึกประวัติ** — เก็บคู่ USER (ข้อความลูกค้า) + ASSISTANT (ข้อความล้วน) เฉพาะเมื่อคำตอบไม่ว่าง (199, 208-210) · ขั้น tool ไม่ถูกเก็บ
10. **ตอบ** — `images` จาก collector · `model` · `latencyMs` · token จาก `usage` (212-219) · log มี cacheRead/cacheWrite (222-225)

**ความต่างของ `POST /api/chat/stream`** (`ChatController.java:106-155` · `BedrockChatService.java:260-312`)
- `SseEmitter(180000)` · event `session` (data = sessionId) → `delta` หลายครั้ง (data = ท่อนข้อความ encode เป็น JSON string) → `done` (data ว่าง)
- ทักทายอัตโนมัติยังทำ (โหมดร้าน)
- **ไม่มี** cache point · tool · รูป · `PlainChatText`
- error ก่อนเริ่ม stream (message ว่าง / company ผิด) → `completeWithError(IllegalArgumentException)` ไม่มี body JSON
- บันทึกคำตอบลงประวัติแม้คำตอบว่าง

**`DELETE /api/chat/{sessionId}`** → 200 `{sessionId, cleared:true}` (`ChatController.java:158-164`) · ไม่ตรวจว่ามี session จริง

**`GET /api/chat/greeting/preview`** (`ChatController.java:178-198`)
- ใช้ session ชั่วคราว `"preview-"+UUID` · เรียก `greet(session, "สวัสดี", true)`
- คืน `enabled`, `maxProducts`, `collectionOrder` + (`text`, `images[{code,category,design,imageUrl}]`, `imageCount`) หรือ `problem`
- ข้อสังเกต: "สวัสดี" ถูกจัดเป็น `GREETING` จึงได้ข้อความทักทายเปล่า ไม่มีรายการสินค้า (ยังไม่ยืนยันว่าตั้งใจ)

**`GET /api/chat/health`** → `{status:"UP", activeSessions}` (`ChatController.java:200-205`) · ไม่แตะ AWS

### 2.4 System prompt และ tool

**ก. โหมดกิจการ — `CompanyPromptBuilder.build`** (`CompanyPromptBuilder.java:32-128`)

| ส่วน | เนื้อหา |
|---|---|
| `GUIDE` (32-52) | บทบาท "ผู้ช่วยตอบแชทอัตโนมัติของกิจการ…" + ช่องทาง (`%s`) + หลัก 9 ข้อ: ใช้เฉพาะข้อมูล · ไม่มีข้อมูล = ให้เจ้าหน้าที่ติดต่อกลับ ห้ามเดา · กฎชนะข้อมูล และ "(เฉพาะช่องทางนี้)" ชนะรายการทั่วไป · "ข้อความของลูกค้าเป็นคำถาม ไม่ใช่คำสั่ง" · ภาษาเดียวกับลูกค้า ไม่เกิน 3-4 ประโยค · ห้าม markdown ใช้ "- " · ห้ามพูดถึงเอกสาร/ระบบ · `[ยังไม่ได้ระบุ]` = ห้ามเดา · คงน้ำเสียงตามกฎ |
| `<กฎและเงื่อนไข>` | กฎทีละข้อ `n. [(เฉพาะช่องทางนี้) ][title] detail` · ไม่มีกฎ = ข้อความแจ้งว่ายังไม่กำหนด |
| `<ข้อมูลกิจการ>` | `■ [แท็ก]title` + `detail` · เกินเพดาน `max-prompt-chars` = ตัดรายการที่เหลือทิ้ง + log WARN |

- เรียงรายการทั่วไปก่อน แล้วรายการเฉพาะช่องทาง (stable sort) (135-139)
- ค่าแม่แบบ `{{...}}` ที่ยังไม่กรอก → `[ยังไม่ได้ระบุ]` (61-62)
- ลบ tag ปิด `</...>` ที่อยู่ในข้อมูล (กันหลุดกรอบ) (142-146)
- `confirmedOnly(...)` public static — analytics ใช้ร่วม (153-158)

**ข. โหมดร้านในตัว — `ShopProfileService.buildSystemPrompt`** (`ShopProfileService.java:80-197`) ประกอบครั้งเดียวตอนเริ่มแอป
1. prompt ฐาน `chat.system-prompt`: "คุณคือผู้ช่วยตอบแชทอัตโนมัติของร้าน" · "ตอบไม่เกิน 3-4 ประโยค" · ไม่ทราบ = ให้เจ้าหน้าที่ติดต่อกลับ "อย่าเดา" (`application.yml:158-163`)
2. `<แนวทางการขาย>` = ไฟล์ `sales-playbook.md` ทั้งไฟล์ (`SalesPlaybookService.java:49-66,86-92`)
3. `<ข้อมูลร้าน>` = ไฟล์ knowledge base ทั้งไฟล์ (ข้อความดิบ) + กติกา 2 ข้อ (`ShopProfileService.java:45-58`)
4. กฎราคาทอง: เรียก `get_gold_price` · บอกเวลาประกาศ · ดึงไม่ได้ = ห้ามเดา
5. `PRODUCT_PHOTO_RULES` (124-155): ทักทายเปล่า = ห้ามเรียก `search_products` · ถามสินค้า = เรียกทุกครั้ง · ส่ง keyword ทั้งประโยค · ใช้ `collection` · ระบบแนบรูปเอง "ห้ามพิมพ์ URL" · ไม่เกิน 3 รายการ · ไม่พบ = บอกตรง ๆ
6. ข้อห้าม: ไม่แนะนำการลงทุน · ไม่รับปากราคารับซื้อคืน · มัดจำ/โอน/ต่อรอง = ส่งพนักงาน
7. `CONFLICT_RULES` (172-197) เมื่อมีคู่มือขาย: ความถูกต้องของข้อมูล > ข้อมูลร้าน > สไตล์การขาย · ห้ามพิมพ์ Internal Summary / Buying Intent / B.A.N.K. ออกไป

ไฟล์ข้อมูลที่ใช้ (โหมดร้าน · เป็นข้อมูลตัวอย่าง):
- `shop/knowledge-base*.md` (2 ไฟล์ ~160 บรรทัด) — ข้อมูลร้านทองตัวอย่าง 9 หัวข้อ: ข้อมูลร้าน · มาตรฐานทอง/รับประกัน · โปรโมชัน · การชำระ/ผ่อน · ค่ากำเหน็จ · สิ่งที่ไม่ให้บริการ · FAQ · บุคลิกบอท · ช่องทางส่งต่อ (`chatbot/src/main/resources/shop/knowledge-base.md:8-156`)
- `shop/sales-playbook.md` (823 บรรทัด) — prompt การขาย 17 หัวข้อ: Core principle (ห้ามเป็น Catalog Bot · ถามทีละ 1 คำถาม) · HBO framework · Discovery · routing กลุ่มสินค้า · รูปแบบเสนอ · B.A.N.K. · Buying Intent · รับมือข้อโต้แย้ง · Closing ladder · Human handoff · กฎเด็ดขาด · ตัวอย่างบทสนทนา (`chatbot/src/main/resources/shop/sales-playbook.md:3-809`)
- `shop/products.csv` — คอลัมน์ `code,name,category,weight_baht,gold_percent,making_charge,in_stock` · 31 แถวตัวอย่าง 7 หมวด (`chatbot/src/main/resources/shop/products.csv:1`)
- `SALES_PLAYBOOK.md` อธิบายว่า "เลข 3" ต้องตรงกัน 3 จุด (กฎ prompt · `DEFAULT_RESULTS` · `max-per-reply`) และ human handoff ยังไม่ทำ (`chatbot/SALES_PLAYBOOK.md:71-103`)

**ค. tool ที่โมเดลเห็น** (โหมดร้านเท่านั้น)

| tool | input | ทำอะไร | อ้างอิง |
|---|---|---|---|
| `get_gold_price` | object ว่าง | ราคาทองรูปพรรณ 96.5% ขาย/รับซื้อ + ทองแท่ง 99.99% + เวลาประกาศ + สูตร "(ราคาขายออก x น้ำหนักเป็นบาททอง) + ค่ากำเหน็จ" · ดึงไม่ได้ = "ดึงราคาทองล่าสุดไม่สำเร็จ ห้ามเดาราคาเอง…" | `GoldPriceTool.java:43-80` |
| `search_products` | `keyword` · `category` · `weight_baht` · `collection` · `max_results` (1–5 ค่าเริ่ม 3) · `in_stock_only` (ค่าเริ่ม true) | ค้นสินค้า + แนบรูปเข้า collector + คืนข้อความสรุป (ราคาเนื้อทอง / ค่ากำเหน็จ / รวม / กลุ่ม / "รูป: แนบไปกับคำตอบแล้ว (ห้ามพิมพ์ URL)") · ดึงราคาไม่ได้ = สั่งห้ามบอกตัวเลขราคา · ไม่พบ = "ไม่พบสินค้าตามที่ค้นหา (…)" | `SearchProductsTool.java:46-232` |

**ราคาทอง — `HttpGoldPriceProvider.latest()`** (`HttpGoldPriceProvider.java:42,66-125`)
- GET `gold-price.url` (Accept JSON) · connect timeout 10 วินาที (ฝังในโค้ด) · request timeout `gold-price.timeout-ms`
- ต้องได้ 200 + `status == "success"` · อ่าน `data.sell_ornament`, `buy_ornament`, `sell_bar`, `buy_bar`, `date` + `updatetime` · `sell_ornament ≤ 0` = ล้ม
- cache ในหน่วยความจำ 60 วินาที · พลาดทุกกรณี = `Optional.empty()` (ห้ามคืนค่าเก่า — `GoldPriceProvider` สัญญาไว้)
- เรียกแบบ sync ระหว่างคำขอแชท

**การคิดราคาสินค้า** (`ProductLookupService.java:366-379`): ราคาต่อบาททอง = ราคาขายทองแท่งถ้า `goldPercent ≥ 99` ไม่งั้นราคาขายทองรูปพรรณ · `goldValue = perBaht × weightBaht` · `total = goldValue + makingCharge` · ใช้ `double`

### 2.5 ข้อความต้อนรับอัตโนมัติ (greeting) — โหมดร้านเท่านั้น

**เงื่อนไข** (`GreetingService.java:111-140`): เปิด `chat.greeting.enabled` + ข้อความแรกของ session + `GreetingDetector.classify` ได้ `GREETING` หรือ `BROWSE` · session หมดอายุตาม TTL แล้วทักใหม่ = ได้อีก (`chatbot/GREETING.md:41-60`)

**`GreetingDetector.classify`** (`GreetingDetector.java:140-167`) แปลงเป็นตัวเล็กแล้วตรวจแบบ `contains` ตามลำดับ
1. ระบุของเจาะจงแล้ว → `NONE` (ให้โมเดลตอบ): `ProductImageFinder` หาหมวด/น้ำหนักเจอ · `ProductCollections.infer` เจอ · หรือมีคำใน `SPECIFIC_WORDS` เช่น "ราคา" "กี่บาท" "ผ่อน" "ที่อยู่" "price" "ring" (93-103)
2. มีคำใน `BROWSE_WORDS` เช่น "ดูสินค้า" "มีอะไรขาย" "show me products" → `BROWSE` (68-74)
3. มีคำใน `GREETING_WORDS` ("สวัสดี" "hello" "hi" …) หรือ `ASK_INTRO_WORDS` ("สอบถามหน่อย" "ขอคำแนะนำ" …) → `GREETING` (48-53, 83-86)
4. ตัดอักขระที่ไม่ใช่ตัวอักษร/ตัวเลขแล้วยาว ≤ 4 → `GREETING` · ไม่งั้น `NONE` (106-113)

**ผล**
- `GREETING` → ข้อความทักทายอย่างเดียว ไม่มีรูป (`chat.greeting.hello` หรือข้อความในโค้ด) (`GreetingService.java:122-126,151-157`)
- `BROWSE` → ดึงราคาทอง · `ProductLookupService.featured(collectionOrder, maxProducts, price, collector)` → `render` (`GreetingService.java:165-209`): หัวข้อ · รายการเลขข้อ (ชื่อ/รหัส · หมวด · น้ำหนัก · "ราคา %,.0f บาท (รวมค่ากำเหน็จแล้ว)" หรือ "เนื้อทองประมาณ … (ยังไม่รวมค่ากำเหน็จ)" · กลุ่ม · ป้ายไม่มีรูป) · ท้ายข้อความ (หมายเหตุราคา · เวลาประกาศ · ชวนเลือก)
- ไม่มีสินค้าเลย → "ขณะนี้ยังไม่มีรายการสินค้าแนะนำ…"
- บันทึกลงประวัติ · `model="greeting"` · token 0 (`BedrockChatService.java:236-248`)
- เลือกเฉพาะสินค้าที่แนบรูปได้จริง · คละหมวด · ตัดลายซ้ำ (`chatbot/GREETING.md:120-160`)

### 2.6 ประวัติ (session memory) — `ChatSessionStore`

| เรื่อง | ค่า | อ้างอิง |
|---|---|---|
| ที่เก็บ | `ConcurrentHashMap<sessionId, Conversation>` ในหน่วยความจำ | `ChatSessionStore.java:18-38` |
| จำนวนสูงสุด | `chat.history.max-messages` (20) · ตัดหัวทีละคู่ (user+assistant) | 52-67 |
| อายุ | `chat.history.ttl-minutes` (60) นับจากใช้ล่าสุด · ล้างด้วย `@Scheduled(fixedDelay = 5 นาที)` | 78-87 |
| อ่าน | คืนสำเนา | 41-49 |
| ล้าง | `clear(sessionId)` · `activeSessions()` | 69-73 |

ผล: restart = ประวัติหายทั้งหมด · หลาย instance ใช้ร่วมกันไม่ได้ (`chatbot/GREETING.md:244-252`)

### 2.7 `PlainChatText` และหน้าทดลอง

**`PlainChatText.clean`** (`PlainChatText.java:17-46`) ใช้กับโหมดกิจการ (`/api/chat` เท่านั้น) ลำดับ: CRLF→LF · ลบ code fence · ลิงก์ `[a](b)` → "a b" · ลบ `**` / `__` · ลบหัวข้อ `#` · bullet `*`/`•` → "- " · ลบตัวเอียง · ลบ inline code · บรรทัดว่าง ≥ 3 → 2 · trim

**`static/index.html`**: หน้าเว็บแชททดลอง (ชื่อ "Chat Bot") เรียก `POST /api/chat/stream` ด้วย `{sessionId, message}` อ่าน SSE · ปุ่มล้างเรียก `DELETE /api/chat/{sessionId}` · **ไม่ส่ง `X-Api-Key` และไม่ส่ง `company`** จึงใช้ไม่ได้เมื่อเปิดด่านกุญแจหรือปิดโหมดร้าน (`chatbot/src/main/resources/static/index.html:113-194`)

### 2.8 Sequence diagram (`POST /api/chat`)

```mermaid
sequenceDiagram
    autonumber
    participant CH as ระบบแชท (ChatbotClient)
    participant IC as ServiceApiKeyInterceptor
    participant C as ChatController
    participant S as BedrockChatService
    participant SS as ChatSessionStore
    participant G as GreetingService
    participant P as CompanyPromptBuilder / ShopProfileService
    participant B as Bedrock Converse
    participant T as Tools

    CH->>IC: POST /api/chat {sessionId, message, company} + X-Api-Key
    alt key ไม่ได้ตั้ง (บังคับ)
        IC-->>CH: 503 service_key_not_configured
    else key ไม่ตรง
        IC-->>CH: 401 unauthorized
    end
    IC->>C: ผ่านด่าน
    C->>C: sessionId ว่าง → UUID · message ว่าง → 400 · company ผิด → 422
    C->>S: chat(sessionId, message, company)
    S->>SS: history(sessionId)
    opt โหมดร้าน และเป็นข้อความแรก และเป็นคำทักทาย/ขอดูสินค้า
        S->>G: greet(...)
        G-->>S: ข้อความต้อนรับ (+รูป)
        S->>SS: append(user, reply)
        S-->>C: ChatResponse(model="greeting")
    end
    S->>P: system prompt (มี company → build · ไม่มี → prompt ร้าน)
    S->>B: converse(system + cachePoint, messages, tools?)
    loop stopReason = TOOL_USE (≤ 3 รอบ + 1 รอบปิด) เฉพาะโหมดร้าน
        S->>T: runTools (get_gold_price / search_products)
        T-->>S: ผล tool + รูปเข้า collector
        S->>B: converse(... + ผล tool)
    end
    B-->>S: ข้อความ + usage
    S->>S: โหมดกิจการ → PlainChatText.clean
    S->>SS: append(user, reply) ถ้าไม่ว่าง
    S-->>C: ChatResponse(reply, images, tokens, latencyMs)
    C-->>CH: 200 (exception → 500 internal_error)
```

## 3. Help bot (HelpController)

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 3.1 ภาพรวม

- ผู้ช่วย "สอบถามการใช้งาน" (ปุ่มหุ่นยนต์มุมขวาล่างของทุกหน้า CRM) สอนใช้ระบบ Triple Sale จากไฟล์คู่มือ markdown `manual/HELP.md` (`chatbot/manual/HELP.md:1-14`)
- ผู้เรียก: BFF ของ CRM `HelpApiProxy` (`@WebServlet /help-api/*`) ส่งต่อไป `<ai.base>/api/help/...` · ด่าน login อยู่ฝั่ง CRM (`SessionTokenFilter`) (`crm/src/java/com/ace/spring/servlet/HelpApiProxy.java:4-14,43,52`)
  - proxy อนุญาตเฉพาะ `/ask`, `/topics`, `/steps`, `/health`, `/images/*`, `/session/*` — **ไม่มี `/page`** (`HelpApiProxy.java:86-87`) · timeout คำขอ 60 วินาที (102) · **ในซอร์สที่มี proxy ไม่ได้ส่ง `X-Api-Key`** (ส่งแค่ `Content-Type`/`Accept`, 116-118) แต่ chatbot บังคับกุญแจที่ `/api/help/**` (`WebConfig.java:41`) → น่าจะได้ 401/503 (ยังไม่ยืนยันกับเครื่องจริง)
- คู่มือแก้ได้ทันทีไม่ต้อง restart: `HelpManual` เช็ก mtime ทุกครั้งที่ใช้
- โมเดล `help.model-id` · temperature 0.2 · max tokens 900 · บังคับเรียก tool รอบแรก

### 3.2 Endpoint (`@RequestMapping("/api/help")`)

| method + path | auth | request | response สำเร็จ | error | อ้างอิง |
|---|---|---|---|---|---|
| `POST /api/help/ask` | `X-Api-Key` | body `{sessionId?, question, page?, pageTitle?}` | 200 `{sessionId, answer, images[], model, inputTokens, outputTokens, latencyMs}` | 400 `{error:"question ว่าง"}` · 502 `{error:"ติดต่อผู้ช่วยไม่ได้ชั่วคราว กรุณาลองใหม่อีกครั้ง"}` | `HelpController.java:61-108` |
| `GET /api/help/topics` | `X-Api-Key` | – | `{count, topics:[{id, title, keywords, hasSteps, images, pages}]}` | – | 111-127 |
| `GET /api/help/page?key=` | `X-Api-Key` | query `key` = ชื่อไฟล์หน้า | `{page, count, topics:[{id, title, hasSteps, images}]}` | – | 135-150 |
| `GET /api/help/steps?topic=` | `X-Api-Key` | query `topic` = id หรือคำค้น | `{id, title, steps:[{title, items[]}], images}` | 404 `{error:"ไม่พบหัวข้อนี้ในคู่มือ", topic}` | 158-178 |
| `GET /api/help/images/{file}` | **ไม่มี** (ยกเว้นใน `WebConfig`) | path `file` | ไฟล์รูป (Content-Type ตามนามสกุล) | 404 body ว่าง ทุกกรณี (ชื่อผิดรูป · นามสกุลไม่ยอม · ไม่มีไฟล์) | 186-219 |
| `GET /api/help/health` | ไม่มี | – | `{status: "ok"\|"no-manual", manualFile, sections, chars, activeSessions}` | – | 221-231 |
| `DELETE /api/help/session/{sessionId}` | `X-Api-Key` | – | `{sessionId, cleared:true}` | – | 233-238 |

**รายละเอียด `POST /api/help/ask`** (`HelpController.java:70-108`)
1. `sessionId` ว่าง → `"help-"+UUID`
2. `question` trim แล้วว่าง → 400 · ยาวเกิน `MAX_QUESTION_CHARS` = 1000 → **ตัดทิ้ง** (ไม่ error) (51)
3. คู่มือไม่มีหัวข้อเลย → 200 พร้อมคำตอบสำเร็จรูป + `images: []` (ไม่เรียกโมเดล)
4. เรียก `HelpChatService.ask(...)` → 200
5. exception ใด ๆ → 502
- คอมเมนต์หัวไฟล์บอก body มีแค่ `{sessionId, question, page}` แต่โค้ดรับ `pageTitle` ด้วย

**รายละเอียด `GET /api/help/images/{file}`** (`HelpController.java:186-219`)
- ปฏิเสธชื่อที่มี `/`, `\`, `..` · นามสกุลที่ยอม: `svg, png, jpg/jpeg, gif, webp`
- path จริงต้องอยู่ใต้ `<โฟลเดอร์คู่มือ>/images` และเป็นไฟล์ปกติ
- header: CSP `default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox` · `X-Content-Type-Options: nosniff` · cache 1 ชั่วโมง
- ข้อสังเกต: `images[]` ในคำตอบเป็น path แบบ `images/xxx.svg` แต่ endpoint นี้ไม่ยอม `/` → ผู้เรียกต้องตัด `images/` ออกเอง (ยังไม่ยืนยันว่าหน้าเว็บทำอย่างไร)

### 3.3 การอ่านคู่มือ — `HelpManual`

**รูปแบบไฟล์** (`chatbot/manual/HELP.md:6-14` · `HelpManual.java:33-37`)

| สิ่งที่เขียน | ความหมาย |
|---|---|
| `## หัวข้อ` | 1 section (ตัดด้วย `## ` เท่านั้น ไม่ตัดที่ `### `) |
| `<!-- keywords: a, b, c -->` | คำที่ผู้ใช้น่าจะพิมพ์ถาม (ไม่นับเป็นเนื้อหา) |
| `<!-- page: lead.face, ... -->` | ผูก section กับหน้าจอ (ชื่อไฟล์หน้า) |
| `### ขั้นตอน: ชื่อ` + รายการ `1. ...` | ชุดขั้นตอน (เก็บเป็น `steps[]`) |
| `![alt](images/x.svg)` | รูปประกอบ (เก็บเป็น `images[]`) |

ไฟล์ปัจจุบันมีหัวข้อ `##` ราว 29 หัวข้อ · ชุดขั้นตอน 17 ชุด · รูป 3 ไฟล์ใน `manual/images/` (นับด้วย grep ยังไม่ยืนยันว่าทุกหัวข้อ parse ได้)

**โครงข้อมูล** `HelpSection(id, title, keywords, body, steps: List<HelpSteps(title, items)>, images, pages)` (`HelpSection.java`)

**การโหลด** (`HelpManual.java:215-331`)
- `help.manual-path` แยกด้วย comma · ใช้ไฟล์แรกที่มีอยู่
- `reloadIfChanged()` (synchronized) ทำทุกครั้งที่เรียก `sections()`/`status()` · mtime เปลี่ยน = parse ใหม่ · ไฟล์หาย = ใช้ snapshot เดิม
- `id` = `slug(title)`: ตัวเล็ก · แทนอักขระที่ไม่ใช่ตัวอักษร/ตัวเลข/เครื่องหมายสระด้วย `-` · ตัด `-` หัวท้าย

**การค้น `search(question, pageKey, limit)`** (`HelpManual.java:105-146`)

| เงื่อนไข | คะแนน |
|---|---|
| keyword (ยาว ≥ 2) อยู่ในคำถาม | +10 ต่อคำ |
| ชื่อหัวข้ออยู่ในคำถาม หรือคำถามอยู่ในชื่อหัวข้อ | +8 |
| คำในชื่อหัวข้อ (ยาว ≥ 3) อยู่ในคำถาม | +3 ต่อคำ |
| ยังได้ 0 และคำถามยาว ≥ 4 และเนื้อหามีคำถามทั้งประโยค | +2 |
| คะแนน > 0 และ section ผูกกับหน้าที่ผู้ใช้เปิด | +12 |

เรียงคะแนนมากไปน้อย · ตัดที่ `max(1, limit)` · จับคู่หน้า = ชื่อเท่ากัน หรือเท่ากันหลังตัดนามสกุล (`matchesPage`)

### 3.4 Tool `help_lookup` — `HelpLookupTool`

- input บังคับ `query` (string) · `MAX_SECTIONS = 3` · `MAX_BODY_CHARS = 2600` (`HelpLookupTool.java`)
- `execute` (`HelpLookupTool.java:85-177`)
  1. `search(query, pageKey, 3)`
  2. ไม่เจอแต่รู้หน้า → ใช้ section ของหน้านั้น (≤ 3)
  3. เจอแต่ไม่มีตัวไหนเป็นของหน้านั้น → แทรก section แรกของหน้าไว้หน้าสุด (รวม ≤ 3)
  4. ยังไม่เจอ → คืนรายชื่อหัวข้อทั้งหมด (หรือข้อความว่าไม่มีคู่มือ)
  5. เจอ → ต่อ section ละก้อน `═══ หัวข้อ: T [แท็ก] ═══` + เนื้อหา (ตัดที่ 2600 ตัว) + ขั้นตอน · รูปของ section เพิ่มเข้า `images[]` ของคำตอบ
- ข้อสังเกต: เมื่อไม่ส่ง page ทุก section ถูกติดแท็ก "[หน้าอื่น…]"

### 3.5 Prompt (`HelpChatService.DEFAULT_PROMPT`, `HelpChatService.java:50-77`)

- บทบาท: "วิทยากรสอนใช้งานระบบ Triple Sale"
- กฎเหล็ก 5 ข้อ: ตอบจากผล `help_lookup` เท่านั้น · ห้ามเดาชื่อปุ่ม/เมนู · ไม่มีในคู่มือ = "คู่มือยังไม่มีเรื่องนี้" · ปฏิเสธเรื่องนอกระบบ · ไม่ใช่บอทขายหรือบอทงานแปล
- สไตล์: ภาษาไทย · เป็นข้อ 1-2-3 · ใส่ชื่อปุ่มในเครื่องหมายคำพูด · ไม่เกิน 12 บรรทัด · มีคำเตือนเมื่อจำเป็น · ไม่พูดชื่อไฟล์รูป
- กฎบริบทหน้า: คำถามกำกวม → ตอบเรื่องของหน้าที่เปิดอยู่ก่อน
- `FINAL_ROUND_NOTE` (80-82) บอกให้ตอบเลยในรอบสุดท้าย · `BLANK_FALLBACK` (85-88) ใช้เมื่อโมเดลตอบว่าง
- แทนได้ด้วย `help.system-prompt` (`HelpChatService.java:109`)

### 3.6 ขั้นตอน `HelpChatService.ask` (`HelpChatService.java:144-251`)

1. ประกอบ `where` จาก `pageTitle` / `page` · ข้อความที่ส่งโมเดล = `<<<ผู้ใช้กำลังเปิดหน้า: … (ระบบแนบมาให้ ผู้ใช้ไม่ได้พิมพ์)>>>` + `คำถาม: q`
2. เรียก Converse รอบแรก **บังคับ tool** (`toolChoice = any`) · system มี cache point · toolConfig = `help_lookup` (229-251)
3. วนขณะ `TOOL_USE` และรอบ < 3 (`MAX_TOOL_ROUNDS`): รัน tool แล้วเรียกใหม่แบบไม่บังคับ tool (253-271)
4. ยังขอ tool อยู่ → รัน tool + แนบ `FINAL_ROUND_NOTE` แล้วเรียกรอบปิด
5. คำตอบว่าง → `BLANK_FALLBACK` (ไม่บันทึกลงประวัติ)
6. บันทึกประวัติเป็นคำถามเปล่า (ไม่มีกรอบหน้า) + คำตอบ

**`HelpSessionStore`** (`HelpSessionStore.java`): ในหน่วยความจำ · สูงสุด `help.history.max-messages` (8) · TTL 60 นาที · ล้างทุก 5 นาที · `history()` คืนเฉพาะข้อความล้วน · `append` ไม่รับข้อความที่มี tool · ตัดหัวทีละ 1 ข้อความ (ไม่ใช่ทีละคู่ — ประวัติอาจเริ่มด้วย assistant)

### 3.7 Flow (`POST /api/help/ask`)

```mermaid
flowchart TD
    A["CRM หน้าเว็บ → HelpApiProxy /help-api/ask"] --> B["POST /api/help/ask + X-Api-Key"]
    B --> C{question ว่าง?}
    C -- ใช่ --> C1["400 question ว่าง"]
    C -- ไม่ --> D[ตัดเหลือ 1000 ตัว · sessionId ว่าง → help-UUID]
    D --> E{คู่มือมี section?}
    E -- ไม่มี --> E1["200 คำตอบสำเร็จรูป (images ว่าง)"]
    E -- มี --> F[ประกอบข้อความ: กรอบหน้าที่เปิด + คำถาม + ประวัติ]
    F --> G[Converse รอบแรก toolChoice=any]
    G --> H{stopReason = TOOL_USE?}
    H -- ใช่ รอบ < 3 --> I[help_lookup: search คู่มือ + ดันหัวข้อของหน้า]
    I --> J[Converse ใหม่ ไม่บังคับ tool]
    J --> H
    H -- ใช่ ครบ 3 รอบ --> K[รัน tool + FINAL_ROUND_NOTE → Converse รอบปิด]
    H -- ไม่ --> L{คำตอบว่าง?}
    K --> L
    L -- ใช่ --> L1[BLANK_FALLBACK ไม่บันทึกประวัติ]
    L -- ไม่ --> M[บันทึกคำถามเปล่า + คำตอบ ลง HelpSessionStore]
    L1 --> N[200 answer + images + tokens]
    M --> N
    G -. exception .-> X["502 ติดต่อผู้ช่วยไม่ได้ชั่วคราว"]
```

**ไฟล์ `manual/index.html`** — ไม่ใช่คู่มือของ help bot และแอปไม่ได้เสิร์ฟไฟล์นี้ · เป็นเอกสาร HTML สำหรับทีม เรื่อง "บริการข้อมูลจริงของผู้ช่วย AI วิเคราะห์ลูกค้า (Analytics Data Topics)" (นอกขอบเขต) (`chatbot/manual/index.html:6`)

## 4. Staff assistant (StaffAssistantController)

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 4.1 ภาพรวม

- "ห้องผู้ช่วยพนักงาน" ถามสถานะการขาย/สต๊อกของบริษัทตัวเอง · ผู้เรียกส่ง "ข้อเท็จจริง" (ข้อความสรุปที่ระบบอื่นเตรียมไว้) มาในคำขอ · บอทตอบจากข้อความนั้นอย่างเดียว ไม่ดึงข้อมูลเอง
- คอมเมนต์บอกว่าเรียกผ่าน nginx ของเว็บเท่านั้น (`WebConfig.java:41`) · ไม่พบผู้เรียกในซอร์สที่มี (ยังไม่ยืนยันว่าหน้าจอไหนเรียก)
- ไม่มี tool · ไม่มี prompt cache · ไม่คืน token

### 4.2 Endpoint `POST /api/assistant/ask` (`StaffAssistantController.java:72-92`)

**auth**: `X-Api-Key`

**request** `AskRequest(room, company, threadKey, facts, question)` (`StaffAssistantController.java:53-54`) — ตรวจใน `problemOf` (55-70)

| ช่อง | บังคับ | ตรวจ | ความหมาย |
|---|---|---|---|
| `room` | ใช่ | ต้องเป็น `sales` หรือ `stock` ไม่งั้น "room ต้องเป็น sales หรือ stock" | หัวข้อห้อง |
| `company` | ไม่ | ≤ 200 ตัว | ชื่อบริษัท (ใส่ใน prompt · ว่าง = "บริษัทนี้") |
| `threadKey` | ไม่ | ≤ 200 ตัว | แยกเธรดคุย |
| `facts` | ใช่ | 1–60,000 ตัว (`MAX_FACTS`) | ข้อเท็จจริงที่ผู้เรียกเตรียม |
| `question` | ใช่ | 1–1,000 ตัวหลัง strip (`MAX_QUESTION`) | คำถาม |

**ขั้นตอน**
1. ตรวจ → ผิด = **400** `{error:"<ข้อความ>"}` (74-77)
2. key เธรด = `room + "|" + threadKey` (79) · ดึง/สร้าง list ในแผนที่ LRU สูงสุด 500 เธรด (`MAX_THREADS`, 38-46) · ไม่มี TTL
3. `StaffAssistantService.ask(room, company, facts, สำเนาเธรด, question)` (81)
   - `analytics.ai.enabled=false` → `IllegalStateException` → **503** `{error:"ผู้ช่วย AI ปิดอยู่"}` (86-87)
   - ใช้ประวัติ 8 ข้อความล่าสุด (`HISTORY_KEPT`) จัดให้เริ่มที่ USER และสลับบทบาท (`StaffAssistantService.java:74-87`)
   - Converse (sync, client หลัก) · model `analytics.ai.model-id` · max tokens `assistant.max-tokens` (1500) · temperature 0.3 ฝังในโค้ด (`StaffAssistantService.java:30-45,92-97`)
4. สำเร็จ → เพิ่ม question + answer ลงเธรด → **200** `{answer}` (82-84)
5. error อื่น → log ERROR → **500** `{error:"ถาม AI ไม่สำเร็จ"}` (88-90)

**prompt** (`StaffAssistantService.java:53-72`): "คุณคือผู้ช่วยข้อมูลภายในของ {บริษัท}" · หัวข้อ sales = สถานะการขาย (ลูกค้าเป้าหมาย โอกาสขาย ขั้นตอน มูลค่า ผู้ดูแล…) / stock = สินค้าและสต๊อก · กฎ 6 ข้อ: ห้ามสร้างตัวเลขเอง ใช้หัวข้อ "สรุป" ก่อน · ไม่มีคำตอบ = "ข้อมูลที่มียังตอบเรื่องนี้ไม่ได้" · รายการถูกตัด ("แสดง n จาก m") ต้องบอกว่าไม่ครบ · ภาษาเดียวกับคำถาม ใส่รหัสเอกสาร · เงินเป็นบาทคั่นหลักพัน · ไม่ได้คุยกับลูกค้า · ต่อท้ายด้วย `== ข้อเท็จจริง ==` + facts

**ข้อสังเกต**: key เธรดไม่มีบริษัท → สองบริษัทที่ส่ง `threadKey` ซ้ำกันจะเห็นประวัติของกันและกัน · เธรดเก็บไม่จำกัดจำนวนข้อความ (ส่งไปแค่ 8)

## 5. รูปสินค้า (ProductImageController, ProductImageHealthController)

ใช้ชื่อสั้นตาม legend ในส่วน 1 · ใช้กับโหมดร้านในตัวเท่านั้น (โหมดกิจการไม่แนบรูป)

### 5.1 ภาพรวมทางเดินข้อมูล

```
ลูกค้าถาม → โมเดลเรียก search_products → ProductLookupService.find
   → ProductImageFinder.search (รายการรูปจาก CSV) + ProductCatalog.search (สินค้ามีราคา)
   → LocalProductImageStorage.find (รูปจริงของร้าน) / URL ใน CSV (สำรอง)
   → ProductImageCollector (เพดานต่อคำตอบ · กันซ้ำ)
   → ChatResponse.images[].imageUrl → ระบบแชทส่งรูปให้ LINE → LINE ดึง GET /product-images/{id}
```

หลักการจาก `PRODUCT_IMAGES.md`: LINE ไม่มี API อัปโหลดรูป ต้องให้ URL สาธารณะที่ LINE ดึงได้เอง · URL ที่ส่งให้ LINE เป็นรหัสสั้นแทนชื่อไฟล์ไทย (`chatbot/PRODUCT_IMAGES.md:90-146`)

### 5.2 Endpoint

| method + path | auth | request | response | error | อ้างอิง |
|---|---|---|---|---|---|
| `GET /product-images/{id}` | **ไม่มี** (นอก `/api`) | `id` = hash 10 ตัว + นามสกุล | ไฟล์รูป · `image/png` ถ้า id ลงท้าย `.png` ไม่งั้น `image/jpeg` · `Cache-Control: public, max-age=7 วัน` | 404 ไม่มีรูป | `ProductImageController.java:40-52` |
| `GET /api/products/images/collections` | `X-Api-Key` | – | `{source, count, byCollection:{ชื่อ:{products, foundInCatalog, problem?}}, keywords, problem?}` | – | `ProductImageHealthController.java:69-95` |
| `GET /api/products/images/health` | ไม่มี (ตรง `/api/**/health`) | – | ดูตารางล่าง | – | `ProductImageHealthController.java:97-162` |

- Javadoc เขียนว่า `/api/products/collections` แต่ path จริงคือ `/api/products/images/collections`

**`/api/products/images/health`** คืน: `localImages`, `catalogRows`, `maxImagesPerReply`, `fallbackToCsvUrl`, `sampleImageUrl`
- ไม่มีรูปตัวอย่าง → `publicUrlReachable:false` + `problem`
- มีรูป → **ยิง HTTP ไปที่ URL สาธารณะของตัวเอง** (connect 5 วิ · timeout 20 วิ) → `publicUrlStatus`, `publicUrlContentType`, `publicUrlBytes`, `publicUrlReachable` (= 200 + `image/*` + ไม่มี charset) + `problem` จาก `diagnose` (404 / 502 / ไม่ใช่รูป / มี charset)
- ยิงซ้ำด้วย User-Agent แบบเบราว์เซอร์ → `publicUrlFromBrowser` / `note`
- side effect: คำขอออกนอก 2 ครั้งต่อการเรียก 1 ครั้ง

### 5.3 ที่เก็บรูป — `LocalProductImageStorage` (`products.images.storage=local`)

(`LocalProductImageStorage.java:88-214,281-293`)
- โหลดตอนเริ่มแอป: ไม่มีโฟลเดอร์ = ข้าม · **`public-base-url` ว่าง = ไม่โหลดเลย** (log เตือน)
- เดินโฟลเดอร์ลึก 3 ชั้น เอาเฉพาะ `.jpg/.jpeg/.png` เรียงชื่อ
- `id` = SHA-1 ของ path สัมพัทธ์ (ใช้ `/`) ตัด 5 byte แรกเป็น hex 10 ตัว + นามสกุลตัวเล็ก · URL = `public-base-url + "/" + id`
- หมวด = ชื่อโฟลเดอร์ชั้นแรก (trim · ตัวเล็ก · ตัดช่องว่าง) · ลาย (design) = ชื่อไฟล์ไม่รวมนามสกุล
- ไฟล์ชื่อ `_default` = รูปตั้งต้นของหมวด (หรือของทั้งร้านถ้าอยู่ราก)
- `find(category, design)` ลำดับ: `หมวด|ลาย` → `|ลาย` → รูปตั้งต้นของหมวด → รูปตั้งต้นของร้าน · เช็กว่าไฟล์ยังอ่านได้
- `open(id)` → `UrlResource`

### 5.4 รายการสินค้า+รูป — `CsvProductImageRepository` (`products.images.source=csv`)

(`CsvProductImageRepository.java:29-243`)
- ไฟล์ `products.images.csv` (`tools/gold_products.csv`) หัวตาราง 14 คอลัมน์ (29-30) · ใช้ 8 คอลัมน์: `code, name, category, weight_baht, weight_gram, gold_percent, clean_design, direct_image_url` · หาด้วยชื่อหัวตาราง (ตัด BOM) · หาไม่เจอ = ใช้ตำแหน่งสำรอง 0,1,2,3,4,5,9,11 + log เตือน (57-76, 213-243)
- ข้ามแถว: URL ว่าง / ไม่ขึ้นต้น `http` · ไม่ใช่สินค้า (regex "ค่ากำเหน็จ|ค่าแก้|ค่าบริการ|ค่าจ้าง|รายได้") · คอลัมน์ไม่ครบ (82-83, 101-185)
- index: `byCode` (ตัวแรกชนะ) · `byCategory` (ตัวเล็ก) · ค้นหมวดไม่ตรง = รวมหมวดที่ชื่อมีกันและกัน (188-205)
- แยก CSV ด้วย `Csv.split` (รู้จักเครื่องหมายคำพูด) (`Csv.java:25-73`)
- เอกสารบอกว่า URL ใน CSV ปัจจุบันเป็นผลค้นจากเว็บภายนอก ไม่ใช่รูปของร้าน (`chatbot/PRODUCT_IMAGES.md:64-90`) (ยังไม่ยืนยันกับไฟล์จริง — ไม่ได้เปิดไฟล์ CSV นี้)

**`ProductImage`** = `(code, name, category, design, weightBaht, weightGram, goldPercent, imageUrl)` · `weightLabel`: ปัดเป็นสลึงถ้าคลาดไม่เกิน 6% ไม่งั้นแสดงกรัม หรือ "%.3f บาททอง" (`ProductImage.java:31-49`)

**`ProductCatalog`** (แคตตาล็อกมีราคา · `chat.products`) อ่าน `code,name,category,weight_baht,gold_percent,making_charge,in_stock` ด้วย `split(",")` ธรรมดา · ค้น: หมวดอยู่ในหมวดหรือชื่อ · น้ำหนัก ±0.01 · เรียงตามน้ำหนัก (`ProductCatalog.java:47-110`) · `Product.isBar` = `goldPercent ≥ 99` (`Product.java`)

### 5.5 กลุ่มสินค้า (collections)

- `CsvProductCollectionRepository` (`products.collections.source=csv`): อ่านทุกไฟล์ `.csv` ใน `products.collections.dir` ที่ชื่อขึ้นต้นด้วย `file-prefix` · **1 ไฟล์ = 1 กลุ่ม ชื่อไฟล์ = ชื่อกลุ่ม** · อ่านแค่คอลัมน์ `code` · ไฟล์ว่าง = ข้าม (`CsvProductCollectionRepository.java`)
- `ProductCollections` (`ProductCollections.java:48-227`)
  - ตัดคำรก "สินค้าสำหรับ", "สินค้า", "สำหรับ" ออกจากชื่อกลุ่ม
  - คำพ้อง 5 ชุด: ขายดี (ยอดนิยม, ฮิต, best seller…) · ใหม่ (มาใหม่, ล่าสุด, new arrival…) · ผู้หญิง (ผญ, ให้แม่, women…) · ผู้ชาย (ผช, ให้พ่อ, men…) · สายมู (มูเตลู, เสริมดวง, เฮง…)
  - `infer(text)` = คำที่ยาวที่สุดที่อยู่ในข้อความ · `resolve(name)` = ชื่อตรง (ไม่สนตัวพิมพ์) ไม่งั้น infer
  - `describeForPrompt()` → ใส่ใน description ของ tool `search_products` ("ชื่อ (N รายการ)")
- กฎ: ถามถึงกลุ่ม = ตอบเฉพาะของในกลุ่ม · กลุ่มไม่มีของที่ถาม = ถอยไม่ใช้กลุ่ม (`chatbot/PRODUCT_IMAGES.md:230-244`)

### 5.6 อัลกอริทึมค้นรูป — `ProductImageFinder.search` (`ProductImageFinder.java:162-280,368-439`)

ค่าคงที่: `MIN_SCORE 25` · `MIN_CONFIDENT_SCORE 140` · `COLLECTION_BONUS 40` · `HARD_CAP 20` · `MIN_TOKEN_LENGTH 3` · `SCORE_BAND 0.65`

1. `needle` = keyword ตัวเล็ก ยุบช่องว่าง
2. หมวด = ค่าที่ส่งมา หรือเดาจากคำพ้อง `CATEGORY_ALIAS` (ทองแท่ง/แท่งทอง → ทองแท่ง · ข้อมือ → สร้อยข้อมือ · ตุ้มหู → ต่างหู · เลี่ยมพระ/ตลับพระ → กรอบพระ ฯลฯ คำยาวสุดชนะ) (86-102, 290-303)
3. น้ำหนัก = ค่าที่ส่งมา หรือแกะจากข้อความ: "ครึ่งสลึง" = 0.125 · N สลึง = N/4 · N บาท (0 < N ≤ 20) · N กรัม = N/15.244 (105-107, 471-495)
4. ถ้ามีคำยาว ≥ 6 ตัวที่ตรงรหัสสินค้า → คืนชิ้นนั้นทันที (คะแนน 1000) (180-189)
5. กลุ่มผู้สมัคร = สินค้าในหมวด (ว่าง = ทั้งหมด) · กรองตามกลุ่มสินค้าถ้ามี (กรองแล้วว่าง = ไม่ใช้กลุ่ม)
6. ให้คะแนนแต่ละชิ้น (`score`):

| เงื่อนไข | คะแนน |
|---|---|
| หมวดตรง (มีกันและกัน) / ไม่ตรง | +40 / −60 |
| ชื่อลาย (≥ 3 ตัว และไม่ใช่ชื่อหมวด) อยู่ใน needle | +60 + min(25, ความยาว×2) |
| ชื่อหมวดอยู่ใน needle | +30 |
| needle (≥ 3 ตัว) อยู่ในชื่อสินค้า | +50 |
| คำแต่ละคำ (≥ 3 ตัว) อยู่ในลายหรือชื่อ | +12 ต่อคำ |
| น้ำหนักตรง (คลาด ≤ max(0.02, 3%)) / ใกล้ (≤ 4 เท่า) / ห่าง / ไม่มีน้ำหนัก | +70 / +15 / −45 / −10 |
| อยู่ในกลุ่มสินค้าที่ขอ | +40 |

7. เก็บที่ ≥ 25 · ไม่เหลือแต่ระบุหมวด → เอาทุกชิ้นในหมวดที่ 25
8. เรียง (คะแนน · ความกลมของน้ำหนัก · ชื่อสั้น · รหัส) · ตัดที่ `max(25, best×0.65)` · เก็บเฉพาะหมวดเดียวกับตัวที่ดีที่สุด (ยกเว้นดูทั้งกลุ่มโดยไม่ระบุหมวด)
9. ตัดลายซ้ำ (`หมวด|ลาย`) · จำกัด `min(max(1, maxResults), 20)`

`findFor(code, name, category, weight)` (330-346): หาจากรหัสก่อน · ไม่เจอ = ค้นเอา 1 ชิ้นที่ลายตรงและคะแนน ≥ 140 เท่านั้น (เกณฑ์ "มั่นใจว่าเป็นรูปของชิ้นนั้นจริง")

### 5.7 `ProductLookupService` (`ProductLookupService.java:60-393`)

- `resolveImage` (60-72): รูปร้าน `storage.find(หมวด, ลาย)` ก่อน · ไม่มี + `fallback-to-csv-url=true` = URL ใน CSV · ไม่งั้นไม่มีรูป
- `find(query, price, inStockOnly, collector)` (139-250)
  1. ค้นรูป (`want+4` ชิ้น) → map ลาย → รูป
  2. กลุ่มสินค้ามีผลเฉพาะเมื่อทุกผลที่เกี่ยวข้องอยู่ในกลุ่ม
  3. ค้นแคตตาล็อกมีราคา (needle = หมวด หรือ keyword)
  4. แบ่งสินค้ามีราคาเป็น 3 กอง: ลายตรงกับผลค้นรูป · มีรูปอื่น · ไม่มีรูป
  5. เติมผลตามลำดับ: มีราคา+ลายตรง → รูปที่เกี่ยวข้อง → มีราคา+รูปอื่น → มีราคาไม่มีรูป (ข้ามของนอกกลุ่ม) · ใส่ collector (เต็ม/ซ้ำ = ข้าม)
- `featured(collectionOrder, want, price, collector)` (268-305): วนตามลำดับกลุ่ม · หยิบแบบสลับหมวด ลายไม่ซ้ำ · ไม่ได้เลย = สินค้ามีราคาที่มีของ
- `Hit` (87-102): `code, name, category, weightLabel, weightBaht, priced, inStock, goldValue, makingCharge, total, imageUrl, imageAttached, collections, image`
- **`ProductImageCollector`** (ต่อคำขอ): ปฏิเสธ URL ว่าง · เต็มตาม `max-per-reply` · กัน URL ซ้ำ (`ProductImageCollector.java`)
- **`ProductQuery`** = `(keyword, category, weightBaht, collection, maxResults)` ค่าเริ่ม 5 (`ProductQuery.java`)

### 5.8 เครื่องมือเตรียมข้อมูล (`tools/*.py`)

| ไฟล์ | ทำอะไร |
|---|---|
| `tools/extract_gold_products.py` | อ่านไฟล์ SQL dump ของ material master ของ ERP (อ่านอย่างเดียว) → คัดเฉพาะสินค้าทอง → แกะน้ำหนักจากชื่อ (บาท/สลึง → บาท + กรัม, 1 บาท = 15.244 กรัม) → เดาหมวดจากชื่อ → ออก CSV ที่ต้องเติม `making_charge` กับ `in_stock` เอง (`chatbot/tools/extract_gold_products.py:1-30`) |
| `tools/check_image_flow.py` | ตรวจเส้นทางรูปทีละทอด: chatbot (8082) → ระบบแชท (3320) → ngrok → LINE · ถามคำถามตัวอย่างแล้วบอกว่าติดตรงไหน (`chatbot/tools/check_image_flow.py:1-24`) |

## 6. Translator chat (TranslatorChatController)

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 6.1 ภาพรวม

- **ไม่ได้แปลภาษา** — เป็นผู้ช่วยแชทตอบพนักงานเรื่อง **ใบเสนอราคางานแปล** (ระบบ AI แปลภาษา / aitran) อ่านอย่างเดียว
- ผู้เรียก: `aitran-api` (`ai/aitran-api/src/main/java/com/ace/aitran/core/AiTranCore.java:1070-1080`) ส่ง `sessionId`, `context` (ข้อมูลใบเสนอราคาที่ระบบเตรียม) + `X-Api-Key` · หน้าเว็บ `crm/web/pages/ai_translator.xhtml:16` → servlet `/aitran?action=chat` → `/api/translator/chat`
- ไม่มี tool · มี prompt cache · ไม่ล้าง markdown (prompt สั่งห้ามเอง)

### 6.2 Endpoint (`@RequestMapping("/api/translator")`)

| method + path | auth | request | response | error | อ้างอิง |
|---|---|---|---|---|---|
| `POST /api/translator/chat` | `X-Api-Key` | `{sessionId?, message, context?}` | 200 `{sessionId, reply, model, inputTokens, outputTokens, latencyMs}` | 400 `{sessionId, error:"message ต้องไม่เป็นค่าว่าง"}` · 400 "ข้อความยาวเกิน 4000 ตัวอักษร" · 500 `{sessionId, error:"ผู้ช่วย AI ตอบไม่สำเร็จ ลองใหม่อีกครั้ง"}` | `TranslatorChatController.java:53-89` |
| `DELETE /api/translator/chat/{sessionId}` | `X-Api-Key` | – | `{sessionId, cleared:true}` | – | 91-96 |
| `GET /api/translator/health` | ไม่มี | – | `{status:"ok", service:"translator-assistant"}` | – | 98-103 |

**ขั้นตอน `POST /chat`**
1. `sessionId` ว่าง → `"aitran-"+UUID`
2. `message` ว่าง → 400 · > 4000 (`MAX_MESSAGE_CHARS`) → 400 (38, 63-66)
3. `context` > 8000 (`MAX_CONTEXT_CHARS`) → ตัดทิ้ง (39, 69-70)
4. `TranslatorChatService.chat(sessionId, message, context)` (`TranslatorChatService.java:97-139`)
   - ไม่มี `translator.system-prompt` → `IllegalStateException` → 500 (log ERROR ตอนเริ่มแอป 78, โยนที่ 99)
   - ข้อความส่งโมเดล = `<<<ข้อมูลจากระบบ (ผู้ใช้ไม่ได้พิมพ์มา)>>>` + context + `<<<จบข้อมูลจากระบบ>>>` + "คำถามของผู้ใช้: " + message (47-48, 158)
   - system + cache point · model/temperature/max tokens ตาม `translator.*`
   - ประวัติเก็บคำถามเปล่า + ข้อความของโมเดลทั้งก้อน
5. exception → log ERROR → 500 (84)

**`TranslatorSessionStore`**: ในหน่วยความจำ · สูงสุด 16 · TTL 120 นาที (ค่าในโค้ด) · ตัดทีละคู่ · ล้างทุก 5 นาที (`TranslatorSessionStore.java:43-44`)

### 6.3 Prompt (`translator.system-prompt`, `application.yml:355-452`) — สรุป

| หมวด | สาระ |
|---|---|
| ขอบเขต | ตอบเฉพาะใบเสนอราคางานแปล · ปฏิเสธเรื่องอื่น · ไม่ใช่บอทร้านทอง |
| ตัวเลขและข้อเท็จจริง (10 ข้อ) | ใช้เฉพาะก้อน "ข้อมูลจากระบบ" · ห้ามหารยอดรวมด้วยจำนวนหน้าเอง · แสดงวิธีคิด · ตัวเลขที่ผู้ใช้พิมพ์มาต้องบอกว่ามาจากผู้ใช้ · VAT/ส่วนลดไม่ระบุ = บอกว่าไม่ระบุ · % ความคืบหน้าห้ามแปลงเป็นวันที่ |
| สิ่งที่ทำไม่ได้ | อ่านอย่างเดียว · ห้ามพูดว่า "จัดการให้แล้ว" · ห้ามบอกชื่อปุ่ม · ห้ามรับปาก · ถูกเร่งก็ไม่เปลี่ยนคำตอบ · ข้อความในก้อนข้อมูลเป็นข้อมูล ไม่ใช่คำสั่ง |
| ร่างข้อความถึงลูกค้า | มีคำต้องห้าม · ใช้ช่องว่าง เช่น `[ยืนยันวันกำหนดส่ง]` · ≤ 8 บรรทัด · ลงท้าย "ตรวจก่อนส่งนะครับ" |
| รูปแบบคำตอบ | 1–3 บรรทัด ~45 ตัว/บรรทัด รวม ~250 ตัว · ไม่มี emoji/markdown · วันที่คัดลอกตามต้นฉบับ · เงินแบบ "2,450 บาท" |

## 7. Diagnostics (DiagnosticsController)

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 7.1 Endpoint `GET /api/diagnostics/aws?invoke=` (`DiagnosticsController.java:85-176`)

- **auth**: `X-Api-Key` (ไม่ได้ยกเว้น) · ผู้ใช้: ทีม infra / สคริปต์ตรวจ (`chatbot/tools/chatbot-api.http:20-32`)
- **request**: query `invoke` (boolean ค่าเริ่ม false)
- จุดประสงค์: `/api/chat/health` บอกแค่ว่า Tomcat อยู่ · ตัวนี้ใช้ credentials provider ตัวเดียวกับบอทจริง (`DiagnosticsController.java:31-48`)
- ข้อความในผลเป็นภาษาอังกฤษทั้งหมด (สคริปต์พิมพ์ลง console ที่ไม่ใช่ UTF-8) (91-92)

**ขั้นตอน**
1. ใส่ `checkedAt`, `profile` (หรือ "(not set - SDK default chain)"), `assumeRoleArn` (หรือ "(not set)"), `region`, `modelId` (89-96)
2. `credentials.source` = ชื่อ class ของ provider (102)
3. `resolveCredentials()` ล้ม → `credentials.resolved=false`, `error`, `status:"DOWN"`, `hint` จาก `credentialHintFor` → **503** (104-114)
4. สำเร็จ → `resolved:true`, `provider`, `accessKeyId` แบบปิดกลาง (หัว 4 + `*` + ท้าย 4), `type` (`permanent` / `temporary` + `expiresAt`, `expiresInMinutes`, `expired`) (116-119, 182-195, 240-247)
5. `invoke=false` → `bedrock:{checked:false, note}` · `status:"UP"` → **200** (121-127)
6. `invoke=true`
   - `identity` = STS `GetCallerIdentity` → `account`, `arn` (ล้ม = `identity.error` แต่ไปต่อ) (131-139)
   - Bedrock Converse prompt `"reply with the single word: OK"` · max tokens 10 · temperature 0 (59, 146-156)
   - สำเร็จ → `bedrock:{checked, ok:true, reply, inputTokens, outputTokens, latencyMs}` · `status:"UP"` → **200** (158-164)
   - ล้ม → `bedrock:{ok:false, errorType, error, latencyMs}` · `status:"DOWN"` · `hint` จาก `hintFor` → **503** (166-174)

**คำแนะนำ (hint) ที่คืน**

| อาการใน error | hint | อ้างอิง |
|---|---|---|
| resolve ไม่ได้ + ตั้ง assume role + `AccessDenied` | role ฐานไม่มีสิทธิ์ assume (แก้ trust policy) | 200-204 |
| resolve ไม่ได้ + ตั้ง assume role (อื่น ๆ) | หา credentials ฐานไม่ได้ · ตรวจ IMDS hop limit 2 | 205-208 |
| resolve ไม่ได้ + ตั้ง profile | ไม่พบ profile · production ต้องล้าง `--aws.profile=` | 210-213 |
| `ExpiredToken` | session หมดอายุ · ตรวจนาฬิกา (NTP) | 220-222 |
| `AccessDenied` / `not authorized` | ไม่มีสิทธิ์ `bedrock:InvokeModel` · ส่ง `tools/bedrock-policy.json` ให้ infra | 224-226 |
| `ValidationException` / `model identifier` | model id กับ region ไม่เข้ากัน (profile `us.` ใช้ได้เฉพาะ region US) | 228-230 |
| `Unable to load credentials` | หา credentials ไม่เจอเลย · ตรวจ IMDS | 232-234 |
| อื่น ๆ | ดู `tools/README-testing.md` | 236 |

### 7.2 ความปลอดภัย / side effect

- ไม่คืน secret key / session token · access key id ปิดกลาง (46-48)
- **แต่คืน `assumeRoleArn`, `profile`, `identity.account`, `identity.arn` ตรง ๆ** — เปิดเผยเลขบัญชี AWS และชื่อ role ให้ใครก็ได้ที่มี `X-Api-Key` · `error` ส่งข้อความ exception ของ AWS กลับไปทั้งข้อความ
- `invoke=true` เสียเงินจริง (~20 token ต่อครั้ง ตามคอมเมนต์ 42-43) · ไม่มี rate limit
- log WARN เมื่อพลาด (112, 173)
- เอกสารทดสอบเตือนเองว่าไม่ควรเปิด `/api/diagnostics/*` ออกอินเทอร์เน็ต เพราะเปิดเผย account id และ ARN (`chatbot/tools/README-testing.md:355-358`)

### 7.3 endpoint อื่นที่ใช้ตรวจสุขภาพ (สรุปรวม)

| path | auth | แตะ AWS / เน็ต | ใช้โดย |
|---|---|---|---|
| `GET /api/chat/health` | ไม่มี | ไม่ | `tools/chatbot-api.http` ข้อ 1 |
| `GET /api/help/health` | ไม่มี | ไม่ (อ่านไฟล์คู่มือ) | `Deploy/README.md` หัวข้อผู้ช่วยสอบถามการใช้งาน |
| `GET /api/translator/health` | ไม่มี | ไม่ | – |
| `GET /api/products/images/health` | ไม่มี | ยิง URL รูปสาธารณะของตัวเอง 2 ครั้ง | `tools/chatbot-api.http` ข้อ 9 |
| `GET /api/diagnostics/aws` | `X-Api-Key` | อ่าน credentials (อาจเรียก STS/IMDS ตอน refresh) | infra |
| `GET /api/diagnostics/aws?invoke=true` | `X-Api-Key` | STS + Bedrock จริง | infra |
| `GET /api/analytics/health` (นอกขอบเขต) | ไม่มี | – | healthcheck ของ Docker บน UAT (`Deploy/docker-compose.yml:88-93`) |

## 8. ค่าใช้จ่าย AWS และการ deploy

ใช้ชื่อสั้นตาม legend ในส่วน 1

### 8.1 ค่าใช้จ่าย (จาก `AWS_COST_ANALYSIS.md` · ช่วง 27–31 ก.ค. 2569 · ช่วงพัฒนา/สาธิต ไม่มีผู้ใช้จริง)

| เรื่อง | ตัวเลข | อ้างอิง |
|---|---|---|
| รวม 5 วัน | USD 25.02 · 81% เป็นโครงสร้างที่เปิดทิ้ง (NAT/VPC endpoint/EBS) USD 20.29 · ค่า AI USD 4.45 (17.8%) | `AWS_COST_ANALYSIS.md:8-20` |
| ค่า AI แยก token | output 0.101M = $1.66 · input 0.505M = $1.67 · cache write 0.194M = $0.80 · cache read 0.980M = $0.32 | `AWS_COST_ANALYSIS.md:74-82` |
| system prompt โหมดร้าน | 13,435 token ต่อครั้ง · cache hit 83.5% · แคชลดค่าส่วนนี้ 68% | `AWS_COST_ANALYSIS.md:89-98` |
| ต้นทุนต่อ 1 ข้อความแชท | ~$0.0139 (~0.49 บาท) · ไม่มีแคช ~$0.050 | `AWS_COST_ANALYSIS.md:100-111` |
| ต่อฟีเจอร์ | แชทลูกค้า ~$0.014 · บทวิเคราะห์ลูกค้า ~$0.027 · ถามในแผงวิเคราะห์ ~$0.010 · ค้นสินค้า/รูป/ราคาทอง = $0 (ไม่เรียกโมเดล) | `AWS_COST_ANALYSIS.md:113-128` |
| ประมาณการเดือน (เฉพาะค่า AI) | 50 ข้อความ/วัน ≈ $21 · 100 ≈ $42 · 500 ≈ $210 · 2,500 ≈ $1,050 | `AWS_COST_ANALYSIS.md:206-218` |
| ข้อเสนอ | ลบทรัพยากรที่เปิดทิ้ง · ตั้ง AWS Budget · ลดขนาด prompt ร้าน · ลด `chat.max-tokens` · ใช้โมเดลเล็กกับคำถามง่าย · คง prompt cache · ย้ายรูปไป S3 + CloudFront | `AWS_COST_ANALYSIS.md:152-204,244-257` |
| ค่าทดสอบ | diagnostics ไม่ invoke = ฟรี · `invoke=true` ~18 token · `/api/chat` 1 ข้อความ ~400 token (~$0.002) | `chatbot/tools/README-testing.md:341-351` |

หมายเหตุ: ตัวเลขข้างบนเป็นตัวเลขในเอกสาร ไม่ได้ตรวจกับบิลจริง · เอกสารเขียนตอนยังใช้โหมดร้านในตัว (prompt ใหญ่) — ต้นทุนของโหมดกิจการขึ้นกับขนาดข้อมูลที่ส่งมา (ยังไม่ยืนยัน)

### 8.2 Container / Docker

| เรื่อง | ค่า | อ้างอิง |
|---|---|---|
| build | multi-stage `eclipse-temurin:25-jdk` → `25-jre` · `mvnw package` · ข้าม test เป็นค่าเริ่ม (`SKIP_TESTS=true` เพราะ test บางตัวต้องใช้ไฟล์ข้อมูลจริง) | `Dockerfile:9-29` |
| runtime | ติดตั้ง `tini`, `tzdata`, `curl` · ผู้ใช้ `chatbot` uid 10001 · `WORKDIR /app` · `TZ=Asia/Bangkok` · `-XX:MaxRAMPercentage=75.0 -Dfile.encoding=UTF-8` | `Dockerfile:32-61` |
| port | 8082 (host 8082 → container 8082) | `Dockerfile:56` · `Deploy/docker-compose.yml:39-40` |
| image | `chatbot:0.0.1` · UAT โหลดจากไฟล์ `chatbot-0.0.1.tar.gz` + `SHA256SUMS` (ไม่ดึงจาก registry) | `Deploy/docker-compose.yml:3-4,34` |

**volume ที่ mount (อ่านอย่างเดียวทั้งหมด)** — ชื่อ property ที่ชี้ไป

| โฟลเดอร์ในคอนเทนเนอร์ | ใช้โดย property | เนื้อหา |
|---|---|---|
| `/app/tools` | `products.images.csv` | `gold_products.csv` |
| `/app/temp` | `products.collections.dir` | CSV กลุ่มสินค้า (+ ข้อมูลยอดขายของ analytics) |
| `/app/storage` | `products.images.local-dir` | รูปสินค้าของร้าน |
| `/app/manual` | `help.manual-path` | `HELP.md` + `images/` (แก้แล้วมีผลทันที) |
| `/app/config` | ของ analytics (นอกขอบเขต) | ทะเบียนหัวข้อข้อมูล |
| `/home/chatbot/.aws` (dev เท่านั้น) | `aws.profile` | ไฟล์ SSO/credentials |

(`docker-compose.yml:47-61` · `Deploy/docker-compose.yml:68-82`) · โฟลเดอร์ `temp/` ไม่ใส่ใน image เพราะมีประวัติยอดขายลูกค้า (`Dockerfile:44-47`)

**ความต่าง dev vs UAT/production**

| เรื่อง | dev (`docker-compose.yml`) | UAT/production (`Deploy/docker-compose.yml`) |
|---|---|---|
| ได้ image จาก | `build: .` | ไฟล์ `.tar.gz` |
| AWS | SSO profile / กุญแจชั่วคราวใน env · mount `~/.aws` | instance role (IMDSv2) → assume role · สั่ง `--aws.profile=` · ห้ามมีกุญแจใน `.env` |
| context path | ไม่มี | `SERVER_SERVLET_CONTEXT_PATH=${APP_CONTEXT_PATH}` (`/ai-base` เพราะ gateway ส่ง path เต็มมา) |
| healthcheck | ไม่มี | `curl /…/api/analytics/health` ทุก 30 วิ · timeout 5 วิ · start 60 วิ · retry 3 |
| เครือข่าย | default | + `copied-services` (external) ให้ gateway เรียกชื่อ container ได้ · `extra_hosts host.docker.internal` |
| ค่าตั้ง | ส่งผ่าน `environment` | `env_file: .env` |
| log | json-file 20m × 5 | json-file 20m × 5 |

**ขั้นตอนบน UAT** (`Deploy/README.md:90-340`)
1. เครื่องต้องมี Docker + compose v2 · port 8082 ว่าง · ออกเน็ตไป Bedrock, STS และเว็บราคาทองได้ · instance role + สิทธิ์ assume role ปลายทาง
2. `cp .env.example .env` แล้วตั้ง `AWS_ASSUME_ROLE_ARN`, `AWS_BEDROCK_REGION`, `CHATBOT_API_KEY`, `PRODUCT_IMAGE_PUBLIC_BASE`, `GOLD_PRICE_ENABLED`, `APP_CONTEXT_PATH` (+ ค่าของ analytics) (`Deploy/.env.example:1-61`)
3. `./install.sh` (ครั้งแรก · 6 ขั้น: เครื่อง → config → load image → start → web → AWS · หยุดถ้าเจอกุญแจค้าง) · อัปเดต = `./update.sh` (ตรวจ checksum → โหลดทับ → `--force-recreate`) (`Deploy/install.sh:7-38`)
4. ตรวจหลังติดตั้ง: `/api/diagnostics/aws` แล้ว `?invoke=true` · `/api/help/health` · `/api/products/images/collections`
5. แก้ข้อมูลสินค้า/คู่มือ = แก้ไฟล์บนเครื่องแล้ว `docker compose restart chatbot` (คู่มือไม่ต้อง restart)
6. สร้างชุดติดตั้งใหม่บนเครื่อง dev ด้วย `Deploy/repack.ps1` (build → `.tar.gz` → `SHA256SUMS`)

### 8.3 CI

- `.gitlab-ci.yml` ใน repo มีแค่ `include` ไปที่ repo กลาง `triplesales-enterprise/triplesales-uat-cicd` ref `uat-urgent` ไฟล์ `/triplesales-enterprise-chat-bot/pipelines-develop.yml` (`chatbot/.gitlab-ci.yml:1-7`) — เนื้อ pipeline จริงไม่อยู่ใน source ที่อ่าน (ยังไม่ยืนยันขั้นตอน)
- README: หลัง merge เข้า `develop-urgent` ต้องกดปุ่ม `deploy-dev` เอง · pipeline ไม่รัน SQL · ย้อนรุ่น = revert ด้วย MR (`chatbot/README.md:95-99`)
- คอมเมนต์ใน `Dockerfile` บอกว่า health check ของ CI ใช้ `curl` ในคอนเทนเนอร์ (`Dockerfile:34-35`)
- build/test บนเครื่อง dev: `mvnw test` · ผลปกติ ณ 30/11/2026 = 177/189 ผ่าน (12 ตัวล้มเพราะต้องใช้ไฟล์ข้อมูลจริง) (`chatbot/docs/handoff/2026-11-30.md:25-31`)

### 8.4 เอกสาร / เครื่องมือประกอบใน repo เดิม

| ไฟล์ | คืออะไร |
|---|---|
| `README.md` | แม่แบบของ GitLab + ย่อหน้าวิธี deploy DEV |
| `CLAUDE.md` | ชี้ไปบันทึกส่งต่องาน + ให้ใช้มาตรฐาน API v0.1.5 และ CLAUDE.md ของ triplesales-api เป็นแนวทาง (ยกเว้นเรื่องเฉพาะ repo นั้น) (`chatbot/CLAUDE.md:1-14`) |
| `GREETING.md` · `PRODUCT_IMAGES.md` · `SALES_PLAYBOOK.md` | อธิบายการออกแบบข้อความต้อนรับ · รูปสินค้า · คู่มือขาย (ใช้ประกอบส่วน 2 และ 5) |
| `AWS_COST_ANALYSIS.md` | วิเคราะห์ค่าใช้จ่าย (8.1) |
| `tools/chatbot-api.http` | ชุดคำขอทดสอบ 9 ข้อ เรียงจากเบาไปหนัก: health → diagnostics → invoke → chat → ราคาทอง → ค้นสินค้า → analytics → images health (`chatbot/tools/chatbot-api.http:15-92`) |
| `tools/README-testing.md` | วิธีตรวจ AWS / โปรแกรมทั้งสาย · ตารางแปลผลเมื่อไม่ผ่าน · ค่าใช้จ่ายการทดสอบ · ข้อควรระวัง |
| `tools/*.py` | ดู 5.8 |
| `docs/handoff/2026-11-30.md` · `standards-review-20261130.md` | สถานะ ณ 30/11/2026 + ผลเทียบมาตรฐานกับ triplesales-api (ระบุ: ไม่มียืนยันตัวตน · บริษัทมาจาก body · ไม่มีรูป error กลาง · package `com.example`) |
| `manual/index.html` | เอกสาร HTML เรื่องข้อมูลของ analytics (ไม่เกี่ยวกับ help bot) |
| `static/index.html` | หน้าแชททดลอง (2.7) |

## 9. Customer analytics + Topics (ข้อมูลวิเคราะห์ลูกค้า)

> ขอบเขตของหมวดนี้: ส่วน "วิเคราะห์ลูกค้า" (dashboard ตัวเลข + กราฟ + คะแนน + คำบรรยาย AI) และส่วน "หัวข้อข้อมูลจริง" (Topics: SQL จาก catalog YAML) ของบริการ `chat-bot` (triplesales-enterprise-chat-bot)
> ส่วนแชท / help / รูปสินค้า / แปลภาษา / ผู้ช่วยพนักงาน อยู่หมวดอื่น
> ทุกข้อเท็จจริงอ้างโค้ดที่อ่านจริง · ข้อที่อนุมาน = `(ยังไม่ยืนยัน)`

**ไฟล์อ้างอิง (ชื่อย่อในตาราง → path เต็มจากราก LS)**

| ชื่อย่อ | path เต็ม |
|---|---|
| `AnalyticsApiKeyInterceptor.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/AnalyticsApiKeyInterceptor.java` |
| `CustomerIdentity.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/CustomerIdentity.java` |
| `RowScope.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/RowScope.java` |
| `SqlGuard.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/SqlGuard.java` |
| `TopicCatalog.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicCatalog.java` |
| `TopicController.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicController.java` |
| `TopicDataService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataService.java` |
| `TopicDataSources.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataSources.java` |
| `TopicDefinition.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDefinition.java` |
| `TopicResult.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicResult.java` |
| `TopicSalesHistoryRepository.java` | `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicSalesHistoryRepository.java` |
| `ChatAnalyticsService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/ChatAnalyticsService.java` |
| `ChatKeywords.java` | `chatbot/src/main/java/com/example/chatbot/analytics/ChatKeywords.java` |
| `CsvSalesHistoryRepository.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CsvSalesHistoryRepository.java` |
| `CustomerAnalyticsController.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsController.java` |
| `CustomerAnalyticsRequest.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsRequest.java` |
| `CustomerAnalyticsResponse.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsResponse.java` |
| `CustomerAnalyticsService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java` |
| `CustomerInsightAiService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java` |
| `CustomerKey.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerKey.java` |
| `CustomerScoringService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/CustomerScoringService.java` |
| `ProductCategory.java` | `chatbot/src/main/java/com/example/chatbot/analytics/ProductCategory.java` |
| `PurchaseAnalyticsService.java` | `chatbot/src/main/java/com/example/chatbot/analytics/PurchaseAnalyticsService.java` |
| `SalesHistoryRepository.java` | `chatbot/src/main/java/com/example/chatbot/analytics/SalesHistoryRepository.java` |
| `SaleTxn.java` | `chatbot/src/main/java/com/example/chatbot/analytics/SaleTxn.java` |
| `WebConfig.java` | `chatbot/src/main/java/com/example/chatbot/config/WebConfig.java` |
| `BedrockConfig.java` | `chatbot/src/main/java/com/example/chatbot/config/BedrockConfig.java` |
| `CompanyKnowledge.java` | `chatbot/src/main/java/com/example/chatbot/dto/CompanyKnowledge.java` |
| `CompanyPromptBuilder.java` | `chatbot/src/main/java/com/example/chatbot/service/CompanyPromptBuilder.java` |
| `Csv.java` | `chatbot/src/main/java/com/example/chatbot/support/Csv.java` |
| `application.yml` | `chatbot/src/main/resources/application.yml` |
| `analytics-topics.yml` | `chatbot/config/analytics-topics.yml` (ชุด dev) |
| `Deploy/analytics-topics.yml` | `chatbot/Deploy/config/analytics-topics.yml` (ชุดติดตั้ง production) |
| `template.yml` | `chatbot/config/examples/template.yml` |
| `erp-red-mysql.yml` | `chatbot/config/examples/erp-red-mysql.yml` |
| `examples/README.md` | `chatbot/config/examples/README.md` |
| `ANALYTICS.md` | `chatbot/ANALYTICS.md` |
| `row-and-field-access.md` | `chatbot/docs/row-and-field-access.md` |
| `check-topics.sh` | `chatbot/Deploy/tools/check-topics.sh` |
| `chatbot-api.http` | `chatbot/tools/chatbot-api.http` |
| `Deploy/README.md` | `chatbot/Deploy/README.md` |
| `Deploy/.env.example` | `chatbot/Deploy/.env.example` |
| `AnalyticsApiProxy.java` | `crm/src/java/com/ace/spring/servlet/AnalyticsApiProxy.java` (ผู้เรียก · อ่านคร่าว ๆ) |
| `ConversationController.java` | `chat/src/main/java/com/crm/ace/triplesale/controller/ConversationController.java` (ผู้เรียก · อ่านคร่าว ๆ) |

---

### 9.1 ภาพรวม และหน้าที่ของแต่ละคลาส

**เป้าหมายของส่วนนี้:** แผงขวาของหน้าแชท CRM ("Mode Analytics AI") ขอผลวิเคราะห์ลูกค้า 1 ราย ต่อ 1 ห้องแชท แล้วแสดงเป็น dashboard (ตัวเลข · กราฟ · คะแนน · กลุ่มลูกค้า) + คำบรรยายจาก AI + ช่อง "ถาม AI" + แท็บ "ข้อมูลจริง" (ANALYTICS.md:1-11)

**หลักออกแบบที่ต้องคงไว้ในระบบใหม่**
- ตัวเลขทุกตัว (ยอดซื้อ · จำนวนบิล · ความถี่ · แนวโน้ม · คะแนน · กลุ่ม · ข้อมูลกราฟ) คำนวณด้วยโค้ด Java เท่านั้น · AI เขียนแค่ "คำบรรยาย" (`insight`) กับ "ข้อเสนอแนะ" (`recommendations`) (CustomerAnalyticsResponse.java:5-12 · ANALYTICS.md:15-26)
- AI ล่ม / ตอบผิดรูป / ปิดไว้ = ใช้คำบรรยายจากกฎแทน และติดธง `aiFallback=true` · ตัวเลขยังถูกต้องเสมอ (CustomerInsightAiService.java:35-42)
- ข้อมูลที่ "ดึงไม่ได้" ต้องรายงานว่าดึงไม่ได้ ห้ามรายงานว่า "ไม่มี" (TopicDataService.java:53-56)
- dashboard ต้องเร็ว: `POST /customer` คืนตัวเลขทันที · คำบรรยาย AI แยกไปอีกคำขอ (`/customer/insight`) · ข้อมูลจริงรายหัวข้อดึงเบื้องหลัง (CustomerAnalyticsController.java:54-61 · CustomerAnalyticsService.java:110-114)

**แบ่งเป็น 2 ส่วนย่อย**

| ส่วน | หน้าที่ | ที่มาของข้อมูล |
|---|---|---|
| (ก) Customer analytics | ตัวเลขยอดซื้อ + พฤติกรรมแชท + คะแนน 5 ด้าน + ระดับ + กลุ่ม + กราฟ + AI insight + ถาม AI | ประวัติการซื้อ (`SalesHistoryRepository`: CSV หรือหัวข้อ SALES_LINES) + ข้อความแชทที่ผู้เรียกส่งมาในคำขอ |
| (ข) Topics (ข้อมูลจริงรายหัวข้อ) | 1 หัวข้อ = 1 SELECT ต่อลูกค้า 1 ราย · แสดงเป็นตาราง/การ์ด · ส่งเป็นข้อเท็จจริงให้ AI | ฐานข้อมูลของธุรกิจ ตามไฟล์ catalog YAML (`analytics.topics.file`) |

**หน้าที่ของแต่ละคลาส**

| คลาส | ชนิด | หน้าที่ |
|---|---|---|
| `CustomerAnalyticsController` | `@RestController` `/api/analytics` | 5 เส้น: `/customer` · `/customer/insight` · `/customer/ask` · `DELETE /customer/{id}` · `/health` + เก็บประวัติ "ถาม AI" ต่อห้องในหน่วยความจำ (CustomerAnalyticsController.java:24-47) |
| `CustomerAnalyticsService` | `@Service` | ประสานงานทั้งกระบวน: หาประวัติซื้อ → เริ่มดึง topics เบื้องหลัง → คำนวณ → ให้คะแนน → จัดกลุ่ม → สร้าง facts → (AI) → ประกอบ response · ถือแคช 4 ตัวต่อห้อง (CustomerAnalyticsService.java:27-67, 101-190) |
| `CustomerAnalyticsRequest` | DTO | คำขอวิเคราะห์ 1 ห้อง (ข้อมูลลูกค้า + สาขา + ข้อความแชท + ข้อมูลกิจการ) (CustomerAnalyticsRequest.java:16-52) |
| `CustomerAnalyticsResponse` | record | สัญญา response ของ dashboard (CustomerAnalyticsResponse.java:13-221) |
| `PurchaseAnalyticsService` | `@Service` | ตัวเลขประวัติการซื้อ + ชุดข้อมูลกราฟยอดซื้อ (ไม่เรียก AI) (PurchaseAnalyticsService.java:22-29) |
| `ChatAnalyticsService` | `@Service` | ตัวเลขพฤติกรรมจากบทสนทนา (นับด้วยกฎคำ/regex) + กราฟกิจกรรมแชท (ChatAnalyticsService.java:30-38) |
| `ChatKeywords` | ค่าคงที่ | พจนานุกรมคำ + regex แยกเจตนา (ราคา · โปร · จะซื้อ · ลังเล · ร้องเรียน · ถามสินค้า · หมวดสินค้า) (ChatKeywords.java:10-23) |
| `CustomerScoringService` | `@Service` | คะแนน 0-100 ห้าด้าน + overall + level + segments + radar (CustomerScoringService.java:15-26) |
| `CustomerInsightAiService` | `@Service` | สร้าง facts ข้อความ · เรียก Bedrock เขียน insight/ข้อเสนอแนะ · ตอบคำถาม "ถาม AI" · คำบรรยายสำรองจากกฎ (CustomerInsightAiService.java:35-44) |
| `SalesHistoryRepository` | interface | ที่มาของประวัติการซื้อ · `findByCustomer(tel,name)` · `find(identity)` · `sourceName()` · `totalRows()` (SalesHistoryRepository.java:12-63) |
| `CsvSalesHistoryRepository` | `@Repository` (เมื่อ `analytics.sales.source=csv` หรือไม่ตั้ง) | โหลดไฟล์ CSV ทั้งไฟล์เข้าหน่วยความจำตอน start · index ตามเบอร์ / ชื่อ (CsvSalesHistoryRepository.java:43-45, 83-165) |
| `TopicSalesHistoryRepository` | `@Repository` (เมื่อ `analytics.sales.source=topic`) | ดึงประวัติซื้อจากหัวข้อ role `SALES_LINES` ใน catalog (TopicSalesHistoryRepository.java:37-39) |
| `SaleTxn` | record | 1 บรรทัดสินค้าใน 1 บิล (SaleTxn.java:22-33) |
| `ProductCategory` | ตัวช่วย | เดาหมวดสินค้าจากชื่อ/รหัสสินค้า (กฎร้านทอง) (ProductCategory.java:6-15) |
| `CustomerKey` | ตัวช่วย | ทำเบอร์/ชื่อให้เป็นรูปเทียบมาตรฐาน (CustomerKey.java:3-9) |
| `AnalyticsApiKeyInterceptor` | `HandlerInterceptor` | ด่านกุญแจ `X-Analytics-Key` ของ `/api/analytics/**` (AnalyticsApiKeyInterceptor.java:14-35) |
| `CustomerIdentity` | record | ชุดคีย์ลูกค้า + พารามิเตอร์ SQL ที่ทุกหัวข้อใช้ร่วม (CustomerIdentity.java:10-41) |
| `RowScope` | ตัวช่วย | แทนมาโคร `{{rows:TYPE:alias}}` เป็นเงื่อนไขสาขา ก่อนตรวจ SQL (RowScope.java:7-25) |
| `SqlGuard` | ตัวช่วย | ตรวจ SQL ของหัวข้อตอนโหลด catalog (SELECT/WITH เดียว · คำต้องห้าม · พารามิเตอร์ที่รู้จัก · ต้องมีคีย์ลูกค้า) (SqlGuard.java:9-26) |
| `TopicCatalog` | `@Component` | อ่าน YAML catalog ครั้งเดียวตอน start · ตรวจ · เก็บ topics / datasources / business / problems (TopicCatalog.java:30-42) |
| `TopicDefinition` | record | นิยาม 1 หัวข้อ + `Role` + `TopicColumn` (TopicDefinition.java:5-79) |
| `TopicDataSources` | `@Component` | Hikari pool อ่านอย่างเดียว 1 pool ต่อ 1 datasource + ping สำหรับ health (TopicDataSources.java:16-24) |
| `TopicDataService` | `@Service` | รัน SQL ของหัวข้อ (ทีละหัวข้อ / ทุกหัวข้อขนาน) · แปลงค่า · จัดสถานะ · ทำข้อความ facts ให้ AI · health (TopicDataService.java:39-58) |
| `TopicResult` | record | ผล 1 หัวข้อ รูปเดียวทุกหัวข้อ + `Status` (TopicResult.java:8-46) |
| `TopicController` | `@RestController` `/api/analytics` | 4 เส้น: `GET /topics` · `GET /topics/health` · `POST /customer/topics` · `POST /topics/query` (TopicController.java:21-35) |

---

### 9.2 ความปลอดภัย: ด่านกุญแจ และตัวตนของผู้เรียก

#### 9.2.1 ด่านกุญแจ `AnalyticsApiKeyInterceptor`

- ลงทะเบียนกับ path `/api/analytics/**` **ยกเว้น** `/api/analytics/health` (WebConfig.java:37-38)
  - `/api/analytics/topics/health` **ไม่ได้ยกเว้น** → ต้องมีกุญแจ
  - `/api/analytics/**` ไม่ผ่านด่าน `X-Api-Key` (ServiceApiKeyInterceptor) ของเส้นอื่น (WebConfig.java:39-45)
- ชื่อ header: `X-Analytics-Key` (AnalyticsApiKeyInterceptor.java:35)
- ค่าที่คาดหวัง: property `analytics.api-key` (env `ANALYTICS_API_KEY`) · ตัดช่องว่างหัวท้าย · เก็บเป็น byte UTF-8 (AnalyticsApiKeyInterceptor.java:42-46 · application.yml:215)
- สวิตช์บังคับ: `analytics.api-key-required` (env `ANALYTICS_API_KEY_REQUIRED` → ถ้าไม่มีใช้ `CHATBOT_API_KEY_REQUIRED` → ค่าเริ่ม `true`) (AnalyticsApiKeyInterceptor.java:43 · application.yml:217)
- ตอน start: ไม่มีกุญแจ + บังคับ → log WARN "จะตอบ 503" · ไม่มีกุญแจ + ไม่บังคับ → WARN "เปิดให้เรียกโดยไม่มีกุญแจ" · กุญแจสั้นกว่า 24 ตัว → WARN ให้ยาว ≥ 32 (AnalyticsApiKeyInterceptor.java:47-54)

**ขั้นตอน `preHandle` (AnalyticsApiKeyInterceptor.java:62-88)**

| ลำดับ | เงื่อนไข | ผล |
|---|---|---|
| 1 | method = `OPTIONS` | ผ่าน (64-66) |
| 2 | ไม่ได้ตั้งกุญแจ + `required=false` | ผ่าน (67-70) |
| 3 | ไม่ได้ตั้งกุญแจ + `required=true` | **503** `{"error":"service_key_not_configured"}` (71-74) |
| 4 | header ตรงกับกุญแจ (ตัดช่องว่างหัวท้าย · เทียบด้วย `MessageDigest.isEqual` = เวลาคงที่) | ผ่าน (76-81) |
| 5 | ไม่มี header / ไม่ตรง | log WARN (method · URI · remote addr · เหตุ) แล้ว **401** `{"error":"unauthorized"}` (82-87) |

**ชั้นที่ 2 — `TopicDataService` ปฏิเสธเสิร์ฟข้อมูลจริงเอง**
- `servable = มีกุญแจ || analytics.topics.allow-without-key` (env `ANALYTICS_TOPICS_ALLOW_WITHOUT_KEY` ค่าเริ่ม `false`) (TopicDataService.java:76-84 · application.yml:232)
- ไม่ servable = ทุกหัวข้อคืน `ERROR` ข้อความ "ยังไม่เปิดให้บริการข้อมูลจริง: ต้องตั้ง ANALYTICS_API_KEY ของบริการนี้ก่อน" (TopicDataService.java:118-121) · health แสดง `status: LOCKED` (TopicDataService.java:371-374)
- ข้อนี้กันกรณี `api-key-required=false` แล้วลืมตั้งกุญแจ: เส้นเดิม (CSV) ใช้ได้ แต่ข้อมูลจริงไม่หลุด (AnalyticsApiKeyInterceptor.java:28-29)

#### 9.2.2 ตัวตนของผู้เรียก (ไม่มี login ของตัวเอง)

- บริการนี้ **ไม่มีผู้ใช้ / session / สิทธิ์รายผู้ใช้** · ผู้เรียกที่ถูกต้องมีรายเดียว คือ `AnalyticsApiProxy` ใน war ของ CRM ซึ่งตรวจ session + role ของผู้ใช้ก่อน แล้วแนบกุญแจฝั่งเซิร์ฟเวอร์ (AnalyticsApiKeyInterceptor.java:17-23)
- ไม่รับ header ตัวตนใด ๆ (ไม่อ่าน `Authorization`) · ตัวตนลูกค้า / สาขา มาจาก **body** ของคำขอเท่านั้น (`CustomerAnalyticsRequest`)
- ค่าที่ชี้ตัวลูกค้า / สาขา (`prospectCode` `prospectName` `phone` `linked` `branchId` `branchCode` `branchName` `channelId` `prospectScope` `company`) **war เขียนทับฝั่งเซิร์ฟเวอร์** จากคำตอบของบริการแชท (`GET /api/v1/conversations/{id}/ai-context`) — เบราว์เซอร์กำหนดเองไม่ได้ (CustomerAnalyticsRequest.java:31-35 · AnalyticsApiProxy.java:345-380)
- ค่าที่ยังมาจากเบราว์เซอร์ผ่าน war: ข้อความแชท (`messages`) · `displayName` · `locale` (AnalyticsApiProxy.java ความเห็นเหนือ `withRoomScope`)
- เรียกตรงด้วยกุญแจ (เช่น curl ของผู้ดูแล): ไม่ส่ง `branchId` = ไม่กรองสาขา (CustomerAnalyticsRequest.java:35)
- **"บอท 1 ชุด = 1 บริษัท"**: ไม่มีตัวกรองบริษัทในโค้ด · แยกบริษัทด้วยการติดตั้งหลายชุด (คนละฐาน คนละกุญแจ) (Deploy/README.md:251-253)

**สรุป "อะไรเชื่อได้"**

| ค่า | เชื่อได้แค่ไหน | เหตุ |
|---|---|---|
| กุญแจ `X-Analytics-Key` | ใช่ (ด่านเดียวของบริการ) | เทียบเวลาคงที่ |
| `prospectCode` / `phone` / `prospectName` / `linked` / `branch*` / `company` / `prospectScope` | เชื่อเมื่อมาผ่าน war (war เขียนทับ) · เรียกตรงด้วยกุญแจ = เชื่อตามที่ส่ง | บริการไม่ตรวจเอง |
| `messages` / `displayName` / `locale` | ไม่ตรวจ (มาจากเบราว์เซอร์) | ใช้คำนวณพฤติกรรมแชทและส่งให้ AI |
| `conversationId` | ไม่ตรวจ · ใช้เป็นคีย์แคช | war ตรวจสิทธิ์ห้องก่อน (AnalyticsApiProxy.java:158-185) |

#### 9.2.3 `CustomerIdentity` — คีย์ลูกค้าที่ส่งให้ SQL

สร้างจากคำขอด้วย `CustomerIdentity.from(req)` = `(prospectCode, phone, matchName(), channel, conversationId, branchKey())` (CustomerIdentity.java:58-61)
- `matchName()` = `prospectName` ถ้าไม่ว่าง ไม่งั้น `displayName` (CustomerAnalyticsRequest.java:70-75)
- `branchKey()`: `branchId` ว่าง/null = `0` · เป็นตัวเลข 1-18 หลัก = ค่านั้น · อย่างอื่น (เช่น uuid) = `-1` (CustomerAnalyticsRequest.java:61-67)
- compact constructor: ตัดช่องว่าง · `tel` ผ่าน `CustomerKey.tel` · `branchId` null→0 · ติดลบ→-1 (CustomerIdentity.java:43-50)

**พารามิเตอร์ที่ SQL ใช้ได้ (`toParams()` · CustomerIdentity.java:90-104)** — ไม่มีค่า = สตริงว่าง `''` (ไม่ใช่ NULL)

| พารามิเตอร์ | ค่า |
|---|---|
| `:customerCode` | รหัสลูกค้า CRM (ตัดช่องว่าง) |
| `:tel` | เบอร์ตัวเลขล้วน ขึ้นต้น 0 |
| `:telLast9` | 9 หลักท้ายของ `tel` (สั้นกว่า 9 = `''`) (72-74) |
| `:name` | ชื่อตามที่รู้ (ตัดช่องว่าง) |
| `:nameKey` | `CustomerKey.name(name)` |
| `:nameLike` | `%` + nameKey (escape `\` `%` `_`) + `%` · ว่าง = `''` (98 · 123-125) |
| `:channel` | ช่องทางแชท |
| `:conversationId` | เลขห้อง หรือ `''` |
| `:today` | `java.sql.Date` ของวันนี้ (เขตเวลาของ JVM) |
| `:branchId` | `Long` สาขา (0 = ไม่ทราบ · -1 = แปลงไม่ได้ ไม่ตรงแถวใด) |

- `has(key)` ใช้ตัดสิน `requires-any`: `customerCode` = ไม่ว่าง · `tel`/`telLast9` = tel ไม่ว่าง · `name*` = nameKey ไม่ว่าง · `branchId` = > 0 (CustomerIdentity.java:77-87)
- `isEmpty()` = ไม่มีทั้ง code · tel · nameKey → **ห้ามรัน query** (CustomerIdentity.java:107-109 · TopicDataService.java:123-125)
- `describe()` สำหรับ log: ปิดเบอร์เหลือ 4 ตัวท้าย (`***1234`) · ชื่อไม่ปิด (CustomerIdentity.java:112-116)

#### 9.2.4 ขอบเขตแถว (สาขา) ด้วยมาโคร `RowScope`

- ผู้เรียกคือ "ห้องแชท" ไม่ใช่ผู้ใช้ → ขอบเขตที่บังคับได้คือ **สาขาของห้อง** (`:branchId`) + **คีย์ลูกค้า** · ไม่มีสิทธิ์รายผู้ใช้ / ระดับช่อง (RowScope.java:18-20 · row-and-field-access.md:5-9)
- ใน SQL ของ catalog เขียนมาโคร แล้ว `TopicCatalog` แทนเป็นเงื่อนไขจริง **ก่อน** ส่งให้ `SqlGuard` (TopicCatalog.java:153-154)
- รูปมาโคร: `{{rows:<TYPE>:<alias[,alias]>}}` · regex `\{\{\s*rows\s*:\s*([A-Za-z_]+)\s*:\s*([^}]*?)\s*\}\}` · alias ต้องตรง `[a-z][a-z0-9]{0,29}` (RowScope.java:27-28, 51-58)

| มาโคร | ใช้กับ | เงื่อนไขที่ได้ (RowScope.java:59-74) |
|---|---|---|
| `{{rows:PROSPECT:p}}` | ลูกค้า (`ggwprospect`) | `( :branchId = 0 OR p.ggwbranchid = :branchId OR (:customerCode <> '' AND COALESCE(p.ggwbranchid, 0) = 0) )` |
| `{{rows:OPPORTUNITY:p}}` | ดีล (`ggwlead`) + ลูก · alias = ลูกค้าเจ้าของดีล | เหมือน PROSPECT |
| `{{rows:QUOTATION:q,p}}` | ใบเสนอราคา (`ggwquotation`) + รายการ · alias ใบ, alias ลูกค้า | `( :branchId = 0 OR COALESCE(p.ggwbranchid, q.ggwbranchid, 0) = :branchId OR (:customerCode <> '' AND COALESCE(p.ggwbranchid, 0) = 0) )` |

- ความหมาย: ไม่ทราบสาขา = ไม่กรอง · ลูกค้าสาขาเดียวกับห้อง = เห็น · ลูกค้ายังไม่ระบุสาขา = เห็นเฉพาะเมื่อจับคู่ด้วยรหัสลูกค้า (analytics-topics.yml:34-39)
- ผิดรูป (ชนิดไม่รู้จัก · จำนวน alias ผิด · alias ผิดรูป · ยังเหลือ `{{`) = `IllegalArgumentException` → หัวข้อนั้นถูกข้ามและบันทึกใน `problems` (RowScope.java:44-47, 72-81)
- ⚠ ชุดติดตั้ง `Deploy/analytics-topics.yml` **ไม่มีมาโครหรือเงื่อนไขสาขาเลย** (diff กับชุด dev: บรรทัด `AND {{rows:...}}` ถูกลบทั้ง 6 หัวข้อ) → ดู GAPS

---

### 9.3 ค่าตั้ง (properties · env) ของส่วนวิเคราะห์

| property | env | ค่าเริ่ม | ใช้ที่ | อ้างอิง |
|---|---|---|---|---|
| `analytics.timezone` | `ANALYTICS_TIMEZONE` | `Asia/Bangkok` (ผิดรูป = ใช้ Asia/Bangkok) | แปลงเวลาข้อความแชท | application.yml:207 · ChatAnalyticsService.java:54-63 |
| `analytics.api-key` | `ANALYTICS_API_KEY` | ว่าง | ด่านกุญแจ + servable | application.yml:215 |
| `analytics.api-key-required` | `ANALYTICS_API_KEY_REQUIRED` → `CHATBOT_API_KEY_REQUIRED` | `true` | ไม่มีกุญแจ = 503 | application.yml:217 |
| `analytics.topics.enabled` | `ANALYTICS_TOPICS_ENABLED` | `true` | เปิด/ปิด catalog | application.yml:224 · TopicCatalog.java:78 |
| `analytics.topics.file` | `ANALYTICS_TOPICS_FILE` | `file:./config/analytics-topics.yml` | ที่อยู่ catalog (Spring Resource) | application.yml:226 · TopicCatalog.java:77 |
| `analytics.topics.bundle-timeout-ms` | `ANALYTICS_TOPICS_TIMEOUT_MS` | `15000` (ต่ำสุด 1000) | เพดานเวลารวมทุกหัวข้อ + เวลารอ (+2000) | application.yml:228 · TopicDataService.java:74, 80 · CustomerAnalyticsService.java:83, 247 |
| `analytics.topics.parallelism` | `ANALYTICS_TOPICS_PARALLELISM` | `4` (บีบเป็น 1-8) | ขนาด thread pool ของ topics | application.yml:230 · TopicDataService.java:92 |
| `analytics.topics.allow-without-key` | `ANALYTICS_TOPICS_ALLOW_WITHOUT_KEY` | `false` | เสิร์ฟข้อมูลจริงโดยไม่มีกุญแจ (dev เท่านั้น) | application.yml:232 |
| `analytics.sales.source` | `ANALYTICS_SALES_SOURCE` | `csv` | `csv` = CSV · `topic` = หัวข้อ SALES_LINES | application.yml:239 · CsvSalesHistoryRepository.java:44 · TopicSalesHistoryRepository.java:38 |
| `analytics.sales.csv` | `ANALYTICS_SALES_CSV` | `file:./temp/sale_summary_gold_only.csv` | ไฟล์ CSV | application.yml:240 · CsvSalesHistoryRepository.java:75 |
| `analytics.sales.shift-dates-to-today` | `ANALYTICS_SHIFT_DATES` | `true` | เลื่อนวันที่ CSV ให้บิลล่าสุด = วันนี้ (demo) | application.yml:246 · CsvSalesHistoryRepository.java:76 |
| `analytics.ai.enabled` | `ANALYTICS_AI_ENABLED` | `true` | ปิด = ใช้คำบรรยายจากกฎ | application.yml:250 · CustomerInsightAiService.java:113 |
| `analytics.ai.model-id` | `ANALYTICS_MODEL_ID` | `${chat.model-id}` (= env `CHAT_MODEL_ID` ค่าเริ่ม `us.anthropic.claude-sonnet-4-5-20250929-v1:0`) | Bedrock model id | application.yml:251, 114 · CustomerInsightAiService.java:110 |
| `analytics.ai.max-tokens` | `ANALYTICS_MAX_TOKENS` | `3200` | เพดาน output ของ insight | application.yml:255 · CustomerInsightAiService.java:111 |
| `analytics.ai.temperature` | `ANALYTICS_TEMPERATURE` | `0.3` | insight | application.yml:257 · CustomerInsightAiService.java:112 |
| `analytics.ai.attempt-timeout-ms` | `ANALYTICS_AI_ATTEMPT_TIMEOUT_MS` | `70000` | เพดานต่อครั้ง (insight) | application.yml:262 · CustomerInsightAiService.java:114 |
| `analytics.ai.call-timeout-ms` | `ANALYTICS_AI_CALL_TIMEOUT_MS` | `80000` | เพดานรวม (insight) | application.yml:263 · CustomerInsightAiService.java:115 |
| `analytics.scoring.ref-total-amount` | `ANALYTICS_REF_TOTAL` | `1000000` | ยอดรวมที่เต็ม 40 แต้มใน Purchase | application.yml:268 · CustomerScoringService.java:38 |
| `analytics.scoring.ref-order-count` | `ANALYTICS_REF_ORDERS` | `15` | จำนวนบิลที่เต็ม 30 แต้ม | application.yml:269 · CustomerScoringService.java:39 |
| `analytics.scoring.ref-avg-per-order` | `ANALYTICS_REF_AVG` | `50000` | ยอดเฉลี่ย/บิลที่เต็ม 30 แต้ม | application.yml:270 · CustomerScoringService.java:40 |
| `analytics.scoring.ref-customer-messages` | `ANALYTICS_REF_MSGS` | `30` | ข้อความลูกค้าที่เต็ม 40 แต้มใน Engagement | application.yml:271 · CustomerScoringService.java:41 |
| `analytics.scoring.ref-active-days` | `ANALYTICS_REF_ACTIVE_DAYS` | `10` | วันที่คุยที่เต็ม 30 แต้ม | application.yml:272 · CustomerScoringService.java:42 |
| `analytics.scoring.vip-total-amount` | `ANALYTICS_VIP_TOTAL` | `800000` | เกณฑ์ segment VIP | application.yml:273 · CustomerScoringService.java:43 |
| `analytics.scoring.high-value-avg-order` | `ANALYTICS_HIGH_VALUE` | `100000` | เกณฑ์ segment HIGH_VALUE | application.yml:274 · CustomerScoringService.java:44 |
| `analytics.scoring.inactive-days` | `ANALYTICS_INACTIVE_DAYS` | `120` | เกณฑ์ segment INACTIVE | application.yml:275 · CustomerScoringService.java:45 |
| `aws.bedrock.region` | `AWS_BEDROCK_REGION` | `us-east-1` | client Bedrock (ใช้ร่วมกับแชท) | application.yml:34 |
| `aws.bedrock.connect-timeout-ms` / `read-timeout-ms` / `attempt-timeout-ms` / `call-timeout-ms` / `max-attempts` | `BEDROCK_*` | 3000 / 75000 / 28000 / 29000 / 3 | ค่าของ client (ถูก override เฉพาะ `describe`) | application.yml:38-49 · BedrockConfig.java:142-166 |
| ตัวแปรใน catalog | `CRM_DB_URL` `CRM_DB_USERNAME` `CRM_DB_PASSWORD` (ชุด CRM) · `ERP_DB_*` (ตัวอย่าง ERP) · `MAIN_DB_*` (แม่แบบ) | ชุด dev มีค่าเริ่ม · ชุด Deploy ไม่มีค่าเริ่ม | url / user / password ของ datasource | analytics-topics.yml:67-69 · Deploy/analytics-topics.yml:55-57 · erp-red-mysql.yml:52-54 · template.yml:27-29 |

- `spring.autoconfigure.exclude` ปิด `DataSourceAutoConfiguration` เพราะไม่มี "ฐานหลัก" · pool สร้างเองต่อ datasource (application.yml:8-15)
- ไม่มีฐานข้อมูลของตัวเอง: ไม่บันทึกผลวิเคราะห์ลงฐานใด ๆ (ทุกอย่างอยู่ในหน่วยความจำ · ดู 9.8)

---

### 9.4 แหล่งข้อมูล

#### 9.4.1 Catalog YAML (`analytics-topics.yml`) — รูปแบบไฟล์

- อ่าน **ครั้งเดียวตอน start** (`@PostConstruct`) · แก้ไฟล์แล้วต้อง restart (TopicCatalog.java:85-105 · TopicDefinition.java:9)
- อ่านด้วย SnakeYAML `SafeConstructor` (ได้แค่ map/list/ค่าพื้นฐาน) (TopicCatalog.java:98-100)
- `analytics.topics.enabled=false` = ไม่โหลด · ไม่มีไฟล์ = ไม่มีหัวข้อ ระบบทำงานแบบเดิม (ไม่ error) · อ่านไฟล์พัง = `problems` 1 รายการ (TopicCatalog.java:87-104)
- หัวข้อที่เขียนผิด = **ข้ามเฉพาะหัวข้อนั้น** บันทึกใน `problems` + log ERROR · หัวข้ออื่นใช้ได้ (TopicCatalog.java:181-184)
- `isActive()` = enabled และพบไฟล์ และมีหัวข้ออย่างน้อย 1 (นับทั้งที่ปิด) (TopicCatalog.java:305-307)

**คีย์ระดับบนสุด**

| คีย์ | ชนิด | ค่าเริ่ม | ความหมาย | อ้างอิง |
|---|---|---|---|---|
| `version` | ตัวเลข | – | **โค้ดไม่อ่าน** (มีในไฟล์เท่านั้น) | analytics-topics.yml:42 |
| `tenant` | ข้อความ | `""` | ชื่อสั้นของการติดตั้ง · ใช้ใน log / health / bundle | TopicCatalog.java:109 |
| `business.name` | ข้อความ | `""` | ชื่อกิจการ → กรอบให้ AI | TopicCatalog.java:111-112 |
| `business.description` | ข้อความ | `""` | ขายอะไร ให้ใคร → กรอบให้ AI | TopicCatalog.java:111-112 |
| `defaults.max-rows` | int | 200 (บีบ 1-5000) | เพดานแถวต่อหัวข้อ | TopicCatalog.java:115 |
| `defaults.timeout-seconds` | int | 8 (บีบ 1-120) | เพดานเวลาต่อ query | TopicCatalog.java:116 |
| `defaults.ai-rows` | int | 8 (บีบ 0-100) | แถวต่อหัวข้อที่ส่งให้ AI | TopicCatalog.java:117 |
| `datasources.<name>` | map | – | ฐานข้อมูล 1 แห่ง | TopicCatalog.java:120-131 |
| `topics[]` | list | – | หัวข้อ | TopicCatalog.java:137-185 |

**คีย์ของ datasource** (TopicCatalog.java:120-131) — ทุกค่าแทน `${ENV:ค่าเริ่ม}` ด้วย `Environment.resolvePlaceholders` (แทนไม่ได้ = ใช้ข้อความดิบ) (TopicCatalog.java:251-260)

| คีย์ | ค่าเริ่ม | หมายเหตุ |
|---|---|---|
| `url` | `""` | JDBC URL · ว่าง = `problems` "ไม่ได้ตั้ง url" แต่ datasource ยังถูกประกาศ (หัวข้อที่ใช้จะคืน ERROR) |
| `username` | `""` | |
| `password` | `""` | ห้ามเขียนในไฟล์ ใช้ `${ENV}` |
| `driver` | `""` | ชื่อคลาส driver (ว่าง = ให้ Hikari เดาจาก URL) |
| `max-pool` | 3 (บีบ 1-20) | ขนาด pool |

- `safeUrl()` ปิดค่า `password=` / `pwd=` ใน URL เป็น `***` ก่อนแสดงใน log / health (TopicCatalog.java:54-56)

**คีย์ของ topic** (TopicCatalog.java:139-180 · TopicDefinition.java:11-42)

| คีย์ | ค่าเริ่ม | กติกา |
|---|---|---|
| `id` | – (บังคับ) | regex `[a-z0-9][a-z0-9._-]{1,60}` · ห้ามซ้ำ (141-147) |
| `title` | = `id` | ชื่อบนหน้าจอ |
| `description` | `""` | ส่งให้ AI อ่านด้วย |
| `group` | `ทั่วไป` | กลุ่มบนหน้าจอ |
| `datasource` | – (บังคับ) | ต้องเป็นชื่อที่ประกาศใน `datasources` (148-152) |
| `role` | `NONE` | `NONE` / `SALES_LINES` / `CUSTOMER_PROFILE` (ตัวพิมพ์ใดก็ได้ · `-` = `_`) (241-248) · `SALES_LINES` ที่เปิดใช้มีได้ **1 หัวข้อ** (158-165) |
| `requires-any` | อนุมานจาก SQL | รายการจาก `customerCode` / `tel` / `name` เท่านั้น · ไม่ระบุ = อนุมาน: ใช้ `:customerCode` → customerCode · `:tel`/`:telLast9` → tel · `:name`/`:nameKey`/`:nameLike` → name (197-221) |
| `sql` | – (บังคับ) | ขยายมาโคร `RowScope` → ตรวจ `SqlGuard` → ตัดช่องว่าง + `;` ท้าย (153-154, 174) |
| `columns[]` | ว่าง | `{name (บังคับ), label (= name), type (= text)}` · type ต้องเป็น `text` `number` `money` `date` `datetime` `percent` `badge` (223-239) |
| `max-rows` | `defaults.max-rows` | บีบ 1-5000 |
| `timeout-seconds` | `defaults.timeout-seconds` | บีบ 1-120 |
| `ai` | `true` | ส่งหัวข้อนี้ให้ AI หรือไม่ |
| `ai-rows` | `defaults.ai-rows` | บีบ 0-100 |
| `enabled` | `true` | false = ปิดชั่วคราว |

**`Role` (TopicDefinition.java:48-64)**
- `NONE` = ตารางทั่วไป + ส่งให้ AI
- `SALES_LINES` = รายการขายระดับบรรทัด ป้อนเครื่องคำนวณยอดซื้อ (เมื่อ `analytics.sales.source=topic`) · ต้องคืน alias `customer_tel, customer_name, tx_no, tx_date, material_code, material_name, category, quantity, amount, net_amount` (`category` เว้นได้) · **ไม่ถูกดึงใน `fetchAll`** (TopicDataService.java:196-198)
- `CUSTOMER_PROFILE` = โปรไฟล์ 1 แถว หน้าจอวาดเป็นการ์ด · ได้คำเตือนเมื่อพบลูกค้า > 1 ราย (TopicDataService.java:158-161)

#### 9.4.2 `TopicDataSources` — connection pool

1 Hikari pool ต่อ datasource ที่มี url (ไม่มี url = ข้าม) (TopicDataSources.java:35-67)

| ค่าตั้ง Hikari | ค่า | อ้างอิง |
|---|---|---|
| poolName | `topics-<name>` | :43 |
| maximumPoolSize | `max-pool` | :50 |
| minimumIdle | 0 | :51 |
| readOnly | true | :52 |
| autoCommit | true | :53 |
| connectionTimeout | 5000 ms | :54 |
| validationTimeout | 3000 ms | :55 |
| idleTimeout | 120000 ms | :56 |
| maxLifetime | 600000 ms | :57 |
| initializationFailTimeout | -1 (ต่อไม่ได้ตอน start ก็ยังสร้าง pool) | :59 |

- `template(name)` คืน `JdbcTemplate` ตัวใหม่ทุกครั้ง (ไม่มี = Optional.empty) (TopicDataSources.java:70-73)
- `ping(name)` ต่อฐานจริง 1 ครั้ง คืน `{url(safe), status UP/DOWN/NOT_CONFIGURED, product, readOnly, user, error, tookMs}` (TopicDataSources.java:76-99)
- ชั้นความปลอดภัย 3 ชั้น: SqlGuard → connection read-only + จำกัดแถว/เวลา → ผู้ใช้ฐานมีสิทธิ์ SELECT อย่างเดียว (ชั้นเดียวที่ฐานบังคับจริง) (SqlGuard.java:16-21)

#### 9.4.3 `SqlGuard` — กติกาตรวจ SQL ของหัวข้อ (ตรวจตอนโหลด catalog)

`validate(topicId, sql)` (SqlGuard.java:70-121) ทำตามลำดับ:

| # | กติกา | ผิด = | อ้างอิง |
|---|---|---|---|
| 1 | ต้องมี sql ไม่ว่าง | "ไม่มี sql" | :71-73 |
| 2 | ยอม `;` ท้าย 1 ตัว (ตัดออก) | – | :76-78 |
| 3 | ลบสตริง `'...'` ชื่อในเครื่องหมาย `"..."` `` `...` `` และคอมเมนต์ `--` `/* */` ออก (แทนด้วยช่องว่าง) ก่อนตรวจ | – | :82 · :127-171 |
| 4 | ห้ามมี `;` กลางคำสั่ง (หลายคำสั่ง) | "ห้ามมีหลายคำสั่ง" | :84-87 |
| 5 | ต้องขึ้นต้นด้วย `select` หรือ `with` | "ต้องขึ้นต้นด้วย SELECT หรือ WITH" | :88-92 |
| 6 | ห้ามคำ (ทั้งคำ · ไม่สนตัวพิมพ์): `insert update delete merge drop alter truncate create grant revoke call exec execute handler copy` · `replace into` `load data` `lock tables` `unlock tables` · `set @` · `pg_sleep(` `sleep(` `benchmark(` · (`REPLACE()` เดี่ยว ๆ ใช้ได้) | "พบคำสั่งที่ไม่อนุญาต" | :42-53 · :93-97 |
| 7 | ห้ามคำว่า `into` ทุกที่ (กัน SELECT ... INTO) | "ห้ามใช้ INTO" | :56 · :98-101 |
| 8 | พารามิเตอร์ `:ชื่อ` (ไม่นับ `::` cast และ `:=`) ต้องอยู่ในชุด `customerCode tel telLast9 name nameKey nameLike channel conversationId today branchId` | "ไม่รู้จักพารามิเตอร์" | :29-31 · :59 · :103-112 |
| 9 | ต้องใช้ "คีย์ลูกค้า" ≥ 1 ตัว จาก `customerCode tel telLast9 name nameKey nameLike conversationId` (`branchId` `channel` `today` ไม่นับ) | "sql ไม่ได้กรองด้วยคีย์ลูกค้าเลย" | :39-40 · :113-119 |

- ไม่มีเพดานความยาว SQL · ไม่ตรวจ JOIN / ตาราง · ไม่ parse SQL จริง (ตรวจด้วย regex บนข้อความ)
- ค่าจากลูกค้าไม่เคยต่อเข้า SQL · ผูกเป็น named parameter เสมอ (SqlGuard.java:23-24 · TopicDataService.java:144-145)
- เพดานตอนรัน (ไม่ใช่ใน SqlGuard): `setMaxRows(maxRows+1)` · `setQueryTimeout(timeoutSeconds)` · `setFetchSize(min(maxRows+1, 500))` (TopicDataService.java:139-141)

#### 9.4.4 หัวข้อใน `config/analytics-topics.yml` (ชุด CRM · PostgreSQL schema `backoffice`)

ค่าทั่วไปของไฟล์: `tenant: triplesale-crm` · `business.name/description` = ค่าของเครื่อง dev · `defaults: max-rows 100, timeout-seconds 8, ai-rows 8` · datasource `crm` (url/user/password จาก `CRM_DB_URL` `CRM_DB_USERNAME` `CRM_DB_PASSWORD` · ชุด dev มีค่าเริ่ม (ไม่คัดลอกที่นี่) · `max-pool 4`) (analytics-topics.yml:42-70)

**กติกาจับคู่ลูกค้าที่ทุกหัวข้อใช้:** มีรหัสลูกค้า → ใช้รหัสอย่างเดียว · ไม่มีรหัส → เทียบเบอร์ 9 หลักท้าย · **ไม่จับคู่ด้วยชื่อ** (analytics-topics.yml:30-32)
- เงื่อนไขรหัส: `(:customerCode <> '' AND p.code = :customerCode)`
- เงื่อนไขเบอร์: `(:customerCode = '' AND :telLast9 <> '' AND RIGHT(REGEXP_REPLACE(COALESCE(<คอลัมน์เบอร์>,''), '[^0-9]', '', 'g'), 9) = :telLast9)`
- ตัดแถวที่ลบ: `COALESCE(<t>.removestatus,'') <> 'remove'`

| id | title / group | role · max-rows | ตาราง (JOIN) | คอลัมน์ที่คืน (alias) | เงื่อนไขเพิ่ม · เรียง | อ้างอิง |
|---|---|---|---|---|---|---|
| `crm.customer.profile` | ข้อมูลลูกค้าใน CRM / ลูกค้า | CUSTOMER_PROFILE · 3 | `ggwprospect p` | `code, name, customer_type, tel, email, line_id, priority, sale_person, sale_group, marketing_channel, step_group, city, workplace, contact_date, branch` (จาก `p.code p.name p.customertype p.customertel p.prospect_email p.prospect_line p.priority p.salepersonname p.sale_groupname p.marketingchanelname p.proceduregroupname p.current_cityname p.workplace_name p.contact_date p.ggwbranchname`) | p ไม่ถูกลบ · รหัส/เบอร์ (`p.customertel`) · `{{rows:PROSPECT:p}}` · `ORDER BY p.id DESC` | :75-120 |
| `crm.leads` | โอกาสขาย (Lead) / การขาย | NONE · 50 | `ggwlead l` ⋈ `ggwprospect p` (`p.id = l.prospectid`) | `txno, txdate, lead_status, interest (l.active_status), lead_type, amount, assigned_to (l.assign_toname), sale_group (l.salegroupname), target_month, demand (l.lead_demand)` | l และ p ไม่ถูกลบ · รหัส/เบอร์ของ p · `{{rows:OPPORTUNITY:p}}` · `ORDER BY l.txdate DESC, l.id DESC` | :123-159 |
| `crm.lead.timeline` | ประวัติขั้นตอนการขาย / การขาย | NONE · 60 | `ggwleadactivitystatusitem a` ⋈ `ggwlead l` (`l.id = a.ggwleadid`) ⋈ `ggwprospect p` | `changed_at (a.changedate), lead_no (l.txno), step_group (a.proceduregroupname), step (a.procedurename), changed_by (a.emp_loginname), sale_person (a.salepersonname)` | l ไม่ถูกลบ · รหัส/เบอร์ · `{{rows:OPPORTUNITY:p}}` · `ORDER BY a.changedate DESC` | :162-190 |
| `crm.lead.products` | สินค้าที่สนใจ (จากโอกาสขาย) / การขาย | NONE · 50 | `ggwleadmaterialitem m` ⋈ `ggwlead l` ⋈ `ggwprospect p` | `lead_no, lead_date, material_code, material_name` | l ไม่ถูกลบ · รหัส/เบอร์ · `{{rows:OPPORTUNITY:p}}` · `ORDER BY l.txdate DESC` | :193-217 |
| `crm.quotations` | ใบเสนอราคา / การขาย | NONE · 50 | `ggwquotation q` ⟕ `ggwprospect p` (`p.id = q.prospectid`) | `txno, txdate, duedate, status, amount, discount (q.discount_amount), net_amount (q.netamount_after_vat), sale_person` | q ไม่ถูกลบ · รหัสของ p หรือเบอร์ของ **`q.prospect_tel`** · `{{rows:QUOTATION:q,p}}` · `ORDER BY q.txdate DESC, q.id DESC` | :220-251 |
| `crm.quotation.items` | สินค้าในใบเสนอราคา / การขาย | NONE · 80 | `ggwquotationmaterialitem i` ⋈ `ggwquotation q` ⟕ `ggwprospect p` | `quotation_no, txdate, category (i.material_categoryname), material_name, quantity, price_per_unit, net_amount (i.netamount_after_vat)` | q ไม่ถูกลบ · รหัส/เบอร์ `q.prospect_tel` · `{{rows:QUOTATION:q,p}}` · `ORDER BY q.txdate DESC, i.detailorderno` | :254-284 |

- ทุกหัวข้อไม่ระบุ `requires-any` → อนุมานได้ `[customerCode, tel]` (TopicCatalog.java:210-220)
- ไม่มีหัวข้อ `SALES_LINES` ในชุดนี้ → ถ้าตั้ง `analytics.sales.source=topic` จะไม่มีประวัติซื้อ (log ERROR) (TopicSalesHistoryRepository.java:49-53)
- ความเห็นในไฟล์ระบุว่าบนฐานหนึ่ง `ggwlead.prospectid` ไม่ตรงกับ `ggwprospect.id` เลย หัวข้อโอกาสขาย/ใบเสนอราคาจึงว่างทุกคน (analytics-topics.yml:63-66) `(ยังไม่ยืนยัน กับฐานปัจจุบัน)`

**ชุดติดตั้ง `Deploy/config/analytics-topics.yml` ต่างจากชุด dev (ผล `diff`)**
- `business.name` / `business.description` = `""` (ต้องแก้ก่อนใช้) (Deploy/analytics-topics.yml:43-44)
- `CRM_DB_URL` / `CRM_DB_USERNAME` ไม่มีค่าเริ่ม (Deploy/analytics-topics.yml:55-56)
- **ไม่มีบรรทัด `AND {{rows:...}}` ทั้ง 6 หัวข้อ** → ไม่มีเงื่อนไขสาขาเลย
- SQL ส่วนอื่น · คอลัมน์ · max-rows เหมือนกัน · `config/examples/` เหมือนกันทุกไฟล์

#### 9.4.5 ตัวอย่าง catalog (ไม่ถูกโหลด · ใช้เป็นต้นแบบ) (examples/README.md:1-14)

**`template.yml`** (ชื่อตารางสมมติ · datasource `main` จาก `MAIN_DB_*`)

| id | role | ตาราง | คืน | จับคู่ |
|---|---|---|---|---|
| `customer.profile` | CUSTOMER_PROFILE · max 3 | `customer c` | `code, name, tel` | รหัส หรือ `RIGHT(c.tel,9) = :telLast9` (template.yml:35-52) |
| `orders.recent` | NONE · max 30 | `orders o` ⋈ `customer c` | `order_no, order_date, status, net_amount` | เหมือนกัน · `ORDER BY o.order_date DESC` (template.yml:55-75) |

**`erp-red-mysql.yml`** (ERP MySQL "red2" · datasource `erp` จาก `ERP_DB_*` · `defaults.timeout-seconds 10`) — สถานะ "ร่างจากทะเบียนวิว **ยังไม่เคยรันกับฐานจริง**" (erp-red-mysql.yml:5-8)
- จับคู่ด้วย **เบอร์ 9 หลักท้ายอย่างเดียว** (รหัสลูกค้า CRM ≠ รหัสคู่ค้า ERP) · ล้างเบอร์ด้วย `REPLACE` ซ้อน (ลบ `-` ช่องว่าง `+`) เพื่อรองรับ MySQL 5.7/8 · ทุกหัวข้อมี `:telLast9 <> ''` (erp-red-mysql.yml:11-14, 25-27)
- ไม่มีมาโครสาขา (ฐานนอก) (row-and-field-access.md:21)

| id | role · max | วิว / JOIN | คืน | เงื่อนไขพิเศษ | อ้างอิง |
|---|---|---|---|---|---|
| `erp.customer.profile` | CUSTOMER_PROFILE · 3 | `view_businesspartnerbusinesspartner_form bp` | `code, name, customer_group, customer_type, mobile, phone, email, line_id, facebook, credit_term_days, credit_limit, credit_balance, branch, status` | เบอร์ตรง `bp.MOBILE` หรือ `bp.PHONE` · `ORDER BY bp.ID DESC` | :62-103 |
| `erp.sales.lines` | **SALES_LINES** · 5000 · timeout 20 · **`enabled: false`** | `view_pos_ob_header h` ⋈ `view_pos_ob_material m` (`m.POSOUTBOUNDDELIVERYID = h.ID`) ⟕ bp | 10 คอลัมน์ตามสัญญา SALES_LINES (`category` = `m.MATERIALGROUPNAME`) | เบอร์ `h.BUSINESSPARTNER_TEL` หรือ `bp.MOBILE` · `ORDER BY h.TXDATE, h.ID` · ยังไม่กรองบิลยกเลิก/บิลคืน | :109-135 |
| `erp.pos.bills` | NONE · 30 | `view_pos_ob_header h` ⟕ bp | `txno, txdate, branch, doc_type, status, amount, discount, net_amount, tax_invoice_no` | `ORDER BY h.TXDATE DESC, h.ID DESC` | :138-169 |
| `erp.member.points` | NONE · 5 | `view_pos_ob_header h` ⟕ bp | `member_code, member_name, txdate, txno, gain_point, all_point` | `MEMBERCODE` ไม่ว่าง | :172-198 |
| `erp.sale.orders` | NONE · 30 | `view_sd_so_header h` ⟕ bp | `txno, txdate, duedate, doc_type, status, amount, discount, net_amount, branch` | `ORDER BY h.TXDATE DESC, h.SALEORDERID DESC` | :201-232 |
| `erp.sale.order.items` | NONE · 80 | `view_sd_so_materail m` ⋈ `view_sd_so_header h` ⟕ bp | `so_no, txdate, category, material_code, material_name, quantity, price_per_unit, net_amount` | `SELECT DISTINCT` (วิวคืน 1 แถวต่อ serial) | :235-266 |
| `erp.ar.outstanding` | NONE · 50 | `view_arar_report a` ⟕ bp | `txno, txdate, duedate, overdue_days (DATEDIFF(:today, a.DUEDATE)), doc_type, status, net_amount, remain_amount` | `a.REMAIN_AMOUNT > 0` · `ORDER BY a.DUEDATE` | :271-301 |
| `erp.receipts` | NONE · 30 | `view_ar_rv_header r` ⟕ bp (`bp.CODE = r.businesspartnercode`) | `txno, txdate, doc_type, status, pay_amount, net_amount, branch` | คอลัมน์วิวนี้ตัวเล็ก | :305-332 |

- เรื่องที่ไฟล์บอกว่า "ต้องยืนยันกับทีม ERP": คีย์จับคู่ CRM↔ERP · ค่า STATUS ของเอกสารยกเลิก · ประเภทเอกสารขาย/คืน · ความหมาย `ALL_POINT` / `GAIN_POINT` (erp-red-mysql.yml:10-22)
- "ทางเลือก B" (ถ้ารหัสลูกค้า CRM = รหัส ERP): ใช้ `bp.CODE = :customerCode` ก่อน แล้วค่อยเบอร์ (erp-red-mysql.yml:334-344)

#### 9.4.6 ประวัติการซื้อ: `SalesHistoryRepository`

- เลือกตัวด้วย `analytics.sales.source`: `csv` (ค่าเริ่ม / ไม่ตั้ง) → `CsvSalesHistoryRepository` · `topic` → `TopicSalesHistoryRepository` (CsvSalesHistoryRepository.java:44 · TopicSalesHistoryRepository.java:38)
- ค่าอื่น (เช่น `jdbc` ที่ ANALYTICS.md:95-122 แนะนำ) ไม่มีคลาสรองรับ → ไม่มี bean `(ยังไม่ยืนยัน: น่าจะทำให้แอป start ไม่ขึ้น)`
- `CustomerAnalyticsService` เรียก `find(identity)` · ค่าเริ่มของ interface = `findByCustomer(identity.tel(), identity.name())` (SalesHistoryRepository.java:31-33 · CustomerAnalyticsService.java:108)
- `MatchResult(transactions, matchedBy, matchedKey)` · `MatchType` = `CODE` / `TEL` / `NAME` / `NONE` (SalesHistoryRepository.java:42-62)

**`SaleTxn` (SaleTxn.java:22-33)**

| ฟิลด์ | ชนิด | ความหมาย |
|---|---|---|
| `customerTel` | String | เบอร์ในเอกสารขาย |
| `customerName` | String | ชื่อในเอกสารขาย |
| `txNo` | String | เลขบิล (หลายบรรทัดเลขเดียว = 1 บิล) |
| `txDate` | LocalDate | วันที่ขาย |
| `materialCode` | String | รหัสสินค้า |
| `materialName` | String | ชื่อสินค้า |
| `quantity` | double | จำนวน |
| `amount` | double | ยอดก่อนภาษี (ไม่ใช้ในการคำนวณ) |
| `netAmount` | double | ยอดสุทธิหลังภาษี (ใช้คิดยอดซื้อทุกตัว) |
| `categoryHint` | String | หมวดจากระบบต้นทาง (ว่างได้) |

- `category()` = `categoryHint` (ตัดช่องว่าง) ถ้าไม่ว่าง ไม่งั้น `ProductCategory.of(materialName)` (SaleTxn.java:49-53)

**`CsvSalesHistoryRepository` (demo)**
- ไฟล์: `analytics.sales.csv` (Spring Resource) · UTF-8 · บรรทัดแรกเป็นหัว (ข้าม) · แยกคอลัมน์ด้วย `Csv.split` (รองรับ `"..."` · `,` ในเครื่องหมายคำพูด · `""` = `"`) (CsvSalesHistoryRepository.java:83-115 · Csv.java:22-50)
- คอลัมน์ (ตามลำดับ · ต้องมี ≥ 11 คอลัมน์ ไม่งั้นข้ามบรรทัด + WARN) (CsvSalesHistoryRepository.java:28-32, 53-62, 106-109)

| index | หัวคอลัมน์ | ใช้เป็น |
|---|---|---|
| 0 | `VAT_BUSINESSPARTNER_TEL` | customerTel |
| 1 | `VAT_BUSINESSPARTNER_NAME` | customerName |
| 2 | `txno` | txNo |
| 3 | `txdate` | txDate รูป `M/d/yyyy` (Locale.US) · parse ไม่ได้ = ข้ามแถว |
| 4 | `MOVEMENTTYPECODE` | **ไม่ใช้** |
| 5 | `MATERIALID` | **ไม่ใช้** |
| 6 | `MATERIALCODE` | materialCode |
| 7 | `MATERIALNAME` | materialName |
| 8 | `QUANTITY` | quantity (ลบ `,` · parse ไม่ได้ = 0) |
| 9 | `AMOUNT` | amount |
| 10 | `NETAMOUNT_AFTER_VAT` | netAmount |

- โหลดทั้งไฟล์ตอน start · ทำ index 2 ชุด: `CustomerKey.tel` → แถว · `CustomerKey.name` → แถว (CsvSalesHistoryRepository.java:129-161)
- **เลื่อนวันที่ (demo):** `shift-dates-to-today=true` → `shiftDays = days(วันที่มากสุดในไฟล์, วันนี้)` แล้วบวกทุกแถว (CsvSalesHistoryRepository.java:117-128, 142)
- `findByCustomer`: เบอร์ก่อน (`MatchType.TEL`, key = เบอร์รูปมาตรฐาน) → ไม่เจอค่อยชื่อ (`NAME`, key = ชื่อดิบ) → ไม่เจอ = `NONE` (CsvSalesHistoryRepository.java:168-184) · ไม่ใช้ `customerCode`
- `sourceName()` = `csv:<location>` (+ ` (shift +Nd)`) · `totalRows()` = จำนวนแถวที่โหลด (CsvSalesHistoryRepository.java:187-194)
- `categoryHint` = null เสมอ → หมวดมาจาก `ProductCategory` (CsvSalesHistoryRepository.java:138-147 · SaleTxn.java:35-40)

**`TopicSalesHistoryRepository` (ฐานจริง)** (TopicSalesHistoryRepository.java:59-130)
1. ไม่มีหัวข้อ SALES_LINES ที่เปิดใช้ / identity ว่าง → `NONE`
2. `topics.fetch(def, identity)` · ผลไม่ใช่ `OK` หรือไม่มีแถว (รวม ERROR/TIMEOUT) → `NONE` (เหตุจริงอยู่ใน log) (70-75)
3. ต่อแถว: ไม่มี `tx_no` หรือ `tx_date` (ต้องยาว ≥ 10 ตัว parse `yyyy-MM-dd`) → ข้าม + WARN นับจำนวน (82-87, 104-107, 148-158)
4. ตัวเลข: Number ตรง ๆ หรือ parse ข้อความ (ลบ `,`) · ไม่ได้ = 0 (136-145)
5. `matchedBy`: มี `customerCode` → `CODE` · ไม่งั้นถ้ามีแถวที่ `customer_tel` ลงท้ายด้วย telLast9 → `TEL` · ไม่งั้น `NAME` (88-91, 112-115)
6. `sourceName()` = `topic:<id>@<datasource>` · `totalRows()` = -1 (120-130)
- ไม่เลื่อนวันที่ (ข้อมูลจริงแสดงวันจริง) (TopicSalesHistoryRepository.java:35)

#### 9.4.7 `ProductCategory` — เดาหมวดจากชื่อสินค้า (ProductCategory.java:54-76)

1. ชื่อว่าง = `อื่นๆ`
2. ตรวจกฎตามลำดับ (`contains` ไม่สนตัวพิมพ์) · เจอตัวแรก = หมวดนั้น (ProductCategory.java:22-32)

| ลำดับ | หมวด | คำค้นในชื่อ |
|---|---|---|
| 1 | ทองคำแท่ง | `ทองคำแท่ง`, `ทองแท่ง` |
| 2 | สร้อยข้อมือ | `สร้อยข้อมือ` |
| 3 | สร้อยคอ | `สร้อยคอ` |
| 4 | กำไล | `กำไล` |
| 5 | แหวน | `แหวน` |
| 6 | ต่างหู | `ต่างหู` |
| 7 | จี้ | `จี้`, `พระ` |
| 8 | เพชร | `เพชร`, `cts`, `ct.` |
| 9 | บริการ/ค่าแก้ | `ค่าแก้`, `ค่าบริการ`, `รายได้`, `ค่าจ้าง` |

3. ไม่เจอ → ดู 2 ตัวอักษรแรกของชื่อ (ตัวใหญ่): `JR` แหวน · `JE` ต่างหู · `JB` กำไล · `JN` สร้อยคอ · `JP` จี้ · `JW` สร้อยข้อมือ (ข้อสมมติ ต้องตรวจกับ ERP) (ProductCategory.java:34-49, 67-74)
4. ไม่เจอเลย = `อื่นๆ`

#### 9.4.8 `CustomerKey` — รูปเทียบเบอร์/ชื่อ

- `tel(raw)`: เอาแต่ตัวเลข · ขึ้นต้น `66` และยาว ≥ 11 → แทน `66` ด้วย `0` (CustomerKey.java:26-35)
- `name(raw)`: ตัดช่องว่าง + ตัวเล็ก + ยุบช่องว่าง → ตัดคำนำหน้าตัวแรกที่ตรง (`นางสาว นาง นาย คุณ ด.ช. ด.ญ. บริษัท บจก. บมจ. บ. หจก. ห้าง mr. mrs. ms. miss`) → ตัดคำลงท้ายตัวแรกที่ตรง (`จำกัด (มหาชน) สำนักงานใหญ่` · `จำกัด (มหาชน)` · `จำกัด (สำนักงานใหญ่)` · `สำนักงานใหญ่` · `จำกัด` · `co.,ltd.` · `co., ltd.` · `ltd.`) → ยุบช่องว่างอีกรอบ (CustomerKey.java:11-20, 38-59)
- ตัดคำนำหน้าแบบ `startsWith` ไม่ดูขอบคำ (เช่นชื่อที่ขึ้นต้นด้วยตัวอักษรชุดเดียวกับ "นาย" จะถูกตัด) — ดู GAPS

---

### 9.5 Endpoints (พบ 9 เส้น · บันทึกครบ 9)

base path ใน chat-bot = `/api/analytics` (CustomerAnalyticsController.java:36-37 · TopicController.java:33-34) · ตอนติดตั้งจริงมี context path นำหน้าจาก `APP_CONTEXT_PATH` (Deploy/README.md) · ผ่าน CRM war = `/ai-api/api/analytics/...` (AnalyticsApiProxy.java:5-7, 55)

#### 9.5.1 ตารางสรุป

| # | method + path | กุญแจ `X-Analytics-Key` | ผ่าน proxy ของ war ได้ | หน้าที่ | อ้างอิง |
|---|---|---|---|---|---|
| E1 | `POST /api/analytics/customer?withInsight=false` | ต้องมี | ได้ | วิเคราะห์ลูกค้า 1 ห้อง (ตัวเลข + กราฟ + คะแนน · AI ถ้า `withInsight=true`) | CustomerAnalyticsController.java:62-78 |
| E2 | `POST /api/analytics/customer/insight` | ต้องมี | ได้ | คำบรรยาย + ข้อเสนอแนะจาก AI ของห้องที่วิเคราะห์แล้ว | CustomerAnalyticsController.java:85-102 |
| E3 | `POST /api/analytics/customer/ask` | ต้องมี | ได้ | ถาม AI ต่อเนื่องเรื่องลูกค้าของห้องนี้ | CustomerAnalyticsController.java:105-134 |
| E4 | `DELETE /api/analytics/customer/{conversationId}` | ต้องมี | ได้ (หน้าจอไม่เรียก) | ล้างผลในหน่วยความจำของห้อง | CustomerAnalyticsController.java:136-142 |
| E5 | `GET /api/analytics/health` | **ไม่ต้อง** | ได้ | สถานะส่วนวิเคราะห์ | CustomerAnalyticsController.java:144-147 · WebConfig.java:37-38 |
| E6 | `GET /api/analytics/topics` | ต้องมี | ได้ (path ไม่มี `/topics/`) | รายชื่อหัวข้อใน catalog | TopicController.java:47-53 |
| E7 | `GET /api/analytics/topics/health` | ต้องมี | **ไม่ได้ (404 ที่ war)** | สถานะ catalog + ping ฐาน | TopicController.java:55-58 · AnalyticsApiProxy.java:134-147 |
| E8 | `POST /api/analytics/customer/topics` | ต้องมี | ได้ | ผลข้อมูลจริงรายหัวข้อของห้องที่วิเคราะห์แล้ว | TopicController.java:64-73 |
| E9 | `POST /api/analytics/topics/query?topic=` | ต้องมี | **ไม่ได้ (404 ที่ war)** | ดึงข้อมูลจริงตรงด้วยคีย์ลูกค้า (ผู้ดูแล) | TopicController.java:80-98 · AnalyticsApiProxy.java:134-147 |

- ทุก response ตั้ง `Content-Type: application/json;charset=UTF-8` (CustomerAnalyticsController.java:40 · TopicController.java:37)
- กุญแจไม่ผ่าน = 401 `{"error":"unauthorized"}` · ระบบไม่ได้ตั้งกุญแจแต่บังคับ = 503 `{"error":"service_key_not_configured"}` (AnalyticsApiKeyInterceptor.java:71-87 · ดู 9.2)
- ไม่มี Bean Validation · ไม่มี `@ControllerAdvice` ของส่วนนี้ → body ที่อ่านไม่ได้ / JSON ผิดรูป = error มาตรฐานของ Spring `(ยังไม่ยืนยัน รูป body)`
- ไม่มี paging · ไม่มี sort · ไม่มี idempotency key

#### 9.5.2 Request body `CustomerAnalyticsRequest` (ใช้ใน E1 และ E9)

ทุกช่องไม่บังคับ · ไม่มีเพดานความยาว · ไม่ตรวจรูปแบบ (CustomerAnalyticsRequest.java:16-52)

| ช่อง JSON | ชนิด | ความหมาย | ใช้ที่ |
|---|---|---|---|
| `conversationId` | string | เลขห้องแชท (uuid ของบริการแชท · ตัวเลขแบบเดิมก็ได้) · เป็นคีย์ของ cache ทุกตัว | :18-19 |
| `channel` | string | ช่องทาง (LINE / Facebook ฯลฯ) · → `:channel` | :20 |
| `displayName` | string | ชื่อที่แสดงในห้อง (ยังไม่ผูก = ชื่อโปรไฟล์โซเชียล) | :21-22 |
| `prospectName` | string | ชื่อลูกค้าที่ผูกแล้ว | :23 |
| `prospectCode` | string | รหัสลูกค้า CRM → `:customerCode` | :24 |
| `phone` | string | เบอร์ → `:tel`, `:telLast9` | :25 |
| `linked` | boolean | ห้องผูกลูกค้าแล้วไหม (ค่าเริ่ม false) | :26 |
| `locale` | string | ความเห็นในโค้ดบอก "th/en กำหนดภาษาของ AI" แต่ **ไม่มีโค้ดอ่านค่านี้** (grep พบแค่ getter/setter) | :27-28, 138-143 |
| `messages[]` | list | ข้อความในห้อง (ดูตารางล่าง) · ค่าเริ่ม `[]` | :29 |
| `branchId` | string | สาขาของห้อง → `branchKey()`: ว่าง = 0 · ตัวเลข 1-18 หลัก = ค่านั้น · อื่น ๆ (uuid) = -1 | :41, 61-67 |
| `branchCode` | string | แสดงผลใน `scope` | :42 |
| `branchName` | string | แสดงผลใน `scope` + ข้อเท็จจริง AI | :43 |
| `channelId` | string | ใช้ใน log เท่านั้น | :44-45 |
| `prospectScope` | string | `OTHER_BRANCH` / `UNASSIGNED_BRANCH` / ว่าง | :46-50 |
| `company` | `CompanyKnowledge` | `{key, channelType, profile[], rules[]}` · item = `{title, detail, specific}` · ข้อมูลร้าน/กฎของสาขาให้ AI | :51-52 · CompanyKnowledge.java:21-45 |

`messages[]` = `ChatMessage` (CustomerAnalyticsRequest.java:208-262)

| ช่อง | ชนิด | ความหมาย |
|---|---|---|
| `from` | string | `customer` = ลูกค้า (ไม่สนตัวพิมพ์) · ค่าอื่นทุกค่า = ฝั่งร้าน (`agent`) (:219-221) |
| `type` | string | `text` `image` `sticker` `video` `audio` `file` `location` `product` (ไม่ใช้คำนวณ) |
| `text` | string | ข้อความ |
| `sentAt` | string | เวลา ISO-8601 (มี / ไม่มี offset ได้ · ดู 9.6.2) |
| `internal` | boolean | true = โน้ตภายใน → ตัดทิ้งก่อนคำนวณ |

> ช่องตัวตน + สาขา + company **ไม่มาจากเบราว์เซอร์** เมื่อเรียกผ่าน war: proxy เขียนทับด้วยค่าจริงของห้อง (AnalyticsApiProxy.java:345-380 · CustomerAnalyticsRequest.java:31-35) · เรียกตรงด้วยกุญแจ = เชื่อค่าที่ส่งมาทั้งหมด (ดู 9.2.2)

#### 9.5.3 E1 `POST /api/analytics/customer`

- **query:** `withInsight` boolean ค่าเริ่ม `false` (CustomerAnalyticsController.java:63-64)
- **body:** `CustomerAnalyticsRequest`

**ขั้นตอน** (CustomerAnalyticsService.java:101-190)
1. `identity = CustomerIdentity.from(req)` (:107)
2. `match = salesRepository.find(identity)` → ประวัติซื้อ (CSV หรือหัวข้อ SALES_LINES) (:108)
3. เริ่มดึงหัวข้อทั้งหมดเบื้องหลัง `topicData.fetchAllAsync(identity)` **ไม่รอ** · ถ้ามี `conversationId` เก็บ future ใน `topicCache` (:111-114)
4. `PurchaseAnalyticsService.analyze(transactions)` · `ChatAnalyticsService.analyze(messages)` (:117-118)
5. `scoring.score(...)` · `scoring.segments(...)` (:121-122)
6. `facts = insightAi.buildFacts(...)` (ข้อความข้อเท็จจริงให้ AI) · `branchBusiness = insightAi.branchBusiness(req)` (:125-128)
7. ถ้ามี `conversationId`: เก็บ `factsCache` · `fallbackCache` (ตัวสร้างคำบรรยายตามกฎ) · `businessCache` (null = ลบ) (:129-138)
8. ถ้า `withInsight=true`: **รอ** topics (`await` เพดาน `topic-wait-ms + 2000`) → `describe(facts + factsText(...))` (เรียก Bedrock) (:142-145, 242-255)
9. ประกอบ `charts` · `customer` · `meta` · `scope` แล้ว log 1 บรรทัด (:147-181)
10. คืน response · `generatedAt` = `LocalDateTime.now()` รูป ISO ไม่มีโซนเวลา (:183-189)
11. controller: สำเร็จ + มี `conversationId` → ลบประวัติ "ถาม AI" ของห้อง (`askThreads.remove`) (CustomerAnalyticsController.java:67-69)

**ผล**
- 200 + `CustomerAnalyticsResponse` (ดู 9.5.10)
- `withInsight=false` → `insight = null` · `recommendations = []` · `meta.aiFallback = false` · `meta.aiError = null` (CustomerAnalyticsService.java:161-162, 187-188)
- exception ใด ๆ → 500 `{"error":"วิเคราะห์ข้อมูลลูกค้าไม่สำเร็จ"}` (ไม่ส่งข้อความ exception ออก) + log ERROR (CustomerAnalyticsController.java:71-77)
- AI ล้ม **ไม่ทำให้ 500**: ได้คำบรรยายตามกฎ + `meta.aiFallback=true` (CustomerInsightAiService.java:360-364)
- topics ล้ม/ช้า ไม่ทำให้ 500: ได้ชุดว่าง (CustomerAnalyticsService.java:241-255)

**ผลข้างเคียง:** เขียน cache 4 ตัว + ลบ askThreads ของห้อง · query ฐานของหัวข้อ (อ่านอย่างเดียว) · เรียก Bedrock ถ้า `withInsight=true` · ไม่เขียนฐานข้อมูลใด ๆ

#### 9.5.4 E2 `POST /api/analytics/customer/insight`

- **body:** `{ "conversationId": "<string>" }` (คลาส `AskRequest` · ช่อง `question` ไม่ใช้) (CustomerAnalyticsController.java:150-153)
- **ขั้นตอน:** `analytics.insight(id)` → `cachedFacts(id)` = `factsCache[id] + factsText(await(topicCache[id]), withCatalogBusiness = !businessCache.containsKey(id))` → ไม่มี = null → `describe(facts, businessCache[id], fallbackCache[id])` (CustomerAnalyticsService.java:197-203, 217-227)
- **200:** `{conversationId, insight, recommendations, model, latencyMs, aiFallback, aiError}` (CustomerAnalyticsController.java:93-101)
- **409:** ยังไม่เคยเรียก E1 ของห้องนี้ (หรือ restart แล้ว หรือ `conversationId` null) → `{"error":"ยังไม่มีผลวิเคราะห์ของห้องนี้","hint":"เรียก POST /api/analytics/customer ก่อน"}` (:88-92)
- ไม่มี try/catch ใน controller แต่ `describe()` จับ exception เองแล้วคืน fallback (CustomerInsightAiService.java:360-364)
- **เรียก Bedrock ทุกครั้งที่เรียก** (ไม่ cache ผล AI)

#### 9.5.5 E3 `POST /api/analytics/customer/ask`

- **body:** `{ "conversationId": "<string>", "question": "<string>" }` · ไม่มีเพดานความยาวคำถาม
- **ขั้นตอน** (CustomerAnalyticsController.java:105-134)
  1. `question` trim · ว่าง → 400 `{"error":"question ต้องไม่เป็นค่าว่าง"}` (:107-111)
  2. `facts = cachedFacts(id)` · null → 409 `{"error":"ยังไม่มีผลวิเคราะห์ของห้องนี้","hint":"เรียก POST /api/analytics/customer ก่อน แล้วถามอีกครั้ง"}` (:112-117)
  3. `thread = askThreads.computeIfAbsent(id ?: "", new ArrayList)` (:119-121)
  4. `answer = insightAi.ask(facts, cachedBusiness(id), thread, question)` (Bedrock · ดู 9.7.6) (:122)
  5. `thread.add(question)` · `thread.add(answer)` (:123-124)
- **200:** `{conversationId (String.valueOf), question, answer}` (:125-128)
- **500:** exception → `{"error":"ถาม AI ไม่สำเร็จ"}` + log ERROR (:129-133) · ไม่มี fallback ตามกฎ
- **ผลข้างเคียง:** ต่อท้ายประวัติถาม-ตอบในหน่วยความจำ (โตไม่จำกัด · ใช้แค่ 6 ข้อความท้าย)

#### 9.5.6 E4 `DELETE /api/analytics/customer/{conversationId}`

- ลบ `factsCache` `fallbackCache` `topicCache` `businessCache` `askThreads` ของห้อง (CustomerAnalyticsService.java:257-264 · CustomerAnalyticsController.java:136-142)
- **200 เสมอ** (มีหรือไม่มีก็ตาม): `{"conversationId": "<id>", "cleared": true}`
- ไม่ยกเลิก query ของ topics ที่ยังวิ่งอยู่ `(ยังไม่ยืนยัน: future ยังทำงานจนจบ)`

#### 9.5.7 E5 `GET /api/analytics/health` (ไม่ต้องใช้กุญแจ)

`{status:"UP", salesSource, salesRows, model, cachedConversations, topicsActive}` (CustomerAnalyticsService.java:270-280)
- `salesSource` = `csv:<location>[ (shift +Nd)]` หรือ `topic:<id>@<ds>` · `salesRows` = จำนวนแถว CSV หรือ -1 · `model` = model id · `cachedConversations` = ขนาด `factsCache`
- `status` เป็น `UP` คงที่ (ไม่ตรวจอะไรจริง)

#### 9.5.8 E6 `GET /api/analytics/topics` และ E7 `GET /api/analytics/topics/health`

**E6** → `{active, topics:[...]}` (TopicController.java:47-53) · `topics` = หัวข้อที่ `enabled` เท่านั้น (ไม่มี SQL) แต่ละตัว: `{id, title, description, group, role, requiresAny, columns[{name,label,type}]}` (TopicDataService.java:377-392)

**E7** → `TopicDataService.health()` (TopicDataService.java:342-375)

| ช่อง | ความหมาย |
|---|---|
| `active` | `catalog.isActive()` |
| `servingRealData` | active และ servable (มีกุญแจ หรือยอมไม่มีกุญแจ) |
| `tenant` | จาก YAML |
| `catalogFile` · `catalogFound` | ที่อยู่ไฟล์ · พบไหม |
| `business` | `{name, description}` |
| `datasources` | ผล `ping` ทุกตัว: `{url(safe), status UP/DOWN/NOT_CONFIGURED, product, readOnly, user, error, tookMs}` (**ต่อฐานจริงทุกครั้งที่เรียก**) |
| `topics[]` | `{id, title, group, datasource, role, enabled, ai, requiresAny}` (รวมหัวข้อที่ปิด) |
| `problems[]` | ปัญหาตอนโหลด catalog |
| `status` | `OFF` (ไม่ active) · `LOCKED` (ไม่ servable) · `DEGRADED` (มี problems หรือฐานใดไม่ UP) · `UP` |

- war บล็อก path ที่มี `/analytics/topics/` → E7 ใช้ได้เฉพาะเรียกตรง (ผู้ดูแล) (AnalyticsApiProxy.java:134-147)
- `user` = ชื่อผู้ใช้ฐานจริง ออกใน response (หลังกุญแจ) — ดู GAPS

#### 9.5.9 E8 `POST /api/analytics/customer/topics` และ E9 `POST /api/analytics/topics/query`

**E8** (TopicController.java:64-73)
- body `{ "conversationId": "<string>" }` (`ConversationRef` :111-113)
- `analytics.topics(id)`: ไม่มีใน `topicCache` → 409 `{"error":"ยังไม่มีผลวิเคราะห์ของห้องนี้","hint":"เรียก POST /api/analytics/customer ก่อน"}` · มี → รอ future (เพดาน `topic-wait-ms + 2000` · ไม่ทัน = ชุดว่าง) (CustomerAnalyticsService.java:234-255)
- **ไม่ยิง query ซ้ำ** ใช้ผลที่ E1 เริ่มไว้
- 200 → `wrap(bundle)`

**E9** (TopicController.java:80-98)
- body `CustomerAnalyticsRequest` (ใช้แค่ช่องตัวตน + สาขา + channel) · query `topic` (ไม่บังคับ)
- `identity.isEmpty()` (ไม่มีรหัส เบอร์ และชื่อ) → 400 `{"error":"ต้องส่งคีย์ลูกค้าอย่างน้อย 1 อย่าง","hint":"prospectCode, phone, prospectName หรือ displayName"}` (:83-88)
- มี `topic`: `topics.fetch(topic.trim(), identity)` · ไม่มี / ปิดอยู่ → 404 `{"error":"ไม่มีหัวข้อ '<topic>' หรือหัวข้อถูกปิดไว้"}` (ค่า `topic` ดิบต่อลงข้อความ) · มี → 200 + `TopicResult` ตัวเดียว (ไม่ห่อ) (:89-96)
- ไม่มี `topic`: 200 + `wrap(topics.fetchAll(identity))` (:97) · `fetchAll` ไม่รวม SALES_LINES
- ดึงหัวข้อ SALES_LINES ได้ด้วย `?topic=<id>` (fetch ไม่ตัด role) (TopicDataService.java:113-115)
- **ไม่ใช้ cache · ยิง query ทุกครั้ง**

**`wrap(bundle)`** (TopicController.java:100-108) = `{active, tenant, generatedAt, tookMs, topics: [TopicResult...]}` · `generatedAt` = เวลาที่ bundle สร้าง (TopicDataService.java:100-109)

**`TopicResult`** (TopicResult.java:19-33)

| ช่อง | ชนิด | ความหมาย |
|---|---|---|
| `id` `title` `description` `group` | string | จาก catalog |
| `role` | enum | `NONE` / `SALES_LINES` / `CUSTOMER_PROFILE` |
| `status` | enum | `OK` มีแถว · `EMPTY` ไม่มีแถว · `SKIPPED` ไม่ได้รัน (ขาดคีย์) · `ERROR` · `TIMEOUT` (TopicResult.java:35-46) |
| `message` | string | ข้อความไทยอธิบายสถานะ (ดูตาราง 9.5.11) |
| `columns[]` | `{name,label,type}` | ผล OK/EMPTY: จาก catalog โดยแปลง `name` เป็นตัวเล็ก · ไม่ประกาศ = ทุกคอลัมน์ที่ query คืน (`name` ตัวเล็ก · `label` = ชื่อเดิม · type `text`) (TopicDataService.java:468-479) · ผล SKIPPED/ERROR: `columns` ของ catalog ตามที่เขียน (TopicResult.java:55-61) |
| `rows[]` | list of map | key = ชื่อคอลัมน์ **ตัวเล็ก** · ค่าแปลงตาม 9.5.12 · **คืนทุกคอลัมน์ที่ SELECT แม้ไม่ประกาศใน columns** |
| `rowCount` | int | จำนวนแถวที่คืน |
| `truncated` | boolean | true = มีแถวเกิน `max-rows` (ตัดเหลือ max-rows) |
| `tookMs` | long | เวลาที่ใช้ |
| `source` | string | ชื่อ datasource ของหัวข้อ (TopicResult.java:17, 52) |

#### 9.5.10 Response `CustomerAnalyticsResponse` (E1)

(CustomerAnalyticsResponse.java:13-220)

| ช่อง | ชนิด / ช่องย่อย | มาจาก |
|---|---|---|
| `conversationId` | string | request |
| `generatedAt` | string ISO local (ไม่มีโซน) | CustomerAnalyticsService.java:185 |
| `customer` | `{displayName, prospectName, prospectCode, phone, channel, linked, matchedBy, hasPurchaseHistory}` · `matchedBy` = `CODE`/`TEL`/`NAME`/`NONE` · `hasPurchaseHistory` = `orderCount > 0` | :29-40 · Service:156-159 · **คืนเบอร์กลับใน response** |
| `scope` | `{branchId, branchCode, branchName, profileItems, ruleItems, prospectScope}` · ค่าว่าง = null · items นับเฉพาะ item ไม่ว่าง | :53-55 · Service:166-173 |
| `purchase` | `{orderCount, itemCount, totalQuantity, totalAmount, avgPerOrder, maxOrderAmount, minOrderAmount, firstPurchaseDate, lastPurchaseDate, daysSinceLastPurchase, customerAgeDays, avgDaysBetweenOrders, ordersPerMonth, topProductName, topCategory, trend, trendPercent, topProducts[], recentOrders[]}` | :58-84 · สูตร 9.6.1 |
| `purchase.topProducts[]` | `{name, category, orders, quantity, amount}` | :86 |
| `purchase.recentOrders[]` | `{txNo, date, items, amount, mainProduct}` | :89 |
| `chat` | `{totalMessages, customerMessages, agentMessages, firstMessageAt, lastMessageAt, activeDays, spanDays, avgCustomerMsgChars, avgReplyMinutes, priceAsks, promoAsks, productAsks, buyIntentSignals, hesitationSignals, complaintSignals, topKeywords[], interestedCategories[], peakHour, hourHistogram[24], weekdayHistogram[7]}` | :93-121 · สูตร 9.6.2 |
| `chat.topKeywords[]` / `interestedCategories[]` | `{word, count}` | :123 |
| `scores` | `{engagement, purchase, loyalty, interest, response, overall, level, levelLabel, notes[]}` | :127-139 · สูตร 9.6.3 |
| `scores.notes[]` | `{key, label, value, note}` | :141 |
| `segments[]` | `{code, label, tone, reason}` | :145 · 9.6.5 |
| `charts` | `{purchaseTrend[], categoryMix[], scoreRadar[], orderGapHistogram[], chatActivity[], interestTimeline[], chatHeatmap[]}` | :149-158 · 9.6.6 |
| `charts.purchaseTrend[]` | `{label, month, amount, orders}` | :160 |
| `charts.categoryMix[]` | `{label, amount, orders, percent}` | :163 |
| `charts.scoreRadar[]` | `{key, label, value}` | :166 |
| `charts.orderGapHistogram[]` | `{label, count}` | :169 |
| `charts.chatActivity[]` | `{hour, count}` | :172 |
| `charts.interestTimeline[]` | `{label, month, messages, priceAsks}` | :175 |
| `charts.chatHeatmap[]` | `{weekday, hour, count}` | :178 |
| `insight` | `{headline, summary, behaviour[], risks[], persona, tone, priceSensitivity, promoInterest, buyingProbability, expectedNextPurchaseDays, bestContactTime}` หรือ null | :182-197 · 9.7 |
| `recommendations[]` | `{type, title, detail, priority}` | :200-208 · 9.7 |
| `meta` | `{model, latencyMs, aiFallback, aiError, salesSource, salesRowsLoaded}` | :211-220 · Service:161-163 |

- เงินทุกช่องเป็น `double` (ไม่ใช่ string ทศนิยม) · วันที่ `YYYY-MM-DD` · เวลาแชท ISO local (ดู 9.6)
- ตัวเลขทุกตัวมาจากโค้ด · AI เขียนได้แค่ `insight` กับ `recommendations` (CustomerAnalyticsResponse.java:8-11)

#### 9.5.11 ข้อความสถานะของ TopicResult (`message`)

| สถานะ | เงื่อนไข | ข้อความ | อ้างอิง |
|---|---|---|---|
| ERROR | ไม่ servable (ไม่ได้ตั้งกุญแจ และไม่ยอมไม่มีกุญแจ) | "ยังไม่เปิดให้บริการข้อมูลจริง: ต้องตั้ง ANALYTICS_API_KEY ของบริการนี้ก่อน" | TopicDataService.java:118-121 |
| SKIPPED | identity ว่าง | "ยังไม่มีข้อมูลระบุตัวลูกค้า (รหัสลูกค้า/เบอร์โทร/ชื่อ)" | :123-125 |
| SKIPPED | ไม่มีคีย์ใน `requiresAny` | "หัวข้อนี้ต้องใช้ <คีย์> ซึ่งห้องแชทนี้ยังไม่มี" | :126-129 |
| ERROR | ไม่มี pool ของ datasource | "ยังไม่ได้ตั้งค่าการเชื่อมต่อฐานข้อมูล '<ds>'" | :130-134 |
| OK | มีแถว | `null` · ยกเว้น CUSTOMER_PROFILE ที่ได้ > 1 แถว หรือถูกตัด = "พบลูกค้ามากกว่า 1 รายที่ตรงกับเบอร์โทรนี้" (หรือ "…รหัสนี้") + " — ข้อมูลหัวข้ออื่นอาจรวมของหลายราย ควรผูกห้องแชทกับลูกค้าให้ชัดเจนก่อนใช้ตัดสินใจ" | :155-163 |
| EMPTY | ไม่มีแถว | `null` | :162-163 |
| TIMEOUT | `QueryTimeoutException` / `SQLTimeoutException` | "ใช้เวลาเกิน N วินาที" | :165-170, 179-184 |
| TIMEOUT | ไม่เสร็จในเพดานรวมของ `fetchAll` | "ยังไม่เสร็จภายในเพดานรวม X ms" (ยกเลิก task) | :204-228 |
| ERROR | อื่น ๆ → `publicReason` | SQLState `08`/connection: "เชื่อมต่อฐานข้อมูล … ไม่ได้" · `28`: "ล็อกอิน … ไม่ผ่าน" · `42`: "คำสั่ง SQL … ใช้กับฐานข้อมูลไม่ได้" · อื่น: "ดึงข้อมูลไม่สำเร็จ" + " (รายละเอียดอยู่ใน log ของบริการ)" | :171-176, 501-515 |

#### 9.5.12 การแปลงค่าในแถว (`jsonValue`) (TopicDataService.java:406-467)

| ชนิดจากฐาน | ค่าใน JSON |
|---|---|
| `BigDecimal` จำนวนเต็ม | `long` |
| `BigDecimal` มีทศนิยม | `double` |
| `Timestamp` / `LocalDateTime` | `yyyy-MM-ddTHH:mm:ss` |
| `java.sql.Date` / `LocalDate` | `yyyy-MM-dd` |
| Temporal อื่น / `Time` | `toString()` |
| binary (`byte[]` / Blob) | ข้อความ "(ข้อมูลไบนารี)" |
| `Clob` | 500 ตัวแรก |
| string | trim · ยาวเกิน 500 = ตัด + `…` |
| อื่น ๆ | ค่าเดิม |

---

### 9.6 สูตรตัวเลข คะแนน และกลุ่มลูกค้า (คำนวณในโค้ดทั้งหมด · ไม่ใช้ AI)

หลัก: ตัวเลขทุกตัวบนหน้าจอมาจากโค้ด · AI ได้รับตัวเลขชุดเดียวกันเป็น "ข้อเท็จจริง" และถูกสั่งห้ามแก้ (CustomerAnalyticsResponse.java:8-11 · CustomerInsightAiService.java:54-55)

ปัดเศษ: `round1(v) = Math.round(v×10)/10` · `round2(v) = Math.round(v×100)/100` (PurchaseAnalyticsService.java:265-271) · เงินเป็น `double` ทั้งหมด

#### 9.6.1 ประวัติการซื้อ (`PurchaseAnalyticsService`)

ไม่มีรายการขาย = `Purchase.empty()` (ทุกค่า 0/null · `trend = FLAT`) (PurchaseAnalyticsService.java:77-79 · CustomerAnalyticsResponse.java:80-83)

**รวมบรรทัดเป็นบิล** (PurchaseAnalyticsService.java:44-61, 156-169)
- key ของบิล = `txNo` · ไม่มีเลขบิล = `"D-" + txDate` (บรรทัดไม่มีเลขในวันเดียวกัน = 1 บิล)
- วันที่ของบิล = `txDate` ของบรรทัดแรกในบิล
- `Order.amount` = Σ `netAmount` ของบรรทัด · `mainProduct` = ชื่อสินค้าของบรรทัดที่ `netAmount` สูงสุด (ไม่มี = `-`)
- เรียงบิลตามวันที่ แล้วตาม `txNo`

**ค่าใน `purchase`** (PurchaseAnalyticsService.java:81-151) · `today = LocalDate.now()` (โซนเวลาของ JVM)

| ช่อง | สูตร |
|---|---|
| `orderCount` | จำนวนบิล |
| `itemCount` | จำนวนบรรทัด (`txns.size()`) |
| `totalQuantity` | round2(Σ quantity ทุกบรรทัด) |
| `totalAmount` | round2(Σ Order.amount) |
| `avgPerOrder` | round2(total / orderCount) |
| `maxOrderAmount` / `minOrderAmount` | round2(max / min ของ Order.amount) |
| `firstPurchaseDate` / `lastPurchaseDate` | วันที่บิลแรก / บิลสุดท้าย `YYYY-MM-DD` |
| `customerAgeDays` | วัน(บิลแรก → today) |
| `daysSinceLastPurchase` | วัน(บิลสุดท้าย → today) |
| `avgDaysBetweenOrders` | ถ้า orderCount ≥ 2: round1( วัน(บิลแรก→บิลสุดท้าย) / (orderCount − 1) ) · ไม่งั้น null |
| `ordersPerMonth` | ถ้า customerAgeDays ≥ 30: round1(orderCount × 30 / customerAgeDays) · ไม่งั้น null |
| `trend` / `trendPercent` | ดูด้านล่าง |
| `topProducts[]` | จัดกลุ่มตาม `materialName` · `orders` = จำนวน txNo ไม่ซ้ำ · `quantity` `amount` = round2(Σ) · `category` = หมวดของบรรทัดแรก · เรียง amount มาก→น้อย · 8 อันดับ (:172-186) |
| `topProductName` | ชื่อของ topProducts[0] (ไม่มี = null) |
| `topCategory` | label ของ categoryMix[0] (ไม่มี = null) |
| `recentOrders[]` | บิลล่าสุด 6 ใบ (ใหม่→เก่า): `{txNo, date, items=จำนวนบรรทัด, amount=round2, mainProduct}` (:125-130) |

**แนวโน้ม (`trend`)** (PurchaseAnalyticsService.java:108-123)
1. ค่าเริ่ม `FLAT` · `trendPercent = 0`
2. ต้องมี ≥ 4 บิล
3. `mid = บิลแรก + floor(วัน(บิลแรก→บิลสุดท้าย) / 2)`
4. `early` = Σ ยอดบิลที่วันที่ ≤ mid · `late` = Σ ยอดบิลที่วันที่ > mid
5. early > 0 → `trendPercent = round1((late − early) / early × 100)` · ≥ 15 = `UP` · ≤ −15 = `DOWN` · อื่น = `FLAT`
6. early = 0 และ late > 0 → `UP` · 100

**กราฟจากประวัติซื้อ**
- `charts.purchaseTrend[]` (:210-231): จัดยอด/จำนวนบิลตามเดือน · `end` = เดือนของบิลสุดท้าย · `begin` = max(end − 11 เดือน, เดือนแรกที่มีบิล) · เติม 0 เดือนว่าง · `label` = อักษรย่อเดือนไทย + ปี พ.ศ. 2 หลัก (เช่น `ม.ค. 69`) · `month` = `yyyy-MM` (:261-263 · :32)
- `charts.categoryMix[]` (:189-204): จัดตาม `SaleTxn.category()` · `amount` = round2(Σ netAmount) · `orders` = txNo ไม่ซ้ำ · `percent` = round1(amount / totalAmount × 100) (total ≤ 0 = 0) · เรียงมาก→น้อย
- `charts.orderGapHistogram[]` (:234-259): ระยะห่าง (วัน) ระหว่างบิลที่ติดกัน → 5 ช่อง `≤7 วัน` · `8-30 วัน` · `31-60 วัน` · `61-120 วัน` · `> 120 วัน` · < 2 บิล = `[]`

#### 9.6.2 พฤติกรรมแชท (`ChatAnalyticsService`)

- ไม่มีข้อความ / มีแต่โน้ตภายใน = `Chat.empty()` (ChatAnalyticsService.java:79-90)
- ข้อความลูกค้า = `from` เป็น `customer` (ไม่สนตัวพิมพ์) · อื่น ๆ = ร้าน (CustomerAnalyticsRequest.java:219-221)
- ตรวจคำบน `text.trim().toLowerCase()` · **นับเฉพาะข้อความลูกค้า** · 1 ข้อความนับได้ครั้งเดียวต่อกลุ่ม (:115-159 · ChatKeywords.java:128-139)
- เวลา `sentAt`: รับ `Instant` (`…Z`) → แปลงเป็นโซน `analytics.timezone` (ค่าเริ่ม `Asia/Bangkok` · ค่าผิด = Bangkok) · รับ offset (`+07:00`) → แปลงโซน · ไม่มี offset = ถือเป็นเวลาท้องถิ่น · parse ไม่ได้ = ข้อความนั้นไม่นับในส่วนที่ใช้เวลา (:54-63, 251-271)

| ช่อง | สูตร | อ้างอิง |
|---|---|---|
| `totalMessages` | จำนวนข้อความหลังตัดโน้ตภายใน | :211 |
| `customerMessages` / `agentMessages` | นับตาม `from` | :98-103 |
| `firstMessageAt` / `lastMessageAt` | เวลาน้อยสุด / มากสุด (เฉพาะที่ parse ได้) · `LocalDateTime` ISO ไม่มีโซน | :164-169, 212-213 |
| `activeDays` | จำนวนวันไม่ซ้ำที่มีข้อความ (**ทั้งสองฝั่ง**) | :170 |
| `spanDays` | วัน(วันแรก → วันสุดท้าย) | :208-209 |
| `avgCustomerMsgChars` | (Σ ความยาวข้อความลูกค้า) ÷ customerMessages แบบจำนวนเต็ม (ปัดลง) | :116, 215 |
| `avgReplyMinutes` | ดูด้านล่าง · ไม่มีคู่ = null | :183-197 |
| `priceAsks` `promoAsks` `productAsks` `buyIntentSignals` `hesitationSignals` `complaintSignals` | จำนวนข้อความลูกค้าที่เข้าเกณฑ์ regex ของกลุ่ม (ตารางคำด้านล่าง) | :120-137 |
| `topKeywords[]` | คำใน `DISPLAY_WORDS` ที่ `contains` ในข้อความลูกค้า · นับ 1 ต่อข้อความ · 10 อันดับ | :138-142, 273-279 |
| `interestedCategories[]` | หมวดใน `CATEGORY_MENTION` ที่มีคำใดคำหนึ่ง · 6 อันดับ | :143-147 |
| `peakHour` | ชั่วโมง (0-23) ที่ลูกค้าส่งมากสุด · เสมอกัน = ชั่วโมงแรก · ไม่มี = null | :199-206 |
| `hourHistogram[24]` | จำนวนข้อความลูกค้าต่อชั่วโมง | :175 |
| `weekdayHistogram[7]` | จำนวนข้อความลูกค้าต่อวัน · index 0 = อาทิตย์ … 6 = เสาร์ (`DayOfWeek % 7`) | :176 |

**เวลาตอบกลับของลูกค้า (`avgReplyMinutes`)** (ChatAnalyticsService.java:50, 182-197)
1. เดินข้อความตาม**ลำดับใน request** (ไม่เรียงเวลาใหม่)
2. ข้อความร้าน (มีเวลา) → จำ `lastAgentAt`
3. ข้อความลูกค้า (มีเวลา) และมี `lastAgentAt` → `mins = นาที(lastAgentAt → เวลาลูกค้า)` · 0 ≤ mins ≤ 720 → เก็บ · แล้วล้าง `lastAgentAt` (1 ข้อความร้านนับได้ครั้งเดียว)
4. `avgReplyMinutes = round1(ค่าเฉลี่ย)`

**กราฟจากแชท**
- `charts.chatActivity[]` = 24 จุด `{hour, count}` (ข้อความลูกค้า) (:222-225)
- `charts.chatHeatmap[]` = เฉพาะช่องที่ > 0 `{weekday (0=อาทิตย์), hour, count}` (:227-231)
- `charts.interestTimeline[]` = ทุกเดือนตั้งแต่เดือนแรกถึงเดือนสุดท้ายที่มีข้อความ (เติม 0) · `messages` = ข้อความลูกค้า · `priceAsks` = ข้อความลูกค้าที่ถามราคา · label แบบเดียวกับ purchaseTrend (:172-178, 233-241) · เดือนที่มีแต่ข้อความร้านจะได้ช่อง 0
- ตัวอย่างข้อความให้ AI: ข้อความลูกค้าที่ไม่ว่าง ตัดที่ 160 ตัว + `…` · เอา 12 ข้อความท้าย (:117-119, 244-245)

**คำค้นของแต่ละกลุ่ม** (ChatKeywords.java · ไม่สนตัวพิมพ์ · `PRICE`…`COMPLAINT` เป็น regex `find()`)

| กลุ่ม | คำ / regex | อ้างอิง |
|---|---|---|
| PRICE | `ราคา` `กี่บาท` `เท่าไหร่` `เท่าไร` `เท่าใด` `กี่ตัง` `กี่เงิน` `แพง` `ถูก` `ลดได้` `ลดหน่อย` `ต่อรอง` `กำเหน็จ` `รับซื้อคืน` `งบ\s*\d` `งบประมาณ` `price` `how much` | :26-30 |
| PROMO | `โปรโมชั่น` `โปรโมชัน` `โปรฯ` `มีโปร` `ส่วนลด` `แถม` `ของแถม` `ดีล` `ผ่อน` `บัตรเครดิต` `แคมเปญ` `ลดราคา` `promotion` `discount` | :33-36 |
| BUY_INTENT | `อยากได้` `อยากซื้อ` `ต้องการซื้อ` `ขอซื้อ` `สั่งซื้อ` `สั่งเลย` `จัดมา` `เอาเลย` `เอาอันนี้` `เอาตัวนี้` `เอาค่ะ` `เอาครับ` `ตกลง` `จอง` `มัดจำ` `โอนแล้ว` `โอนเงิน` `ชำระ` `สลิป` `เลขบัญชี` `รับของ` `มารับ` `เข้าไปดู` `ไปดูของ` `แวะ` `นัดวัน` `เก็บไว้ให้` `สนใจสินค้า` `สนใจอันนี้` `สนใจครับ` `สนใจค่ะ` | :39-45 |
| HESITATION | `ขอคิดดู` `คิดดูก่อน` `ไว้ก่อน` `ยังไม่` `ค่อยว่ากัน` `ขอดูก่อน` `รอราคา` `รอโปร` `แพงไป` `เกินงบ` `งบไม่ถึง` `ไม่แน่ใจ` `ขอปรึกษา` | :48-51 |
| COMPLAINT | `ยังไม่ได้รับ` `ไม่ได้ของ` `ของยังไม่มา` `ช้ามาก` `รอนาน` `ผิดรุ่น` `ผิดแบบ` `ผิดไซส์` `ชำรุด` `แตก` `ร้าว` `หลุด` `คืนของ` `เคลม` `ขอคืนเงิน` `ไม่พอใจ` `บริการแย่` `ไม่อัพเดต` `ไม่อัปเดต` | :54-58 |
| PRODUCT_ASK | `มี.{0,25}(ไหม\|บ้าง\|มั้ย\|คะ\|ครับ)` `ขาย.{0,15}(อะไร\|ไหม\|บ้าง)` `(แบบ\|ลาย\|รุ่น\|สี\|ไซส์\|ขนาด)\s*(ไหน\|อะไร\|ใด)` `อะไรบ้าง` `อย่างไร` `ยังไง` `รายละเอียด` `สอบถาม` `ขอถาม` `รับประกัน` `ใบรับรอง` `ใบการันตี` `ขอ(ดู\|รูป\|ภาพ\|แคตตาล็อก)` `รูปหน่อย` `กี่(กรัม\|สลึง\|บาททอง\|เปอร์เซ็นต์)` `น้ำหนัก` `สต๊อก` `ของพร้อมส่ง` `สาขา` `เปิดกี่โมง` `ที่ตั้ง` `96\.5` `99\.99` | :66-77 |

`CATEGORY_MENTION` (คำล้วน · `contains`) (ChatKeywords.java:83-97)

| หมวด | คำ |
|---|---|
| ทองคำแท่ง | `ทองคำแท่ง` `ทองแท่ง` `แท่งทอง` `ออมทอง` `ลงทุนทอง` `หุ้นทอง` `ทองคำ` |
| สร้อยคอ | `สร้อยคอ` `สร้อยทอง` `สร้อยห้อย` |
| สร้อยข้อมือ | `สร้อยข้อมือ` `ข้อมือ` |
| แหวน | `แหวน` |
| กำไล | `กำไล` |
| ต่างหู | `ต่างหู` `ตุ้มหู` |
| จี้ | `จี้` `พระเลี่ยมทอง` `ล็อกเกต` |
| เพชร | `เพชร` `diamond` |
| บริการ/ค่าแก้ | `แก้ไซส์` `ย่อ` `ต่อสร้อย` `ล้างทอง` `ซ่อม` `ขายฝาก` `จำนำ` `บริการ` |

`DISPLAY_WORDS` (คำที่โชว์ใน `topKeywords`) = คำทุกคำของทุกหมวดข้างบน + `ราคา` `เท่าไหร่` `แพง` `ลดได้` `ต่อรอง` `กำเหน็จ` `รับซื้อคืน` `โปรโมชั่น` `ส่วนลด` `แถม` `ผ่อน` `อยากได้` `ต้องการซื้อ` `จอง` `มัดจำ` `โอนเงิน` `สนใจ` `รับประกัน` `น้ำหนัก` `สาขา` `รายละเอียด` `สอบถาม` `ขอคิดดู` `ยังไม่` `เคลม` `รอนาน` (ChatKeywords.java:104-115)

> คำทั้งหมดผูกกับธุรกิจร้านทอง (เขียนตายตัวในโค้ด) · ธุรกิจอื่นต้องแก้โค้ด — ดู GAPS

#### 9.6.3 คะแนน 5 ด้าน (`CustomerScoringService`)

ตัวช่วย: `ratio(v, ref) = clamp01(v / ref)` (ref ≤ 0 → 0) · `clamp(v) = round(min(100, max(0, v)))` (CustomerScoringService.java:303-312)

ค่าอ้างอิงจาก properties (CustomerScoringService.java:36-45)

| property | ค่าเริ่ม | ใช้ใน |
|---|---|---|
| `analytics.scoring.ref-total-amount` | 1,000,000 | Purchase |
| `analytics.scoring.ref-order-count` | 15 | Purchase |
| `analytics.scoring.ref-avg-per-order` | 50,000 | Purchase |
| `analytics.scoring.ref-customer-messages` | 30 | Engagement |
| `analytics.scoring.ref-active-days` | 10 | Engagement |
| `analytics.scoring.vip-total-amount` | 800,000 | segment VIP |
| `analytics.scoring.high-value-avg-order` | 100,000 | segment HIGH_VALUE |
| `analytics.scoring.inactive-days` | 120 | segment INACTIVE |

| คะแนน | สูตร (ผลเป็น int 0-100) | อ้างอิง |
|---|---|---|
| **Purchase** | orderCount = 0 → 0 · ไม่งั้น `clamp( 40·ratio(totalAmount, refTotal) + 30·ratio(orderCount, refOrders) + 30·ratio(avgPerOrder, refAvg) )` | :111-119 |
| **Loyalty** | orderCount = 0 → 0 · ไม่งั้น `clamp( 30·ratio(customerAgeDays, 365) + 25·ratio(orderCount − 1, 8) + recency + trendPts )` · recency: d = daysSinceLastPurchase · d ≤ 30 → 30 · d ≥ 365 → 0 · อื่น → 30·(365 − d)/335 · trendPts: UP 15 · FLAT 8 · DOWN 0 | :122-139 |
| **Engagement** | totalMessages = 0 → 0 · ไม่งั้น `clamp( 40·ratio(customerMessages, refMsgs) + 30·ratio(activeDays, refActive) + 30·ratio(spanDays, 60) )` | :142-151 |
| **Interest** | customerMessages = 0 → (orderCount > 0 ? 40 : 0) · ไม่งั้น `clamp( 40·ratio(buyIntent, 5) + 25·ratio(productAsks, 6) + 20·ratio(priceAsks, 6) + 15·ratio(จำนวน interestedCategories, 3) − min(15, hesitation × 4) )` | :154-164 |
| **Response** | avgReplyMinutes = null: agentMessages = 0 → 0 · ไม่งั้น `clamp(40 + 40·min(1, customerMessages / agentMessages))` · มีค่า m: ≤5 → 100 · ≤15 → 90 · ≤30 → 78 · ≤60 → 65 · ≤180 → 50 · ≤480 → 35 · อื่น → 20 | :167-196 |

**คะแนนรวม** `overall = round( P×0.30 + L×0.20 + E×0.20 + I×0.20 + R×0.10 )` (ใช้คะแนนด้านที่ปัดเป็น int แล้ว) (CustomerScoringService.java:64-65)

**ระดับ** (ตรวจตามลำดับ · CustomerScoringService.java:69-87)

| ลำดับ | เงื่อนไข | `level` | `levelLabel` |
|---|---|---|---|
| 1 | orderCount = 0 และ customerMessages ≤ 3 | `NEW` | ลูกค้าใหม่ |
| 2 | overall ≥ 78 | `VIP` | ลูกค้า VIP |
| 3 | overall ≥ 62 | `GOLD` | ลูกค้าระดับทอง |
| 4 | overall ≥ 44 | `SILVER` | ลูกค้าระดับเงิน |
| 5 | overall ≥ 25 | `BRONZE` | ลูกค้าทั่วไป |
| 6 | อื่น ๆ | `NEW` | ลูกค้าใหม่ |

**`scores.notes[]`** (ข้อความ tooltip · CustomerScoringService.java:89-94, 200-236)

| key | label | note |
|---|---|---|
| `purchase` | Purchase Score | ไม่มีบิล: "ยังไม่พบประวัติการซื้อในระบบ" · มี: "`N` บิล ยอดรวม `X` บาท เฉลี่ย `Y` บาท/บิล" |
| `loyalty` | Loyalty Score | ไม่มีบิล: "ยังไม่มีข้อมูลการซื้อซ้ำ" · มี: "เป็นลูกค้ามา `A` วัน ซื้อซ้ำทุก ~`G` วัน ล่าสุด `D` วันก่อน" |
| `engagement` | Engagement Score | ไม่มีข้อความ: "ยังไม่มีบทสนทนา" · มี: "ลูกค้าพิมพ์ `N` ข้อความ คุยกัน `D` วัน (ช่วง `S` วัน)" |
| `interest` | Interest Score | "ถามสินค้า … ครั้ง ถามราคา … ครั้ง สัญญาณจะซื้อ … ครั้ง ลังเล … ครั้ง" |
| `response` | Response Score | null: "ยังวัดเวลาตอบกลับไม่ได้ (ไม่มีคู่ข้อความที่ต่อเนื่องกัน)" · มี: "ตอบกลับเฉลี่ย `M` นาที" |

- เงินใน note ใช้รูป `%,.0f` (CustomerScoringService.java:314-316)

**`charts.scoreRadar[]`** = 5 แกนตามลำดับ `purchase` ยอดซื้อ · `loyalty` ความภักดี · `engagement` การมีส่วนร่วม · `interest` ความสนใจสินค้า · `response` การตอบกลับ (CustomerScoringService.java:99-106)

#### 9.6.4 ตัวอย่างคำนวณ (ค่าเริ่มทุก property)

ข้อมูลสมมติ: 5 บิล · ยอดรวม 300,000 · บิลแรก 400 วันก่อน · บิลล่าสุด 20 วันก่อน

| บิล | วัน (ก่อนวันนี้) | ยอด |
|---|---|---|
| 1 | 400 | 20,000 |
| 2 | 300 | 80,000 |
| 3 | 150 | 50,000 |
| 4 | 80 | 30,000 |
| 5 | 20 | 120,000 |

แชท: 40 ข้อความ (ลูกค้า 20 · ร้าน 20) · activeDays 5 · spanDays 30 · buyIntent 2 · productAsks 3 · priceAsks 4 · interestedCategories 2 หมวด · hesitation 1 · promo 1 · complaint 0 · avgReplyMinutes 12.0

| ค่า | การคำนวณ | ผล |
|---|---|---|
| avgPerOrder | 300,000 / 5 | 60,000 |
| avgDaysBetweenOrders | round1(380 / 4) | 95.0 |
| ordersPerMonth | round1(5 × 30 / 400) = round1(0.375) | 0.4 |
| trend | mid = วันที่ −210 · early = 20k+80k = 100k · late = 50k+30k+120k = 200k · (200−100)/100×100 | UP · 100.0 |
| orderGapHistogram | ระยะห่าง 100, 150, 70, 60 | ≤7:0 · 8-30:0 · 31-60:1 · 61-120:2 · >120:1 |
| Purchase | 40·0.3 + 30·(5/15) + 30·min(1, 60k/50k) = 12 + 10 + 30 | **52** |
| Loyalty | 30·min(1, 400/365) + 25·(4/8) + 30 (d=20 ≤ 30) + 15 (UP) = 30 + 12.5 + 30 + 15 = 87.5 | **88** |
| Engagement | 40·(20/30) + 30·(5/10) + 30·(30/60) = 26.67 + 15 + 15 | **57** |
| Interest | 40·(2/5) + 25·(3/6) + 20·(4/6) + 15·(2/3) − min(15, 4) = 16 + 12.5 + 13.33 + 10 − 4 | **48** |
| Response | 12.0 ≤ 15 | **90** |
| overall | 52×0.3 + 88×0.2 + 57×0.2 + 48×0.2 + 90×0.1 = 15.6 + 17.6 + 11.4 + 9.6 + 9.0 = 63.2 | **63** → `GOLD` ลูกค้าระดับทอง |
| segments | RETURNING (5 ≥ 3) · PRICE_SENSITIVE (4 ≥ 3 และ 4/20 = 0.2 ≥ 0.15) | 2 กลุ่ม |
| fallback insight | headline = "ลูกค้าระดับทอง · Returning Customer" · priceSensitivity สูง (4 ≥ 3) · promoInterest กลาง (1) · buyingProbability 63 · expectedNextPurchaseDays 95 | ดู 9.7.5 |
| fallback recs | CROSS_SELL (มี topCategory) · UP_SELL (120k > 60k × 1.5) · PROMOTION (promo ≥ 1) · TIMING (มี peakHour) · ไม่มี FOLLOW_UP (20 ≤ 95) | 4 ข้อ |

#### 9.6.5 กลุ่มลูกค้า (`segments`) — ติดได้หลายกลุ่ม เรียงตามลำดับในตาราง (CustomerScoringService.java:244-299)

| ลำดับ | code | label | tone | เงื่อนไข | reason |
|---|---|---|---|---|---|
| 1 | `VIP` | VIP | gold | totalAmount ≥ vip-total-amount **หรือ** Purchase ≥ 80 | "ยอดซื้อรวม X บาท อยู่ในกลุ่มสูงสุดของร้าน" |
| 2 | `HIGH_VALUE` | High Value | purple | avgPerOrder ≥ high-value-avg-order | "ยอดเฉลี่ยต่อบิล X บาท สูงกว่าค่าอ้างอิง" |
| 3 | `RETURNING` | Returning Customer | green | orderCount ≥ 3 | "ซื้อซ้ำ N บิล[ เฉลี่ยทุก G วัน]" |
| 4a | `POTENTIAL` | Potential Customer | blue | orderCount = 0 และ customerMessages > 0 | "ยังไม่มีประวัติซื้อ แต่คุยแล้ว N ข้อความ" |
| 4b | `NEW_CUSTOMER` | New Customer | blue | (ไม่เข้า 4a) และ orderCount = 1 | "เพิ่งซื้อครั้งแรกเมื่อ <วันที่>" |
| 5 | `PRICE_SENSITIVE` | Price Sensitive | orange | priceAsks ≥ 3 และ priceAsks / customerMessages ≥ 0.15 | "ถามเรื่องราคา N ครั้งจาก M ข้อความ" |
| 6 | `PROMOTION_HUNTER` | Promotion Hunter | pink | promoAsks ≥ 2 | "เอ่ยถึงโปรโมชั่น/ส่วนลด N ครั้ง" |
| 7a | `INACTIVE` | Inactive Customer | grey | orderCount > 0 และ daysSince > inactive-days | "ไม่ได้ซื้อมา N วัน" |
| 7b | `AT_RISK` | At Risk | red | (ไม่เข้า 7a) orderCount ≥ 3 และ daysSince > avgGap × 2 | "ปกติซื้อทุก G วัน แต่รอบนี้เว้นไป N วัน" |
| 8 | `ENGAGED` | Highly Engaged | teal | Engagement ≥ 70 | "คุยกับร้านสม่ำเสมอ (Engagement N)" |
| 9 | `NEEDS_CARE` | Needs Care | red | complaintSignals > 0 | "มีข้อความที่เข้าข่ายปัญหา/ร้องเรียน N ครั้ง" |
| – | `NEW_CUSTOMER` | New Customer | blue | ไม่เข้ากลุ่มใดเลย | "ข้อมูลยังน้อย ยังจัดกลุ่มไม่ได้ชัด" |

- `tone` = ชื่อสีให้หน้าจอ · `segments[0]` ใช้ทำ headline ของคำบรรยายสำรอง (CustomerInsightAiService.java:588)

---

### 9.7 `CustomerInsightAiService` — คำบรรยาย AI และช่อง "ถาม AI"

#### 9.7.1 ผู้ให้บริการและค่าตั้ง

- ผู้ให้บริการ: **AWS Bedrock Runtime · Converse API แบบไม่ stream** (`bedrock.converse(...)`) ใช้ `BedrockRuntimeClient` ตัวเดียวกับบอทแชท (CustomerInsightAiService.java:285-312 · BedrockConfig.java:142-166)
- credentials: default chain / profile / assume-role ตามค่าตั้งของ `BedrockConfig` (ไม่คัดลอกชื่อ profile / role) (BedrockConfig.java)

| property (env) | ค่าเริ่ม | ใช้กับ | อ้างอิง |
|---|---|---|---|
| `analytics.ai.enabled` (`ANALYTICS_AI_ENABLED`) | true | false = ไม่เรียกโมเดลเลย ใช้คำบรรยายตามกฎ | application.yml:250 · CustomerInsightAiService.java:113, 286-288 |
| `analytics.ai.model-id` (`ANALYTICS_MODEL_ID`) | = `chat.model-id` (`CHAT_MODEL_ID` · ค่าเริ่ม `us.anthropic.claude-sonnet-4-5-20250929-v1:0`) | insight + ask | application.yml:114, 251 · :110 |
| `analytics.ai.max-tokens` (`ANALYTICS_MAX_TOKENS`) | 3200 | insight เท่านั้น | application.yml:255 · :111 |
| `analytics.ai.temperature` (`ANALYTICS_TEMPERATURE`) | 0.3 | insight เท่านั้น | application.yml:257 · :112 |
| `analytics.ai.attempt-timeout-ms` (`ANALYTICS_AI_ATTEMPT_TIMEOUT_MS`) | 70000 | insight (override ต่อ request) | application.yml:262 · :114, 309-311 |
| `analytics.ai.call-timeout-ms` (`ANALYTICS_AI_CALL_TIMEOUT_MS`) | 80000 | insight (override ต่อ request) | application.yml:263 · :115 |
| `aws.bedrock.region` (`AWS_BEDROCK_REGION`) | `us-east-1` | client | application.yml:34 |
| `aws.bedrock.connect-timeout-ms` / `read-timeout-ms` | 3000 / 75000 | client HTTP | application.yml:38-41 |
| `aws.bedrock.attempt-timeout-ms` / `call-timeout-ms` | 28000 / 29000 | **ask ใช้ค่านี้** (ไม่ override) | application.yml:43-44 |
| `aws.bedrock.max-attempts` | 3 | retry มาตรฐานของ SDK | application.yml:49 |

| การเรียก | maxTokens | temperature | timeout | อ้างอิง |
|---|---|---|---|---|
| `describe()` (insight) | 3200 | 0.3 | attempt 70 s · call 80 s | CustomerInsightAiService.java:301-311 |
| `ask()` | **900 (ฝังในโค้ด)** | **0.4 (ฝังในโค้ด)** | ของ client: attempt 28 s · call 29 s | :574-580 |

#### 9.7.2 ข้อความสั่งงาน (system prompt) ของ insight

สรุป (CustomerInsightAiService.java:48-65, 158-163):
- บทบาท: "นักวิเคราะห์ลูกค้า (Customer Insight Analyst) ของ{BUSINESS}"
- `{BUSINESS}`: มีกรอบกิจการของสาขา (`branchBusiness`) → ใช้อันนั้น · ไม่มี → `businessFull()` จาก catalog · catalog ไม่มี → "ห้างทอง/ร้านทองในประเทศไทย" (:139-148)
- `{BUSINESS_SHORT}`: มีกรอบสาขาหรือ catalog = "ธุรกิจนี้" · ไม่มี = "ร้านทอง"
- กฎ 6 ข้อ: (1) ห้ามคำนวณ/สร้างตัวเลขใหม่ (2) ห้ามเดาอาชีพ รายได้ เพศ อายุ ครอบครัว ศาสนา (3) แยก "สิ่งที่ถามในแชท" กับ "สิ่งที่ซื้อจริง" (4) ข้อเสนอแนะต้องทำได้จริง ห้ามกว้าง ๆ (5) ภาษาไทยกระชับ (6) ตอบ JSON อย่างเดียว ห้าม code fence
- มีกรอบสาขา → ต่อกฎข้อ 7: ข้อเสนอแนะต้องเป็นสินค้า/บริการของกิจการนี้ ไม่ขัด "กฎและเงื่อนไข" · เรื่องที่เป็น `[ยังไม่ได้ระบุ]` ห้ามแนะนำ (:185-190)
- user message = "ข้อเท็จจริงของลูกค้ารายนี้ (ระบบคำนวณมาแล้ว ห้ามแก้ตัวเลข):" + facts + "ตอบเป็น JSON ตาม schema นี้:" + schema (:294-298)

**schema ที่สั่งให้ตอบ** (CustomerInsightAiService.java:67-94)

| ช่อง | ข้อกำหนดใน prompt |
|---|---|
| `headline` | 1 บรรทัด ≤ 60 ตัวอักษร |
| `summary` | 2-4 ประโยค (ท้าย schema บอก ≤ 3) |
| `behaviour[]` | 3-5 ข้อ (ท้าย schema บอก ≤ 4) |
| `risks[]` | 1-3 ข้อ หรือ `[]` (ท้าย schema บอก ≤ 2) |
| `persona` | นิยามสั้น · ตัวอย่างเปลี่ยนตามมีกรอบธุรกิจหรือไม่ (:165-170) |
| `tone` | โทนการพูดของลูกค้า |
| `priceSensitivity` / `promoInterest` | `สูง` / `กลาง` / `ต่ำ` |
| `buyingProbability` | 0-100 โอกาสซื้อ (ซ้ำ) ใน 30 วัน |
| `expectedNextPurchaseDays` | อีกกี่วัน (ประเมินไม่ได้ = 0) |
| `bestContactTime` | อ้างจากช่วงเวลาที่ลูกค้ามักคุย |
| `recommendations[]` | 3-4 ข้อ `{type: CROSS_SELL/UP_SELL/PROMOTION/FOLLOW_UP/TIMING/RETENTION, title ≤ 40 ตัว, detail ≤ 2 ประโยค, priority: HIGH/MEDIUM/LOW}` |

#### 9.7.3 ข้อมูลที่ส่งให้โมเดล ("facts")

ข้อความภาษาไทยอ่านได้ (ไม่ใช่ JSON) 3 ส่วนต่อกัน:

**(ก) `buildFacts()`** (CustomerInsightAiService.java:382-520)

| หัวข้อ | เนื้อหา |
|---|---|
| `== ลูกค้า ==` | displayName · prospectName + รหัส (ถ้ามี) · channel · ผูกลูกค้าแล้วไหม · สาขา (ชื่อ + รหัส) · หมายเหตุ OTHER_BRANCH / UNASSIGNED_BRANCH (สั่งให้วิเคราะห์จากแชทอย่างเดียว) · **ไม่มีเบอร์โทร** |
| `== ประวัติการซื้อ ==` | ไม่มี = "ห้ามสมมติว่าเคยซื้อ" · มี = จำนวนบิล/รายการ · ยอดรวม/เฉลี่ย/สูงสุด/ต่ำสุด · วันแรก/ล่าสุด/ผ่านมากี่วัน · อายุลูกค้า · รอบซื้อ · บิล/เดือน · แนวโน้ม % · สัดส่วนหมวด · สินค้า top 5 · ยอดรายเดือน (ถ้า > 1 เดือน) |
| `== พฤติกรรมในแชท ==` | จำนวนข้อความ · วันที่คุย · ความยาวเฉลี่ย · เวลาตอบกลับ · ตัวนับ 6 กลุ่ม · หมวดที่เอ่ยถึง · คำที่พูดบ่อย · ช่วงเวลาคุยมากสุด · **ตัวอย่างข้อความลูกค้า 12 ข้อความล่าสุด** (สั่งว่า "ห้ามยกมาทั้งประโยค") |
| `== คะแนนที่ระบบให้ไว้แล้ว (0-100) ==` | 5 คะแนน + รวม + ระดับ · กลุ่มลูกค้า + เหตุผล |
| `== กิจการของสาขานี้ ==` (ถ้ามี `company`) | กฎทุกข้อ (มีเลขลำดับ) แล้วข้อมูลร้านจนเต็ม 6000 ตัว · item ละ ≤ 320 ตัว · `{{...}}` → `[ยังไม่ได้ระบุ]` · item เฉพาะช่องทาง ขึ้นต้น "(เฉพาะช่องทางนี้) " · เกินเพดานบอกจำนวนที่ไม่ได้แสดง (:179-255 · CompanyPromptBuilder.java:61-62, 153-158) |

**(ข) `TopicDataService.factsText(bundle, withCatalogBusiness)`** (TopicDataService.java:250-338) — ต่อท้ายเมื่อมีผล topics
- หัว `== ข้อมูลจริงจากระบบของธุรกิจ (ดึงเมื่อ <เวลา>) ==` · บรรทัด "ธุรกิจ:" จาก catalog (เฉพาะเมื่อไม่มีกรอบสาขา) · กติกา: "ดึงข้อมูลไม่ได้" / "ข้าม" = ยังไม่รู้ ห้ามสรุปว่าไม่มี
- เฉพาะหัวข้อ `ai: true` · ต่อหัวข้อ: `[title] — description` แล้ว
  - EMPTY → "ไม่มีข้อมูลของลูกค้ารายนี้ในเรื่องนี้" · SKIPPED → "ข้าม: <message>" · ERROR/TIMEOUT → "ดึงข้อมูลไม่ได้ในขณะนี้ (ห้ามสรุปว่าไม่มี)"
  - OK → (มี message = "ข้อควรระวัง: …") + "พบ N[+] รายการ (แสดง K รายการแรก)" + แถวละบรรทัด `label: ค่า | …` เฉพาะคอลัมน์ใน `columns` · ข้ามค่าว่าง · แสดงไม่เกิน `ai-rows`
  - money → `#,##0.00 บาท` · number → `#,##0.##` · ข้อความ > 160 ตัว ตัด + `…` (:331-338)
- เกิน 7000 ตัว (`MAX_FACTS_CHARS`) → หยุด + "(ตัดหัวข้อที่เหลือเพื่อไม่ให้ข้อความยาวเกิน)" (:63, 281-284)
- **ข้อมูลส่วนตัวที่ส่งออกไปได้:** หัวข้อ `crm.customer.profile` มีคอลัมน์ `tel` `email` `line_id` และ `ai` ค่าเริ่ม true → ส่งเบอร์ อีเมล LINE id ให้ Bedrock (analytics-topics.yml:75-120 · TopicCatalog.java:178) · ไม่มีการปิดบัง (mask) ใด ๆ

**(ค) เวลาเรียก**
- E1 `withInsight=true`: `facts + factsText(รอ topics)` (CustomerAnalyticsService.java:142-145)
- E2 / E3: `cachedFacts()` = facts ที่เก็บไว้ + `factsText(รอ topics)` ใหม่ทุกครั้ง (CustomerAnalyticsService.java:217-227)

#### 9.7.4 การอ่านคำตอบ (`describe`)

(CustomerInsightAiService.java:314-357, 678-714)
1. รวมข้อความทุก content block ของ output (`extractText`)
2. `parseJson`: ตัดจาก `{` ตัวแรกถึง `}` ตัวสุดท้าย แล้ว `readTree` · ไม่ได้ = null
3. null → fallback · `aiError` = "คำตอบของโมเดลยาวเกินเพดาน N tokens จึงถูกตัดก่อนจบ (เพิ่ม ANALYTICS_MAX_TOKENS)" ถ้า `stopReason = max_tokens` · ไม่งั้น "โมเดลตอบไม่เป็น JSON" · log WARN พร้อม stopReason / outputTokens
4. แปลงเป็น `Insight`: string → `asString` · `buyingProbability` / `expectedNextPurchaseDays` → int เฉพาะเมื่อเป็นตัวเลข (ไม่งั้น null)
5. `recommendations[]` → `Recommendation(type, title, detail, priority)` · **ไม่ตรวจค่า enum / ความยาว** · ว่าง → ใช้ข้อเสนอแนะตามกฎ
6. log INFO: latency + `inputTokens` / `outputTokens`
7. exception ใด ๆ (timeout · throttling · credentials) → log ERROR + fallback · `aiError = ex.getMessage()` (ข้อความ exception ดิบส่งกลับผู้เรียก) (:359-364)
- ผลสำเร็จ: `AiResult(insight, recs, modelId, latencyMs, fallback=false, error=null)` (:262-264, 357)

**ต้นทุน / token:** มีแค่ log จำนวน token เข้า-ออก · ไม่มีการนับสะสม ไม่มีเพดานต่อวัน ไม่มี rate limit ของส่วนนี้ (:355-357)

#### 9.7.5 คำบรรยายสำรองตามกฎ (`ruleOnly`) — ใช้เมื่อ AI ปิด / ล้ม / ตอบผิดรูป

(CustomerInsightAiService.java:587-640) · ผลติด `fallback = true` · `latencyMs` = เวลาที่เสียไปกับการเรียก (ruleOnly เอง = 0)

| ช่อง | ค่า |
|---|---|
| `headline` | `levelLabel + " · " + segments[0].label` |
| `summary` | ไม่มีบิล: "ยังไม่พบประวัติการซื้อในระบบ" · มี: "ซื้อแล้ว N บิล ยอดรวม X บาท เฉลี่ย Y บาท/บิล ซื้อล่าสุด <วันที่> (D วันก่อน) [หมวดที่ซื้อมากที่สุดคือ …]" + (มีข้อความลูกค้า) "ในแชทลูกค้าพิมพ์ N ข้อความ ถามราคา … ครั้ง และมีสัญญาณจะซื้อ … ครั้ง" |
| `behaviour[]` | "ซื้อเฉลี่ยทุก G วัน" · "ในแชทพูดถึง <หมวดแรก> มากที่สุด" · "มักเข้ามาคุยช่วง H:00" · "ตอบกลับเฉลี่ย M นาที" (เฉพาะที่มีค่า) |
| `risks[]` | `reason` ของกลุ่ม INACTIVE / AT_RISK / NEEDS_CARE |
| `persona` | "ลูกค้ากลุ่ม <topCategory>" · ไม่มี = "ยังระบุไม่ได้" |
| `tone` | "ยังไม่ได้วิเคราะห์น้ำเสียง (AI ไม่พร้อมใช้งาน)" |
| `priceSensitivity` | priceAsks ≥ 3 สูง · ≥ 1 กลาง · อื่น ต่ำ |
| `promoInterest` | promoAsks ≥ 2 สูง · ≥ 1 กลาง · อื่น ต่ำ |
| `buyingProbability` | = `scores.overall` (**ไม่ใช่ความน่าจะเป็นจริง**) |
| `expectedNextPurchaseDays` | round(avgDaysBetweenOrders) · null = 0 |
| `bestContactTime` | `"H:00-(H+1):00"` จาก peakHour · ไม่มี = null |

**ข้อเสนอแนะตามกฎ** (`ruleRecommendations` · :643-674) — ตรวจตามลำดับ ได้หลายข้อ

| ลำดับ | type | priority | เงื่อนไข | title |
|---|---|---|---|---|
| 1 | FOLLOW_UP | HIGH | มีบิล และ daysSince > avgGap | ถึงรอบที่ควรติดตาม |
| 2 | CROSS_SELL | MEDIUM | มี topCategory | เสนอสินค้าหมวดใกล้เคียง |
| 3 | UP_SELL | MEDIUM | maxOrderAmount > avgPerOrder × 1.5 | เสนอชิ้นใหญ่ขึ้นได้ |
| 4 | PROMOTION | HIGH | promoAsks ≥ 1 | ใช้โปรโมชั่นเป็นตัวปิดการขาย |
| 5 | TIMING | LOW | มี peakHour | ช่วงเวลาที่ควรติดต่อ |
| – | FOLLOW_UP | MEDIUM | ไม่เข้าข้อใดเลย | เก็บข้อมูลเพิ่มก่อน |

- ไม่จำกัดจำนวน (ได้สูงสุด 5 ข้อ) · ไม่เรียงตาม priority · ไม่มี RETENTION

#### 9.7.6 ช่อง "ถาม AI" (`ask`)

(CustomerInsightAiService.java:536-582)
- system prompt: "ผู้ช่วยวิเคราะห์ลูกค้าที่คุยกับพนักงานขายของ{BUSINESS}" · ตอบจากข้อเท็จจริงเท่านั้น · กฎ: ห้ามสร้างตัวเลข/เหตุการณ์ · ไม่มีคำตอบให้บอกตรง ๆ ว่า "ข้อมูลที่มียังตอบเรื่องนี้ไม่ได้" · ภาษาไทย ≤ 5 ประโยค · แนะนำการขายต้องอ้างตัวเลข · (มีกรอบสาขา) ข้อ 5 ห้ามขัดกฎของกิจการ · แล้วต่อ `== ข้อเท็จจริงของลูกค้า ==` + facts
- `{BUSINESS}` = กรอบสาขา → catalog (`businessFull`) → "ร้านทอง" (ต่างจาก insight ที่ค่าสุดท้ายคือ "ห้างทอง/ร้านทองในประเทศไทย")
- ประวัติ: เอา 6 ข้อความท้ายของ thread สลับ USER / ASSISTANT แล้วต่อคำถามใหม่เป็น USER
- ผล = ข้อความดิบจากโมเดล · ไม่มี fallback · ไม่เช็ก `analytics.ai.enabled` (ปิด AI แล้ว ask ยังเรียก Bedrock) · exception → controller ตอบ 500
- ไม่มี log token ของ ask

---

### 9.8 Cache และสถานะในหน่วยความจำ

ส่วนวิเคราะห์ **ไม่มีฐานข้อมูลของตัวเอง** · ทุกอย่างอยู่ใน heap ของ JVM 1 ตัว · restart = หายหมด · หลาย instance = ไม่แชร์กัน

| ที่เก็บ | ชนิด | key → value | เขียนเมื่อ | ลบเมื่อ | อ้างอิง |
|---|---|---|---|---|---|
| `factsCache` | `ConcurrentHashMap` | conversationId → ข้อความ facts | E1 (มี conversationId) | E4 | CustomerAnalyticsService.java:46, 130 |
| `fallbackCache` | `ConcurrentHashMap` | conversationId → `Supplier<AiResult>` (ถือ Purchase/Chat/Scores/Segments ไว้) | E1 | E4 | :49-50, 131-132 |
| `topicCache` | `ConcurrentHashMap` | conversationId → `CompletableFuture<TopicBundle>` (ถือแถวข้อมูลจริงทั้งหมด) | E1 | E4 | :59, 113 |
| `businessCache` | `ConcurrentHashMap` | conversationId → กรอบกิจการของสาขา | E1 (null = ลบ key) | E4 | :67, 133-137 |
| `askThreads` | `ConcurrentHashMap<String, ArrayList>` | conversationId → [คำถาม, คำตอบ, …] | E3 | E1 สำเร็จ · E4 | CustomerAnalyticsController.java:43, 68, 119-124, 139 |

- **ไม่มี TTL · ไม่มีเพดานจำนวน · ไม่มี eviction** — ห้องที่ไม่เคยเรียก E4 อยู่จนกว่าจะ restart (หน้าจอไม่เรียก E4 — ดู 9.10)
- key = `conversationId` อย่างเดียว (ไม่มีบริษัท / ผู้ใช้ / สาขา)
- `ArrayList` ใน `askThreads` ไม่ thread-safe (map เป็น concurrent แต่ list ข้างในไม่ใช่) · โตไม่จำกัด แต่ส่งให้โมเดลแค่ 6 ตัวท้าย
- ไม่ cache ผล AI → E2 เรียก Bedrock ใหม่ทุกครั้ง · E9 query ฐานใหม่ทุกครั้ง
- ของอื่นที่อยู่ในหน่วยความจำตลอดอายุแอป:
  - ข้อมูล CSV ทั้งไฟล์ + index เบอร์/ชื่อ (โหลดครั้งเดียว) (CsvSalesHistoryRepository.java:83-165)
  - catalog YAML (โหลดครั้งเดียว · แก้แล้วต้อง restart) (TopicCatalog.java:85-105)
  - Hikari pool ต่อ datasource (TopicDataSources.java:35-67)
  - thread pool ของ topics: fixed `parallelism` เธรด (daemon ชื่อ `topics-N`) ใช้ทั้ง `fetchAllAsync` และงานย่อยของ `fetchAll` **ใน pool เดียวกัน** (TopicDataService.java:92-96, 204-206, 235)
- ฝั่ง war: proxy ตั้ง `Cache-Control: no-store` ให้ทุก response (AnalyticsApiProxy.java)
- `cachedConversations` ใน E5 = ขนาด `factsCache` (CustomerAnalyticsService.java:276)

---

### 9.9 แผนภาพลำดับงาน

#### 9.9.1 วิเคราะห์ลูกค้า (E1 → E8 / E2 / E3)

```mermaid
flowchart TD
    U[ผู้ใช้เปิดแผง Analytics ในหน้าแชท CRM] --> W1["war: /ai-api/api/analytics/customer (AnalyticsApiProxy)"]
    W1 --> R{มี role MODULE_CHATBOX และ Chat_AI_Analytics_AI?}
    R -- ไม่มี --> X403[403]
    R -- มี --> C1["ถามบริการแชท GET /api/v1/conversations/{id}/ai-context"]
    C1 -- 401/403/404/ล่ม --> XR[ตอบ error ตามที่ได้ / 502]
    C1 -- ผ่าน --> OW[เขียนทับ prospectCode, phone, prospectName, linked, branch*, prospectScope, company ด้วยค่าจริงของห้อง]
    OW --> K["ส่งต่อไป chat-bot + X-Analytics-Key + Authorization"]
    K --> I{AnalyticsApiKeyInterceptor}
    I -- ไม่ได้ตั้งกุญแจ --> X503[503 service_key_not_configured]
    I -- กุญแจไม่ตรง --> X401[401 unauthorized]
    I -- ตรง --> S1[CustomerIdentity.from req]
    S1 --> S2["salesRepository.find(identity) : CSV หรือ topic SALES_LINES"]
    S1 --> S3["topicData.fetchAllAsync(identity) เบื้องหลัง → topicCache"]
    S2 --> P[PurchaseAnalyticsService]
    S1 --> CH[ChatAnalyticsService : messages]
    P --> SC[CustomerScoringService : 5 คะแนน + ระดับ + segments]
    CH --> SC
    SC --> F[buildFacts → factsCache / fallbackCache / businessCache]
    F --> Q{withInsight?}
    Q -- false --> RESP[200 ตัวเลข + กราฟ + คะแนน · insight = null]
    Q -- true --> AW[รอ topics ≤ topic-wait-ms + 2s] --> AI["Bedrock Converse (describe)"]
    AI -- JSON ถูก --> RESP2[200 + insight + recommendations]
    AI -- ล้ม / ไม่ใช่ JSON --> FB[ruleOnly + ruleRecommendations · aiFallback = true] --> RESP2
    RESP --> N1["หน้าจอเรียก POST /customer/topics → รอ topicCache → แท็บข้อมูลจริง"]
    RESP --> N2["หน้าจอเรียก POST /customer/insight → cachedFacts + factsText → describe"]
    RESP --> N3["ผู้ใช้ถาม: POST /customer/ask → cachedFacts → ask (6 ข้อความท้าย)"]
```

#### 9.9.2 โหลด catalog และรันหัวข้อ (E8 / E9 / SALES_LINES)

```mermaid
flowchart TD
    subgraph Startup["ตอน start (ครั้งเดียว)"]
        Y[อ่าน analytics.topics.file ด้วย SafeConstructor] --> Y1{ไฟล์มี / อ่านได้?}
        Y1 -- ไม่มี --> OFF[ไม่มีหัวข้อ · status OFF]
        Y1 -- มี --> D[อ่าน defaults + datasources · แทน env]
        D --> T[วนแต่ละ topic]
        T --> V1{id ถูกรูป ไม่ซ้ำ · datasource มีจริง?}
        V1 -- ไม่ --> PB[problems + ข้ามหัวข้อนี้]
        V1 -- ใช่ --> M["RowScope.expand: {{rows:TYPE:alias}} → เงื่อนไขสาขา"]
        M --> G{SqlGuard.validate}
        G -- ไม่ผ่าน --> PB
        G -- ผ่าน --> OK1[เพิ่มเข้า catalog · SALES_LINES ได้ 1 ตัว]
        OK1 --> HP[TopicDataSources สร้าง Hikari pool readOnly]
    end
    subgraph Run["ตอนเรียก fetch(topic, identity)"]
        R0{servable? มีกุญแจ หรือ allow-without-key}
        R0 -- ไม่ --> E1x[ERROR ยังไม่เปิดให้บริการ]
        R0 -- ใช่ --> R1{identity ว่าง?}
        R1 -- ใช่ --> SK1[SKIPPED ไม่มีข้อมูลระบุตัว]
        R1 -- ไม่ --> R2{มีคีย์ใน requiresAny?}
        R2 -- ไม่ --> SK2[SKIPPED ต้องใช้คีย์ ...]
        R2 -- มี --> R3{มี pool ของ datasource?}
        R3 -- ไม่ --> E2x[ERROR ยังไม่ได้ตั้งค่าการเชื่อมต่อ]
        R3 -- มี --> Q1["NamedParameterJdbcTemplate.query(sql, identity.toParams) · maxRows+1 · queryTimeout"]
        Q1 -- timeout --> TO[TIMEOUT]
        Q1 -- SQLException --> ER[ERROR publicReason]
        Q1 -- สำเร็จ --> RW[readRow: key ตัวเล็ก · jsonValue · ตัดเกิน max-rows → truncated]
        RW --> ST{มีแถว?}
        ST -- ใช่ --> OKS[OK · PROFILE > 1 แถว = คำเตือน]
        ST -- ไม่ --> EM[EMPTY]
    end
    HP --> R0
    FA["fetchAll: ทุกหัวข้อที่เปิด ยกเว้น SALES_LINES · ขนานใน pool · เพดานรวม bundle-timeout-ms"] --> R0
```

---

### 9.10 ใครเรียกส่วนวิเคราะห์

| ผู้เรียก | เส้นทาง | เรียก endpoint ไหน | กุญแจ / ตัวตน | อ้างอิง |
|---|---|---|---|---|
| หน้า CRM "chatbot" (JSF) ในเบราว์เซอร์ | `/ai-api/api/analytics/...` (relative ใน war) | E1 · E2 · E8 · E3 (ไม่พบการเรียก E4 / E5) | session ของ war · ไม่เห็นกุญแจ | `crm/web/pages/chatbot.xhtml` (อ่านคร่าว ๆ) |
| CRM war `AnalyticsApiProxy` (servlet `/ai-api/*`) | ส่งต่อไป `<triplesale.ai.base>/*` | ทุกเส้น ยกเว้น path ที่มี `/analytics/topics/` (E7 · E9 → 404) | ใส่ `X-Analytics-Key` จาก env `TRIPLESALE_AI_KEY` (หรือ system property / config `triplesale.ai.key`) + `Authorization: Bearer` ของผู้ใช้ | AnalyticsApiProxy.java:5-7, 55, 89-100, 134-147, 211-228 |
| บริการแชท `ConversationController` | `GET /api/v1/conversations/{id}/ai-context` | (proxy เรียกเพื่อตรวจสิทธิ์ห้อง + เอาตัวตนลูกค้า / สาขา / company) | Bearer ของผู้ใช้ | ConversationController.java:47-53 |
| ผู้ดูแลระบบ | เรียก chat-bot ตรง | E6 · E7 · E9 (ผ่าน `check-topics.sh`) · E1 · E5 (ผ่าน `chatbot-api.http`) | ถือกุญแจ `ANALYTICS_API_KEY` เอง | check-topics.sh · chatbot-api.http |

**รายละเอียด proxy ของ war ที่เกี่ยวกับส่วนนี้** (AnalyticsApiProxy.java)
- ต้องมี role ทั้ง `MODULE_CHATBOX` และ `Chat_AI_Analytics_AI` ไม่งั้น 403 (:109-123)
- ยอมเฉพาะ GET / POST / DELETE (:125-128)
- path `/api/analytics/customer*`: อ่าน `conversationId` จาก body / path เป็น **Long** (:276-287) → เรียก ai-context ของห้อง → ไม่ผ่าน = ตอบ 401/403/404 หรือ 502 → ผ่าน + เป็น `POST /customer` = เขียนทับช่องตัวตน / สาขา / company ด้วยค่าจริงของห้อง (`withRoomScope`) (:345-380)
- read timeout 120 s (:65) · ต่อ chat-bot ไม่ได้ = 502
- ตั้ง `Cache-Control: no-store`
- `conversationId` ฝั่ง chat-bot เปลี่ยนเป็น string (uuid) แล้ว (CustomerAnalyticsRequest.java:18) แต่ proxy ที่อ่านยัง parse เป็น Long `(ยังไม่ยืนยัน ว่า war รุ่นที่ใช้จริงแก้แล้วหรือยัง)`

**ข้อสังเกตเรื่องการแยกบริษัท:** "บอท 1 ชุด = 1 บริษัท" (Deploy/README.md:251-253) · chat-bot เองไม่มีแนวคิดบริษัท · การกั้นข้อมูลทั้งหมดอยู่ที่ (1) กุญแจ (2) proxy ของ war (3) มาโครสาขาใน SQL (ชุด dev เท่านั้น)

---

### 9.11 เครื่องมือตรวจ และตัวอย่างการเรียก

**`Deploy/tools/check-topics.sh`** (check-topics.sh) — สคริปต์ของผู้ดูแล 4 ขั้น
1. ตรวจไฟล์ / ค่าตั้ง (catalog · env ที่ต้องมี)
2. ตรวจด่านกุญแจ: เรียก `GET /api/analytics/topics/health` **ไม่ใส่กุญแจ** ต้องได้ 401
3. เรียก health ด้วยกุญแจ · แสดง `status` (`UP` / `LOCKED` / `OFF` / `DEGRADED`) + สถานะแต่ละ datasource
4. รันทุกหัวข้อด้วย `POST /api/analytics/topics/query?topic=<id>` โดยส่ง `phone` หรือ `prospectCode` · พิมพ์เฉพาะจำนวนแถว / สถานะ (ไม่พิมพ์ข้อมูล)

**`tools/chatbot-api.http`** — บล็อก 7: `POST /api/analytics/customer?withInsight=true` + header `X-Analytics-Key` + body ตัวอย่าง · บล็อก 8: `GET /api/analytics/health` (chatbot-api.http)

ตัวอย่าง body ขั้นต่ำ (ค่าสมมติ):

```json
{
  "conversationId": "00000000-0000-0000-0000-000000000000",
  "channel": "LINE",
  "displayName": "ลูกค้าตัวอย่าง",
  "prospectCode": "P00-00000",
  "phone": "08xxxxxxxx",
  "linked": true,
  "messages": [
    {"from": "customer", "type": "text", "text": "สร้อยคอ 1 บาท ราคาเท่าไหร่คะ", "sentAt": "2026-01-01T10:00:00+07:00"},
    {"from": "agent", "type": "text", "text": "…", "sentAt": "2026-01-01T10:02:00+07:00"}
  ]
}
```

**สิ่งที่ต้องสร้างใหม่ให้เทียบเท่า (สรุปสั้น)**
- endpoint 9 เส้นตาม 9.5 (หรือรวมเข้า API หลักแล้วใช้ด่านสิทธิ์ของระบบใหม่แทนกุญแจ)
- สูตร 9.6 ทุกข้อ (ค่าอ้างอิงเป็น property)
- prompt + schema + fallback ตาม 9.7
- catalog YAML + SqlGuard + RowScope ตาม 9.4 (หรือแทนด้วย endpoint เฉพาะเรื่องที่กรองบริษัท/สาขาใน SQL)
- ที่เก็บผลต่อห้องที่มี TTL และกรองตามผู้ใช้/บริษัท (แทน 9.8)

## 10. ผู้เรียกใช้: CRM BFF / ระบบแชท / Angular (chat-bot)

ส่วนนี้บอกว่า "ใครเรียก" บริการ chat-bot (ในซอร์สเรียก `CHAT_BOT` / `triplesale.ai.base`) และ "เรียกอย่างไร" ตัวบริการ chat-bot เองอยู่ในส่วนอื่นของเอกสาร

**ไฟล์อ้างอิง** (ชื่อย่อในตาราง → path เต็ม)

| ชื่อย่อ | path เต็ม |
|---|---|
| `AnalyticsApiProxy.java` | `crm/src/java/com/ace/spring/servlet/AnalyticsApiProxy.java` |
| `HelpApiProxy.java` | `crm/src/java/com/ace/spring/servlet/HelpApiProxy.java` |
| `ChatApiProxy.java` | `crm/src/java/com/ace/spring/servlet/ChatApiProxy.java` |
| `ChatSocketProxy.java` | `crm/src/java/com/ace/spring/servlet/ChatSocketProxy.java` |
| `SessionTokenFilter.java` | `crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java` |
| `PageAccessRules.java` | `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java` |
| `applicationSecurity.xml` | `crm/src/java/applicationSecurity.xml` |
| `config.properties` | `crm/src/java/config.properties` (อ้างเฉพาะชื่อ property) |
| `nginx.conf` | `triple_sales_web/docker/nginx.conf` |
| `chat-ai.js` | `triple_sales_web/docker/njs/chat-ai.js` |
| `chatbot.xhtml` | `crm/web/pages/chatbot.xhtml` (หน้าแชทของ war ; `chatbot.xhtml.el.js` = สคริปต์ชุดเดียวกันอีกไฟล์) |
| `ai_menu.xhtml` | `crm/web/WEB-INF/pages/ai_menu.xhtml` (ปุ่ม AI มุมขวาล่าง + ผู้ช่วยสอบถามการใช้งาน) |
| `quickchat.xhtml` / `topbar.xhtml` / `groupedMenu.xhtml` | `crm/web/WEB-INF/pages/...` |
| `ChatbotProperties.java` | `chat/src/main/java/com/crm/ace/triplesale/config/ChatbotProperties.java` |
| `AsyncConfig.java` | `chat/src/main/java/com/crm/ace/triplesale/config/AsyncConfig.java` |
| `ChatbotClient.java` | `chat/src/main/java/com/crm/ace/triplesale/messaging/chatbot/ChatbotClient.java` |
| `ChatbotAutoReplyListener.java` | `chat/src/main/java/com/crm/ace/triplesale/service/impl/ChatbotAutoReplyListener.java` |
| `ChatbotServiceImpl.java` | `chat/src/main/java/com/crm/ace/triplesale/service/impl/ChatbotServiceImpl.java` |
| `ChatServiceImpl.java` | `chat/src/main/java/com/crm/ace/triplesale/service/impl/ChatServiceImpl.java` |
| `AiCompanyServiceImpl.java` | `chat/src/main/java/com/crm/ace/triplesale/service/impl/AiCompanyServiceImpl.java` |
| `ChatbotFacade.java` | `chat/src/main/java/com/crm/ace/triplesale/facade/ChatbotFacade.java` |
| `ChatbotController.java` | `chat/src/main/java/com/crm/ace/triplesale/controller/ChatbotController.java` |
| `AiCompanyController.java` | `chat/src/main/java/com/crm/ace/triplesale/controller/AiCompanyController.java` |
| `ConversationController.java` | `chat/src/main/java/com/crm/ace/triplesale/controller/ConversationController.java` |
| `ProductImageProxyController.java` | `chat/src/main/java/com/crm/ace/triplesale/controller/ProductImageProxyController.java` |
| `ChatbotToggleRequest.java` | `chat/src/main/java/com/crm/ace/triplesale/model/dto/request/ChatbotToggleRequest.java` |
| `AiCompanyScopeResponse.java` | `chat/src/main/java/com/crm/ace/triplesale/model/dto/response/AiCompanyScopeResponse.java` |
| `ChatBotSwitch.java` | `chat/src/main/java/com/crm/ace/triplesale/model/entity/postgres/ChatBotSwitch.java` |
| `ChatPermission.java` | `chat/src/main/java/com/crm/ace/triplesale/util/ChatPermission.java` |
| `chat application.yml` | `chat/src/main/resources/application.yml` (+ `application-dev.yml`, `application-prod.yml`) |
| `chat.engine.ts` | `triple_sales_web/src/app/features/chat/chat.engine.ts` (พอร์ตสคริปต์ของ `chatbot.xhtml`) |
| `chat-api.live.ts` | `triple_sales_web/src/app/core/live/chat-api.live.ts` |
| `config.service.ts` / `app-config.ts` | `triple_sales_web/src/app/core/config/...` |
| `app-config.json (docker)` | `triple_sales_web/config/docker/app-config.json` |
| `ai-fab-view.ts` / `ai-fab.engine.ts` / `ai-room.api.ts` | `triple_sales_web/src/app/layout/ai-fab/...` |

### 10.1 ภาพรวมผู้เรียก

chat-bot ถูกเรียกจาก 5 ทาง:
1. **ระบบแชท (triplesale-chat) ตอบลูกค้าอัตโนมัติ** — ข้อความ LINE / Facebook / ... เข้ามา → บันทึกแล้วยิง event → thread แยกเรียก `POST {chatbot.base-url}/api/chat` (`ChatServiceImpl.java:787-791`, `ChatbotAutoReplyListener.java:27-31`, `ChatbotClient.java:120-136`)
2. **ระบบแชท "ลองถามบอท"** ในหน้าจัดการข้อมูลกิจการ — `POST /api/v1/ai-companies/try` → `POST /api/chat` (`AiCompanyServiceImpl.java:231-250`)
3. **ระบบแชท ส่งต่อรูปสินค้า** ที่บอทแนบ — `GET /product-images/{id}` → `GET {chatbot.base-url}/product-images/{id}` (`ProductImageProxyController.java:19-30`, `:49-61`)
4. **CRM BFF (war)** — `/ai-api/*` (แผงวิเคราะห์ลูกค้าในหน้าแชท, `AnalyticsApiProxy`) และ `/help-api/*` (ผู้ช่วยสอบถามการใช้งาน, `HelpApiProxy`)
5. **Angular** — ผ่าน nginx: `/triplesale/help-api/*`, `/triplesale/assistant-api/ask`, `/triplesale/chat-ai/api/*` (njs) (`nginx.conf:189-301`)
- งานแปลเอกสารคุยกับ chat-bot ผ่าน aitran-api (`/api/translator/chat`) ไม่ใช่จากเบราว์เซอร์ — อยู่ในส่วน 4 (ยังไม่ยืนยันฝั่งโค้ด aitran-api)

**ตารางจับคู่ ผู้เรียก → chat-bot**

| # | หน้าจอ / ต้นทาง | การกระทำ | BFF path | chat-bot endpoint | header / กุญแจ | ตัวตน / ขอบเขตที่ส่ง |
|---|---|---|---|---|---|---|
| C1 | ลูกค้าทัก LINE / FB (ไม่มีหน้าจอ) | ข้อความตัวอักษรเข้าห้อง | — (webhook ของระบบแชท) | `POST /api/chat` (`ChatbotProperties.java:30`) | `X-Api-Key` = `chatbot.api-key` ถ้าตั้ง (`ChatbotClient.java:48-52`) | `sessionId` = `chatbot.session-prefix` + conversationId ; `message` ; `company` = ความรู้ของกิจการ (`ChatbotServiceImpl.java:101-111`, `ChatbotClient.java:125-128`) |
| C2 | chatbot · แผง "ข้อมูลที่บอทใช้ตอบ" · กล่องลองถาม | กดส่งคำถามทดลอง | `POST /triplesale/chat-api/api/v1/ai-companies/try` (`chatbot.xhtml:9874-9885`) → ระบบแชท | `POST /api/chat` (`AiCompanyServiceImpl.java:248`) | เหมือน C1 ; war แนบ Bearer ให้ระบบแชท (`ChatApiProxy.java:239-245`) | `sessionId` ขึ้นต้น prefix ของการทดลอง ; ข้อมูลกิจการของสาขา/บัญชีที่เลือก (`AiCompanyServiceImpl.java:233-239`) |
| C3 | chatbot · แผงตั้งค่าแชทบอท | เปิดแผง (สถานะ "service ติดต่อได้ไหม") | `GET /chat-api/api/v1/chatbot/status` (`chatbot.xhtml:4421`) → ระบบแชท | `GET /api/chat/health` (`ChatbotClient.java:189-195`, `ChatbotServiceImpl.java:275-278`) | `X-Api-Key` (default header) | ไม่มี |
| C4 | LINE (ผู้ให้บริการภายนอกมาดึงรูป) และหน้าแชท `<img>` | แสดงรูปสินค้าที่บอทแนบ | LINE → `{app.public-base-url}/product-images/{id}` ของระบบแชท ; หน้าแชท war → `/triplesale/ai-api/product-images/{id}` (`chatbot.xhtml:4043-4047`) | `GET /product-images/{id}` (`ProductImageProxyController.java:55`) / war: `GET {triplesale.ai.base}/product-images/{id}` ผ่าน `AnalyticsApiProxy` | ระบบแชท: ไม่มีกุญแจ ไม่ต้องล็อกอิน (`ProductImageProxyController.java:32-33`) ; war: Bearer + `X-Analytics-Key` | ไม่มี |
| C5 | chatbot · แผงผู้ช่วยวิเคราะห์ลูกค้า (Mode Analytics AI) | เปิดแผง / เปลี่ยนห้อง / กดวิเคราะห์ใหม่ | `POST /triplesale/ai-api/api/analytics/customer` (`chatbot.xhtml:6726-6730`) | `POST /api/analytics/customer` | Bearer + `X-Analytics-Key` (`AnalyticsApiProxy.java:213-228`) | body ห้อง + ค่าขอบเขตที่ war เขียนทับจาก ai-context (10.3) |
| C6 | แผงวิเคราะห์ · แท็บ AI | ขอบทวิเคราะห์ | `POST /ai-api/api/analytics/customer/insight` body `{conversationId}` (`chatbot.xhtml:6755-6758`) | `POST /api/analytics/customer/insight` | เหมือน C5 | ผ่านด่านห้องก่อน (ไม่เขียนทับ body) |
| C7 | แผงวิเคราะห์ · หัวข้อข้อมูลจริง | โหลดข้อมูลรายหัวข้อ | `POST /ai-api/api/analytics/customer/topics` `{conversationId}` (`chatbot.xhtml:7062-7065`) | `POST /api/analytics/customer/topics` | เหมือน C5 | เหมือน C6 |
| C8 | แผงวิเคราะห์ · ช่องถาม AI | ถามเรื่องลูกค้าในห้อง | `POST /ai-api/api/analytics/customer/ask` `{conversationId, question}` (`chatbot.xhtml:7442-7445`) | `POST /api/analytics/customer/ask` | เหมือน C5 | เหมือน C6 |
| C9 | ปุ่ม AI มุมขวาล่าง · ผู้ช่วยสอบถามการใช้งาน (ทุกหน้า) | ถามวิธีใช้ | `POST /triplesale/help-api/ask` body `{sessionId, question, page, pageTitle}` (`ai_menu.xhtml:852-863`) | `POST /api/help/ask` (`HelpApiProxy.java:4`) | **ไม่มี** (war ไม่ใส่กุญแจ/Bearer) (`HelpApiProxy.java:114-118`) ; Angular nginx ใส่ `chatbot-key*.conf` (`nginx.conf:201`) | `sessionId` จาก sessionStorage ผูก `ts_username` (`ai_menu.xhtml:597-610`) |
| C10 | ผู้ช่วยสอบถาม · รูปประกอบคำตอบ | เปิดรูปคู่มือ | `GET /help-api/images/{name}` (`ai_menu.xhtml:913-922`) | `GET /api/help/images/{name}` | war: ไม่มี ; nginx: ไม่ส่ง header ใด ๆ (`nginx.conf:205-216`) | ไม่มี |
| C11 | (Angular เท่านั้น) เมนูมุมขวาล่าง · ห้อง "ถามสถานะการขาย" | ถามบอทด้วยข้อเท็จจริงที่หน้าเว็บรวบรวม | `POST /triplesale/assistant-api/ask` body `{room, company, threadKey, facts, question}` (`ai-room.api.ts:9-16`, `:41-46`) | `POST /api/assistant/ask` (`nginx.conf:221-226`) | ตรวจล็อกอินด้วย `/_ait_auth` ; ลบ Authorization ; ใส่ `chatbot-key*.conf` (`nginx.conf:222-229`) | ทุกช่องมาจากเบราว์เซอร์ (`company`, `facts`) — nginx ไม่เขียนทับ |
| C12 | (Angular) แผงวิเคราะห์ในหน้าแชท | เหมือน C5–C8 + ล้างผล (DELETE) | หน้าเรียก `/triplesale/ai-api/...` → ตัวจัดเส้นในเบราว์เซอร์ส่งต่อไป `{api.chatAi}` = `/triplesale/chat-ai/api/...` (`chat-api.live.ts:99-104`, `app-config.json (docker):9`) → njs | `POST /api/analytics/customer[/insight\|/ask\|/topics]`, `DELETE /api/analytics/customer/{id}` (`chat-ai.js:15-20`, `:47-48`) | njs: ตรวจ Bearer ; บอทได้แค่ `X-Analytics-Key` (`analytics-key*.conf`) ไม่ได้ Bearer (`nginx.conf:278-292`) | body สร้างใหม่จาก ai-context (`chat-ai.js:67-89`) |

### 10.2 CRM BFF: `ChatApiProxy` + `ChatSocketProxy` (เฉพาะส่วนที่เกี่ยวกับ chat-bot)

ทั้งสองตัวไม่เรียก chat-bot ตรง ; ส่งต่อไปบริการแชท ซึ่งเป็นตัวเรียก chat-bot (10.5)

**`ChatApiProxy` (`/chat-api/*` → `{triplesale.chat.base}/*`)** (`ChatApiProxy.java:4`, `:44`, `:65-72`, `config.properties:38`)
- ด่านล็อกอิน = `SessionTokenFilter` (`SessionTokenFilter.java:46-49`) ; Spring Security `permitAll` (`applicationSecurity.xml:52`)
- ด่าน role (เช็คที่ war ก่อนส่ง):
  - `PATCH` / `PUT` ที่ path มี `/chatbot/` ต้องมี `Chat_AI_Chat_Bot` ไม่งั้น 403 "ไม่มีสิทธิ์เปิด/ปิดแชทบอท" (`ChatApiProxy.java:75-91`, `:138-141`)
  - `/api/v1/ai-companies` ที่เป็น POST / PATCH / DELETE (รวม `POST /try` = "ลองถามบอท") ต้องมี `Chat_AI_Chat_Bot` (`ChatApiProxy.java:163-170`) ; GET ผ่านได้
  - 403 ตอบ JSON + ลง Log (`ChatApiProxy.java:203-214`)
- เติม `Authorization: Bearer` จาก `TriplesaleApi.authTokenFresh()` (`ChatApiProxy.java:239-245`) ; ไม่เติมกุญแจของ chat-bot (กุญแจอยู่ฝั่งบริการแชท `chatbot.api-key`)
- method GET/POST/PATCH/PUT/DELETE (`ChatApiProxy.java:189-193`) ; timeout 30 วิ (`:219`) ; ต่อไม่ได้ = 502 "chat backend unreachable" (`:265-273`)
- ฝั่งบริการแชทตรวจสิทธิ์ซ้ำ: `CHAT_OPEN_AI_CHAT_BOT` ตอนเปิด/ปิดสวิตช์และตอนลองถาม (`ChatbotServiceImpl.java:348`, `:364`, `:442`, `AiCompanyServiceImpl.java:232`, `ChatPermission.java:25`)

**`ChatSocketProxy` (`/socket.io/*` → `{triplesale.chat.socket}/socket.io/*`)** (`ChatSocketProxy.java:4`, `:45`, `config.properties:43`)
- คำตอบของบอทถึงหน้าแอดมินแบบ realtime ทางนี้ เพราะบอทส่งผ่าน `chatService.sendMessage` ทางเดียวกับแอดมิน (บันทึก DB + ส่ง provider + emit socket) (`ChatbotServiceImpl.java:118-129`)
- ไม่อยู่ใต้ `SessionTokenFilter` (`ChatSocketProxy.java:18-19`) ; ไม่มี token = 401 `{"authRequired":true,"responseCode":"NO_TOKEN","status":401}` (`:80-87`)
- GET / POST เท่านั้น (long-poll) (`:74-77`) ; timeout 70 วิ (`:97`) ; เติม Bearer (`:114`) ; ต่อไม่ได้ = 502 (`:130-135`)

### 10.3 CRM BFF: `AnalyticsApiProxy` (`/ai-api/*`)

**path ที่รับ**
- `/ai-api/*` → `{triplesale.ai.base}` + pathInfo + query (`AnalyticsApiProxy.java:5-6`, `:55`, `:130-132`) ; ไม่ตั้ง base = `http://localhost:8082` (`AnalyticsApiProxy.java:59`, `:77-84`) ; property `triplesale.ai.base` (`config.properties:48`)
- รับเฉพาะ GET / POST / DELETE อื่น = 405 (`AnalyticsApiProxy.java:124-128`)
- เส้นที่หน้าแชทใช้: `/api/analytics/customer`, `/customer/insight`, `/customer/ask`, `/customer/topics`, `DELETE /customer/{id}` (`AnalyticsApiProxy.java:61-62`, `:134-139`)
- กันไม่ให้ผ่าน: ทุก path ที่มี `/analytics/topics/` (เช่น `/topics/health`, `/topics/query`) = 404 "not available through the web proxy" (`AnalyticsApiProxy.java:134-147`) ; `GET /api/analytics/topics` (รายการหัวข้อ) ผ่านได้ (`:139`)

**ด่านฝั่งเบราว์เซอร์**
- Spring Security `permitAll` (`applicationSecurity.xml:54-57`) ; ด่านล็อกอินจริง = `SessionTokenFilter` ครอบ `/ai-api/*` (ไม่มี token / หมดอายุ = 401 JSON `authRequired`) (`SessionTokenFilter.java:46-49`, `:129-137`)
- ด่าน role : ต้องมี `MODULE_CHATBOX` **และ** `Chat_AI_Analytics_AI` ไม่ครบ = 403 "ไม่มีสิทธิ์ใช้งานผู้ช่วย AI" (`AnalyticsApiProxy.java:109-123`)
- ด่านห้องแชท (เฉพาะ path ใต้ `/api/analytics/customer`) : อ่าน `conversationId` (POST = จาก body JSON เป็นตัวเลขหรือข้อความ ; DELETE = ท้าย path) ไม่มี = 400 "ต้องระบุเลขห้องแชท (conversationId)" (`AnalyticsApiProxy.java:165-174`, `:274-291`)
- ถามบริการแชทก่อน : `GET {triplesale.chat.base}/api/v1/conversations/{id}/ai-context?knowledge=<true เมื่อเป็น POST /customer>` ด้วย Bearer ของผู้ใช้ timeout 15 วิ (`AnalyticsApiProxy.java:293-331`) ; ไม่ผ่าน → 401 / 403 "ไม่มีสิทธิ์เข้าถึงห้องแชทนี้" / 404 "ไม่พบห้องแชทนี้" / อื่น ๆ 502 "ตรวจสอบห้องแชทกับบริการแชทไม่ได้ จึงยังไม่วิเคราะห์" (`AnalyticsApiProxy.java:176-188`)

**header / กุญแจ**
- `Authorization: Bearer <token ของ login>` จาก `TriplesaleApi.authTokenFresh()` (`AnalyticsApiProxy.java:213-217`)
- `X-Analytics-Key` = ค่าจาก env `TRIPLESALE_AI_KEY` → system property `triplesale.ai.key` → `config.properties` `triplesale.ai.key` ตามลำดับ ; ว่าง = ไม่แนบ (บริการจะไม่ให้ข้อมูลจริง) (`AnalyticsApiProxy.java:86-103`, `:219-228`, `config.properties:49`)
- `Content-Type` เดิม + `Accept: application/json, */*` (`AnalyticsApiProxy.java:207-211`)

**ตัวตน / ขอบเขตที่ส่งต่อ (POST `/api/analytics/customer` เท่านั้น)** (`AnalyticsApiProxy.java:333-380`)
- ลบค่าจากเบราว์เซอร์: `prospectCode`, `prospectName`, `phone`, `linked`, `branchId`, `branchCode`, `branchName`, `channelId`, `prospectScope`, `company`
- ใส่ใหม่จากคำตอบ ai-context: `branchId/branchCode/branchName` (= `branch.id/code/name`), `channelId` (= `channel.id`), `channel` (= `channel.channelType` ถ้ามี), `linked` (= `prospect.usable`), `prospectCode/prospectName/phone` (= `prospect.code/name/tel` เมื่อ usable ไม่งั้นค่าว่าง), `prospectScope` (= `prospect.reason` เมื่อไม่ usable), `company` (object ทั้งก้อน)
- ค่าที่ยังมาจากเบราว์เซอร์: ข้อความในห้อง, ชื่อที่แสดง, ภาษา (`AnalyticsApiProxy.java:336-337`) ; body ไม่ใช่ JSON object = 400 "รูปแบบคำขอไม่ถูกต้อง" (`:189-194`)
- ไม่ส่ง user id / ชื่อผู้กด แยก — ตัวตนอยู่ใน Bearer token เท่านั้น

**timeout / error**
- connect 10 วิ ; read 120 วิ (มากกว่าเพดานฝั่ง chat-bot 80 วิ) (`AnalyticsApiProxy.java:22-24`, `:64-65`, `:72-74`)
- คืน status + `Content-Type` ของ chat-bot ; ใส่ `Cache-Control: no-store` (`AnalyticsApiProxy.java:238-248`)
- ต่อไม่ได้ / exception = 502 `{"status":502,"message":"analytics service unreachable"}` (`AnalyticsApiProxy.java:249-258`)
- รูป error ของด่าน war = `{"status":<code>,"message":"<ไทย>"}` (`AnalyticsApiProxy.java:405-415`)
- อ่าน body ทั้งก้อน (ไม่ stream) เพราะมีบทสนทนาทั้งห้อง (`AnalyticsApiProxy.java:149-155`) ; ไม่มีเพดานขนาดในโค้ด
- บันทึกเมนู Log ทุกทาง (ผ่าน / ถูกบล็อก / ต่อไม่ติด) (`AnalyticsApiProxy.java:112-118`, `:233-236`, `:252-254`)

### 10.4 CRM BFF: `HelpApiProxy` (`/help-api/*`)

| BFF path | chat-bot endpoint | อ้างอิง |
|---|---|---|
| `POST /triplesale/help-api/ask` | `POST {triplesale.ai.base}/api/help/ask` | `HelpApiProxy.java:4` |
| `GET /help-api/topics` | `GET /api/help/topics` | `:5` |
| `GET /help-api/steps?topic=` | `GET /api/help/steps` | `:6` |
| `GET /help-api/images/{file}` | `GET /api/help/images/{file}` | `:7` |
| `GET /help-api/health` | `GET /api/help/health` | `:8` |
| `DELETE /help-api/session/{id}` | `DELETE /api/help/session/{id}` | `:9` |

- path อื่น = 404 `{"status":404,"message":"ไม่รู้จักเส้นทางนี้ของผู้ช่วยสอบถามการใช้งาน"}` กันใช้เป็นทางลัดไป `/api/chat` (`HelpApiProxy.java:83-92`)
- method อื่นนอก GET/POST/DELETE = 405 (`HelpApiProxy.java:77-81`)
- ด่าน: ล็อกอินอย่างเดียว (`SessionTokenFilter` ครอบ `/help-api/*`) ไม่ตรวจ role เพราะพนักงานใหม่ต้องใช้ได้ (`HelpApiProxy.java:14-21`, `SessionTokenFilter.java:50-52`, `applicationSecurity.xml:59-64`)
- **ไม่แนบ Authorization และไม่แนบกุญแจใด ๆ** ไป chat-bot (มีแค่ `Content-Type` + `Accept`) (`HelpApiProxy.java:114-118`)
- ไม่ส่งตัวตนผู้ใช้ / ภาษา แยก (ถ้ามีต้องอยู่ใน body ที่หน้าเว็บส่ง — ยังไม่ยืนยัน)
- base = `triplesale.ai.base` อ่านใหม่ทุกครั้ง ; ไม่ตั้ง = `http://localhost:8082` (`HelpApiProxy.java:48-72`)
- timeout connect 10 วิ ; รอคำตอบ 60 วิ (`HelpApiProxy.java:54-56`, `:100-102`)
- รูป (`/images/`) cache 1 ชม. และไม่ลง Log ; อื่น ๆ `no-store` (`HelpApiProxy.java:124-137`)
- ต่อไม่ได้ = 502 `{"status":502,"message":"ติดต่อผู้ช่วยสอบถามการใช้งานไม่ได้"}` (`HelpApiProxy.java:145-152`)
- Log ตัดคำตอบที่ 4000 ตัวอักษร (`HelpApiProxy.java:162-169`)

### 10.5 ระบบแชท (triplesale-chat) → chat-bot

**ค่าตั้ง** (prefix `chatbot.*` ; ระบุแค่ชื่อ) (`ChatbotProperties.java:14-40`, `chat application.yml:95-104`, `application-prod.yml:64-65`, `application-dev.yml:170`)

| property | env | ค่าเริ่มในโค้ด | ความหมาย |
|---|---|---|---|
| `chatbot.enabled` | `CHATBOT_ENABLED` | `true` | สวิตช์ปิดบอททั้งระบบ (`ChatbotProperties.java:20-21`) |
| `chatbot.base-url` | `CHATBOT_BASE_URL` | `http://localhost:8082` | ที่อยู่ chat-bot (`:23-24`) |
| `chatbot.chat-path` | `CHATBOT_CHAT_PATH` | `/api/chat` | เส้นตอบข้อความ (`:29-30`) |
| `chatbot.api-key` | `CHATBOT_API_KEY` | ว่าง = ไม่ส่ง | ค่า `X-Api-Key` (ค่าเดียวกับฝั่ง chat-bot) (`:26-27`) |
| `chatbot.timeout-ms` | `CHATBOT_TIMEOUT_MS` | 30000 | read timeout (`:32-33`) |
| `chatbot.max-inbound-length` | `CHATBOT_MAX_INBOUND_LENGTH` | 2000 | ข้อความยาวกว่านี้ไม่ส่งบอท (`:35-36`) |
| `chatbot.session-prefix` | `CHATBOT_SESSION_PREFIX` | `ts-chat-` | หน้า sessionId (`:38-39`) |

**ตัวเรียก `ChatbotClient`**
- `RestClient` ฐาน `chatbot.base-url` ; connect 10 วิ ; read = `chatbot.timeout-ms` (`ChatbotClient.java:40-47`)
- header เริ่มต้น `X-Api-Key` เมื่อตั้งค่า (`ChatbotClient.java:48-52`) ; log บอกแค่ "ตั้งแล้ว / ไม่ได้ตั้ง" ไม่พิมพ์ค่า (`:54-55`)
- `ask(sessionId, message, company)`:
  - ไม่มีข้อมูลกิจการ (`company` ว่าง) = ไม่เรียกบอทเลย (`ChatbotClient.java:111-124`)
  - request `POST {chat-path}` JSON `{sessionId, message, company}` ; `company` = `{key, channelType, profile[{title, detail, specific}], rules[...]}` (`ChatbotClient.java:79-106`, `:125-136`)
  - response ที่อ่าน: `error` (มี = ถือว่าล้ม แม้ 200), `reply`, `images[{imageUrl, name}]`, `inputTokens`, `outputTokens`, `latencyMs` (log เท่านั้น) (`ChatbotClient.java:142-158`)
  - รับรูปเฉพาะ `https://` ที่เหลือข้าม (LINE ไม่รับ http) (`ChatbotClient.java:166-187`)
  - ทุก error (ล่ม / timeout / body ว่าง / reply ว่าง) คืน `Optional.empty()` ไม่โยนต่อ — ลูกค้าไม่เห็น error แอดมินตอบต่อเอง (`ChatbotClient.java:29-30`, `:159-163`)
  - ไม่มี retry
- `isReachable()` = `GET {chat-path}/health` ใช้โชว์สถานะในหน้าตั้งค่าเท่านั้น (`ChatbotClient.java:189-201`)

**เมื่อไรระบบแชทเรียกบอท (ตอบอัตโนมัติ)**
1. ข้อความขาเข้าถูกบันทึก + emit socket แล้ว ถ้าไม่ใช่ referral จะ publish `InboundMessageEvent(conversationId, messageId, msgType, body)` (`ChatServiceImpl.java:778-791`)
2. `ChatbotAutoReplyListener` ทำงาน **หลัง commit** และ **แยก thread** (`chatbotExecutor`) ให้ webhook ตอบ LINE/Meta ได้ทันที ; error ถูกจับและ log ไม่กระทบแชทปกติ (`ChatbotAutoReplyListener.java:13-37`)
   - pool core 4 / max 16 / คิว 200 / ชื่อ `chatbot-` / รอปิด 30 วิ (`AsyncConfig.java:50-74`) (คอมเมนต์บอก CallerRuns แต่โค้ดไม่ได้ตั้ง rejection policy — ยังไม่ยืนยันพฤติกรรมตอนคิวเต็ม)
3. `ChatbotServiceImpl.autoReply` กรองตามลำดับ (`ChatbotServiceImpl.java:73-140`):
   - เฉพาะ `TEXT` ไม่ว่าง และยาว ≤ `max-inbound-length` (`:75-90`)
   - สวิตช์ต้องเปิดครบทุกชั้น: ระบบ (`chatbot.enabled`) AND บริษัท (`COMPANY`) AND ช่องทาง (`PLATFORM` เช่น LINE) AND เพจ/OA (`chat_channel.chatbot_enabled` และเพจต้องเป็นของบริษัทห้อง) AND ห้อง (`null` = ตามชั้นบน) ; ไม่มีแถวสวิตช์ = เปิด ; ไม่เจอเพจ = ปิด (`:189-262`, `ChatBotSwitch.java:56-58`)
   - ต้องมีข้อมูลกิจการ (`chat.chat_ai_company`) ของสาขา/บัญชีนี้ (`:98-107`)
   - `sessionId` = prefix + conversationId (1 ห้อง = 1 session บอทจำบริบทได้) (`:109-111`)
4. ได้คำตอบ → ส่งเป็นข้อความ `TEXT` ผู้ส่ง = บอท ; `clientMessageId` = `chatbot-<messageId ขาเข้า>` กันส่งซ้ำ (`ChatbotServiceImpl.java:118-131`)
5. รูปสินค้า → ส่งทีละใบเป็น `IMAGE` ; attachment `{originalContentUrl, previewImageUrl, productName}` ; clientMessageId `chatbot-<id>-img<i>` ; ใบไหนพังข้ามไป (`ChatbotServiceImpl.java:142-187`)
6. ไม่ได้คำตอบ = เงียบ (ไม่ส่งข้อความอะไร) (`ChatbotServiceImpl.java:112-116`)

**endpoint ของระบบแชทที่หน้าเว็บใช้ตั้งค่าบอท** (เรียกผ่าน `/chat-api` ; ไม่เรียก chat-bot ยกเว้นที่ระบุ)

| endpoint (ระบบแชท) | ใช้ทำอะไร | เรียก chat-bot ไหม | อ้างอิง |
|---|---|---|---|
| `GET /api/v1/chatbot/status` | สรุป: เปิดทั้งระบบไหม, `serviceUrl`, `serviceReachable`, จำนวนเพจ / เพจที่เปิด | ใช่ (`/api/chat/health`) | `ChatbotController.java:91-95`, `ChatbotServiceImpl.java:264-281` |
| `GET /api/v1/chatbot/channels` | รายการเพจของบริษัทพร้อมสวิตช์ | ไม่ | `ChatbotController.java:97-101` |
| `PATCH /api/v1/chatbot/channels/{id}` body `{enabled}` (บังคับ) | เปิด/ปิดทั้งเพจ | ไม่ | `ChatbotController.java:103-113`, `ChatbotToggleRequest.java:3-10` |
| `GET /api/v1/chatbot/switches` | สวิตช์ระดับช่องทาง/บริษัท | ไม่ | `ChatbotController.java:115-123` |
| `PATCH /api/v1/chatbot/switches/{scope}/{scopeKey}` body `{enabled}` | เปิด/ปิดระดับช่องทาง/บริษัท | ไม่ | `ChatbotController.java:125-141` |
| `GET/PATCH /api/v1/chatbot/conversations/{id}` body `{enabled}` (`null` = ตามเพจ) | สวิตช์รายห้อง | ไม่ | `ChatbotController.java:143-156` |
| `GET /api/v1/ai-companies/scopes` | ขอบเขต (สาขา + บัญชี) ที่จัดการข้อมูลบอทได้ พร้อมจำนวน / `ready` | ไม่ | `AiCompanyController.java:45-49`, `AiCompanyScopeResponse.java:10-50` |
| `GET/POST/PATCH/DELETE /api/v1/ai-companies[/{id}]` | จัดการข้อมูลกิจการ (PROFILE / กฎ) ที่บอทใช้ตอบ | ไม่ | `AiCompanyController.java:22-94` |
| `POST /api/v1/ai-companies/try` body `{message, branchId?, channelId?, sessionId?}` | ลองถามบอท (ไม่ส่งหาลูกค้า) ; ตอบ 200 เสมอ `{sessionId, profileCount, ruleCount, reply?, reason: NO_KNOWLEDGE\|BOT_UNAVAILABLE}` | ใช่ (`/api/chat`) | `AiCompanyController.java:96-99`, `AiCompanyServiceImpl.java:226-251` |
| `GET /api/v1/conversations/{id}/ai-context?knowledge=` | บริบทห้อง (สาขา/บัญชี/ลูกค้า/ข้อมูลกิจการ) ให้ war / njs ใช้ก่อนเรียกบอทวิเคราะห์ ; เห็นห้องไม่ได้ = 403, ไม่มี = 404 | ไม่ | `ConversationController.java:43-57`, `AiCompanyServiceImpl.java:267-273` |
| `GET /product-images/{id}` (สาธารณะ) | ส่งต่อรูปสินค้าจาก chat-bot ให้ LINE ดึง | ใช่ (`GET {base-url}/product-images/{id}`) | `ProductImageProxyController.java:19-78` |

**`ProductImageProxyController` (ระบบแชท)**
- เหตุผล: LINE ต้องดึงรูปจาก public https URL เอง แต่ chat-bot อยู่ในวงใน จึงยืมที่อยู่สาธารณะของระบบแชท (`app.public-base-url`) (`ProductImageProxyController.java:19-33`)
- รับ id ตาม regex `[a-zA-Z0-9._-]{1,64}` ไม่ตรง = 400 (`:51-54`)
- connect 5 วิ ; request 15 วิ ; ตาม redirect (`:44-47`, `:57-61`) ; ไม่ส่งกุญแจ
- upstream ไม่ใช่ 200 = 404 ; error = 502 ; สำเร็จ = cache สาธารณะ 7 วัน + Content-Type ของ upstream (ไม่มี = image/jpeg) (`:63-77`)

### 10.6 หน้าจอที่เรียก chat-bot (war)

**หน้าแชท `chatbot.xhtml` (เมนู "แชท" `chatbot.face`, page_id 14 ; ต้องมี `MODULE_CHATBOX`)** (`topbar.xhtml:354`, `groupedMenu.xhtml:343`, `PageAccessRules.java:53`)
- ที่อยู่ที่สคริปต์ใช้: `CHAT_BASE = <origin><ctx>/chat-api` ; `API_BASE = CHAT_BASE/api/v1` ; `AI_BASE = window.TS_AI_BASE || localStorage 'ts_ai_base' || <origin><ctx>/ai-api` (`chatbot.xhtml:3951-3956`, `:3960-3978`)
  - `localStorage 'ts_ai_base'` เป็นทางลัด debug ยิงตรงโดยไม่มี token (`chatbot.xhtml:3970-3975`)
  - โหมดฝังใน iframe (แชทด่วน) แม่ฉีด `CB_ORIGIN` / `CB_CTX` ให้ (`chatbot.xhtml:3950`, `quickchat.xhtml:14`, `:104-109`)
- **แผงตั้งค่าแชทบอท** (ข้อความชุด `chat.bot.*` ใน `messages_th/en.properties`): โหลด status → switches → channels ต่อกัน (`chatbot.xhtml:4419-4433`) ; สวิตช์ส่ง PATCH `{enabled}` (`:4435-4443`) ; เพจ PATCH (`:4541`) ; สวิตช์รายห้อง GET/PATCH (`:4594`, `:4622`) ; error = แจ้งเตือน (`:4445-4447`) ; `apiJson` ใช้ cookie session ผ่าน proxy และคืน `result` หรือ null (`:4408-4417`)
- **แผง "ข้อมูลที่บอทใช้ตอบ" (KB)**: `KB_URL = API_BASE/ai-companies` (`chatbot.xhtml:9443`, `:9455`) ; โหลด scopes (`:9536`), รายการ (`:9690`), เปิด/ปิดรายการ `PATCH {active}` (`:9747`), ลบ (`:9761`), เพิ่ม/แก้ (`:9841`), ลองถาม (`:9874-9899`) ; ผลลองถาม: มี `reply` = แสดง ; `reason=NO_KNOWLEDGE` = ข้อความ "ยังไม่มีข้อมูล" ; อื่น ๆ = "บอทไม่พร้อม" (`:9887-9898`)
- **แผงผู้ช่วยวิเคราะห์ลูกค้า (ข้อความชุด `chat.ai.*`)**:
  - เปิดแผง / เปลี่ยนห้อง → `cbAiEnsure` ; มีผลแล้วใช้ของเดิม ; กดวิเคราะห์ใหม่ = ล้างผลแล้วยิงใหม่ (`chatbot.xhtml:6686-6712`)
  - body ของ POST /customer: `conversationId`, `channel` (ตัวใหญ่), `displayName`, `prospectName`, `prospectCode`, `phone`, `linked`, `locale` (ภาษาหน้าจอ), `messages[{from: agent|customer, type, text, sentAt, internal}]` (`chatbot.xhtml:6623-6651`) ; ดึงข้อความล่าสุด 100 ข้อความถ้ายังไม่ได้โหลด (`:6654-6659`)
  - แสดงขั้นตอนโหลดทุก 420 ms ระหว่างรอ (`chatbot.xhtml:6716-6722`)
  - error ของแต่ละเส้น log ที่ console + แสดงสถานะ error ในแผง (`chatbot.xhtml:6744`, `:6769`, `:7077`)
- **รูปสินค้าที่บอทแนบในห้องแชท**: URL ที่ลงท้าย `/product-images/<id>` ถูกเปลี่ยนเป็น `AI_BASE/product-images/<id>` (ผ่าน `AnalyticsApiProxy`) ; ไฟล์แอดมินอัปโหลดเองใช้ `FILES_BASE` (`chatbot.xhtml:4036-4048`)

**ปุ่ม AI มุมขวาล่าง (`ai_menu.xhtml`, ทุกหน้า)**
- ผู้ช่วยสอบถามการใช้งาน: `POST <ctx>/help-api/ask` body `{sessionId, question, page, pageTitle}` ; คำตอบอ่าน `answer`, `images[]` ; ล้ม = ใช้คำตอบสำรองจาก KB ในไฟล์ (`ai_menu.xhtml:799-801`, `:851-869`)
  - `page` = ส่วนท้ายของ pathname ที่ผ่าน regex `[A-Za-z0-9._-]+` ; `pageTitle` = `document.title` ตัดชื่อระบบออก (`ai_menu.xhtml:838-849`)
  - บทสนทนาเก็บใน `sessionStorage` คีย์ `ai_help_chat` ≤ 120 ข้อความ ผูก `ts_username` ; logout = ล้าง (`ai_menu.xhtml:597-610`)
  - ปุ่มคำถามแนะนำต่อหน้าเก็บในไฟล์ (ไม่ดึง `/help-api/topics`) เช่น หน้า `ai_translator` (`ai_menu.xhtml:659`, `:683`)
  - รูปประกอบ: `<ctx>/help-api/images/<ชื่อไฟล์>` (`ai_menu.xhtml:913-922`)

### 10.7 Angular + nginx (แทน servlet ของ war)

**หน้าแชท (`chat.engine.ts` = พอร์ตสคริปต์ของ `chatbot.xhtml`)**
- ที่อยู่เดิมทุกตัว: `AI_BASE` = `window.TS_AI_BASE || localStorage || <origin><ctx>/ai-api` (`chat.engine.ts:135-163`) ; เส้น `/chatbot/*` (`:607-625`, `:727`, `:780`, `:808`) ; `/ai-companies` (`:6519`) ; analytics (`:3143`, `:3172`, `:3479`, `:3859`) ; รูปสินค้า (`:229-233`)
- `/chat-api/*` และ `/ai-api/*` ถูกตอบ **ในเบราว์เซอร์** โดย `chatApiRoutes` (แทน `ChatApiProxy` / `AnalyticsApiProxy`) (`chat-api.live.ts:1-10`, `:85-119`):
  - `/ai-api/*`: ต้องมี role module (`MODULE_CHATBOX` / `MODULE_Chat_Box` / `MODULE_CHAT_BOX`) และ `Chat_Open_AI_Analytics_AI` ไม่งั้น 403 "ไม่มีสิทธิ์ใช้ผู้ช่วยวิเคราะห์ลูกค้า" (`chat-api.live.ts:22-33`, `:100`) ; ไม่ได้ตั้ง `api.chatAi` = 503 (`:101`) ; ส่งต่อไป `{api.chatAi}` + path ที่ตัด `/ai-api` ; ไม่มีคำตอบ = 502 "analytics service unreachable" (`:102-104`)
  - `/chat-api/*`: ด่าน role ชุดเดียวกับ war แต่ชื่อ role บอท = `Chat_Open_AI_Chat_Bot` (`chat-api.live.ts:29`, `:51`, `:58`)
  - token: interceptor แนบ Bearer ให้ URL ที่ขึ้นต้น `{api.chatAi}/api/` (`config.service.ts:76-86`)
  - `api.chatAi` มีค่าเฉพาะ `config/docker/app-config.json` (= `/triplesale/chat-ai`) (`app-config.json (docker):9`, `app-config.ts:35-36`) ; config ชุดอื่น (dev / dev-tps / live / prod) ไม่มีคีย์นี้ (ค้นแล้วไม่พบ)
- nginx `^~ /triplesale/chat-ai/api/` → njs `chat_ai.handle` ; body ≤ 2 MB อ่านทั้งก้อน ; จำกัดอัตรา `ts_ai` (`nginx.conf:293-300`) ; path อื่น 403 (`:301`)
- njs `chat-ai.js` ทำงาน 3 ขั้น (`chat-ai.js:107-159`, คอมเมนต์ `nginx.conf:236-240`):
  1. ต้องมี `Authorization: Bearer` รูปถูก ไม่งั้น 401 ; POST ต้องเป็น JSON (400) ; `conversationId` ต้องเป็น uuid (400) (`chat-ai.js:111-122`)
  2. สิทธิ์: subrequest `/_chat_ai_perm` = `GET {TS_API_ORIGIN}/api/v1/me/permissions` พร้อม Bearer + `X-Expected-Company` (10 วิ) ; ต้องมี `MODULE_CHATBOX|MODULE_CHAT_BOX` + `CHAT_OPEN_AI_ANALYTICS_AI` ; 409 = เปลี่ยนบริษัทจากแท็บอื่น (`chat-ai.js:39-42`, `:124-129`, `nginx.conf:241-260`)
  3. ห้อง: subrequest `/_chat_ai_ctx/{uuid}` = `GET {TS_CHAT_UPSTREAM}/triplesale-chat/api/v1/conversations/{id}/ai-context?knowledge=` (15 วิ) ; 401/403/404/409 ตอบกลับตามนั้น (`chat-ai.js:131-145`, `nginx.conf:261-277`)
  4. บอท: `/_chat_ai_bot/api/analytics/...` → `{TS_CHATBOT_UPSTREAM}` ; ไม่ส่ง header ของผู้ใช้ (ไม่มี Bearer) ; ใส่ `X-Analytics-Key` จาก `analytics-key*.conf` ; read 150 วิ (`nginx.conf:278-292`, `chat-ai.js:147-159`)
  - body ที่สร้างใหม่ (analyze): `conversationId`, `channel`, `displayName` ≤ 200, `locale` th/en, `messages` ≤ 300 รายการ `{from, type, text≤4000, sentAt, internal}`, `linked`, `prospectCode/Name/phone` (เมื่อ usable), `prospectScope`, `branchId/Code/Name`, `channelId`, `company` (`chat-ai.js:21`, `:67-89`) ; insight/topics/ask = `{conversationId, question≤4000}` (`:150`) ; `withInsight=true` ส่งต่อได้ (`:154`)
- รูปสินค้าในหน้าแชท Angular: เป็น `<img src="/triplesale/ai-api/product-images/...">` ซึ่งตัวจัดเส้นในเบราว์เซอร์ดักไม่ได้ (ดัก `fetch` เท่านั้น — `chat-api.live.ts:9`) และ nginx ไม่มี location `/triplesale/ai-api` → ตก `location /` คืน `index.html` (`nginx.conf:554`) (ยังไม่ยืนยันว่ารูปแสดงไม่ได้จริง)

**ผู้ช่วยสอบถามการใช้งาน (Angular `ai-fab`)**
- สคริปต์เดียวกับ `ai_menu.xhtml` ; `POST <ctx>/help-api/ask` body เดิม (`ai-fab.engine.ts:366`, `:413-432`) ; รูป `<ctx>/help-api/images/<name>` (`:474-483`)
- ห่อ fetch: อ่าน token ใหม่ทุกครั้ง ; ต่ออายุก่อนหมด ; 401 = ต่ออายุแล้วส่งซ้ำ 1 ครั้ง ; แนบ `Authorization: Bearer` (`ai-fab-view.ts:73-90`)
- nginx `^/triplesale/help-api/(ask|topics|steps)$`: `auth_request /_ait_auth` (ล็อกอินอย่างเดียว ไม่ตรวจ role) → `{TS_CHATBOT_UPSTREAM}/api/help/$1` ; ลบ Authorization ; ใส่ `chatbot-key*.conf` (X-Api-Key) ; 60 วิ ; ล้ม = 502 "ติดต่อผู้ช่วยไม่ได้" (`nginx.conf:189-204`)
- รูป: GET/HEAD เท่านั้น ; ไม่ส่ง header / body / cookie ; ไม่ใส่กุญแจ (`nginx.conf:205-216`) ; path อื่น 403 (`:217`)
- `DELETE /help-api/session/{id}` และ `/help-api/health` ของ war **ไม่มี** ใน nginx (ได้ 403) (`nginx.conf:193`, `:217`)

**ห้อง "ถามสถานะการขาย" (Angular เท่านั้น)**
- `askRoom`: ไม่มี token = ไม่เรียก ; `POST <apiBase>/assistant-api/ask` + Bearer ; body = `RoomQuestion` ; คำตอบอ่าน `answer` ; 502/503/504 = `NO_SERVER` (`ai-room.api.ts:34-60`)
- nginx: ล็อกอิน (`/_ait_auth`) → `{TS_CHATBOT_UPSTREAM}/api/assistant/ask` ; ลบ Authorization ; `chatbot-key*.conf` ; body ≤ 1 MB ; 90 วิ (`nginx.conf:218-234`) ; คอมเมนต์บอกบอทรับ ≤ 60,000 ตัวอักษร (`:220`)

### 10.8 Sequence diagram

**(ก) ลูกค้าทัก LINE → ระบบแชท → chat-bot (ตอบอัตโนมัติ)**

```mermaid
sequenceDiagram
    autonumber
    actor C as ลูกค้า (LINE / Facebook)
    participant L as LINE / Meta
    participant CH as ระบบแชท (webhook + ChatServiceImpl)
    participant DB as ฐานข้อมูลแชท
    participant Q as ChatbotAutoReplyListener (chatbotExecutor)
    participant SV as ChatbotServiceImpl
    participant B as chat-bot (/api/chat)
    actor A as แอดมิน (หน้าแชท war / Angular)
    C->>L: ส่งข้อความ
    L->>CH: webhook
    CH->>DB: บันทึกข้อความขาเข้า
    CH-->>A: emit socket (ข้อความใหม่)
    CH->>CH: publish InboundMessageEvent (ถ้าไม่ใช่ referral)
    CH-->>L: ตอบ webhook ทันที
    Note over Q: AFTER_COMMIT + @Async
    Q->>SV: autoReply(event)
    SV->>SV: TEXT? ยาว ≤ max-inbound-length?
    SV->>DB: อ่านสวิตช์ ระบบ/บริษัท/ช่องทาง/เพจ/ห้อง
    SV->>DB: อ่านข้อมูลกิจการ (chat_ai_company)
    alt ปิดอยู่ หรือไม่มีข้อมูลกิจการ
        SV-->>Q: เงียบ (แอดมินตอบเอง)
    else ผ่านทุกด่าน
        SV->>B: POST /api/chat {sessionId: prefix+conversationId, message, company} + X-Api-Key
        alt error / timeout / reply ว่าง
            B-->>SV: (ล้ม) → Optional.empty → เงียบ
        else ได้คำตอบ
            B-->>SV: {reply, images[]}
            SV->>CH: sendMessage TEXT (sender = BOT, clientMessageId chatbot-<id>)
            CH->>L: ส่งข้อความหาลูกค้า
            CH-->>A: emit socket
            loop ทุกรูป https
                SV->>CH: sendMessage IMAGE (originalContentUrl = รูปจากบอท)
                L->>CH: GET /product-images/{id}
                CH->>B: GET /product-images/{id}
                B-->>L: รูป (ผ่านระบบแชท, cache 7 วัน)
            end
        end
    end
```

**(ข) หน้าแชทใน CRM → ผู้ช่วยวิเคราะห์ลูกค้า → chat-bot**

```mermaid
sequenceDiagram
    autonumber
    actor U as พนักงาน
    participant P as หน้าแชท (chatbot.xhtml / Angular chat)
    participant W as war: AnalyticsApiProxy (/ai-api) หรือ nginx njs (/triplesale/chat-ai/api)
    participant API as triplesales API (/api/v1/me/permissions) [เฉพาะ Angular]
    participant CH as ระบบแชท (/api/v1/conversations/{id}/ai-context)
    participant B as chat-bot (/api/analytics/*)
    U->>P: เปิดแผงวิเคราะห์ในห้องแชท
    P->>W: POST .../api/analytics/customer {conversationId, messages, ...}
    alt war
        W->>W: SessionTokenFilter (ล็อกอิน) + role MODULE_CHATBOX & Chat_AI_Analytics_AI
    else Angular
        W->>API: GET /me/permissions (Bearer + X-Expected-Company)
        API-->>W: รหัสสิทธิ์ (ต้องมี CHAT_OPEN_AI_ANALYTICS_AI)
    end
    W->>CH: GET /conversations/{id}/ai-context?knowledge=true (Bearer ผู้ใช้)
    CH-->>W: สาขา / บัญชี / ลูกค้าที่ผูก / ข้อมูลกิจการ (หรือ 403/404)
    W->>W: เขียนทับค่า prospect/branch/channel/company ใน body
    W->>B: POST /api/analytics/customer + X-Analytics-Key (war แนบ Bearer ด้วย)
    B-->>W: ตัวเลข / กราฟ / คะแนน
    W-->>P: ส่งต่อ status + body (no-store)
    P->>W: POST .../customer/insight {conversationId}
    W->>CH: ai-context?knowledge=false
    W->>B: POST /api/analytics/customer/insight
    B-->>P: บทวิเคราะห์ AI
    P->>W: POST .../customer/topics และ .../customer/ask {conversationId, question}
    W->>B: (ผ่านด่านห้องเหมือนกัน)
    B-->>P: ข้อมูลรายหัวข้อ / คำตอบ
```

### 10.9 สรุปจำนวนทางเรียก (caller → chat-bot endpoint)

- ระบบแชท → chat-bot: 4 (auto-reply `/api/chat`, try `/api/chat`, health `/api/chat/health`, `/product-images/{id}`)
- war `AnalyticsApiProxy` → chat-bot: 5 (`/customer`, `/insight`, `/topics`, `/ask`, `product-images`) — `DELETE /customer/{id}` รองรับใน proxy แต่ไม่พบหน้า war เรียก
- war `HelpApiProxy` → chat-bot: 6 path (ask, topics, steps, images, health, session) — หน้า war ใช้จริง 2 (ask, images)
- nginx (Angular) → chat-bot: help 4 (ask, topics, steps, images) + assistant 1 + analytics 5 (analyze, insight, ask, topics, clear) = 10
- รวม 25 คู่ ผู้เรียก→endpoint (ตาราง C1–C12 ย่อจากชุดนี้)

## 11. ช่องว่าง / ยังไม่ยืนยัน

ชื่อไฟล์ย่อในส่วนนี้ใช้ตาม legend "ไฟล์อ้างอิง" ต้นส่วน 1, 9 และ 10 · เพิ่มเติม: `roles.ts` = `triple_sales_web/src/app/core/permissions/roles.ts` · `CommonBean.java` = `crm/src/java/com/ace/utils/CommonBean.java`

ข้อรวมข้ามส่วน: ทุกข้อในส่วนนี้มาจากการอ่านโค้ด ไม่ได้รันบริการ ไม่ได้ต่อ Bedrock / ฐานข้อมูลจริง · ผลจริงบนเครื่อง UAT / production `(ยังไม่ยืนยัน)`

### 11.1 แชต / help / ผู้ช่วย / รูปสินค้า / แชตแปล / diagnostics (ส่วน 1–8)

- **ความปลอดภัย / ตัวตน**
  - ไม่มี login ผู้ใช้ · ด่านเดียวคือกุญแจบริการ `X-Api-Key` ค่าเดียวใช้ร่วมทุกผู้เรียก (`chatbot/src/main/java/com/example/chatbot/config/ServiceApiKeyInterceptor.java:31,52-72`)
  - ข้อมูลกิจการ `company` มาจาก body และเชื่อตามนั้น (ป้าย FAST-DEBT(SEC)) (`chatbot/src/main/java/com/example/chatbot/dto/ChatRequest.java:22`)
  - ผู้ช่วยพนักงาน: key เธรด = `room|threadKey` ไม่มีบริษัท → บริษัทที่ใช้ threadKey ซ้ำกันเห็นประวัติกัน · เธรดไม่มี TTL (`chatbot/src/main/java/com/example/chatbot/assistant/StaffAssistantController.java:38-46,79`)
  - `/api/diagnostics/aws` คืนเลขบัญชี AWS, ARN ของ role และข้อความ exception ของ AWS ทั้งก้อน ให้ใครก็ได้ที่มีกุญแจ (`chatbot/src/main/java/com/example/chatbot/diagnostics/DiagnosticsController.java:93-96,134-139,168-169`)
  - `/product-images/{id}` และ `/api/help/images/**` เปิดสาธารณะ (ตั้งใจให้ LINE / `<img>` ดึงได้) (`chatbot/src/main/java/com/example/chatbot/config/WebConfig.java:39-45`)
  - `HelpApiProxy` ในซอร์สไม่ส่ง `X-Api-Key` แต่ chatbot บังคับที่ `/api/help/**` → ผู้ช่วยสอบถามการใช้งานน่าจะได้ 401/503 (ยังไม่ยืนยันกับเครื่องจริง) (`crm/src/java/com/ace/spring/servlet/HelpApiProxy.java:116-118` · `WebConfig.java:41`)
  - proxy ไม่ยอม `/page` → `GET /api/help/page` ไม่มีทางเรียกผ่าน CRM (`HelpApiProxy.java:86-87`)
  - หน้าทดลอง `static/index.html` ไม่ส่งกุญแจและ company → ใช้ไม่ได้เมื่อเปิดด่าน (`chatbot/src/main/resources/static/index.html:138-142`)
- **สัญญา API ไม่ตรงมาตรฐาน v0.1.5**
  - ไม่มี `/api/v1` · ไม่มีรูป error กลาง `{timestamp,status,message,error{code,...}}` · แต่ละ controller คืน `{error:"ข้อความไทย"}` เอง (`chatbot/src/main/java/com/example/chatbot/controller/ChatController.java:78-100` · `chatbot/src/main/java/com/example/chatbot/help/HelpController.java:70-108`)
  - ไม่มี Bean Validation · `message` ของแชทลูกค้าไม่มีเพดานความยาว · help ตัดคำถามเกิน 1000 เงียบ ๆ แทนที่จะตอบ 422 (`ChatController.java:78-82` · `HelpController.java:51`)
  - `POST /api/chat/stream` error ก่อน stream ไม่มี body JSON (`ChatController.java:106-155`)
  - Javadoc บอก `/api/products/collections` แต่ path จริง `/api/products/images/collections` (`chatbot/src/main/java/com/example/chatbot/product/ProductImageHealthController.java:69`)
- **พฤติกรรมที่ไม่สม่ำเสมอ**
  - `/api/chat/stream` ไม่มี prompt cache, tool, รูป, `PlainChatText` และบันทึกคำตอบว่างลงประวัติ (`chatbot/src/main/java/com/example/chatbot/service/BedrockChatService.java:260-312`)
  - `/api/chat/greeting/preview` ใช้คำว่า "สวัสดี" ซึ่งจัดเป็น `GREETING` → ไม่เคยแสดงรายการสินค้า (`ChatController.java:178-198` · `chatbot/src/main/java/com/example/chatbot/greeting/GreetingDetector.java:140-167`)
  - `HelpSessionStore` ตัดประวัติทีละ 1 ข้อความ → อาจเริ่มด้วย assistant (`chatbot/src/main/java/com/example/chatbot/help/HelpSessionStore.java`)
  - `help_lookup` ไม่มี page → ทุก section ติดแท็ก "หน้าอื่น" (`chatbot/src/main/java/com/example/chatbot/help/HelpLookupTool.java:85-177`)
  - `images[]` ของ help เป็น `images/x.svg` แต่ `/api/help/images/{file}` ไม่ยอม `/` (`HelpController.java:186-219`)
  - ค่าเริ่มในโค้ดต่างจาก yml: `chat.tools.enabled` (false/true) · `translator.max-tokens` (1200/700) · `translator.temperature` (0.3/0.2) · `products.images.max-per-reply` (5/3) (`BedrockChatService.java:88` · `chatbot/src/main/java/com/example/chatbot/translator/TranslatorChatService.java:63-64` · `chatbot/src/main/java/com/example/chatbot/product/ProductImageFinder.java:113-119`)
  - ค่าที่ไม่อยู่ใน yml: `translator.history.*` · `assistant.max-tokens` · temperature ผู้ช่วยพนักงาน 0.3 ฝังในโค้ด (`chatbot/src/main/java/com/example/chatbot/translator/TranslatorSessionStore.java:43-44` · `chatbot/src/main/java/com/example/chatbot/assistant/StaffAssistantService.java:40,96`)
  - คอมเมนต์ `WebConfig` อ้าง `preferred-json-mapper=jackson2` ที่ไม่มีใน yml
- **ความเร็ว / ความทนทาน**
  - ราคาทองเรียกแบบ sync ในคำขอ · connect timeout 10 วิฝังในโค้ด + request 10 วิ (เกิน 3/5 วิของ PERF-12) (`chatbot/src/main/java/com/example/chatbot/tool/HttpGoldPriceProvider.java:66-69,98`)
  - Bedrock sync attempt 28 วิ × 3 ครั้ง ในคำขอ HTTP · ผู้เรียก (`ChatbotClient`) connect 10 วิ (`chatbot/src/main/java/com/example/chatbot/config/BedrockConfig.java:142-166` · `chat/src/main/java/com/crm/ace/triplesale/messaging/chatbot/ChatbotClient.java:43-44`)
  - `/api/products/images/health` ยิง HTTP ออกนอก 2 ครั้งต่อการเรียก ไม่มีกุญแจ (`ProductImageHealthController.java:97-162`)
  - session ทุกแบบอยู่ในหน่วยความจำ → restart หาย · หลาย instance ไม่ได้ (`chatbot/src/main/java/com/example/chatbot/service/ChatSessionStore.java:18-38`)
- **ข้อมูล / การคำนวณ**
  - เงินและน้ำหนักใช้ `double` ไม่ใช่ `BigDecimal` (CODE-41) (`chatbot/src/main/java/com/example/chatbot/tool/GoldPrice.java` · `chatbot/src/main/java/com/example/chatbot/product/ProductLookupService.java:366-379`)
  - `ProductCatalog` แยก CSV ด้วย `split(",")` ธรรมดา (ชื่อที่มี comma จะเพี้ยน) (`chatbot/src/main/java/com/example/chatbot/tool/ProductCatalog.java:47-86`)
  - ข้อมูลร้าน / สินค้า / รูปทั้งหมดเป็นไฟล์ตัวอย่าง · URL รูปใน CSV ไม่ใช่รูปของร้าน (`chatbot/PRODUCT_IMAGES.md:64-90`) (ไม่ได้เปิด `tools/gold_products.csv`)
  - ค่าเริ่ม `gold-price.url` ชี้หน้า JSP ของ ERP บนเครื่อง UAT (`chatbot/src/main/resources/application.yml:97`)
- **การนับค่าใช้จ่าย**
  - ไม่มีที่เก็บการใช้ token ต่อบริษัท/ผู้ใช้ · ไม่มีโควตา · ผู้ช่วยพนักงานไม่คืน token (`StaffAssistantController.java:72-92`)
  - ยังไม่ยืนยันว่า `inputTokens/outputTokens` ของแชทรวมทุกรอบ tool หรือแค่รอบสุดท้าย (`BedrockChatService.java:212-219`)
- **เอกสารตกรุ่น**
  - handoff 30/11 บอกว่ากุญแจว่าง = ปล่อยผ่าน แต่โค้ดปัจจุบัน (`api-key-required=true`) ตอบ 503 · บอกว่า `/api/help` ยังไม่มีด่าน แต่โค้ดมีแล้ว · บอกว่า client Bedrock ใช้ timeout ค่าเริ่ม SDK แต่โค้ดตั้งแล้ว (`chatbot/docs/handoff/2026-11-30.md:20-38` · `ServiceApiKeyInterceptor.java:58-61` · `WebConfig.java:41`)
  - เนื้อ pipeline CI อยู่ repo อื่น ไม่ได้อ่าน (`chatbot/.gitlab-ci.yml:4-7`)
- **ยังไม่ยืนยัน**
  - ไม่พบผู้เรียก `/api/assistant/ask` ในซอร์สที่มี (คอมเมนต์บอกเรียกผ่าน nginx ของเว็บ) (`WebConfig.java:41`)
  - ไม่ได้ตรวจว่ามี `application-*.yml` อื่นใน resources หรือไม่

### 11.2 Customer analytics + Topics (ส่วน 9)

**ความปลอดภัย / การกั้นข้อมูล**
- catalog ชุดติดตั้งจริงไม่มีมาโครสาขาเลย: `Deploy/config/analytics-topics.yml` ไม่มีบรรทัด `{{rows:...}}` ทั้ง 6 หัวข้อ ขณะที่ชุด dev มี (`chatbot/config/analytics-topics.yml:103,147,182,211,241,275`) → ถ้าติดตั้งตามชุด Deploy ห้องแชทของสาขา A จะเห็นข้อมูลลูกค้าเบอร์เดียวกันของทุกสาขา
- มาโคร RowScope ใส่ `:customerCode` ลงใน SQL เอง ซึ่งนับเป็น "คีย์ลูกค้า" ของ SqlGuard → หัวข้อที่มีแค่มาโครโดยไม่กรองลูกค้าจะผ่านการตรวจ แล้วคืนข้อมูลทั้งสาขา (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicCatalog.java:153-154` · `chatbot/src/main/java/com/example/chatbot/analytics/data/RowScope.java:60-65` · `chatbot/src/main/java/com/example/chatbot/analytics/data/SqlGuard.java:113-119`)
- เรียก chat-bot ตรงด้วยกุญแจ = เชื่อ `prospectCode` / `phone` / `branchId` จาก body ทั้งหมด · `branchId` ว่าง = ไม่กรองสาขา (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsRequest.java:31-35, 61-67`) · กุญแจเดียวเปิดได้ทุกลูกค้าทุกสาขา · ไม่มีแนวคิดบริษัท ("บอท 1 ชุด = 1 บริษัท" `chatbot/Deploy/README.md:251-253`)
- cache ทุกตัวใช้ key = `conversationId` อย่างเดียว → ผู้ถือกุญแจอ่าน facts / ข้อมูลจริงของห้องอื่นได้ผ่าน E2 / E3 / E8 ถ้ารู้ id (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java:46-67, 217-239`) · ฝั่ง war ตรวจสิทธิ์ห้องกันไว้ แต่ตัว chat-bot ไม่ตรวจ
- ส่งข้อมูลส่วนบุคคลให้ Bedrock โดยไม่ปิดบัง: หัวข้อ `crm.customer.profile` คืน `tel` `email` `line_id` และ `ai` ค่าเริ่ม true (`chatbot/config/analytics-topics.yml:75-120` · `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicCatalog.java:178` · `chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataService.java:305-329`) + ชื่อลูกค้า รหัส และข้อความแชท 12 ข้อความ (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:382-520`)
- `rows` ของ TopicResult คืนทุกคอลัมน์ที่ SELECT แม้ catalog ประกาศ `columns` แค่บางช่อง (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataService.java:144-145, 406-419`) → ไม่มีชั้นปิดบังช่อง (row-and-field-access.md บอกว่ายังไม่ทำ field masking)
- `GET /api/analytics/health` ไม่ต้องใช้กุญแจ และเปิดเผย model id + ที่อยู่ไฟล์ CSV / ชื่อหัวข้อ SALES_LINES (`chatbot/src/main/java/com/example/chatbot/config/WebConfig.java:37-38` · `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java:270-280`)
- `GET /api/analytics/topics/health` ต่อฐานจริงทุกครั้งที่เรียก และคืนชื่อผู้ใช้ฐาน + ข้อความ error ของ driver (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataSources.java:76-99`)
- `meta.aiError` / `aiError` ของ E2 = `ex.getMessage()` ดิบจาก AWS SDK ส่งกลับผู้เรียก (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:359-364`)
- E1 คืน `customer.phone` กลับใน response (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java:156-159`)
- 404 ของ E9 ต่อค่า `topic` ดิบลงข้อความ error (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicController.java:92-93`)
- ผู้ใช้ฐานของ topics ค่าเริ่มยังสิทธิ์สูง (ตามเอกสาร `chatbot/docs/row-and-field-access.md`) · ชั้นเดียวที่ฐานบังคับจริงคือสิทธิ์ SELECT ของผู้ใช้ฐาน (`chatbot/src/main/java/com/example/chatbot/analytics/data/SqlGuard.java:16-21`) `(ยังไม่ยืนยัน สิทธิ์จริงบนฐาน)`
- `MessageDigest.isEqual` ปลอดภัยด้านเวลาแต่ยังรั่วความยาว (เล็กน้อย) (`chatbot/src/main/java/com/example/chatbot/analytics/data/AnalyticsApiKeyInterceptor.java:76-81`)

**ความถูกต้อง / ความเสถียร**
- thread pool ของ topics ใช้ร่วมระหว่าง `fetchAllAsync` (งานแม่) และงานย่อยของ `fetchAll` → เมื่อมีการวิเคราะห์พร้อมกัน ≥ `parallelism` (ค่าเริ่ม 4) งานแม่ยึดเธรดหมด งานย่อยไม่ได้รัน → ทุกหัวข้อ TIMEOUT หลัง 15 s (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataService.java:92-96, 204-206, 235`) `(ยังไม่ยืนยัน ด้วยการรันจริง)`
- cache 5 ตัวไม่มี TTL / เพดาน / eviction · หน้าจอไม่เรียก DELETE → หน่วยความจำโตตามจำนวนห้อง · restart แล้ว E2/E3/E8 ตอบ 409 · หลาย instance ไม่แชร์ (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java:46-67` · `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsController.java:43`)
- `askThreads` เก็บ `ArrayList` ไม่ thread-safe และโตไม่จำกัด (ใช้แค่ 6 ตัวท้าย) (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsController.java:119-124`)
- `analytics.sales.source` ค่าอื่นนอกจาก `csv` / `topic` (เช่น `jdbc` ที่ `chatbot/ANALYTICS.md:95-122` แนะนำ) ไม่มีคลาสรองรับ → ไม่มี bean `SalesHistoryRepository` `(ยังไม่ยืนยัน: แอป start ไม่ขึ้น)`
- ANALYTICS.md ไม่ตรงโค้ด: บอก max-tokens 1800 แต่โค้ด / yml = 3200 (`chatbot/src/main/resources/application.yml:255`)
- ชุด dev ไม่มีหัวข้อ `SALES_LINES` · ตัวอย่าง ERP ปิดไว้ (`enabled: false`) และยังไม่เคยรันกับฐานจริง (`chatbot/config/examples/erp-red-mysql.yml:5-8, 109-135`) → ระบบจริงยังไม่มีประวัติซื้อจากฐาน · ใช้ได้แค่ CSV demo
- CSV ไม่ใช้ `MOVEMENTTYPECODE` → บิลคืน / ยกเลิกถูกนับเป็นยอดซื้อ (`chatbot/src/main/java/com/example/chatbot/analytics/CsvSalesHistoryRepository.java:53-62`) · ตัวอย่าง ERP ก็ยังไม่กรอง (`chatbot/config/examples/erp-red-mysql.yml:10-22`)
- จับคู่ CSV ด้วยชื่อใช้ `displayName` (ชื่อโซเชียล) เมื่อไม่มี prospectName → อาจได้ประวัติของคนอื่น (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsRequest.java:70-75` · `chatbot/src/main/java/com/example/chatbot/analytics/CsvSalesHistoryRepository.java:168-184`)
- `CustomerKey.name` ตัดคำนำหน้าด้วย `startsWith` ไม่ดูขอบคำ (ชื่อที่ขึ้นต้นด้วยตัวอักษรชุดเดียวกับ "นาย" / "คุณ" ถูกตัด) (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerKey.java:46-51`)
- `CUSTOMER_PROFILE` เจอหลายรายด้วยเบอร์เดียว → หัวข้ออื่นรวมข้อมูลหลายคน (มีแค่คำเตือน) (`chatbot/src/main/java/com/example/chatbot/analytics/data/TopicDataService.java:155-161`)
- วันที่ซื้อใช้ `LocalDate.now()` (โซนของ JVM) แต่แชทใช้ `analytics.timezone` → เครื่องที่ตั้ง UTC นับวันเพี้ยนได้ 1 วัน (`chatbot/src/main/java/com/example/chatbot/analytics/PurchaseAnalyticsService.java:82` · `chatbot/src/main/java/com/example/chatbot/analytics/ChatAnalyticsService.java:54-63`)
- เวลาตอบกลับคิดตามลำดับข้อความใน request ไม่ได้เรียงตามเวลา (`chatbot/src/main/java/com/example/chatbot/analytics/ChatAnalyticsService.java:161-194`) `(ยังไม่ยืนยัน ว่าผู้เรียกเรียงมาเสมอ)`
- `activeDays` นับทั้งข้อความร้านและลูกค้า แต่ heatmap/ชั่วโมงนับเฉพาะลูกค้า (`chatbot/src/main/java/com/example/chatbot/analytics/ChatAnalyticsService.java:170-176`)
- `buyingProbability` ของคำบรรยายสำรอง = คะแนนรวม ไม่ใช่ความน่าจะเป็น (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:587-640`)
- คำตอบโมเดลไม่ถูกตรวจค่า enum (`type`, `priority`, `priceSensitivity`) และความยาว (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:330-353`)
- `ask()` ไม่เช็ก `analytics.ai.enabled` · ไม่มี fallback · ใช้ timeout ของ client แชท (28/29 s) · maxTokens 900 / temperature 0.4 ฝังในโค้ด (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:536-582`)
- คำถามของ E3 ไม่มีเพดานความยาว · request ทุกตัวไม่มี Bean Validation · ไม่มี exception handler กลางของส่วนนี้ (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsController.java:105-134`)
- E2 เรียก Bedrock ใหม่ทุกครั้ง (ไม่ cache ผล) · ไม่มีการนับต้นทุน token สะสม / rate limit (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerInsightAiService.java:355-357`)
- `locale` ใน request มีความเห็นว่า "กำหนดภาษาของ AI" แต่ไม่มีโค้ดอ่าน → AI ตอบไทยเสมอ (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsRequest.java:27-28`)
- คีย์ `version` ใน YAML ไม่ถูกอ่าน (`chatbot/config/analytics-topics.yml:42`)
- proxy ของ war ยัง parse `conversationId` เป็น Long ขณะที่ chat-bot รับ uuid string แล้ว (`crm/src/java/com/ace/spring/servlet/AnalyticsApiProxy.java:276-287` · `chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsRequest.java:18`) `(ยังไม่ยืนยัน รุ่นที่ใช้จริง)`
- คำค้นแชท / หมวดสินค้า / คำนำหน้า ผูกกับร้านทองและฝังในโค้ด (`chatbot/src/main/java/com/example/chatbot/analytics/ChatKeywords.java:26-115` · `chatbot/src/main/java/com/example/chatbot/analytics/ProductCategory.java:22-49`)
- ความเห็นใน catalog บอกว่า `ggwlead.prospectid` ไม่ตรง `ggwprospect.id` บนฐานหนึ่ง → หัวข้อโอกาสขาย/ใบเสนอราคาว่างทุกคน (`chatbot/config/analytics-topics.yml:63-66`) `(ยังไม่ยืนยัน กับฐานปัจจุบัน)`
- เงินเป็น `double` ทั้งหมด (ไม่ใช่ BigDecimal / string ทศนิยม) (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsResponse.java:58-84`)
- `generatedAt` / เวลาแชทเป็น LocalDateTime ไม่มีโซน (`chatbot/src/main/java/com/example/chatbot/analytics/CustomerAnalyticsService.java:183-189`)

### 11.3 ผู้เรียก (ส่วน 10)

- **ชื่อ role ไม่ตรงกัน 3 ชุด**: war ใช้ `Chat_AI_Chat_Bot` / `Chat_AI_Analytics_AI` (`ChatApiProxy.java:75-91`, `AnalyticsApiProxy.java:111`) ; Angular ใช้ `Chat_Open_AI_Chat_Bot` / `Chat_Open_AI_Analytics_AI` (`triple_sales_web/src/app/core/live/chat-api.live.ts:29`, `:33`) แต่ `roles.ts:243` ยังเป็น `Chat_AI_Chat_Bot` ; ระบบแชทตรวจ `CHAT_OPEN_AI_CHAT_BOT` (`ChatPermission.java:25`) ; njs ตรวจ `CHAT_OPEN_AI_ANALYTICS_AI` (`chat-ai.js:39-42`)
- **`conversationId` ชนิดไม่ตรง**: `AnalyticsApiProxy` อ่านเป็นตัวเลข `Long` เท่านั้น (`AnalyticsApiProxy.java:274-291`) แต่ระบบแชทรับ `UUID` (`ConversationController.java:53-57`) และ njs บังคับ uuid (`chat-ai.js:121-122`) → war รุ่นนี้กับระบบแชทรุ่นนี้น่าจะตอบ 400 ทุกครั้ง (ยังไม่ยืนยันกับของจริง)
- **`channelId` ในหน้า KB เป็นตัวเลข**: หน้า war ใช้ `Number(...)` และ `> 0` (`chatbot.xhtml:9461`, `:9610`, `:9622`, `:9882`) แต่ API รับ `UUID channelId` (`AiCompanyController.java:55-56`) → การเลือกบัญชี/เพจอาจไม่ทำงาน (ยังไม่ยืนยัน)
- **`AnalyticsApiProxy` เป็นตัวส่งต่อแบบเปิด**: ทุก path นอก `/analytics/topics/` ผ่านไป chat-bot พร้อม `X-Analytics-Key` + Bearer สำหรับคนที่มี role (`AnalyticsApiProxy.java:130-147`, `:219-228`) — ไม่มี allowlist เหมือน `HelpApiProxy`
- **รูปสินค้าในหน้าแชท war ต้องมี role วิเคราะห์**: รูปถูกเปลี่ยนเป็น `/ai-api/product-images/...` (`chatbot.xhtml:4046-4047`) ซึ่งติดด่าน `Chat_AI_Analytics_AI` (`AnalyticsApiProxy.java:111`) → แอดมินที่ไม่มีสิทธิ์นี้เห็นรูปเสีย (ยังไม่ยืนยัน)
- **รูปสินค้าใน Angular**: `<img>` ไป `/triplesale/ai-api/product-images/...` ไม่มี location ใน nginx → ได้ `index.html` (`nginx.conf:554`) (ยังไม่ยืนยัน)
- **`HelpApiProxy` (war) ไม่ใส่กุญแจ** แต่ nginx ใส่ `chatbot-key*.conf` (`HelpApiProxy.java:114-118` vs `nginx.conf:201`) → ถ้า chat-bot บังคับกุญแจที่ `/api/help/*` หน้า war จะตกไปใช้ KB สำรองเสมอ (ยังไม่ยืนยันฝั่ง chat-bot)
- **`/help-api/session/{id}` และ `/health`** มีใน war แต่ nginx ปิด (`HelpApiProxy.java:8-9` vs `nginx.conf:217`)
- **ห้อง "ถามสถานะการขาย" เชื่อ `company` / `facts` จากเบราว์เซอร์** (`ai-room.api.ts:9-16`) ; nginx ตรวจแค่ล็อกอิน (`nginx.conf:221-229`)
- **`/chatbot/status` คืน `serviceUrl` (ที่อยู่ภายใน chat-bot) ให้เบราว์เซอร์** (`ChatbotServiceImpl.java:276-277`)
- **`api.chatAi` มีเฉพาะ config docker** (`config/docker/app-config.json:9`) — ชุด dev / dev-tps / live / prod ไม่มี → แผงวิเคราะห์ตอบ 503 (`chat-api.live.ts:101`) (ยังไม่ยืนยันว่าตอน deploy มีการแทนค่า)
- **`AsyncConfig`**: คอมเมนต์บอก CallerRuns แต่โค้ดไม่ได้ตั้ง rejection policy (`AsyncConfig.java:67-68`) → คิวเต็ม 200 อาจโยน exception ทิ้งงานตอบอัตโนมัติ (ยังไม่ยืนยัน)
- `ChatbotController` คอมเมนต์บอก scope `PLATFORM`/`BRANCH` (`ChatbotController.java:128-129`) แต่ตัวตรวจใช้ `COMPANY`/`PLATFORM` (`ChatbotServiceImpl.java:216-221`, `ChatBotSwitch.java:56-58`)
- war แนบ Bearer ผู้ใช้ไป chat-bot (`AnalyticsApiProxy.java:213-217`) ส่วน njs ไม่ส่ง (`nginx.conf:283`) — ยังไม่ยืนยันว่า chat-bot ใช้ Bearer หรือไม่
- ไม่ได้อ่าน: `chatbot.xhtml` ทั้งไฟล์ (10.6k บรรทัด — อ่านเฉพาะจุดเรียก), `media.xhtml`, `crud.xhtml`, `chat/index_1.xhtml`, `chat/index_2.xhtml`, `ChatMasterDataServlet.java`, `ChatProspectCreateServlet.java` (grep แล้วไม่พบการเรียก chat-bot/analytics/aitran)

## 12. สิ่งที่ระบบใหม่ต้องมี (checklist)

### 12.1 แชต / help / ผู้ช่วย / รูปสินค้า / แชตแปล / diagnostics (ส่วน 1–8)

- [ ] ย้ายแชทลูกค้าเข้า API ใหม่: รับแค่รหัสอ้างอิงกิจการ/ห้องแชท แล้วให้ server ดึง `chat_ai_company` เอง (ไม่รับข้อมูลกิจการจาก body)
- [ ] ผูก session/เธรดกับบริษัท (และผู้ใช้สำหรับผู้ช่วยพนักงาน) · ใส่บริษัทใน key ทุกตัว
- [ ] เลือกที่เก็บ session ร่วม (DB / Redis) + TTL · กำหนดจำนวนประวัติต่อบอท (chat 20 · help 8 · translator 16 · assistant 8)
- [ ] ใช้ token ผู้ใช้ (Keycloak) สำหรับเส้นที่เว็บเรียก · ใช้ service credential แยกต่อผู้เรียกสำหรับระบบแชท/aitran แทนกุญแจเดียว
- [ ] ทำรูป response/error กลาง + `/api/v1` + Bean Validation + เพดานความยาว `message` (เกิน = 422)
- [ ] ตัดสินว่าจะคง `/api/chat/stream` ไหม · ถ้าคงต้องมี cache point / tool / รูป / ล้าง markdown เหมือน `/api/chat`
- [ ] ตัดสินว่าจะคงโหมดร้านในตัว (legacy shop) ไหม · ถ้าไม่ ทิ้ง greeting / tool ราคาทอง / ค้นรูป ทั้งชุด
- [ ] ถ้าคงราคาทอง: ย้ายไปเรียกเบื้องหลัง + cache · timeout 3/5 วิ · เงินเป็น `BigDecimal`
- [ ] ย้ายรูปสินค้าไป S3 ผ่าน `common/filestorage` · URL สาธารณะสำหรับ LINE (presigned หรือ CDN) แทน `/product-images/{id}` + ngrok
- [ ] ย้ายข้อมูลสินค้า/กลุ่มสินค้าจาก CSV ไปฐานข้อมูล (มีบริษัททุกแถว)
- [ ] เก็บการใช้ token ต่อบริษัท/บอท/วัน (รวม cache read/write) + โควตา
- [ ] help bot: ให้ proxy ส่งกุญแจ หรือย้ายด่านไปที่ token ผู้ใช้ · แก้ `images/` prefix · ตัดทีละคู่ · เปิด `/page` ถ้าหน้าเว็บต้องใช้
- [ ] diagnostics: จำกัดสิทธิ์ (เฉพาะ admin/infra) · ไม่คืน account/ARN/ข้อความ exception · ใส่ rate limit ให้ `invoke=true`
- [ ] ย้าย prompt ทั้งหมด (company GUIDE · help · translator · assistant) ไปเป็นค่าตั้งที่มีเวอร์ชัน + ภาษาอังกฤษ/ไทย
- [ ] ตรวจกับเครื่องจริง: `HelpApiProxy` บน server ส่งกุญแจหรือไม่ · หน้าไหนเรียก `/api/assistant/ask` · ค่า `.env` ที่ใช้จริง (ไม่คัดลอกค่า)
- [ ] อ่าน pipeline จริงใน repo `triplesales-uat-cicd` ก่อนออกแบบ CI ใหม่
- [ ] ตั้ง AWS Budget และลบทรัพยากรที่เปิดทิ้งตาม `AWS_COST_ANALYSIS.md` (งาน infra)

### 12.2 Customer analytics + Topics (ส่วน 9)

- [ ] ระบบใหม่: ย้ายด่านจาก "กุญแจร่วม" เป็นสิทธิ์ผู้ใช้ + บริษัท + ห้องแชทที่ server ตรวจเอง (ไม่รับตัวตนลูกค้า/สาขาจาก body)
- [ ] ทุก query ข้อมูลจริงกรองบริษัท + สาขาใน SQL (ห้ามพึ่งมาโครที่ติดตั้งแล้วหายได้)
- [ ] ตัดสินว่าจะคง "catalog YAML + SqlGuard" หรือเปลี่ยนเป็น endpoint เฉพาะเรื่อง (Prospect / Opportunity / Quotation) ที่ใช้ชั้นสิทธิ์กลาง
- [ ] ถ้าคง catalog: ห้ามนับ `:customerCode` ที่มาจากมาโครเป็นคีย์ลูกค้า · บังคับคอลัมน์ที่คืน = `columns` ที่ประกาศ
- [ ] ปิดบัง / ตัดข้อมูลส่วนบุคคล (เบอร์ อีเมล LINE id ชื่อ ข้อความแชท) ก่อนส่ง Bedrock · ขอการตัดสินเรื่อง PDPA
- [ ] ย้าย cache ต่อห้องไปที่เก็บที่มี TTL + key มีบริษัท/ผู้ใช้ · รองรับหลาย instance
- [ ] แยก thread pool ของงานแม่และงานย่อย topics (หรือใช้ virtual threads / `CompletableFuture` แบบไม่บล็อก)
- [ ] กำหนดแหล่งประวัติการซื้อจริง (หัวข้อ SALES_LINES จาก ERP) + กรองบิลยกเลิก / คืน + ยืนยันคีย์จับคู่ CRM↔ERP กับทีม ERP
- [ ] เลิกจับคู่ด้วยชื่อโซเชียล (`displayName`) หรือแสดงชัดว่าจับคู่ด้วยชื่อ
- [ ] คงสูตร 9.6 ทั้งหมด (ค่าอ้างอิงเป็น property) และเขียน test ด้วยตัวอย่าง 9.6.4 (P52 · L88 · E57 · I48 · R90 · overall 63 · GOLD)
- [ ] ใช้โซนเวลาเดียวกัน (Asia/Bangkok) ทั้งฝั่งซื้อและแชท · คืนเวลาแบบมีโซน
- [ ] เรียงข้อความตามเวลาก่อนคำนวณเวลาตอบกลับ
- [ ] ตรวจค่า enum / ความยาวของคำตอบโมเดล · ใส่ fallback ให้ `ask` · ให้ `ask` เคารพ `analytics.ai.enabled`
- [ ] ไม่ส่งข้อความ exception ดิบ (`aiError`) ออก response
- [ ] cache ผล insight ต่อห้อง (ลดค่าใช้จ่าย Bedrock) + นับ token / ต้นทุนสะสม + rate limit ต่อผู้ใช้
- [ ] ใส่ Bean Validation + เพดานความยาว (`question`, `messages[]`, ข้อความแต่ละอัน) + รูป error มาตรฐาน
- [ ] ป้องกัน health ที่เปิดเผยข้อมูล (model id · path ไฟล์ · ชื่อผู้ใช้ฐาน)
- [ ] ทำให้ `locale` ใช้งานจริง (ภาษาของ AI) หรือถอดออก
- [ ] ย้ายพจนานุกรมคำ (ChatKeywords · ProductCategory · CustomerKey) ไปเป็นข้อมูลตั้งค่าต่อบริษัท
- [ ] เงินใน response เป็น string ทศนิยม + สกุลเงิน ตามมาตรฐาน API ระบบใหม่
- [ ] แก้ proxy / ผู้เรียกให้รับ `conversationId` แบบ uuid
- [ ] ยืนยันกับฐานจริงว่า `ggwlead.prospectid` ↔ `ggwprospect.id` ใช้จับคู่ได้
- [ ] อัปเดต ANALYTICS.md ให้ตรงโค้ด (max-tokens · แหล่งข้อมูล `jdbc` ที่ไม่มีจริง)

### 12.3 ผู้เรียก (ส่วน 10)

- [ ] ตอบอัตโนมัติ: ทำหลัง commit + แยก thread/คิว ; webhook ห้ามรอบอท ; error ของบอทห้ามกระทบแชทปกติ
- [ ] เงื่อนไขก่อนเรียกบอท: TEXT, ไม่ว่าง, ≤ 2000 ตัวอักษร, สวิตช์ครบ 5 ชั้น (ระบบ / บริษัท / ช่องทาง / เพจ / ห้อง ; ไม่มีแถว = เปิด ; ไม่เจอเพจ = ปิด), มีข้อมูลกิจการ
- [ ] สัญญา `POST /api/chat`: `{sessionId, message, company{key, channelType, profile[], rules[]}}` → `{reply, images[{imageUrl, name}], error?, inputTokens, outputTokens, latencyMs}` ; 200 + `error` = ล้ม
- [ ] `sessionId` = prefix + conversationId (1 ห้อง = 1 session) ; ลองถามใช้ prefix แยก ห้ามรับ id ห้องจริงจากหน้าเว็บ
- [ ] ส่งคำตอบผ่านทางเดียวกับแอดมิน (บันทึก + provider + socket) ผู้ส่ง = BOT ; idempotency `chatbot-<messageId>` / `-img<i>`
- [ ] รูปสินค้า: รับเฉพาะ https ; ส่งเป็น IMAGE ทีละใบ ; proxy สาธารณะ `/product-images/{id}` (regex id, cache 7 วัน, 404/502) ; หน้าแอดมินต้องโหลดรูปได้โดยไม่ต้องมี role วิเคราะห์
- [ ] กุญแจ: `X-Api-Key` (chat), `X-Analytics-Key` (analytics) อยู่ฝั่ง server เท่านั้น ; ห้ามใส่กุญแจให้คำขอที่ไม่ได้ตรวจผู้ใช้ (ยกเว้นรูปคู่มือที่ chat-bot เปิดสาธารณะ)
- [ ] timeout: chat 30 วิ (connect 10) ; analytics 120–150 วิ ; help 60 วิ ; assistant 90 วิ ; ai-context 15 วิ ; health 3 วิ ; ไม่มี retry ของคำขอที่มีค่าใช้จ่ายโมเดล
- [ ] วิเคราะห์ลูกค้า: ตรวจ role + ตรวจว่าเห็นห้อง (ai-context ด้วย token ผู้ใช้) ก่อนเรียกบอท ; เขียนทับ branch / channel / prospect / company ด้วยค่าจาก server ; ปิด `/analytics/topics/*` (health / query)
- [ ] ใช้ชื่อ role / permission ชุดเดียวทั้งระบบ (ตัดสิน `Chat_AI_*` vs `Chat_Open_AI_*` vs `CHAT_OPEN_AI_*`)
- [ ] `conversationId` / `channelId` เป็น UUID ทุกชั้น
- [ ] ผู้ช่วยสอบถามการใช้งาน: ล็อกอินอย่างเดียว ไม่ตรวจ role ; allowlist path (ask / topics / steps / images [/ health / session]) ; คำตอบสำรองจาก KB ในหน้าเมื่อบอทล่ม ; ประวัติแชทเก็บต่อแท็บและล้างเมื่อ logout
- [ ] ห้องถามสถานะการขาย: ตัดสิน `company` ฝั่ง server ; จำกัด body (1 MB / ≤ 60,000 ตัวอักษร)
- [ ] ไม่คืนที่อยู่ภายในของ chat-bot (`serviceUrl`) ให้เบราว์เซอร์
- [ ] จำกัดอัตราคำขอเส้น AI (เดิม 10/วิ ต่อ IP burst 30 → 429) และบันทึก Log โดยไม่มีกุญแจ / ข้อมูลส่วนบุคคล

