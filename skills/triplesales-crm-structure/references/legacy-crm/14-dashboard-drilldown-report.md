# 14 — Dashboard · Drilldown · รายงาน (Triple Sales CRM เดิม)

> เอกสารนี้อธิบายระบบเดิม (live ที่ uattriplesale / suncrm.acecloud.co.th) เพื่อให้ทีมสร้างระบบใหม่ได้โดยไม่ต้องเปิดโค้ดเดิม · **ไม่ port โค้ด** · ใช้เป็นต้นแบบพฤติกรรมเท่านั้น
> สถานะ: ร่างจากการอ่านซอร์ส (อ่านอย่างเดียว) วันที่ 2026-12-18 · ยังไม่ได้ทดสอบกับระบบจริง

## 0. ขอบเขต · แหล่งข้อมูล · วิธีอ่าน

| ชื่อย่อ | repo | branch @ commit | หน้าที่ |
|---|---|---|---|
| `sm` | triplesale-sm (`/triplesale-service/api/v1/...`) | develop @a1ba378 | REST หลังบ้านของ CRM (Spring Boot, Postgres schema `backoffice`) |
| `crm` | triplesale-crm (WAR, context `/triplesale`) | develop-v3 @7c282c0 | BFF (servlet) + หน้า JSF/PrimeFaces + JS |
| `common` | (lib ที่ `sm` ใช้) | — | ด่าน token / บริษัท / สิทธิ์ (`BranchContextFilter`, `PermissionInterceptor`, `BranchScope`) |
| `dashboard-triplesale-service` | **(ไม่มีซอร์ส)** | — | service แยกที่หน้า dashboard Sun/Gold/KPI/ปฏิทิน เรียก · รู้สัญญาจากฝั่งผู้เรียกเท่านั้น |
| Jasper server | **(ไม่มีซอร์ส)** | — | ตัวสร้าง PDF รายงาน (`/red/rpt/jasperReport` ของ ERP เดิม) · ไม่มี `.jrxml` / SQL ใน repo ใด |

- ทุกข้อเท็จจริงอ้าง `repo/path/File:line` · path ย่อ: `sm/…` = `sm/src/main/java/com/crm/ace/triplesale/…` · `common/…` = `common/src/main/java/com/crm/ace/triplesale/common/…` · `crm/…` = path จริงใน repo crm
- `(ยังไม่ยืนยัน)` = อนุมานหรือยังไม่ได้อ่านโค้ดส่วนนั้น · `BUG:` = พฤติกรรมเดิมที่ผิดแต่ระบบเดิมตั้งใจคงไว้ (ห้าม "แก้ให้ถูก" เงียบ ๆ ถ้าต้องการเลขตรงกับของเดิม — ต้องให้ business ตัดสิน)
- ไม่คัดลอกค่าลับใด ๆ · ไม่ใส่ IP ภายใน · ไม่มีข้อมูลลูกค้าจริง
- ตารางฐานข้อมูลที่อ้าง (schema `backoffice`, `sm/constant/DB_PG.java:4`):

| ค่าคงที่ | ตาราง | อ้าง |
|---|---|---|
| `PROSPECT` | `ggwprospect` | `sm/constant/DB_PG.java:18` |
| `LEAD` | `lead` | `sm/constant/DB_PG.java:50` |
| `LEAD_ACTIVITY_STATUS_ITEM` | `leadactivitystatusitem` (ประวัติขั้นตอนของ lead · 1 แถว = 1 ขั้น · เรียงด้วย `detailorderno`) | `sm/constant/DB_PG.java:52` |
| `CONTACT_ACTIVITY` | `contactactivity` | `sm/constant/DB_PG.java:54` |
| `ACTIVITY_GROUP` | `activitygroup` (กลุ่มขั้นตอน) | `sm/constant/DB_PG.java:59` |
| `ACTIVITY_STEP` | `activitystep` (ขั้นตอน) | `sm/constant/DB_PG.java:60` |
| `HOLIDAY_ITEM` | `holidayyearholidayitem` | `sm/constant/DB_PG.java:62` |
| `SUN_PROSPECT_INFO` | `sunprospectinfo` (ข้อมูลเพิ่มเติมของลูกค้า SUN: CS/PLS/LS/LE/SLA) | `sm/constant/DB_PG.java:85` |
| `MOVEMENT_TYPE_RULE` / `_ITEM` | `movementtyperule` / `movementtyperulemovementtyperuleitem` | `sm/constant/DB_PG.java:94-95` |
| `RV` | `rv` (ใบรับเงิน) | `sm/constant/DB_PG.java:100` |

## 1. ภาพรวมสถาปัตยกรรม

ระบบเดิมมี dashboard **4 ตระกูล** + drilldown + รายงาน ที่วิ่งคนละทาง:

| # | ตระกูล | หน้า (crm) | BFF (crm) | ปลายทาง |
|---|---|---|---|---|
| D1 | Sale Dashboard (หน้าแรกหลัง login) | `index.face` + `crm/web/resources/js/dashboard.js` | `GET /dashboardapi?action=summary|schedules` + ตารางจาก `GET /board/leads` | `sm` `GET /api/v1/dashboard`, `GET /api/v1/dashboard/schedules` (+ API รายการ lead) |
| D2 | Dashboard บริษัท / Sun (กราฟ KPI ลูกค้า, funnel, pipeline, พนักงาน, ตารางลีด) | `pages/dashboard_company.xhtml` (+ `dashboard_sun.xhtml` รุ่นเก่า) | `/dashboard/*` (servlet → `DashboardView`) และ proxy `/dashboard/api/v1/sundashboard/*` | `dashboard-triplesale-service` `/api/v1/sundashboard/*`, `/api/v1/dashboards/overview` **(ไม่มีซอร์ส)** |
| D3 | Dashboard Gold (ปิดใช้) | `pages/dashboard_gold.xhtml` | `/golddashboard/*` (servlet → `GoldDashboardView`) | `{triplesale.api.dashboard}/kpi-gold-service/api/v1/golddashboard/*` **(ไม่มีซอร์ส · คอมเมนต์บอกว่าตอนเขียนได้ 404)** |
| D4 | KPI EventMovement / ปฏิทินงาน (iframe ใน dashboard_company) | `pages/dashboard_kpi_frame.xhtml`, `pages/dashboard_calendar_frame.xhtml` | proxy `/goldapi/*` | `dashboard-triplesale-service` `/api/v1/{path}` **(ไม่มีซอร์ส)** |
| DD | Drilldown 11 รายงาน (T-CS-01 … T-FI-01) | `pages/drilldown.xhtml` | `GET /board/drilldown?action=reports|data` | `sm` `GET /api/v1/drilldown/{code}` |
| R | รายงาน PDF | `pages/report.xhtml` | `/report-pdf`, `/rvreport` | Jasper server ของ ERP เดิม **(ไม่มีซอร์ส)** |

```mermaid
flowchart LR
    B[Browser หน้า JSF + JS] -->|session cookie| F[crm SessionTokenFilter]
    F --> S1[/dashboardapi/]
    F --> S2[/dashboard/* servlets/]
    F --> S3[/dashboard/api/v1/sundashboard/* proxy/]
    F --> S5[/board/drilldown/]
    F --> S6[/report-pdf · /rvreport/]
    B -->|ไม่ผ่าน filter| S4[/goldapi/* proxy/]
    S1 -->|Bearer token ของ user| SM[(sm triplesale-service)]
    S5 -->|Bearer token ของ user| SM
    S2 -->|ไม่ส่ง token · ส่ง ggwBranch ใน query| DTS[(dashboard-triplesale-service ไม่มีซอร์ส)]
    S3 -->|ไม่ส่ง token| DTS
    S4 -->|Bearer token ถ้ามี session| DTS
    S6 --> J[(Jasper server ERP เดิม ไม่มีซอร์ส)]
    SM --> PG[(Postgres backoffice)]
    DTS --> PG2[(ฐานข้อมูลที่ไม่ทราบ ยังไม่ยืนยัน)]
```

## 2. ด่านสิทธิ์และขอบเขตข้อมูล (ใช้ร่วมทุกส่วน)

### 2.1 ฝั่ง `sm`
| ด่าน | ทำอะไร | อ้าง |
|---|---|---|
| `BranchContextFilter` (filter ลำดับแรก) | อ่าน token → ตั้ง "บริษัทที่เลือก" (`ggwbranchid`) ใน ThreadLocal · ผู้ใช้ทั่วไป = บริษัทของ `employeeemployee` · ผู้ใช้หลายบริษัท / super admin = เลือกผ่าน claim `org` (ต้องเป็นบริษัทของตัวเอง) · ยังไม่เลือก = ตอบ **409** `SELECT_ORG_REQUIRED` · ไม่มี token = ไม่ตั้ง (ค่า = 0 "ของกลาง") | `common/security/BranchContextFilter.java` (doFilterInternal, resolve) · `common/security/BranchContext.java:20,59-61` |
| `PermissionInterceptor` | ทุก `/api/**` · method ที่มี `@RequirePermission("X")` → `enforceFromToken`: system user (s000/service) ผ่าน · มี permission code X ในบริษัทที่เลือก ผ่าน · ไม่มี → **403** "ไม่มีสิทธิ์ใช้งาน (X)" | `common/security/PermissionInterceptor.java:27-37` · `sm/service/impl/AccessControlServiceImpl.java:47-49,58-71` · ลงทะเบียน `sm/config/WebMvcConfig.java:39-40` |
| สวิตช์ `permission.enforce` | `true` = บล็อกจริง (ค่า default ใน yml) · `false` = log อย่างเดียว | `sm/src/main/resources/application.yml:112-114` |
| ไม่มี token | username = "" → ไม่มี permission → 403 (เมื่อ enforce=true) (ยังไม่ยืนยันว่า `getPermissionCodes("")` คืนชุดว่างเสมอ) | `sm/service/impl/AccessControlServiceImpl.java:58-71` |
| `BranchScope` | ต่อท้าย `AND <alias>.ggwbranchid = :permBranch` (ข้อมูลธุรกรรม = บริษัทตัวเองเท่านั้น ไม่มีของกลาง · ไม่ยกเว้น system user) | `common/security/BranchScope.java:13-20,37-40,68-70` |
| `PermissionUtil.appendEmployeeScope` | การมองเห็น lead รายใบ (R1–R9: ผู้รับผิดชอบ · ผู้รับผิดชอบร่วม · ผู้รับผิดชอบ WFS ที่ active · พนักงานขาย · หัวหน้าตามต้นไม้ตำแหน่ง · ผู้ทำแทน · lead ที่ยังไม่มีผู้รับผิดชอบ (`employeeid = 0`) ทุกคนในบริษัทเห็น · R9 permission `Customer_Support_Lead_All_View_Only` เห็นทุกใบในบริษัท) · system user / R9 ข้าม visible-set · **ต่อ `BranchScope` เสมอ** | `sm/util/PermissionUtil.java:18-56,71,388-400` |
| error → status | `UnauthorizedException`/JWT ผิด 401 · `ForbiddenException` 403 · `ValidatorException` 400 · `DataNotFoundException` 404 · body/`@Valid` ผิด 400 · `IllegalArgumentException` 400 · SQL ถูก cancel (SQLState `57014` เช่นเกิน `statement_timeout`) → **503** "ใช้เวลาประมวลผลนานเกินกำหนด…" · `DataAccessException` อื่น และ exception อื่นทั้งหมด (รวม param ผิดชนิด — ไม่มี handler เฉพาะ) → **500** `"Internal server error"` detail null | `sm/exception/GlobalExceptionHandler.java:29-97,100-112,131-142,162-175,234-252` |
| statement timeout | ทุก connection ตั้ง `statement_timeout` = `triplesale.postgres.statement-timeout-ms` (env `PG_STATEMENT_TIMEOUT_MS`, default 110000 ms) → query dashboard/drilldown ที่ช้าเกินจะได้ 503 | `sm/src/main/resources/application.yml:51` · `GlobalExceptionHandler.java:144-161` |
| รูป response | `{timestamp (LocalDateTime ISO ไม่มีโซน), status, message, result, meta?, error?}` · ฟิลด์ null ไม่ส่ง | `sm/model/dto/ApiResponse.java` · `Meta {page, perPage, total, totalPages}` `sm/model/dto/Meta.java` |

### 2.2 ฝั่ง `crm` (BFF)
| ด่าน | ทำอะไร | อ้าง |
|---|---|---|
| `SessionTokenFilter` | ครอบ `/pages/*`, `/board/*`, `/rvapi`, `/dashboardapi`, `/dashboard/*`, `/golddashboard/*`, `/api/*`, `/chat-api/*`, `/ai-api/*`, `/help-api/*`, `/rvreceipt`, `/rvreport`, `/report-pdf`, `/docproxy`, `/docattach` · ต้องมี `ss_access_token` ใน session และยังไม่เลย `ss_token_expires` · ไม่ผ่าน: JSF ajax → partial-response redirect · หน้า/`.face`/`/report-pdf`/`/rvreport` → 302 ไป `/index.face?auth=NO_TOKEN|TOKEN_EXPIRED` · API → **401** `{"authRequired":true,"responseCode":..,"message":..}` | `crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:46-53,60-136` |
| **ไม่ครอบ** | `/goldapi/*` และ `/T-*` (Excel drilldown เดิม) และ `/testreport` ไม่อยู่ใน urlPatterns ของ filter → ไม่บังคับ login ที่ BFF | `crm/…/login/SessionTokenFilter.java:46-53` เทียบ `crm/src/java/com/ace/manage/content/GoldApiProxyServlet.java:46` |
| `PageAccessRules` (ตรวจเฉพาะหน้า `.face/.xhtml`) | `dashboard`, `dashboard_sun`, `dashboard_gold`, `dashboard_company`, `dashboard_kpi_frame`, `dashboard_calendar_frame` ต้องมี role `FEATURE_CRM_Dashboard` · `drilldown`, `drilldown_tcs01` ต้องมี `CRM_Dashboard_View` · `report` ต้องมี `FEATURE_CRM_Report` · `tk_dashboard` จงใจไม่ใส่ (เปิดได้ทุกคนที่ login) · super admin ผ่านทุกหน้า · ปิดด่านได้ด้วย `triplesale.page.guard.enabled=false` · ด่านพัง = ปล่อยผ่าน (fail-open) | `crm/…/login/PageAccessRules.java:56-66,114,122` · `crm/…/login/SessionTokenFilter.java` (denyByRole, pageGuardEnabled) |
| API ไม่ตรวจ role ที่ filter | filter ตรวจ role เฉพาะหน้า · API แต่ละเส้นต้องตรวจเอง (ส่วนใหญ่ของ dashboard ไม่ตรวจ — ดูส่วน 5) | `crm/…/login/SessionTokenFilter.java` (javadoc ของ denyByRole) |
| token ที่ส่งต่อ | BFF อ่าน token ของผู้ใช้จาก session `ss_access_token` (ตัด `Bearer ` ออก) แล้วแนบไป `sm` | `crm/src/java/com/ace/utils/TriplesaleApi.java:94-111` |

---

## 3. `sm` — Dashboard API

`DashboardController` (`@RequestMapping("/api/v1/dashboard")` `sm/controller/DashboardController.java:34`) มี 3 method mapping + 1 class mapping (= 4 mapping) · และมี dashboard รุ่นแรกใน `SalesController` (`/api/v1/sales`) ที่ใช้ permission เดียวกัน

### 3.1 `GET /triplesale-service/api/v1/dashboard` — Sale Dashboard (stats + donut + ตารางโอกาสขาย)

| หัวข้อ | รายละเอียด |
|---|---|
| ใครเรียกได้ | ต้องมี permission `CRM_Dashboard_View` (`sm/controller/DashboardController.java:41`) · ผ่าน `BranchContextFilter` ก่อน |
| ผู้เรียกจริง | crm `DashboardApiService.summaryJson` ผ่าน `/dashboardapi?action=summary` (`crm/src/java/com/ace/manage/content/DashboardApiService.java:33-44`) · หน้าเรียกด้วย `page=1&perPage=100` และใช้แค่ `stats` + `stepSummary` — **`items` ไม่ถูกใช้แล้ว** (ตารางดึงจาก `/board/leads` แทน · ส่วน 7.1) |
| params | `movementTypeId` (Long, optional · ≤0 หรือไม่ส่ง = ไม่กรอง `sm/service/impl/DashboardServiceImpl.java:42`) · `startDate`, `endDate` (ISO `yyyy-MM-dd`, optional) · `page` (default 1) · `perPage` (default 20) · header `Authorization` (`sm/controller/DashboardController.java:42-48`) |
| validation | ไม่มี · `page`<1 → offset ติดลบ → SQL error → 500 (ยังไม่ยืนยัน) · `perPage` ไม่มีเพดาน · `perPage=0` → `totalPages` หารศูนย์ (`(int)Math.ceil(x/0.0)`) (`sm/controller/DashboardController.java:55-59`) · วันที่/ตัวเลขรูปผิด → type mismatch ตกที่ handler `Exception` → 500 (ยังไม่ยืนยัน — ไม่มี handler เฉพาะ) |

**ขั้นตอน** (`sm/service/impl/DashboardServiceImpl.java:36-64`)
1. `mt` = movementTypeId ถ้า >0 ไม่งั้น null · `offset = (page-1)*perPage`
2. ถ้ามี token → `permUsername` = `userName` ใน token (`:46-50`)
3. ยิง 4 query (filter ชุดเดียวกันทุกตัว · `@Transactional(readOnly=true)`):
   - `getStats` → `stats`
   - `getGroupSummary` → `stepSummary` (map เป็น `{name, count}`)
   - `getLeadList` → `items` (เติม domain ให้ `attachFile` ด้วย `imageReadService.prependDomain` `:98`)
   - `countItems` → `totalItems` (ไม่ออก JSON · ใช้ทำ `meta`)
4. ตอบ `ApiResponse.success(result, meta)` · `meta = {page, perPage, total = totalItems, totalPages = ceil(total/perPage)}` (`sm/controller/DashboardController.java:55-61`)

**filter ร่วม** `appendCommonFilter` (`sm/repository/postgres/DashboardRepository.java:32-47`):
```sql
WHERE ll.removestatus <> 'remove'
  AND (CAST(:movementTypeId AS bigint) IS NULL OR ll.movementtypeid = :movementTypeId)
  AND (CAST(:startDate AS date) IS NULL OR ll.txdate >= :startDate)
  AND (CAST(:endDate   AS date) IS NULL OR ll.txdate <= :endDate)
  -- ถ้ามี username: AND ll.id IN (visible-set R1–R9) AND ll.ggwbranchid = :permBranch
```
- ฐานวันที่ = `lead.txdate` (วันที่บันทึก lead) · ช่วงรวมทั้งสองปลาย (ถ้า `txdate` เป็น timestamp มีเวลา แถวของวัน `endDate` หลังเที่ยงคืนจะหลุด — ยังไม่ยืนยันชนิดคอลัมน์)
- **ไม่มี token = ไม่ใส่ทั้ง visible-set และ branch** (`:43-46`) · ในทางปฏิบัติถูกบล็อก 403 ก่อนแล้วถ้า `permission.enforce=true` (ส่วน 2.1)

**สูตร KPI** `getStats` (`sm/repository/postgres/DashboardRepository.java:55-84`) — นับ "จำนวน lead" ไม่ใช่ยอดเงิน:

| ฟิลด์ JSON (`stats.*`) | สูตร |
|---|---|
| `total` | `COUNT(*)` ของ lead ที่ผ่าน filter (ทุกสถานะ) |
| `statusNew` | จำนวนที่ `lead_status = 'new'` |
| `statusSuccess` | จำนวนที่ `lead_status IN ('sold','success')` (`success` = ค่าปัจจุบัน · `sold` = ค่าเก่า นับรวม) |
| `statusInactive` | `lead_status = 'inactive'` |
| `statusLost` | `lead_status = 'lost'` |
| `statusActive` | `lead_status = 'active'` |
| `activeHot` / `activeWarm` / `activeCold` | `lead_status='active' AND active_status = 'hot'/'warm'/'cold'` |

- ทุก SUM ครอบ `COALESCE(...,0)` · ไม่มีแถว → 0 ทุกตัว (`:52-53,83`)
- สถานะอื่นที่ไม่อยู่ในรายการ (ถ้ามี) นับเฉพาะใน `total` → `total` อาจ > ผลรวมสถานะ (ยังไม่ยืนยันว่ามีค่าอื่นจริง)
- `activeHot+Warm+Cold` ≤ `statusActive` (active ที่ `active_status` ว่าง/ค่าอื่น ไม่ถูกนับในตัวย่อย)
- ไม่มีเปอร์เซ็นต์ / อัตราแปลง ฝั่ง sm · หน้าเว็บคำนวณเอง (ส่วน 7)

**donut "ลูกค้าตามขั้นตอน"** `getGroupSummary` (`:92-108`):
```sql
SELECT cur.procedurename AS name, COUNT(*) AS cnt
FROM lead ll
JOIN LATERAL (SELECT lai.procedurename FROM leadactivitystatusitem lai
              WHERE lai.leadid = ll.id ORDER BY lai.detailorderno DESC LIMIT 1) cur ON true
<filter ร่วม>
GROUP BY cur.procedurename ORDER BY cur.procedurename
```
- จัดกลุ่มตาม **ชื่อขั้นตอนของแถวประวัติล่าสุด** (detailorderno มากสุด) ไม่ใช่กลุ่มขั้นตอน (แม้ชื่อ DTO/คอมเมนต์จะว่า "กลุ่ม" `sm/model/dto/response/GroupCountDTO.java`)
- lead ที่ไม่มีแถวประวัติเลย **ไม่ปรากฏ** ใน donut (inner lateral join) → ผลรวม donut ≤ `stats.total`
- เรียงตามชื่อ (ตัวอักษร)

**ตารางโอกาสขาย** `getLeadList` (`:117-164`) — 1 แถวต่อ lead:

| ฟิลด์ (`items[]`) | ที่มา |
|---|---|
| `txdate` | `TO_CHAR(ll.txdate,'YYYY-MM-DD')` |
| `prospectName` | `ll.prospectname` (ชื่อที่ copy ไว้ใน lead) |
| `customerTel` | `ggwprospect.customertel` (LEFT JOIN `ll.prospectid = pp.id`) |
| `attachFile` | `pp.attachfile` + domain (`prependDomain`) |
| `leadStatus` | `ll.lead_status` |
| `handlerName` | `assign_toname` ของแถวประวัติล่าสุด · ไม่มี → `ll.assign_toname` |
| `currentGroup` | `proceduregroupname` ของแถวประวัติล่าสุด **เฉพาะเมื่อ** `activitygroup` นั้นยังไม่ถูกลบ และ `usagestatus='release'` · ไม่งั้น `null` |
| `currentStep` | `procedurename` ของแถวประวัติล่าสุด (มีเสมอถ้ามีประวัติ) |
| `usesWorkflowStep` | `EXISTS` กฎ `movementtyperule.txtypeto='WFS'` ที่ `movementtypefromid = ll.movementtypeid` (สินค้านี้ใช้ workflow step ไหม) |

- เรียง `ll.txdate DESC, ll.createtime DESC` แล้ว `LIMIT :perPage OFFSET :offset` (`:148`) · ไม่มี tiebreak ด้วย id → แถวที่ txdate+createtime ซ้ำอาจสลับหน้า
- `countItems` = `COUNT(*)` ด้วย filter เดียวกัน (`:167-173`)
- query ย่อยต่อแถว (correlated subquery ของ handlerName + EXISTS ของ usesWorkflowStep) → ทำงานต่อแถวในหน้า

**ตัวอย่าง response (รูปเท่านั้น)**
```json
{"timestamp":"2026-12-18T10:00:00.000","status":200,"message":"success",
 "result":{"stats":{"total":0,"statusNew":0,"statusSuccess":0,"statusInactive":0,"statusLost":0,
                    "statusActive":0,"activeHot":0,"activeWarm":0,"activeCold":0},
           "stepSummary":[{"name":"<ชื่อขั้นตอน>","count":0}],
           "items":[{"txdate":"2026-01-31","prospectName":"<ชื่อ>","customerTel":"<เบอร์>","attachFile":"<url>",
                     "leadStatus":"new","handlerName":"<ชื่อ>","currentGroup":null,"currentStep":"<ขั้น>",
                     "usesWorkflowStep":true}]},
 "meta":{"page":1,"perPage":20,"total":0,"totalPages":0}}
```

**error**: 403 ไม่มีสิทธิ์ · 409 ยังไม่เลือกบริษัท · 401 token เสีย (JWT exception) · 500 param ผิดชนิด/SQL พัง · 503 query เกินเวลา · side effect: ไม่มี (อ่านอย่างเดียว)

### 3.2 `GET /triplesale-service/api/v1/dashboard/schedules` — widget ปฏิทิน/การ์ดนัดหมาย
- permission `CRM_Schedule_View` (`sm/controller/DashboardController.java:68-75`)
- ส่งต่อทั้งก้อนไป `ScheduleFacade.list(req, authorization)` = logic เดียวกับ `GET /api/v1/schedules` (`sm/service/impl/DashboardServiceImpl.java:66-70`) · รายละเอียด query อยู่ในเอกสารปฏิทิน/นัดหมาย (ไม่ซ้ำที่นี่)
- params (`sm/model/dto/request/ScheduleListReqDTO.java`): `viewMode` (`list` default · `board` · `year` · `day` · `month` · `week`) · `page`=1 · `perPage`=20 · `type` (`appointment`/`task`) · `dateFrom`, `dateTo`, `date` (yyyy-MM-dd · `date` ใช้กับ day → from=to=date) · `search` (topic หรือ prospectName ไม่สนตัวพิมพ์) · `sort` (`latest` default / `oldest`) · `leadId` · `movementTypeId` (= `lead.movementtypeid`) · `serviceId` (= `lead.salegroupid`) · `activityGroupId` · `taskAssigneeId` · `appointmentStatus[]` · `taskStatus[]`
- response `ScheduleListingResDTO` (`sm/model/dto/response/ScheduleListingResDTO.java`): `viewMode` · `summary` (นับตามสถานะต่อประเภท รวม 0) · `list` (list: appointment/task แยกหน้า มี meta แยก) · `appointment`/`task` (board: กลุ่มตามสถานะ) · `marks` (year: วันที่ที่มี ≥1 รายการ) · `items` (day/month/week: แบน)
- BFF ส่งเฉพาะ `viewMode`, `date`, `dateFrom`, `dateTo`, `movementTypeId` (`crm/src/java/com/ace/manage/content/DashboardApiService.java:117-127`)

### 3.3 `POST /triplesale-service/api/v1/dashboard/schedules` — สร้างนัด/งานจาก dashboard
- permission `CRM_Schedule_Create` · body `ScheduleReqDTO` (`@Valid`) · ตอบ **201** `ApiResponse.created({id, txNo, leadTxNo, topic, scheduleType, appointmentDate, appointmentTime, …})` (`sm/controller/DashboardController.java:81-89` · `sm/facade/ScheduleFacade.java:29-41`)
- ส่งต่อ `ScheduleFacade.create` (createBy จาก token) · **หน้า dashboard เดิมไม่ได้ใช้เส้นนี้** — ปุ่มเพิ่มนัด/งานยิงผ่าน `/board/schedule/add` แทน (บันทึกใน `crm/src/java/changelog/changelog_pee:1181`) (ยังไม่ยืนยันกับโค้ดหน้าปัจจุบัน)

### 3.4 `GET /triplesale-service/api/v1/sales` — Sales Dashboard รุ่นแรก (ยังเปิดอยู่)
- permission `CRM_Dashboard_View` (`sm/controller/SalesController.java:29-54`) · ไม่พบผู้เรียกใน crm (grep `api/v1/sales` ไม่เจอ) → น่าจะใช้โดยแอปมือถือ/เว็บอื่น (ยังไม่ยืนยัน)
- params: `page`=1 · `perPage`=20 · `movementTypeCode` (กรอง `ll.movementtypecode`) · `filterType` default `"0"` · `startDate`/`endDate` (ใช้เมื่อ CUSTOM)
- `filterType` (`sm/model/enums/DateFilterType.java:11-16` · รับเลขหรือชื่อ enum ไม่สนตัวพิมพ์ `:25-31`) → ช่วงวัน (คำนวณด้วย `LocalDate.now()` = เวลาเครื่อง server) (`sm/service/impl/SalesReadServiceImpl.java:117-155`):

| code | ชื่อ | start | end |
|---|---|---|---|
| 0 | ALL | (ไม่กรอง) | (ไม่กรอง) |
| 1 | CURRENT_MONTH | วันที่ 1 ของเดือนนี้ | วันสุดท้ายของเดือนนี้ |
| 2 | LAST_MONTH | วันที่ 1 ของเดือนก่อน | วันสุดท้ายของเดือนก่อน |
| 3 | CURRENT_YEAR | 1 ม.ค. ปีนี้ | 31 ธ.ค. ปีนี้ |
| 4 | LAST_YEAR | 1 ม.ค. ปีก่อน | 31 ธ.ค. ปีก่อน |
| 5 | CUSTOM | `startDate` | `endDate` (ขาดตัวใด → 400 "startDate และ endDate จำเป็นต้องระบุสำหรับ CUSTOM filter") |
| อื่น | — | 400 "filterType ไม่ถูกต้อง ค่าที่รับได้คือ 0-5 เท่านั้น" | |

- query (`sm/repository/postgres/SalesRepository.java`):
  - list + count: `lead_status = 'new'` เท่านั้น + `removestatus <> 'remove'` + สินค้า + ช่วง `txdate` + visible-set/branch (`:22-43`) · เรียง `txdate ASC` (`:60`) · คอลัมน์ `txdate, leadDemand(ll.lead_demand), prospectName(pp.name), customerTel, employeeName(ll.employeename), marketingChanelName(pp.marketingchanelname)` (`:49-57`)
  - stats: **ไม่กรอง `lead_status`** (นับทุกสถานะ) · `total, statusNew, statusInactive, statusLost, statusActive, activeHot/Warm/Cold` · **ไม่มี `statusSuccess`** · ไม่มี COALESCE (ไม่มีแถว → `getLong(NULL)`=0) (`:100-149`)
  - ⚠️ ความไม่สอดคล้อง: ตารางแสดงเฉพาะ `new` แต่ KPI นับทุกสถานะ · และไม่ใช้ `success/sold` (ต่างจาก 3.1)
- response `{stats, items}` + `meta` (`sm/model/dto/response/SalesDashboardResponse.java`)

### 3.5 `GET /api/v1/sales/schedule` และ `/sales/schedule-date` (widget นัดหมายรุ่นแรก)
- permission `CRM_Schedule_View` (`sm/controller/SalesController.java:56-79`) · ตาราง `schedule` + `ggwprospect` + `lead` · branch exact (`BranchScope` บน `ss`) + visible-set ของ lead ที่ผูก (`sm/repository/postgres/SalesRepository.java:150-201,202-260`)
- `/schedule-date`: `appointment_date >= :date` · `schedule_type = :scheduleType` (ถ้ามี) · เรียงวัน+เวลา · **LIMIT 10** (`:224-238`)
- ⚠️ `getSalesScheduleDate` อ่านคอลัมน์ `appointmentStatus`, `scheduleType` ที่ SELECT ไม่ได้เลือก (`:252-253` เทียบ `:206-216`) → น่าจะ SQL error ตอน map (ยังไม่ยืนยัน)

---

## 4. `sm` — Drilldown API (11 รายงาน)

### 4.1 ภาพรวม
- `DrilldownController` `@RequestMapping("/api/v1/drilldown")` (`sm/controller/DrilldownController.java:23`) · 11 GET (+ class mapping = 12)
- ทุกเส้น: permission `CRM_Dashboard_View` · `@Transactional(readOnly=true)` · อ่าน Postgres ตรง (เดิม proxy ไป JSP ของ ERP `triplesaleGetDrilldown.jsp` — คอมเมนต์ controller ยังเขียนแบบเดิม) (`sm/service/impl/DrilldownReadServiceImpl.java:259-266`)
- SQL ทุกตัว **จำลองพฤติกรรม ERP ต้นฉบับ (crm_project `DrilldownXxxView`) รวมบั๊ก** เพื่อให้เลขตรงของเดิม · จุดบั๊กมีคอมเมนต์ `BUG:` · ต่างจาก MySQL เดิมตรงที่ใช้ `DISTINCT ON` + tiebreak คงที่แทน loose GROUP BY → เคสคีย์ซ้ำค่าอาจต่างจาก ERP (`sm/repository/postgres/DrilldownRepository.java:16-30`)

| path | report | params | ฐานวันที่ของ filter (`fromdate`/`todate`) | ตัวนับ (total) |
|---|---|---|---|---|
| `/tcs01` | T-CS-01 CS: รับแจก → ชำระ → PLS → ธนาคาร | `page`, `pageSize` (**ไม่รับวันที่**) | (SQL รองรับ `sp.txdate` แต่ service ส่ง null เสมอ `DrilldownReadServiceImpl.java:306-310`) | `COUNT(DISTINCT ll.id)` |
| `/tf1` | T-FI-01 ใบแจ้งหนี้ → ชำระ | `fromdate`,`todate`,`page`,`pageSize` | `case_month` = วันที่ขั้น LS37 ล่าสุด | นับแถว base ที่มี LS37 |
| `/tpls01` | T-PLS-01 ส่งเข้า PLS → ธนาคาร → อนุมัติ | 〃 | `llt.changedate` ของขั้น PLS01 | `COUNT(DISTINCT ll.id)` |
| `/tpls02` | T-PLS-02 แจ้งผล Pre → ส่งเข้า LS | 〃 | `sp.pls_approval_date` | `COUNT(DISTINCT ll.id)` |
| `/tpls03` | T-PLS-03 PLS ส่งเข้าธนาคาร | 〃 | `sp.pls_approval_date` | `COUNT(*)` ของ page_leads |
| `/ls01` | LS-01 รับเคสจาก PLS → ส่งพัสดุ → เข้าธนาคาร | 〃 | `ldasi.changedate` ของขั้น LS01 | `COUNT(DISTINCT sunpp.code)` |
| `/ls02` | LS-02 ส่งเข้าธนาคาร → อนุมัติ (SLA 20 วัน) | 〃 | `case_month` = LS11 ล่าสุด | นับ base ที่มี LS11 |
| `/ls03` | LS-03 ธนาคารขอเอกสารเพิ่ม/ส่งกลับ | 〃 | `case_month` = LS11–LS15 (procedurecode มากสุด) | นับ rep |
| `/ls04` | LS-04 ธนาคารคืนเอกสาร | 〃 | `case_month` = LS16–LS25 (procedurecode มากสุด) | นับ rep |
| `/ls05` | LS-05 PLS คืนเคสให้ LS | 〃 | `case_month` = LS39 ล่าสุด | นับ base |
| `/tle01` | T-LE-01 นิติกรรม/สัญญา | 〃 | `sp.ls_bank_approval_date` | `COUNT(DISTINCT ll.id)` |

**params ร่วม** (`sm/controller/DrilldownController.java:33-153` · `sm/service/impl/DrilldownReadServiceImpl.java:274-293`):
- `fromdate`, `todate`: String optional · trim · ว่าง = ไม่กรอง · ใน SQL `CAST(:x AS date)` → รูปที่ Postgres อ่านได้ (BFF ส่ง `yyyy-MM-dd`) · รูปผิด → SQL error → `DataAccessException` → 500 (ยังไม่ยืนยันด้วยการเรียกจริง) · query ช้าเกิน statement timeout → 503
- ช่วงวันรวมทั้งสองปลาย บน `(col)::date` (`DrilldownRepository.java:137-140`)
- `page` default 1 (ค่า <1 ถือเป็น 1) · `pageSize` default **100** (ค่า <1 ถือเป็น 1 · **ไม่มีเพดาน**)
- response: `ApiResponse.success({items, total})` **ไม่มี `meta`** · `items[]` = Map ที่ key = alias ของ SQL **ตัวพิมพ์ใหญ่** · ค่า = ค่าดิบจาก DB (วันที่เป็น timestamp/date ดิบ ไม่ format) ยกเว้น `MTH` ที่ format แล้ว (`DrilldownRepository.java:19-21,37-46`)

**ขอบเขตข้อมูล**
- ทุก report ล็อก `sunprospectinfo.ggwbranchid = :branchId` (บริษัทที่เลือก) · ไม่มีบริษัท = 0 → ไม่เจอแถวใดเลย (fail-closed) (`DrilldownRepository.java:48-57`)
- ⚠️ **ไม่มี visible-set รายคน** (ไม่เรียก `PermissionUtil`) → ใครมี `CRM_Dashboard_View` เห็น lead ทุกใบของบริษัทใน drilldown
- ตารางที่ JOIN ต่อ (`rv`, `contactactivity`, `holidayyearholidayitem`, `activitystep`) ไม่กรองบริษัท (ผูกด้วย txno/lead id แทน)

### 4.2 สูตรช่วยที่ใช้ร่วม (ย้ายมาจาก Java ของ ERP)

| ชื่อ | สูตร | บั๊กที่คงไว้ | อ้าง |
|---|---|---|---|
| **วันทำงาน (ตัดเสาร์-อาทิตย์)** `weekendOnlyDays(s,e)` | `s = COALESCE(s::date, CURRENT_DATE)` · `e = COALESCE(e::date, CURRENT_DATE)` · ถ้า `e < s` → 0 · ไม่งั้น `(e − s) − จำนวนวันเสาร์ใน [s,e] − จำนวนวันอาทิตย์ใน [s,e]` · เสาร์แรก = `s + ((6 − isodow(s) + 7) % 7)` · จำนวน = ถ้าเสาร์แรก > e → 0 ไม่งั้น `floor((e − เสาร์แรก)/7) + 1` (อาทิตย์ใช้ 7 แทน 6) | `(e−s)` ไม่นับวันเริ่ม แต่เสาร์-อาทิตย์นับทั้งสองปลาย → **ติดลบได้** (s=e=วันเสาร์ → −1) · ไม่หักวันหยุดนักขัตฤกษ์ · ค่าว่างแทนด้วย "วันนี้" (เลขโตขึ้นทุกวันจนกว่าขั้นถัดไปจะเกิด) | `DrilldownRepository.java:71-85` |
| **วันทำงาน (ตัดเสาร์-อาทิตย์ + วันหยุด)** `weekendHolidayDays(s,e)` | สูตรเดียวกัน แล้วลบ `COUNT(*) FROM holidayyearholidayitem WHERE holidaydate BETWEEN s AND e` | วันหยุดที่ตรงเสาร์-อาทิตย์ **ถูกหัก 2 ครั้ง** · ตารางวันหยุดไม่กรองบริษัท/ปี | `:87-102` |
| **ผลต่างวันแบบ ms** `msDayDiff(a,b)` | `TRUNC(EPOCH(a::timestamp − b::timestamp) / 86400)::int` (ตัดเศษเข้าหาศูนย์) · a หรือ b เป็น null → null | ไม่ใช่การลบวันที่ — ถ้ามีเวลาในวันจะต่างจาก `a::date − b::date` ได้ 1 วัน | `:104-112` |
| **เงิน** `currency(col)` | null → `''` · ข้อความที่เป็นตัวเลข (`^[+-]?((\d+\.?\d*)|(\.\d+))$` หลัง BTRIM) → `ROUND(numeric)` เป็นจำนวนเต็ม แล้ว `TO_CHAR(...,'FM999,999,999,999,999,990')` (คั่นหลักพัน ไม่มีทศนิยม) · อื่น ๆ → คืนข้อความดิบ | คอลัมน์เงินส่วนใหญ่เป็น varchar (บางตัวมี comma อยู่แล้ว → ไม่ match regex → คืนดิบ) | `:114-127` |
| **เป้าเดือน** `targetMonthYear(m,y)` | `m = ''` → `y` · `y = ''` → `m` · อื่น ๆ → `COALESCE(m,'null') || '/' || COALESCE(y,'null')` | ค่า NULL กลายเป็นสตริง `'null'` (เช่น `null/2026`) | `:129-134` |
| **ช่วงวัน** `dateRange(col)` | `(:fromdate IS NULL OR col::date >= :fromdate) AND (:todate IS NULL OR col::date <= :todate)` | — | `:136-140` |
| **MTH** | `TO_CHAR(<ฐานวันที่>, 'MM/YYYY')` (T-CS-01, T-PLS-01) หรือ `'Mon/YYYY'` (ที่เหลือ เช่น `Jan/2026`) | รูปไม่เหมือนกันระหว่าง report | ตามแต่ละ report |

คำย่อขั้นตอน (procedurecode) ที่ใช้: กลุ่ม `CS`, `PLS`, `LS`, `LE`, `FI`, `RV` · ขั้นสำคัญ: `PLS01` ส่งเข้า PLS · `PLS06/07/08` ส่งเข้าธนาคาร · `PLS17/19` มีบ้าน/แบบบ้าน (Yes) · `PLS18/20` (No) · `LS01` รับเคส · `LS07` ลูกค้าส่งเอกสาร · `LS08` LS ได้รับเอกสาร · `LS11`–`LS15` ส่งเข้าธนาคารครั้งที่ 1–5 · `LS16/21`, `LS17/22`, `LS18/23`, `LS19/24`, `LS20/25` ธนาคารขอ/คืนเอกสารครั้งที่ 1–5 · `LS33` อนุมัติ · `LS37` ธนาคารอนุมัติ (case month ของ FI) · `LS39` PLS คืนเคส · `LE02` ลงทะเบียน · `LE06`, `LE06-1`, `LE09`, `LE10` (เซ็นไทย), `LE20` · `FI02` ส่งใบแจ้งหนี้ · `FI04` ชำระแล้ว · `RV%` ชำระ (ความหมายจากชื่อคอลัมน์/คอมเมนต์ — ยังไม่ยืนยันกับ master `activitystep`)

### 4.3 T-CS-01 `GET /api/v1/drilldown/tcs01`
แหล่ง: `DrilldownRepository.java:142-244`
- **ฐาน**: แถวประวัติกลุ่ม `CS` (`llt.proceduregroupcode='CS'`) JOIN `lead` JOIN `ggwprospect` JOIN `sunprospectinfo` (ผูก `sp.prospectid = pp.id`) · บริษัท `sp.ggwbranchid`
- **1 แถวต่อ lead**: แถว CS ที่ `detailorderno` มากสุด (tiebreak `sp.id DESC`)
- **เรียง**: `sp.txdate DESC NULLS LAST, lead_id` แล้วแบ่งหน้า

| key | สูตร |
|---|---|
| `MTH` | `TO_CHAR(sp.txdate,'MM/YYYY')` |
| `TXDATE` | `sp.txdate` (วันที่รับแจก) |
| `ASSIGN_TONAME` | `llt.assign_toname` ของแถว CS ล่าสุด |
| `CUSTOMER_CODE` / `CUSTOMER_NAME` / `CURRENT_COUNTRY` | `pp.code` / `pp.name` / `pp.countryname` |
| `PROFILE` | 4 ส่วนคั่นช่องว่าง: (`cs_type_service`: prep→`Prep`, pre_app→`PreApp`, อื่น/null→`ไม่ระบุ`) (`cs_vip`: `VIP`/`N-VIP`/`ไม่ระบุ`) (`cs_translate`: Y→`Yes`, N→`No`, อื่น→`ไม่ระบุ`) (`cs_income_type`: `Owner`/`E`/`SE`/`ไม่ระบุ`) |
| `TARGET_MONTH_YEAR` | `targetMonthYear(ll.target_month, ll.target_yearname)` |
| `PROCEDURENAME` | ชื่อขั้นของแถว CS ที่ detailorderno มากสุด (tie: proceduregroupcode DESC, procedurecode DESC) · `''` ถ้าโดนบั๊ก substring |
| `CHANGEDATE` | `llt.changedate` ของแถวฐาน |
| `CONTENT` | `contactactivity.content` ที่ `txno = llt.cac_txno` (id ล่าสุด) · ไม่มี → `''` |
| `RVRVTXDATE` | `rv.txdate` ของใบรับเงินล่าสุด (`rv.id DESC`) ที่ `rv.flow_refdocno = lead.txno` (วันที่ลูกค้าชำระ) |
| `SPRVMINUS` | `weekendOnlyDays(sp.txdate, rv.txdate)` (จำนวนวันที่ใช้ — ยังไม่ชำระ = นับถึงวันนี้) |
| `CHANGEDATE_PLS01` | วันที่ขั้น `PLS01` ของ lead ลูก (`lead.flow_refdocno = lead.txno` ของใบนี้ · ลูกล่าสุด id DESC, detailorderno DESC) |
| `PLSMINUS` | `weekendOnlyDays(sp.txdate, CHANGEDATE_PLS01)` (จำนวนวันเข้า PLS) |
| `SLA_CS_01_PLSDATE` | `COALESCE(sp.sla_cs_01_plsdate, 0)` (ค่า SLA ที่เก็บใน sunprospectinfo — ไม่ได้คำนวณ) |
| `CHANGEDATE_PLS_BANK1` | วันที่ขั้น `PLS06` ของ lead ลูก (วันที่เข้าธนาคาร) |
| `PLS_APPROVAL_DATE` | `sp.pls_approval_date` (วันที่อนุมัติ PL) |

- BUG (คงไว้): ต้นฉบับสร้าง IN-list ด้วย `contains()` (เช็ค substring) → lead ที่ id เป็น substring ของ id ที่มาก่อน (เรียงตาม detailorderno แรก) **ไม่มีสถานะแสดง** — จำลองด้วย CTE `skipped` (`:163-177,185-186`)
- "เกิน SLA" ไม่ได้คำนวณใน sm (หัว Excel เดิมมีคอลัมน์นี้ — ดูส่วน 8)

### 4.4 T-PLS-01 `GET /api/v1/drilldown/tpls01`
แหล่ง: `DrilldownRepository.java:246-331`
- **ฐาน**: แถวประวัติขั้น `PLS01` + lead + prospect + sunprospectinfo · ช่วงวันบน `llt.changedate` · 1 แถวต่อ lead (detailorderno มากสุด) · เรียง `llt.changedate DESC NULLS LAST, lead_id`

| key | สูตร |
|---|---|
| `MTH` | `TO_CHAR(llt.changedate,'MM/YYYY')` |
| `ASSIGN_TONAME_LL` / `EMPLOYEENAME` | `ll.assign_toname` / `ll.employeename` |
| `CHANGEDATE`, `STATUS_DATE` | `llt.changedate` (วันที่ส่งเข้า PLS) — สองคีย์ค่าเดียวกัน |
| `CUSTOMER_CODE` / `CUSTOMER_NAME` / `COUNTRY` | `pp.code` / `pp.name` / `pp.countryname` |
| `PROFILE` | 4 บรรทัดคั่นด้วย `CHR(10)`: `cs_type_service` (null/''→`ไม่ระบุ`, prep→`Prep`, pre_app→`PreApp`, อื่น→`''`) · `pls_vip` (null/'N/A'/''→`ไม่ระบุ`, `VIP`→`VIP`, `N-VIP`→`No`, อื่น→`''`) · `pls_transfer` (null/' '/'N/A'→`ไม่ระบุ`, Y→`Yes`, N→`No`) · `pls_type_income` (' '/'N/A'→`ไม่ระบุ`, `Owner`/`E`/`SE`, อื่นรวม null→`''` — ต่างจาก CS-01 ที่ null→`ไม่ระบุ`) |
| `TARGET_MONTH_YEAR` | `targetMonthYear(...)` |
| `PROCEDURENAME` | `llt.procedurename` (ชื่อขั้น PLS01) |
| `CONTENT` | contactactivity ของ `cac_txno` แต่ **id น้อยสุด** (BUG ต้นฉบับ put ทับ) |
| `CHANGEDATE_PLS_BANK1` | วันที่ของขั้นใน `PLS06/07/08` ที่ **procedurecode มากสุด** (BUG: ไม่ใช่วันที่ล่าสุด) ของ lead ที่ txno เดียวกัน |
| `DATE_MINUS_BANK1` | `weekendOnlyDays(llt.changedate, วันที่ PLS06)` — ใช้ **PLS06 อย่างเดียว** (BUG: คนละวันกับคอลัมน์ก่อนหน้า) |
| `SLA_PLS_01_KPI` | **0 เสมอ** (BUG ต้นฉบับไม่เคย set) |
| `PLS_APPROVAL_DATE` | `sp.pls_approval_date` |
| `CHANGEDATE_PLS_BANKPLS_S123` | `weekendOnlyDays(CHANGEDATE_PLS_BANK1, pls_approval_date)` |

### 4.5 T-FI-01 `GET /api/v1/drilldown/tf1`
แหล่ง: `DrilldownRepository.java:333-408`
- **ฐาน**: 1 แถวต่อ prospect (`DISTINCT ON sunpp.prospectid` เรียง `sunpp.id, ld.id, detailorderno, conact.id` = แถวแรกสุด) ที่มี lead และมีประวัติอย่างน้อย 1 แถว · `content` มาจาก contactactivity แรกของแถวนั้น (`conact.lead_txno = ld.txno`)
- ค่าขั้นตอนหาข้าม **ทุก lead ของ prospect** เดียวกัน · เอาแถว `changedate` ล่าสุด (tie detailorderno DESC) (`tf1Step` `:348-355` · ต้นฉบับเทียบ `a.prospectid = sunpp.id` ผิด — sm แก้เป็น prospectid แล้ว `:349,362`)
- เงื่อนไข: ต้องมีขั้น `LS37` (`case_month` ไม่ว่าง) · ช่วงวันบน `case_month` · เรียง `prospectid`

| key | สูตร |
|---|---|
| `MTH` | `TO_CHAR(case_month,'Mon/YYYY')` |
| `EMP_LS` | `assign_toname` ของขั้น LS37 |
| `LS_BANK_APPROVAL_DATE` | `case_month` = วันที่ขั้น LS37 |
| `PPCODE` / `PPNAME` / `PPCOUNTRY` | `sunpp.prospectcode` / `sunpp.prospectname` / `pp.countryname` |
| `REGIST_DATE` | วันที่ขั้น LE02 |
| `SEND_INVOICE_DATE` | วันที่ขั้น FI02 |
| `FI_DAYS` | `msDayDiff(case_month, send_invoice_date)` เมื่อทั้งคู่มีค่า (BUG: กลับด้าน → ปกติติดลบ) |
| `HAVE_SLA` | `FI_DAYS − 2` ถ้า > 0 ไม่งั้น null |
| `PAYDATE` / `PAY_STATUS` | วันที่ / ชื่อขั้น ของขั้น `RV%` ล่าสุด |
| `PAY_DAYS_LATE` | `msDayDiff(paydate, case_month)` เมื่อทั้งคู่มีค่า ไม่งั้น null (BUG: ลบจาก case_month ไม่ใช่วันส่งใบแจ้งหนี้) |
| `HAVE_SLA_2` | `pay_days − 7` ถ้า > 0 (pay_days = 0 เมื่อขาดค่า) ไม่งั้น null |
| `LAST_STATUS` / `LAST_STATUS_DATE` | ชื่อ / วันที่ ของขั้นล่าสุด (ทุกกลุ่ม) |
| `CONTENT` | ดูฐาน |

### 4.6 LS-01 `GET /api/v1/drilldown/ls01`
แหล่ง: `DrilldownRepository.java:410-492`
- **ฐาน**: 1 แถวต่อ `sunpp.code` ที่มีขั้น `LS01` ในช่วงวัน (`ldasi.changedate`) · เลือก LS01 ล่าสุด (changedate DESC, detailorderno DESC, contact id DESC) · เรียง `steptime DESC`
- ค่าขั้นตอนอื่นหาข้ามทุก lead ของ prospect (ล่าสุดตาม changedate)

| key | สูตร |
|---|---|
| `MTH` | `TO_CHAR(steptime,'Mon/YYYY')` (steptime = วันที่ LS01) |
| `SENDBY` / `ASSIGNTO` | `ldasi.emp_loginname` / `ldasi.assign_toname` ของแถว LS01 |
| `CASE_DATE` | steptime |
| `PPCODE` / `PPNAME` / `PPCOUNTRY` | `sunpp.code` / `sunpp.name` / `pp.countryname` |
| `PRE_RESULT` | `currency(sunpp.pls_loan_approval)` |
| `LS_TYPE_PROPERTY` | `COALESCE(ls_loantype,'null') || '/' || COALESCE(ls_type_property,'null')` |
| `LS_PRICE` | `currency(sunpp.ls_price)` |
| `PROJECT_NAME_COUNTRY` | ถ้า `ls_project_name` ไม่ว่าง → `ls_project_name || ',' || COALESCE(ls_country,'null')` ไม่งั้น `''` |
| `LS_STATUS_PROPERTY_LOAN` | `COALESCE(pls_urgency,'null') || ', ' || COALESCE(ls_status_property_loan,'null')` |
| `LS_TRANS_OWNERSHIP` | `sunpp.ls_trans_ownership` |
| `TARGET_MONTH` | `targetMonthYear(ld.target_month, ld.target_yearname)` |
| `LASTSTEP_NAME` / `LASTSTEP_DATE` | ขั้นล่าสุด (ทุกกลุ่ม) |
| `CONTENT` | contactactivity ล่าสุดของ lead (`lead_txno`) |
| `CUST_SENDDOC_DATE` | วันที่ขั้น LS07 |
| `CUST_SENDDOC_DAYS` | `msDayDiff(LS07, steptime)` เมื่อมี LS07 |
| `SLA_SENDOUT` | `GREATEST(msDayDiff(COALESCE(LS07, LOCALTIMESTAMP), steptime) − 7, 0)` (เกิน SLA ส่งเอกสาร 7 วัน · ยังไม่ส่ง = นับถึงตอนนี้) |
| `LS_GETDOCUMENT_DATE` | วันที่ขั้น LS08 |
| `USE_AMOUNT` | `msDayDiff(LS08, LS07)` เมื่อมีทั้งคู่ |
| `LS_SENDBANK_DATE` | วันที่ขั้น LS11 |
| `USEDAYAMOUNT` | `msDayDiff(COALESCE(LS11, LOCALTIMESTAMP), steptime)` |
| `SLA_SEND_BANK` | `GREATEST(USEDAYAMOUNT − 14, 0)` (SLA ส่งธนาคาร 14 วัน) |
| `BANK_APPROVE_DATE` | วันที่ขั้น LS37 |

- BUG: นับวันด้วย ms (`msDayDiff`) ไม่ใช่วันที่ · "วันนี้" = `LOCALTIMESTAMP` (มีเวลา) · `'null'` ติดในข้อความ (`:436-442`)

### 4.7 LS-02 `GET /api/v1/drilldown/ls02`
แหล่ง: `DrilldownRepository.java:494-576`
- **ฐาน**: 1 แถวต่อ `sunpp.prospectcode` ที่มีขั้น LS11 (ไม่กรองวันที่ในฐาน) · ข้อมูลเงิน/ทรัพย์จาก sunprospectinfo · content ล่าสุด
- ค่าขั้นหาข้ามทุก lead ของ prospect (ล่าสุด) · เงื่อนไข `case_month` (= LS11 ล่าสุด) ไม่ว่าง + ช่วงวันบน case_month · เรียง `case_month DESC`

| key | สูตร |
|---|---|
| `MTH` / `CASE_DATE` | `Mon/YYYY` ของ case_month / case_month |
| `EMP_LS` | `assign_toname` ของ LS11 |
| `PPCODE` / `PPNAME` / `PPCOUNTRY` | prospectcode / prospectname / countryname |
| `LS_LOAN_AMOUNT` | `currency(sunpp.ls_loan_amount)` |
| `PROPERTY_DETAILS` | `loantype/type_property` (null → `'null'`) |
| `PROJECT_NAME_COUNTRY` | `COALESCE(project,'null') || ',' || COALESCE(country,'null')` (ไม่มีเช็คว่าง ต่างจาก LS-01) |
| `LS_TRANS_OWNERSHIP` | sunpp |
| `PROCEDURE_STATUS` / `LASTSTEP_DATE` | ชื่อ / วันที่ ขั้นล่าสุด |
| `CONTENT` | contactactivity |
| `SEND_BANK_DAYS_FIRST` | `msDayDiff(laststep_date, case_month)` ถ้ามีทั้งคู่ ไม่งั้น 0 |
| `SEND_BANK_DAYS_LAST` | `GREATEST(msDayDiff(laststep_date, changedate_last_sendbank), 0)` ถ้ามีทั้งคู่ ไม่งั้น 0 · `changedate_last_sendbank` = ล่าสุดใน LS11–LS15 |
| `CHANGEDATE_APPROVE` | วันที่ขั้น LS33 |
| `LS_BANK_APPROVAL_DATE` | `sunpp.ls_bank_approval_date` (ฟิลด์ที่กรอก ไม่ใช่วันที่ขั้น) |
| `LS_LOAN_APPROVAL` | `currency(sunpp.ls_loan_approval)` |
| `SUM_BANK_WORK_DAY` | ถ้ามี approval date และ last_sendbank: `GREATEST(msDayDiff(approval, last_sendbank) − วันหยุดในช่วง, 0)` ไม่งั้น 0 |
| `OVER_BANK_SLA` | `GREATEST(msDayDiff(...) − วันหยุด − 20, 0)` (SLA ธนาคาร 20 วัน) |

- วันหยุด = `COUNT(holidaydate BETWEEN last_sendbank AND approval)` (เทียบ timestamp → วันหยุดของวันเริ่มมักไม่ถูกนับ) · **ไม่ตัดเสาร์-อาทิตย์** ทั้งที่คอลัมน์ชื่อ "วันทำงานธนาคาร" (`:519-530`)

### 4.8 LS-03 `GET /api/v1/drilldown/ls03`
แหล่ง: `DrilldownRepository.java:578-677`
- `grp`: ต่อ prospectcode → `MAX(procedurecode)`, `MIN(procedurecode)` ของแถวกลุ่ม LS (เทียบแบบสตริง)
- `rep`: ต่อ prospectcode เลือก lead แรก (ld.id น้อยสุด) · ค่าขั้นทั้งหมดหาใน **lead นี้เท่านั้น** (`lsStep` `s.leadid = r.lead_id`)
- `case_month` = วันที่ของแถวใน LS11–LS15 ที่ procedurecode มากสุด · กรองช่วงวันบน case_month · เรียง `ppcode`

| key | สูตร |
|---|---|
| `MTH` / `CHANGEDATE_SENDBANK` | `Mon/YYYY` / case_month |
| `ASSIGN_TONAME` | assign_toname ของ LS11 |
| `PPCODE` / `PPNAME` | prospectcode / prospectname |
| `PROCEDURE_STATUS` / `LASTSTEP_DATE` | ชื่อ / วันที่ ของแถวที่ procedurecode = `max_pcode` |
| `CHANGEDATE_APPROVE` | LS33 |
| `CHANGEDATE_BANK_REQUEST1` (br1) / `CHANGEDATE_SENDTO_BANK1` (sb1) | LS16 หรือ LS21 / LS12 |
| `CHANGEDATE_BANK_REQUEST2` (br2) / `CHANGEDATE_SENDTO_BANK2` (sb2) | LS17 หรือ LS22 / LS13 |
| `CHANGEDATE_BANK_REQUEST3` | **= br2** (BUG: ต้นฉบับอ่านค่าครั้งที่ 2 ใส่ครั้งที่ 3 · LS18/LS23 ไม่เคยถูกใช้) |
| `CHANGEDATE_SENDTO_BANK3` (sb3) | LS14 |
| `CHANGEDATE_BANK_LAST_REQUEST` (br4) / `CHANGEDATE_SENDTO_BANK_LASTTIME` (sb4) | LS19 หรือ LS24 / LS15 |
| (brsb5 ภายใน) | LS20 หรือ LS25 |
| `BANK_RETURN_DOC_STATUS` | `'No'` ถ้า (br1, br2, br4, brsb5 ว่างหมด) หรือ (sb4 มี และ brsb5 ว่าง) หรือ (sb3 มี และ br4 ว่าง) หรือ (sb2 มี และ br2 ว่าง) หรือ (sb1 มี และ br2 ว่าง) · ไม่งั้น `'Yes'` ถ้า brsb5 มี / (br4 มี และ sb4 ว่าง) / (br2 มี และ sb3, sb4 ว่าง) / (br2 มี และ sb2, sb3, sb4 ว่าง) / (br1 มี และ sb1–sb4 ว่าง) · ไม่งั้น `''` |
| `BANK_RETURN_DOC_DATE` | เงื่อนไขเดียวกัน คืนค่า br ที่ทำให้เป็น Yes (brsb5 / br4 / br2 / br2 / br1) · No → null |

### 4.9 LS-04 `GET /api/v1/drilldown/ls04`
แหล่ง: `DrilldownRepository.java:679-749`
- `grp` เพิ่ม `stepcode_last = MAX(activitystep.code)` (JOIN `activitystep` ด้วย `procedureid`) · `rep` = lead แรกต่อ prospectcode พร้อมเงินกู้/ทรัพย์/content
- `case_month` = วันที่ของแถว LS16–LS25 ที่ procedurecode มากสุด (วันที่ธนาคารคืนเอกสาร) · ช่วงวันบน case_month · เรียง `ppcode`

| key | สูตร |
|---|---|
| `MTH` / `BANK_RETURN_DOC_DATE` | `Mon/YYYY` / case_month |
| `CHANGEDATE_SENDBANK_DATE` | LS11 ล่าสุด |
| `EMP_LS` | `COALESCE(assign_toname ของ LS11 แถวแรก, ถ้า stepcode_last='LS39' → emp_loginname ของแถว max_pcode ไม่งั้น assign_toname ของแถว min_pcode)` |
| `PPCODE` / `PPNAME` | prospectcode / prospectname |
| `LS_LOAN_AMOUNT` | currency |
| `PROPERTY_DETAILS` | loantype/type_property |
| `LS_TRANS_OWNERSHIP` | sunpp |
| `PROCEDURE_STATUS` / `LASTSTEP_DATE` | แถวที่ procedurecode มากสุด (ไม่กรองกลุ่ม → ข้ามกลุ่มได้ BUG) |
| `CONTENT` | contactactivity แรก |
| `CHANGEDATE_SENDTO_BANK2/3/4` | LS12 / LS13 / LS14 |
| `CHANGEDATE_SENDBANK_LAST` | แถวล่าสุด (detailorderno) ใน LS11–LS15 (BUG: ชื่อว่า LS15) |

### 4.10 LS-05 `GET /api/v1/drilldown/ls05`
แหล่ง: `DrilldownRepository.java:751-818`
- ฐาน: 1 แถวต่อ prospectcode ที่มีขั้น LS39 (lead แรก) · `case_month` = LS39 ล่าสุดของ lead นั้น · ช่วงวันบน case_month · เรียง ppcode

| key | สูตร |
|---|---|
| `MTH` / `PLS_RETURN_DOC_DATE` | `Mon/YYYY` / case_month (**BUG: ค่าเดียวกับ MTH** ไม่มี query แยก) |
| `PLS_RECEIVE_DATE` | LS01 ล่าสุด |
| `EMP_LS` / `EMP_PLS` | `assign_toname` / `emp_loginname` ของ LS01 แถวแรก |
| `PPCODE` / `PPNAME` | prospectcode / prospectname |
| `PLS_LOAN_APPROVAL` | currency |
| `PROPERTY_DETAILS` / `PROJECT_NAME` | `loantype/type_property` / `project,country` (null → 'null') |
| `PREV_CURRENT_STATUS` | `activitystep.name` ที่ `code` = procedurecode มากสุดที่ไม่ใช่ LS39 (เรียงแบบสตริง → BUG: `'LS9' > 'LS40'` ไม่ใช่สถานะก่อนหน้าจริง · lookup `activitystep` ไม่กรองบริษัท + `LIMIT 1` ไม่มีลำดับ) |
| `PREV_STATUS_DATE` | วันที่ของแถวเดียวกัน |
| `PROCEDURE_STATUS` | ชื่อขั้นล่าสุดตาม changedate |
| `CONTENT` | contactactivity แรก |

### 4.11 T-LE-01 `GET /api/v1/drilldown/tle01`
แหล่ง: `DrilldownRepository.java:820-911`
- ฐาน: แถวกลุ่ม `LE` · 1 แถวต่อ lead (detailorderno มากสุด) · ช่วงวันบน `sp.ls_bank_approval_date` · เรียง `ls_bank_approval_date DESC NULLS LAST, lead_id`
- ค่าขั้น LE หาใน lead เดียวกัน (detailorderno ล่าสุด) · FI02/FI04 หาใน **lead ลูก** (`child.flow_refdocno = lead.txno`) · RV จาก `rv.flow_refdocno = lead.txno`

| key | สูตร |
|---|---|
| `MTH` | `TO_CHAR(ls_bank_approval_date,'Mon/YYYY')` |
| `EMPLOYEENAME` | `ll.employeename` |
| `LS_BANK_APPROVAL_DATE` | `sp.ls_bank_approval_date` |
| `PPCODE` / `PPNAME` / `PPCOUNTRY` | pp |
| `LE02_CHANGEDATE` | LE02 |
| `TARGET_MONTH_YEAR` | targetMonthYear |
| `FI02_CHANGEDATE` | FI02 ของ lead ลูก |
| `NUMBER_DAYS_FI` | `weekendHolidayDays(ls_bank_approval_date, FI02)` |
| `RVRVTXDATE` | rv ล่าสุด |
| `LE_PAYMENT_DAYS` | `weekendHolidayDays(FI02, RV)` |
| `PAYMENT_STATUS` | มีขั้น FI04 ใน lead ลูก → `Paid` ไม่งั้น `No Paid` |
| `SIGN_THAI` | มีขั้น LE10 → `Yes` ไม่งั้น `No` |
| `LE_SIGN_CONTRACT_THAI` | `sp.le_sign_contract_thai` |
| `LE_CHANGEDATE_LE06` | LE06 |
| `DAYS_SUBMIT_CONTRACT` | `weekendHolidayDays(RV, LE06)` |
| `LE_CHANGEDATE_LE06_1` / `LE_CHANGEDATE_LE09` | LE06-1 / LE09 |
| `DAYS_CUSTOMER_USE` | `weekendHolidayDays(CURRENT_DATE, LE09)` (**BUG สลับ argument** → ได้ 0 แทบทุกแถว เพราะ LE09 < วันนี้) |
| `PROCEDURENAME` / `CHANGEDATE` | ของแถวฐาน (LE ล่าสุด) |
| `CONTENT` | contactactivity ของ `cac_txno` (id ล่าสุด) |
| `LE_CHANGEDATE_LE20` | LE20 |
| `LS_COST_ESTIMATE` / `LS_LOAN_APPROVAL` / `LE_APPROVE_AMOUNT2` | currency(...) |
| `SLA_LE_01_OVERSEA` | `COALESCE(sp.sla_le_01_oversea,0)` |
| `LS_TRANS_OWNERSHIP` / `LS_LOANTYPE` / `LS_SG_JOINT_LOAN` | sp (BUG: fallback 'ไม่ระบุ' ของ joint loan ไม่เคยทำงาน) |
| `LS_MARRIED_COUPLE` | `'N/A'` → `ไม่ระบุ` ไม่งั้นค่าเดิม |

### 4.12 T-PLS-02 `GET /api/v1/drilldown/tpls02`
แหล่ง: `DrilldownRepository.java:913-980`
- ฐาน: แถวประวัติที่ procedurecode ใน (`LS01`, `PLS17`–`PLS22`) · 1 แถวต่อ lead (detailorderno มากสุด) · ช่วงวันบน `sp.pls_approval_date` · เรียง `lead_id`

| key | สูตร |
|---|---|
| `MTH` | `Mon/YYYY` ของ pls_approval_date |
| `EMPLOYEENAME` / `PLS_APPROVAL_DATE` | ll / sp |
| `CUSTOMER_CODE` / `CUSTOMER_NAME` / `COUNTRY` | `pp.code` / `pp.name` / `pp.current_countryname` |
| `PLS_LOAN_APPROVAL` | currency |
| `PLS_LOAN_PERIOD` / `LS_LOANTYPE` / `LS_TYPE_PROPERTY` / `LS_COUNTRY` / `PLS_RESULT_CUSTOMER` | sp |
| `HAVE_HOUSE` | ขั้นล่าสุดใน PLS17/18/19/20 เป็น PLS17 หรือ PLS19 → `Yes` อื่น ๆ (รวมไม่มี) → `No` |
| `TARGET_MONTH_YEAR` | targetMonthYear |
| `PROCEDURENAME` / `CHANGEDATE` / `CONTENT` | แถวฐาน / contactactivity |
| `CHANGEDATE_LS01` | วันที่ LS01 ของ lead ที่ txno เดียวกัน (BUG lookup ด้วย txno) |
| `SUN_LS` | `weekendHolidayDays(pls_approval_date, CHANGEDATE_LS01)` |
| `SLA_PLS_02_KPI` | `COALESCE(sp.sla_pls_02_kpi,0)` |

### 4.13 T-PLS-03 `GET /api/v1/drilldown/tpls03`
แหล่ง: `DrilldownRepository.java:982-1065`
- `page_leads`: lead ที่มีขั้นใน `PLS06`–`PLS16` + บริษัท + ช่วงวันบน `sp.pls_approval_date` (เทียบตรง ไม่ cast ::date)
- แถวหลัก: แถวประวัติที่ detailorderno มากสุดในกลุ่มขั้นนั้น · เรียง `sp.pls_approval_date DESC` (ไม่มี tiebreak) แล้วแบ่งหน้า

| key | สูตร |
|---|---|
| `MTH` | `Mon/YYYY` ของ pls_approval_date |
| `EMPLOYEENAME` | ll |
| `CHANGEDATE_PLS06` | วันที่ PLS06 ใด ๆ (`LIMIT 1` ไม่มีลำดับ) |
| `PPCODE` / `PPNAME` / `PPCOUNTRY` | pp |
| `HAVE_HOUSE` | มี PLS17 หรือ PLS19 → `Yes` ไม่งั้น `No` |
| `PROCEDURENAME` / `CHANGEDATE` / `CONTENT` | แถวหลัก / contactactivity (LEFT JOIN ตรง → ถ้า txno เดียวมีหลายแถว แถวซ้ำได้ — ยังไม่ยืนยัน) |
| `PLS_APPROVAL_DATE` | sp |
| `DAYS_USED` | `weekendOnlyDays(pls_approval_date, bb.changedate)` |
| `SLA_PLS_03_TOBANK` | `sp.sla_pls_03_tobank` |
| `CONTENT123` | content ของ PLS12/13/14 |

- BUG: `bug_bank123` / `bug_content123` query ทั้งชุดแล้ว `LIMIT 1` → **ได้ค่าแค่ lead เดียว** · lead อื่น `CONTENT123` = null และ `bb.changedate` = null → `DAYS_USED` ถูกนับถึง "วันนี้" (เพราะ `weekendOnlyDays` แทน null ด้วย CURRENT_DATE — คอมเมนต์ใน javadoc เขียนว่า "ว่างตาม" ซึ่งไม่ตรงกับ SQL) (`:1006-1026,1042`)
- JOIN `sunprospectinfo` ในแถวหลักไม่กรองบริษัทซ้ำ → ถ้า prospect มีหลายแถว sunprospectinfo จะได้แถวซ้ำ และ total ไม่ตรงจำนวนแถว (ยังไม่ยืนยันว่ามีหลายแถวจริง)

### 4.14 ข้อควรรู้ของ drilldown ทั้งชุด
- ประวัติ (changelog crm) บันทึกว่าเคยยิงทั้ง 11 เส้นได้ `{"items":[],"total":0}` ทุกเงื่อนไข (ตอนนั้นยังเป็นเวอร์ชันก่อนย้ายมาอ่าน Postgres) (`crm/src/java/changelog/changelog_pee:589`) — ยังไม่ยืนยันสถานะปัจจุบัน
- list กับ count ใช้ filter ชุดเดียวกัน แต่บางรายงาน list อาจซ้ำแถว (TPLS03) → total ≠ แถวจริง
- ทุกรายงานมี correlated subquery ต่อแถว → ช้าเมื่อ pageSize ใหญ่ (ไม่มีเพดาน)

---

## 5. `crm` BFF — servlet ของ dashboard

> หมายเหตุร่วม: `applicationSecurity.xml` ของ Spring Security ตั้ง `/dashboard/**`, `/golddashboard/**`, `/dashboardapi` เป็น `permitAll` (`crm/src/java/applicationSecurity.xml:38-41,82-84`) → ด่านจริงคือ `SessionTokenFilter` (ส่วน 2.2) ซึ่งตรวจแค่ "login แล้ว" ไม่ตรวจ role สำหรับ API

### 5.1 `GET /dashboardapi` — proxy ของ Sale Dashboard (D1)
- servlet `DashboardApiServlet` (`crm/src/java/com/ace/spring/servlet/DashboardApiServlet.java:23-74`) → `DashboardApiService` (`crm/src/java/com/ace/manage/content/DashboardApiService.java`)
- ใครเรียกได้: ผู้ที่ login (filter) · สิทธิ์จริงตัดสินที่ `sm` (token ของผู้ใช้ถูกส่งต่อ)

| `action` | params ที่ส่งต่อ (ค่าว่างไม่ส่ง · URL-encode) | ปลายทาง | อ้าง |
|---|---|---|---|
| `summary` | `movementTypeId`, `startDate`, `endDate`, `page`, `perPage` | `GET {triplesale.api.base}/triplesale-service/api/v1/dashboard` | `DashboardApiServlet.java:36-40` · `DashboardApiService.java:33-44` |
| `schedules` | `viewMode`, `date`, `dateFrom`, `dateTo`, `movementTypeId` | `GET …/api/v1/dashboard/schedules` | `DashboardApiServlet.java:41-46` · `DashboardApiService.java:117-127` |
| อื่น | — | ตอบ 400 `{"message":"unknown action"}` | `DashboardApiServlet.java:47-50` |

- **เติมรูปลูกค้า** (เฉพาะ summary): ถ้า `items[i].attachFile` ว่าง → ดึง `GET /api/v1/prospects?page=1&pageSize=500` แล้ว map `name → attachFile` (เอาตัวแรกที่เจอ) ไปเติมตาม `prospectName` ตรงตัว · พังเงียบ (`DashboardApiService.java:42-112`) — ⚠️ เทียบด้วย "ชื่อ" อาจได้รูปคนอื่นที่ชื่อซ้ำ · ดึงแค่ 500 รายแรก
- response ไม่ใช่ JSON / ว่าง → BFF คืน `{"status":502,"message":"backend ไม่ตอบหรือ response ไม่ใช่ JSON"}` แต่ HTTP status ยัง 200 (`DashboardApiService.java:147-156`) · exception → 500 `{"message":"internal error"}` (`DashboardApiServlet.java:52-56`)
- header ตอบ: `Cache-Control: no-cache, no-store, must-revalidate` (`DashboardApiServlet.java:65-73`)
- ⚠️ `Data_API.sendGET` คืน "" เงียบ ๆ เมื่อ status ไม่ใช่ 200 (บันทึกใน `crm/src/java/changelog/changelog_pee:794`) → 401/403 จาก sm กลายเป็น 502-envelope

### 5.2 `GET /dashboard/api/v1/sundashboard/{path}` — proxy ไป dashboard-triplesale-service (D2)
servlet `DashboardSunApiProxyServlet` (`crm/src/java/com/ace/manage/content/DashboardSunApiProxyServlet.java:41-291`)
1. ตัด `/` หน้า-หลังของ `pathInfo` → ต้องอยู่ใน allowlist ไม่งั้น **404** `{"error":"Unknown dashboard-triplesale-service endpoint: <path>"}` (`:160-175`)
2. allowlist (`:51-89`): `overview`, `daily_trend`, `activitygroup_summary`, `cs_performance`, `top_countries`, `funnel`, `funnel_cs`, `funnel_country`, `latest_step`, `activitygroup`, `stage_summary`, `pipeline`, `pipeline/detail`, `employee_performance`, `employee_performance/steps`, `employee_performance/pending_list`, `employee_performance/completed_list`, `customer_step_groups`, `customer_status_list`, `lead_list`, `lead_list/detail`, `masterdata/{years,months,activity_group,activitystep,employee,movementtype,chanel,country,province,occupation}`
3. ปลายทาง = `{config triplesale.api.dashboard}/dashboard-triplesale-service/api/v1/sundashboard/<path>?<query เดิมทั้งก้อน>` · **ยกเว้น `overview`** → `…/api/v1/dashboards/overview` (`:112-148,181-182,190-192`) · config ว่าง → **503** (`:183-188`)
4. cache ร่วมทั้ง server key = `"sun:" + URL ปลายทางเต็ม` (`:195-208`) · hit → ตอบทันที + header `X-Dashboard-Cache: HIT`
5. ยิง `GET` header `Accept: application/json` เท่านั้น — **ไม่ส่ง Authorization / ไม่เติมบริษัทเอง** (บริษัทมากับ query `ggwBranch` ที่หน้าเว็บประกอบมา) (`:177-180,216-222`) · timeout connect 15s / read 20s
6. ส่ง status + body ของปลายทางกลับตรง ๆ · cache เฉพาะ 2xx ที่ body ไม่ว่าง (`:247-254`) · exception → **502** `{"error":"<message>"}` (`:261-266`)
- ⚠️ ความปลอดภัย: บริษัทถูกกำหนดจาก query ที่ client ส่ง → ผู้ใช้ที่ login แล้วแก้ `ggwBranch` เป็นบริษัทอื่นได้ (ไม่มีการตรวจฝั่ง BFF · ฝั่ง service ไม่มีซอร์ส — ยังไม่ยืนยันว่าตรวจหรือไม่)
- ⚠️ cache key ไม่มีตัวผู้ใช้ → ถ้า service ตอบต่างกันตามผู้ใช้ ข้อมูลจะรั่วข้ามผู้ใช้ภายใน TTL (service ไม่ได้รับ token อยู่แล้ว จึงน่าจะไม่แยกผู้ใช้ — ยังไม่ยืนยัน)

### 5.3 `* /goldapi/{path}` — proxy ทั่วไป (D4)
servlet `GoldApiProxyServlet` (`crm/src/java/com/ace/manage/content/GoldApiProxyServlet.java:46-147`)
- รับทุก method (`service()`) · path ว่าง → 400 `{"error":"missing gold api path"}` (`:60-68`)
- ปลายทาง = `{triplesale.api.dashboard}/dashboard-triplesale-service/api/v1{path}?{qs}` (`:74-85`) · config ว่าง → 502
- แนบ `Authorization: Bearer <ss_access_token>` ถ้ามีใน session (`:95-99`) · POST/PUT/PATCH/DELETE ส่ง body + Content-Type เดิม (`:101-115`) · timeout connect 10s / request 30s (`:54-57,92`)
- คืน status / Content-Type / body ของปลายทาง · exception → 502 (`:117-131`)
- ใช้โดย iframe ปฏิทินงาน (`calendar`, `calendar-task`, `my-task`, `my-task-list`, `my-calendar-list`, `employee-gold`) และ KPI-EventMovement (`masters/*`, `eventmovements*`) (`:16-23`)
- ⚠️ **ไม่อยู่ใน `SessionTokenFilter`** และ **ไม่มี allowlist path/method** → เป็น open proxy ไปทุก endpoint ของ dashboard-triplesale-service (ถ้าไม่มี session ก็ยิงได้แต่ไม่มี token) · ระบบใหม่ต้องไม่ทำแบบนี้

### 5.4 `GET|POST /dashboard/widget-layout?page=overview` — layout การ์ดของแท็บภาพรวม
servlet `DashboardWidgetLayoutServlet` (`crm/src/java/com/ace/manage/content/DashboardWidgetLayoutServlet.java`)
- เก็บเป็น **ไฟล์ JSON บน Tomcat** `<catalina.base>/dashboard-widget-layout/<employeeId>__<page>.json` (ไม่ใช้ DB) · `employeeId` = session `ss_employee_id` (`:71,79,104,191`)
- `page`, `employeeId` ต้องตรง `^[A-Za-z0-9_-]{1,64}$` (กัน path traversal) · page ผิด → ใช้ `overview` (`:64`)
- GET: คืนไฟล์ที่บันทึก หรือ `{"widgets":[]}` (หน้าเว็บ fallback เป็นค่า default เอง) · ไม่มี employee ใน session → 400 (`:92-116`)
- POST body `{"widgets":[{id, visible, order}]}` · กรอง id ที่อนุญาต: `kpiTotal`, `kpiCountries`, `chartTrend`, `chartGroup`, `chartCS`, `chartCountry`, `funnelSource`, `chartStep`, `funnelCs`, `funnelCountry` และ `ms:<label>` (การ์ด milestone · ยาว ≤ 200) · id อื่นทิ้งเงียบ · `visible` default true · `order` default = index · เขียนไฟล์ tmp แล้ว move (atomic) · ตอบ `{"ok":true}` · body ผิด → 400 · เขียนไม่ได้ → 500 (`:47-52,127-200`)
- ⚠️ เก็บบนดิสก์ของเครื่องเดียว → ถ้าหลาย instance layout ไม่ตามผู้ใช้ · ระบบใหม่ควรเก็บในฐาน (ต่อ employee + หน้า)

### 5.5 `GET /dashboard/masterdata-all` และ `/dashboard/masterdata-activitystep`
- `masterdata-all` → `DashboardView.fetchAllMasterdataJson()` คืน `{years, months, province, occupation, employee, country, chanel, activity_group, movementtype}` แต่ละตัว `[{value,label}]` (`crm/src/java/com/ace/manage/content/DashboardMasterdataServlet.java:1-15,68-69`) · cache key `masterdata-all:<ggwbranch ของ session>` (`:49`) · cache เฉพาะเมื่อ body มี `"value"` (`:85-87`) · exception → 500 `{"error":..}`
- `masterdata-activitystep?activitygroup=<CS|PLS|LS|LE…>` (default `CS`) → `fetchActivityStepMasterJson` → `[{value,label}]` · cache key `masterdata-activitystep:<ggwbranch>:<group>` · พัง → `[]` (`crm/src/java/com/ace/manage/content/DashboardActivityStepServlet.java:32-86`)

### 5.6 cache ร่วม `DashboardResponseCache`
- ใน memory (static `ConcurrentHashMap`) ร่วมทั้ง webapp · TTL default 30 วินาที ปรับด้วย `triplesale.api.dashboard.cache.ttl` (วินาที · 0 = ปิด) · เกิน 500 รายการ → ล้างทั้งก้อน · ไม่เก็บ body ว่าง (`crm/src/java/com/ace/manage/content/DashboardResponseCache.java:13,24,27,53,94-100`)
- ล้างทั้งหมดทุกครั้งที่มีคน login สำเร็จ และเมื่อ session ใด ๆ ถูกทำลาย (`crm/src/java/com/ace/manage/content/SharedCaches.java:2-24`)

### 5.7 servlet `/dashboard/*` ที่ห่อ `DashboardView` (Dashboard บริษัท / Sun)

อ้างย่อ: `DV:N` = `crm/src/java/com/ace/manage/content/DashboardView.java:N` · `GDV:N` = `…/GoldDashboardView.java:N` · servlet อยู่โฟลเดอร์ `crm/src/java/com/ace/manage/content/`

**กติการ่วม**
- GET เท่านั้น · trim ทุก param · ว่าง = ค่าเริ่ม · ตอบ JSON + `Cache-Control: no-cache, no-store, must-revalidate`, `Pragma: no-cache`, `Expires: 0`
- exception → **500** `{"error":"<ข้อความ exception>"}` (บางตัวมี key ว่างเพิ่ม)
- "ตัวกรอง 8 ตัว" = `year` (ค่าเริ่ม = ปีปัจจุบัน) + `month`, `cs`, `chanel`, `country`, `occupation`, `province`, `activitygroup` (ค่าเริ่ม `all`)
- servlet สร้าง `new DashboardView()` เอง (ไม่ผ่าน CDI) → `@PostConstruct init()` ไม่ทำงาน → ค่า "สำรองล่าสุด" เป็น null เสมอ (DV:197-221)
- ตรวจแค่ login (`SessionTokenFilter`) · **ไม่ตรวจ role** (`PageAccessRules.pageNameOf` คืน null กับ path ที่ไม่ใช่ `.face/.xhtml` `PageAccessRules.java:139-155`) → ทุกคนที่ login เรียกได้ทุกตัว

| path (servlet) | params นอกจาก 8 ตัว (ค่าเริ่ม) | method ของ view | body สำเร็จ | ว่าง / error | cache |
|---|---|---|---|---|---|
| `/dashboard/overview` (`DashboardOverviewServlet`) | — | `fetchOverviewKpiJson` | KPI (ส่วน 6.3) | ว่าง → `{}` · error 500 | ไม่มี |
| `/dashboard/chart-single` (`DashboardChartSingleServlet`) | `chart`, `fromdate=all`, `todate=all`, `datebasis=contact`, `employee=all`, `movementtype=all`, `group=all` | `groupPanels` → `fetchActivityGroupPanels` · อื่น → `fetchSingleChart` (14 อาร์กิวเมนต์) โดย `employee = employee≠all ? employee : cs` | `{chart, data[, totalClosed, subtitle]}` | ว่าง → `{"chart":X,"data":[]}` · error 500 `{chart,error,data:[]}` | key `chart:<ggwbranch>:<chart>?<queryString ดิบ>` · เก็บเมื่อ 200 และไม่มี `"error"` · header `X-Dashboard-Cache` |
| `/dashboard/charts` (`DashboardChartsServlet`) | — | `fetchAllChartsWithFilters` (legacy QS) | `{trend, group, cs, topCountries, sourceFunnel, step, csFunnel, countryFunnel, groupPanels, pipelineTable, statusKpis, statusEmployees, kpi{…}}` (DV:283-392) | 500 | ไม่มี |
| `/dashboard/months` (`DashboardMonthsServlet`) | `year` | `getMonthsForYear` | `[{value,label}]` label = ม.ค.…ธ.ค. | **error → 200 `[]`** | ไม่มี |
| `/dashboard/pipeline` | `page=1` (<1 → 1) | `fetchPipelineWithFilters` | ส่วน 6.5 | 500 | ไม่มี |
| `/dashboard/pipeline-detail` | `month=all`, `group=all`, `page` | `fetchPipelineDetailWithFilters` | ส่วน 6.6 | ว่าง → `{"people":[],"count":0,"title":"-","subtitle":"-"}` | ไม่มี |
| `/dashboard/leads` | `search=""`, `page` | `fetchLeadListWithFilters` | ส่วน 6.8 | 500 `{error, rows:[]}` | ไม่มี |
| `/dashboard/lead-detail` | `prospectCode` เท่านั้น | `fetchLeadListDetail` | `{prospectCode, count, timeline[]}` | ว่าง → `{prospectCode,count:0,timeline:[]}` (ต่อ prospectCode ลง JSON โดยไม่ escape) | ไม่มี |
| `/dashboard/employee-performance` | `group=CS`, `fromdate`, `todate`, `datebasis=contact`, `employee=all`, `movementtype=all` · **ไม่อ่าน `activitygroup`** · employee=all และ cs≠all → ใช้ cs | `fetchEmployeePerformanceWithFilters` (12 อาร์กิวเมนต์) | ส่วน 6.7 | 500 | ไม่มี |
| `/dashboard/employee-performance-steps` | **`year=all`** (ต่างจากตัวอื่น), `group=CS`, `csCode=""` | `fetchEmployeePerformanceStepsWithFilters` | `[{name, total, pending, pendingAvg, slaDrift…, completed, completedAvg, transition}]` | 500 | ไม่มี |
| `/dashboard/employee-leads` | `group=CS`, `search=""`, `type=pending`, `page` | `type=completed` (ไม่สนตัวพิมพ์) → completed_list · อื่น → pending_list | ส่วน 6.7 | ว่าง → `{"title":"-","subtitle":"-","count":0,"people":[],"type":X}` | ไม่มี |
| `/dashboard/customer_step_groups` | `search`, `page` | `fetchCustomerStepGroupWithFilters` | body ต้นทางดิบ (ส่วน 6.9) | สำรอง `{"currentPage":N,"totalPages":1,"columnName":[],"customerList":[]}` | ไม่มี |
| `/dashboard/customer_status_list` | `search`, `page` | `fetchStatusByCustomerWithFilters` | body ต้นทางดิบ | 〃 | ไม่มี |
| `/dashboard/masterdata-all`, `/dashboard/masterdata-activitystep`, `/dashboard/widget-layout`, `/dashboard/api/v1/sundashboard/*` | ดูส่วน 5.2, 5.4, 5.5 | | | | |

> หน้า company ปัจจุบันเรียกหลายเรื่องผ่าน proxy `sundashboard/*` ตรง (customer_step_groups, customer_status_list, employee_performance/steps, lead_list/detail …) → หน้าใช้ **รูปข้อมูลดิบของ service** ไม่ใช่รูปที่ servlet แปลงแล้ว (`crm/web/pages/dashboard_company.xhtml:4937,5133,5755,6100,7273-7281`) · ตัวไหนยังเรียก servlet อยู่ ยังไม่ยืนยันครบ

### 5.8 `/golddashboard/*` (Gold · ปิดใช้)
- 13 servlet ชื่อเดียวกับ Sun (chart-single, charts, customer_status_list, customer_step_groups, employee-leads, employee-performance, employee-performance-steps, lead-detail, leads, months, overview, pipeline-detail, pipeline) · ไม่มี masterdata / widget-layout / proxy
- ปลายทาง `/kpi-gold-service/api/v1/golddashboard/<endpoint>` ทุกตัว (GDV:73-88) · funnel ตามจังหวัด `funnel_province` แทน `funnel_country` (GDV:1479-1483)
- **ไม่ส่งบริษัท (`ggwBranch`) เลย** · ไม่ URL-encode ค่า (ภาษาไทยน่าจะได้ 400 — ยังไม่ยืนยัน) · master data ยิงทีละตัวด้วย Bearer token ของผู้ใช้ (`Data_API.sendGET` timeout 240s) และใช้ `cs` แทน `employee` · ไม่มี movementtype (GDV:738-785)
- KPI overview: ลองคีย์ `province` / `provinceCount` / `topProvince` / `ng_close` ก่อนคีย์ของ Sun (GDV:3285-3298) · ผลงานพนักงานไม่มี `slaDrift*` (GDV:2364-2481) · สูตรอื่นเหมือน Sun ทุกตัว

---

## 6. `dashboard-triplesale-service` — สัญญาที่ฝั่งผู้เรียกใช้ **(ไม่มีซอร์ส)**

> ทุกอย่างในส่วนนี้มาจากโค้ดผู้เรียก (`DashboardView`, proxy, หน้าเว็บ) · **สูตรนับ/SQL จริงอยู่ใน service นี้ ซึ่งไม่มีซอร์ส** · ชื่อ field ที่ BFF "ลองอ่าน" หลายชื่อแปลว่า BFF เองก็ไม่แน่ใจรูปจริง · ระบบใหม่ต้องนิยามสูตรเอง (ร่วมกับ business)

### 6.1 การเรียก
- base = config `triplesale.api.dashboard` + `/dashboard-triplesale-service/api/v1/<segment>/<endpoint>` · segment = `dashboards` (กราฟ/KPI) หรือ `sundashboard` (ตาราง/master) (DV:87-96, 1372-1452)
- GET `Accept: */*` · **ไม่มี Authorization** · connect 15s / read 20s · non-2xx หรือ exception → null (แล้วกลายเป็นข้อมูลว่าง) · บันทึก `ApiLog` (เมนู Log)
- ⚠️ ไม่ตรงกัน: `DashboardView` ส่ง daily_trend, activitygroup_summary, cs_performance, top_countries, latest_step, lead_breakdown, stage_summary, funnel, funnel_cs, funnel_country, overview ไป segment `dashboards` แต่ proxy ส่งทุกตัวยกเว้น overview ไป `sundashboard` (DV:1459-1532,1767,1950,2065 เทียบ `DashboardSunApiProxyServlet.java:181-182`) → service น่าจะรับได้ทั้งสอง segment (ยังไม่ยืนยัน)
- ค่า filter ที่ไม่เลือก ส่งเป็นตัวอักษร `all` เสมอ (ไม่ละ) · ความหมายฝั่ง service (= ไม่กรอง) ยังไม่ยืนยัน

**query string 2 แบบ**
- legacy (`buildFilterQS` DV:1241-1258): `?year=&month=&cs=&chanel=&country=&occupation=&province=&activitygroup=&ggwBranch=`
- full (`buildFilterQSFull` DV:1270-1290): `?year=&month=&fromdate=&todate=&datebasis=&employee=&chanel=&country=&occupation=&province=&movementtype=&ggwBranch=` (+ `&activitygroup=` ที่ผู้เรียกเติมเอง) · ไม่มี `cs` (คอมเมนต์: service เลิกอ่าน `cs` แล้ว)
- ⚠️ endpoint ที่ยังใช้ legacy (overview จาก `/dashboard/overview`, `/charts`, lead_list, customer_*, employee steps/lists) → ตัวกรอง ช่วงวัน / ฐานวันที่ / พนักงาน / ประเภทรายการ **ไม่มีผล** กับ endpoint เหล่านั้น
- `ggwBranch` (`currentGgwbranch()` DV:100-157): 1) session `ss_branch_code` 2) ถ้าไม่มี → param `ggwBranch`/`ggwbranch` จาก client (ถ้าไม่ใช่ all) 3) `all` (service ไม่กรองบริษัท) · `pipeline/detail` และ `lead_list/detail` **ไม่ส่ง ggwBranch** (DV:3501-3565, 4010-4052)
- `datebasis`: `contact` (วันติดต่อครั้งแรก) · `lead` (วันที่เริ่มกิจกรรม) · `wfs` (วันที่เริ่ม Workflow Step) — ค่าจากหน้าเว็บ (sun ส่วน 7.3) · service ใช้คอลัมน์ไหน ไม่ทราบ

### 6.2 รายการ endpoint
| segment / endpoint | ใช้กับ widget | params พิเศษ | field ที่ BFF อ่าน (ตามลำดับ) |
|---|---|---|---|
| `dashboards/overview` | การ์ด KPI ภาพรวม | legacy หรือ full + activitygroup | ส่วน 6.3 |
| `dashboards/daily_trend` | แนวโน้มลีดรายวัน (line) | — | มี `xAxis`+`series` ใช้ตรง · ไม่งั้น array: วันที่ ← `date, day, contact_date, x, label, name` · จำนวน ← `count, value, y, total, lead, leads, amount` · ข้ามแถวไม่มีวันที่ · ไม่เรียง ไม่เติมวันว่าง (DV:4575-4640) |
| `dashboards/activitygroup_summary` | กลุ่มสถานะ (pie %) | — | ชื่อ ← `group, name, label, step, key, …` · ค่า ← `count, value, total, …` → `[{name,value}]` (DV:1644-1670) |
| `dashboards/cs_performance` | จำนวนลีดที่ดูแลต่อ CS (bar) | — | ชื่อ ← `name, cs, label, employee, csName, employeeName, …` · ค่า ← `value, count, total, leads, …` → `{yAxis, values, total=Σ}` ไม่เรียง (DV:1673-1705) |
| `dashboards/top_countries` | Top 10 ประเทศ/สาขา | — | ชื่อ ← `name, country, label, countryName, …` → `{yAxis, values}` (DV:1708-1737) |
| `dashboards/latest_step` | ขั้นตอนล่าสุด Top 8 | — | ชื่อ ← `name, step, label, stage, stepName, latestStep, …` → `{yAxis, values}` (DV:1896-1925) |
| `dashboards/funnel` · `funnel_cs` · `funnel_country` | funnel แหล่งที่มา / CS / ประเทศ → ปิดเงิน | — | ส่วน 6.4 |
| `dashboards/lead_breakdown` | แท็บ Lead (8 กราฟ) | `&dimension=occupation,businesstype,district,channel,country,team,saleperson` | ส่งต่อทั้งก้อน · ล้ม → `{}` (DV:1497-1507) · **ไม่อยู่ใน allowlist ของ proxy** |
| `dashboards/stage_summary` | การ์ด KPI แท็บ "สถานะตามกลุ่มขั้นตอน" | `&group=` | กลุ่ม ← `group, code, deptCode, department, name` · ค้าง ← `pendingCount, pending` · วันค้างเฉลี่ย ← `avgPendingDays, pendingAvg` · เสร็จ ← `completedCount, completed` · วันเสร็จเฉลี่ย ← `avgCompletedDays, completedAvg` · ส่งต่อ `sla, slaUnit, slaDriftPending, slaDriftCompleted` (DV:3007-3042) |
| `sundashboard/activitygroup` | แท็บ "กลุ่มขั้นตอน" (panel ต่อกลุ่ม) | full + activitygroup | ส่วน 6.5 |
| `sundashboard/pipeline` | แท็บ Pipeline (เดือน × แผนก) | `&page=N` | ส่วน 6.5 |
| `sundashboard/pipeline/detail` | modal รายชื่อในช่อง pipeline | `year, month, group, cs, chanel, country, occupation, province, activitygroup, search=, page` (ไม่มี ggwBranch) | ส่วน 6.6 |
| `sundashboard/employee_performance` | ตารางผลงานพนักงาน | `&group=` | ส่วน 6.7 |
| `sundashboard/employee_performance/steps` | แถวขยายต่อพนักงาน | `&group=&csCode=` | ส่วน 6.7 |
| `sundashboard/employee_performance/pending_list` · `completed_list` | popup รายชื่อค้าง / ทำเสร็จ | `&group=&search=&page=` | ส่วน 6.7 |
| `sundashboard/lead_list` · `lead_list/detail` | แท็บ "ตารางลีดทั้งหมด" + timeline | `&search=&page=` · detail ใช้แค่ `?prospectCode=` | ส่วน 6.8 |
| `sundashboard/customer_step_groups` · `customer_status_list` | แท็บ "ลูกค้าตามกลุ่มขั้นตอน" / "สถานะตามลูกค้า" | `&page=` (+`search`, `activitystep=CSV`) | ส่วน 6.9 |
| `sundashboard/masterdata/{years, months, province, occupation, employee, country, chanel, activity_group, movementtype, activitystep}` | dropdown | `ggwBranch` · `months?year=` · `activitystep?activitygroup=` (ไม่ encode) | ส่วน 6.10 · คอมเมนต์: ไม่ส่งบริษัท → service ตอบ 422 (DV:1042-1093) |

### 6.3 KPI ภาพรวม (`overview`) — `fetchOverviewFromApi` (DV:4159-4272)
1. อ่านแบบซ้อน (outer → inner) เอาค่าแรกที่ > 0 / ข้อความแรกที่ไม่ว่าง:

| KPI | outer | inner |
|---|---|---|
| ลีดทั้งหมด `total` | `alllead, all_lead, totalLead, total_lead, totalLeads, leads` | `total, count, value, qty` |
| ปิดสำเร็จ `closed` | `close_success, closeSuccess, closed, won` | `total, count, value, closed, won` |
| % ปิด `closedPct` | `close_success, closeSuccess, closedPct, successRate` | `percent, percentage, pct, rate` |
| วันเฉลี่ยถึงปิด `avgDays` | `avgDaysToClose, avg_days_to_close, avgDays, averageDays` | `total, value, days, avg` |
| จำนวนประเทศ `countries` | `country, countries, topCountry` | `countryCount, countries_count, countriesCount, country_count, count, total, value` |
| ประเทศอันดับ 1 `topCountry` | 〃 | `topCountry, top_country, topCountryName, name, country, countryName, country_name, label` |
| CS เก็บเงินสำเร็จ `csClose` | `cs_close, csClose, csCloseSuccess, cs_close_success` | `total, count, value, amount` |

2. ไม่ได้ค่า → อ่านคีย์แบน (เช่น `total, totalLeads, …` · `closed, closedCount, won, …` · `closedPct, percentage, …`) (อ่านจาก GDV:3300-3311 · Sun ถือว่าเหมือน — ยังไม่ยืนยัน)
3. **% ปิด คำนวณเอง** ถ้า ≤ 0 และ total > 0 และ closed > 0: `closedPct = round(closed × 100 / total × 10) / 10` (ทศนิยม 1)
4. ไม่มีข้อมูล (total, closed, countries = 0 และไม่มี topCountry) → ไม่อัปเดต
5. output: `{total, totalFmt, closed, closedFmt, closedPct, closedPctFmt, avgDays, avgDaysFmt, countries, topCountry, csClose, csCloseFmt}` · `*Fmt` จำนวนเต็ม = `%,d` · `closedPctFmt`/`avgDaysFmt` = `%.1f` (locale ของ JVM) · ค่าเริ่ม 0 และ `topCountry="-"` (DV:715-732, 4323-4335, 5354-5360, 5548)
6. การ์ด milestone (`ms:<label>`) บนหน้า company มาจาก `milestones[]` ของ API สด (`DashboardWidgetLayoutServlet.java:45-52`) — field ข้างในอยู่ใน 7.2

### 6.4 funnel (`parseFunnelArrayResponse` DV:4495-4566)
- ชื่อ ← `name, label, source, cs, country, key, chanel, channel, csName, countryName, sourceName, …` (ไม่มี → "(ไม่ระบุ)") · `total` ← `total, lead, leads, amount, count, leadCount, totalLeads, qty, …` · `closed` ← `closed, closeAmount, closedCount, success, closedLeads, close, won, …` · % ← `percentage, percent, pct, rate, successRate, closePercent, sharePct`
- สูตร: `v = total` · `max = max(1, max v)` · `grand = Σv` · `sharePct = round((ใช้ % API ถ้าเป็น funnel แหล่งที่มาและ > 0 ไม่งั้น v×100/grand) × 10)/10` · `barPct = round(v×100/max × 10)/10` · ทุกแถว 0 → ถือว่าล้ม · ลำดับตาม service (ไม่เรียง · "Top 10" ไม่ได้บังคับที่ BFF)
- output `[{name, total, closed, sharePct, barPct, closedOnly}]`
- subtitle "X ลีดที่ปิดได้": X = `totalClosed` จาก root/result/data · ≤ 0 → ใช้ KPI closed (DV:1832-1855, 5510-5532)

### 6.5 กลุ่มขั้นตอน (panel) และ Pipeline
**panel** (DV:2244-2391)
- ข้ามกลุ่มรหัส `000` · code ← `code, group, groupCode, deptCode, department, key` (ตัวใหญ่) · ชื่อ/คำอธิบายจาก API หรือค่าคงที่ `DEPT_META`
- steps ← `steps, items, list, rows, data, activities` · ชื่อขั้น ← `name, stepName, label, title, step, activityName, …` · จำนวน ← `count, value, total, lead, leads, …`
- สูตร: `rank = ลำดับ + 1` (ตาม service) · `pct = total > 0 ? round(count × 1000 / total) / 10 : 0` · total ของ panel = 0 → แทนด้วย Σcount **หลัง** คำนวณ pct แล้ว (BUG: pct ค้าง 0)
- `DEPT_META`: CS "Customer Service" `#00d4a8` · AN "Analyze Service" `#9C6F63` · PLS "Pre-Loan Stage" `#4f7cff` · LS "Loan Service" `#ffb84d` · FI "Financial Service" `#ef4444` · LE "Loan Execution" `#a26bff` · CRM "CRM" `#f01685`
- output `[{code, name, subtitle, color, total, steps:[{rank, name, count, pct}]}]`

**pipeline** (DV:2426-2842)
- แถว ← `months, items, rows, data, list` · แผนก ← `groups` / `departments` (string หรือ object) · ไม่มี → `CS, PLS, LS, LE, CRM` (DV:5069)
- เดือน ← `month, m, monthNum, …` (เก็บเฉพาะ 1–12) · label ← API หรือ `ชื่อเดือนไทยเต็ม + "  " + ปี` (2 ช่องว่าง · ปีอ่านไม่ได้ → 2026)
- ค่าต่อแผนก: `values` → `departments` → `groups` → คีย์แบน (`D, d, DCount, D_count, DTotal …`) · ปัดด้วย `Math.round`
- ยอดแถว = API `total/rowTotal/sum` ถ้า > 0 ไม่งั้น Σ · ยอดคอลัมน์ = Σ (มี `yearTotal.values` → ใช้แทน) · รวมทั้งหมด = Σ ยอดแถว (API > 0 → ใช้แทน) · grand = 0 → ล้ม
- หน้า: `currentPage`, `totalPages` · หน้าเว็บตีความ **page = ปี** (ปีปัจจุบัน − (page−1)) (sun:3782)
- สีแผนก `_deptColorOf`: CS `#00d4a8` · PLS `#4f7cff` · LS `#ffb84d` · LE `#a26bff` · CRM `#f01685` · FI `#3ad6dd` · อื่น (รวม AN) `#4f7cff` (ไม่ตรงกับ DEPT_META) (DV:3060-3080)
- output `{groups, departments, months, rows, totals, grandTotal, deptColors, currentPage, totalPages}`

### 6.6 pipeline/detail (DV:3731-4052)
- รายชื่อ ← `items, leads, people, data, rows, list, results` · ต่อคน: รหัส ← `prospectCode, code, leadCode, …` · ชื่อ ← `prospectName, name, …` + นามสกุล ← `prospectLastname, lastName, …` · ขั้น ← `procedureName, step, stepName, latestStep, status` · วันที่ ← `stepEntryDate, date, contactDate, …` · ผู้รับผิดชอบ ← `assignToName, assignTo, csName` · ติดต่อล่าสุด ← `lastContactDate` · วันในขั้น ← `daysInStep, days` · อาชีพ ← `occupation, …` · ประเทศ ← `country, …`
- `title = group + " - " + เดือนไทย + " " + ปี` · `subtitle = "<n> รายชื่อ · ปี <ปี>"` (+ " · หน้า c/t") · `stepColor` = group ตัวเล็ก

### 6.7 ผลงานพนักงาน (แท็บ "สถานะตามกลุ่มขั้นตอน")
- `employee_performance` (DV:3105-3223): code ← `employeeCode, csCode, code, empCode, id` · ชื่อ ← `employeeName, csName, name, …` · แผนก ← `group, dept, department` · `total` ← `totalLead, total, leads, leadCount` · `pending` ← `pendingCount, pending` · `pendingAvg` ← `avgPendingDays, pendingAvg` · `completed` ← `completedCount, completed` · `completedAvg` ← `avgCompletedDays, completedAvg` · `slaDriftPending`, `slaDriftCompleted` · `transition` ← `transition, transitionCount` · จัดเข้าถังตามแผนก (ไม่มี → group ที่ขอ หรือ CS) · `steps: []` (หน้าโหลดทีหลัง)
- `employee_performance/steps`: ชื่อขั้น ← `procedureName, stepName, name, step` + field เดียวกัน
- `pending_list` / `completed_list` (DV:3598-3717): หน้า ← `result.{currentPage, totalPages, totalRecords, pageSize}` · วัน ← `daysPending` (ค้าง) / `daysToComplete` (เสร็จ) · `info` = "ค้าง N วัน" / "✓ เฉลี่ย N วัน" (BUG: N คือของแถวนั้น ไม่ใช่ค่าเฉลี่ย) · `subtitle = "ค้างทำ|ทำต่อแล้ว (<group>) · <totalRecords> คน"` · completed ค้นแล้วว่าง → ยิงซ้ำแบบไม่ค้น
- ความหมาย "ค้าง" / "ทำเสร็จ" / "SLA drift" / "transition" นับอย่างไร **ไม่ทราบ (อยู่ใน service)**

### 6.8 ตารางลีดทั้งหมด (`lead_list`, `lead_list/detail`) (DV:3377-3565)
| ช่อง output | คีย์ต้นทาง |
|---|---|
| ชื่อ | `prospectName, name, firstName` + `prospectLastname, lastName` (รวมเมื่อสองค่าไม่ซ้ำ) |
| `contact_date` (วันที่ติดต่อแรก) | `contactDate, contact_date, date` |
| `code` | `prospectCode, code, leadCode` |
| `country` / `province` | `country, countryName` / `province, provinceName` |
| `source` (แหล่งที่มา) | `channel, channelName, source` |
| `cs` (ผู้รับผิดชอบ) | `csName, cs` |
| `payment_date` (วันเก็บเงิน) | `collectionDate, paymentDate, payment_date` (ขึ้นต้น `0000` → "-") |
| `group` / `last_step` | `group, dept, department` / `latestStep, lastStep, step, procedureName` |
| `job` / `position` | `occupation, job` / `workplacePosition, position` |
| `latest_assigned` / `latest_contact_date` | `latestAssignToName, …` / `latestContactDate, …` |
- ค่าว่าง → "-" · หน้า ← `result.{currentPage, totalPages(1), totalRecords(0), pageSize(20), data[]}` · output `{rows, totalRows, currentPage, totalPages, pageSize}`
- detail (timeline): `contact_date`, `lead_txno` ← `leadTxno, txno` · `group` ← `procedureGroupCode, group` · `step` ← `procedureName, step` · `assigned_to` ← `assignToName, …` · `change_date` ← `changeDate, updateDate`

### 6.9 ลูกค้าตามกลุ่มขั้นตอน / สถานะตามลูกค้า (ส่งต่อดิบ · รูปจากคอมเมนต์ DV:2912-2997)
- `{timestamp, message, responseCode, status, result:{currentPage, totalPages, totalRecords, columnName[], customerList[]}}`
- ลูกค้า: `code, name, occupation, country, latestassignToName, label, total`
- `customer_step_groups`: ต่อแผนก `CS, AN, PLS, LS, FI, LE, CRM` → `{dateIn, dateout, assignToName, dateTotal}` (วันที่เริ่ม / สิ้นสุด / ผู้รับผิดชอบ / วันที่ใช้)
- `customer_status_list`: `step1..stepN` รูปเดียวกัน (กรองด้วย `activitystep=CS01,CS02`)
- `search` ส่งเมื่อไม่ว่างและไม่ใช่ all

### 6.10 master data (DV:947-1235)
- ยิง 9 ตัวพร้อมกัน (pool 9 thread · รอสูงสุด 30s/ตัว · ล้ม → `[]`) · array ← `result, data, items, rows, list`
- `months`: เลขเดือน ← `month, m, monthNum, …, value, id` เก็บ 1–12 ไม่ซ้ำ เรียง → `{value:"N", label:"ม.ค."…}`
- `occupation`: `value = label = name` (service ส่ง `code="0"` ทุกแถว)
- อื่น: `value` ← `value, id, code, key, year, month` · `label` ← `label, name, desc, description, display, text, title`

### 6.11 ค่าเริ่ม / mock / fallback
- bean CDI โหลดข้อมูลตอน start ด้วยปี **2026 ฝังตาย** + legacy QS (DV:767-881) · servlet ไม่ใช้เส้นนี้
- fetch ล้ม → ค่าล่าสุด (null ใน servlet) → รูปว่าง (`[]`, `{"xAxis":[],"series":[]}` …) (DV:229-254, 585-596)
- mock builder (KPI 1840/420/22.8%/14.1 วัน, รายชื่อพนักงาน, step list) ไม่มีผู้เรียก (DV:614-708, 4680-5313) · รายชื่อขั้นตอนใน mock (CS 14 ขั้น เช่น Follow Up Call 1–3, ได้เอกสารลูกค้าแล้ว, ชำระค่าดำเนินการแล้ว, Cancel ก่อนส่งวิเคราะห์ · PLS 17 · LS 5 · LE 1) (DV:5007-5062) เป็นแค่ตัวอย่าง — ชื่อจริงมาจาก master `activitystep`


---

## 7. หน้าเว็บ dashboard (crm) — widget · ที่มาข้อมูล · สูตรฝั่ง client

อ้างย่อ: `index:N` = `crm/web/pages/index.xhtml:N` · `djs:N` = `crm/web/resources/js/dashboard.js:N` · `sun:N` = `crm/web/pages/dashboard_sun.xhtml:N` · `gold:N` = `crm/web/pages/dashboard_gold.xhtml:N` · `tk:N` = `crm/web/pages/tk_dashboard.xhtml:N` · `company:N` = `crm/web/pages/dashboard_company.xhtml:N`

### 7.0 หน้าไหนใช้จริง

| หน้า | บทบาท | สถานะ | ทางเข้า / สิทธิ์ |
|---|---|---|---|
| `pages/index.xhtml` + `resources/js/dashboard.js` | **Sale Dashboard** (หน้าแรกหลัง login `index.face`) | ใช้จริง | เมนูซ้าย "CRM" ต้องมี feature `MODULE_CRM` (`crm/web/WEB-INF/pages/groupedMenu.xhtml:269-277`) · แท็บบน navbar-1 ต้องมี `FEATURE_CRM_Dashboard` (`crm/web/WEB-INF/pages/topbar.xhtml:233-236`) · หลัง login filter ส่งมาที่นี่ (`SessionTokenFilter.java:236`) · **`index` ไม่อยู่ใน `PageAccessRules`** → ทุกคนที่ login เปิดได้ |
| `pages/dashboard.xhtml` → include `dashboard_company.xhtml` | **Dashboard บริษัท** ("Dashboard ลีดเก็บเงิน" ECharts หลายแท็บ) | ใช้จริง | โลโก้ซ้ายบน ต้องมี `FEATURE_CRM_Dashboard` (`groupedMenu.xhtml:225-245`) · include ไม่มีเงื่อนไข — บรรทัดเลือก Gold ตามสาขาถูกคอมเมนต์ (`crm/web/pages/dashboard.xhtml:2014-2015`) |
| `pages/dashboard_sun.xhtml` | ต้นแบบของ company (สาขา SUN) | ไม่มีใคร include · เปิดตรงได้ทาง URL | `FEATURE_CRM_Dashboard` |
| `pages/dashboard_gold.xhtml` | รุ่นสาขา Gold | include ถูกคอมเมนต์ | 〃 |
| `pages/dashboard_calendar_frame.xhtml` / `dashboard_kpi_frame.xhtml` | iframe แท็บ "ปฏิทินงาน" / "KPI-EventMovement" ใน company | ใช้จริง | 〃 |
| `pages/tk_dashboard.xhtml` | แต้ม/คูปองสมาชิก | **mock ทั้งหน้า** (`fetch('tk_dashboard_mock.json')` tk:794) · ซ่อนจากเมนูซ้าย (`groupedMenu.xhtml:246-258` `rendered="false"`) แต่แท็บบน navbar-8 ยังมี (`topbar.xhtml:25-26`) | ไม่อยู่ใน `PageAccessRules` · เนื้อหา render เมื่อมี `CRM_Prospect_View` (tk:548) |
| `web/dashboard.xhtml` (root) | demo ของ template (Chart.js สุ่มค่า) | ของเหลือ — ไม่ต้องทำ | — |
| `web/dashboard/index.xhtml` | dashboard standalone รุ่นแรก ("Dashboard v2.2.4") | legacy · ยังเปิดได้จาก `selectpage.xhtml:31` | อยู่ใต้ `/dashboard/*` ต้อง login |

### 7.1 Sale Dashboard (`index.face`) — widget → field

**ข้อมูลที่หน้าเรียก**

| ชื่อ | URL ที่หน้าเรียก | ปลายทาง |
|---|---|---|
| summary | `../dashboardapi?action=summary&page=1&perPage=100[&movementTypeId][&startDate][&endDate]` (djs:204-212) | sm `GET /api/v1/dashboard` (ส่วน 3.1) |
| schedules | `../dashboardapi?action=schedules&viewMode=list|year|day&dateFrom&dateTo|date[&movementTypeId]` (djs:598-650) | sm `GET /api/v1/dashboard/schedules` (ส่วน 3.2) |
| ตารางโอกาสขาย | `../board/leads?viewMode=list&activityGroupId=0&sortBy=txdate_desc&page=N&perPage=20[&movementTypeId][&dateRangeType=custom&dateFrom&dateTo]` (djs:251-259) | servlet `/board/leads` → API รายการ lead (อยู่นอกเอกสารนี้) |
| สินค้า (movement type) | `../board/movement-types` (djs:534) | — |
| สีกลุ่มขั้นตอน | `../board/master/activity-groups?movementTypeId=` (cache ต่อสินค้า djs:64-80) | — |
| มอบหมายงาน | `../board/sale-groups` · `../board/sale-persons?saleGroupId=` · `../board/employees?saleGroupId=` · `POST ../board/lead-assign {leadId, saleGroupId?, salePersonId?, employeeId?}` (djs:1317-1472) | — |

> ⚠️ ตาราง **ไม่ได้ใช้ `summary.items`** แล้ว (ใช้ `/board/leads`) → การเติมรูปของ BFF (ส่วน 5.1) ไม่มีผลกับหน้าจอ

| widget | ข้อมูล | mapping / สูตร | อ้าง |
|---|---|---|---|
| แถวสถิติ "ลูกค้าทั้งหมด" (`#tsStatsRow`) | `result.stats` | ทั้งหมด=`total` · New=`statusNew` · Success=`statusSuccess` · Inactive=`statusInactive` · Lost=`statusLost` · Active=`statusActive` + จุด 3 สี hot `#EF4444`=`activeHot` · warm `#F59E0B`=`activeWarm` · cold `#3B82F6`=`activeCold` · null→0 · **ไม่คั่นหลักพัน** · label New/Success/… ฝังภาษาอังกฤษ | djs:110-113, 856-885 |
| Donut "ลูกค้าตามขั้นตอน" | `result.stepSummary` (ไม่มี → `groupSummary`) `[{name,count}]` | slice สี `GROUP_PALETTE[i % 8]` = `#1882B0,#02BDE5,#0AA77C,#057C5B,#6043B6,#EB4FA0,#FF8E4E,#4B84FF` · วาด Canvas 2D เอง: `total = Σvalue || 1` · มุม = value/total × 2π เริ่ม −π/2 · `pct = round(value/total×100)` · เลขกลาง = Σcount | djs:54, 106-117, 887-931 |
| legend donut | ชุดเดียวกัน | แสดง 3 อันดับค่ามากสุด (`DONUT_LEGEND_MAX=3`) · ที่เหลือรวมเป็น "+ อีก {n} ขั้นตอน" (tooltip) · hover วง: "name — value (pct%)" | djs:888, 914-960 |
| donut สำรอง | ถ้า summary ไม่มี stepSummary | นับจาก leads **หน้าแรก 20 แถว** ตาม `(step || group).trim()` ว่าง = "ไม่ระบุ" → ไม่ใช่ยอดจริง | djs:366-380, 475-484 |
| หัวการ์ด "โอกาสขาย (n)" | `stats.statusNew` | ใช้ statusNew ถ้ามี ไม่งั้น `meta.total` หรือ `stats.total ?? items.length` | djs:119, 433, 444-458 |
| ตารางโอกาสขาย | `/board/leads` | ชื่อ=`prospectName` + avatar (`prospectAvatar` ผ่าน `../docproxy?url=` ถ้าเป็น http) · โทร=`prospectTel || customerTel` + รหัสประเทศ (format "+66 81-234-5678") · ผู้รับผิดชอบ=`employeeName || salePersonName || salesOwnerName` แสดงเมื่อ assigned ไม่งั้นปุ่ม "มอบหมายงาน" · คอลัมน์ "กลุ่มขั้นตอน/ขั้นตอน" = pill สีกลุ่ม + ชื่อขั้น (หัวเปลี่ยนเป็น "ขั้นตอน" เมื่อสินค้าไม่ใช้ workflow step) · ระดับความสนใจ = pill สี | djs:143-150, 324-357, 975-1014 |
| กรองแถว | ฝั่ง client | **เหลือเฉพาะ `leadStatus === "new"`** (ไม่มี leadStatus → `interest === "NEW"`) | djs:1741-1747 |
| ระดับความสนใจ | `interest = leadStatus=='new' ? 'NEW' : (activeStatus || leadStatus).toUpperCase()` | สี HOT `#EB5050` · WARM `#FF8E4E` · COLD `#4B84FF` · INACTIVE `#6043B6` · NEW `#EB4FA0` · LOST `#8A92A6` · SUCCESS/SOLD `#008B5A` · อื่น `#6B7280` | djs:91-93, 356-357 |
| assigned | `!it.unassigned || !!it.employeeId` (backend flag ค้าง true ได้) | — | djs:324, 975 |
| ชื่อกลุ่ม | `gid = procedureGroupId ?? activityGroupId` · ชื่อ = map จาก activity-groups → `procedureGroupName` → `activityGroupName` · `forwardStatus` แยกด้วย `" - "` | — | djs:333-339 |
| ปฏิทินเดือน | `schedules viewMode=year` → `result.marks` (วันที่ ISO) | วันที่มีนัด: อนาคต `c-hi` · อดีต `c-past` · วันนี้ `c-today` · เลือก `c-sel` · 6 แถว เริ่มอาทิตย์ | djs:598-612, 712-770 |
| การ์ด "นัดลูกค้า" (carousel) | `schedules viewMode=list` ของเดือนที่ดู → `result.list.appointment.items` | วันที่ `dd/MM/yyyy` · เวลา `appointmentTime.slice(0,5)` · ชื่อ `prospectName || topic || "-"` · รูป `prospectImage` · **เบอร์โทรเป็น "-" เสมอ** (ตั้ง "" ไว้) | djs:153-165, 614-632 |
| การ์ด "ตารางงาน" | `result.list.task.items` | เวลา: `allDay` → "ทั้งวัน" ไม่งั้น HH:mm · title=`topic` (+ `(prospectName)`) · `detail` · tag กลุ่ม `activityGroupName` · tag ขั้น `activityStepName` (เมื่อใช้ workflow step) | djs:166-177, 1693-1709 |
| คลิกวันในปฏิทิน | `schedules viewMode=day&date=` | เปลี่ยนเฉพาะการ์ดนัด/งาน (ไม่กระทบสถิติ/ตาราง) | djs:634-650, 839-848 |
| "แผนเดินตลาด" | ไม่มี endpoint | ซ่อน `display:none` · ข้อมูลว่างเสมอ | index:777 · djs:469 |

**ตัวกรอง (Sale Dashboard)**
- สินค้า: รายการจาก `/board/movement-types` (`id, name, usesWorkflowStep`) · ค่าเริ่ม = ที่จำไว้ (ถ้ายังมี) ไม่งั้นตัวแรก · จำใน `ts_dash_selected_mt` / `_wf` / `_name` (localStorage + cookie) · เปลี่ยน → โหลด summary + ปฏิทิน ใหม่ · API ล้ม → ไม่กรอง (djs:493-589)
- ช่วงวันที่ (`<input type=date>` 2 ช่อง): **ค่าเริ่ม to = วันนี้ · from = วันที่ 1 ของเดือนเดียวกันเมื่อ 2 ปีก่อน** (คอมเมนต์ djs:1809 เขียนว่า 3 เดือน แต่โค้ดเป็น 2 ปี) · to < from → สลับ · ไม่จำค่า · ใช้กับ summary (`startDate/endDate`) และตาราง (`dateRangeType=custom`) · **ไม่ใช้กับปฏิทิน/นัด/งาน** (djs:204-212, 251-259, 655-682)
- ไม่มีตัวกรองทีม / พนักงาน (ขอบเขตมาจาก R1–R9 ฝั่ง sm)

**พฤติกรรมที่ต้องทำซ้ำ**
- โหลด 2 ช่วง: เร็ว (summary + schedules) / ช้า (leads) · abort รอบเก่า + sequence guard · GET ซ้ำใช้ตัวเดียว · error → ถือว่าว่าง (`.catch → null`) (djs:190-203, 404-487)
- infinite scroll 20 แถว/หน้า · เหลือ ≤ 80px → โหลดต่อ · เติมจนกล่องเต็ม · กันซ้ำด้วย `id` · retry 1 ครั้งหลัง 800ms · จบเมื่อ `items < 20` หรือ `page >= totalPages` · ได้หน้าที่ไม่มีแถว NEW ติดกัน 5 ครั้ง → เปลี่ยนเป็นปุ่ม "โหลดเพิ่ม" (djs:246, 261-309, 1111-1180)
- ⚠️ สาเหตุ: หัวการ์ดนับ "new ทั้งระบบ" แต่ตารางดึงทุกสถานะแล้วกรองทิ้งฝั่ง client → ระบบใหม่ควรกรอง `status=NEW` ที่ API
- skeleton 6 แถว · empty state รูป + ข้อความ · โหลดไม่ครบ → ป้าย "⚠ โหลดข้อมูลไม่ครบ" (djs:1028-1070)
- มอบหมายสำเร็จ (`status==200` หรือ `message=="success"`) → อัปเดตแถวเดียว + toast · **หน้าไม่ตรวจสิทธิ์ปุ่มมอบหมาย** (djs:976-978, 1431-1472)
- คลิกแถว → `lead_detail.face?…&param_lead_id=<leadId>[&activityGroupId=<gid> ถ้าไม่ใช่ 0]` (djs:1473-1528)
- ปุ่ม "+ เพิ่มนัดหมาย" / "+ เพิ่มงาน" แสดงเมื่อมี `CRM_Schedule_Create` · การ์ดนัด/งาน แสดงเมื่อมี `CRM_Schedule_View` (index:721-762) · เปิด modal กลาง `work_modal` (djs:685-707)
- ไม่มีการจัดการ 401 ในไฟล์นี้ (พึ่ง auth guard กลางของ template — ยังไม่ยืนยันพฤติกรรม)

### 7.2 Dashboard บริษัท (`dashboard_company.xhtml`) + frame KPI + frame ปฏิทิน

> ⚠️ ส่วนนี้ตรวจแค่โครง (grep + อ่านบางช่วง) · ไฟล์ใหญ่ (7,542 บรรทัด · JS ราว 384 KB ที่ `:1081-7541`)
> ✅ **รายละเอียดทีละบรรทัดอยู่ใน [`14a-company-dashboard-detail.md`](14a-company-dashboard-detail.md)** (เพิ่มโดยผู้ตรวจ 18 ธ.ค. 2569): widget → field ทุกตัว · สูตรฝั่ง client ทั้งหมด · ตัวกรอง → query param · การเรียก API ทุกตัว · adapter `_sun*` · frame KPI-EventMovement (CRUD + สูตรวันเป้าหมาย) · frame ปฏิทิน (payload สร้าง/แก้) · ไม่มีการจัดการ 401 ทั้ง 3 ไฟล์ · ข้อ "ยังไม่ยืนยัน" ด้านล่างให้ดูไฟล์ 14a ก่อน
> อ้างย่อ: `DC:N` = `crm/web/pages/dashboard_company.xhtml:N` · `KF:N` = `crm/web/pages/dashboard_kpi_frame.xhtml:N` · `CF:N` = `crm/web/pages/dashboard_calendar_frame.xhtml:N`

**แท็บ 10 อัน** (DC:288-326 · ค่าเริ่ม = `overview`)

| `data-tab` | เนื้อหา | ที่มาข้อมูล |
|---|---|---|
| `calendar` | ปฏิทินนัด/งาน (iframe srcdoc โหลดล่วงหน้า `_dbPrefetchCalendarFrame` DC:6989) | ดู "frame ปฏิทิน" ด้านล่าง |
| `kpi` | ตาราง KPI / EventMovement (iframe srcdoc `_dbLoadKpiFrame` DC:7001) | ดู "frame KPI" ด้านล่าง |
| `overview` | การ์ด KPI + milestone + กราฟ 8 ตัว | `sundashboard/overview` (DC:2195) + `/dashboard/chart-single?chart=` × 8 (DC:1724-1733) |
| `lead` | สัดส่วนลีด (pie/bar/อัตราสำเร็จ DC:3321-3489) | `/dashboard/chart-single?chart=leadBreakdown` (DC:7347) |
| `steps` | panel กลุ่มขั้นตอน (DC:6300) | `chart-single?chart=groupPanels` (DC:6392) |
| `pipeline` | ตาราง เดือน × กลุ่ม + modal รายชื่อ | `sundashboard/pipeline` (DC:4686) · `sundashboard/pipeline/detail` (DC:5266) |
| `status` | KPI สถานะ + ผลงานพนักงาน + popup รายชื่อ | `chart-single?chart=statusKpis` (DC:6405) · `sundashboard/employee_performance` (DC:5693) · `…/employee_performance/steps` (DC:5755) · `…/employee_performance/pending_list` หรือ `/completed_list` (DC:5874-5884) |
| `customerGroup` | ลูกค้าตามกลุ่มขั้นตอน | `sundashboard/customer_step_groups` (DC:4937) |
| `statusByCustomer` | สถานะตามลูกค้า | `sundashboard/customer_status_list` (DC:5133) |
| `table` | ตารางลีดทั้งหมด + timeline | `sundashboard/lead_list` (DC:6196) · `sundashboard/lead_list/detail?prospectCode=` (DC:6099) |

- `sundashboard/*` = proxy ส่วน 5.2 (`DB_API_BASE` ค่าเริ่ม `/dashboard` → `/dashboard/api/v1/sundashboard/<endpoint>` DC:7273-7281) · body = รูปดิบของ service (ส่วน 6)
- `_sunEndpoint` นิยาม **2 ครั้ง** (DC:3942, DC:7273) · ตัวหลังชนะ (คอมเมนต์ในโค้ดบอกเอง DC:3938-3941) · ตัวแรกใช้ `SUN_API` → ไม่ถูกใช้
- master data: `/dashboard/masterdata-all` (DC:3882) · `/dashboard/masterdata-activitystep?activitygroup=` (DC:6951) · เดือนตามปี `/dashboard/months?year=` (DC:2318)

**ตัวกรอง (`FILTERS` DC:1300-1305)**
| key | ค่าเริ่ม | ส่งเป็น param |
|---|---|---|
| `year` | **`'2026'` ฝังในโค้ด** | `year` |
| `month`, `employee`, `chanel`, `country`, `occupation`, `province` | `all` | ชื่อเดียวกัน |
| `activity_group` | `all` | **`activitygroup`** (DC:1709) |
| `fromdate`, `todate` | `all` | ชื่อเดียวกัน (หน้าแปลง `dd/mm/yyyy` ↔ ISO ด้วย `_dbIsoToDmy`/`_dbDmyToIso` DC:6462-6469) |
| `datebasis` | `contact` | `datebasis` |
| `movementtype` | `all` | `movementtype` |

- กราฟแท็บ overview: วนทุก key ของ `FILTERS` ต่อเป็น query (ค่าว่าง → `all`) (DC:1704-1712) · แท็บ steps/status ใช้ `_dbTabChartQs` ที่ต่อชุดเดียวกันแบบระบุชื่อ (DC:7284-7298)
- **ทุก URL ต่อท้าย `ggwBranch=<DB_GGWBRANCH หรือ all>`** (`_dbGgwbranchParam` DC:1118-1121) → บริษัทถูกส่งจาก browser (servlet/proxy ส่งต่อตามนั้น · ส่วน 5.2, 6.1)
- popup ผลงานพนักงาน: ส่ง `year` (ถ้า `FILTERS.year` ≠ `all`) + `group` (ค่าเริ่ม `CS`) · **ไม่ส่ง `search` เลย** (คอมเมนต์ DC:5879-5881)
- แผนก (department) ค่าเริ่ม `CS` (DC:6404, 6417) · ตัวเลือกจาก `ECDATA4.activity_group` (DC:7461)

**การ์ดและ widget ของแท็บภาพรวม**
- การ์ดคงที่: `kpiTotal`, `kpiCountries`, `kpiTopCountry` (DC:2199-2200) · ประเทศอันดับ 1 = `country.topCountry` (DC:1206) · ตัวเลข `toLocaleString('en-US')` (DC:1192-1193)
- การ์ด milestone: 1 การ์ดต่อสมาชิกของ `milestones[]` จาก overview · ใช้ `label` (trim), `total` (null → 0), `percent` (null → 0) แสดง `<percent>` + ข้อความ i18n `pctOfTotal` · ลบแล้ววาดใหม่ทุกครั้งที่เปลี่ยนตัวกรอง (DC:2124-2160)
- กราฟ 8 ตัว (`chart` = `trend`, `group`, `cs`, `topCountries`, `sourceFunnel`, `step`, `csFunnel`, `countryFunnel`) ยิงขนานกัน · ตัวไหนมาก่อนวาดก่อน · ผลของชุดเก่าที่ถูกแทนแล้วทิ้ง (`gen_var !== _refreshChartsGen`) (DC:1717-1745) · การ์ด KPI ไม่อยู่ในชุดนี้ (โหลดคู่ผ่าน `fetchOverviewKpi` กันยิง overview ซ้ำ · คอมเมนต์ DC:1718-1720)
- รูปกราฟ: trend = เส้น (DC:3097) · group = donut (DC:3129) · cs = แท่งนอน + % (DC:3160) · topCountries = แท่ง Top 10 (DC:3204) · step = แท่ง Top 8 (DC:3241) · funnel 3 ชุดเป็น HTML (DC:3596-3675) · สูตร funnel/panel ดูส่วน 6.4–6.5
- panel กลุ่มขั้นตอน: `pct` ← `pct` หรือ `percentage` หรือ 0 · อันดับ ← `rank` หรือ `j+1` · `barPct = sCnt / max × 100` (DC:6345-6347)

**โหมดแก้ไข layout** (DC:1818-2070)
- id widget = id คงที่ (`kpiTotal`, `chartTrend`, …) หรือ `ms:<label>` สำหรับการ์ด milestone (DC:1822-1832) · มี `order` + `visible`
- ลากวาง: วางก่อนเป้าถ้า `clientX − rect.left < rect.width / 2` (DC:1991)
- โหลด/บันทึกผ่าน `/dashboard/widget-layout?page=overview` (DC:1818 · servlet ส่วน 5.4: ไฟล์บนดิสก์ · กรอง id ที่อนุญาต)

**ตาราง / popup**
- แบ่งหน้า: offset `(page−1) × pageSize` (DC:4165) · `totalPages` = `parseInt` ค่าเริ่ม 1 (DC:5286) · จำนวน = `totalRecords` ไม่มี → `count` ไม่มี → 0 (DC:5299, 5928)
- pipeline: เดือน = `contact_date.slice(5,7)` (DC:4239) · ค่าช่อง `parseInt(v)||0` · รวมแถว = `r.total` ไม่มี → รวมทุกกลุ่ม (DC:4563-4592) · modal เรียงด้วย `date`, `lastContactDate`, `daysInStep` (DC:5436-5438) · แสดง `N วัน` ไม่มี → `-` (DC:5459)
- สีวันเฉลี่ยของผลงานพนักงาน: `> 14` = เตือน · `0 < avg < 7` = ดี · อื่นไม่มีสี (DC:4404) · SLA null → `-` (DC:5511)
- timeline ลีด: จำนวน = `count` ไม่มี → ความยาว timeline (DC:6125)
- ค่าว่างของจังหวัด/อาชีพ → `(ไม่ระบุ)` (DC:2775, 2779)

**frame KPI (`dashboard_kpi_frame.xhtml` · ตาราง EventMovement)**
- ฝังเป็น iframe `srcdoc` · ก่อนใส่ แทน `__GOLDAPI__` → `<context>/goldapi` (proxy ส่วน 5.3 → `dashboard-triplesale-service/api/v1` · คอมเมนต์ KF:2041 เรียก kpi-gold-service — ยังไม่ยืนยันว่าตัวไหนถูก) และ `__GGW_BRANCH__` → บริษัทจาก session (DC:7024-7038)
- ตัวเรียก `kpiApiCall(url, rec, method)` ค่าเริ่ม POST · ตัด field ที่ขึ้นต้น `_` ออกจาก body · GET/DELETE ไม่มี body · ล้มเมื่อ `!resp.ok` หรือมี `error` หรือ `status ≥ 400` (KF:2044-2071)

| การกระทำ | method + path (ต่อจาก `/goldapi`) | อ้าง |
|---|---|---|
| รายการ | `GET /eventmovements?search&id&kpiTaskTypeName&kpiJobTitleName&prospectName&eventStatus&kpiProductName&kpiProductCode&detail…` | KF:2465-2493 |
| สร้าง | `POST /eventmovements` body `buildKpiCreatePayload` | KF:2522 |
| แก้ | `PATCH /eventmovements/{eventId}` body `buildKpiUpdatePayload` | KF:2552-2553 |
| ลบ | `DELETE /eventmovements/{eventId}` | KF:2606 |
| master | `GET /masters/branches?ggwBranch=` · `GET /masters/levels?ggwBranch=` · master ของ dropdown คอลัมน์ทีละตัว `GET /<path>?ggwBranch=` | KF:2108, 2170, 2197 |

- ผู้สร้าง (`createby`) = ชื่อผู้ใช้จาก `sessionStorage 'ts_username'` (ของ frame ก่อน แล้วค่อยของหน้าแม่) (KF:1417-1428) → **ค่ามาจาก browser**
- คอลัมน์ในตาราง · กติกาตรวจค่า · body ของสร้าง/แก้ — **ยังไม่ยืนยัน**

**frame ปฏิทิน (`dashboard_calendar_frame.xhtml`)**
- ข้อมูลแรกเข้า server ฝังเป็น JSON ในหน้า (bean `calendarDashboardView`): `calendarDataJson` (CF:716) · `calendarApiUrl` · `employeeCode` · `myTaskListJson` · `calendarTaskCreateUrl` · `myCalendarListJson` · `myTaskCalendarListJson` (CF:2371-2377)
- URL ทั้งหมดผ่าน proxy `/goldapi` (`CalendarDashboardView.proxyBase()` `crm/src/java/com/ace/manage/content/CalendarDashboardView.java:76-84, 153-172`)

| การกระทำ | method + path (ต่อจาก `/goldapi`) | อ้าง |
|---|---|---|
| ดึงปฏิทิน | `GET /calendar?date_type&date_select=all&calendartype=all&employees=all&…` | CF:773-790, 886, 1346 |
| งานของฉัน (lookup) | `GET /my-task` | CF:934-944 |
| สร้างงาน/นัด | `POST /calendar-task` | CF:1108-1112 |
| แก้งาน/นัด | `PUT /calendar-task` | CF:1125-1129 |
| สร้างปฏิทินใหม่ | `POST /calendar` body `{name}` | CF:1142-1147 |
| รายชื่อพนักงาน | `GET <context>/dashboard/masterdata-all?ggwBranch=` (key `employee`) | CF:1208-1215 |

- `schedule_type` = `task` หรือ `appointment` · ต่อท้าย `-repeat` เมื่อมีทั้ง `repeat_interval` และ `endrepeat_type` · วันในสัปดาห์เป็น flag `Y/N` 7 ตัว (อาทิตย์ = index 0) · เวลา `HH:mm` → `HH:mm:ss` (CF:985-998)
- เจ้าของ (`user_owner`) = `sessionStorage 'ts_username'` (CF:1626-1628) → **ค่ามาจาก browser**
- ลบนัด · ตรวจค่า · สิทธิ์ดูปฏิทินคนอื่น — **ยังไม่ยืนยัน**

**สิทธิ์ของหน้า** — grep `hasFeature|rendered=` ไม่พบในทั้ง 3 ไฟล์ · การกันสิทธิ์รูปแบบอื่นยังไม่ได้ตัดออก (ยังไม่ยืนยัน)

### 7.3 `dashboard_sun.xhtml` (ต้นแบบของ company) — สรุป
> company แตกจาก sun (diff: ลบ 169 / เพิ่ม 1252 บรรทัด) · รายละเอียดหน้าที่ใช้จริงอยู่ใน 7.2 · ส่วนนี้เก็บสูตรที่ sun มี (company น่าจะเหมือน — ยังไม่ยืนยันทุกข้อ)

- เส้นทางข้อมูล: `_sunEndpoint(ep, qs)` = `{ctx}/dashboard/api/v1/sundashboard/{ep}{qs}` + เติม `ggwbranch=<session ss_branch_code | all>` ฝั่ง client (sun:970, 985-988, 6285-6293) · กราฟผ่าน `{ctx}/dashboard/chart-single?chart=…` (sun:1545-1617) · `/dashboard/months` (sun:1762-1814) · `/dashboard/masterdata-all` (sun:3009-3053) · `/dashboard/masterdata-activitystep` (sun:5995-6014)
- ตัวกรอง: `year` (ฝัง `'2026'` เป็นค่าเริ่ม sun:1158, 2917) · `month` · `fromdate`/`todate` · `datebasis` (`contact` วันติดต่อครั้งแรก / `lead` วันที่เริ่มกิจกรรม / `wfs` วันที่เริ่ม Workflow Step) · `employee` (CSV หรือ `all`) · `chanel` · `country` · `occupation` · `province` · `activitygroup` · `movementtype` · `activitystep` (CSV) (sun:1157-1162, 4748-4760, 5245-5259, 5824-5903, 6298-6309)
  - แท็บ status บังคับ `datebasis=contact` · แท็บ customerGroup/statusByCustomer ให้เลือก contact/wfs · แท็บอื่น contact/lead (sun:5511-5512, 5599-5607)
  - ช่วงวันผูกกับปี/เดือน: ปี=all → ปิดช่อง ส่ง `all` · มีเดือน → ขอบ `YYYY-MM-01..วันสุดท้าย` · ไม่มีเดือน → ทั้งปี · ค่าเกินขอบ → clamp · from > to → ดันอีกฝั่ง (sun:5683-5758)
  - เปลี่ยนค่า → debounce 300ms → โหลดเฉพาะแท็บที่เปิด · ค่าคงอยู่ข้ามแท็บ · ไม่จำข้าม session (sun:5546-5574, 6066-6068)
- KPI overview (จาก `overview`): ลีดทั้งหมด=`alllead.total` · ลูกค้าสาขา (ปิดสำเร็จ)=`close_success.total` + % = `close_success.percent` · CS เก็บเงินสำเร็จ=`cs_close.total` · วันเฉลี่ยถึงปิด=`avgDaysToClose.total` · ประเทศ=`country.countryCount` + อันดับ 1=`country.topCountry` (sun:1060-1078, 1637-1711)
- สูตร client:
  - `closedPct` = `close_success.percent` · ถ้า 0/ไม่มี และ total > 0 → `round(closed/total × 1000)/10` (ทศนิยม 1) (sun:1065)
  - ตัวเลข null/NaN → 0 · แสดง `toLocaleString('en-US')` (sun:1054-1055, 2157)
  - กราฟ CS: `total = d.total || Σvalues || 1` · % = `(v×100/total).toFixed(1)` · แกน max = `ceil(max × 1.22)` (sun:2606-2647) · Top country max ×1.18 · step max ×1.15 · ชื่อยาว > 28 ตัวอักษรตัดเหลือ 26 + "…" (sun:2650-2723)
  - funnel: ทุกแถว 0 → ว่าง · `max = max(total,1)` · `grand = Σtotal` · `sharePct = round((API percentage หรือ total×100/grand) × 10)/10` · `barPct = round(total×100/max × 10)/10` · funnel แหล่งที่มาใช้ % จาก API · funnel CS/ประเทศ คำนวณเอง (sun:3119-3163)
  - group panels: `barPct = count / max(count) × 100` · `pct = s.pct ?? s.percentage ?? 0` (`.toFixed(1)`) · `rank = s.rank ?? ลำดับ` · ตัดกลุ่ม `000` (sun:5347-5449)
  - pipeline: ยอดแถว `r.total ?? Σ` · ยอดคอลัมน์คำนวณเอง · รวม `grandTotal ?? คำนวณ` · footer "รวมทั้งปี (unique)" · **เลขหน้า = ปี** (`year = ปีปัจจุบัน − (page − 1)`) (sun:3640-3783)
  - ผลงานพนักงาน: ค่าเฉลี่ยวัน `.toFixed(1)` · ทำเสร็จ 0 → "-" · popup ใช้ปีจากตัวกรอง (all → ปีปัจจุบัน) perPage 50 (sun:4596-4624, 4854-4856, 4879-5013)
  - ลีด: วันที่ขึ้นต้น `0000` → "-" (sun:3190-3194)
- สีกลุ่มขั้นตอน (ใช้ทั้งหน้า): CS `#00d4a8` · AN `#9C6F63` · PLS `#4f7cff` · LS `#ffb84d` · FI `#ef4444` · LE `#a26bff` · CRM `#F01685` (sun:3223-3231)
- แบ่งหน้า: ตารางลีด 20/หน้า (server) · customerGroup/statusByCustomer/popup 50/หน้า · pipeline เลขหน้า=ปี ≤ 10 ปุ่ม (sun:3739-3774, 4426-4508, 5293-5333)
- loading: monkey-patch `fetch` นับ request แสดงแถบโหลด (ซ่อนหลัง 180ms) · skeleton KPI · ตาราง error "โหลดข้อมูลไม่สำเร็จ — HTTP n" · กราฟ error ลง console อย่างเดียว (sun:1086-1123, 1721-1740, 4766-5286)
- ⚠️ แท็บ KPI ของ sun ฝัง URL ของ service ภายใน (http host:port) ลงใน iframe ตรง → browser ยิงตรงไม่ผ่าน proxy/ไม่มี auth (sun:6257) · company/gold แก้เป็น `{ctx}/goldapi` แล้ว (gold:4952-4970 · `GoldApiProxyServlet.java:20-23`)

### 7.4 `dashboard_gold.xhtml` — ต่างจาก sun
- ข้อมูลผ่าน `/golddashboard/*` (servlet ของ `GoldDashboardView`) แทน proxy sundashboard · path แบบขีดกลาง: `lead_list→leads`, `lead_list/detail→lead-detail`, `pipeline/detail→pipeline-detail`, `employee_performance→employee-performance`, `employee_performance/steps→employee-performance-steps` · **ไม่ส่ง `ggwbranch`** (gold:825-827, 5129-5153)
- ไม่มี: ฐานวันที่ · ช่วงวันที่ · ประเภทรายการ · dropdown พนักงาน · ใช้ `cs=` แทน `employee=` · แท็บ steps ใช้ `csCode=` (sun ใช้ `employeeCode=`) (gold:943-947, 3281-4688, 4276)
- ข้อความไทยฝังทั้งหน้า ไม่มี i18n · modal กรองฝังรายชื่อพนักงานจริงใน `<option>` (gold:165-173 — ไม่คัดลอก) · บังคับปี 2026 (gold:2497-2556)
- สถานะ: ปิดใช้ (include ถูกคอมเมนต์) → ต้องถาม PO ว่ายังต้องมีไหม

### 7.5 `tk_dashboard.xhtml` (แต้ม/คูปอง) — mock
- widget: จำนวนสมาชิก (`member.total` / `member.new`) · carousel ระดับสมาชิก (`member.levels[{name,img,count}]` แสดงทีละ 3) · แต้มแลกแล้ว/ใช้แล้ว/หมดอายุ · คูปองยอดนิยม (`couponTabs[{label, coupons[{title,redeemed,img}]}]`) · กราฟแต้มแลกเทียบคงเหลือ (`scoreChart.{labels,accumulated,redeemed}` ทับกราฟเปล่าจาก server) · Top 5 สาขา (`topBranches` เรียง score ↓) · Top สะสม / Top ใช้แต้ม (`{avatar,name,score}`) (tk:556-851)
- ตัวเลข `toLocaleString('th-TH')` · ปุ่ม "เดือนนี้/สัปดาห์นี้/ทั้งหมด" ไม่มี handler (tk:557-676, 689-691)
- ไม่มี API จริง → ระบบใหม่ต้องได้ spec จาก business ก่อน

---

## 8. Drilldown ฝั่ง crm (BFF + หน้า)

อ้างย่อ: `SRV:N` = `crm/src/java/com/ace/spring/servlet/DrilldownApiServlet.java:N` · `SVC:N` = `crm/src/java/com/ace/manage/content/DrilldownApiService.java:N` · `DDP:N` = `crm/web/pages/drilldown.xhtml:N` · `SMR:N` = `sm/repository/postgres/DrilldownRepository.java:N`

### 8.0 อะไรใช้จริง
| ชิ้น | สถานะ |
|---|---|
| เมนูบน (topbar) → `/pages/drilldown.face?…&code=T-…` (11 รายการ `acts`/`sub_id` 78/8 … 88/18) ต้องมี `CRM_Dashboard_View` (`crm/web/WEB-INF/pages/topbar.xhtml:293-315`) | **ใช้จริง** |
| `drilldown.xhtml` (JS ล้วน) → `GET /board/drilldown` → sm `/api/v1/drilldown/{path}` | **ใช้จริง** |
| โหมด mock (`drilldown.mock`) | มีโค้ด แต่ปิด (ไม่มี key ใน `config.properties`) (SVC:59, 389-409) |
| `drilldown_tcs01.xhtml` | **ไม่ใช่ drilldown** — สำเนาหน้ารายการ "ใบเจตจำนงค์" (`sales_documentView`) ไม่มีใครลิงก์ → ไม่ต้องทำ |
| servlet Excel `/T-CS-01` … `/T-FI-01` + bean `Drilldown*View` (MySQL ตรง) | **ตาย** · ไม่มีหน้าใดเรียก · ไม่อยู่ใต้ `SessionTokenFilter` · ใช้ list static ร่วมทั้ง JVM · SQL ต่อ string (injection) |

### 8.1 `GET /board/drilldown` — สัญญา BFF
**ด่าน** (1) `SessionTokenFilter` ต้อง login (`/board/*`) · (2) servlet ตรวจ `SessionRoles.hasRole("CRM_Dashboard_View")` ไม่มี → **403** `{"success":false,"message":"ไม่มีสิทธิ์ใช้งานรายงาน DrillDown","data":{}}` · **โหมด mock ข้ามข้อ 2** (SRV:37-52)

| param | ความหมาย |
|---|---|
| `action` | `reports` (รายการรายงาน — หน้าไม่ใช้) หรือ `data` (ค่าเริ่ม) · อื่น → 400 `{"success":false,"message":"unknown action","data":{}}` (SRV:54-72) |
| `code` | รหัสรายงาน ไม่สนตัวพิมพ์ (รับ apiPath เช่น `tcs01` ได้ด้วย) (SVC:302-313) |
| `fromdate`, `todate` | ส่งต่อตรง (`yyyy-MM-dd`) เฉพาะรายงานที่ `supportsDateRange` และค่าไม่ว่าง · **หน้าเว็บไม่เคยส่ง** |
| `page` | ค่าเริ่ม 1 (< 1 → 1 · ไม่ใช่ตัวเลข → ค่าเริ่ม) |
| `pageSize` | ค่าเริ่ม 100 · บีบให้อยู่ใน [1, 2000] (SVC:61-63, 743-753) |

**ปลายทาง**: `GET {triplesale.api.base}/triplesale-service/api/v1/drilldown/<apiPath>?fromdate&todate&page&pageSize` + `Authorization: Bearer <token ของผู้ใช้>` · `HttpClient` ใหม่ทุกครั้ง timeout 180s · บันทึก `ApiLog` (SVC:57-64, 735-809)

**response** (ซองเดียวกันเสมอ `{success, message, data}` · header no-cache)
| กรณี | HTTP | body |
|---|---|---|
| สำเร็จ | 200 | `data: {code, supportsDateRange, columns:[{key,label,mapped}], rows:[{<key>:"<string>"}], page, pageSize, total}` |
| ไม่มีแถว | 200 | `success:true` columns/rows ว่าง |
| ไม่รู้จัก code | **200** | `success:false` "ไม่รู้จักรายงาน: <code>" |
| sm ตอบไม่ใช่ 200 / ต่อไม่ได้ | **200** | `success:false` ข้อความจาก `error.message` → `message` → "เรียกข้อมูลรายงานไม่สำเร็จ (HTTP n)" |
| exception ใน servlet | 500 | `{"success":false,"message":"internal error","data":{}}` |

**แปลงข้อมูล** (SVC:483-665)
- แถว ← คีย์แรกที่เป็น array ใน `result, data, items, content, rows, list, records` (ชั้นบนหรือชั้นใน 1 ชั้น) · total ← `total, totalRecords, totalElements, count, …` ไม่มี → จำนวนแถว
- ทุกค่าแปลงเป็น string (null → `""`)
- คอลัมน์: รวม key จาก **30 แถวแรก** · ทิ้ง `id, no, rownumber, rowno` · เทียบ key แบบตัดอักขระที่ไม่ใช่ตัวอักษร/ตัวเลข + ตัวเล็ก
- จัดคอลัมน์ (`planColumns` SVC:184-228): เรียงตาม **พจนานุกรมของรายงาน** (ไม่ใช่ลำดับจาก sm) · ซ่อนหัว `เป้าเดือน`, `เป้าปี`, `มีแบบบ้าน` · คอลัมน์ประกอบ `VCOL_PROFILE` แสดงเมื่อมี key ต้นทางอย่างน้อย 1 ตัว (ค่า = ค่าไม่ว่างต่อกันด้วยช่องว่าง) · **หลาย key หัวเดียวกัน → แสดงตัวแรกที่มี ตัวอื่นทิ้งเงียบ** · key ที่ไม่อยู่ในพจนานุกรม → ต่อท้ายด้วยหัวอังกฤษอัตโนมัติ (`PPCODE` → "Ppcode")

### 8.2 พจนานุกรมหัวคอลัมน์ (ชื่อหัวไทยตาม spec เดิม · ใช้เป็น spec คอลัมน์ของระบบใหม่ได้)
> รูป: `KEY` → หัว · `[ซ่อน]` = ไม่แสดง · `A/B` = alias (ตัวแรกที่มีชนะ) · อ้าง SVC:815-996

- **T-CS-01**: `MTH/CASE_MONTH_TXT` MTH · `TXDATE` วันที่รับแจก · `ASSIGN_TONAME` ชื่อผู้รับผิดชอบ · `CUSTOMER_CODE` PP-Code · `CUSTOMER_NAME` ชื่อ-นามสกุล · `CURRENT_COUNTRY` ประเทศ · `VCOL_PROFILE` Profile (= `CS_TYPE_SERVICE`, `CS_VIP`, `CS_TRANSLATE`, `CS_INCOME_TYPE`) · `TARGET_MONTH_YEAR` เป้าเดือน [ซ่อน] · `PROCEDURENAME` สถานะปัจจุบัน · `CHANGEDATE` วันที่สถานะ · `CONTENT` รายละเอียดติดต่อ · `RVRVTXDATE` วันที่ลูกค้าชำระ · `SPRVMINUS` จำนวนวันที่ใช้ · `CHANGEDATEPLS01` วันที่ส่งเข้า PLS · `PLSMINUS` จำนวนวันเข้า PLS · `SLA_CS_01_PLSDATE` เกิน SLA · `CHANGEDATE_PLS_BANK1` วันที่เข้าธนาคาร · `PLS_APPROVAL_DATE` วันที่อนุมัติ PL
- **T-PLS-01**: MTH · `ASSIGN_TONAME_LL/ASSIGN_TONAME` ผู้ส่ง · `EMPLOYEENAME` ผู้รับ · `CHANGEDATEPLS01/CHANGEDATE_PLS01` วันที่ส่งเข้า PLS · PP-Code · ชื่อ-นามสกุล · `COUNTRY` ประเทศ · Profile (= `CS_TYPE_SERVICE`, `PLS_VIP`, `PLS_TRANSFER`, `PLS_TYPE_INCOME`) · เป้าเดือน [ซ่อน] · สถานะปัจจุบัน · วันที่สถานะ · รายละเอียดติดต่อ · `CHANGEDATE_PLS_BANK1` วันที่ส่งเข้าธนาคาร · `DATE_MINUS_BANK1` จำนวนวันที่ใช้ · `SLA_PLS_01_KPI` เกิน SLA · วันที่อนุมัติ PL · `CHANGEDATE_PLS_BANKPLS_S123` จำนวนวันพิจารณา
- **T-PLS-02**: MTH · `EMPLOYEENAME` ผู้รับผิดชอบ · วันที่อนุมัติ PL · PP-Code · ชื่อ-นามสกุล · ประเทศ · `PLS_LOAN_APPROVAL` ผลวงเงิน Pre · `PLS_LOAN_PERIOD` ระยะปี · `LS_LOANTYPE` ประเภทการกู้ · `LS_TYPE_PROPERTY` ประเภททรัพย์ · `PROCEDURECODE_PLS17_18_19_20` มีบ้าน/แบบบ้าน · `LS_COUNTRY` จังหวัด · เป้าเดือน [ซ่อน] · `PLS_RESULT_CUSTOMER` วันที่แจ้งผล · สถานะปัจจุบัน · วันที่สถานะ · รายละเอียดติดต่อ · `CHANGEDATE_LS01` วันที่ส่ง LS · `SUN_LS` จำนวนวันที่ใช้ · `SLA_PLS_02_KPI` เกิน SLA
- **T-PLS-03**: MTH · ผู้รับผิดชอบ · `CHANGEDATE_PLS06` วันที่ส่งเข้าธนาคาร · PP-Code · ชื่อ-นามสกุล · ประเทศ · มีบ้าน/แบบบ้าน · สถานะปัจจุบัน · วันที่สถานะ · รายละเอียดติดต่อ · วันที่อนุมัติ PL · `CHANGEDATE_PLS_BANKPLS_S123` จำนวนวันที่ใช้ · `SLA_PLS_03_TOBANK` เกิน SLA · `CONTENTCONTENT123` หมายเหตุคืนเคส
- **T-LS-01**: `CASE_MONTH_TXT/CASE_MONTH` MTH · `TARGET_YEAR` เป้าปี [ซ่อน] · `SALEPERSONNAME` ผู้ส่ง (PLS) · `ASSIGN_TONAME` ผู้รับ (LS) · `CASE_DATE_TXT/CASE_DATE` วันที่รับเคส · `PPCODE` PP-Code · `PPNAME` ชื่อ-นามสกุลลูกค้า · `PPCOUNTRY` ประเทศ · `PRE_RESULT` ผล Pre · `HAVE_PLAN` มีแบบบ้าน [ซ่อน] · `LS_TYPE_PROPERTY` ข้อมูลทรัพย์ · `LS_PRICE` ราคาซื้อขาย · `LS_PROJECT_NAME` ชื่อโครงการ, จังหวัด · `LS_STATUS_PROPERTY_LOAN` ความด่วน / สถานะทรัพย์ · `LS_TRANS_OWNERSHIP` กำหนดโอน · `TARGET_MONTH` [ซ่อน] · `PROCEDURE/PROCEDURE_STATUS` สถานะปัจจุบัน · `CHANGEDATE_TXT` วันที่สถานะ · `CONTENT` รายละเอียดติดต่อ · `CUST_SENDDOC_DATE_TXT` วันที่ลูกค้าส่งออกพัสดุ · `CUST_SENDDOC_DAYS` จำนวนวันรอส่งพัสดุ · `SLA_SENDOUT` เกิน SLA ส่งออกพัสดุ · `POST_GET_DATE_TXT` วันที่รับพัสดุ · `USE_AMOUNT` จำนวนวันรอได้พัสดุ · `SEND_BANK_DATE_TXT` วันที่ส่งเข้าธนาคาร · `USEDAYAMOUNT` จำนวนวันที่ใช้ · `SLA_SEND_BANK` เกิน SLA เข้าธนาคาร · `GHB_APPROVE_DATE_TXT` วันที่อนุมัติ GHB
- **T-LS-02**: `CASE_MONTH_TXT` MTH · `CHANGEDATE_TXT` วันที่รับเคส · `EMPLOYEENAME` ชื่อ LS · PP-Code · ชื่อ-นามสกุล · ประเทศ · `LS_LOAN_AMOUNT` วงเงินที่ขอกู้ · `LS_TYPE_PROPERTY` ข้อมูลทรัพย์ · `LS_PROJECT_NAME` โครงการ · กำหนดโอน · `PROCEDURE_STATUS` สถานะปัจจุบัน · `CHANGEDATE_STATUS_TXT` วันที่สถานะ · รายละเอียดติดต่อ · `SEND_BANK_DAYS_FIRSTDATE` จำนวนวัน (ส่งครั้งแรก) · `SEND_BANK_DAYS_LASTDATE` จำนวนวัน (ส่งครั้งล่าสุด) · `CHANGEDATE_APPROVE_TXT` วันที่ประเมิน · `LS_BANK_APPROVAL_DATE_TXT` วันที่อนุมัติ GHB · `LS_LOAN_APPROVAL` ยอดอนุมัติ · `SUM_BANK_WORK_DAY` จำนวนวันทำงานธนาคาร · `OVER_BANK_SLA` เกิน SLA ธนาคาร
- **T-LS-03**: MTH · `CHANGEDATE_TXT` วันที่ส่งเข้าธนาคาร · `ASSIGN_TONAME/EMPLOYEENAME` ชื่อ LS · PP-Code · ชื่อ-นามสกุล · สถานะปัจจุบัน · วันที่สถานะ · วันที่ประเมิน · `CHANGEDATE_BANK_REQUEST{1,2,3}_TXT` วันที่ธนาคารขอเพิ่มครั้ง #1–#3 · `CHANGEDATE_SENDTO_BANK{1,2,3}_TXT` วันที่ส่งกลับธนาคาร #1–#3 · `CHANGEDATE_BANK_LAST_REQUEST_TXT` วันที่ธนาคารขอเพิ่มครั้งล่าสุด · `CHANGEDATE_SENDTO_BANK_LASTTIME_TXT` วันที่ส่งกลับธนาคารครั้งล่าสุด · `BANK_RETURN_DOC_STATUS` ธนาคารคืน · `BANK_RETURN_DOC_DATE_TXT` วันที่ธนาคารคืน
- **T-LS-04**: MTH · `BANK_RETURN_DOC_DATE_TXT` วันที่ธนาคารคืน · `CHANGEDATE_SENDBANK_DATE_TXT` วันที่ส่งธนาคารครั้งแรก · ชื่อ LS · PP-Code · ชื่อ-สกุลลูกค้า · วงเงินที่ขอกู้ · `LS_LOANTYPE` ข้อมูลทรัพย์ · กำหนดโอน · สถานะปัจจุบัน · วันที่สถานะ · รายละเอียดติดต่อ · `CHANGEDATE_SENDTO_BANK{2,3,4}_TXT` LS ส่งเข้าธนาคารครั้งที่ 2–4 · `CHANGEDATE_SENDTO_BANK_LASTDATE_TXT` LS ส่งเข้าธนาคารครั้งล่าสุด
- **T-LS-05**: เหมือน T-LS-04 ข้อ 1–12 (หัวชื่อ = ชื่อ-นามสกุลลูกค้า) · คอมเมนต์ 18/08/2026: spec ใหม่ตัดคอลัมน์เก่า (วันที่คืน PLS, รับจาก PLS, ชื่อ PLS, สถานะก่อนปัจจุบัน) (SVC:950-963)
- **T-LE-01**: MTH · เป้าเดือน [ซ่อน] · ชื่อ LS · `LS_BANK_APPROVAL_DATE` วันที่อนุมัติจาก GHB · `CODE` PP-Code · `NAME` ชื่อ-นามสกุล · `COUNTRYNAME` ประเทศ · `LE02_CHANGEDATE` วันที่ได้รับสัญญา · `FI02_CHANGEDATE` วันที่ส่งใบแจ้งหนี้ · `NUMBER_DAYS_FI` จำนวนวัน FI · `RVRVTXDATE` วันที่ลูกค้าชำระ · `LE_PAYMENT_DAYS` จำนวนวันรอชำระ · `PROCEDURENAME_PAYMENT_STATUS` สถานะชำระ · `LE_PROCEDURECODE_LE10` เซ็นไทย · `LE_SIGN_CONTRACT_THAI` วันที่นัดเซ็นไทย · `LE_CHANGEDATE_LE06` วันที่ส่งสัญญาต่างประเทศ · `RVRVTXDATERVRVTXDATE_DATESUBMITTINGCONTRACT` จำนวนวันใช้ส่งออก · `LE_CHANGEDATE_LE06_1` วันที่ลูกค้ารับเอกสารที่ต่างประเทศ · `LE_CHANGEDATE_LE09` วันที่ LE ได้พัสดุกลับ · `LE_CHANGEDATE_LE09_DATE_PTT` จำนวนวันลูกค้าใช้ · สถานะปัจจุบัน · วันที่สถานะ · รายละเอียดติดต่อ · `LE_CHANGEDATE_LE20` วันที่โอนกรรมสิทธิ์ · `LS_COST_ESTIMATE` ราคาประเมิน · `LS_LOAN_APPROVAL` วงเงินอนุมัติ · `LE_APPROVE_AMOUNT2` วงเงินอนุมัติรอบสอง · `SLA_LE_01_OVERSEA` เกิน SLA · กำหนดโอน · ประเภทการกู้ · `LS_SG_JOINT_LOAN` กู้เดี่ยว/ร่วม · `LS_MARRIED_COUPLE` คู่สมรส
- **T-FI-01**: `CASE_MONTH_TXT` MTH (ไม่มี alias `MTH`) · ชื่อ LS · `LS_BANK_APPROVAL_DATE_TXT` วันที่อนุมัติจาก GHB · PP-Code · ชื่อ-นามสกุล · ประเทศ · `REGIST_DATE_TXT` วันที่ได้รับสัญญา · `SEND_INVOICE_DATE_TXT` วันที่ส่งใบแจ้งหนี้ · `FI_DAYS` จำนวนวัน FI · `HAVE_SLA` เกิน SLA (ใบแจ้งหนี้) · `PAYDATE_TXT` วันที่ลูกค้าชำระ · `PAY_DAYS_LATE` จำนวนวันรอชำระ · `PAY_STATUS` สถานะชำระ · `HAVE_SLA_2` เกิน SLA (รับชำระ) · `STATUS_CURRENT` สถานะปัจจุบัน · `STATUS_DATE_TXT` วันที่สถานะ · รายละเอียดติดต่อ

### 8.3 ⚠️ key ของพจนานุกรม crm ไม่ตรงกับ alias ที่ sm ส่ง (อนุมานจากการเทียบโค้ด — ยังไม่ได้ดูหน้าจริง)
พจนานุกรมยังใช้ชื่อ field ของ Excel/JSP เก่า (`*_TXT`, `CODE`/`NAME`, `CUSTOMER_*`) แต่ sm (ส่วน 4) ส่ง alias ใหม่ → หลายคอลัมน์ตามสเปก **ไม่แสดง** และ key ของ sm ไปโผล่ท้ายตารางด้วยหัวอังกฤษ:

| รายงาน | คอลัมน์ spec ที่หาย | ไปโผล่ท้ายเป็นหัวอังกฤษ |
|---|---|---|
| T-CS-01 | Profile (ที่ตำแหน่งเดิม) | `Profile` (ท้ายสุด) |
| T-PLS-01 | วันที่ส่งเข้า PLS · Profile | `Profile` (คั่นบรรทัด), `Status date` |
| T-PLS-02 | มีบ้าน/แบบบ้าน | `Have house` |
| T-PLS-03 | PP-Code, ชื่อ, ประเทศ, มีบ้าน, จำนวนวันที่ใช้, หมายเหตุคืนเคส | `Ppcode`, `Ppname`, `Ppcountry`, `Have house`, `Days used`, `Content123` |
| T-LS-01 | MTH, ผู้ส่ง, ผู้รับ, ชื่อโครงการ, สถานะปัจจุบัน, วันที่สถานะ + วันที่ 4 คอลัมน์ | `Mth`, `Sendby`, `Assignto`, `Laststep name`, … |
| T-LS-02 | 10 คอลัมน์ | `Mth`, `Case date`, `Emp ls`, … |
| T-LS-03 | 13 คอลัมน์ | `Changedate bank request1`, … |
| T-LS-04 | 10 คอลัมน์ | `Bank return doc date`, … |
| T-LS-05 | 8 คอลัมน์ | `Pls return doc date`, `Prev current status`, … |
| T-LE-01 | PP-Code, ชื่อ, ประเทศ, สถานะชำระ, เซ็นไทย, จำนวนวันใช้ส่งออก, จำนวนวันลูกค้าใช้ | `Ppcode`, `Payment status`, `Sign thai`, … |
| T-FI-01 | 8 คอลัมน์ | `Mth`, `Emp ls`, `Send invoice date`, … |

→ ระบบใหม่: **ชุด key เดียว** ใช้ร่วม API + UI · หัวคอลัมน์ไทยใช้ตาม 8.2 · คำนวณตามส่วน 4

### 8.4 หน้า `drilldown.xhtml`
- เลือกรายงานด้วย `?code=` เท่านั้น (ตัวใหญ่ · ค่าเริ่ม `T-CS-01`) · **ไม่มี dropdown รายงาน / ตัวกรองวันที่ / จำนวนแถวต่อหน้า / ช่องค้นรวม** (ถูกตัดตามคำขอผู้ใช้ DDP:318-319) → **ไม่ส่ง fromdate/todate เลย** → 10 รายงานที่รองรับช่วงวันแสดงทุกช่วงเวลา
- หัวการ์ด: รหัสรายงาน + `( total )` (`toLocaleString('en-US')`) · ป้าย "ข้อมูลตัวอย่าง" เมื่อ `mock` · ปุ่ม "Excel" (DDP:323-344)
- เรียก `GET /board/drilldown?action=data&code=…&page=…&pageSize=100` · `success:false` → แสดง `message` · error เครือข่าย → `label.drilldown.load_fail` (DDP:600-650, 976-1007)
- แบ่งหน้า (server): 100 แถว/หน้า ตายตัว · `totalPages = max(1, ceil(total/100))` · ปุ่ม แรก/ก่อน/เลข (หน้าต่าง 10)/ถัดไป/สุดท้าย · คอลัมน์ "ลำดับ" = `(page−1)×100 + i + 1`
- format ค่า (`display()` DDP:452-492): ว่าง → `''` · ISO date (`yyyy-mm-dd[ hh:mm]`) → `dd/mm/yyyy[ hh:mm]` · หัวคอลัมน์มีคำ `วงเงิน|ราคา|ยอด|มูลค่า` และค่าเป็นตัวเลขล้วน → คั่นหลักพัน ≤ 2 ทศนิยม (แต่ sm ส่งเงินมี comma แล้ว จึงไม่เข้ากฎนี้) · อื่น → escape HTML
- คอลัมน์ยาว (หัวมี `รายละเอียด|หมายเหตุ|content`) กว้าง 700px ไม่มีตัวกรอง · ตรึงคอลัมน์ซ้ายถึง "ชื่อ-นามสกุล/ชื่อลูกค้า" (ไม่เจอ = 6 คอลัมน์) เมื่อกว้าง ≥ 900px · ลากเลื่อนได้
- **ตัวกรองต่อคอลัมน์ (ฝั่ง client · เฉพาะหน้าปัจจุบัน)**: ค่า = checkbox ค่าที่แสดงไม่ซ้ำ (เรียงไทย · ว่าง = "(ว่าง)") + ช่องค้น · คอลัมน์วันที่ = ปฏิทินเลือก **วันเดียว** · ตัวกรอง **ค้างข้ามหน้า** (DDP:706-973)
- **ส่งออก**: ปุ่มชื่อ "Excel" แต่ได้ **CSV** (UTF-8 BOM, CRLF, ทุกช่องใส่ `"`) · เฉพาะ 100 แถวของหน้าปัจจุบัน · **ไม่สนตัวกรอง** · ไม่มีคอลัมน์ลำดับ · ชื่อไฟล์ `{code}-{yyyyMMddHHmm}.csv` (DDP:1010-1040)
- ไม่มีแถวรวม · ไม่มีเรียง · ไม่มีคอลัมน์คำนวณ

### 8.5 ความต่างของ SLA ระหว่าง bean เดิม (MySQL) กับ sm
- bean เดิมอ่านค่า SLA **ต่อบริษัท** จากตาราง `slatermsslatermsslatopicitem` (`SLATOPIC1CODE like 'ls_%'`: `ls_export parcels` → ส่งเอกสาร · `ls_to_Bank` → ส่งธนาคาร · `ls_Bank` → วันทำงานธนาคาร) ค่าเริ่ม 7 / 14 / 20 และ FI 2 (`crm/src/java/com/ace/manage/content/DrilldownLS01View.java:248-250,1948-1969` · `DrilldownFI01View.java:159-162`) · **sm ฝังตัวเลขตายตัว** (ส่วน 4.5–4.7)
- bean เดิมนับวันทำงาน **หักวันหยุด** ใน T-PLS-01/02/03, T-LE-01 · sm ใช้ `weekendOnlyDays` (ไม่หักวันหยุด) ใน T-PLS-01/03 → เลขต่างจากของเดิมได้
- bean เดิม FI: `have_sla_2 = วันรอชำระ − SLA ส่งเอกสาร` (ใช้ SLA ผิดตัว) (`DrilldownFI01View.java:531-543`)
- → business ต้องตัดสินว่า SLA เป็นค่าตั้งต่อบริษัท (แบบเดิม) หรือคงที่ และนับวันหยุดหรือไม่


---

## 9. รายงาน PDF (`report.xhtml` + `/report-pdf`)

> ระบบเดิม **ไม่มีตัวสร้างรายงานเอง** · หน้าเว็บอ่านรายการรายงานจากไฟล์ JSON · ไฟล์ properties จับคู่รหัสรายงาน → ไฟล์ `.jasper` + คอลัมน์กรอง · servlet ยิง GET ไป Jasper server ของ ERP เดิมแล้วส่ง PDF กลับ · **ไม่มี `.jrxml` / `.jasper` / SQL ของรายงานใดใน repo** (ค้นทั้ง `crm`, `sm` แล้วไม่พบ) → ไม่รู้ว่าแต่ละรายงาน query อะไร คอลัมน์อะไร จัดกลุ่มอย่างไร

อ้างย่อ: `cfg:N` = `crm/src/java/report_config.properties:N` · `mock:N` = `crm/web/resources/mock/report_mock.json:N` · `rpt:N` = `crm/web/pages/report.xhtml:N` · `RPS:N` = `crm/src/java/com/ace/spring/servlet/ReportPdfServlet.java:N`

### 9.1 flow

```mermaid
sequenceDiagram
    participant U as ผู้ใช้ (report.xhtml)
    participant F as SessionTokenFilter
    participant S as ReportPdfServlet /report-pdf
    participant J as Jasper server ERP เดิม (ไม่มีซอร์ส)
    U->>U: fetch report_mock.json (รายการรายงาน + filterDefs)
    U->>U: ซ่อนรายงานที่ RPT_PERM[code] = false
    U->>F: window.open /report-pdf?code=X&dateRange_from=..&dateRange_to=..&k=v (แท็บใหม่)
    F->>S: มี session token? (ไม่มี → 302 /index.face?auth=..)
    S->>S: code ตรง regex? (ไม่ → 400) · มี role Report_X_View? (ไม่ → 403) · มี .jasper? (ไม่ → 501)
    S->>S: buildParams (externalSQLWhere, externalSQLOrderBy, fixed, param.*)
    S->>J: GET {base}/red/rpt/jasperReport?... (ไม่มี auth header · timeout 15s/120s)
    J-->>S: PDF (body ว่าง → retry 1 ครั้งหลัง 1.5s)
    S-->>U: 200 application/pdf inline "<CODE>.pdf" หรือ 502 text/plain
```

**สิทธิ์ 4 ชั้น** (ทุกชั้นใช้ `SessionRoles.hasRole` เทียบชื่อตรงตัว · super admin ผ่านทุกชั้น `crm/src/java/com/ace/utils/SessionRoles.java:101-103,144-168`)
1. เมนู "รายงาน": `FEATURE_CRM_Report` (`crm/web/WEB-INF/pages/groupedMenu.xhtml:315-321`)
2. หน้า: `FEATURE_CRM_Report` (`PageAccessRules.java:114`)
3. รายงานที่เห็นในหน้า: `Report_<CODE>_View` — `CommonBean.getReportPermJson()` สร้าง `{"<CODE>": bool}` ให้ทุกรหัสที่มี key `.jasper` (`crm/src/java/com/ace/utils/CommonBean.java:1105-1117` · rpt:258, 281-283)
4. servlet: `Report_<CODE>_View` อีกครั้ง (RPS:102-113) · **ไม่ตรวจ `FEATURE_CRM_Report`** → คนที่มีแค่ `Report_X_View` เปิดหน้าไม่ได้ แต่เรียก `/report-pdf?code=X` ตรงได้

### 9.2 หน้า `report.xhtml`
- รายการรายงาน: `fetch(CTX + '/resources/mock/report_mock.json')` — ไฟล์ "mock" นี้คือรายการจริง (ไม่มีสวิตช์) (rpt:249-251, 573-587)
- ผัง: ซ้าย 60% รายการตามกลุ่ม (รายงาน CRM / SUN / GGW) + ช่องค้น "รหัส / ชื่อรายงาน" · ขวา 40% ฟอร์มตัวกรองของรายงานที่เลือก + ปุ่ม "เรียกดู" · กลุ่มที่ไม่มีรายงานที่มีสิทธิ์ → "ไม่มีรายงานในกลุ่มนี้" (rpt:77, 221-295)
- ตัวกรอง: `dateRange` = 2 ช่องวันที่ (`dd/MM/yyyy` บนจอ · ส่ง `yyyy-MM-dd`) ค่าเริ่ม `today-30` → `today` (คำนวณด้วยวันที่ของ browser) · อื่น ๆ = `<select>` ตัวเลือกแรก "เลือก" · รายงานแต่ละตัว override `filterDefs` ได้ (rpt:334-391, 488-494 · mock:9-16)
- ตัวเลือก dropdown: คงที่ใน JSON หรือ `source` → `fetch(CTX + source)` cache ต่อ URL ตลอดอายุหน้า · รับ array หรือ `{result:[...]}` · `valueField` default `code` · ล้ม → "โหลดตัวเลือกไม่สำเร็จ" (rpt:394-438) · แหล่งที่ใช้: `/board/employees` (→ sm `GET /api/v1/master-data/employees`), `/board/chat-master-data?type=marketing-channels|sale-persons|communication-types|prospects` (→ sm `/api/v1/master-data/…` แนบ token ฝั่ง server) (`crm/src/java/com/ace/manage/content/ChatMasterDataServlet.java:74-127` · `EmployeesServlet.java:23-62`)
- "เรียกดู" (`runReport` rpt:519-559): ไม่มีสิทธิ์ → toast · รายงานที่ `pdf !== true` → toast "ยังไม่ได้ต่อกับระบบรายงาน" · ช่อง `required` ว่าง → toast · ผ่าน → `window.open('/report-pdf?code=<CODE>&<key>=<v>…', '_blank')` · dateRange ส่งเป็น `<key>_from` / `<key>_to` · ค่าว่างไม่ส่ง · popup ถูกบล็อก → toast
- "ล้างค่า": วันที่กลับค่าเริ่ม · select ว่าง (rpt:466-481)
- ⚠️ ไม่ตรวจ from ≤ to ทั้งหน้าและ servlet

### 9.3 `GET /report-pdf` — servlet
| ขั้น | ทำอะไร | อ้าง |
|---|---|---|
| 1 | `code` ต้องตรง `[A-Za-z0-9_\-]{2,24}` ไม่งั้น 400 text/plain | RPS:65, 95-100 |
| 2 | role `Report_<code>_View` ไม่มี → 403 "ไม่มีสิทธิ์เรียกดูรายงาน <code>" | RPS:102-113 |
| 3 | config `.jasper` ว่าง → 501 | RPS:115-123 |
| 4 | ประกอบ params (ตาราง 9.4) | RPS:248-315 |
| 5 | URL = `{.base ของรายงาน หรือ triplesale.report.base}/red/rpt/jasperReport?k=v&…` (encode ช่องว่างเป็น `%20`) | RPS:127 · `crm/src/java/com/ace/utils/TriplesaleApi.java:531-538,640-669` |
| 6 | log URL เต็มระดับ INFO (มี username + ค่ากรอง) | RPS:128 |
| 7 | `.mode=legacy` → 302 ไป `.legacyurl` (ไม่มีรายงานไหนตั้ง) | RPS:143-156 |
| 8 | GET ด้วย `HttpClient` connect 15s / request 120s · **ไม่มี auth** (Jasper server อนุญาตด้วย IP ของเครื่อง CRM ตามคอมเมนต์ config) | RPS:158-165 · cfg:64-67 |
| 9 | ได้ 200 แต่ body ว่าง → retry 1 ครั้งหลัง 1.5s (sleep บน request thread) | RPS:166-205 |
| 10 | 5 byte แรกต้องเป็น `%PDF-` | RPS:186-191 |
| 11 | ตอบ 200 `application/pdf` · `Content-Disposition: inline; filename="<CODE>.pdf"` · `Cache-Control: no-cache, no-store, must-revalidate` | RPS:224-230 |

error (ทุกตัว text/plain 502): upstream ≠ 200 → "ระบบรายงานตอบ HTTP n" · body ว่าง 2 ครั้ง → ข้อความที่ **รวม URL ปลายทางเต็ม (host, path jasper, SQL WHERE, username)** · ไม่ใช่ PDF → แนบ body ต้นทาง ~405 byte · exception → `ex.getMessage()` (RPS:178-238) · ⚠️ ทั้งหมดรั่วข้อมูลภายในไปที่ browser

**ข้อจำกัด**: ส่ง `exportTo=pdf` ตายตัว → ไม่มี Excel (RPS:278) · config อ่านใหม่ทุกครั้งเมื่อไฟล์เปลี่ยน (`freshConfig` เทียบ lastModified) · หา key ใน `report_config.properties` ก่อน แล้ว `config.properties` (`TriplesaleApi.java:573-598`)

### 9.4 params ที่ส่งให้ Jasper (ทุกรายงาน)
| param | ค่า | อ้าง |
|---|---|---|
| `user_name`, `report_by` | username ใน session `ss_user_detail` ตัวใหญ่ · ไม่มี → config `triplesale.api.auth.username` (ไม่มี key นี้ใน config.properties) → `"S000"` | RPS:253-258, 432-452 |
| `path_logo` | config `triplesale.report.path_logo` (path บนดิสก์ของ Jasper server) | RPS:259 · cfg:35 |
| `report_company` = `"report_company"` (ตัวอักษรตรง ๆ) · `company_code` = `""` · `companyName` = `"red"` · `reportName` = `""` | ค่าคงที่ | RPS:260-268 |
| `ggwbranch_code` | `ActiveBranch.code(session)` (ลำดับ: สาขาของ employee ใน `ss_user_detail` → `GET /me/permission-context` → `ss_branch_code`) · ล้ม → `""` · **ไม่รับจาก request** · คอมเมนต์ยอมรับว่าแหล่งแรก = สาขาบ้านของพนักงาน ไม่ใช่บริษัทที่เลือกตอน login | RPS:263-266, 465-473 · `crm/src/java/com/ace/utils/ActiveBranch.java:76-115,170-181` |
| `report_name`, `chkpageError` | `.name` (ไม่มี → code) | RPS:249-272 |
| `reportCode`, `report_code`, `reportsqlCode` | code | RPS:270-291 |
| `jrQueryClassName` = `red.report.core.JRREDQuery` · `xmlFileName` = `.jrxml` · `reportFileName` = `.jasper` · `dataSourceType` = `connection` · `exportTo` = `pdf` · `reportJasperMainPath`, `includefile`, `consign`, `MaxRowWhereClause` = `""` | config / คงที่ | RPS:273-293 |
| `externalSQLOrderBy` | `sort1` แล้ว `sort2` → ค่าใน whitelist `.orderby.<value>` คั่น ", " · ค่านอก whitelist ทิ้ง | RPS:280, 367-384 |
| `fromdate` / `todate` | `dateRange_from` / `_to` (`yyyy-MM-dd` · รูปไม่ตรง → ทิ้งเงียบ · `.datefmt` อื่น → แปลงด้วย LocalDate) | RPS:330-341, 396-411 |
| `filter_fromdate` / `filter_todate` | วันที่เดียวกันรูป `d/M/yyyy` (ใช้บนหัวรายงาน) | RPS:336-340, 414-424 |
| `filter_<key>` | ค่าดิบของตัวกรองที่ไม่ใช่วันที่ | RPS:352-356 |
| `externalSQLWhere` | ต่อด้วย `AND` ตามลำดับ `FILTER_KEYS`: dateRange → `<col> >= 'from'` และ `<col> <= 'to'` · อื่น ๆ → `<col> = '<ค่า โดย ' เปลี่ยนเป็น ''>'` · เฉพาะ key ที่มี `.col.<key>` · มี `.whereprefix` → นำหน้า (เช่น `and`) | RPS:283-288, 325-364, 427-429 |
| `.fixed` | คู่ `k=v;k=v` จาก config | RPS:297-302 |
| `.param.<key>` | ค่าจาก request → ชื่อ param เดิมของรายงาน (ทับ `.fixed`) | RPS:306-313 |

- `FILTER_KEYS` (เข้า WHERE ได้): dateRange, month, owner, saleGroup, contactType, status, product, stepGroup, marketing, employee, communicationType, activityStatus, employeeSun, prospect (RPS:68-76)
- `PARAM_KEYS` (ส่งเป็น param ได้): sort1, sort2, marketing, owner, saleGroup, status, product, stepGroup, sortGgw, employee, communicationType, activityStatus, employeeSun, prospect (RPS:79-86)
- ⚠️ **ไม่ใส่เงื่อนไขบริษัท / สาขา / ผู้ใช้ ลงใน `externalSQLWhere`** · ขอบเขตข้อมูลขึ้นกับว่า `.jrxml` แต่ละตัวใช้ `ggwbranch_code` หรือไม่ (ไม่มีซอร์ส → ยังไม่ยืนยัน) (RPS:263-265, 462-463)
- ⚠️ ค่ากรองต่อเข้า SQL เป็นข้อความ (แค่ escape `'`) · client ส่งรหัสพนักงาน/ลูกค้าที่ไม่อยู่ใน dropdown ได้

### 9.5 รายการรายงาน (ทุกตัวมี `.jrxml` path เดียวกัน · `.datefmt=yyyy-MM-dd`)
ตัวกรองร่วม: `dateRange` (ค่าเริ่ม 30 วันล่าสุด) · `employeeSun` / `employee` (select จาก `/board/employees` value=`code` label=`code name`) (mock:9-16, 268-278, 340-350)

| code | ชื่อ | กลุ่ม | `.jasper` | ตัวกรองบนจอ | ส่งไป Jasper (นอกจาก 9.4) | สถานะ |
|---|---|---|---|---|---|---|
| CRMG10 | รายงานรายชื่อโอกาสขาย (Lead) | CRM | `/reportdefault/CRMG/G/10/o2o/pos_summary_outlet.jasper` | dateRange · แหล่งที่มา (`marketing` จาก marketing-channels) · เรียงตาม (`sort1`: txdate, customertype, marketingchanelcode, salegroupcode, assign_tocode) | WHERE `a.txdate` ช่วง · `c.marketingchanelcode = '<m>'` · param `marketingchanelCode`, `sort_order1` · `externalSQLOrderBy` = คอลัมน์ตาม whitelist · fixed `sort_order1=txdate; marketingchanelCode=; method=undefined; marketingchanel_Mode=advanced; disp_marketingchanelCode=; filter_marketingchanel=` (cfg:71-95 · mock:371-410) | ใช้ได้ (ทดสอบได้ PDF จริง cfg:64-67) |
| CRMG11 | รายงานสรุปรายชื่อโอกาสขายแยกตามสถานะ | CRM | `/reportdefault/CRMG/G/11/o2o/pos_summary_outlet.jasper` | dateRange | `a.txdate` (cfg:129-133) | ใช้ได้ |
| CRMG12 | รายงานสรุปจำนวนโอกาสขาย | CRM | `…/CRMG/G/12/o2o/pos_summary_outlet.jasper` | dateRange | `a.txdate` (cfg:135-139) | ใช้ได้ |
| CRMG13 | รายงานการติดต่อประจำวันและการนัดหมาย | CRM | `…/CRMG/G/13/o2o/pos_summary_outlet.jasper` | dateRange · พนักงานขาย (`salePerson`) | `a.txdate` เท่านั้น · **`salePerson` ไม่ถูกส่ง** (ไม่อยู่ใน FILTER_KEYS/PARAM_KEYS) (cfg:141-145 · mock:431-434) | ใช้ได้ แต่ตัวกรองพนักงานไม่มีผล |
| CRMG14 | รายงานสรุปจำนวนโอกาสขาย (ชื่อซ้ำ CRMG12) | CRM | `…/CRMG/G/14/o2o/pos_summary_outlet.jasper` | dateRange | `a.txdate` (cfg:230-234) | ใช้ได้ |
| SUN-LD-01 | รายงานตรวจการติดตามต่อเนื่อง | SUN | `/reportdefault/SUN/LD/01/o2o/pos_summary_outlet.jasper` | dateRange · employeeSun | `a.txdate` · `a.employeecode` (cfg:157-162) | ใช้ได้ (ผลทดสอบ 901 byte — อาจเป็น PDF ว่าง) |
| SUN-LD-02 | รายงานตรวจการติดตามต่อเนื่อง(รายละเอียด) | SUN | `…/SUN/LD/02/o2o/pos_summary_outlet_detail.jasper` | dateRange · employeeSun | `a.txdate` · `a.employeecode` (cfg:164-169) | 〃 (901 byte) |
| SUN-LD-03 | รายงานการติดต่อประจำวัน | SUN | `…/SUN/LD/03/o2o/sun_contact_daily.jasper` | dateRange · employeeSun | `c.txdate` · `c.assign_tocode` (cfg:171-177) | 〃 (901 byte) |
| SUN-LD-04 | รายงานสถานะลูกค้าประจำเดือน | SUN | `…/SUN/LD/04/o2o/sun_status_customer_monthly.jasper` | dateRange · employeeSun | `a.txdate` · `b.code` (cfg:179-185) | ใช้ได้ |
| SUN-LD-05 | รายงานสถานะการติดต่อ | SUN | `…/SUN/LD/05/o2o/sun_status_contact_activity.jasper` | dateRange · employeeSun | `c.txdate` · `s.code` (cfg:187-195) | ใช้ได้ |
| SUN-LD-06 | ใบประวัติการติดตาม | SUN | `…/SUN/LD/06/o2o/sun_tracking_history.jasper` | ลูกค้า (`prospect` **บังคับ** จาก `/master-data/prospects/search`) · ไม่มีวันที่ | `a.prospectcode = '<code>'` (cfg:269-274 · mock:351-362) | ใช้ได้ (dropdown อาจได้แค่ 20 ราย — ยังไม่ยืนยัน) |
| SUN-LD-07 | Preparation Report | SUN | `…/SUN/LD/07/o2o/sun_preparation.jasper` | dateRange · employeeSun | `a.txdate` · `a.createbycode` (cfg:197-205) | ใช้ได้ |
| SUN-LD-08 | รายงานการชำระเงินประจำเดือน (มีแค่ใน mock) | SUN | **ไม่มี** | เดือน · ทีมขาย · รูปแบบ pdf/excel (ค่าฝังตายตัว) | — (cfg:207-214 มีแค่ `.col`) | **เปิดไม่ได้ · ซ่อนจากทุกคน** |
| SUN-LD-09 | รายงานสถานะการแยกตามขั้นตอน | SUN | `…/SUN/LD/09/o2o/sun_status_step_monthly.jasper` | dateRange · employeeSun | `a.txdate` · `b.code` (cfg:216-222) | ใช้ได้ |
| GGW-LD-01 | รายงานการติดต่อประจำวัน (ชื่อซ้ำ SUN-LD-03) | GGW | `/reportdefault/GGW/LD/01/o2o/contact_daily.jasper` | dateRange · ผู้รับผิดชอบ (`employee`) · ช่องทางติดต่อ (`communicationType`) · สถานะกิจกรรม (`activityStatus` ค่าฝัง) · เรียงตาม (`sortGgw`: active_status, txdate, prospectname, contacttypecode, communicationtypecode, statuscode, txno) | `.whereprefix=and` · `cac.txdate` · `cac.assign_tocode` · `cac.communicationtypecode` · `cac.statuscode` · param `sort_order1` (fixed `active_status`) · ไม่มี `externalSQLOrderBy` (cfg:236-266 · mock:279-339, 540-546) | ใช้ได้ |
| GGW-LD-02 | รายชื่อลูกค้าตามผู้รับผิดชอบ | GGW | `…/GGW/LD/02/o2o/contact_daily_lead.jasper` | 5 ตัวเหมือน GGW-LD-01 | `a.txdate` ใน WHERE · ที่เหลือส่งเป็น param `employeeCode`, `communicationtypeCode`, `statusCode`, `sort_order1` (cfg:147-155) | ใช้ได้ (929 byte — อาจว่าง) |

- คอลัมน์ / การจัดกลุ่ม / ยอดรวมของทุกรายงาน **ไม่ทราบ** (อยู่ใน `.jrxml` ที่ไม่มีใน repo) · alias `a`, `b`, `c`, `cac`, `s` เป็นของ SQL ใน jrxml
- คำใบ้คอลัมน์: whitelist เรียงของ CRMG10 (txdate, customertype, marketingchanelcode, salegroupcode, assign_tocode) · GGW (active_status, txdate, prospectname, contacttypecode, statuscode, communicationtypecode, txno · ค่าที่ engine ตอบ 0 byte: assign_tocode, salepersoncode, customer_name) (cfg:84-88, 260-262)
- คอมเมนต์ config: PDF ขนาด ~901–908 byte = ช่วงวันที่ไม่มีข้อมูล (cfg:106-107, 228, 245)

### 9.6 `GET /rvreport` — พิมพ์ใบเสร็จ RV-01
- `crm/src/java/com/ace/spring/servlet/RvJasperReportServlet.java`: `txno` ต้องตรง `[A-Za-z0-9:\-]+` ไม่งั้น 400 · `format=png` (ทางเลือก) (`:41-52`)
- URL = `TriplesaleApi.rvJasperReportUrl(txno)` → `{triplesale.report.base}/red/rpt/jasperReport?` + `reportFileName=/form/rv/rv/newrv/rv3/rv3/page_rv.jasper` · `externalSQLWhere=(A.txNo = '<txno>' AND  A.txType = 'RV')` · `st_reportCode=RV-01` · `formcode=RV-01` · `exportTo=pdf` · `companyName=red` · `lang=th` · `report_by` = username จาก config หรือ `S000` (**ไม่ใช่ผู้ใช้ที่ login**) (`TriplesaleApi.java:606-622`)
- GET connect 15s / 90s ไม่ retry · ไม่ใช่ 200 หรือไม่ใช่ PDF → 502 · ตอบ PDF inline ชื่อ `<txno>.pdf` (`:` → `_`) · `format=png` → render หน้า 1 ด้วย PDFBox 150 DPI (`RvJasperReportServlet.java:55-115`)
- ผู้เรียก: `lead_detail.xhtml:2971` · `sales_doc_rv_list.xhtml:572,586,974`
- ⚠️ **ตรวจแค่ login · ไม่ตรวจ role / บริษัท** → ใครที่ login พิมพ์ RV เลขใดก็ได้
- ฝั่ง `sm` มีอีกทางหนึ่ง: `RvReadServiceImpl.enrichPrintForms` คืน `print_forms[].url` ไป `{TripleSale.ERP.AppBaseUrl}{AppContextPath}/rpt/jasperReport?…` จากตาราง `wfmanageprintform` (ใช้เลข txno ฝั่ง ERP) (`sm/service/impl/RvReadServiceImpl.java:209-262,332-357`) — สองทางนี้ encode ต่างกัน (`+` vs `%20`) และใช้ txno คนละชุด (ยังไม่ยืนยันว่าตัวไหนถูก)

### 9.7 ของเก่าที่ไม่ใช้ (ไม่ต้องทำใหม่)
- `/testreport` (`crm/src/java/com/ace/manage/report/TestReport.java`): สร้าง PDF ในตัวจาก `ireport/report_billing.jasper` (ไฟล์ไม่มีใน repo) ด้วย JDBC ตรง · ไม่มีหน้าใดเรียก · ไม่อยู่ใต้ `SessionTokenFilter`
- `ReportView` (`@Named("reportsView")`) = รายงานรถ/ประกัน/โปรโมชันของระบบอื่น · ไม่มีหน้าใดใช้ · ต่อ SQL ด้วย string + ใส่รหัสผ่าน DB ใน JDBC URL (`crm/src/java/com/ace/manage/content/ReportView.java:90-182,902-981`)
- `ReportDataBean` (`data0…data55`) และ `Store_RevenueBean` ไม่มีใครอ้าง


## 98. ช่องว่าง / ยังไม่ยืนยัน

### 98.1 ฝั่ง `sm` (dashboard / drilldown)
1. ยังไม่ได้รัน query จริง → จำนวนแถว · เวลา · ค่า enum ที่มีจริงของ `lead_status` / `active_status` (เช่นยังมี `sold` ไหม) ยังไม่ยืนยัน
2. ชนิดคอลัมน์ `lead.txdate` (date หรือ timestamp) ยังไม่ยืนยัน → กระทบว่า `endDate` รวมทั้งวันจริงหรือไม่
3. `GET /api/v1/dashboard` ไม่ validate `page`/`perPage` → status ตอน `page=0` หรือ `perPage=0` ยังไม่ยืนยัน (คาดว่า 500)
4. ไม่มี token แต่ `permission.enforce=false` → dashboard จะคืนข้อมูลทุกบริษัท (ไม่มี branch filter) — ต้องยืนยันค่า env บน UAT/PRD
5. drilldown: ความหมายของ procedurecode แต่ละตัว (`LS33` vs `LS37` = อนุมัติคนละแบบ? `RV%`, `FI04`) อนุมานจากชื่อคอลัมน์/คอมเมนต์ · ต้องเทียบ master `activitystep` จริง
6. drilldown: เลขที่ออกตรงกับ ERP เดิมหรือไม่ (คอมเมนต์บอกว่าเคสคีย์ซ้ำอาจต่าง) — ยังไม่ได้เทียบ
7. drilldown: `fromdate` รูปผิด → status ไม่ยืนยัน (คาด 500 จาก SQL cast)
8. T-PLS-03 แถวซ้ำ / total ไม่ตรง — ยังไม่ยืนยันกับข้อมูลจริง
9. `GET /api/v1/sales/schedule-date` น่าจะพังตอน map คอลัมน์ — ยังไม่ยืนยัน
10. ใครเรียก `GET /api/v1/sales` (แอปมือถือ?) — ไม่พบใน crm

### 98.2 ฝั่ง `crm` BFF
1. `dashboard-triplesale-service` ไม่มีซอร์ส → สูตร KPI ของ dashboard บริษัท/Sun/Gold ทั้งหมด (overview, funnel, pipeline, SLA, ผลงานพนักงาน) **อยู่ใน service นั้น** · เอกสารนี้รู้แค่ชื่อ endpoint, params และ field ที่หน้าเว็บอ่าน
2. service นั้นตรวจสิทธิ์/บริษัทอย่างไร ไม่ทราบ (BFF ไม่ส่ง token ให้ sundashboard และส่งบริษัทผ่าน query)
3. ฐานข้อมูลของ service นั้น (ใช้ Postgres `backoffice` เดียวกันหรือไม่) ไม่ทราบ
4. segment `dashboards` vs `sundashboard` — BFF ใช้ไม่ตรงกัน (ส่วน 6.1) · service รับทั้งคู่ไหม ยังไม่ยืนยัน
5. ความหมายของ "ค้าง / ทำเสร็จ / SLA drift / transition / วันเฉลี่ยถึงปิด / ปิดสำเร็จ / CS เก็บเงินสำเร็จ" — ไม่ทราบสูตร (อยู่ใน service)
6. `datebasis` = `lead` / `wfs` ใช้วันที่คอลัมน์ไหน — ไม่ทราบ
7. หน้า company: แท็บ → endpoint ตรวจด้วย grep แล้ว (ตาราง 7.2) · servlet `/dashboard/overview`, `/charts`, `/pipeline`, `/pipeline-detail`, `/leads`, `/lead-detail`, `/employee-*`, `/customer_*` (ส่วน 5.7) ไม่พบการเรียกจากหน้า company · grep ใน `crm/web` พบผู้เรียกคือ `web/dashboard/index.xhtml` (รุ่นแรก v2.2.4 · legacy ตาม 7.0) และ `/overview` ถูกเรียกจาก `dashboard_gold.xhtml`, `js/gold.js`, `dashboard_sun-xxx.xhtml` · `/charts`, `/customer_*` ไม่พบผู้เรียก → ระบบใหม่ไม่ต้องทำ servlet ชุดนี้แยก ถ้าไม่คงหน้ารุ่นแรก
8. Gold dashboard ยังต้องมีไหม (ปิดใช้ · ปลายทาง `kpi-gold-service` ตอบ 404 ตามคอมเมนต์) — ต้องถาม PO
9. `tk_dashboard` (แต้ม/คูปอง) ไม่มี backend — ต้องมี spec ใหม่ถ้าจะทำ
10. drilldown: หน้าจริงแสดงคอลัมน์ตาม 8.3 หรือไม่ (อนุมานจากการเทียบ key) — ยังไม่ได้เปิดหน้าจริง · Jackson ส่งวันที่จาก `rs.getObject` เป็นรูปไหน ยังไม่ยืนยัน
11. drilldown: SLA ควรเป็นค่าตั้งต่อบริษัท (bean เดิม) หรือคงที่ (sm) · นับวันหยุดหรือไม่ — business ต้องตัดสิน
12. หน้า company (7.2): จับคู่ widget → field ทีละตัว, ข้อความ error/401, คอลัมน์ของตาราง status/customerGroup — ตรวจแค่โครง ยังไม่ยืนยัน
13. frame KPI / ปฏิทิน: เรียกผ่าน `/goldapi` ซึ่ง servlet ส่งต่อไป `dashboard-triplesale-service/api/v1` (ส่วน 5.3) แต่คอมเมนต์ใน frame KPI เขียนว่า "สะพานไป kpi-gold-service" (KF:2041) → service ปลายทางจริงยังไม่ยืนยัน · body สร้าง/แก้, การตรวจค่า, การลบนัด, ใครเห็นปฏิทินใคร — ยังไม่ยืนยัน · `createby` / `user_owner` มาจาก `sessionStorage` ของ browser (ปลอมได้)

### 98.3 รายงาน
1. **ไม่มี `.jrxml` / `.jasper` / SQL ใด ๆ** → คอลัมน์ · การจัดกลุ่ม · ยอดรวม · ตาราง/JOIN · การกรองบริษัท ของรายงานทั้ง 15 ตัว + RV-01 ไม่ทราบ · ต้องขอไฟล์จาก Jasper server ของ ERP หรือ PDF ตัวอย่างจากผู้ใช้
2. jrxml ใช้ `ggwbranch_code` กรองบริษัทหรือไม่ — ไม่ทราบ (ถ้าไม่ใช้ = ผู้มีสิทธิ์รายงานเห็นทุกบริษัท)
3. SUN-LD-01/02/03, GGW-LD-02 ผลทดสอบ ~901–929 byte = อาจเป็น PDF ว่าง — ยังไม่ยืนยันว่ารายงานทำงานจริง
4. SUN-LD-08 ไม่มีไฟล์รายงาน — ไม่รู้หน้าตา
5. `/rvreport` ใช้ txno ชุดไหน (CRM vs ERP) — ยังไม่ยืนยัน


## 99. สิ่งที่ระบบใหม่ต้องมี (checklist)

### 99.1 ขอบเขตข้อมูล / สิทธิ์ (ต้องดีกว่าเดิม)
- [ ] ทุก KPI / กราฟ / drilldown / รายงาน กรองบริษัทจาก session ฝั่ง server ในตัว SQL (เดิม Sun/Gold ใช้ `ggwBranch` จาก query ของ client)
- [ ] ตัดสินว่าแต่ละ dashboard ใช้การมองเห็นราย lead (R1–R9) หรือเห็นทั้งบริษัท · เดิม: Sale Dashboard ใช้ R1–R9 · drilldown เห็นทั้งบริษัท · Sun/Gold ไม่ทราบ → ต้องให้ BA ตัดสิน (`FAST-DEBT(PERM)`)
- [ ] รหัสการกระทำแยกต่อ dashboard / drilldown / รายงาน (เดิมใช้ `CRM_Dashboard_View` ตัวเดียวทั้ง dashboard และ drilldown 11 ตัว · รายงานใช้ `Report_<CODE>_View`)
- [ ] ไม่มี proxy เปิดทุก path/method แบบ `/goldapi/*` · ทุก endpoint ต้องประกาศรหัสการกระทำ
- [ ] cache (ถ้ามี) key มีบริษัท + ผู้ใช้ (ถ้าผลขึ้นกับผู้ใช้) + ทุกพารามิเตอร์ · TTL · ไม่ cache ผลว่าง/error
- [ ] drilldown / export ใช้ `forSelect` ปิดบังช่อง (ชื่อ · เบอร์ · เงินกู้ · ยอดอนุมัติ เป็นข้อมูลอ่อนไหว)

### 99.2 Sale Dashboard (D1) — ทำได้ครบจากเอกสารนี้
- [ ] KPI นับ lead ตามสถานะ: total · new · success(+sold) · inactive · lost · active · hot/warm/cold (ส่วน 3.1)
- [ ] donut ตามชื่อขั้นตอนล่าสุด (ตัดสินใหม่ว่าจะใช้ "ขั้นตอน" หรือ "กลุ่มขั้นตอน" · lead ไม่มีประวัติจะนับไหม)
- [ ] ตารางโอกาสขาย 9 ช่อง เรียง txdate ↓ createtime ↓ **+ id** (เดิมไม่มี tiebreak)
- [ ] filter: สินค้า (movement type) · ช่วงวันบน `txdate` รวมสองปลาย
- [ ] validate `page`/`perPage` ตามมาตรฐาน (เดิมไม่มี)
- [ ] รูปลูกค้ามาจาก prospect id ไม่ใช่จับคู่ชื่อ (เดิม BFF จับคู่ชื่อ)

### 99.3 Drilldown 11 ตัว
- [ ] ตัดสินต่อรายงานว่าจะ "คงบั๊ก" เพื่อให้เลขตรงของเดิม หรือแก้ (รายการ BUG ทั้งหมดในส่วน 4.3–4.13)
- [ ] สูตรวันทำงานกลางตัวเดียว (ตัดเสาร์-อาทิตย์ + วันหยุดของบริษัท · ไม่ติดลบ · ไม่หักซ้ำ) แทน 3 แบบเดิม (`weekendOnlyDays`, `weekendHolidayDays`, `msDayDiff`)
- [ ] ค่าคงที่ SLA (CS→PLS ไม่ได้คำนวณ, ส่งเอกสาร 7 วัน, ส่งธนาคาร 14 วัน, ธนาคาร 20 วัน, FI 2 วัน, ชำระ 7 วัน) ย้ายเป็นค่าตั้งต่อบริษัท
- [ ] ฟิลด์วันที่ส่งเป็น `YYYY-MM-DD` · เงินเป็น string ทศนิยม + สกุลเงิน (เดิมปัดเป็นจำนวนเต็มคั่นหลักพัน)
- [ ] ไม่มี `'null'` ในข้อความ · ไม่มี key ตัวพิมพ์ใหญ่ (ใช้ camelCase)
- [ ] `pageSize` มีเพดาน (มาตรฐาน ≤ 100) + `meta` ตามมาตรฐาน
- [ ] T-CS-01 รองรับช่วงวัน (เดิมปิด)

### 99.3b Drilldown UI
- [ ] เลือกรายงาน + ช่วงวันที่ (ส่งไป API จริง · เดิมหน้าไม่ส่ง) + จำนวนแถวต่อหน้า
- [ ] คอลัมน์และหัวไทยตาม 8.2 ด้วย key ชุดเดียวกับ API (เดิมไม่ตรง → คอลัมน์หาย)
- [ ] ตัวกรอง/ค้นหา ทำที่ server (เดิมกรองแค่หน้าปัจจุบัน และค้างข้ามหน้า)
- [ ] ส่งออก Excel/CSV ทั้งชุดตามตัวกรอง (เดิม CSV แค่หน้าปัจจุบัน ไม่สนตัวกรอง) + เพดานจำนวนแถว + ใช้ `forSelect`
- [ ] error ตอบ status จริง (เดิม 200 + `success:false`)

### 99.3c Dashboard บริษัท (Sun) — ต้องนิยามใหม่ร่วมกับ business
- [ ] สูตรทุก KPI ฝั่ง server (เดิมอยู่ใน service ที่ไม่มีซอร์ส): ลีดทั้งหมด · ปิดสำเร็จ + % (`round(closed×100/total, 1)`) · CS เก็บเงินสำเร็จ · วันเฉลี่ยถึงปิด · จำนวนประเทศ + อันดับ 1 · milestone
- [ ] กราฟ: แนวโน้มรายวัน · สัดส่วนกลุ่มสถานะ · ลีดต่อ CS · Top 10 ประเทศ · ขั้นตอนล่าสุด Top 8 · funnel 3 ชุด (`sharePct`, `barPct` ตาม 6.4) · panel กลุ่มขั้นตอน (`pct = round(count×1000/total)/10`) · pipeline เดือน × แผนก · ผลงานพนักงาน (ค้าง/เสร็จ/เฉลี่ยวัน/SLA) · ลูกค้าตามกลุ่มขั้นตอน · ตารางลีด 13 คอลัมน์ + timeline
- [ ] ตัวกรองครบทุก endpoint (เดิม endpoint ที่ใช้ legacy QS ไม่สนช่วงวัน/ฐานวันที่/พนักงาน/ประเภทรายการ) · `datebasis` 3 แบบ นิยามคอลัมน์ให้ชัด
- [ ] ไม่ฝังปี 2026 · ไม่ใช้ "เลขหน้า = ปี" ใน pipeline (ใช้ param `year` ตรง ๆ)
- [ ] บริษัทจาก session เท่านั้น (เดิม fallback รับ `ggwBranch` จาก client · proxy ส่งตามที่ client ให้)
- [ ] รหัสการกระทำต่อ endpoint (เดิมทุกคนที่ login เรียก API ได้)
- [ ] สีแผนกชุดเดียว (เดิม `DEPT_META` กับ `_deptColorOf` ไม่ตรงกัน: FI, AN)
- [ ] layout การ์ดต่อผู้ใช้เก็บในฐาน (เดิมไฟล์บนดิสก์ Tomcat)
- [ ] master data dropdown ต่อบริษัท (ปี · เดือน · จังหวัด · อาชีพ · พนักงาน · ประเทศ · แหล่งที่มา · กลุ่มขั้นตอน · ประเภทรายการ · ขั้นตอนตามกลุ่ม)
- [ ] แท็บ KPI (EventMovement CRUD) และปฏิทิน (calendar / calendar-task / my-task) เป็น API ของระบบใหม่เอง · ผู้สร้าง/เจ้าของมาจาก session ไม่ใช่ browser · ต้องได้ spec ช่องจาก business (เดิมไม่มีซอร์สฝั่ง service)

### 99.4 รายงาน
- [ ] ตัดสินว่าจะคง Jasper server เดิม หรือสร้างรายงานใหม่ใน API (ระบบใหม่ห้ามต่อระบบเดิมตาม CLAUDE.md 0.1 ข้อ 3 → น่าจะต้องสร้างใหม่) · ต้องได้ spec คอลัมน์จาก PDF จริงก่อน
- [ ] รายการรายงาน (catalogue) มาจาก API ไม่ใช่ไฟล์ static · ประกาศตัวกรองต่อรายงาน (ชื่อ · ชนิด · บังคับ · แหล่งตัวเลือก · ค่าเริ่ม)
- [ ] รหัสการกระทำต่อรายงาน (เทียบ `Report_<CODE>_View`) ตรวจที่ endpoint · หน้า/เมนูเป็นแค่ UI
- [ ] กรองบริษัทจาก session ในตัว SQL ทุกรายงาน · ค่ากรองเป็น parameter (ห้ามต่อ string แบบ `externalSQLWhere`)
- [ ] ตรวจ `from ≤ to` + เพดานช่วงวัน (มาตรฐาน API-59) · วันที่ `YYYY-MM-DD` รวมทั้งวันสุดท้าย
- [ ] error ไม่รั่ว URL/SQL/username/body ต้นทาง · ใช้รูป error มาตรฐาน
- [ ] `report_by` = ผู้ใช้จริง (เดิม fallback `S000`) · ชื่อบริษัทจริง (เดิม `"red"`)
- [ ] รองรับ Excel ถ้า business ต้องการ (เดิมมีตัวเลือก format แต่ส่ง PDF ตายตัว)
- [ ] ตัวกรองทุกตัวที่แสดงต้องมีผล (เดิม CRMG13 พนักงานขายไม่มีผล)
- [ ] พิมพ์ใบเสร็จ RV ตรวจการมองเห็นเอกสาร (เดิมแค่ login)
- [ ] รายงานชื่อซ้ำ (CRMG12/14 · SUN-LD-03/GGW-LD-01) → ให้ business ยืนยันว่าต่างกันอย่างไร

