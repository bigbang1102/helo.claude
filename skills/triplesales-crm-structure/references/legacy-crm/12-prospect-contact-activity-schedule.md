# 12 · Prospect · Contact Activity · Schedule · Sales — spec ระบบเดิม Triple Sales CRM

> สถานะ: ครบ 13 ส่วน (18 ธ.ค. 2569) · จุดที่ยังไม่ได้อ่านโค้ดครบ ติด `(ยังไม่ยืนยัน)` และสรุปไว้ในส่วน 12
> แหล่ง: สำเนาอ่านอย่างเดียว `sm` (triplesale-sm develop @a1ba378) · `crm` (triplesale-crm develop-v3 @7c282c0) · `common`
> การอ้างอิง: `sm/<path>` = `sm/src/main/java/com/crm/ace/triplesale/<path>` · `common/<path>` = `common/src/main/java/com/crm/ace/triplesale/common/<path>` · `crm/<path>` = path ใน repo triplesale-crm
> ทุกข้อมาจากโค้ดที่เปิดอ่าน · ที่อนุมานหรือไม่ได้เปิดอ่าน = `(ยังไม่ยืนยัน)` · ไม่มีค่า secret (มีแต่ชื่อ property) · ไม่มีข้อมูลลูกค้าจริง
> คำเรียก: ระบบเดิมเรียกโอกาสขายว่า **lead** · ลูกค้า/ลูกค้าเป้าหมาย = **prospect** (ตาราง `ggwprospect`)

## สารบัญ

1. ภาพรวม endpoint ที่พบ
2. กลไกร่วม (token · สิทธิ์ · บริษัท · รูป response · error · เลขเอกสาร)
3. Prospect (`/api/v1/prospects`) — 10 endpoint
4. Contact Activity (`/api/v1/contact-activities`) — 3 endpoint
5. Schedule (`/api/v1/schedules`) — 3 endpoint
6. Sales (`/api/v1/sales`) — 3 endpoint
7. endpoint ที่เกี่ยวข้องแต่อยู่ controller อื่น
8. ฝั่ง BFF (`crm`) — servlet และหน้าเว็บที่เรียก endpoint เหล่านี้
9. ตาราง / entity ที่แตะ
10. enum / สถานะ
11. config property
12. ช่องว่าง / ยังไม่ยืนยัน
13. สิ่งที่ระบบใหม่ต้องมี (checklist)

---

## 1. ภาพรวม endpoint ที่พบ

base URL ของ service = context-path `/triplesale-service` (port `${SERVER_PORT:3300}`) · ทุก path ด้านล่างต่อท้าย context-path

| # | Method + path | สิทธิ์ (`@RequirePermission`) | ที่อยู่ |
|---|---|---|---|
| P1 | `GET /api/v1/prospects` | `CRM_Prospect_View` | `sm/controller/ContactController.java:45` |
| P2 | `GET /api/v1/prospects/{id}` | `CRM_Prospect_View` | `:75` |
| P3 | `GET /api/v1/prospects/{id}/quick-view` | `CRM_Prospect_View` | `:87` |
| P4 | `GET /api/v1/prospects/{id}/attachments` | `CRM_Prospect_View` | `:101` |
| P5 | `POST /api/v1/prospects` | `CRM_Prospect_Create` | `:110` |
| P6 | `POST /api/v1/prospects/chat` | `CRM_Prospect_Create` | `:124` |
| P7 | `PUT /api/v1/prospects/{id}/extra-info` | `CRM_Prospect_Edit` | `:144` |
| P8 | `PUT /api/v1/prospects/{id}` | `CRM_Prospect_Edit` | `:156` |
| P9 | `POST /api/v1/prospects/{id}/attachments` | `CRM_Prospect_Attach_Upload` | `:180` |
| P10 | `DELETE /api/v1/prospects/{id}/attachments/{detailOrderNo}` | `CRM_Prospect_Attach_Delete` | `:200` |
| C1 | `GET /api/v1/contact-activities` | `CRM_ContactActivity_View` | `sm/controller/ContactActivityController.java:36` |
| C2 | `GET /api/v1/contact-activities/wfs/{wfsId}` | `CRM_ContactActivity_View` | `:49` |
| C3 | `GET /api/v1/contact-activities/{leadId}` | `CRM_ContactActivity_View` | `:64` |
| S1 | `POST /api/v1/schedules` | `CRM_Schedule_Create` | `sm/controller/ScheduleController.java:45` |
| S2 | `GET /api/v1/schedules` | `CRM_Schedule_View` | `:60` |
| S3 | `PATCH /api/v1/schedules/{id}` | `CRM_Schedule_Edit` | `:75` |
| D1 | `GET /api/v1/sales` | `CRM_Dashboard_View` | `sm/controller/SalesController.java:29` |
| D2 | `GET /api/v1/sales/schedule` | `CRM_Schedule_View` | `:56` |
| D3 | `GET /api/v1/sales/schedule-date` | `CRM_Schedule_View` | `:69` |

- ผู้สั่งงานประเมินไว้ ≈ 11 + 4 + 4 + 4 = 23 เส้น · ในโค้ดพบจริง **19 เส้น** (10 + 3 + 3 + 3)
- เส้น "เพิ่มการติดต่อ" เดิมเคยอยู่ใน ContactController ตอนนี้ย้ายไป `POST /api/v1/leads/{id}/contact-activities` แล้ว (comment ที่ `sm/controller/ContactController.java:171`) → ดูส่วน 7
- ไม่พบ endpoint "ลบ prospect" · "ค้นซ้ำ" แยก · "รายชื่อพนักงานขาย/ทีม" ใน 4 controller นี้ (lookup พนักงาน/ทีมอยู่ใน master-data · ดูส่วน 7)

---

## 2. กลไกร่วม

### 2.1 ลำดับด่านของทุก request

```mermaid
flowchart TD
  A[request] --> B[BranchContextFilter<br/>common/security/BranchContextFilter]
  B -->|super admin ยังไม่เลือกบริษัท| B409[409 SELECT_ORG_REQUIRED]
  B --> C[PermissionInterceptor /api/**<br/>@RequirePermission]
  C -->|ไม่มีสิทธิ์ + enforce=true| C403[403 Forbidden]
  C --> D[Controller → Facade → Service → Repository]
  D --> E[GlobalExceptionHandler แปลง exception เป็น status]
```

- `SecurityConfig` ปล่อยทุก request (`anyRequest().permitAll()`, csrf ปิด) — `sm/config/SecurityConfig.java:14-16` · การป้องกันจริงอยู่ที่ filter + interceptor
- `BranchContextFilter` ลงทะเบียนลำดับ `HIGHEST_PRECEDENCE` — `sm/config/WebMvcConfig.java:49-54`
  - หาบริษัท (`ggwbranchid`) จาก token แล้วเก็บใน `BranchContext` (ThreadLocal)
  - super admin (`s000` / `service`) ใช้เลขบริษัทใน claim org หรือบริษัทเดียวที่เลือกได้ · ไม่มี = 409 body `{"status":409,"error":"SELECT_ORG_REQUIRED","message":"กรุณาเลือกบริษัทก่อนใช้งาน"}` (ยกเว้น path เลือกบริษัท `/master-data/branches`, `/api/v1/me`, `/api/v1/auth`)
  - user ปกติ: มีหลายบริษัท → ต้องเลือกผ่าน claim org · มีบริษัทเดียว → ใช้บริษัทนั้น · ไม่มีเลย → 0 (ของกลาง)
- `AuthenticationInterceptor` (บังคับต้อง login) ผูกเฉพาะ `/api/v1/master-data/**` — `sm/config/WebMvcConfig.java:36-37` · **ไม่ครอบ 19 เส้นในเอกสารนี้**
- `PermissionInterceptor` ผูก `/api/**` — `sm/config/WebMvcConfig.java:39-40` → เรียก `AccessControlServiceImpl.enforceFromToken` — `sm/service/impl/AccessControlServiceImpl.java:58-71`
  - อ่าน username จาก token · token ว่าง / decode ไม่ได้ = `""` (ไม่โยน) — `:98-110`
  - `s000` / `service` = ผ่านทุกสิทธิ์ — `:60-62`
  - มีรหัสสิทธิ์ใน set ของ user = ผ่าน — `:63-65`
  - ไม่มี + `permission.enforce=false` = log แล้วปล่อยผ่าน — `:66-69`
  - ไม่มี + enforce = `ForbiddenException("ไม่มีสิทธิ์ใช้งาน (<code>)")` → 403 — `:70`
  - ผลคือ: ถ้าเปิด enforce **ไม่มี token = 403** (ไม่ใช่ 401) เพราะ username ว่างไม่มีสิทธิ์ใด ๆ
  - ค่า enforce: yml `permission.enforce: ${PERMISSION_ENFORCE:true}` · ค่าเริ่มใน `@Value` ของโค้ด = false (ถ้า property หาย = ปล่อยผ่าน)
- ที่มาของรหัสสิทธิ์ของ user: user → ตำแหน่ง (ของบริษัทที่เลือก) → `rolepositionname` → `role_permission` · cache Redis `permission-codes` 10 นาที, `permission-context` 5 นาที (ดูส่วน 11)

### 2.2 ขอบเขตบริษัท 2 แบบ

| ตัวช่วย | ความหมาย | ใช้กับ |
|---|---|---|
| `BranchScope.sql(alias)` / `appendTo(...)` / `allows(x)` | ตรงบริษัทที่เลือก **เท่านั้น** (`ggwbranchid = :branch`) · `allows(null)` นับเป็น 0 | ข้อมูลธุรกรรม: prospect list, schedule, lead — `common/security/BranchScope.java` |
| `BranchContext.allows(x)` | ยอม 0 (ของกลาง) **หรือ** บริษัทที่เลือก | master data, sale person, แก้ prospect — `common/security/BranchContext.java` |

- prospect รุ่นเก่ามี `ggwbranchid = 0` จำนวนมาก (comment ใน `sm/repository/postgres/ProspectRepository.java` ระบุ 6,070 จาก 6,382 แถว) → ด้วย `BranchScope` แบบตรงตัว แถวเหล่านี้ **มองไม่เห็นใน list/detail** ของบริษัทใด ๆ (ยังไม่ยืนยันกับฐานจริง)

### 2.3 การมองเห็น lead (ใช้ใน Contact Activity · Schedule · Sales)

`sm/util/PermissionUtil.java` · ใช้ 2 รูป:
- `appendEmployeeScope(sql, params, leadIdCol, username)` → ต่อ `AND <leadIdCol> IN (<ชุด lead ที่มองเห็น>)` + `BranchScope` ของ lead
- `isLeadVisibleTo(jdbc, username, leadId)` → `SELECT EXISTS(...)` · system user = true ทันที

lead มองเห็นได้เมื่อเข้าข้อใดข้อหนึ่ง (R1–R9):

| กฎ | เงื่อนไข |
|---|---|
| R1 | `lead.employeeid` = employee ของ user (หรือ 0 = ไม่มีเจ้าของ) |
| R2 | user อยู่ใน `leadresponsibleitem` ของ lead |
| R3 | user เป็น employee ของ WFS ที่ยังทำงาน (`status IN ('wait','wait_rework')`) |
| R4 | `lead.assign_toid` = saleperson ที่ `employeeid` = user |
| R5 | ให้สิทธิ์ตรงใน `lead_employee_access` (`revoked_flag = 'N'`) |
| R6 | user เป็นหัวหน้าในสาย (`position_closure` depth > 0) ของเจ้าของ lead |
| R7 | user ทำแทน (`employeeemployeecoverforitem` และ `CURRENT_DATE BETWEEN valid_from AND valid_to`) |
| R9 | ตำแหน่งของ user ในบริษัทที่เลือกมีสิทธิ์ `Customer_Support_Lead_All_View_Only` = เห็นทุก lead ของบริษัท |

- system user (`s000`/`service`) ข้ามกฎการมองเห็น แต่ยังติดขอบเขตบริษัท (ยังไม่ยืนยันว่าทุกจุดเป็นแบบนี้)
- Prospect list/detail **ไม่ใช้** กฎนี้ — กรองแค่บริษัท (ทุกคนที่มี `CRM_Prospect_View` เห็น prospect ทั้งบริษัท)

### 2.4 รูป response

`ApiResponse` (sm):

```json
{ "timestamp": "2026-12-18T10:00:00.123", "status": 200, "message": "success",
  "result": { }, "error": null, "meta": { "page": 1, "perPage": 20, "total": 0, "totalPages": 0 } }
```

- `timestamp` = `LocalDateTime` รูป ISO ไม่มี time zone
- สร้าง = `message: "created"` + HTTP 201 · ลบไฟล์แนบ = 204 ไม่มี body
- `meta` มีเฉพาะ list ที่แบ่งหน้า (P1, D1) · บางเส้นใส่ meta ไว้ใน `result` เอง (C1, S2)

### 2.5 error (GlobalExceptionHandler)

`sm/exception/GlobalExceptionHandler.java` (`basePackages = controller`):

| exception | HTTP | message |
|---|---|---|
| `UnauthorizedException` / `JwtException` | 401 | ข้อความจาก exception (เช่น "token หมดอายุ กรุณา login ใหม่") |
| `ForbiddenException` | 403 | "Forbidden" + รายละเอียด |
| `DuplicateProspectException` | 409 | "Conflict" + `result {id, code, name}` |
| `ValidatorException` | 400 | "Validation error" + ข้อความไทย |
| `DataNotFoundException` | 404 | "Data not found" |
| `MethodArgumentNotValidException` | 400 | field error ตัวแรก `"<field> <msg>"` |
| `HttpMessageNotReadableException` | 400 | "Malformed request body" |
| `DataAccessException` SQLState 57014 | 503 | "Query canceled" (ข้อความกลาง) — `:162-166` |
| `DataAccessException` อื่น | 500 | — `:160` |
| `ServiceUnavailable` / `ErpUnavailable` | 503 | |
| `ErpBadResponse` | 502 | |
| `IllegalArgumentException` | 400 | "Bad request" |
| `Exception` อื่น | 500 | "Internal server error" (ไม่มีรายละเอียด) |

- ข้อสังเกต: "ไม่พบข้อมูล" หลายจุดโยน `ValidatorException` → ได้ **400** ไม่ใช่ 404 (ระบุไว้ในแต่ละ endpoint)
- token หมดอายุตอน service เรียก `TokenManagerServiceImpl.getUserDetailByToken` → `UnauthorizedException` → 401 — `sm/service/impl/TokenManagerServiceImpl.java:57-70`
- query timeout ของ Postgres: `triplesale.postgres.statement-timeout-ms: ${PG_STATEMENT_TIMEOUT_MS:110000}`

### 2.6 เลข id และเลขเอกสาร

- id ทุกแถว = `GenIdServiceImpl.generateAndUpdateGenId(<ชื่อตาราง>)` — `sm/service/impl/GenIdServiceImpl.java:26-37`
  - ตาราง `genid` (`genkey`, `lastid`, `totalcount`) · อ่าน `lastid + 1` แล้ว merge กลับ · `REQUIRES_NEW` (commit แยก)
  - ไม่มี row lock → ถ้า transaction หลัก rollback เลขจะหายไป (เลขกระโดด) · สอง request พร้อมกันอาจได้เลขซ้ำ (ยังไม่ยืนยัน)
- เลขเอกสาร (txno) = `TransactionUtil.getTransactionNumber(type)` — `sm/util/TransactionUtil.java`
  - รูป `<prefix>-<yyyy-MMdd-HHmmss>-<สุ่ม 1000–9999>` · error = คืน `null`
  - prefix: CAC `CAC:M01` · PP `CUS-00` · LD `LD:00` · SCD `SCD:M00` · WFS `WFS:00` · MK `MK:00` · RV `RV:00`
  - ไม่มีการกันซ้ำ (เวลาเดียวกัน + สุ่มชนกัน = ซ้ำได้) (ยังไม่ยืนยันว่ามี unique ในฐาน)
- รหัสลูกค้า (prospect code) มีรูปของตัวเอง → ดู 3.5

### 2.7 ไฟล์แนบ (ใช้ร่วม)

`sm/service/impl/AttachFileServiceImpl.java` · ไม่ได้เก็บไฟล์เอง · ส่งต่อให้ JSP ของ o2o
- `store(folder, fileName, base64)` — `:39-70`
  - base64 ว่าง → `ValidatorException "ไม่มีเนื้อไฟล์ (contentBase64 ว่าง)"` (400)
  - base64 เสีย → `"contentBase64 ไม่ใช่ base64 ที่ถูกต้อง"` (400)
  - POST multipart (part `file`) ไป `<TripleSale.O2O.UploadUri>?apikey=<TripleSale.O2O.ApiKey>&folder=<folder>` · connect 10s / read 60s
  - ตอบ JSON มี `status` + `attachFile` (path) · ไม่สำเร็จ → `"อัปโหลดไฟล์แนบไม่สำเร็จ: <msg>"` · HTTP ≥ 400 → `"อัปโหลดไฟล์แนบไม่สำเร็จ (http N)"` · อื่น ๆ → `"อัปโหลดไฟล์แนบไม่สำเร็จ กรุณาลองใหม่"`
  - ลงทะเบียน rollback hook: transaction ล้ม → ย้ายไฟล์ไปถังขยะ
  - ชื่อ folder: ตัวเล็ก `[a-z0-9_-]` อื่น = `misc` · ชื่อไฟล์: แทน `[^a-zA-Z0-9._-]` ด้วย `_` เก็บ 80 ตัวท้าย · null = `file`
- `moveToTrash(attachFile)` — `:121-152` · GET `<TripleSale.O2O.DeleteUri>?apikey=..&attachfile=..` (connect 10s / read 15s) · สำเร็จเมื่อ HTTP < 400 และ body มีคำว่า `success`
- javadoc ของ interface บอกว่าไฟล์อยู่ที่ `<folder>/<folder><millis>/` และถังขยะ `dataUpload/trash/` บนเครื่อง JSP `upload.jsp` / `delete.jsp` (ยังไม่ยืนยันกับเครื่องจริง)
- URL ที่คืนให้หน้าเว็บ = `ImageReadService.prependDomain(path)` → `<TripleSale.O2O.FileBaseUrl>` + `/` + path · path ว่าง = คืนตามเดิม · config ไม่มีค่า → `RuntimeException "System not found domain image"` (500)
- **ไม่พบการจำกัดขนาดไฟล์ หรือรายการชนิดไฟล์ที่อนุญาต ใน sm** (อาจมีใน JSP ฝั่ง o2o — ยังไม่ยืนยัน)

---

## 3. Prospect (`/api/v1/prospects`)

ชั้นโค้ด: `ContactController` → `ContactFacade` (`sm/facade/ContactFacade.java`) → `ContactReadServiceImpl` / `ContactWriteServiceImpl` / `MainCustomerKeyServiceImpl` → `ProspectRepository` + JdbcTemplate

### 3.1 P1 `GET /api/v1/prospects` — รายการลูกค้า

**request (query)** — `sm/controller/ContactController.java:45-72`

| param | ชนิด | ค่าเริ่ม | หมายเหตุ |
|---|---|---|---|
| `page` | int | 1 | ไม่ตรวจค่า · `page < 1` → offset ติดลบ → SQL error → 500 (ยังไม่ยืนยัน) |
| `perPage` | int | 20 | ไม่มีเพดาน |
| `searchText` | string | — | มีค่า (ไม่ใช่ช่องว่างล้วน) = โหมดค้นข้อความ |
| `marketingChannelIds` | List<Long> | — | หลายค่า |
| `currentCityId` | Long | — | จังหวัดที่อยู่ปัจจุบัน |
| `currentDistrictId` | Long | — | อำเภอที่อยู่ปัจจุบัน |
| `salePersonId` | Long | — | พนักงานขายเจ้าของ (`sale_personid`) |
| `sortBy` | string | — | ดูตารางเรียง |

**เลือกโหมด** — `sm/facade/ContactFacade.java:114-140`

```mermaid
flowchart TD
  A[getContacts] --> B{searchText มีค่า?}
  B -->|ใช่| T[ค้นข้อความ searchContactByText + นับ]
  B -->|ไม่| C{มีตัวกรอง?<br/>marketingChannelIds ไม่ว่าง หรือ city/district/salePerson ไม่ null}
  C -->|ใช่| F[ค้นตามตัวกรอง searchContact + นับ]
  C -->|ไม่| ALL[fetchAll + totalFetchAll]
```

- ค้นข้อความแล้ว **ไม่ใช้ตัวกรองอื่นร่วม** (ตัวกรองถูกทิ้งเมื่อมี searchText)

**SQL** — `sm/service/impl/ContactReadServiceImpl.java`
- FROM `ggwprospect pros LEFT JOIN employeeemployee sp_rec ON pros.EMPLOYEEID = sp_rec.ID` — `:248-252`
- WHERE ฐาน `pros.REMOVESTATUS <> 'remove' AND pros.USAGESTATUS = 'release'` + `BranchScope.sql("pros")` (ตรงบริษัท) — `:259-262`
- ค้นข้อความ — `:303-317`: pattern `%<trim>%` · `ILIKE` แบบ OR บน `NAME`, `CUSTOMERTEL`, `MARKETINGCHANELNAME`, `CURRENT_DISTRICTNAME`, `CURRENT_CITYNAME`, `SALE_GROUPNAME`, `CAST(CONTACT_DATE AS TEXT)` · **ไม่ escape `%` `_`**
- ตัวกรอง — `buildCriteria` `:442-483`: `marketingchanelid IN (...)`, `current_cityid = ?`, `current_districtid = ?`, `sale_groupid = ?` (DTO รองรับแต่ controller ไม่ส่ง), `sale_personid = ?`
- แบ่งหน้า `LIMIT ? OFFSET ?` · offset = `(page - 1) * perPage`
- นับ: `COUNT(*)` ด้วย WHERE เดียวกัน

**การเรียง** — `resolveOrderBy` `:604-612`

| `sortBy` | ORDER BY |
|---|---|
| `contactdate_asc` | `CONTACT_DATE ASC, ID ASC` |
| `name_asc` | `NAME COLLATE "th-TH-x-icu" ASC, ID DESC` |
| `name_desc` | `NAME COLLATE "th-TH-x-icu" DESC, ID DESC` |
| อื่น / ว่าง | `CONTACT_DATE DESC, ID DESC` |

**response** `result` = array ของ `ProspectResDTO` (map ที่ `:81-119`, `:167-206`, `:319-360`)

| ช่อง | มาจาก |
|---|---|
| `id` | `pros.id` |
| `contactDate` | `pros.contact_date` (อ่านเป็น string ตามที่ DB คืน) |
| `attachFile` | `pros.attachfile` + prepend domain (รูปลูกค้า) |
| `name`, `customerTel`, `phoneCountryCode` | ตรงคอลัมน์ |
| `marketingChanelName` | `pros.marketingchanelname` |
| `currentAddress`, `currentDistrictName`, `currentCityName`, `currentCountryName`, `currentPostId` | ที่อยู่ปัจจุบัน |
| `employeeCode`, `employeeName`, `employeeAttachFile` | ผู้บันทึก (`pros.employee*`) + รูปจาก `sp_rec.attachfile` |
| `salePersonCode`, `salePersonName` | เจ้าของ (`pros.sale_person*`) |
| `saleGroupCode`, `saleGroupName` | ทีมขาย |

`meta.totalPages = ceil(total / perPage)` ถ้า `perPage > 0` ไม่งั้น 0 — `ContactController.java:62-69`

**error**: SQL ล้มถูกห่อเป็น `RuntimeException` → 500 · timeout 57014 → 503

### 3.2 P2 `GET /api/v1/prospects/{id}` — รายละเอียดลูกค้า

- `ContactReadServiceImpl.getContactDetail` — `:485-501`
  1. `prospectRepository.findByIdAndRemoveStatusNot(id, REMOVE)`
  2. ต้อง `usageStatus = RELEASE`
  3. ต้อง `BranchScope.allows(prospect.ggwBranchId)` (ตรงบริษัท)
  4. ไม่ผ่านข้อใด → `ValidatorException("Contact not found: " + id)` → **400**
  5. `prospectMapper.toProspectDetailDTO(prospect)` · `salePerson*` = เจ้าของ (`sale_person*`) — `sm/mapper/ProspectMapper.java:30-32` · `employee*` = ผู้บันทึก
  6. `sunprospectinfo`: แถวล่าสุด `findFirstByProspectidOrderByIdDesc`
  7. `satisfaction`: แถวล่าสุด `findFirstByProspectidOrderByIdDesc`
  8. prepend domain ให้ `attachFile`
- **response** `ProspectDetailDTO` = `ProspectDTO` (ทุกคอลัมน์ของ prospect: ข้อมูลบุคคล, ที่อยู่ปัจจุบัน/ส่งเอกสาร id/code/name, ช่องทางการตลาด, อาชีพ, ประเภทธุรกิจ, ทีม, เจ้าของ, ผู้บันทึก, `procedureGroup*`, `ggwBranch*`, `status`/`removeStatus`/`usageStatus` เป็นรหัส string) + `sunProspectInfo` (≈490 ช่อง) + `satisfaction` (39 ช่อง)

### 3.3 P3 `GET /api/v1/prospects/{id}/quick-view` — การ์ดสรุป

- `ContactReadServiceImpl.getQuickView` — `:503-565` · `@Cacheable("prospect-quick-view")` key = `BranchContext.get() + ':' + id` · TTL 60 วินาที (`sm/config/RedisCacheConfig.java:85`)
- `findById` + `BranchScope.allows` ไม่ผ่าน → `ValidatorException("Prospect not found id:" + id)` → 400
- **ไม่กรอง** `removestatus` / `usagestatus` (ลูกค้าที่ถูกลบยังเปิดการ์ดได้)
- ชื่อที่อยู่อ่านจากคอลัมน์ข้อความ `current_district` / `current_city` / `current_country` (ไม่ใช่ `*name`) — การสร้างใหม่ไม่ได้เติมคอลัมน์เหล่านี้ → แถวใหม่น่าจะว่าง (ยังไม่ยืนยัน)
- `salePerson*` = เจ้าของ · `attachments` = ผลแบบ P4
- **response** `ProspectQuickViewResDTO`: `id, code, name, customerType, sex, convenient, customerTel, phoneCountryCode, prospectEmail/Line/Facebook/Twitter/Instagram, current address + names + postId, marketingChanelName, employee*, salePerson*, saleGroup*, attachFile, attachments[]`
- แก้ข้อมูลผ่าน P7/P8 จะ `@CacheEvict` key นี้ · แต่การเขียนทางอื่น (เช่น lead sync) ไม่ evict → ค้างได้ ≤ 60 วินาที

### 3.4 P4 `GET /api/v1/prospects/{id}/attachments`

- `getProspectAttachments` — `:569-577` · `ggwprospectattachitem` `findByGgwprospectidOrderByDetailOrderNoAsc`
- **ไม่ตรวจบริษัท** → ใครมี `CRM_Prospect_View` ดูไฟล์แนบของ prospect บริษัทอื่นได้ถ้ารู้ id
- response: array `ProspectAttachmentResDTO {detailOrderNo, attachFile (prepend domain), description, roleOwner (คืน ""), attachFileTypeId, attachFileTypeCode, attachFileTypeName}`

### 3.5 P5 `POST /api/v1/prospects` — สร้างลูกค้า

**request** — `@Validated({Default, OnCreate}) @RequestBody ContactReqDTO` + header `Authorization` (required) — `ContactController.java:110-122` → 201 `created`

`ContactReqDTO` (`sm/model/dto/request/ContactReqDTO.java`, 266 บรรทัด) ช่องหลัก:

| กลุ่ม | ช่อง | validation |
|---|---|---|
| บังคับ | `name` | `@NotBlank` |
| | `customerTel` | `@NotBlank` · OnCreate: `isCustomerTelUsableOnCreate` "เบอร์โทรไม่ถูกต้อง" |
| | `customerType` | `@NotBlank` (`person` / `company` / `juristic`) |
| | `movementTypeId` | OnCreate: `@NotNull @Positive` (ผลิตภัณฑ์ของ lead ที่จะสร้าง) |
| เลือก | `procedureGroupId` | OnCreate: `@Positive` ถ้าส่ง |
| ยืนยันซ้ำ | `confirmMerge` | boolean |
| บุคคล | `sex`, `birthdate`, `age` (int), `nationality`, `idCard` (OnCreate: "เลขที่บัตรประชาชนไม่ถูกต้อง"), `occupationId` | |
| นิติบุคคล | `taxId` (OnCreate: "เลขประจำตัวผู้เสียภาษีไม่ถูกต้อง" · ยอม `000`), `taxBranch` (Default: ต้องมีเมื่อ juristic "taxBranch is required for juristic customer" — `:209-214`), `businessTypeId`, `contactBusiness`, `contactPosition` | |
| ติดต่อ | `phoneCountryCode`, `prospectPhone1..3`, `prospectTel1..3`, `prospectFax`, `prospectEmail`, `prospectLine`, `prospectFacebook`, `prospectTwitter`, `prospectInstragram` (สะกดผิดในโค้ด), `convenient`, `convenientTime` | |
| ที่อยู่ปัจจุบัน | `currentAddress`, `currentPostId`, `currentCountryId`, `currentCityId`, `currentDistrictId`, `currentSubDistrictId` | |
| ที่อยู่ส่งเอกสาร | `sendDocAddress`, `sendDocPostId`, `sendDocCountryId`, `sendDocCityId`, `sendDocDistrictId`, `sendDocSubDistrictId` (`@JsonAlias senddoc*`) | |
| การขาย | `contactDate`, `marketingChanelId`, `contactBackId`, `saleGroupId`, `salePersonId`, `assignToId`, `employeeId`, `refferal`, `referralTel`, `referralRelate`, `workplace*`, `remark` | |
| ไฟล์ | `attachFileBase64` (รูปลูกค้า) | |
| ขยาย | `sunProspectInfo` (`@Valid`, ไม่มีกฎในตัว), `satisfaction` | |
| ไม่ใช้ | `ggwBranch*` (`@Deprecated` ถูกเมิน), `id`, `code`, `status`, `createBy`, `removeStatus`, `usageStatus` (server ตั้งเอง) | |

- วันที่รับรูป `yyyy-MM-dd`

**ขั้นตอน** — `ContactFacade.createContact` `sm/facade/ContactFacade.java:175-306` (`@Transactional`)

```mermaid
flowchart TD
  S[รับ request] --> K[phone = resolvePhone: customerTel → prospectPhone1 → prospectTel1<br/>identityNo = taxId ถ้านิติบุคคล ไม่งั้น idCard<br/>walkIn = ทั้งคู่ normalize แล้วว่าง]
  K --> T1{Tier 1: ggwmaincustomerkey<br/>phone AND identityNo ตรงทั้งคู่ ในบริษัท<br/>ช่องว่างเทียบเป็น 000}
  T1 -->|เจอ >1 prospect ต่างกัน| E400[400 เบอร์โทรและเลขบัตร/ผู้เสียภาษีนี้เป็นของลูกค้าคนละราย]
  T1 -->|เจอ 1 และ confirmMerge=false| E409a[409 Conflict result = id prospect + code/name ของ MCK]
  T1 -->|เจอ 1 และ confirmMerge=true| U1[updateContact ลูกค้าเดิม]
  T1 -->|ไม่เจอ| T2{Tier 2: ggwprospect<br/>phone1 หรือ tel1 หรือ idCard ตรง ในบริษัท แถวเก่าสุด}
  T2 -->|เจอ และ confirmMerge=false| E409b[409 Conflict result = id/code/name ลูกค้าเดิม]
  T2 -->|เจอ และ confirmMerge=true| B[ถ้าไม่ walk-in สร้าง MCK ย้อนหลัง] --> U2[updateContact ลูกค้าเดิม]
  T2 -->|ไม่เจอ| N[สร้างใหม่: id, รหัส P, MCK ถ้าไม่ walk-in, addContact]
  U1 --> R1[201 created ไม่สร้าง lead]
  U2 --> R1
  N --> L[createLead] --> R[201 created]
```

รายละเอียด:
1. ตัวช่วยกุญแจลูกค้า `sm/util/CustomerKeyUtil.java`
   - `normalizePhone` `:77-100`: เก็บแต่ตัวเลข · 11 หลักขึ้นต้น `66` → `0` + ที่เหลือ · น้อยกว่า 6 หลัก → `""` · ตัวเลขเดียวซ้ำทั้งหมด → `""`
   - `normalizeIdentityNo` `:122-140`: ตัดช่องว่าง `.` `-` · ตัวใหญ่ · ยาว 5–20 · ตัวเดียวซ้ำทั้งหมด → `""`
   - `isJuristic` = `customerType` เป็น `company` หรือ `juristic`
   - ค่าว่างในตาราง MCK เก็บเป็น `000` (`UNSPECIFIED`)
2. Tier 1 — เทียบ **เบอร์ และ เลขบัตร/ผู้เสียภาษี ตรงทั้งคู่** (ช่องที่ว่างเทียบเป็น `000`) · `MainCustomerKeyServiceImpl.findDuplicate` `sm/service/impl/MainCustomerKeyServiceImpl.java:41-55` → `MainCustomerKeyRepository.findByPhoneAndTaxId` `sm/repository/postgres/MainCustomerKeyRepository.java:40-50` (`removeStatus <> 'remove'`, `ggwBranchId = บริษัทที่เลือก`, `phone = ?`, `taxid = ?`, `ORDER BY id`) · ทั้งสองค่าว่าง = ข้าม
   - 409 ของ Tier 1 คืน `code`/`name` ของแถว MCK (ไม่ใช่รหัสลูกค้า P..) — จุดที่หน้าเว็บอาจแสดงรหัสผิด
3. Tier 2 — `ContactReadServiceImpl.findDuplicateByPhoneOrIdCard` `:615-627` → `ProspectRepository.findByPhoneOrIdCardOrderByIdAsc` `sm/repository/postgres/ProspectRepository.java:73-87` (JPQL: ไม่ถูกลบ, บริษัทตรง, `prospectPhone1 = :phone OR prospectTel1 = :phone OR idCard = :idCard` โดยข้ามเงื่อนไขที่ค่าว่าง, `ORDER BY id ASC` เอาแถวแรก)
   - Tier 2 เทียบค่า **หลัง normalize** กับคอลัมน์ดิบ → เบอร์ที่เก็บแบบมีขีดจะไม่ตรง (ยังไม่ยืนยัน)
4. สร้างใหม่:
   - `prospectId = genid("ggwprospect")`
   - `prospectRun = genid("prospectcode")` (ตัวนับรวม ไม่แยกปี ไม่แยกบริษัท)
   - **รหัสลูกค้า** = `String.format("P%02d-%05d", LocalDate.now().getYear() % 100, prospectRun)` — `ContactFacade.java:266-268`
     - ตัวอย่างรูป: ปี 2026 เลขรัน 123 → `P26-00123` · ปีเป็น ค.ศ. 2 หลัก · เลขรันไม่รีเซ็ตเมื่อขึ้นปีใหม่ · เกิน 99,999 จะยาวเกิน 5 หลัก
   - ไม่ walk-in → `MainCustomerKeyServiceImpl.createForProspect` `:57-136`: id = genid, code = เลข `MK:00-...`, status NEW, บริษัทจาก `BranchResolver`, ผูก prospect, เขียนคู่ `prospect_tel`+`phone` และ `prospect_taxid`+`taxid` (ว่าง = `000`), `updatemaster = 'prospect'`, คัด email/fax/line/facebook/twitter/instagram/sex/birthdate/ที่อยู่ (ชื่อจังหวัด/อำเภอ/ประเทศมาจากช่อง `*Name` ใน request)
   - `ContactWriteServiceImpl.addContact` (3.5.1)
5. **สร้าง lead เฉพาะลูกค้าใหม่** — `ContactFacade.java:295-304` · กรณียืนยัน merge (Tier 1 / Tier 2) โค้ด `return updateContact(...)` ทันที (`:217`, `:257`) จึง **ไม่สร้าง lead** ทั้งที่ request ส่ง `movementTypeId` มา (comment เขียนว่า "ALWAYS create a Lead" แต่กรณี merge ไม่ถึงบรรทัดนั้น) · response ของกรณี merge = ProspectDTO ของลูกค้าเดิม → `leadWriteService.createLead(CreateLeadReqDTO{prospectId, movementTypeId, procedureGroupId, assignToId, employeeId})` (รายละเอียดใน `11-opportunity-lead.md`)
6. ผู้ใช้: `resolveUserId` `:383` = `userId` จาก token ไม่มี = 0

#### 3.5.1 `addContact` — `sm/service/impl/ContactWriteServiceImpl.java:98-193`

1. userId/userName จาก token
2. `ContactReqDTOMapper.getProspect(new Prospect, dto)` — คัดเฉพาะค่าที่ไม่ null (`age` เฉพาะ > 0 · `code` เฉพาะไม่ว่าง) — `sm/mapper/ContactReqDTOMapper.java:19-117` · **ไม่คัด** `currentSubDistrict*`, `sendDocSubDistrict*` และคอลัมน์ข้อความ `current_city/district/country`
3. ตั้ง `id`, `code`, `status = NEW ("new1")`, `createBy`
4. ค่าเริ่ม — `:123-127`: `customerType = "person"` ถ้าว่าง · `contactDate`, `convenientTime`, `birthDate` = วันนี้ถ้าว่าง (วันเกิดว่าง = วันนี้)
5. `mapMasterData` `:320-447`: ทุก id > 0 ต้องหาเจอด้วย `findById` (**ไม่กรองบริษัท**) ไม่เจอ → `ValidatorException("Data notfound <field>:<id>")` 400 · แล้วคัด code/name ลง prospect
   - `countryId`→`ggwcountry` · `marketingChanelId`→`marketingchanel` · `sendDocCityId`/`currentCityId`→`ggwprovince` · `sendDocCountryId`/`currentCountryId`→`ggwcountry` · `saleGroupId`→`salegroup` · `sendDocDistrictId`/`currentDistrictId`→`ggwdistrict` · `sendDocSubDistrictId`/`currentSubDistrictId`→`ggwsubdistrict` · `occupationId`→`occupation` · `businessTypeId`→`businesstype` · `contactBackId`→`communicationtype`
   - บริษัท: ถ้า prospect ยังไม่มี `ggwBranchId` (null/0) → `BranchResolver.require()` — `:401-406` · ไม่พบ → "ไม่พบบริษัทของผู้ใช้ที่ login (ggwbranchid:<id>)" · บริษัทปิด → "บริษัทนี้ปิดใช้งานแล้ว: <code> (<name>)"
6. ผู้บันทึก (ชุด 1 `salepersonid/code/name`): `employeeRepository.findByUserNameAndTradingBranch(user, branch)` แล้ว fallback `findByUserName` — ตัวแรกจับคู่ `employeeemployeetradingbranchitem.ggwbranchid IN (:b, 0)` เลือกบริษัทตรงก่อน
7. `downloadattachfile = ""`
8. มี `attachFileBase64` → `uploadContactAttachFileBase64` (`:828-844`) ไป folder `prospect` · ล้ม → `RuntimeException("ไม่สามารถบันทึกข้อมูลได้เนื่องจากอัปโหลดไฟล์ไม่สำเร็จ: ...")` → **500**
   - ชื่อไฟล์ = `PROSPECT_<millis><ext>` · ext จาก data-URI (`pdf` / `png`) ไม่งั้น `.jpg` (`extractExtension` `:816-824`)
9. `resolveSalePersonOwnerAndProcedureGroup` `:479-557` (เจ้าของ = ชุด 2 `sale_person*`)
   - `salePersonId > 0` และต่างจากเจ้าของเดิม: `SELECT id, code, name, ggwbranchid, removestatus, usagestatus FROM saleperson WHERE id = ?` · ไม่เจอหรือ `!BranchContext.allows` → 400 "ไม่พบพนักงานขายที่เลือก"
   - ทีม: `SELECT salegroupid, salegroupcode, salegroupname FROM salepersonsalegroupitem WHERE salepersonid = ? ORDER BY detailorderno LIMIT 1` · ถ้า request ส่ง `saleGroupId` ต่างจากที่หาได้ = แค่ log warn (ใช้ค่าที่ request ส่ง)
   - `procedureGroupId > 0`: `SELECT id, code, name, ggwbranchid FROM activitygroup WHERE id = ?` ไม่เจอ → 400 "ไม่พบกลุ่มขั้นตอนที่เลือก"
10. `sanitizeProspectStrings`: null → `""` / 0 · แล้ว `syncEmployeeFromSalePerson` คัด `employee* = saleperson*` (ผู้บันทึก) — `:682-686`
11. `save` · `upsertSunInfo` (3.7)
12. ไม่แตะ `ggwprospectsocialitem`

**error ของ P5**

| กรณี | HTTP | ข้อความ |
|---|---|---|
| bean validation ไม่ผ่าน | 400 | field error ตัวแรก |
| ซ้ำ Tier 1 คนละราย | 400 | "เบอร์โทรและเลขบัตร/ผู้เสียภาษีนี้เป็นของลูกค้าคนละราย — โปรดตรวจสอบข้อมูล" |
| ซ้ำและไม่ยืนยัน | 409 | "Conflict" + `result {id, code, name}` |
| master id ไม่พบ | 400 | "Data notfound <field>:<id>" |
| พนักงานขาย / กลุ่มขั้นตอนไม่พบ | 400 | ตามข้างบน |
| อัปโหลดรูปล้ม | 500 | |
| สร้าง lead ล้ม (เฉพาะลูกค้าใหม่) | ตาม exception ของ lead | rollback ทั้งหมด (เลข genid ไม่คืน) |
| ไม่ส่ง header `Authorization` | 403 จาก interceptor ก่อน · ถ้าปิด enforce = `MissingRequestHeaderException` ตกไป handler `Exception` → 500 (ยังไม่ยืนยัน) | header ประกาศ `required` |

- response 201 `result` = `ProspectDTO` ของลูกค้าที่สร้าง (หรือที่ถูก merge) — `ContactController.java:110-122`

### 3.6 P6 `POST /api/v1/prospects/chat` — สร้างลูกค้าจากหน้าแชท

- `@Valid ChatContactReqDTO` — `ContactController.java:124-142` → 201
- ช่อง: `name` `@NotBlank`, `customerTel` `@NotBlank`, `phoneCountryCode`, `marketingChanelId`, `convenient`, `ggwBranchId` (**ไม่ถูกใช้**), `remark`, `employeeId`, `assignToId`, `movementTypeId` `@NotNull @Positive`, `procedureGroupId`, `confirmMerge`
- `ContactFacade.createContactFromChat` `:314` → `toContactReq` `:322-347` แปลงเป็น `ContactReqDTO` (`prospectPhone1 = customerTel`) แล้วเรียก `createContact` เดียวกับ P5
- กฎ OnCreate ของ `ContactReqDTO` (เช่นตรวจรูปเบอร์) **ไม่ถูกรันซ้ำ** หลังแปลง → แชทสร้างลูกค้าเบอร์รูปผิดได้ (ยังไม่ยืนยันว่า P5 ตรวจเข้มกว่าแค่ไหน)

### 3.7 P7 `PUT /api/v1/prospects/{id}/extra-info` — ข้อมูลขยาย

- body `ProspectExtraInfoReqDTO {sunProspectInfo, satisfaction}` · **ไม่มี `@Valid`** — `ContactController.java:144-154`
- `ContactWriteServiceImpl.saveExtraInfo` `:202-227` `@CacheEvict(prospect-quick-view)`
  - `findByIdAndRemoveStatusNotForCurrentBranch` ไม่เจอ → `DataNotFoundException("ไม่พบ prospect id=..")` → 404
  - `upsertSunInfo` `:233-261`: หาแถวล่าสุดของ prospect · ไม่มี → สร้างใหม่ (id = genid `sunprospectinfo`, `createBy`, `setDefaultSunProspectInfo` `:293-318`: status NEW, removestatus `""`, ช่องวันที่ ≈15 ช่อง = วันนี้, ช่องเวลา 2 ช่อง = ตอนนี้) · map ค่าจาก DTO (DTO null = ไม่เปลี่ยน) · `code` คงเดิมถ้ามี ไม่งั้น = รหัสลูกค้า · ตั้ง prospectid/code/name + บริษัทจาก prospect
  - `upsertSatisfaction` `:269-291`: แบบเดียวกัน (id = genid `satisfaction`, status NEW) · update เฉพาะเมื่อ DTO ไม่ null
- response `{prospectId, sunProspectInfo, satisfaction}`
- กลุ่มช่องใน `SunProspectInfoDTO` (≈490 ช่อง ไม่มี validation) แบ่งตาม method ของ mapper: CS, MB (ผู้กู้หลัก), CB (ผู้กู้ร่วม), Loan, SLA, CRMContacts, CustomerComplete, MainBorrowerSurvey, CoBorrowerSurvey, ContactAndLoanDetails, PropertyInterestDetailed, DocumentationTracking, DocumentAttachments, CRMDeepInfo
- `SatisfactionDTO` (39 ช่อง): `customerGender/Age/Status/Country/Job`, `customerMarketingChannel1..7 + Other`, `customerReason1..6 + Other`, คะแนน `satisfaction*`, `satisfactionComment`

### 3.8 P8 `PUT /api/v1/prospects/{id}` — แก้ลูกค้า

- `@Valid ContactReqDTO` (กลุ่ม Default เท่านั้น ไม่รัน OnCreate) — `ContactController.java:156-170`
- `ContactWriteServiceImpl.updateContact` `:688-798` `@CacheEvict`
  1. `findById` ไม่เจอ → `ValidatorException("Contact not found")` 400
  2. `BranchContext.allows(ggwBranchId)` (ยอมบริษัท 0) ไม่ผ่าน → ข้อความเดียวกัน 400
  3. **ไม่ตรวจ** `removestatus` / `usagestatus` (แก้ลูกค้าที่ถูกลบได้)
  4. เก็บ code/name เดิม + ผู้บันทึกเดิม → `getProspect` (คัดเฉพาะค่าที่ส่ง) → คืนผู้บันทึกเดิม · `code` เปลี่ยนเฉพาะเมื่อส่งค่าไม่ว่าง (แก้รหัสลูกค้าได้จาก request)
  5. `mapMasterData` · รูป base64 (ถ้ามี) · `resolveSalePersonOwnerAndProcedureGroup` · `sanitize` · `save`
  6. code หรือ name เปลี่ยน → publish `ReferenceChangedEvent(ggwprospect, id, code, name, branch)` → `ReferenceChangedListener` (AFTER_COMMIT, REQUIRES_NEW, เปิดด้วย `triplesale.reference-cascade.hook-enabled`) อัปเดตช่อง `<f>code/<f>name` ในทุกตารางที่ลงทะเบียนไว้ใน `backoffice.redtablereference`
  7. `mainCustomerKeyService.syncFromProspect` `:161-254`: หา MCK ของ prospect ในบริษัทของ prospect (fallback บริษัท 0) · ไม่มี → สร้าง (walk-in ข้าม · ชนกับ MCK อื่น = warn ข้าม) · ไม่มีอะไรเปลี่ยน → จบ · เบอร์/เลขใหม่ชนกับ MCK อื่นในบริษัทเดียวกัน → warn **ไม่เขียน** · อื่น ๆ เขียน phone/taxid/branch/updatemaster
  8. `upsertSunInfo`
- response 200 `result` = `ProspectDTO` หลังบันทึก — `ContactController.java:156-170` · ไม่มี version / optimistic lock (แก้ทับกันเงียบ ๆ)

### 3.9 P9 `POST /api/v1/prospects/{id}/attachments` — แนบไฟล์

- body `AddProspectAttachmentReqDTO`: `fileContentBase64` `@NotBlank`, `fileName` `@NotBlank`, `description`, `roleOwner` (ถูกเมิน), `attachFileTypeId/Code/Name` — `ContactController.java:180-198` → 201
- `ContactWriteServiceImpl.addProspectAttachment` `:860-926`
  1. `existsByIdForCurrentBranch` (`ProspectRepository.java:126`, ตรงบริษัท) ไม่ผ่าน → 404 `DataNotFoundException`
  2. อัปโหลดไป folder `prospect` ด้วยชื่อที่ client ส่ง (ผ่าน sanitize) · ล้ม → `RuntimeException("Upload failed: ...")` 500
  3. `detailorderno = (MAX(detailorderno) ของ prospect หรือ 0) + 100` (ขั้นละ 100) · ไม่มี lock → สอง request พร้อมกันอาจชน PK (ยังไม่ยืนยัน)
  4. insert `ggwprospectattachitem (ggwprospectid, detailorderno, attachfile, description, attachfiletypeid/code/name)`
- ไม่ตรวจชนิดไฟล์ · ไม่ตรวจขนาด (ขนาดถูกจำกัดแค่ที่ servlet container / JSP — ยังไม่ยืนยัน) · ไม่ตรวจ `attachFileTypeId` กับ master

### 3.10 P10 `DELETE /api/v1/prospects/{id}/attachments/{detailOrderNo}`

- `deleteProspectAttachment` `:928-961` → 204
  1. prospect ไม่อยู่ในบริษัท → 404 "ไม่พบเอกสารประกอบ..."
  2. หา PK `(ggwprospectid, detailorderno)` ไม่เจอ → 404
  3. **ลบจริง** แถว · แล้ว `moveToTrash` แบบ best-effort (ล้มแค่ log)
- comment ใน controller เขียนว่าไม่พบ = 400 แต่โค้ดจริงคืน 404
- comment ของ P9/P10 พูดถึงตาราง `ggwsunprospectinfoattachitem` แต่ entity ที่เขียนจริงคือ `ProspectAttachItem` → `ggwprospectattachitem` (มี migration `sm/src/main/resources/db.migration/20260826_prospect_attach_item_migrate.sql` — ยังไม่ได้เปิดอ่าน)

### 3.11 ความสัมพันธ์ช่องคนของ prospect (สำคัญ ชื่อสับสน)

| ชุดคอลัมน์ใน `ggwprospect` | ความหมายจริง | ใครตั้ง |
|---|---|---|
| `salepersonid/code/name` (ชุด 1) | **ผู้บันทึก** (employee ของ user ที่ login) | `addContact` จาก token · update คงค่าเดิม |
| `employeeid/code/name` | สำเนาของชุด 1 | `syncEmployeeFromSalePerson` `ContactWriteServiceImpl.java:682-686` |
| `sale_personid/code/name` (ชุด 2) | **พนักงานขายเจ้าของ** ลูกค้า | `resolveSalePersonOwnerAndProcedureGroup` จาก `salePersonId` ใน request |
| `sale_groupid/code/name` | ทีมขาย | จาก request หรือทีมแรกของพนักงานขาย |
| `proceduregroupid/code/name` | กลุ่มขั้นตอนที่เลือกตอนสร้าง | request |
| `procedureid/code/name` | ขั้นตอนปัจจุบัน | sync จาก lead (`LeadWriteServiceImpl.syncProspectFromCurrentStep` — ดู 11) |

- ใน DTO ขาออก `salePerson*` = ชุด 2 (เจ้าของ) · `employee*` = ผู้บันทึก — `sm/mapper/ProspectMapper.java:30-32`

---

## 4. Contact Activity (`/api/v1/contact-activities`)

หน้าจอ "การติดต่อ" · อ่านอย่างเดียว · การเพิ่ม/แก้การติดต่ออยู่ที่ LeadController (ส่วน 7)
ชั้นโค้ด: `ContactActivityController` → `ContactActivityFacade` (ส่งผ่าน) → `ContactActivityReadServiceImpl` (`sm/service/impl/ContactActivityReadServiceImpl.java`, 970 บรรทัด)

แนวคิด:
- 1 ผลิตภัณฑ์ (`movementtype`) เลือกได้ทีละตัว · ผลิตภัณฑ์แบ่ง 2 แบบ
  - **Type A (มี workflow)**: มีกฎ `movementtyperule.txtypeto = 'WFS'` · lead เดินผ่าน WFS (workflow step) ทีละกลุ่มขั้นตอน
  - **Type B (ไม่มี workflow)**: ขั้นตอนเก็บใน `leadactivitystatusitem` (lai)
  - ตรวจด้วย `usesWorkflowStep(mvId)` = `COUNT(*) FROM movementtyperulemovementtyperuleitem mtri JOIN movementtyperule mtr ON mtr.id = mtri.movementtyperuleid AND mtr.txtypeto = 'WFS' WHERE mtri.movementtypefromid = :mvId` > 0
- การติดต่อ 1 ครั้ง = 1 แถว `contactactivity` (ca) ผูก lead ด้วย `ca.lead_txno = lead.txno`

### 4.1 C1 `GET /api/v1/contact-activities` — รายการ lead ที่มีการติดต่อ

**request (query, `@ModelAttribute ContactActivityListReqDTO`)** — `sm/model/dto/request/ContactActivityListReqDTO.java`

| param | ชนิด | ค่าเริ่ม | ความหมาย |
|---|---|---|---|
| `movementTypeId` | Long | ผลิตภัณฑ์แรก | ไม่ส่ง/≤0 → `SELECT a.id FROM movementtype a JOIN movementtypetxtypeitem b ON a.id = b.movementtypeid WHERE b.is_createnew = 'Y' AND b.txtype = 'LD' AND a.usagestatus = 'release' AND a.ggwbranchid IN (:branch, 0) ORDER BY a.code LIMIT 1` |
| `groupBy` | string | `lead` | `lead` = 1 แถว/lead · `group` = 1 แถว/(lead × กลุ่มขั้นตอน) |
| `contactName` | string | — | ผู้ติดต่อ ILIKE |
| `employeeName` | string | — | ผู้รับผิดชอบ ILIKE |
| `procedureGroupId` | Long | — | กลุ่มขั้นตอน |
| `procedureId` | Long | — | ขั้นตอน |
| `saleGroupId` | Long | — | ทีมขาย |
| `activeStatus` | string | — | `hot`/`warm`/`cold`/`success`/`sold`/`lost`/`new`/`inactive` |
| `showClosed` | boolean | false | false = lead เปิด · true = lead ปิด |
| `assignDateFrom` / `assignDateTo` | `yyyy-MM-dd` | — | วันที่มอบหมาย (`lead.txdate`) |
| `lastContactFrom` / `lastContactTo` | `yyyy-MM-dd` | — | วันติดต่อล่าสุด |
| `appointmentFrom` / `appointmentTo` | `yyyy-MM-dd` | — | มีนัดในช่วง |
| `leadId` | Long | — | drilldown lead เดียว |
| `sortBy` | string | `lastcontact_desc` | ดูตารางเรียง |
| `pageNo` | int | **0** | **เริ่มที่ 0** (ต่างจาก endpoint อื่นที่เริ่ม 1) · ติดลบ = 0 |
| `pageSize` | int | 20 | ≤0 = 20 · **ไม่มีเพดาน** |
| `permUsername` | — | — | `@JsonIgnore` แต่ `@ModelAttribute` ยัง bind จาก query ได้ · ถ้ามี token จะถูกเขียนทับด้วย username จาก token |

**ขั้นตอน** — `list` `:83-136`

```mermaid
flowchart TD
  A[list] --> B{มี token?}
  B -->|มี| B1[permUsername = userName จาก token]
  B --> C{leadId > 0 drilldown?}
  B1 --> C
  C -->|ใช่| C1{username จาก token ว่าง?}
  C1 -->|ว่าง| F403[403 ไม่มีสิทธิ์ — ระบุตัวผู้ใช้จาก token ไม่ได้]
  C1 -->|มี| C2{lead อยู่บริษัทนี้ และมองเห็น?}
  C2 -->|ไม่| N404[404 ไม่พบ lead: id]
  C2 -->|ใช่| D
  C -->|ไม่| D[mvId = resolveMovementTypeId<br/>usesWf = usesWorkflowStep]
  D --> E{drilldown?}
  E -->|ไม่| E1[ใส่ movementTypeId, usesWorkflowStep,<br/>statusSummary, wfStepSummary]
  E --> G{โหมด}
  E1 --> G
  G -->|drilldown| G1[fetchGroupRows ไม่มีตัวกรอง]
  G -->|groupBy=group| G2[fetchItemsByGroup]
  G -->|groupBy=lead| G3[fetchItems]
  G1 --> M[meta page=pageNo]
  G2 --> M
  G3 --> M
```

**ตัวกรองร่วม** — `appendCommonFilters` `:606-702`
- `permUsername` มีค่า → `PermissionUtil.appendEmployeeScope(sb, p, "ll.id", username)` (กฎ R1–R9 + บริษัท) · **ไม่มี = ไม่กรองบริษัทเลย**
- `contactName`: `EXISTS (ca cn LEFT JOIN leadactivitystatusitem cnl ON cnl.cac_txno = cn.txno WHERE cn.lead_txno = ll.txno AND cn.removestatus <> 'remove' AND COALESCE(NULLIF(cnl.assign_toname,''), cn.salepersonname) ILIKE '%x%')`
- `employeeName`: `ll.employeename ILIKE` หรือ EXISTS WFS ของ lead ที่ `employeename ILIKE`
- `procedureId`: EXISTS lai ของ lead ที่ `procedureid` ตรง หรือ EXISTS item ของ WFS ของ lead ที่ตรง
- `saleGroupId`: `ll.salegroupid = ?`
- `activeStatus`:
  - `hot`/`warm`/`cold` → `ll.lead_status = 'active' AND ll.active_status = ?`
  - `success`/`sold` → `ll.lead_status IN ('sold','success')`
  - `lost` / `new` / `inactive` → ตรงค่า · ค่าอื่น = ไม่กรอง
  - ไม่ส่ง → `showClosed` ? `IN ('sold','success','lost')` : `IN ('new','active','inactive')`
- วันมอบหมาย: `ll.txdate >= / <= CAST(:x AS date)`
- วันติดต่อล่าสุด: `(SELECT MAX(ca.createtime) ... )::date >= / <=`
- วันนัด: `EXISTS schedule aps (lead_txno ตรง, schedule_type = 'appointment', status <> 'cancel', removestatus <> 'remove', appointment_date ในช่วง)`
- ไม่มีการค้นข้อความ (ชื่อลูกค้า/เบอร์) ใน endpoint นี้
- โหมด lead เพิ่ม `procedureGroupId` = EXISTS lai ที่ `proceduregroupid` ตรง (lead เคยผ่านกลุ่มนี้) · โหมด group = กลุ่มของแถวต้องตรง (`wi.gid` หรือ `cg.gid`)

**SQL โหมด `groupBy=lead`** — `fetchItems` `:742-789`
- FROM `lead ll LEFT JOIN ggwprospect pp ON pp.id = ll.prospectid`
- `lc` = ผู้ติดต่อของ CA ล่าสุดของ lead — `LATEST_CONTACT_HANDLER` `:541-549`: `COALESCE(NULLIF(lai.assign_tocode,''), NULLIF(ca.assign_tocode,''), ca.salepersoncode)` (และ name) จาก CA ล่าสุด `ORDER BY ca.createtime DESC, ca.id DESC LIMIT 1`
- `cg` = ขั้นตอนปัจจุบัน
  - Type A: WFS ล่าสุดของ lead (`flow_refdocno = ll.txno AND flow_refdoctype = ll.txtype`, ไม่ถูกลบ, `ORDER BY createtime DESC, id DESC LIMIT 1`) + item ล่าสุดของ WFS (`workflowstepactivitystatusitem ORDER BY detailorderno DESC LIMIT 1`)
  - Type B: lai ล่าสุด (`ORDER BY detailorderno DESC LIMIT 1`) · `wfs_id = 0`
- `gc.group_count` = Type A: จำนวน WFS (ไม่ถูกลบ) ของ lead · Type B: 0 — หน้าเว็บโชว์ปุ่มกางเมื่อ > 1
- `cc` = นับการติดต่อตามช่องทาง (ทั้ง lead) — `CHANNEL_COUNT_COLS` `:472-481`
- WHERE `ll.movementtypeid = :mvId AND ll.removestatus <> 'remove' AND EXISTS(CA ใดก็ได้ของ lead ที่ไม่ถูกลบ รวม 'system')` + ตัวกรอง
- ORDER BY ตามตาราง · `LIMIT :pageSize OFFSET pageNo*pageSize`

**SQL โหมด `groupBy=group` / drilldown** — `buildGroupSql` `:794-839`
- Type B: เหมือนโหมด lead (1 แถว/lead) `ORDER BY ll.id DESC`
- Type A: 1 แถวต่อ "ขั้นตอนปัจจุบัน" ของ lead — `JOIN leadcurrentstepitem lcs ON lcs.leadid = ll.id JOIN workflowstep wfs ON wfs.txno = lcs.ref_txno` · นับช่องทางเฉพาะ CA ที่ `ca.procedureid` = ขั้นตอนล่าสุดของ WFS นั้น (`wfsCountLateral`) · ผู้ติดต่อ = CA ล่าสุดของขั้นตอนนั้น · ไม่มีเงื่อนไข "ต้องมี CA" · `ORDER BY ll.id DESC, wfs.createtime DESC, wfs.id DESC`
- drilldown (`leadId > 0`) ใช้ SQL เดียวกัน + `AND ll.id = :leadId` **ไม่ใส่ตัวกรองใด ๆ** (ตรวจสิทธิ์ไปแล้วก่อนหน้า) · คืนแถวแบบย่อ (`ContactActivityGroupRowResDTO`)

**การนับช่องทาง** (สูตร) — `:472-481`

| ช่อง response | เงื่อนไขบน `LOWER(ca.contact_from)` |
|---|---|
| `note` | `IN ('manual','note')` |
| `line` | `= 'line'` |
| `facebook` | `= 'facebook'` |
| `whatsapp` | `= 'whatsapp'` |
| `email` | `= 'email'` |
| `sms` | `= 'sms'` |
| `call` | `LIKE 'call%'` (รวม call out / call in) |
| `visit` | `= 'visit'` |
| `lastContactDate` | `MAX(ca.createtime)` รูป `yyyy-MM-dd` |

- `'system'` (บันทึกอัตโนมัติ เช่น ส่งต่อ/สร้าง lead) ไม่นับลงช่องใด แต่ทำให้ lead "มีการติดต่อ" ในโหมด lead
- `lastAppointmentDate` = `MAX(schedule.appointment_date)` ของ lead ที่ `schedule_type = 'appointment'`, `status <> 'cancel'`, ไม่ถูกลบ — `LATEST_APPT_COL` `:498-501` (ไม่ดู `appointment_status`)

**การเรียง** — `leadOrderBy` `:729-739` (ใช้เฉพาะโหมด lead)

| `sortBy` | ORDER BY |
|---|---|
| `lastcontact_asc` | `cc.last_contact ASC NULLS LAST, ll.id DESC` |
| `name_asc` / `name_desc` | `ll.prospectname ASC/DESC, ll.id DESC` (ไม่มี collation ไทย ต่างจาก P1) |
| `assigndate_asc` / `assigndate_desc` | `ll.txdate ASC/DESC, ll.id DESC` |
| อื่น (`lastcontact_desc`) | `cc.last_contact DESC NULLS LAST, ll.id DESC` |

**statusSummary** — `fetchStatusSummary` `:422-455` (คิดจาก lead ทั้งผลิตภัณฑ์ ไม่สนตัวกรองอื่น)

```sql
SELECT COUNT(*) total,
  SUM(lead_status='new') new, SUM(lead_status IN ('sold','success')) success,
  SUM(lead_status='lost') lost, SUM(lead_status='inactive') inactive,
  SUM(lead_status='active') active,
  SUM(active AND active_status='hot') hot, ... warm, ... cold
FROM lead ll WHERE ll.movementtypeid = :mvId AND ll.removestatus <> 'remove'
  [+ PermissionUtil.employeeScope("ll.id", username)]
```
(เขียนย่อ · SQL จริงใช้ `CASE WHEN ... THEN 1 ELSE 0 END`) · **ไม่มีเงื่อนไข "มีการติดต่อ"** → ตัวเลขชิปอาจมากกว่าจำนวนแถวในตาราง
- `wfStepSummary` = `leadReadService.getWfStepSummary(mvId, username)` (กลุ่มขั้นตอน + จำนวน lead ต่อกลุ่ม — ดู 11)

**response** `ContactActivityListResDTO` (`@JsonInclude NON_NULL`)

```json
{ "movementTypeId": 1, "usesWorkflowStep": true,
  "statusSummary": { "total":0, "newCount":0, "success":0, "lost":0, "inactive":0,
                     "active": { "total":0, "hot":0, "warm":0, "cold":0 } },
  "wfStepSummary": [ ],
  "items": [ ],
  "meta": { "page": 0, "perPage": 20, "total": 0, "totalPages": 0 } }
```

- แถวปกติ (`ContactActivityListItemResDTO`): `leadId, txNo, wfsId, wfsTxNo, wfsStatus, lastContactDate, lastAppointmentDate, contactCode, contactName, contactAvatar, prospectId, prospectCode, prospectName, prospectTel, prospectAvatar, leadDemand, procedureGroupId, procedureGroupName, procedureId, procedureName, note, line, facebook, whatsapp, email, sms, call, visit, groupCount, assignDate, activeStatus, leadStatus` — map ที่ `mapItem` `:904-942` (วันที่ใช้ `SimpleDateFormat("yyyy-MM-dd", Locale.US)` กันปี พ.ศ.)
- แถว drilldown (`ContactActivityGroupRowResDTO`): `leadId, wfsId, wfsTxNo, wfsStatus, lastContactDate, contactCode, contactName, contactAvatar, procedureGroupId/Name, procedureId/Name, note..visit`
- `meta` อยู่ใน `result.meta` (ไม่ใช่ระดับบน) · `meta.page` = pageNo (0-based)

**error**: drilldown ไม่มี token 403 · lead ไม่พบ/คนละบริษัท/มองไม่เห็น 404 · SQL error 500

### 4.2 C3 `GET /api/v1/contact-activities/{leadId}` — รายละเอียดการติดต่อของ lead (SM-15)

**request**: path `leadId` · query `@ModelAttribute ContactHistoryFilterReqDTO` (`procedureGroupId`, `procedureId`, `employeeId`, `channels` = csv) · header `Authorization` (ไม่บังคับที่ binding)

**ขั้นตอน** — `detail` `:140-145` → `detailInternal` `:236-336`
1. `requireUsername`: ไม่มี token / token เสีย / ไม่มี userName → 403 "ไม่มีสิทธิ์ — ระบุตัวผู้ใช้จาก token ไม่ได้"
2. `leadRepository.findByIdForCurrentBranch(leadId)` + `PermissionUtil.isLeadVisibleTo` ไม่ผ่าน → 404 "ไม่พบ lead: <id>" (ไม่บอกว่ามีอยู่จริงหรือไม่)
3. `leadReadService.getLead(leadId)` (ใช้ซ้ำ ไม่บังคับเลือกกลุ่ม) → คัดลง DTO
4. ประวัติการติดต่อ `fetchContactHistory` — `sm/service/impl/LeadReadServiceImpl.java:2159-2256`
   - `SELECT ... FROM contactactivity ca LEFT JOIN LATERAL (lai แถวแรกของ cac_txno = ca.txno AND leadid = :leadId) LEFT JOIN activitystep ast ON ast.id = ca.procedureid WHERE ca.lead_txno = :txNo ORDER BY ca.createtime DESC`
   - **ไม่กรอง `ca.removestatus`** ในประวัติ (ต่างจาก list ที่กรอง) (ยังไม่ยืนยันว่าตั้งใจ)
   - `employee` (ผู้รับผิดชอบ) = `COALESCE(NULLIF(lai.assign_to*,..), NULLIF(ca.assign_to*,..), ca.saleperson*)` · `attachFile = ""`
   - `recorder` (ผู้บันทึก) = `ca.createbycode/createbyname` · ว่าง = ใช้ค่า employee
   - `type` = `deriveActivityType` `:2146-2157`: channel `system` → เนื้อหาขึ้นต้น "ส่งต่อ" = `forward` · "ส่งกลับ"/"ส่งคืน" = `return` · "สร้าง Lead" = `create` · อื่น = `system` · ช่องทางอื่น = ชื่อช่องทาง
   - `fromOtherStep` = CA ไม่ใช่ system **และ** `createbycode ≠ assign_tocode` (ทั้งคู่ไม่ว่าง) **และ** ผู้บันทึกเคยเป็น employee ของ WFS ใด ๆ ของ lead
   - `sla` = `activitystep.sla` ของขั้นตอน (0 ถ้าไม่มี)
   - `changeDate` = `createtime` รูป `yyyy-MM-dd'T'HH:mm:ss` · `workRecordDate` = `work_record_date` รูปเดียวกัน
   - **สูตร `slaActual`** — `computeSlaActual` `:2261-2270`: list เรียงใหม่→เก่า · แถว i=0 (ล่าสุด) = `DAYS.between(วันที่ของแถวนี้, วันนี้)` · แถว i>0 = `DAYS.between(วันที่ของแถวนี้, วันที่ของแถว i-1)` · ติดลบ = 0 · วันที่ parse ไม่ได้ = 0 (นับเป็นวันปฏิทิน ไม่ตัดวันหยุด)
5. นัด/งาน `populateSchedules` — `LeadReadServiceImpl.java:2435-2515`
   - `SELECT ... FROM schedule s WHERE s.lead_txno = :txNo AND s.status <> 'cancel' AND s.removestatus <> 'remove'` และซ่อนที่จบแล้ว: appointment ที่ `appointment_status IN ('success','cancel')` · task ที่ `task_status IN ('success','cancel')`
   - `workflowstepid` = `(SELECT wfs.id FROM workflowstep wfs WHERE wfs.txno = s.workflowstep ORDER BY id DESC LIMIT 1)`
   - ชื่อกลุ่ม/ขั้นตอน = ค่าใน schedule · ว่าง → ใช้ lai ล่าสุดของ lead
   - `ORDER BY s.appointment_date DESC, s.appointment_time DESC, s.id`
   - appointment → `AppointmentDTO {id, subject, detail, date, time, status, allDay, taskAssigneeId/Code/Name, procedureGroupName, procedureName, workflowStepId}`
   - task → `TaskDTO {id, subject, description, date, time, status, completed (= status 'success'), allDay, taskAssignee*, procedureGroupName, procedureName, workflowStepId}`
6. ประกอบ response
   - `lastContactDate` / `lastContactEmployee` = แถวแรกของประวัติ (ก่อนใช้ตัวกรอง popup)
   - `contactHistoryList` = ผลหลัง `ContactHistoryFilterUtil.apply` — `sm/util/ContactHistoryFilterUtil.java:24-61`: กรองในหน่วยความจำ `procedureGroupId`, `procedureId`, `employeeId` (ค่า ≤0 = ไม่กรอง) · `channels` csv ตัวเล็ก ตัด `all` / `ทั้งหมด` · `manual` = `note`
   - `lastAppointmentDate` = นัดแรกใน list (ล่าสุด) · **นัดที่จบแล้วไม่นับ** (ต่างจาก C1 ที่นับ MAX รวมที่จบแล้ว)
   - `employee` = `lead.employee*` · `salePerson` = `lead.assign_to` · `saleGroup` = ทีมของ lead
   - `prospect` = `{id, code, name, tel, phoneCountryCode, avatar, firstContactDate (= prospect.contact_date), districtName, provinceName, salePersonId/Code/Name, employeeId/Code/Name, procedureGroupId/Code/Name}`

**response** `ContactActivityDetailResDTO`: `leadId, txNo, activeStatus, leadStatus, leadDemand, scopeWfsId (null), prospect{...}, saleGroup{id,code,name}, salePerson{...}, employee{...}, lastAppointmentDate, contactHistoryList[], lastContactDate, lastContactEmployee, appointmentList[], taskList[]`

### 4.3 C2 `GET /api/v1/contact-activities/wfs/{wfsId}` — รายละเอียดเฉพาะขั้นตอน (SM-17)

- ต้องประกาศก่อน `/{leadId}` (comment ใน controller)
- `detailByWfs` `:147-155`
  1. `requireUsername` (403 เหมือน C3)
  2. `leadIdByWfsId` `:343-354`: `SELECT ll.id FROM workflowstep w JOIN lead ll ON ll.txno = w.flow_refdocno AND ll.txtype = w.flow_refdoctype WHERE w.id = :wfsId` + `BranchScope` ทั้ง ll และ w · `ORDER BY ll.id LIMIT 1` · ไม่เจอ → 404 "WFS not found: id=<id>"
  3. lead ต้องมองเห็น ไม่งั้น 404 ข้อความเดียวกัน
  4. `detailInternal(lead, wfsId, filter)` แบบ scoped:
     - `employee` = `workflowstep.employeeid/code/name` ของ WFS นั้น
     - ประวัติ = เฉพาะ CA ที่ `txno` อยู่ใน `SELECT cac_txno FROM workflowstepactivitystatusitem WHERE workflowstepid = :wfsId AND cac_txno <> ''`
     - นัด/งาน = เฉพาะที่ `workflowStepId = wfsId`
     - `scopeWfsId = wfsId`

### 4.4 ช่องทางการติดต่อ (`ca.contact_from`) และประเภท

- ค่าที่เห็นในโค้ด: `manual`/`note`, `line`, `facebook`, `whatsapp`, `email`, `sms`, `call`, `call_out`, `call_in` (หรือ `Call out`/`call in`), `visit`, `system` — `ContactActivityReadServiceImpl.java:468-481` (comment ระบุค่าจริงในฐาน)
- enum `ContactType` (รหัสเก่า): `O` Call Out · `I` Call In · `MI` Mail In · `MO` Mail Out · `FB` Facebook · `L` Line · `V` ออกไปพบลูกค้า · `WI` ลูกค้าเข้ามาออฟฟิศ · `A` Agent — ไม่พบว่าใช้ใน 3 endpoint นี้
- ผลการติดต่อ: `ContactSuccessStatus` `yes`/`no` (ค่าเริ่ม no) · ความสนใจ `ContactInterestStatus` `N/A`/`A`/`P` (ค่าเริ่ม N/A) — ใช้ตอนบันทึกการติดต่อ (ส่วน 7 / เอกสาร 11)

## 5. Schedule (`/api/v1/schedules`) — ปฏิทินงาน: นัดหมาย + งาน

ชั้นโค้ด: `ScheduleController` → `ScheduleFacade` (`sm/facade/ScheduleFacade.java`, กำหนด transaction) → `ScheduleServiceImpl` (`sm/service/impl/ScheduleServiceImpl.java`, 720 บรรทัด) → `ScheduleRepository` + JdbcTemplate

แนวคิด:
- ตาราง `schedule` (ค่าคงที่ `DB_PG.SCHEDULE`) · เดิมใช้ `ggwschedule` ย้ายมาตาม `sm/src/main/resources/db.migration/20260727_schedule_switch_from_ggwschedule.sql` (comment บางที่ในโค้ดยังเรียก ggwschedule)
- 1 แถว = นัดหมาย (`schedule_type = 'appointment'`) หรือ งาน (`'task'`)
- ทุกแถวผูก lead ด้วย `schedule.lead_txno = lead.txno` · ไม่มีนัด/งานที่ไม่ผูก lead จาก endpoint นี้
- สถานะมี 3 ชั้น:
  - `status` (ของ BaseTS) = `new1` ตอนสร้าง · `cancel` = ซ่อน · **ใน sm ไม่พบโค้ดที่ตั้ง `schedule.status = 'cancel'`** (มีแต่ `setStatus(Status.NEW)` ที่ `ScheduleServiceImpl.java:202` และ `LeadWriteServiceImpl.java:267`) · ตัวกรอง `status <> 'cancel'` จึงมีผลกับข้อมูลเก่า/ระบบอื่นเท่านั้น (ยังไม่ยืนยัน) · ไม่มี endpoint ยกเลิกนัดแยก (ดูส่วน 7)
  - `appointment_status` (นัด) = ข้อความอิสระ · ค่าที่ระบบนับ: `scheduled` (ค่าเริ่ม), `re-schedule`, `success`, `cancel`
  - `task_status` (งาน) = enum `TaskStatus`: `doing` (ค่าเริ่ม), `success`, `cancel`
- **ไม่มี** การเตือนล่วงหน้า (reminder) · ไม่มีนัดซ้ำ (recurrence) · ไม่มีการคำนวณ "เลยกำหนด" (ค้นทั้ง sm แล้วไม่พบคำว่า reminder / recurr / remind / overdue)
- `startdate` / `duedate` / `enddate` = **วันที่สร้าง** ทั้งหมด (ไม่ใช่ช่วงเวลาของนัด) — `ScheduleServiceImpl.java:198-201`
- วันเวลาของนัด/งานจริง = `appointment_date` (date) + `appointment_time` (time) + `all_day` (`'Y'`/`'N'` ผ่าน `BooleanYNConverter`)

### 5.1 S1 `POST /api/v1/schedules` — สร้างนัด/งาน

**request** — `@Valid @RequestBody ScheduleReqDTO` · header `Authorization` (ไม่บังคับที่ binding แต่ service บังคับ) — `sm/controller/ScheduleController.java:45-53` → 201

| ช่อง | ชนิด | กฎ | หมายเหตุ |
|---|---|---|---|
| `leadId` | long | `@NotNull @Positive` | ไม่ส่ง = 0 → 400 |
| `procedureGroupId` | Long | — | **บังคับเมื่อ lead มี WFS ที่ทำงานอยู่** (ตรวจใน service) |
| `subject` | string | `@NotNull @NotBlank` | เก็บใน `topic` |
| `detail` | string | `@NotNull @NotBlank` | |
| `date` | string `yyyy-MM-dd` | — | ว่าง = วันนี้ · รูปผิด → `DateTimeParseException` → 500 (ยังไม่ยืนยัน) |
| `time` | string `HH:mm` | — | ว่าง = เวลาตอนนี้ · formatter `HH:mm` (`sm/config/ApplicationConfig.java:76-80`) · ส่ง `HH:mm:ss` = parse ไม่ได้ |
| `type` | enum | `@NotNull` | `APPOINTMENT` / `TASK` (Jackson ปกติแยกตัวพิมพ์ — ส่งตัวเล็กน่าจะ 400 · ยังไม่ยืนยัน) |
| `remark` | string | — | null = `""` |
| `status` | string | — | นัด: ข้อความอิสระ ว่าง = `scheduled` · งาน: `TaskStatus.fromString` ไม่รู้จัก = `doing` |
| `allDay` | Boolean | — | null = false |
| `taskAssigneeId` | Long | — | ผู้รับผิดชอบ (employee id) |

- ไม่มีเพดานความยาวข้อความ (`@Size`) ใน DTO · ความยาวจริงถูกจำกัดด้วยคอลัมน์ในฐาน (ยังไม่ยืนยันขนาด)

**ขั้นตอน** — `ScheduleServiceImpl.create` `:168-376`

```mermaid
flowchart TD
  A[create] --> T{มี token?}
  T -->|ไม่| E401[401 ต้องเข้าสู่ระบบก่อน]
  T --> U[userId/userName จาก token]
  U --> L[lead = leadReadService.getById<br/>ไม่ใช่บริษัทนี้ = 400 Data notfound lead]
  L --> MT[movementtype code SCD-01<br/>ไม่พบ = 400 Data notfount movementtype]
  MT --> B[สร้างแถว: ค่าเริ่ม + สถานะตามชนิด + ผู้รับผิดชอบ + บริษัทจาก lead]
  B --> W{lead มี WFS status wait/wait_rework?}
  W -->|มี Type A| G{procedureGroupId > 0?}
  G -->|ไม่| E1[400 ต้องระบุ procedureGroupId]
  G -->|ใช่| S[หา WFS ที่ทำงานของกลุ่มนั้น]
  S -->|ไม่พบ| E2[400 กลุ่มที่ระบุไม่มีขั้นตอน workflow ที่ทำงานอยู่]
  S --> P1{ผู้เรียก = ผู้รับผิดชอบขั้นตอน<br/>หรือทำแทน?}
  W -->|ไม่มี Type B| P2{ผู้เรียก = ผู้รับผิดชอบ lead<br/>หรือทำแทน?}
  P1 -->|ไม่| V{มองเห็น lead?}
  P2 -->|ไม่| V
  V -->|ไม่| E3[400 ไม่มีสิทธิ์เข้าถึงงานนี้]
  V -->|ใช่| SUP{มีสิทธิ์ CRM_Schedule_Create_Sup?}
  SUP -->|ไม่| E4[400 คุณไม่ใช่ผู้รับผิดชอบ...]
  SUP -->|ใช่| OK
  P1 -->|ใช่| OK[ผูก WFS / ขั้นตอน]
  P2 -->|ใช่| OK2[ใช้ขั้นตอนล่าสุดจาก lai]
  OK --> SAVE[save → 201]
  OK2 --> SAVE
```

รายละเอียด:
1. ไม่มี token → `UnauthorizedException` "ต้องเข้าสู่ระบบก่อน (ไม่พบ token) — เพิ่มนัดหมาย/งานไม่ได้" → 401 — `:175-177` (แต่ถ้าเปิด enforce interceptor จะตอบ 403 ก่อน)
2. `lead = leadReadService.getById(leadId)` — `sm/service/impl/LeadReadServiceImpl.java:150-156`: `findById` + `BranchScope.allows` ไม่ผ่าน → `ValidatorException("Data notfound lead:<id>")` **400** · ไม่ตรวจ `removestatus` ของ lead (สร้างนัดให้ lead ที่ถูกลบได้ — ยังไม่ยืนยัน)
3. `movementTypeRepository.findByCode("SCD-01")` ไม่พบ → 400 "Data notfount movementtype" (สะกดผิดในโค้ด)
4. ตั้งค่าแถว — `:189-269`
   - `lead_txno`, `topic`, `detail`, `schedule_type` = ชื่อ enum ตัวเล็ก, `appointment_date/time`, `createtime = txdate = startdate = duedate = enddate = ตอนนี้`, `status = NEW`, `txtype = 'SCD'`
   - งาน: `task_status` = ค่าที่ส่ง (default `doing`) · `appointment_status = ''`
   - นัด: `appointment_status` = ค่าที่ส่ง trim (default `scheduled`) · `task_status = doing`
   - `prospectid/code/name` และ `ggwbranchid/code/name` คัดจาก lead
   - `movementtype*` = SCD-01
   - `id = genid("schedule")` · `txno = SCD:M00-<yyyy-MMdd-HHmmss>-<สุ่ม>`
   - `createby = createbyid = userId` · `createbycode = ''` · `createbyname = userName`
   - `assign_to* = 0/''` (ไม่ใช้แล้ว) · `document_category* = 0/''` · ref/owner/destination = `''`
   - ผู้รับผิดชอบ: `taskAssigneeId > 0` → `SELECT id, code, name FROM employeeemployee WHERE id = ? AND removestatus <> 'remove'` (**ไม่กรองบริษัท**) · ไม่พบ = log warn แล้วเว้นว่าง (ไม่ error) — `:241-260`
5. Type A (มี WFS ทำงาน) — `:274-333`
   - นับ: `SELECT COUNT(*) FROM workflowstep WHERE flow_refdocno = :leadTxNo AND flow_refdoctype = :leadTxType AND status IN ('wait','wait_rework') AND removestatus <> 'remove'`
   - หา WFS ของกลุ่ม: `workflowstep ws JOIN workflowstepactivitystatusitem wsi ON wsi.workflowstepid = ws.id AND wsi.detailorderno = MAX ของ WFS นั้น WHERE ... AND wsi.proceduregroupid = :groupId ORDER BY ws.id DESC LIMIT 1`
   - สิทธิ์ขั้น 1: `PermissionUtil.isStepResponsible(username, ws.employeeid)` — `sm/util/PermissionUtil.java:634-652`: system user ผ่าน · employee ของผู้เรียก (`SELECT id FROM employeeemployee WHERE username = ? AND removestatus <> 'remove' ORDER BY id LIMIT 1` `:544-546`) = ผู้รับผิดชอบ หรือทำแทนในวันนี้
   - ไม่ผ่าน → ขั้น 2 (หัวหน้าทำแทน): ต้อง `isLeadVisibleTo` และมีรหัส `CRM_Schedule_Create_Sup` · ไม่ผ่านโยน `ValidatorException` (**400 ไม่ใช่ 403**)
   - ผูก: `workflowstep = ws.txno` · `flow_refdoctype = 'WFS'` · `flow_refdocno = ws.txno` · `activitystep*` / `activitygroup*` = item ล่าสุดของ WFS
6. Type B (ไม่มี WFS ทำงาน) — `:334-371`
   - สิทธิ์ขั้น 1: `PermissionUtil.isLeadResponsible(username, leadId, lead.employeeid)` `:662-686`: ตรงกับ `lead.employeeid` หรือทำแทน หรืออยู่ใน `leadresponsibleitem` (`res_employeeid`) หรือทำแทนคนในนั้น
   - ไม่ผ่าน → ขั้น 2 เหมือน Type A (ข้อความ "คุณไม่ใช่ผู้รับผิดชอบงานนี้ และไม่มีสิทธิ์หัวหน้าสำหรับการกระทำนี้")
   - ขั้นตอน = lai ล่าสุด (`SELECT ... FROM leadactivitystatusitem WHERE leadid = ? ORDER BY detailorderno DESC LIMIT 1`) · `flow_refdoc*` ว่าง
7. `scheduleRepository.save` — **ไม่สร้างการติดต่อ (CA) อัตโนมัติตอนสร้าง** และไม่ส่ง noti

**response 201** `ScheduleCreatedResDTO {id, txNo, leadTxNo, topic, scheduleType, appointmentDate, appointmentTime}` — `ScheduleFacade.java:28-43`

### 5.2 S2 `GET /api/v1/schedules` — รายการ / บอร์ด / ปฏิทิน

**request (query, `@ModelAttribute ScheduleListReqDTO`)**

| param | ค่าเริ่ม | ความหมาย |
|---|---|---|
| `viewMode` | `list` | `list` · `board` · `day` · `week` · `month` · `year` |
| `page` | 1 | `list`/`board` · <1 = 1 |
| `perPage` | 20 | `list`: <1 = 20 · เพดาน 100 · `board`: <1 = 10 · เพดาน 100 |
| `type` | — | `appointment` / `task` (ตัวเล็กก่อนเทียบ) |
| `dateFrom` / `dateTo` | — | `appointment_date` ช่วง (รวมปลาย) |
| `date` | — | ใช้กับ `viewMode=day` → ตั้ง from = to = date |
| `search` | — | ค้นบางส่วน ไม่สนตัวพิมพ์ |
| `sort` | `date_desc` | ดูตาราง |
| `leadId` | — | `ll.id = ?` |
| `movementTypeId` | — | ผลิตภัณฑ์ของ lead |
| `serviceId` | — | ทีมขายของ lead (`ll.salegroupid`) |
| `activityGroupId` | — | `s.activitygroupid` |
| `taskAssigneeId` | — | ผู้รับผิดชอบ |
| `appointmentStatus` | — | หลายค่า (ซ้ำ key หรือ comma) |
| `taskStatus` | — | หลายค่า |

**WHERE ร่วม** — `list` `:378-463`
- ฐาน: `s.status <> 'cancel' AND s.removestatus <> 'remove'`
- `type` → `s.schedule_type = :type`
- วันที่ → `s.appointment_date >= / <= CAST(:x AS date)`
- `leadId` / `movementTypeId` / `serviceId` → `ll.id` / `ll.movementtypeid` / `ll.salegroupid`
- `activityGroupId` → `s.activitygroupid`
- `taskAssigneeId` → `COALESCE(NULLIF(s.task_assigneeid, 0), ll.assign_toid) = ?` (แถวเก่าใช้พนักงานขายของ lead)
- `search` → `%x%` ILIKE บน `s.topic`, `s.prospectname`, `s.detail`, `s.txno`, `s.lead_txno`, ชื่อผู้รับผิดชอบ (`task_assigneename` → `assign_toname` → `ll.assign_toname`), `ll.movementtypename`, `ll.salegroupname` · ไม่ escape `%` `_`
- `appointmentStatus` → `(s.schedule_type <> 'appointment' OR LOWER(s.appointment_status) IN (...))` (ไม่กระทบงาน) · ค่าแยก comma + trim + ตัวเล็ก (`normalizeStatuses` `:688-695`)
- `taskStatus` → `(s.schedule_type <> 'task' OR LOWER(s.task_status) IN (...))`
- มี token → `PermissionUtil.appendEmployeeScope(where, params, "ll.id", username)` (กฎมองเห็น lead R1–R9 + บริษัทของ lead) · **ไม่มี token = ไม่กรองบริษัทเลย** และไม่มี `BranchScope` ของ `s` เอง
- FROM `schedule s LEFT JOIN lead ll ON ll.txno = s.lead_txno` (+ `LEFT JOIN ggwprospect pp ON pp.id = s.prospectid` เมื่อต้องการรูป)
  - เพราะเป็น LEFT JOIN แต่ scope อ้าง `ll.id` → นัดที่หา lead ไม่เจอจะตกไป (ยังไม่ยืนยันพฤติกรรม `IN` กับ null)

**แยกตาม viewMode**

| viewMode | ผล | แบ่งหน้า | เรียง |
|---|---|---|---|
| `day` / `week` / `month` | `result.items` = รายการแบน (ไม่มีรูป) · หน้าเว็บจัดกลุ่มตามวันเอง | ไม่แบ่ง | `appointment_date, appointment_time, id` |
| `year` | `result.marks` = วันที่ที่มีนัด/งาน (DISTINCT) | ไม่แบ่ง | วันที่ |
| `board` | `result.appointment[]` และ `result.task[]` = กลุ่มตามสถานะดิบ (เรียงตามที่เจอครั้งแรก) แต่ละกลุ่ม `{status, count, items (ตัดหน้า), meta}` + `result.summary` | ตัดหน้าในหน่วยความจำต่อกลุ่ม (page เดียวคุมทุกกลุ่ม) | ตาม `sort` |
| `list` (ค่าเริ่ม) | `result.list.appointment {items, meta}` และ `result.list.task {items, meta}` + `result.summary` | SQL `LIMIT/OFFSET` แยกต่อชนิด | ตาม `sort` |

- `week`/`month` ไม่คำนวณช่วงวันเอง — หน้าเว็บต้องส่ง `dateFrom`/`dateTo` · ไม่ส่ง = ได้ทุกแถว (ไม่มีเพดาน)
- `board` ดึง **ทุกแถว** ที่ผ่าน WHERE มาไว้ในหน่วยความจำก่อนตัดหน้า — `:503-523`
- การตัดหน้าของ board — `groupByStatus` `:697-719`: `from = min((page-1)*perPage, total)` · `to = min(from+perPage, total)` · `totalPages = ceil(total/perPage)`

**การเรียง** — `resolveOrderBy` `:671-682`

| `sort` | ORDER BY |
|---|---|
| ว่าง / `date_desc` / ค่าอื่น | `s.appointment_date DESC, s.appointment_time DESC, s.id DESC` |
| `date_asc` | `ASC, ASC, s.id ASC` |
| `order_asc` / `order_desc` | `s.id ASC` / `s.id DESC` (ลำดับที่บันทึก) |
| `status` | `COALESCE(NULLIF(s.appointment_status,''), s.task_status) ASC, s.appointment_date DESC` |

- comment ใน DTO บอกค่า `latest`/`oldest` แต่โค้ดไม่รู้จัก → ตกเป็นค่าเริ่ม

**summary** — `buildSummary` `:639-661`
- นับด้วย WHERE เดียวกันทั้งหมด (รวมตัวกรองสถานะ) แยกต่อชนิด `GROUP BY LOWER(status)`
- seed ค่า 0 ครบ: นัด `scheduled`, `re-schedule`, `success`, `cancel` · งาน `doing`, `success`, `cancel`
- สถานะอื่นที่ไม่อยู่ใน seed (เช่นข้อความอิสระ) **ไม่ถูกนับ**

**แถวข้อมูล** `ScheduleListItemResDTO` — `mapRow` `:100-135`

| ช่อง | มาจาก |
|---|---|
| `id`, `txNo`, `topic`, `detail` | ตรงคอลัมน์ |
| `appointmentDate`, `appointmentTime` | `LocalDate` / `LocalTime` |
| `allDay` | `all_day = 'Y'` |
| `createTime` | `LocalDateTime` |
| `scheduleType` | `schedule_type` |
| `status` | งาน = `task_status` · นัด = `appointment_status` |
| `prospectName` | `s.prospectname` |
| `prospectImage` | `pp.attachfile` + domain (เฉพาะ list/board) |
| `taskAssigneeId/Name/Code` | `COALESCE(NULLIF(task_assignee*, 0/''), assign_to*)` |
| `leadTxNo`, `leadId` | |
| `activityGroupId`, `activityGroupName`, `activityStepName` | snapshot ในแถว |
| `movementTypeId`, `movementTypeName` | ของ lead |
| `serviceId`, `serviceName` | ทีมขายของ lead |

- `result` ใช้ `@JsonInclude(NON_NULL)` → ช่องที่ไม่เกี่ยวกับ viewMode จะไม่ออก

### 5.3 S3 `PATCH /api/v1/schedules/{id}` — แก้บางส่วน / ลากบอร์ด

**request** — `@RequestBody SchedulePatchReqDTO` (**ไม่มี `@Valid`** → `@NotNull @Positive id` ใน body ไม่ถูกตรวจ · ใช้ id จาก path) — `ScheduleController.java:75-84`

| ช่อง | ผล |
|---|---|
| `subject` | ไม่ null = แทน `topic` (ส่ง `""` = ล้าง) |
| `detail` | ไม่ null = แทน |
| `remark` | ไม่ null = แทน |
| `date` | ไม่ว่าง = parse `yyyy-MM-dd` |
| `time` | ไม่ว่าง = parse `HH:mm` |
| `status` | ไม่ว่าง = เปลี่ยนสถานะตามชนิดของแถว |
| `allDay` | ไม่ null = แทน |
| `taskAssigneeId` | > 0 = หา employee แล้วเขียนทับ · ไม่พบ = คงค่าเดิม |

**ขั้นตอน** — `update` `:544-615`
1. `findByIdForCurrentBranch(id)` (`SELECT s FROM Schedule s WHERE s.id = :id AND s.ggwBranchId = :branch` — `sm/repository/postgres/ScheduleRepository.java:21-27`) ไม่เจอ → `ValidatorException("Data notfound scheduleId:<id>")` **400**
2. **ไม่ตรวจ** ผู้รับผิดชอบ / การมองเห็น lead / สถานะ `removestatus` · ใครมี `CRM_Schedule_Edit` แก้ได้ทุกแถวในบริษัท
3. ใส่ค่าที่ส่งมา
4. สถานะ:
   - ค่าเดิมเป็น `cancel` หรือ `success` → 400 "ไม่สามารถเปลี่ยนสถานะได้ — รายการถูกยกเลิก/สำเร็จแล้ว" (ล็อกปลายทาง)
   - งาน: `TaskStatus.fromString` (ไม่รู้จัก = ไม่เปลี่ยน แต่ไม่ error)
   - นัด: ข้อความอิสระ trim (ไม่ตรวจรายการค่า)
   - ส่งค่าเดิมซ้ำ (เช่น `doing` → `doing`) ทำได้ ไม่ error
   - การแก้ช่องอื่น (ไม่ส่ง status) ทำได้แม้แถวจบแล้ว
5. `save`
6. ถ้าเพิ่งกลายเป็น `success` หรือ `cancel` → `leadWriteService.createScheduleCloseActivity` — `sm/service/impl/LeadWriteServiceImpl.java:1188-1205` → บันทึกการติดต่ออัตโนมัติ:
   - หา lead ด้วย `lead_txno` ในบริษัท · ไม่พบ = log แล้วข้าม
   - `content` = `"ยกเลิกงาน: "` / `"ยกเลิกนัดหมาย: "` / `"งานสำเร็จ: "` / `"นัดหมายสำเร็จ: "` + หัวข้อ
   - `contact_from = 'system'` · movementtype `CAC-01` · id = genid · txno `CAC:M01-...`
   - `scheduletxno`, `flow_refdoc*` = ของ schedule · `saleperson*` = `lead.assign_to*` · `assign_to*` = ผู้รับผิดชอบของ schedule · `procedure*` = ขั้นตอนของ schedule · บริษัท = ของ lead
   - ตั้งใจเป็น best-effort: `try { ... } catch (Exception e) { log.error(...) }` ครอบตั้งแต่สร้าง CA จนผูก WFS — `createAutoContactActivity` `:1255-1316` · แต่ทั้งหมดอยู่ใน transaction เดียวกับการแก้ schedule ถ้า exception มาจาก repository/JPA transaction อาจถูกตั้ง rollback-only แล้ว commit ล้มทั้งก้อน (ยังไม่ยืนยัน)
   - ผูก CA กับ WFS (`linkCaToWfs` สร้างแถว `workflowstepactivitystatusitem`) เมื่อขั้นตอนใน schedule ยังตรงกับขั้นตอนล่าสุดของ WFS · ไม่ตรง / ไม่พบ WFS = log ข้าม
7. response 200 `result: null` — ไม่มี version / optimistic lock

```mermaid
stateDiagram-v2
  direction LR
  state "นัดหมาย (appointment_status)" as A {
    [*] --> scheduled: สร้าง (ค่าเริ่ม)
    scheduled --> re_schedule: PATCH status
    re_schedule --> scheduled: PATCH status
    scheduled --> success: PATCH (สร้าง CA นัดหมายสำเร็จ)
    scheduled --> cancel: PATCH (สร้าง CA ยกเลิกนัดหมาย)
    re_schedule --> success
    re_schedule --> cancel
    success --> [*]: ล็อก
    cancel --> [*]: ล็อก
  }
  state "งาน (task_status)" as T {
    [*] --> doing: สร้าง (ค่าเริ่ม)
    doing --> success: PATCH (สร้าง CA งานสำเร็จ)
    doing --> cancel: PATCH (สร้าง CA ยกเลิกงาน)
    success --> [*]: ล็อก
    cancel --> [*]: ล็อก
  }
```
(ชื่อ `re-schedule` เขียนเป็น `re_schedule` ในแผนภาพเพราะ mermaid ไม่รับ `-` · นัดรับข้อความใดก็ได้ ไม่จำกัดแค่ 4 ค่านี้)

### 5.4 นัด/งานที่ "แสดง" ในแต่ละที่ ไม่เหมือนกัน

| ที่ | ซ่อน `status='cancel'` | ซ่อน `removestatus='remove'` | ซ่อนนัด/งานที่ `success`/`cancel` | กรองบริษัท |
|---|---|---|---|---|
| S2 list/board/calendar | ✔ | ✔ | ✘ (โชว์ทั้งหมด ใช้ตัวกรองสถานะเอง) | ผ่านกฎมองเห็น lead (เมื่อมี token) |
| C3/C2 รายละเอียด lead | ✔ | ✔ | ✔ | ผ่าน lead |
| C1 `lastAppointmentDate` | ✔ | ✔ | ✘ | ผ่าน lead |
| D2 / D3 (Sales) | ✘ | ✔ | ✘ | `BranchScope` ของ `ss` + กฎมองเห็น |

---

## 6. Sales (`/api/v1/sales`) — แดชบอร์ดพนักงานขาย

ชั้นโค้ด: `SalesController` → `SalesReadServiceImpl` / `SalesScheduleServiceImpl` / `SalesScheduleDateServiceImpl` → `SalesRepository` (`sm/repository/postgres/SalesRepository.java`, NamedParameterJdbcTemplate) · ทุก service `@Transactional(readOnly = true)`
- ทุกเส้นอ่าน username จาก token (ถ้ามี) แล้วใช้ `PermissionUtil.appendEmployeeScope(..., "ll.id", username)` · ไม่มี token = ไม่มี scope

### 6.1 D1 `GET /api/v1/sales` — สรุป lead ใหม่ + สถิติ

**request (query)** — `sm/controller/SalesController.java:29-54`

| param | ค่าเริ่ม | หมายเหตุ |
|---|---|---|
| `page` | 1 | ไม่ตรวจ · <1 = offset ติดลบ → SQL error (ยังไม่ยืนยัน) |
| `perPage` | 20 | ไม่มีเพดาน · **0 = หารศูนย์**: `(double) total / 0` = Infinity → `(int)` = `Integer.MAX_VALUE` ใน `totalPages` (ไม่ throw) และ SQL `LIMIT 0` |
| `movementTypeCode` | — | รหัสผลิตภัณฑ์ (`ll.movementtypecode`) |
| `filterType` | `"0"` | 0–5 · ดูตาราง |
| `startDate` / `endDate` | — | ISO date · ใช้เมื่อ `filterType=5` |

**ช่วงวันที่** — `SalesReadServiceImpl.getDashboard` `sm/service/impl/SalesReadServiceImpl.java:34-75` (enum `DateFilterType`)

| filterType | ชื่อ | start | end |
|---|---|---|---|
| 0 | ALL | — | — |
| 1 | CURRENT_MONTH | วันที่ 1 ของเดือนนี้ | วันสุดท้ายของเดือนนี้ |
| 2 | LAST_MONTH | วันที่ 1 ของเดือนก่อน | วันสุดท้ายของเดือนก่อน |
| 3 | CURRENT_YEAR | 1 ม.ค. ปีนี้ | 31 ธ.ค. ปีนี้ |
| 4 | LAST_YEAR | 1 ม.ค. ปีก่อน | 31 ธ.ค. ปีก่อน |
| 5 | CUSTOM | `startDate` | `endDate` |

- ค่าอื่น → 400 "filterType ไม่ถูกต้อง ค่าที่รับได้คือ 0-5 เท่านั้น" — `:39-43`
- CUSTOM แต่ไม่ส่งครบ → 400 "startDate และ endDate จำเป็นต้องระบุสำหรับ CUSTOM filter" — `:45-47`
- ไม่ตรวจ start ≤ end · "วันนี้" = `LocalDate.now()` ของเครื่อง server (time zone ของ JVM)

**SQL** — `SalesRepository`
- `appendWhereClause` `:22-43`: `ll.removestatus <> 'remove' AND ll.lead_status = 'new'` + `movementtypecode` + `ll.txdate >= :start` + `ll.txdate <= :end` + scope
- `getLeadList` `:45-81`: `SELECT ll.txdate, ll.lead_demand, pp.name, pp.customertel, ll.employeename, pp.marketingchanelname FROM lead ll LEFT JOIN ggwprospect pp ON ll.prospectid = pp.id` + WHERE · `ORDER BY ll.txdate ASC` (ไม่มีตัวตัดสินเสมอ → ลำดับในวันเดียวกันไม่คงที่) · `LIMIT :perPage OFFSET (page-1)*perPage`
- `countLeadList` `:83-98`: `COUNT(*)` ด้วย WHERE เดียวกัน
- `getSalesStats` `:100-149`: **ไม่กรอง `lead_status = 'new'`** (นับทุกสถานะ) · `COUNT(*) total` + `SUM(CASE ...)` ของ `new`, `inactive`, `lost`, `active`, และ active แยก `hot`/`warm`/`cold` · ไม่นับ `sold`/`success` แยก (อยู่ใน total)
- ถ้าไม่มี token → **ไม่มีการกรองบริษัทเลย** (ทั้ง 3 query ไม่มี `BranchScope` ของตัวเอง)

**response**

```json
{ "status": 200, "message": "success",
  "result": { "stats": { "total":0, "statusNew":0, "statusInactive":0, "statusLost":0, "statusActive":0,
                         "activeHot":0, "activeWarm":0, "activeCold":0 },
              "items": [ { "txdate":"...", "prospectName":"...", "leadDemand":"...", "customerTel":"...",
                           "marketingChanelName":"...", "employeeName":"..." } ] },
  "meta": { "page":1, "perPage":20, "total":0, "totalPages":0 } }
```
- `totalItems` เป็น `@JsonIgnore` (ใช้ทำ meta) · `txdate` ประกาศ `@JsonFormat("yyyy-MM-dd")` บน String → ไม่มีผล · ส่งตามที่ DB คืน (อาจมีเวลา — ยังไม่ยืนยันชนิดคอลัมน์)
- `meta.totalPages = (int) Math.ceil((double) totalItems / perPage)` — `SalesController.java:46-51`

### 6.2 D2 `GET /api/v1/sales/schedule` — นัด/งานทั้งเดือน (จุดบนปฏิทิน)

- request: `year`, `month` (ไม่บังคับ) — `SalesController.java:56-67`
- `SalesScheduleServiceImpl.getSalesSchedule` `sm/service/impl/SalesScheduleServiceImpl.java:23-46`
  - ส่งครบทั้งคู่ → `month` นอก 1–12 = 400 "month ไม่ถูกต้อง ค่าที่รับได้คือ 1-12 เท่านั้น" · ช่วง = `YearMonth.of(year, month)` วันที่ 1 ถึงวันสุดท้าย
  - ส่งไม่ครบ = ไม่กรองวัน (ได้ทุกแถว ไม่มีเพดาน)
- SQL `getSalesSchedule` `SalesRepository.java:150-201`: `SELECT ss.appointment_date, ss.appointment_time, pp.name, ss.assign_toname, ss.topic, pp.customertel FROM schedule ss LEFT JOIN ggwprospect pp ON ss.prospectid = pp.id LEFT JOIN lead ll ON ll.txno = ss.lead_txno WHERE ss.removestatus <> 'remove'` + `BranchScope.appendTo(ss)` + ช่วงวัน + scope · `ORDER BY appointment_date, appointment_time`
  - **ไม่กรอง** `status='cancel'`, ไม่แยกชนิด, ไม่ดูสถานะนัด/งาน
  - ใช้ `ss.assign_toname` (คอลัมน์เก่า ซึ่งการสร้างใหม่ตั้งเป็น `''`) แต่ไม่ได้ map ลง DTO อยู่ดี
- response: array `SalesScheduleResDTO {appointmentDate (yyyy-MM-dd), appointmentTime (HH:mm), prospectName, customerTel, topic}`

### 6.3 D3 `GET /api/v1/sales/schedule-date` — นัด/งานตั้งแต่วันที่เลือก

- request: `date` (ISO, ไม่บังคับ) — `SalesController.java:69-79`
- `SalesScheduleDateServiceImpl` `sm/service/impl/SalesScheduleDateServiceImpl.java:27-43` เรียก repository 2 ครั้ง (`appointment` และ `task`)
- SQL `getSalesScheduleDate` `SalesRepository.java:202-260`: เลือก `ss.id, appointment_date, appointment_time, prospectname, assign_toname, topic, remark, detail, txno, pp.customertel` + `BranchScope(ss)` + `ss.appointment_date >= :date` (**ตั้งแต่วันนั้นเป็นต้นไป** ไม่ใช่วันเดียว) + `ss.schedule_type = :type` + scope · `ORDER BY appointment_date, appointment_time LIMIT 10`
- **บั๊ก**: RowMapper อ่านคอลัมน์ `appointmentStatus` และ `scheduleType` (`:252-253`) ที่ไม่มีใน SELECT → ถ้ามีอย่างน้อย 1 แถว น่าจะเกิด SQLException (column not found) → `DataAccessException` → **500** (ยังไม่ยืนยันกับ runtime จริง · ไม่มีแถว = ไม่ error)
- response: `{appointmentList: [...], taskList: [...]}` แต่ละตัว `ScheduleDateResponse {id, appointmentDate, appointmentTime, prospectName, assignToName, customerTel, topic, appointmentStatus, scheduleType, remark, detail, txno}`

---

## 7. endpoint ที่เกี่ยวข้องแต่อยู่ controller อื่น

ไม่อยู่ในขอบเขตหลักของเอกสารนี้ แต่หน้าเว็บของ Prospect / การติดต่อ / ปฏิทินงาน เรียกใช้จริง · ระบบใหม่ต้องมีคู่กัน

| # | Method + path | สิทธิ์ | ที่อยู่ | ใช้ทำอะไร |
|---|---|---|---|---|
| R1 | `POST /api/v1/leads/{id}/contact-activities` | `CRM_ContactActivity_Create` | `sm/controller/LeadController.java:119` | **บันทึกการติดต่อ** (ย้ายมาจาก ContactController) · ดู 7.1 |
| R2 | `GET /api/v1/leads/{leadId}/contact-activities/{caTxNo}` | `CRM_ContactActivity_View` | `:131` | ดูการติดต่อ 1 รายการก่อนแก้ · `ContactActivityReadServiceImpl.getContactActivity` `:163` · ไม่พบ = 404 "ไม่พบ contact activity txno: <txno>" |
| R3 | `PATCH /api/v1/leads/{leadId}/contact-activities/{caTxNo}` | `CRM_ContactActivity_Create` | `:143` | แก้ "วันที่+เวลาบันทึก" (`work_record_date`) อย่างเดียว · ดู 7.2 |
| R4 | `GET /api/v1/leads/{id}/contact-history` | `CRM_ContactActivity_View` | `:72` | ประวัติการติดต่อของ lead (BFF ใช้นับยอดช่องทาง) · รายละเอียดอยู่ในเอกสาร 11 (ยังไม่ยืนยันว่าใช้ `fetchContactHistory` ตัวเดียวกับ C3) |
| R5 | `POST /api/v1/leads/schedules` | `CRM_Schedule_Create` | `:309` | สร้างนัด/งานอีกทาง · `@Valid ScheduleReqDTO` · ตอบ **200** `result: null` (ไม่ใช่ 201) · `LeadFacade.addSchedule` `sm/facade/LeadFacade.java:166` → `LeadWriteServiceImpl.addSchedule` `:239` (ยังไม่ได้อ่านเนื้อทั้งหมด — ยังไม่ยืนยันว่าเหมือน S1 ทุกข้อ) |
| R6 | `PATCH /api/v1/leads/schedules` | `CRM_Schedule_Edit` | `:319` | แก้นัด/งานอีกทาง · `@Valid SchedulePatchReqDTO` (id ใน body ถูกตรวจ) · `LeadWriteServiceImpl.updateSchedule` `:1137` · ถึง `success`/`cancel` แล้วสร้างการติดต่ออัตโนมัติเหมือน S3 (`:1154-1185`) |
| R7 | `GET /api/v1/dashboard/schedules` | `CRM_Schedule_View` | `sm/controller/DashboardController.java:68` | ปฏิทินบนหน้า dashboard (BFF `DashboardApiService.schedulesJson` ส่ง `viewMode`, `date`, `dateFrom`, `dateTo`, `movementTypeId`) |
| R8 | `POST /api/v1/dashboard/schedules` | `CRM_Schedule_Create` | `:81` | สร้างนัดจาก dashboard · `DashboardServiceImpl.createSchedule` `:73` คืน `ScheduleCreatedResDTO` |
| R9 | `GET /api/v1/leads/{id}/forward-employees` | `CRM_Lead_Forward` | `LeadController.java:273` | รายชื่อพนักงานที่ส่งต่องานได้ |
| M1 | `GET /api/v1/master-data/contact-types` | ไม่มี `@RequirePermission` | `sm/controller/MasterController.java:139` | ประเภทการติดต่อ |
| M2 | `GET /api/v1/master-data/employees-usable` · `/employees-erp` · `/employees` · `/employees/by-activity-group` | ไม่มี | `:218` · `:225` · `:258` · `:272` | dropdown ผู้รับผิดชอบนัด/งาน (`taskAssigneeId`) |
| M3 | `GET /api/v1/master-data/sale-person-groups/search` · `/sale-persons/search` · `/sale-persons` · `/sale-groups` | ไม่มี | `:283` · `:294` · `:338` · `:349` | dropdown พนักงานขาย / ทีมขาย ของฟอร์มลูกค้า |
| M4 | `GET /api/v1/master-data/prospects/search` | ไม่มี | `:305` | ค้นลูกค้าแบบ autocomplete (BFF `ChatMasterDataServlet.java:124`, `Sales_DocumentView.java:1227`) |
| M5 | `GET /api/v1/master-data/activity-groups?movementTypeId=` | (ยังไม่ได้เปิดบรรทัด) | MasterController | BFF ใช้หากลุ่มขั้นตอนแรกตอนสร้างลูกค้าจากแชท |

- `/api/v1/master-data/**` ผ่าน `AuthenticationInterceptor` (ต้องมี token) แต่ไม่ผ่านการตรวจรหัสสิทธิ์ราย endpoint — `sm/config/WebMvcConfig.java:36-37`
- **ไม่มี endpoint ยกเลิกนัด/งานแยก** · `/leads/schedules/cancel` ที่ BFF เตรียมไว้ (`crm/src/java/com/ace/utils/TriplesaleApi.java:354`) ไม่มีใน `LeadController` (comment ใน BFF บอกว่าทดสอบแล้วได้ 404) · การยกเลิกทำผ่าน PATCH `status=cancel` (S3 / R6)

### 7.1 R1 `POST /api/v1/leads/{id}/contact-activities` — บันทึกการติดต่อ

**request** — `@Valid @RequestBody ContactActivityAddReqDTO` + header `Authorization` (บังคับที่ binding) — `LeadController.java:119-128` → **201** `message: created`, `result: null`

| ช่อง | ชนิด | กฎ | หมายเหตุ |
|---|---|---|---|
| `leadId` | Long | — | ถูกเขียนทับด้วย `{id}` ใน path — `sm/facade/LeadFacade.java:181` |
| `channel` | string | `@NotNull @NotBlank` | เก็บลง `contactactivity.contact_from` ตรง ๆ · **ไม่ตรวจกับรายการค่า** · BFF แปลงเป็นป้าย o2o ก่อนส่ง (ดู 8.3) |
| `content` | string | `@NotNull @NotBlank` | เนื้อหา · ไม่มี `@Size` |
| `procedureId` | Long | — | ระบุขั้นตอนเอง (ปกติไม่ส่ง) · ไม่พบ = 400 "Data notfound procedureId:<id>" |
| `procedureGroupId` | Long | — | lead แบบมี workflow ควรส่ง (เลือก WFS ตามกลุ่ม) |
| `createById` | Long | — | **ไม่ถูกใช้** (ผู้บันทึกมาจาก token) |
| `workRecordDate` | string | — | `yyyy-MM-dd'T'HH:mm:ss` หรือ `yyyy-MM-dd` (= 00:00:00) · ผิดรูป = 400 "workRecordDate รูปแบบไม่ถูกต้อง ..." — `LeadWriteServiceImpl.java:1404-1416` · ไม่ส่ง = ค่าเริ่มของ entity (ตอนนี้) |

**ขั้นตอน** — `LeadWriteServiceImpl.addContactActivity` `sm/service/impl/LeadWriteServiceImpl.java:1480-1908` (`@Transactional` ทั้ง facade และ service)

```mermaid
flowchart TD
  A[POST] --> T[userId/userName จาก token<br/>หมดอายุ = 401]
  T --> G[genid contactactivity<br/>ออกเลขก่อนตรวจ]
  G --> L[lead = getById<br/>ไม่ใช่บริษัทนี้ = 400]
  L --> O{lead_status sold/lost?}
  O -->|ใช่| E0[400 Lead ปิดแล้ว]
  O -->|ไม่| MV[movementtype CAC-01<br/>ไม่พบ = 400]
  MV --> W{lead ใช้ workflow?}
  W -->|ใช่| W1[หา WFS เป้าหมาย<br/>ตาม procedureGroupId หรือ lai ล่าสุด]
  W1 -->|ไม่พบ/กำกวม/ปิดแล้ว| E1[400]
  W1 --> H[handler = WFS.employee<br/>ขั้นตอนปัจจุบัน = item ล่าสุดของ WFS]
  W -->|ไม่| H2[handler = lead.employee<br/>ขั้นตอนปัจจุบัน = lai ล่าสุด]
  H --> HC{handler > 0?}
  H2 --> HC
  HC -->|ไม่| E2[400 ต้องเลือกผู้รับผิดชอบก่อน]
  HC --> P{canAddContactActivity?}
  P -->|ไม่| V{มองเห็น lead และมี _Sup?}
  V -->|ไม่| E3[400]
  P -->|ใช่| S[save CA]
  V -->|ใช่| S
  S --> C{ขั้นตอนที่ส่ง ≠ ขั้นตอนปัจจุบัน?}
  C -->|ใช่| I[insert lai + wfs item]
  C -->|ไม่| SY
  I --> SY[syncCurrentStepItems] --> R[201]
```

รายละเอียด:
1. token → `getUserDetailByToken` (หมดอายุ = 401) · ไม่มี header = Spring binding error (น่าจะ 500 ผ่าน handler ตัวกลาง — ยังไม่ยืนยัน) · เปิด enforce = 403 ก่อนถึง controller
2. ออก id จาก `genid` **ก่อน** ตรวจอะไรเลย (`:1495`) · `REQUIRES_NEW` → ตรวจไม่ผ่านแล้วเลขหาย
3. `leadReadService.getById` (บริษัทเดียวกัน · ไม่ตรวจ `removestatus`) → ไม่พบ 400 "Data notfound lead:<id>"
4. `assertLeadOpen` — `lead_status` = `sold` หรือ `lost` → 400 "Lead ปิดแล้ว (<code>) — view only แก้ไขไม่ได้" (`:613-618`)
5. ค่าเริ่มของแถว: `status = new1`, `txtype = CAC`, `txdate = วันนี้`, `createtime = timecheckin = timecheckout = ตอนนี้`, `priority = medium`, ช่องข้อความอื่น = `''`, `saleperson*` = `lead.assign_to*` (พนักงานขาย), `prospect*` = ของ lead, บริษัท = ของ lead, `lead_txno` = ของ lead, `txno = CAC:M01-...`, `contacttype*` = 0/''
6. `movementtype` code `CAC-01` ไม่พบ → 400 "Data notfound movementTypeId: CAC-01"
7. เลือกขั้นตอน (lead แบบมี workflow = `usesWorkflowStep(movementTypeId)`):
   - ส่ง `procedureGroupId` → `SELECT ws.* FROM leadcurrentstepitem c JOIN workflowstep ws ON ws.txno = c.ref_txno AND ws.removestatus <> 'remove' AND ws.status IN ('wait','wait_rework') WHERE c.leadid = ? AND c.activitygroupid = ? ORDER BY ws.id DESC LIMIT 1` · ไม่พบ = 400 "ไม่พบ WFS ที่กำลังทำงานอยู่ของกลุ่ม procedureGroupId:<id> — เพิ่มการติดต่อไม่ได้" (`:1619-1635`)
   - ไม่ส่ง → นับ WFS ที่ทำงาน > 1 = 400 "lead มีหลายกลุ่มขั้นตอนที่กำลังทำงาน (fork) — ต้องระบุ procedureGroupId ..." · ไม่งั้นใช้ WFS จาก `leadactivitystatusitem` ล่าสุด (`wfs_refdocno <> ''`) · หาไม่ได้แต่มี WFS ทำงาน = 400 "lead มีขั้นตอน workflow ที่ทำงานอยู่ แต่ระบุขั้นตอนปัจจุบันอัตโนมัติไม่ได้ ..." (`:1636-1667`)
   - WFS เป้าหมาย `workflowstep_status = 'inactive'` → 400 "กลุ่มขั้นตอนนี้ถูกปิดแล้ว เพิ่มการติดต่อไม่ได้" (`:1670-1673`)
   - handler = `workflowstep.employee*` · ขั้นตอนปัจจุบัน = แถวล่าสุดของ `workflowstepactivitystatusitem` (`ORDER BY detailorderno DESC LIMIT 1`)
   - lead ไม่มี workflow: handler = `lead.employee*` · ขั้นตอนปัจจุบัน = แถวล่าสุดของ `leadactivitystatusitem`
   - ไม่ส่ง `procedureId` = ใช้ขั้นตอนปัจจุบัน
8. handler ≤ 0 → 400 "ต้องเลือกผู้รับผิดชอบ (employee) ก่อนสร้างการติดต่อ — WFS/lead ยังไม่มีผู้รับผิดชอบ" (`:1740-1743`)
9. สิทธิ์ระดับคน — `PermissionUtil.canAddContactActivity` `sm/util/PermissionUtil.java:568-620` ผ่านเมื่อข้อใดข้อหนึ่งจริง (ทุกข้อรวม "ทำแทน" ผ่าน `employeeemployeecoverforitem` ที่ `CURRENT_DATE BETWEEN valid_from AND valid_to`):
   1. เป็น `lead.employeeid`
   2. อยู่ใน `leadresponsibleitem.res_employeeid` ของ lead
   3. เคย/เป็น `workflowstep.employeeid` ของ lead (ไม่ถูกลบ)
   4. เป็นพนักงานของ `saleperson` ที่ `lead.assign_toid` ชี้
   5. เคยถูกมอบหมายใน `leadactivitystatusitem.assign_toid`
   - user ระบบ (`isSystemUser`) = ผ่าน · หา employee ของ username ไม่เจอ = ไม่ผ่าน
   - ไม่ผ่าน → ต้อง `isLeadVisibleTo` (ไม่เห็น = 400 "ไม่มีสิทธิ์เข้าถึงงานนี้ — งานนี้ไม่อยู่ในขอบเขตการมองเห็นของคุณ") **และ** มีรหัส `CRM_ContactActivity_Create_Sup` (ไม่มี = 400 "คุณไม่ใช่ผู้รับผิดชอบงานนี้ และไม่มีสิทธิ์หัวหน้าสำหรับการกระทำนี้") — `:1751-1773`
10. ตั้ง `procedure*` = ขั้นตอนที่ใช้ · ผู้บันทึก (`createby*`) = employee ของ user (`resolveCurrentUser`) · `flow_refdoctype/no` = `WFS` / txno ของ WFS (lead มี workflow) ไม่งั้น `''` · `assign_to*` = handler → `save`
11. **ขั้นตอนเปลี่ยนหรือไม่** = `effProcId != curProcId || effGroupId != curGroupId` (`:1819`)
    - เปลี่ยน → insert `leadactivitystatusitem` (`detailorderno = MAX + 100`, `cac_txno`, `wfs_refdoc*`, ทีม/พนักงานขาย/ผู้รับผิดชอบ/ผู้ login/ขั้นตอน/ลูกค้า) และ (lead มี workflow) insert `workflowstepactivitystatusitem` (`detailorderno = MAX + 100`) — ทั้งคู่หรือไม่ทั้งคู่ (`:1826-1899`)
    - ไม่เปลี่ยน (บันทึกธรรมดา) → ไม่เพิ่มแถวประวัติขั้นตอน
12. `syncCurrentStepItems(lead)` ปรับ `leadcurrentstepitem` (`:1902`)
13. `ValidatorException` ส่งต่อ (400) · exception อื่นห่อเป็น `RuntimeException` → 500

- ข้อสังเกต: ข้อห้ามสิทธิ์ของ R1 ตอบ **400** แต่ R3 ตอบ 403/404 (ไม่สอดคล้องกัน)
- `MAX(detailorderno) + 100` ไม่มี lock → บันทึกพร้อมกันอาจได้เลขชน (ยังไม่ยืนยันว่ามี unique)

### 7.2 R3 `PATCH /api/v1/leads/{leadId}/contact-activities/{caTxNo}` — แก้วันที่บันทึก

- body `ContactActivityUpdateReqDTO {workRecordDate}` (`@Valid`) · header ไม่บังคับ — `LeadController.java:143-155` → 200 `result: null`
- `LeadWriteServiceImpl.updateContactActivityWorkRecordDate` `:1426-1463`:
  1. parse `workRecordDate` ก่อน (รูปเดียวกับ R1) · ผิด = 400
  2. `findByIdAndRemoveStatusNotForCurrentBranch(leadId)` ไม่พบ → **404** "ไม่พบ lead: <id>"
  3. ไม่มี token / token เสีย → **403** "ไม่มีสิทธิ์ — ระบุตัวผู้ใช้จาก token ไม่ได้"
  4. สิทธิ์ชุดเดียวกับ R1 · ไม่เห็น lead = **404** (ตอบเหมือนไม่มี) · เห็นแต่ไม่มี `_Sup` = **403**
  5. หา CA ด้วย `txno` + `lead_txno` ในบริษัท · ไม่พบ = 404 · พบเกิน 1 = 400 "contact activity txno ซ้ำใน lead นี้ แก้ไม่ได้"
  6. `UPDATE contactactivity SET work_record_date = ? WHERE id = ? AND ggwbranchid = <บริษัทปัจจุบัน>`
  - **ไม่** `assertLeadOpen` → lead ที่ปิดแล้วยังแก้วันที่ได้ (comment "D-5 คงเดิม")

---

## 8. ฝั่ง BFF (`crm`) — servlet และหน้าเว็บที่เรียก endpoint เหล่านี้

พื้นฐานของ BFF:
- context `/triplesale` · servlet ทุกตัวอยู่ `crm/src/java/com/ace/manage/content/`
- URL ของ sm = `TriplesaleApi.base()` (config `triplesale.api.base`) + `/triplesale-service/api/v1/...` — `crm/src/java/com/ace/utils/TriplesaleApi.java:31-33`
- token = `TriplesaleApi.authTokenFresh()` อ่าน session `ss_access_token` (ตั้งโดย `LoginProxyServlet`) ตัด `Bearer ` · ไม่มี = `""` — `:94-111`
- หน้าเว็บ **ไม่ได้** ถือ token เอง · servlet แนบให้ฝั่ง server
- ทุก servlet ตั้ง `Content-Type: application/json; charset=UTF-8` และส่วนใหญ่ `Cache-Control: no-cache, no-store, must-revalidate`
- **ไม่พบ** servlet / หน้าใดใน crm เรียก `/api/v1/sales*` (D1–D3) · ไม่พบการเรียก `/api/v1/contact-activities/{leadId}` (C3) และ `/wfs/{wfsId}` (C2) โดยตรง (ยังไม่ยืนยันว่ามีผู้ใช้ภายนอก เช่น แอปมือถือ)

### 8.1 ตาราง servlet → upstream

| servlet (path ใน crm) | method | เรียก sm | รับ / แปลง | error ที่ตอบหน้าเว็บ |
|---|---|---|---|---|
| `ProspectListServlet` `/board/prospect-list` (`:26`) | GET | P1 `GET /prospects` | param `page` (≥1), `perPage` (≤0 = 20, เพดาน 200), `searchText`, `sortBy`→แปลง, `currentCityId`, `currentDistrictId`, `salePersonId`, `marketingChannelIds` (csv → ส่งซ้ำหลายตัว), `enrich=1` · แปลงแถวเป็นรูปของตาราง (8.2) | upstream ว่าง/parse ไม่ได้/ไม่มี `result` → `{items:[], meta:{}, error:true, errorStatus:<http>}` (`ProspectListService.java:120-146`) · exception → HTTP 500 `{status:500, message:"โหลดรายชื่อลูกค้าไม่สำเร็จ"}` |
| `ProspectEnrichServlet` `/board/prospect-enrich` (`:33`) | GET | P3 `GET /prospects/{id}/quick-view` ต่อ id | `ids` csv · ยิงขนาน + cache (8.2) · ตอบ `{result: {"<id>": {...}}}` | exception → 500 |
| `ProspectDetailServlet` `/board/prospect` (`:42`) | GET | P2 `GET /prospects/{id}` (ผ่าน `LeadBoardView.fetchProspectByIdJson` `:439-443`) | param `id` · ส่ง body ของ sm ต่อตรง ๆ · ว่าง = `{}` | exception → HTTP 500 body `{}` · flag `ENABLE_DB_MERGE_PATCH = false` (เดิม merge sun info จาก DB ตรง — ปิดแล้ว `:47-49`) |
| `ProspectSaveServlet` `/board/prospect/save` (`:62`) | POST | P8 `PUT /prospects/{id}` แล้ว P7 `PUT /prospects/{id}/extra-info` | body `{prospectId, prospect?, extraInfo?:{sunProspectInfo, satisfaction}, fields?}` · `prospect` กรองผ่าน `ProspectApiPayload.mainBody` · ส่วนขยายผ่าน `extraInfoBody` · รองรับ payload เก่าที่ฝัง sun info ใน `prospect` | ไม่มี pid / ไม่มีข้อมูล → 400 `{ok:false, message:"missing/invalid prospectId or payload"}` · หลักพัง → **ไม่ยิง extra-info** → 502 `{ok:false, via:"api", message}` · extra-info พัง → 502 · สำเร็จ `{ok:true, via:"api", status, api, extraStatus?, extraApi?}` · `ENABLE_DB_FALLBACK = false` (`:75`) |
| `ProspectUpdateServlet` `/board/prospect/update` (`:26`) | POST | **ไม่เรียก sm** — เขียน `ggwprospect` ตรงผ่าน `ProspectBoDao.updateProspect` | body = prospect เต็ม + `id` | comment ใน `lead_detail.xhtml:4836-4840` บอกว่าเลิกเรียกแล้ว แต่ servlet ยังอยู่ (เปิดใช้ได้ถ้ามีคนเรียก) |
| `ProspectAttachmentsServlet` `/board/prospect/attachments` (`:37`) | GET | P4 | `prospectId` · ยุบ host ซ้อนใน `attachFile` (`AttachUrl.collapse`) | ไม่มี pid → 400 · exception → 500 |
| 〃 | POST | P9 | body `{prospectId, fileContentBase64, fileName (default "document"), description (default = fileName)}` · ตรวจนามสกุล (8.4) · ตัด prefix `data:...;base64,` · **เขียน DB ตรง** `SunProspectInfoBoDao.ensureForProspect` ก่อน (precondition เก่า) · ส่ง `attachFileTypeCode: "DOC"` · หลังสำเร็จยิง probe ไฟล์จริง (`FileServerAccess.probe`) | ไม่มีไฟล์ → 400 · นามสกุลไม่รองรับ → 400 · sm ไม่คืน `attachFile` → 500 พร้อมแปลข้อความ 502/ข้อความว่างเป็นภาษาไทย (`:152-165`) · สำเร็จ `{status:200, verified, verifyReason, message, result:{attachFile}}` |
| 〃 | DELETE | P10 `DELETE /prospects/{id}/attachments/{docNo}` | `prospectId`, `docNo` | ไม่ครบ → 400 · `Data_API.sendDELETE` ห่อผลเป็น `{status, success: 2xx, message: body}` เอง (`crm/src/java/com/ace/utils/Data_API.java:783-824`) → 204 ของ sm = สำเร็จ · ไม่สำเร็จ → HTTP = status ของ sm (≤0 = 502) + "ลบเอกสารไม่สำเร็จ: ..." (`:215-232`) |
| `ProspectAvatarServlet` `/board/prospect/avatar` (`:37`) | POST | P9 (typeCode `PROFILE`) → P2 → P8 → P2 | 1) `ensureForProspect` (DB ตรง) 2) POST attachments ด้วย **`attachFileBase64`** 3) GET prospect เต็ม → `mainBody` + `attachFile`/`downloadAttachFile` (path แบบ relative) + `attachFileBase64` → PUT 4) GET อีกครั้งตรวจว่า `attachFile` มีชื่อไฟล์ | **ช่องไม่ตรง**: P9 ต้องการ `fileContentBase64` (`@NotBlank` — `sm/model/dto/request/AddProspectAttachmentReqDTO.java:14-15`) แต่ servlet ส่ง `attachFileBase64` (`:98`) → กับ sm รุ่นที่อ่าน น่าจะได้ 400 เสมอ (ยังไม่ยืนยันกับ sm ที่ deploy จริง) · ผล `{ok, persisted, verified, attachFile, message}` |
| `ChatProspectCreateServlet` `/board/chat-prospect-create` (`:34`) | POST | `GET /master-data/activity-groups?movementTypeId=` แล้ว P6 `POST /prospects/chat` | ตรวจ role ใน session `Chat_Prospect_Create` (ไม่มี = 403) · บังคับ `name`, `customerTel`, `movementTypeId` (ไม่ครบ = 400) · `procedureGroupId` = กลุ่มแรกของผลิตภัณฑ์ (ไม่มี = 0) · `ggwBranchId` = สาขาจาก session `ss_user_detail.employee.branch.id` (แทนค่าฟอร์มที่เป็น outlet id) · ส่ง `marketingChanelId`, `convenient`, `employeeId`, `assignToId`, `remark` | ส่ง body ของ sm ต่อ **โดยไม่ตั้ง HTTP status** (`Data_API.sendPOST` คืนแค่ string · `crm/src/java/com/ace/utils/Data_API.java:570-573`) → sm ตอบ 4xx หน้าเว็บยังได้ HTTP 200 (เนื้อ body กรณี error ยังไม่ยืนยัน) · exception → 500 |
| `ContactActivitiesServlet` `/board/contact-activities` (`:30`) | POST | R1 `POST /leads/{leadId}/contact-activities` | body `{leadId, channel, content, procedureGroupId?, procedureId?}` · ตัด `leadId` ออกจาก body · แปลง `channel` เป็นป้าย o2o (8.3) | JSON เสีย / ไม่มี `leadId` → 400 `{error}` · ส่ง HTTP status ของ sm ต่อ (`pr.status`, < 100 = 502) · exception → 500 |
| `ContactActivitiesListServlet` `/api/v1/contact-activities` (`:20`) | GET | **ไม่เรียก C1** · ใช้ `LeadBoardView.fetchContactActivitiesJson` (`:1633-1706`) ที่ดึงจาก `/leads` แล้วรวมเอง | ทำ alias `activityGroupId←procedureGroupId`, `activityStepId←procedureId`, `search←contactName`, `appointmentFrom/To → dateRangeType=lastAppointmentDate + dateFrom/dateTo` · กรองชื่อ/สถานะ/พนักงาน/ทีม/ผลิตภัณฑ์ซ้ำในหน่วยความจำ · เรียงชื่อด้วย `Collator` ไทย · `groupBy=group` รวมยอดช่องทางตามกลุ่ม | error → `{status:500, message:"error"}` · comment บอกว่าเลียนแบบ C1 ที่ "หายไปจาก build" (ข้อมูลเก่า — ตอนนี้ C1 มีใน sm แล้ว) |
| `ContactActivityApiService` (ไม่ใช่ servlet · ใช้ในหน้า activity) | — | C1 `GET /contact-activities?groupBy=<lead หรือ group>&movementTypeId&leadId&pageSize&pageNo` (`ContactActivityApiService.java:409-438`) | หน้าเว็บนับหน้าเริ่ม 1 → ส่ง `pageNo = page - 1` · หน้าแรกไม่ส่ง `pageNo` (`:281-288`) · ยิง `groupBy=lead` กับ `groupBy=group` ขนานกัน · เติมแถวย่อย/ยอดช่องทางจาก R4 เมื่อ `groupBy=group` ส่งมาไม่ครบ (workaround เปิด/ปิดด้วย config — `:586-660`) | — |
| `AddScheduleServlet` `/board/schedule/add` (`:24`) | POST | S1 `POST /schedules` | ลบ `movementTypeId` · ย้าย `activityGroupId` → `procedureGroupId` ถ้ายังไม่มี (`:49-61`) | sm ตอบว่าง = `{status:201, success:true}` · body มี `status ≥ 400` → ตั้ง HTTP เป็นค่านั้น · exception → 500 |
| `EditScheduleServlet` `/board/schedule/edit` (`:15`) | POST/PATCH | S3 `PATCH /schedules/{id}` | อ่าน `id` จาก body แล้ว**ลบออก** · ลบ `leadId` · `obj.getInt("id")` ไม่มี id = exception (ก่อน try) → 500 ของ container | เหมือน Add (ว่าง = 200 success) |
| `ScheduleStatusServlet` `/board/schedule/status` (`:29`) | POST | S3 `PATCH /schedules/{id}` | body `{id, completed}` → PATCH `{id, status: completed ? "success" : "doing"}` | id ≤ 0 → 400 · body ไม่ใช่ JSON → 502 "เชื่อมต่อ API ไม่ได้" · `status ≥ 400` ส่งต่อ · **ติ๊กออกหลังสำเร็จแล้ว → sm 400 (สถานะสำเร็จถูกล็อก — ดู 5.3)** |
| `ScheduleFetchServlet` `/board/schedule/fetch` (`:22`) | GET | S2 `GET /schedules` | ส่งต่อ `viewMode` (บังคับ), `type`, `dateFrom`, `dateTo` (บังคับเมื่อไม่ใช่ list/board), `sort`, `page`, `perPage`, `movementTypeId`, `activityGroupId`, `serviceId`, `assignToId`, `appointmentStatus`, `taskStatus`, `search` (encode เฉพาะตัวนี้) | ขาด param → 400 · sm ตอบว่าง → `{status:204, result:{viewMode, items:[]}}` · exception → 500 |
| `ProspectLeadsServlet` `/board/prospect-leads` (`:50`) | GET | `GET /master-data/movement-types/LD` + `GET /leads` หลายรอบ | หา lead ของลูกค้า 1 ราย: วนทุกผลิตภัณฑ์ × ทุกกลุ่มขั้นตอน · `search=<keyword>` · กรอง `prospectId` เอง · `FETCH_SIZE = 100` · ไม่ส่ง `showClosed` (comment: ส่งแล้วได้ 0 แถว) | ไม่มี `prospectId` → 400 · exception → 500 |
| `DashboardApiService` (ใช้ใน dashboard) | — | P1 `GET /prospects?page=1&pageSize=500` (`:88`) · R7 | ใช้ map ชื่อ → รูป | **`pageSize` ไม่ใช่ param ของ P1** (P1 ใช้ `perPage`) → ได้ 20 แถวแรกเท่านั้น · ผิดพลาด = เงียบ |
| `ContractView` (JSF bean หน้า contracts) | — | P5 `POST /prospects` (`:2577-2588`), P2, P4, P9, P10, P7 | ดู 8.5 | — |

### 8.2 ProspectListService — การแปลงแถวและการเติมข้อมูล

`crm/src/java/com/ace/manage/content/ProspectListService.java`
- ค่าคงที่: `DEFAULT_PER_PAGE = 20`, `MAX_PER_PAGE = 200` (`clampPerPage :255-260`) · thread เติมข้อมูล `contracts.list.enrich.threads` (ค่าเริ่ม 1) · รอแต่ละตัว 15 วินาที · connect 5000 ms / read 15000 ms · cache รายละเอียด `contracts.list.enrich.cache.sec` (ค่าเริ่ม 120 วินาที) สูงสุด 500 รายการ
- แปลง `sortBy` ของหน้าเว็บ (`sortByOf :281-302`) — override ได้ด้วย `contracts.list.sortby.<key>`:

| key หน้าเว็บ | ส่งให้ sm | ผลใน sm (`ContactReadServiceImpl.resolveOrderBy :604-611`) |
|---|---|---|
| `date_desc` | `contactDate_desc` | `CONTACT_DATE DESC, ID DESC` |
| `date_asc` | `contactDate_asc` | `CONTACT_DATE ASC, ID ASC` |
| `name_asc` | `name_asc` | `NAME COLLATE "th-TH-x-icu" ASC, ID DESC` |
| `name_desc` | `name_desc` | `NAME COLLATE "th-TH-x-icu" DESC, ID DESC` |
| อื่น | ไม่ส่ง | ค่าเริ่ม `CONTACT_DATE DESC, ID DESC` |

- `mapListRow :310-401` อ่านช่องจากแถว P1: `id`, `name`, `code`, `sex` (`1/M/m` = ชาย · `2/F/f` = หญิง — `:725-732`), `customerType`, `prospectEmail/Line/Facebook/Twitter/Instragram`, `convenient`, `contactBackName`, `attachFile` (ยุบ host), `contactDate` (`yyyy-MM-dd` → แสดง `dd/MM/yyyy`), `marketingChanelName`, `customerTel` (ว่าง = `-`), `phoneCountryCode`, `countryCode`, ที่อยู่ปัจจุบัน (`currentAddress`, `current*Name`, `currentPostId`, `currentCountryName/Code`), พนักงานขาย `salePersonCode/Name` (แบน · ถ้าไม่มีลอง `salePerson.{code,name}`), ทีม `saleGroupCode/Name` (แบน · fallback `saleGroup.{...}`), ผู้บันทึก `employeeCode/Name` → แสดง**ชื่ออย่างเดียว** ไม่มีชื่อใช้รหัส (`nameOnlyLabel :845`)
- เติมข้อมูลที่ list ไม่มี (`enrichFromDetail :467-`): ยิง P3 quick-view รายแถว · อ่าน `prospectInstagram` ก่อนแล้ว fallback `prospectInstragram` (ชื่อสะกดต่างกันระหว่าง P2 กับ P3 ตาม comment `:460-462`)
- `meta`: ใช้ของ sm ถ้ามี · ไม่มี = `total:-1, totalPages:-1` ให้หน้าเว็บเดาจาก "ได้ครบ perPage = มีหน้าต่อ" (`:148-160`)
- ชื่อประเทศ: sm ส่งอังกฤษ · BFF แปลเป็นไทยจาก `masterdata_th.properties` ด้วย `currentCountryCode` (`countryNameOf :581`)

### 8.3 ช่องทางการติดต่อ (BFF → sm)

`crm/src/java/com/ace/utils/ContactChannel.java:40-77` แปลงค่าที่ปุ่มส่ง (เช่น `call_out`) เป็นป้ายที่เก็บลง `contact_from` · key เทียบ = ตัวเล็ก + ตัดทุกอักขระที่ไม่ใช่ `a-z0-9` (`normalizeKey :57-62`):

| key | ป้ายที่ส่งให้ sm |
|---|---|
| `manual` | `Manual` |
| `callin` | `Call In` |
| `callout` | `Call Out` |
| `sms` | `SMS` |
| `email` | `Email` |
| `facebook` | `Facebook` |
| `line` | `Line` |
| `whatsapp` | `WhatsApp` |
| ไม่รู้จัก | ค่าเดิมที่ trim แล้ว (`toO2oLabel :70-77`) |

- การติดต่ออัตโนมัติจาก schedule ใช้ `contact_from = 'system'` (5.3) · หน้าเว็บนับแยก ไม่รวมในยอดช่องทาง (comment `LeadBoardView.java:621-665`)

### 8.4 ไฟล์แนบ — กติกาที่มีเฉพาะ BFF

- นามสกุลที่อนุญาต (ไม่สนตัวพิมพ์) — `crm/src/java/com/ace/utils/FileServerAccess.java:40-43`: `.pdf .png .jpg .jpeg .gif .webp .doc .docx .xls .xlsx .csv .txt .ppt .pptx .zip .rar .7z`
- ตรวจแค่ชื่อไฟล์ ไม่ตรวจเนื้อไฟล์ · ไม่ตรวจขนาด (comment ระบุว่าเคยชนเพดาน Jackson ~20,000,000 ตัวอักษรของ string base64 ที่ sm → "Malformed request body" — `ProspectAttachmentsServlet.java:135-138`)
- รูปโปรไฟล์ไม่ผ่านการตรวจนามสกุล (ProspectAvatarServlet ไม่เรียก `isAllowedUploadName`)
- `ensureForProspect` ใน BFF เขียนตาราง `backoffice.ggwsunprospectinfo` ตรง (`crm/src/java/com/ace/manage/dao/SunProspectInfoBoDao.java:35`, `:178-242`) — **คนละชื่อกับตารางที่ sm ใช้ (`sunprospectinfo` — `sm/constant/DB_PG.java:85`)** (ยังไม่ยืนยันว่าเป็น view/ตารางเดียวกัน)

### 8.5 หน้าสร้างลูกค้า (ContractView → P5)

`crm/src/java/com/ace/manage/content/ContractView.java`
- ประกอบ body เองจากฟอร์ม · เติมค่าเริ่ม: `marketingChanelId`/`salePersonId` ≤ 0 = 0 · `usageStatus` ไม่ใช่ `draft/release/block/remove` = `release` (`:3678-3703`)
- `movementTypeId` = ค่าที่เลือก หรือ `DEFAULT_LEAD_MOVEMENTTYPE_ID` (= 0) · `procedureGroupId`, `assignToId` ส่งเมื่อ > 0 (`:2553-2555`)
- `employeeId` **ไม่ส่ง** เว้นแต่ config `triplesale.api.prospect_send_employee_id=true` (comment: sm รุ่นที่ทดสอบตอบ 500 เมื่อ employeeId มีจริง — `:2556-2568`, `:3311-3319`)
- `age` ต้อง > 0: ใช้ค่าที่กรอก → คำนวณจากวันเกิด → ไม่ได้ = 1 (`FALLBACK_AGE`) (comment: sm รุ่นที่ทดสอบตอบ 500 เมื่อ age = 0/null — `:3593-3615`) · ข้อนี้ไม่พบในโค้ด sm ที่อ่าน (ยังไม่ยืนยัน)
- `confirmMerge` = flag จากป็อปอัป · รอบแรกได้ 409 → หน้าเว็บเรียก `ctShowMergeConfirm(<ข้อความ>)` ให้ผู้ใช้ยืนยัน แล้วส่งใหม่พร้อม `confirmMerge=true` (`:2569-2571`, `:5223-5228`)
- **ไม่ยิง `POST /leads` ตามหลัง** เพราะถือว่า P5 สร้าง lead ให้แล้ว (`:3406`, `:5171`) · แต่ทาง merge ของ sm **ไม่สร้าง lead** (ดู 3.5) → ลูกค้าที่ merge จะไม่มี lead ใหม่ (ยังไม่ยืนยันว่าตั้งใจ)

### 8.6 ตรรกะในหน้าเว็บ (เฉพาะที่เกี่ยวกับ endpoint ในเอกสารนี้)

- `components/work_modal.xhtml:1371-1450` (ฟอร์มนัด/งาน · ใช้ใน lead_detail, activity, schedule):
  - ตรวจสิทธิ์ฝั่งหน้าเว็บก่อนส่ง (`wmScheduleCreatePermCheck`): มี role `_Sup` = ผ่าน · มี role หลักอย่างเดียว = ต้องเป็นเจ้าของ lead · ไม่มี role = ห้าม (`:1377-1393`) — ฝั่ง sm ตรวจซ้ำเอง
  - บังคับ: เลือกลูกค้า (โหมดค้นลูกค้า), `date`, `subject`, `detail` ทั้งสร้างและแก้ (`:1405-1412`)
  - สร้าง: `{leadId, taskAssigneeId, subject, detail, date, time (allDay = null), type: 'APPOINTMENT'|'TASK', status, allDay, remark:'', procedureGroupId?, movementTypeId?, activityGroupId?}` → `/board/schedule/add`
  - แก้: `{id, taskAssigneeId, subject, detail, date, time, status, allDay, remark:''}` → PATCH `/board/schedule/edit` · เปลี่ยนสถานะจากหน้าดู (`wmSubmitView`) ส่งชุดเดียวกันพร้อมค่าเดิม (`:1453-1470`)
  - **ส่ง `remark: ''` ทุกครั้ง → S3 ล้าง `remark` เดิมทิ้ง** (S3 แทนค่าเมื่อไม่ null)
  - สำเร็จ → `location.reload()`
- `schedule.xhtml`: เรียก `/board/schedule/fetch` · ปฏิทินส่ง `viewMode` + `dateFrom`/`dateTo` ตามช่วงที่แสดง (`scFetchCal :1171-1172`) · ปีส่ง `dateFrom=<ปี>-01-01&dateTo=<ปี>-12-31` (`:1219`) · list ส่ง `sort` (ค่าเริ่ม `date_desc`) `page`, `perPage=20` (`:2119-2120`, `:2159`) · board ใช้ `perPage=20` ต่อคอลัมน์ (`:1805`, `:1813-1814`) · totalPages ใช้ meta ถ้ามี ไม่มีคำนวณจาก count/perPage (`:1897`)
- `contracts.xhtml`: list ผ่าน `/board/prospect-list` แล้วเติมด้วย `/board/prospect-enrich` (`ctEnrichRows :1416`) · คอลัมน์ที่อยู่: ต่างประเทศแสดงชื่อประเทศ · ในไทยแสดงจังหวัด/อำเภอ (`ctAddrDisplay :1287`) · ไม่มี meta → "ได้ไม่ครบ perPage = หน้าสุดท้าย" (`:1501`)
- หน้าที่บันทึกการติดต่อผ่าน `/board/contact-activities`: `lead_detail.xhtml` (`:233`, `:7616`, `:7657`), `components/move_step_modal.xhtml` (`:24`, `:267`, `:298`), `activity.xhtml:2298`, `activity_step.xhtml:521`, `lead.xhtml` (`:455`, `:934`) · comment ใน servlet บอกว่า `lead_detail` มีช่องวันเวลาแต่ยังไม่ส่ง (ทั้งที่ sm รับ `workRecordDate` แล้ว)
- ไม่ได้อ่าน JS ของทุกหน้าครบ (`lead_detail.xhtml` ~7,600 บรรทัด, `chatbot.xhtml` ~9,000 บรรทัด) · การคำนวณอื่นในหน้าเหล่านั้น = (ยังไม่ยืนยัน)

---

## 9. ตาราง / entity ที่แตะ

schema `backoffice` (Postgres) · ชื่อจาก `sm/constant/DB_PG.java` · ตารางทั้งหมดใช้ร่วมกับระบบเดิม (o2o / gwbo) — comment ใน `LeadStatus.java:15-16` ระบุว่า "ใช้ DB ร่วมกัน"

| ตาราง | ใช้เป็นอะไร | อ่าน | เขียน | หมายเหตุ |
|---|---|---|---|---|
| `ggwprospect` | ลูกค้า/ลูกค้าเป้าหมาย | P1–P3, C1 (ชื่อ), S2 (รูป), D1–D3 (เบอร์) | P5, P6, P8, avatar (ผ่าน P8) | ช่องคน 3 ชุด ดู 3.11 · `removestatus`, `usagestatus`, `status` |
| `ggwmaincustomerkey` | key ลูกค้าหลัก (กันซ้ำเบอร์/เลขผู้เสียภาษี) | P5 (หา tier 1/2) | P5 (สร้าง / merge) | รหัส `MK:00-...` · คู่ช่อง `prospect_tel`+`phone`, `prospect_taxid`+`taxid` (ว่าง = `000`) · `updatemaster` |
| `sunprospectinfo` | ข้อมูลขยาย (~490 ช่อง) | P2 | P7 (upsert) | 1 prospect ใช้แถวล่าสุด · ค่าเริ่มวันที่ ≈15 ช่อง = วันนี้ |
| `satisfaction` | แบบสำรวจความพึงพอใจ (39 ช่อง) | P2 | P7 (upsert) | |
| `ggwprospectattachitem` | ไฟล์แนบของลูกค้า | P4 | P9 (insert), P10 (**ลบจริง**) | PK `(ggwprospectid, detailorderno)` · `detailorderno` ขั้นละ 100 · `attachfile` = path บน file server |
| `ggwsunprospectinfo` | (BFF เท่านั้น) ข้อมูลขยายแบบเก่า | — | BFF `SunProspectInfoBoDao.ensureForProspect` (insert แถวขั้นต่ำ) | sm ไม่ใช้ชื่อนี้ (ยังไม่ยืนยันความสัมพันธ์กับ `sunprospectinfo`) |
| `lead` | โอกาสขาย | C1, C3, S1, S2 (join), D1–D3, R1 | R1 ไม่เขียน lead โดยตรง (sync step) | ผูก schedule/CA ด้วย `txno` · `lead_status`, `active_status`, `assign_to*` (พนักงานขาย), `employee*` (ผู้รับผิดชอบ), `salegroup*`, `movementtype*`, `prospect*`, `ggwbranch*` |
| `contactactivity` | การติดต่อ | C1–C3, R2, R4 | R1 (insert), R3 (update `work_record_date`), S3/R6 (insert อัตโนมัติ `contact_from='system'`) | ช่องหลัก: `id`, `txno` (`CAC:M01-...`), `lead_txno`, `scheduletxno`, `contact_from`, `content`, `work_record_date`, `procedure*`, `proceduregroup*`, `assign_to*` (ผู้รับผิดชอบขั้นตอน), `saleperson*` (= `lead.assign_to*`), `createby*`, `flow_refdoctype/no` (WFS), `ggwbranch*`, `removestatus`, `status` |
| `schedule` | นัดหมาย + งาน | S2, C3 (populateSchedules), C1 (`lastAppointmentDate`), D2, D3 | S1, S3, R5, R6, R8 | entity `sm/model/entity/postgres/ts/Schedule.java` · ช่อง: `id`, `txno` (`SCD:M00-...`), `txtype`, `txdate`, `createtime`, `startdate/duedate/enddate` (= เวลาสร้าง), `lead_txno`, `schedule_type`, `topic`, `detail`, `remark`, `appointment_date`, `appointment_time`, `all_day` (`Y`/`N`), `appointment_status`, `task_status`, `task_assignee*`, `assign_to*` (เก่า), `activitygroup*`, `activitystep*`, `workflowstep` (txno), `prospect*`, `ggwbranch*`, `movementtype*` (SCD-01), `document_category*`, `createby*`, `flow_refdoc*`, `parent_refdoc*`, `user_/role_owner/destination`, `status`, `removestatus` · migration `20260727_schedule_switch_from_ggwschedule.sql` (ย้ายจาก `ggwschedule`, เพิ่ม 12 คอลัมน์ NOT NULL DEFAULT 0/'') |
| `workflowstep` | WFS (ขั้นตอนแบบ workflow ของ lead) | C1, C2, C3, S1, R1, canAddContactActivity | — (ในเอกสารนี้) | `flow_refdocno/type` = lead · `status` (`wait`, `wait_rework` = ทำงานอยู่) · `workflowstep_status` (`inactive` = ปิดแก้ไข) · `employeeid/code/name` = ผู้รับผิดชอบ |
| `workflowstepactivitystatusitem` | ประวัติขั้นตอนภายใน WFS | C1, C2, R1 | R1, S3/R6 (ผูก CA อัตโนมัติ) | `workflowstepid`, `detailorderno` (+100), `cac_txno`, `procedure*`, `proceduregroup*`, `assign_to*`, `saleperson*`, `emplogin*`, `prospect*` |
| `leadactivitystatusitem` | ประวัติขั้นตอนของ lead (lai) | C1, S1, R1, canAddContactActivity | R1 | `leadid`, `detailorderno` (+100), `cac_txno`, `wfs_refdocno/type`, `assign_to*`, `saleperson*`, `salegroup*`, `emplogin*`, `procedure*`, `prospect*`, `prev_lead`, `changedate` |
| `leadcurrentstepitem` | ขั้นตอนปัจจุบันต่อกลุ่ม | C1 (Type A), R1 | R1 (`syncCurrentStepItems`) | `leadid`, `activitygroupid`, `ref_txno` (= WFS txno) |
| `leadresponsibleitem` | ผู้รับผิดชอบร่วม (lead ไม่มี workflow) | canAddContactActivity | — | `leadid`, `res_employeeid` |
| `lead_employee_access` | ข้อมูลช่วยการมองเห็น lead | การมองเห็น (2.3) | — | (รายละเอียดอยู่เอกสาร 11 — ยังไม่ยืนยันในเอกสารนี้) |
| `employeeemployee` | พนักงาน | หา employee ของ username (`PermissionUtil.java:544-546`), ผู้รับผิดชอบนัด/งาน | — | `username`, `removestatus` |
| `employeeemployeecoverforitem` | ผู้ทำงานแทน | canAddContactActivity, การมองเห็น | — | `cover_employeeid`, `employeeid`, `valid_from`, `valid_to` |
| `employeeemployeetradingbranchitem` · `position_closure` · `positionposition` · `positionpositionrolepositionitem` | สาขาที่พนักงานทำงาน · ต้นไม้ตำแหน่ง · ตำแหน่ง/role | การมองเห็น (2.3) | — | |
| `saleperson` · `salepersonsalegroupitem` · `salegroup` | พนักงานขาย · ทีมของพนักงานขาย · ทีมขาย | P1 (รูป), P5, P8, canAddContactActivity (ข้อ 4), D1 | — | `saleperson.employeeid` ผูกกับพนักงาน |
| `activitygroup` · `activitystep` | กลุ่มขั้นตอน · ขั้นตอน | S1, R1 (`procedureId`) | — | |
| `movementtype` · `movementtypetxtypeitem` | ผลิตภัณฑ์ / ชนิดเอกสาร | C1 (ผลิตภัณฑ์เริ่มต้น), S1 (`SCD-01`), R1 (`CAC-01`), BFF (`/master-data/movement-types/LD`) | — | ผลิตภัณฑ์เริ่มต้นของ C1: `is_createnew = 'Y' AND txtype = 'LD' AND usagestatus = 'release'` |
| `marketingchanel` · `ggwprovince` · `ggwdistrict` · `ggwsubdistrict` · `ggwcountry` · `communicationtype` · `occupation` · `businesstype` · `attachfiletype` · `contacttype` | master | P5/P8 (หาชื่อจาก id) | — | หาด้วย id อย่างเดียว ไม่กรองบริษัท (ดู 12) |
| `genid` | ตัวออกเลข id | ทุกการสร้าง | ทุกการสร้าง | `genkey`, `lastid`, `totalcount` · ดู 2.6 |
| `conf_parametervalue` | ค่าตั้งระบบ (ที่อยู่ file server) | ไฟล์แนบ (2.7) | — | cache `config-param` 1 วัน |

---

## 10. enum / สถานะ

| ชื่อ | ค่า (เก็บในฐาน) | ที่อยู่ | ใช้ที่ |
|---|---|---|---|
| `Status` (คอลัมน์ `status` ของเอกสาร) | `new1` (NEW) · `wait` · `success` · `remove` · `wait_send` · `wait_rework` · `wait_rework_send` · `wait_delay` · `waitToFlow` · `cancel` · `inactive` | `sm/model/enums/Status.java:7-18` | prospect/CA/schedule สร้าง = `new1` · WFS ทำงาน = `wait`/`wait_rework` · `workflowstep_status = inactive` = ปิด |
| `RemoveStatus` | `""` (ไม่ลบ) · `active` · `remove` | `sm/model/enums/RemoveStatus.java:10-12` | ตัวกรอง `removestatus <> 'remove'` |
| `UsageStatus` | `draft` · `release` · `block` · `remove` | `sm/model/enums/UsageStatus.java:10-13` | prospect, master · BFF เติม `release` ถ้าค่าไม่ถูก |
| `LeadStatus` (`lead.lead_status`) | `new` · `allocate_new` · `active` · `inactive` · `lost` · `success` (ชื่อ constant `SOLD`) · `delivered` | `sm/model/enums/LeadStatus.java:10-18` | อ่าน `sold` เป็น `SOLD` ได้ (ข้อมูลเก่า) · ค่าว่าง/ไม่รู้จัก = `NEW` · R1 ห้ามเมื่อ `success`/`lost` |
| `ActiveStatus` (`lead.active_status`) | `hot` · `warm` · `cold` | `sm/model/enums/ActiveStatus.java:10-12` | C1, D1 |
| `ScheduleType` | `APPOINTMENT` · `TASK` (JSON ตัวใหญ่ · ฐานเก็บตัวเล็ก `appointment`/`task`) | `sm/model/enums/ScheduleType.java` | S1, S2 |
| `TaskStatus` (`schedule.task_status`) | `doing` · `success` · `cancel` · `fromString` ไม่สนตัวพิมพ์ ไม่รู้จัก = null | `sm/model/enums/TaskStatus.java:7-9` | S1, S3 |
| `appointment_status` | ข้อความอิสระ · ค่าที่ระบบนับ `scheduled` (ค่าเริ่ม) · `re-schedule` · `success` · `cancel` | — | S1, S2 summary, S3 |
| `Priority` (`contactactivity.priority`) | `most_urgent` · `urgent` · `medium` · `few` · `lowest` | `sm/model/enums/Priority.java:7-11` | R1 ตั้ง `medium` |
| `ContactType` (รหัสเก่า) | `O` · `I` · `MI` · `MO` · `FB` · `L` · `V` · `WI` · `A` | `sm/model/enums/ContactType.java:10-18` | ไม่พบการใช้ใน endpoint ของเอกสารนี้ (R1 ตั้ง `contacttype* = 0/''`) |
| `ContactSuccessStatus` · `ContactInterestStatus` | `yes`/`no` · `N/A`/`A`/`P` | `sm/model/enums/ContactSuccessStatus.java:10-11` · `ContactInterestStatus.java:10-12` | R1 ไม่ได้ตั้ง (ยังไม่ยืนยันค่าเริ่มในฐาน) |
| `contact_from` (ช่องทาง) | ข้อความอิสระ · ค่าจริงในฐานปน: `manual`/`note`, `line`, `facebook`, `whatsapp`, `email`, `sms`, `call*`, `visit`, `system` + ป้าย o2o (`Call Out`, `Line`, ...) | 4.4, 8.3 | C1 นับด้วย `LOWER(...)` |
| `customerType` | `person` · `company` · `juristic` | 3.5 | P5/P8 |
| `DateFilterType` (D1 `filterType`) | `0`–`5` (ดูตาราง 6.1) | 6.1 | D1 |
| movement type code | `CAC-01` (การติดต่อ) · `SCD-01` (นัด/งาน) | `sm/constant/Constant.java:4` · 5.1 | R1, S1 |
| `attachFileTypeCode` ที่ BFF ส่ง | `DOC` (เอกสาร) · `PROFILE` (รูปลูกค้า) | `ProspectAttachmentsServlet.java:125` · `ProspectAvatarServlet.java:100` | P9 (sm ไม่ตรวจกับ master) |
| prefix เลขเอกสาร | ดู 2.6 | `sm/util/TransactionUtil.java` | |

**รหัสสิทธิ์ที่เกี่ยวข้อง** (ตาราง permission ของระบบเดิม — ดูเอกสาร access control)

| รหัส | ใช้ที่ |
|---|---|
| `CRM_Prospect_View` · `CRM_Prospect_Create` · `CRM_Prospect_Edit` · `CRM_Prospect_Attach_Upload` · `CRM_Prospect_Attach_Delete` | P1–P10 |
| `CRM_ContactActivity_View` · `CRM_ContactActivity_Create` | C1–C3, R1–R4 |
| `CRM_ContactActivity_Create_Sup` | R1/R3 ทำแทนลูกน้อง (เช็กใน service) |
| `CRM_Schedule_View` · `CRM_Schedule_Create` · `CRM_Schedule_Edit` | S1–S3, D2, D3, R5–R8 |
| `CRM_Schedule_Create_Sup` | S1 ทำแทน (เช็กใน service) |
| `CRM_Dashboard_View` | D1 |
| `CRM_Lead_Forward` | R9 |
| `Chat_Prospect_Create` (role ใน session ของ BFF) | `ChatProspectCreateServlet` |

---

## 11. config property

**sm** (`sm/src/main/resources/application.yml` · ไม่มีค่า secret ในเอกสารนี้)

| property | env / ค่าเริ่ม | ผล |
|---|---|---|
| `server.port` | `SERVER_PORT` / 3300 (`:54`) | |
| `server.servlet.context-path` | `/triplesale-service` (`:56`) | |
| `permission.enforce` | `PERMISSION_ENFORCE` / `true` (`:113-114`) | true = 403 จริง · false = log อย่างเดียว · **ค่าเริ่มในโค้ด (`@Value`) เป็น false** (comment `:118-119`) |
| `auth.require-token` | `AUTH_REQUIRE_TOKEN` / `true` (`:109-110`) | บังคับ token ของ `/master-data/**` |
| `triplesale.postgres.statement-timeout-ms` | `PG_STATEMENT_TIMEOUT_MS` / 110000 (`:51`) | หมดเวลา → 503 |
| `spring.cache.type` / `spring.cache.redis.*` | `redis` · TTL เริ่ม 60000 ms · ไม่ cache null · prefix `triplesale:` (`:32-38`) | |
| cache รายตัว | `RedisCacheConfig.java:43-88` | `prospect-quick-view` 60 วินาที · `permission-context` 5 นาที · `permission-codes` 10 นาที · `config-param` 1 วัน · key = `triplesale:<cache>:` |
| `crm.accessors.branch-audit` | `ACCESSORS_BRANCH_AUDIT` / false (`:120-122`) | log การกรองบริษัทของหัวหน้า |
| `crm.lead.close.blocking-statuses` | `wait` (`:123-125`) | เกี่ยวกับปิด lead (เอกสาร 11) |
| `conf_parametervalue` keys | `TripleSale.O2O.UploadUri` · `TripleSale.O2O.DeleteUri` · `TripleSale.O2O.ApiKey` · `TripleSale.O2O.FileBaseUrl` | file server ของไฟล์แนบ (2.7) · เก็บในฐาน ไม่ใช่ yml |
| `triplesale.reference-cascade.hook-enabled` | ค่าเริ่ม `true` (`sm/service/reference/ReferenceChangedListener.java:61`) | แก้ code/name ของ prospect แล้วไล่อัปเดตชื่อในตารางที่อ้างถึง (3.8 ข้อ 6) |
| `triplesale.reference-cascade.cache-ttl-ms` | 600000 (`sm/service/reference/ReferenceRegistry.java:85`) | cache รายการตารางที่อ้างถึง (`redtablereference`) |
| `triplesale.reference-cascade.job.apply-allowed` · `.job.statement-timeout-ms` | false · 110000 (`ReferenceCascadeAdminService.java:50` · `ReferenceAuditJob.java:88`) | งาน admin ตรวจ/ซ่อมชื่อที่อ้างถึง (`/api/v1/admin/reference-cascade/*`) |

**crm BFF** (`config.properties` อ่านผ่าน `PROP.getConfig`)

| key | ใช้ที่ | ผล |
|---|---|---|
| `triplesale.api.base` | `TriplesaleApi.java:31-33` | host ของ sm |
| `triplesale.auth.base` | `TriplesaleApi` | host ของ auth |
| `triplesale.api.contact.add` · `.update` · `.get-contact` · `.get-contact-detail` · `.get-country-all` | `TriplesaleApi.java:229-256` | path เก่าของ contact (legacy) |
| `triplesale.api.prospect_send_employee_id` | `ContractView.java:3311-3319` | `true` = ส่ง `employeeId` ไปกับ P5 |
| `contracts.list.enrich.threads` | `ProspectListService.java:417` | จำนวน thread เติมข้อมูล (ค่าเริ่ม 1) |
| `contracts.list.enrich.cache.sec` | `ProspectListService.java:615`, `:632` | TTL cache รายละเอียด (ค่าเริ่ม 120) |
| `contracts.list.sortby.<key>` | `ProspectListService.java:281-289` | override ค่า `sortBy` |
| `activity.list.source` | `ContactActivityApiService.java:47` | `aggregate` = ใช้ตัวรวมของ BFF แทน C1 (ค่าเริ่มยังไม่ยืนยัน) |
| `activity.list.group.topup` | `ContactActivityApiService.java:595` | เปิด/ปิด workaround เติมแถวย่อย |
| `label.general.monitor.api` | `Data_API.java:818` | `1`/`2` = เขียน log request/response |

---

## 12. ช่องว่าง / ยังไม่ยืนยัน

**สิทธิ์และขอบเขตข้อมูล**
1. `permission.enforce` ค่าเริ่มในโค้ด = false แต่ yml = true → พฤติกรรมจริงขึ้นกับ env (11)
2. เปิด enforce แล้วไม่มี token = **403** (ไม่ใช่ 401) · ปิด enforce แล้วไม่มี header = Spring binding error (น่าจะ 500 — ยังไม่ยืนยัน)
3. "ไม่พบ" / "ไม่มีสิทธิ์" หลายเส้นตอบ **400** (`ValidatorException`): P2/P3 ไม่พบ, S1 ไม่มีสิทธิ์, S3 ไม่พบ, R1 ไม่มีสิทธิ์ · ขณะที่ R3 ตอบ 403/404 ถูกต้อง
4. P4 (list ไฟล์แนบ) ไม่ตรวจบริษัท
5. master lookup ด้วย id ใน P5/P8 และผู้รับผิดชอบงาน (`taskAssigneeId`) ใน S1/S3 ไม่กรองบริษัท
6. C1 / S2 / D1 ไม่มี token = ไม่จำกัดขอบเขตคน · C1 รับ `permUsername` จาก query ได้ (ถูกทับเมื่อมี token)
7. S3 ไม่ตรวจผู้รับผิดชอบ / การมองเห็น lead · ใครมี `CRM_Schedule_Edit` แก้ได้ทุกนัดในบริษัท
8. P8 ไม่ตรวจ `removestatus` · P2/P3 เปิดลูกค้าที่ถูกลบได้ · S1/R1 ไม่ตรวจ `removestatus` ของ lead
9. ค้นข้อความด้วย LIKE ไม่ escape `%` `_`
10. BFF ยังเขียน DB ตรง: `ensureForProspect` (`ggwsunprospectinfo`) ก่อนอัปโหลดไฟล์/รูป · `ProspectUpdateServlet` เขียน `ggwprospect` ตรง (ยังเปิดอยู่)

**ความถูกต้องของข้อมูล**
11. `genid` ไม่มี lock · R1 ออกเลขก่อนตรวจ (เลขหาย) · txno สุ่ม 4 หลักชนได้ · `detailorderno = MAX + 100` ไม่มี lock (P9, R1)
12. เวลาเก็บไม่มี time zone (`LocalDateTime` / `timestamp`)
13. การติดต่ออัตโนมัติตอนปิดนัด (S3/R6) เป็น best-effort แต่อยู่ transaction เดียวกัน → exception จาก JPA อาจทำ rollback ทั้งการแก้นัด (ยังไม่ยืนยัน)
14. P5 ทาง merge **ไม่สร้าง lead** แต่ BFF ถือว่า P5 สร้าง lead เสมอ → ลูกค้าที่ merge ไม่มี lead ใหม่
15. P5 tier 2 เทียบเบอร์ที่ normalize แล้วกับคอลัมน์ดิบ · 409 tier 1 คืน code/name ของ MCK ไม่ใช่ของ prospect
16. P6 (`/prospects/chat`) ไม่ใช้ `ggwBranchId` ที่ส่งมา และไม่รัน validator กลุ่ม OnCreate
17. P3 cache 60 วินาที → แก้แล้วการ์ดยังเห็นค่าเก่าได้ (ยังไม่ยืนยันว่ามี evict)
18. ไม่มีโค้ดใน sm ตั้ง `schedule.status = 'cancel'` · ตัวกรองนี้มีผลกับข้อมูลเก่าเท่านั้น (ยังไม่ยืนยัน)
19. `ScheduleStatusServlet` เอาติ๊กออก (success → doing) จะโดน sm ปฏิเสธ 400 เพราะสถานะสำเร็จถูกล็อก
20. หน้าเว็บส่ง `remark: ''` ทุกครั้งที่แก้นัด → S3 ล้าง remark เดิม
21. `ProspectAvatarServlet` ส่ง `attachFileBase64` แต่ P9 บังคับ `fileContentBase64` → น่าจะ 400 กับ sm รุ่นที่อ่าน (ยังไม่ยืนยันกับ sm ที่ deploy)
22. ตาราง `ggwsunprospectinfo` (BFF) กับ `sunprospectinfo` (sm) — ยังไม่ยืนยันว่าเป็นตัวเดียวกัน

**การตรวจค่า / แบ่งหน้า**
23. ไม่มี `@Size` ในทุก DTO · sm ไม่ตรวจขนาด/ชนิดไฟล์ (BFF ตรวจแค่นามสกุลของเอกสาร ไม่ตรวจรูป)
24. P1 `page < 1` → offset ติดลบ · D1 `perPage = 0` → `totalPages = Integer.MAX_VALUE` · C1 `pageNo` เริ่ม 0 และไม่มีเพดาน `pageSize`
25. S1 วันที่/เวลาผิดรูป → 500 · `type` ตัวเล็กน่าจะ 400 · S3 ไม่มี `@Valid`
26. `appointment_status` เป็นข้อความอิสระ · summary นับเฉพาะค่าที่รู้จัก
27. S2 board ดึงทุกแถวมาตัดหน้าในหน่วยความจำ · week/month ไม่คำนวณช่วงวันให้เอง (ต้องส่ง dateFrom/dateTo)
28. BFF `DashboardApiService` ส่ง `pageSize=500` ซึ่ง P1 ไม่รู้จัก → ได้ 20 แถว

**แดชบอร์ดพนักงานขาย / การติดต่อ**
29. D1 สถิติไม่กรอง `lead_status = new` แต่รายการกรอง · D2 รวมรายการที่ยกเลิก และอ่าน `assign_toname` (ว่างในแถวใหม่) · D3 `>= date` ไม่ใช่วันเดียว + `LIMIT 10` + RowMapper อ่านคอลัมน์ที่ไม่ได้ SELECT (น่าจะ 500)
30. ไม่พบผู้เรียก D1–D3, C2, C3 ใน crm (อาจเป็นแอปมือถือ — ยังไม่ยืนยัน)
31. `fetchContactHistory` (C3) ไม่กรอง `ca.removestatus` · C1 `statusSummary` ไม่สนตัวกรองอื่น · C1 เรียงชื่อไม่ใช้ collation ไทย (ต่างจาก P1)
32. ไม่มี reminder / นัดซ้ำ / เลยกำหนด ใน sm
33. `/leads/schedules/cancel` ไม่มีจริง (BFF เตรียม URL ไว้)
34. R5 (`POST /leads/schedules`) ยังไม่ได้อ่านเนื้อครบ · R4 ยังไม่ยืนยันว่าใช้ตรรกะเดียวกับ C3
35. comment ของ BFF หลายจุดอ้างพฤติกรรม sm รุ่นที่ deploy (เช่น P5 ตอบ 500 เมื่อ `age = 0` หรือส่ง `employeeId` จริง) ซึ่ง**ไม่พบ**ในโค้ด sm ที่อ่าน → รุ่นที่ deploy อาจต่างจาก `develop @a1ba378`

---

## 13. สิ่งที่ระบบใหม่ต้องมี (checklist)

> ข้อที่ระบบเดิมทำไม่ดี (ส่วน 12) ไม่ต้องทำตาม · ให้ทำ "พฤติกรรมธุรกิจ" ให้เหมือน แล้วแก้รูป error / ความปลอดภัย ตามมาตรฐานของระบบใหม่

**Prospect**
- [ ] list ลูกค้าแบ่งหน้า · ค้น `searchText` (ชื่อ/เบอร์/รหัส — ดู 3.1) · กรองช่องทางการตลาดหลายค่า, จังหวัด, อำเภอ, พนักงานขายเจ้าของ · เรียง `contactDate` ↑↓ และชื่อ ↑↓ แบบ collation ไทย · ปิดท้ายด้วย id
- [ ] แถว list มีข้อมูลพอสำหรับตาราง (รหัส, เพศ, ประเภท, โซเชียล, ที่อยู่, พนักงานขาย, ทีม, ผู้บันทึก, รูป) **ในเส้นเดียว** — ระบบเดิมต้องยิง quick-view ต่อแถว
- [ ] รายละเอียด + การ์ดสรุป + ข้อมูลขยาย (sun info) + แบบสำรวจ
- [ ] สร้างลูกค้า: บังคับชื่อ, เบอร์, ประเภท, ผลิตภัณฑ์ · กันซ้ำด้วยเบอร์ + เลขบัตร/ผู้เสียภาษี (tier 1 ครบคู่ = 409 ให้ยืนยัน merge · tier 2 ตามกติกา 3.5) · สร้าง key ลูกค้าหลัก · สร้าง lead ให้พร้อมกัน (ตัดสินเรื่องทาง merge ให้ชัด)
- [ ] รหัสลูกค้ารูป `P<ปี ค.ศ. 2 หลักท้าย>-<ลำดับ 5 หลัก>` (ดู 3.5) — ใช้ตัวออกเลขกลางที่กันชน
- [ ] แก้ชื่อ/รหัสลูกค้าแล้วชื่อที่คัดลอกไว้ในตารางอื่นต้องตามทัน (ระบบเดิมใช้ reference-cascade — 3.8) หรือออกแบบให้อ้างด้วย id อย่างเดียว
- [ ] สร้างจากหน้าแชท (ข้อมูลย่อ + ผลิตภัณฑ์ + กลุ่มขั้นตอนแรก)
- [ ] แก้ลูกค้า (แยกข้อมูลหลัก / ข้อมูลขยาย) · ช่องคน 3 ชุดตาม 3.11 (ผู้บันทึก ≠ พนักงานขายเจ้าของ)
- [ ] ไฟล์แนบ: list / อัปโหลด / ลบ · `detailorderno` ขั้นละ 100 · รูปโปรไฟล์แยก · ตรวจชนิดจากเนื้อไฟล์ + เพดานขนาด · ดาวน์โหลดผ่าน API ที่ตรวจสิทธิ์
- [ ] lead ทั้งหมดของลูกค้า 1 ราย (BFF ระบบเดิมต้องวนยิงเอง — `ProspectLeadsServlet`)

**Contact Activity**
- [ ] บันทึกการติดต่อของ lead: ช่องทาง (รายการค่าคงที่: note/manual, call in, call out, sms, email, facebook, line, whatsapp, visit), เนื้อหา, วันเวลาบันทึก (ไม่ส่ง = ตอนนี้)
- [ ] ห้ามบันทึกเมื่อ lead ปิด (`success`/`lost`)
- [ ] lead แบบ workflow: เลือก WFS ด้วยกลุ่มขั้นตอน · กรณี fork ต้องระบุกลุ่ม · กลุ่มที่ปิดแล้วห้ามบันทึก
- [ ] ต้องมีผู้รับผิดชอบก่อนบันทึก
- [ ] สิทธิ์ระดับคน 5 ข้อ + ทำแทน (cover-for) + หัวหน้าที่มองเห็นและมีสิทธิ์ `_Sup` (7.1 ข้อ 9)
- [ ] บันทึกประวัติขั้นตอน (lai + wfs item) เฉพาะเมื่อขั้นตอนเปลี่ยน · ปรับขั้นตอนปัจจุบัน
- [ ] แก้วันเวลาบันทึกย้อนหลังได้ (แม้ lead ปิดแล้ว)
- [ ] รายการ lead ที่มีการติดต่อ: โหมดต่อ lead / ต่อกลุ่มขั้นตอน · ยอดต่อช่องทาง · ติดต่อล่าสุด · นัดล่าสุด · สรุปสถานะ lead · ตัวกรองและการเรียงตาม 4.1 · แบ่งหน้าเริ่ม 1
- [ ] รายละเอียดการติดต่อของ lead / ของ WFS (ประวัติ + นัด/งานที่ยังไม่จบ + SLA ตาม 4.2)
- [ ] การติดต่ออัตโนมัติ `system` ไม่นับในยอดช่องทาง

**Schedule**
- [ ] นัดหมาย / งาน ผูก lead · หัวข้อ + รายละเอียดบังคับ · วันที่ (ไม่ส่ง = วันนี้), เวลา (`allDay` = ไม่มีเวลา), ผู้รับผิดชอบ
- [ ] lead แบบ workflow ต้องระบุกลุ่มขั้นตอนที่มี WFS ทำงาน · สิทธิ์ผู้รับผิดชอบขั้นตอน / lead หรือหัวหน้า `CRM_Schedule_Create_Sup` (5.1)
- [ ] สถานะนัด `scheduled` → `re-schedule` ↔ `scheduled` → `success`/`cancel` (ล็อก) · งาน `doing` → `success`/`cancel` (ล็อก) · ใช้ enum ไม่ใช่ข้อความอิสระ
- [ ] ปิดนัด/งาน (success/cancel) → สร้างการติดต่ออัตโนมัติ (ข้อความตาม 5.3) และผูกขั้นตอน — ให้สำเร็จหรือล้มพร้อมกันแบบชัดเจน
- [ ] มุมมอง list (แยกนัด/งาน แบ่งหน้า) · board (กลุ่มตามสถานะ แบ่งหน้าต่อคอลัมน์) · day/week/month (ตามช่วงวัน) · year (วันที่มีรายการ) · summary ต่อสถานะ · ตัวกรอง 5.2 · เรียง `date_desc`/`date_asc`/`order_*`/`status`
- [ ] แก้บางส่วน (PATCH) ช่องที่ไม่ส่ง = ไม่เปลี่ยน · ตรวจสิทธิ์ระดับคนด้วย (ระบบเดิมไม่ตรวจ) · มี version กันแก้ชน
- [ ] ยกเลิกนัด = PATCH สถานะ (ไม่มี endpoint แยก)

**Sales dashboard**
- [ ] สถิติ lead ตามสถานะ/ความร้อน + รายการ lead ใหม่ ตามช่วงเวลา `filterType` 0–5 และผลิตภัณฑ์ (6.1)
- [ ] จุดบนปฏิทินรายเดือน · รายการนัด/งานของวันที่เลือก (ตัดสินให้ชัดว่า "วันเดียว" หรือ "ตั้งแต่วันนั้น" และเพดานจำนวน)

**ทั่วไป**
- [ ] ทุก query กรองบริษัทใน SQL · ข้ามบริษัท/มองไม่เห็น = 404 · ไม่มี token = 401 · เห็นแต่ทำไม่ได้ = 403
- [ ] รายการค่าช่องทาง / สถานะ / ประเภทเป็น enum ที่ประกาศ · ข้อความผู้ใช้หลายภาษา
- [ ] ไม่ต้องมี BFF ชั้นกลางที่แปลงข้อมูลแบบระบบเดิม (enrich รายแถว, alias param, เขียน DB ตรง) — ให้ API ตอบรูปที่หน้าเว็บใช้ได้เลย
