# 11 · Opportunity / Lead (รายการโอกาสขาย) — spec ระบบเดิม Triple Sales CRM

> **ขอบเขต:** โมดูลโอกาสขายของ Triple Sales CRM เดิม (`LeadController` ใน `triplesale-sm` + ทุกชั้นข้างใต้ + servlet BFF/หน้าจอใน `triplesale-crm` ที่เรียก endpoint เหล่านี้)
> **แหล่ง:** สำเนาอ่านอย่างเดียว `sm` = triplesale-sm (develop @a1ba378) · `crm` = triplesale-crm (develop-v3 @7c282c0) · `common` = lib กลาง
> **คำเรียก:** โค้ดเดิมเรียก opportunity ว่า **lead** (ตาราง `lead`, `LeadController`, path `/api/v1/leads`) · ระบบใหม่เรียก **Opportunity** = รายการโอกาสขาย · เอกสารนี้เขียน "Lead (Opportunity)" หรือ "lead" ตามโค้ด — ทั้งหมดหมายถึงสิ่งเดียวกัน · คำว่า "Lead" แบบระบบใหม่ (ข้อมูลลูกค้าก่อนเป็น Prospect) **ไม่อยู่ในเอกสารนี้**
> **กติกาอ้างอิง:** ทุกข้อมาจากโค้ดที่เปิดอ่าน · ที่อนุมาน/ไม่ได้อ่าน = `(ยังไม่ยืนยัน)` · ไม่มีค่า secret · ไม่มีข้อมูลลูกค้าจริง

## สารบัญ
- [0. ตัวย่อการอ้างอิงโค้ด](#0-ตัวย่อการอ้างอิงโค้ด)
- [1. ภาพรวม](#1-ภาพรวม)
- [2. กติกากลางของ API (envelope · error · สิทธิ์ · บริษัท)](#2-กติกากลางของ-api)
- [3. การมองเห็น lead (visibility) และสิทธิ์ "ทำ"](#3-การมองเห็น-lead-visibility-และสิทธิ์-ทำ)
- [4. ตารางสรุป endpoint ทั้งหมด](#4-ตารางสรุป-endpoint-ทั้งหมด)
- [5. Endpoint ฝั่งอ่าน](#5-endpoint-ฝั่งอ่าน)
- [6. Endpoint ฝั่งเขียน](#6-endpoint-ฝั่งเขียน)
- [7. Lifecycle / สถานะ / workflow](#7-lifecycle--สถานะ--workflow)
- [8. การคำนวณทั้งหมด](#8-การคำนวณทั้งหมด)
- [9. ฝั่ง BFF (crm) และหน้าจอ](#9-ฝั่ง-bff-crm-และหน้าจอ)
- [10. ตาราง / entity ที่แตะ](#10-ตาราง--entity-ที่แตะ)
- [11. enum / ค่าสถานะ](#11-enum--ค่าสถานะ)
- [12. ค่าตั้ง (config property)](#12-ค่าตั้ง-config-property)
- [13. ช่องว่าง / ยังไม่ยืนยัน](#13-ช่องว่าง--ยังไม่ยืนยัน)
- [14. สิ่งที่ระบบใหม่ต้องมี (checklist)](#14-สิ่งที่ระบบใหม่ต้องมี-checklist)

---

## 0. ตัวย่อการอ้างอิงโค้ด

| ตัวย่อ | ไฟล์จริง |
|---|---|
| `sm:` | `sm/src/main/java/com/crm/ace/triplesale/` |
| `sm-res:` | `sm/src/main/resources/` |
| `common:` | `common/src/main/java/com/crm/ace/triplesale/common/` |
| `[LC]` | `sm:controller/LeadController.java` |
| `[LF]` | `sm:facade/LeadFacade.java` |
| `[LR]` | `sm:service/impl/LeadReadServiceImpl.java` |
| `[LW]` | `sm:service/impl/LeadWriteServiceImpl.java` |
| `[PU]` | `sm:util/PermissionUtil.java` |
| `[GEH]` | `sm:exception/GlobalExceptionHandler.java` |
| `crm/…` | repo triplesale-crm (BFF + หน้า JSF) · เขียน path เต็มจาก root ของ repo |

ตัวอย่าง: `[LR]:880` = บรรทัด 880 ของ `LeadReadServiceImpl.java`

---

## 1. ภาพรวม

### 1.1 Lead (Opportunity) คืออะไรในระบบเดิม
- 1 lead = โอกาสขาย 1 รายการ ของ **Prospect 1 คน** (`lead.prospectid`) บน **movement type 1 ตัว** (`lead.movementtypeid` = "ผลิตภัณฑ์ / ประเภทรายการ") — สร้างจากหน้า Prospect ปุ่ม "+ สร้าง Lead" (`sm:model/dto/request/CreateLeadReqDTO.java:7-22`)
- คนที่เกี่ยวกับ lead มี 3 บทบาท (คนละคอลัมน์ คนละ id space):

| บทบาท | คอลัมน์ใน `lead` | id อ้างตาราง | อ้างอิง |
|---|---|---|---|
| ทีมขาย (sale group) | `salegroupid/code/name` | `salegroup` | `sm:model/dto/request/AssignLeadReqDTO.java:14` |
| พนักงานขาย (sale person) | `assign_toid/code/name` | `saleperson.id` (**ไม่ใช่** employee id) | `[PU]:202-207` · `[LR]:1447-1451` |
| ผู้รับผิดชอบ (handler) | `employeeid/code/name` | `employeeemployee.id` | `sm:model/dto/request/AssignLeadReqDTO.java:16` · `[LR]:1362-1365` |

- lead มี 2 แบบ ตัดสินจาก movement type:
  - **WF lead** = movement type มีกฎ `movementtyperule.txtypeto = 'WFS'` → เดินงานผ่านเอกสาร workflow step (WFS) แยกตามกลุ่มขั้นตอน ส่งต่อ/ส่งกลับ/แตกสาย (fork) ได้ (`[LR]:1111-1127`)
  - **non-WF lead** = ไม่มีกฎนั้น → ไม่มีเอกสาร WFS · ผู้รับผิดชอบเพิ่มได้หลายคน (`leadresponsibleitem`) · "ส่งต่อ" = โอนผู้รับผิดชอบ (`sm:model/dto/request/LeadForwardReqDTO.java:20-24`)
- โครงขั้นตอน (กลุ่มขั้นตอน = activity group · ขั้นตอน = activity step) มาจาก config `workflowstepconfig` ของ movement type + ตาราง pipeline `workflowstepconfiggrouppipelineitem` / `workflowstepconfigsteppipelineitem` เรียงด้วย `orderno` (`[LR]:189-198` · `[LR]:220-232`)
- สถานะของ lead มี 3 แกนแยกกัน (รายละเอียดส่วน 11):
  - `lead_status` — วงจรขาย: new / allocate_new / active / inactive / lost / success(=sold) / delivered (`sm:model/enums/LeadStatus.java:9-18`)
  - `active_status` — "อุณหภูมิ" hot / warm / cold (`sm:model/enums/ActiveStatus.java:9-12`)
  - `status` — สถานะเอกสาร new1 / wait / success / cancel … (`sm:model/enums/Status.java:6-18`)

### 1.2 เส้นทางเรียก

```mermaid
sequenceDiagram
    participant B as Browser (หน้า JSF + JS)
    participant BFF as triplesale-crm (/triplesale/... servlet)
    participant SM as triplesale-sm (/triplesale-service/api/v1/leads...)
    participant DB as PostgreSQL (schema backoffice)
    B->>BFF: fetch/AJAX (session cookie)
    BFF->>SM: HTTP + Authorization: Bearer <token จาก session>
    SM->>SM: BranchContextFilter (บริษัทจาก token) → PermissionInterceptor (@RequirePermission)
    SM->>DB: JPA / NamedParameterJdbcTemplate (native SQL)
    SM-->>BFF: ApiResponse {timestamp,status,message,result,meta,error}
    BFF-->>B: JSON (ส่งต่อ/แปลงรูป — ดูส่วน 9)
```

### 1.3 ชั้นโค้ดใน sm
- `LeadController` (`[LC]`) → `LeadFacade` (`[LF]`, ตั้งขอบเขต `@Transactional` ของงานเขียน) → `LeadReadService` / `LeadWriteService` (`[LR]` / `[LW]`) → `LeadRepository` (JPA) + SQL ตรงผ่าน `NamedParameterJdbcTemplate`
- `[LF]` ไม่มี logic นอกจาก: เติม `prospectInfo` + `firstContactDate` ใน detail (`[LF]:69-76`), กรอง+แบ่งหน้า accessors ในหน่วยความจำ (`[LF]:78-98`), ใส่ `leadId` จาก path ลง body ของ contact activity (`[LF]:179-183`), สร้าง response ของ create (`[LF]:310-331`)
- method เขียนที่ **ไม่มี** `@Transactional` ที่ facade: `updateContactActivityWorkRecordDate` (`[LF]:192-196`) และ `addAccessors` (`[LF]:271-274`) — ต้องดูว่า service ใส่เองไหม (ส่วน 6)

---

## 2. กติกากลางของ API

### 2.1 Envelope
`ApiResponse<T>` (`sm:model/dto/ApiResponse.java:11-66`) — `@JsonInclude(NON_NULL)` ช่องที่เป็น null ไม่ถูกส่ง

| ช่อง | ชนิด | ค่า |
|---|---|---|
| `timestamp` | string | `LocalDateTime.now()` รูป `ISO_LOCAL_DATE_TIME` (ไม่มี timezone, ไม่มี `Z`) (`ApiResponse.java:23-26`) |
| `status` | int | 200 / 201 / รหัส error |
| `message` | string | `success` / `created` / ข้อความ error ตาม handler |
| `result` | T | ข้อมูล |
| `meta` | `Meta` | เฉพาะ list แบ่งหน้า `{page, perPage, total, totalPages}` (`sm:model/dto/Meta.java:12-17`) |
| `error` | `ErrorDTO` | `new ErrorDTO(status, errorDetail)` เมื่อ detail ไม่ null (`ApiResponse.java:57-65`) — ชื่อช่องภายใน ErrorDTO `(ยังไม่ยืนยัน)` |

### 2.2 Error mapping (`[GEH]`)

| Exception | HTTP | `message` | `error` detail | อ้างอิง |
|---|---|---|---|---|
| `ValidatorException` (ใช้แทบทุกกรณี รวม "ไม่พบ lead") | **400** | `Validation error` | ข้อความจาก exception | `[GEH]:78-87` |
| `MethodArgumentNotValidException` (`@Valid`) | 400 | `Validation error` | `<field> <defaultMessage>` ของ error แรก | `[GEH]:100-113` |
| `HttpMessageNotReadableException` (JSON ผิด / ชนิดผิด) | 400 | `Malformed request body` | ข้อความ cause | `[GEH]:131-143` |
| `IllegalArgumentException` | 400 | `Bad request` | ข้อความ | `[GEH]:244-252` |
| `UnauthorizedException`, `JwtException` | 401 | `Unauthorized` | ข้อความ / "token ไม่ถูกต้องหรือหมดอายุ" | `[GEH]:29-38` · `[GEH]:67-76` |
| `ForbiddenException` | 403 | `Forbidden` | ข้อความ | `[GEH]:41-50` |
| `DataNotFoundException` | 404 | `Data not found` | ข้อความ | `[GEH]:89-98` |
| `DataAccessException` SQLState `57014` (statement timeout/cancel) | 503 | `Query canceled` | ข้อความไทยคงที่ | `[GEH]:162-174` |
| อื่น ๆ | 500 | `Internal server error` | ไม่มี | `[GEH]:234-243` |

> ⚠️ ระบบเดิม **ตอบ "ไม่พบ lead / คนละบริษัท" เป็น 400** (ValidatorException) เกือบทุก endpoint — มีเฉพาะเส้น contact-activity รายตัวที่ตอบ 404 (`sm:service/impl/ContactActivityReadServiceImpl.java:227-234`)

### 2.3 ด่านสิทธิ์ระดับ endpoint (`@RequirePermission`)
- annotation `@RequirePermission("<code>")` บน method ของ controller (`[LC]:37` ฯลฯ) · ตัวเช็ค `PermissionInterceptor.preHandle` อ่าน header `Authorization` แล้วเรียก enforcer (`common:security/PermissionInterceptor.java:26-37`)
- enforcer = `AccessControlServiceImpl.enforceFromToken` (`sm:service/impl/AccessControlServiceImpl.java:57-71`):
  1. username จาก token
  2. system user (`s000` / `service`) → ผ่านเสมอ (`[PU]:62-65`)
  3. มี permission code ในชุดของตำแหน่งในบริษัทที่เลือก → ผ่าน · chain: `employeeemployee(username)` → ตำแหน่ง → `positionpositionrolepositionitem.rolepositionname` → `role_permission.permission_code` (`AccessControlServiceImpl.java:21-27, 46-49`)
  4. ไม่มีสิทธิ์ + `permission.enforce=false` → **แค่ log WARN แล้วปล่อยผ่าน** (`AccessControlServiceImpl.java:39-40, 66-69`)
     - ค่าเริ่ม**ในโค้ด** = `false` (`@Value("${permission.enforce:false}")` `AccessControlServiceImpl.java:39`) แต่ `sm:src/main/resources/application.yml:113-114` ตั้ง `enforce: ${PERMISSION_ENFORCE:true}` → ค่าที่มีผลจริง = **true** เว้นแต่ server ตั้ง env `PERMISSION_ENFORCE=false` (ค่าบน server จริงยังไม่ยืนยัน · ผู้ตรวจแก้ 18 ธ.ค. 2569)
  5. ไม่มีสิทธิ์ + `permission.enforce=true` → 403 "ไม่มีสิทธิ์ใช้งาน (<code>)"
- endpoint ที่ไม่มี annotation = ไม่เช็ค (`PermissionInterceptor.java:31-34`) — ใน `LeadController` ทุก method มี annotation

### 2.4 ขอบเขตบริษัท (tenant)
- บริษัทของ request อยู่ใน `BranchContext` (ThreadLocal) ตั้งโดย `BranchContextFilter` จาก token (`common:security/BranchContext.java:3-31`)
- `BranchContext.COMMON_GGWBRANCH_ID = 0` = ข้อมูลกลางที่ทุกบริษัทใช้ร่วม (master/config) (`BranchContext.java:14-20`)
- lead เป็น transaction → เห็นเฉพาะ `lead.ggwbranchid = บริษัทที่เลือก` ไม่รวมของกลาง (`common:security/BranchScope.java:9-24, 61-70`)
- รูปที่ใช้: `LeadRepository.findByIdForCurrentBranch` (`sm:repository/postgres/LeadRepository.java:34-40`) · `BranchScope.appendTo(sql, params, "ll")` (`[LR]:2053`) · `getById` ที่กรอง `BranchScope.allows` แล้วโยน `ValidatorException("Data notfound lead:<id>")` (`[LR]:149-156`)
- config/master (movement type, workflowstepconfig) ใช้ `ggwbranchid IN (:branchId, 0)` (`[LR]:1102` · `[LR]:1215`)

---

## 3. การมองเห็น lead (visibility) และสิทธิ์ "ทำ"

### 3.1 กฎการมองเห็น (ใครเห็น lead ไหน)
กฎรวมศูนย์ใน `[PU]` — มี 2 รูปที่ต้องให้ผลเท่ากันเสมอ: `visibleExists` (ทีละใบ) `[PU]:174-254` และ `visibleLeadIds` (ชุด lead สำหรับ listing) `[PU]:292-361`. user เห็น lead เมื่อเข้าข้อใดข้อหนึ่ง **และ** `lead.ggwbranchid` = บริษัทที่เลือก:

| ข้อ | เงื่อนไข | SQL หลัก | อ้างอิง |
|---|---|---|---|
| R1 | เป็นผู้รับผิดชอบหลัก | `lead.employeeid IN (employee ของ username ที่ไม่ถูกลบ)` | `[PU]:184-185` · `[PU]:306-311` |
| R1b/R2 | เป็นผู้รับผิดชอบร่วม (non-WF) | `leadresponsibleitem.res_employeeid IN me` | `[PU]:186-194` · `[PU]:312-315` |
| R2/R3 | เป็นผู้รับผิดชอบ WFS ที่ active | `workflowstep.employeeid IN me AND status IN ('wait','wait_rework') AND removestatus<>'remove'` ผูกด้วย `flow_refdocno = lead.txno AND flow_refdoctype = lead.txtype` | `[PU]:195-201` · `[PU]:316-322` |
| R3/R4 | เป็นพนักงานขาย | `lead.assign_toid IN (saleperson.id WHERE saleperson.employeeid IN me)` | `[PU]:202-207` · `[PU]:323-327` |
| R4/R5 | ถูก grant รายบุคคล | `lead_employee_access.employee_id IN me AND revoked_flag='N'` | `[PU]:208-214` · `[PU]:328-332` |
| R4b/R6 | หัวหน้าตามลำดับชั้นตำแหน่ง | ตำแหน่งของตนเป็น `position_closure.ancestor_position_id` ของ `lead_employee_access.position_id` ที่ `depth > 0` | `[PU]:215-224` · `[PU]:333-342` |
| R5/R7 | ผู้ทำแทน (cover-for) ในช่วงวันที่ | `employeeemployeecoverforitem.cover_employeeid IN me AND CURRENT_DATE BETWEEN valid_from AND valid_to` และ `employeeid` = ผู้รับผิดชอบหลักหรือร่วม | `[PU]:225-239` · `[PU]:343-357` |
| R6/R8 | lead ยังไม่มีผู้รับผิดชอบ | `lead.employeeid = 0` → ทุกคนในบริษัทเห็น | `[PU]:240-247` · `[PU]:311` |
| R9 | ถือตำแหน่งในบริษัทนี้ที่มี permission `Customer_Support_Lead_All_View_Only` | เห็นทุกใบในบริษัท (ดูอย่างเดียว) | `[PU]:70-98` · `[PU]:248-252` · `[PU]:127-151` |
| SYS | system user `s000` / `service` | ข้ามกฎการเห็นทั้งหมด แต่ไม่ข้ามบริษัท | `[PU]:51-55` · `[PU]:388-400` |

- listing ใช้ `appendEmployeeScope` → `ll.id IN (visible-set)` + `BranchScope` (`[PU]:388-400`) · ถ้า system user หรือ R9 → ใส่แค่ `BranchScope` (`[PU]:391-399`)
- เช็คทีละใบ (ด่านของงานเขียน) ใช้ `isLeadVisibleTo` (`[PU]:439-451`) — system user คืน true ทันทีโดยไม่เช็คบริษัท (`[PU]:441`)
- R9 เช็คจาก SQL ตรง (ไม่ใช้ cache) และ memo ในแต่ละ request (`[PU]:127-151`) · query ล้ม = false (`[PU]:143-146`)
- ⚠️ **listing จะกรองบริษัทเฉพาะเมื่อมี token** — `permUsername` ถูกตั้งเมื่อ `Authorization` ไม่ว่าง (`[LR]:811-815`) และ `BranchScope` ถูกต่อท้ายจากใน `appendEmployeeScope` เท่านั้น (`[LR]:1749-1752`) → ไม่มี token = ไม่กรองทั้งสิทธิ์และบริษัท (ดูส่วน 13)

### 3.2 การ grant สิทธิ์เห็น (ฝั่งเขียน)
| เมธอด | ทำอะไร | อ้างอิง |
|---|---|---|
| `grantLeadAccess(pg, leadId, employeeId)` | INSERT `lead_employee_access` แถวละตำแหน่งของ employee (ทุกบริษัท) · ON CONFLICT (lead_id, position_id, employee_id) → `last_granted_at=now, revoked_flag='N'` · id ≤ 0 = ไม่ทำ | `[PU]:467-479` |
| `grantLeadAccessForBranch(npj, leadId, employeeIds, branchId)` | เหมือนบน แต่เฉพาะตำแหน่งที่ `positionposition.ggwbranchid = branchId` + DISTINCT · ใช้กับ `POST /{id}/accessors` | `[PU]:489-507` |
| `grantLeadAccessAllResponsible(pg, leadId)` | grant ให้ผู้รับผิดชอบทุกคนใน `leadresponsibleitem` | `[PU]:518-537` |

- ไม่พบโค้ดที่ตั้ง `revoked_flag='Y'` ในส่วนที่อ่าน — สิทธิ์ที่เคยได้ "เห็นต่อไป" (`sm-res:db.migration/20260824_lead_employee_access_employee_id.sql:40-45`) `(ยังไม่ยืนยันว่ามีที่ revoke)`

### 3.3 สิทธิ์ "ทำ" ระดับคน (นอกเหนือ permission code)
| ฟังก์ชัน | ผ่านเมื่อ | ใช้กับ | อ้างอิง |
|---|---|---|---|
| `canAddContactActivity` | system user · หรือ caller เป็น (1) `lead.employeeid` (2) ผู้รับผิดชอบร่วม (3) เคย/เป็นผู้รับผิดชอบ WFS ใด ๆ ของ lead (4) พนักงานขาย (`saleperson.employeeid`) (5) เคยถูกมอบหมายใน `leadactivitystatusitem.assign_toid` · ทุกข้อรวมผู้ทำแทน (cover-for) | บันทึก contact activity · flag `permissions.canAddContactActivity` | `[PU]:548-623` |
| `isStepResponsible` | system user · caller = ผู้รับผิดชอบ step ปัจจุบัน (WFS active) หรือผู้ทำแทนของเขา | สร้าง schedule บน WF lead | `[PU]:625-652` |
| `isLeadResponsible` | system user · caller = `lead.employeeid` หรือผู้รับผิดชอบร่วม หรือผู้ทำแทน | สร้าง schedule บน non-WF lead | `[PU]:654-686` |
| `_Sup` + เห็น lead | มี permission `CRM_ContactActivity_Create_Sup` **และ** `isLeadVisibleTo` | หัวหน้าบันทึกแทนลูกน้อง | `[LR]:495-503` |
- ตัวตน caller = `employeeemployee.id` แถวแรกตาม `ORDER BY id` ของ username ที่ไม่ถูกลบ (`[PU]:544-546`)

---

## 4. ตารางสรุป endpoint ทั้งหมด

base path ของ controller: `/api/v1/leads` (`[LC]:19`) · deploy จริงอยู่ใต้ context `/triplesale-service` (จาก brief; `(ยังไม่ยืนยันจากไฟล์ config)`)

| # | Method | Path | permission code | facade → service | สำเร็จ | อ้างอิง |
|---|---|---|---|---|---|---|
| 1 | GET | `/api/v1/leads` | `CRM_Lead_View_Admin` | `getListing` → `[LR]` getListing | 200 | `[LC]:36-43` |
| 2 | GET | `/api/v1/leads/{id}` | `CRM_Lead_View_Admin` | `getLead` → `[LR]` getLead | 200 | `[LC]:49-66` |
| 3 | GET | `/api/v1/leads/{id}/contact-history` | `CRM_ContactActivity_View` | `getContactHistory` → getContactHistoryWithSla | 200 | `[LC]:72-83` |
| 4 | GET | `/api/v1/leads/{id}/accessors` | `CRM_Lead_View_Admin` | `getAccessors` (paging ใน facade) | 200 + meta | `[LC]:88-112` |
| 5 | POST | `/api/v1/leads/{id}/contact-activities` | `CRM_ContactActivity_Create` | `addContactActivity` → `[LW]` | **201** | `[LC]:119-128` |
| 6 | GET | `/api/v1/leads/{leadId}/contact-activities/{caTxNo}` | `CRM_ContactActivity_View` | `ContactActivityReadService.getContactActivity` | 200 | `[LC]:131-140` |
| 7 | PATCH | `/api/v1/leads/{leadId}/contact-activities/{caTxNo}` | `CRM_ContactActivity_Create` | `[LW]` updateContactActivityWorkRecordDate | 200 | `[LC]:143-155` |
| 8 | GET | `/api/v1/leads/{id}/activity-groups` | `CRM_Lead_View_Admin` | `[LR]` getLeadActivityGroups | 200 | `[LC]:159-164` |
| 9 | GET | `/api/v1/leads/{id}/activity-steps` | `CRM_Lead_View_Admin` | `[LR]` getLeadActivitySteps | 200 | `[LC]:168-175` |
| 10 | POST | `/api/v1/leads/{id}/forward` | `CRM_Lead_Forward` | `[LW]` forward | **201** | `[LC]:182-192` |
| 11 | POST | `/api/v1/leads/{id}/return` | `CRM_Lead_WorkflowStep_Rework` | `[LW]` returnStep | 200 | `[LC]:195-204` |
| 12 | GET | `/api/v1/leads/{id}/forward-groups` | `CRM_Lead_Forward` | `[LR]` getForwardGroups | 200 | `[LC]:218-226` |
| 13 | GET | `/api/v1/leads/{id}/return-groups` | `CRM_Lead_WorkflowStep_Rework` | `[LR]` getReturnGroups | 200 | `[LC]:237-245` |
| 14 | GET | `/api/v1/leads/{id}/forward-employees` | `CRM_Lead_Forward` | `[LR]` getForwardEmployees | 200 | `[LC]:273-283` |
| 15 | GET | `/api/v1/leads/{id}/forward-steps` | `CRM_Lead_Forward` | `[LR]` getForwardSteps | 200 | `[LC]:295-303` |
| 16 | POST | `/api/v1/leads/schedules` | `CRM_Schedule_Create` | `[LW]` addSchedule | **200** (ไม่ใช่ 201) | `[LC]:309-317` |
| 17 | PATCH | `/api/v1/leads/schedules` | `CRM_Schedule_Edit` | `[LW]` updateSchedule | 200 | `[LC]:319-327` |
| 18 | PATCH | `/api/v1/leads/target-month` | `CRM_Lead_Edit` | `[LW]` changeFiscalMonth | 200 | `[LC]:333-340` |
| 19 | PATCH | `/api/v1/leads/target-year` | `CRM_Lead_Edit` | `[LW]` changeFiscalYear | 200 | `[LC]:342-349` |
| 20 | PATCH | `/api/v1/leads/demand` | `CRM_Lead_Edit` | `[LW]` changeDemand | 200 | `[LC]:351-358` |
| 21 | PATCH | `/api/v1/leads/active-status` | `CRM_Lead_Edit` | `[LW]` changeActiveStatus | 200 | `[LC]:361-368` |
| 22 | PATCH | `/api/v1/leads/amount` | `CRM_Lead_Edit` | `[LW]` changeAmount | 200 | `[LC]:371-378` |
| 23 | POST | `/api/v1/leads/materials` | `CRM_Lead_AddItem` | `[LW]` addMaterial | **201** | `[LC]:384-391` |
| 24 | DELETE | `/api/v1/leads/materials` (มี body) | `CRM_Lead_AddItem` | `[LW]` deleteMaterial | **204** ไม่มี body | `[LC]:393-400` |
| 25 | POST | `/api/v1/leads/{id}/close` | `CRM_Lead_Close` | `[LW]` closeLead | 200 | `[LC]:406-415` |
| 26 | POST | `/api/v1/leads/{id}/close-step` | `CRM_Lead_WorkflowStep_Close` | `[LW]` closeStep | 200 | `[LC]:419-428` |
| 27 | PATCH | `/api/v1/leads/assign` | `CRM_Lead_Assign` | `[LW]` assignLead | 200 | `[LC]:434-442` |
| 28 | POST | `/api/v1/leads/{id}/accessors` | `CRM_Lead_Assign` | `[LW]` addResponsible | **201** | `[LC]:446-456` |
| 29 | GET | `/api/v1/leads/{id}/tags` | `CRM_Lead_View_Admin` | `[LR]` getLeadTags | 200 | `[LC]:462-467` |
| 30 | POST | `/api/v1/leads/{id}/tags` | `CRM_Lead_Tag` | `[LW]` addTag | **201** | `[LC]:469-476` |
| 31 | PUT | `/api/v1/leads/{id}/tags` | `CRM_Lead_Tag` | `[LW]` setTags | 200 | `[LC]:479-486` |
| 32 | DELETE | `/api/v1/leads/{id}/tags/{tagId}` | `CRM_Lead_Tag` | `[LW]` removeTag | 200 | `[LC]:488-496` |
| 33 | POST | `/api/v1/leads` | `CRM_Lead_Create` | `[LW]` createLead | **201** | `[LC]:507-517` |

- รวม **33 mapping** ใน `LeadController` · `POST /api/v1/leads/search` ถูกเลิกแล้ว (GET ครอบทุกเคส) (`[LC]:34`)
- หมายเหตุรูป path: งานแก้หลายตัวส่ง `leadId` ใน body ไม่ใช่ใน path (`/target-month`, `/amount`, `/assign`, `/materials`, `/schedules` ฯลฯ)
- `Authorization` เป็น `required=true` ที่ binding ใน: forward, return, contact-activities POST, close, close-step, assign, create (`[LC]:124, 187, 198, 411, 424, 438, 511`) → ไม่มี header = `MissingRequestHeaderException` → ตกไป handler ทั่วไป = **500** `(ยังไม่ยืนยัน — ไม่มี handler เฉพาะใน [GEH])`

---

## 5. Endpoint ฝั่งอ่าน

### 5.1 `GET /api/v1/leads` — รายการ / board (kanban) / สรุปสถานะ
**ผู้เรียก:** `@RequirePermission("CRM_Lead_View_Admin")` (`[LC]:37`) + กฎการมองเห็นส่วน 3.1 เมื่อมี token

**Request (query param → `LeadListReqDTO`, `@ModelAttribute`)** (`sm:model/dto/request/LeadListReqDTO.java:9-94`)

| param | ชนิด | ค่าเริ่ม | ความหมาย / ผล | อ้างอิง |
|---|---|---|---|---|
| `page` | int | 1 | หน้า (ไม่มีการตรวจ < 1) | `LeadListReqDTO.java:13` |
| `perPage` | int | 20 | ขนาดหน้า (ไม่มีเพดาน) | `:14` |
| `viewMode` | string | `board` | `board` → คืน `kanban[]` · ค่าอื่น (เช่น `list`) → คืน `leads{items,meta}` (ใช้ `equalsIgnoreCase("board")`) | `:21` · `[LR]:864-884` |
| `sortBy` | string | – | `txdate_desc`(ค่าเริ่ม) · `txdate_asc` · `id_asc` · `id_desc` · `status` · ค่าอื่น = ค่าเริ่ม | `[LR]:1710-1720` |
| `movementTypeId` | long | ตัวแรก | ไม่ส่ง → movement type แรกของ `LD` เรียง `code` (ดู 5.1.1) | `[LR]:824-830` |
| `activityGroupId` | long | กลุ่มแรก | ไม่ส่ง + ไม่ใช่ closed view + ไม่มี search → กลุ่ม (chip) แรก · `0` = **ทุกกลุ่ม** (1 แถวต่อ (lead, กลุ่ม)) | `[LR]:850-857` · `[LR]:1525-1528` |
| `activityStepId` | long | – | กรองขั้นตอนปัจจุบัน (ใช้ "load more" ต่อคอลัมน์ board) | `[LR]:1814-1826` |
| `showClosed` | bool | – | true = เฉพาะ `lead_status IN ('sold','success','lost')` + board 2 คอลัมน์ · อื่น = เฉพาะ `new/active/inactive` | `[LR]:1796-1801` |
| `dateFrom` / `dateTo` | string `yyyy-MM-dd` | – | `ll.txdate >= :dateFrom::date` / `ll.txdate <= :dateTo::date` · alias เก่า `startDate`/`endDate` | `[LR]:1899-1908` · `LeadListReqDTO.java:87-93` |
| `activeStatus` | string | – | "ระดับความสนใจ" รวม 2 คอลัมน์: `hot/warm/cold` → `lead_status='active' AND active_status=:v` · `success/sold/won` → `lead_status IN ('sold','success')` · `loss/lost` → `lead_status='lost'` · อื่น (`new/inactive/active`) → `lead_status=:v` (ตัวเล็ก) | `[LR]:1838-1855` |
| `saleGroupId` | long | – | `ll.salegroupid = :v` | `[LR]:1856-1859` |
| `salePersonId` | long | – | `ll.assign_toid = :v` | `[LR]:1860-1863` |
| `employeeId` | long | – | `ll.employeeid = :v` (ผู้รับผิดชอบ) | `[LR]:1864-1867` |
| `provinceId` | long | – | `EXISTS ggwdistrict pd WHERE pd.id = pp.current_districtid AND pd.ms_province_id = :v` | `[LR]:1870-1875` |
| `districtId` | long | – | `pp.current_districtid = :v` | `[LR]:1876-1879` |
| `leadStatus` | string | – | `sold`/`success` → `IN ('sold','success')` · อื่น `= :v` | `[LR]:1880-1889` |
| `tagIds` | List<long> | – | `?tagIds=1,2` หรือ `?tagIds=1&tagIds=2` · ติดอย่างน้อย 1 แท็ก (ANY) | `[LC]:31-33` · `[LR]:1891-1895` |
| `search` | string | – | ค้นหลายช่อง (5.1.3) | `[LR]:1753-1768` |
| `permUsername` | – | – | `@JsonIgnore` · server ตั้งจาก token เท่านั้น | `LeadListReqDTO.java:80-85` · `[LR]:811-815` |

**ขั้นตอน (getListing `[LR]:805-887`)**
1. มี `Authorization` → `tokenManagerService.getUserDetailByToken` → `req.permUsername = userName` (`[LR]:811-815`)
2. `hasSearch` = search ไม่ว่าง (`[LR]:821`)
3. ไม่ส่ง `movementTypeId` → `fetchFirstMovementTypeId()` (`[LR]:824-830`)
4. `result.id = movementTypeId` · `result.usesWorkflowStep = usesWorkflowStep(mvId)` · `result.wfStepSummary = fetchWfStepSummary(mvId, permUsername)` (`[LR]:834-841`)
5. `closedView = showClosed == TRUE` (`[LR]:846`)
6. default `activityGroupId` = id ของ chip แรก เมื่อ !closedView && !hasSearch && ไม่ส่ง && มี chip (`[LR]:850-857`)
7. `result.activityGroupId = req.activityGroupId` · `result.statusSummary = fetchStatusSummary(req)` (`[LR]:860-862`)
8. board → `kanban = closedView ? fetchClosedKanban : fetchKanban` · ไม่ใช่ board → list 1 ชุด + count (`[LR]:864-884`)

#### 5.1.1 Query ย่อย
**(ก) movement type เริ่มต้น** (`[LR]:1093-1109`)
```sql
SELECT a.id FROM movementtype a JOIN movementtypetxtypeitem b ON a.id = b.movementtypeid
WHERE b.is_createnew='Y' AND b.txtype='LD' AND a.removestatus<>'remove' AND a.usagestatus='release'
  AND a.ggwbranchid IN (:branchId, 0)
ORDER BY a.code LIMIT 1
```

**(ข) WF หรือไม่** (`[LR]:1117-1127`)
```sql
SELECT COUNT(*) FROM movementtyperulemovementtyperuleitem mtri
JOIN movementtyperule mtr ON mtr.id = mtri.movementtyperuleid AND mtr.txtypeto='WFS'
WHERE mtri.movementtypefromid = :movementTypeId      -- > 0 = WF
```

**(ค) chip กลุ่มขั้นตอน + จำนวน lead (`wfStepSummary`)** (`[LR]:1158-1241`)
```sql
WITH v AS MATERIALIZED (
  SELECT csi.activitygroupid, COUNT(DISTINCT csi.leadid) AS cnt
  FROM leadcurrentstepitem csi JOIN lead ll ON ll.id = csi.leadid
  WHERE ll.removestatus<>'remove' AND ll.lead_type='main_stream' AND ll.status NOT IN ('cancel')
    AND ll.lead_status IN ('new','active','inactive')
    [AND ll.movementtypeid = :movementTypeId]
    [AND <visibility scope ของ username — PermissionUtil.appendEmployeeScope>]
  GROUP BY csi.activitygroupid )
SELECT ag.id, ag.code, ag.name, ag.color_code, COALESCE(MAX(v.cnt),0) AS cnt
FROM workflowstepconfig c
JOIN workflowstepconfiggrouppipelineitem gp ON gp.workflowstepconfigid = c.id
JOIN activitygroup ag ON ag.id = gp.activitygroupid AND ag.removestatus<>'remove' AND ag.usagestatus='release'
LEFT JOIN v ON v.activitygroupid = ag.id
WHERE c.removestatus<>'remove' AND c.ggwbranchid IN (:branchId, 0) [AND c.movementtypeid = :movementTypeId]
GROUP BY ag.id, ag.code, ag.name, ag.color_code ORDER BY MIN(gp.orderno)
```
- กลุ่มที่ไม่มี lead ยังแสดง count = 0 · lead fork ที่อยู่หลายแถวในกลุ่มเดียวนับครั้งเดียว (`[LR]:1174-1175`)
- `MATERIALIZED` จำเป็นเพื่อความเร็ว (บันทึกในโค้ด 32.9s → 0.65–4.5s) (`[LR]:1168-1173`)

**(ง) สรุปสถานะ (`statusSummary`)** (`[LR]:1255-1357`)
- FROM/WHERE: `lead ll LEFT JOIN ggwprospect pp ON ll.prospectid = pp.id` + เงื่อนไขพื้น (removestatus/lead_type/status/prospectcode) + (มี movementTypeId) `EXISTS leadcurrentstepitem csi WHERE csi.leadid=ll.id AND csi.activitygroupid IN (กลุ่มของ config ของ movementtype)` (ไม่มี movementTypeId → แค่ EXISTS csi) + saleGroupId + salePersonId + province + district + scope สิทธิ์ + search + ช่วงวันที่
- **ไม่**กรอง: activityGroupId · activityStepId · showClosed · leadStatus · activeStatus · employeeId · tagIds (`[LR]:1289-1296`)
- สูตร (`[LR]:1259-1267`):

| ช่อง | สูตร |
|---|---|
| `total` | `COUNT(*)` |
| `new` | `lead_status='new'` |
| `success` | `lead_status IN ('sold','success')` |
| `lost` | `lead_status='lost'` |
| `inactive` | `lead_status='inactive'` |
| `active.total` | `lead_status='active'` |
| `active.hot/warm/cold` | `lead_status='active' AND active_status='hot'/'warm'/'cold'` |
- ⚠️ `allocate_new` และ `delivered` นับรวมใน `total` แต่ไม่มีช่องแยก (`[LR]:1259-1267`)

**(จ) FROM/WHERE ของรายการ (`buildLeadListFromWhere`)** (`[LR]:1772-1911`)
- `FROM lead ll LEFT JOIN ggwprospect pp ON ll.prospectid = pp.id`
- `activityGroupId = 0` → เพิ่ม `JOIN leadcurrentstepitem cs ON cs.leadid = ll.id AND cs.activitygroupid IN (<กลุ่มของ config ของ product ในบริษัท+ของกลาง ที่ release>)` (`[LR]:1781-1786` · `[LR]:1535-1550`)
- เงื่อนไขพื้นเสมอ: `ll.removestatus <> 'remove' AND ll.lead_type = 'main_stream' AND ll.status NOT IN ('cancel') AND ll.prospectcode <> ''` (`[LR]:1788-1791`) → **lead ประเภท `cross_sale` ไม่โผล่ในรายการ**
- กลุ่ม/ขั้นตอน: step ระบุ → `EXISTS csi WHERE csi.activitystepid = :step [AND csi.activitygroupid = :group]` · กลุ่มระบุ (>0) → `EXISTS csi WHERE csi.activitygroupid = :group` (`[LR]:1810-1831`)
- ตามด้วยตัวกรองในตาราง request ข้างบน + `appendSearchFilter` + ช่วงวันที่

**(ฉ) SELECT ของรายการ (`fetchLeadItems`)** (`[LR]:1359-1489`)
- คอลัมน์ lead: `id, txno, txdate, lead_status, active_status, prospectid/code/name, movementtype*, assign_to* (→ salePerson*), salegroup*, target_month, target_yearcode/name, lead_demand, amount`
- คอลัมน์ prospect: `customertel, phonecountry_code, attachfile (avatar), current_cityname, marketingchanelname, current_country*, current_district*, current_city*` (`[LR]:1427-1445`)
- `employee*` (ผู้รับผิดชอบ):
  - WF + เลือกกลุ่ม > 0 หรือ WF + กลุ่ม 0 → อ่าน `leadactivitystatusitem.assign_to*` ของแถวที่ `proceduregroupid = กลุ่ม` และ (WFS สถานะ `wait/wait_rework` หรือ ไม่มี WFS และเป็นแถวล่าสุดของ lead) เรียง `detailorderno DESC LIMIT 1` · ค่า 0/ไม่มี → fallback `lead.employee*` (`[LR]:1366-1392`)
  - นอกนั้น → `lead.employee*` (`[LR]:1393-1397`)
- `forward_status` = `CONCAT(activitygroupname,' - ',activitystepname)` ของ `leadcurrentstepitem` แถวแรกตาม `detailorderno` (กลุ่ม 0 → ของแถว `cs`) (`[LR]:1401-1412`)
- `activity_group_id/name` = จาก `leadcurrentstepitem` (กรองกลุ่มที่เลือกถ้า > 0) (`[LR]:1413-1424`)
- `last_updated_at` = `COALESCE(MAX(contactactivity.createtime WHERE ca.lead_txno = ll.txno), ll.createtime)` (`[LR]:1461-1467`)
- `tags` = `json_agg({id,code,name,colorCode}) ORDER BY detailorderno` จาก `leadtagitem` LEFT JOIN `ggwtag` (`[LR]:1468-1473`)
- `ORDER BY` ตาม sortBy (กลุ่ม 0 ต่อท้าย `, ll.id, cs.activitygroupid`) · `LIMIT :perPage OFFSET (page-1)*perPage` (`[LR]:1476-1481` · `[LR]:1726-1729`)
- count = `SELECT COUNT(*) <fromWhere>` (`[LR]:1731-1736`)
- accessors ต่อการ์ด = batch query 1 ชุดต่อหน้า/คอลัมน์ (กลุ่ม 0 = 1 query ต่อกลุ่มที่ต่างกันในหน้า) (`[LR]:1496-1519` · `[LR]:1558-1704`)

#### 5.1.2 Board (kanban)
- **ปกติ** (`fetchKanban` `[LR]:894-936`): คอลัมน์ = step ของ config (`workflowstepconfigsteppipelineitem` ของ movementtype · กรองกลุ่มถ้าระบุและไม่ใช่ 0 · กรอง step ถ้าส่ง `activityStepId`) เรียง `orderno` (`[LR]:1025-1057`) → ต่อคอลัมน์: clone request + `activityStepId = step` → list + count + meta (page/perPage เดียวกันทุกคอลัมน์)
- **ปิดแล้ว** (`showClosed=true`, `fetchClosedKanban` `[LR]:944-1009`): 2 คอลัมน์คงที่ `stepCode='success'` ชื่อ "ปิดการขายสำเร็จ" และ `stepCode='lost'` "ปิดการขายไม่สำเร็จ" · `stepId = null` · ไม่ผูกกลุ่ม/step · `amount` = ผลรวม `amount` ของ **รายการในหน้านั้น** (ไม่ใช่ทั้งหมด) (`[LR]:961-964`)
- ⚠️ lead fork (อยู่หลายกลุ่ม) แสดงการ์ดเดียวต่อคอลัมน์ตาม EXISTS — โค้ดบันทึกว่า board ยังไม่ได้ทำ "1 การ์ดต่อ 1 WFS active" (`[LR]:895-900`)

#### 5.1.3 ค้นหา (`search`)
`ILIKE '%<trim(search)>%'` บน (`[LR]:1754-1768`): `ll.txno` · `ll.prospectcode` · `ll.prospectname` · `ll.movementtypename` · `ll.salegroupname` · `ll.assign_toname` · `pp.customertel` · `pp.prospect_tel1` · `leadactivitystatusitem.procedurename/proceduregroupname` (ทุกแถวของ lead) · `leadtagitem.tagname` — ไม่ escape `%` `_`

#### 5.1.4 Response `result` (`LeadListingResDTO`)
| ช่อง | ชนิด | ความหมาย |
|---|---|---|
| `id` | long | movementTypeId ที่ใช้จริง |
| `activityGroupId` | long | กลุ่มที่ใช้จริง (อาจถูก default) |
| `usesWorkflowStep` | bool | WF หรือไม่ |
| `wfStepSummary[]` | `{id, code, name, colorCode, count}` | chip กลุ่ม |
| `statusSummary` | `{total, new, success, lost, inactive, active:{total,hot,warm,cold}}` | ช่อง `new` ใช้ `@JsonProperty("new")` |
| `leads` | `{items: LeadListItem[], meta}` | เฉพาะ viewMode ≠ board |
| `kanban[]` | `{stepId, stepCode, stepName, amount, items[], meta}` | เฉพาะ board · `amount` มีเฉพาะ closed view |
(`sm:model/dto/response/LeadListingResDTO.java:13-93`)

`LeadListItem` (`sm:model/dto/response/LeadListItemResDTO.java:10-112`, map ที่ `[LR]:1933-2003`): `id, txNo, txDate (string ดิบจาก DB), leadStatus, activeStatus, prospectId/Code/Name, prospectTel, phoneCountryCode, prospectAvatar (เติม domain), currentCityName, currentCountry{Id,Code,Name}, currentCountry, currentDistrict{Id,Code,Name}, currentDistrict, currentCity{Id,Code}, currentCity, marketingChanelName, movementType{Id,Code,Name}, employee{Id,Code,Name}, salePerson{Id,Code,Name}, unassigned, saleGroup{Id,Code,Name}, targetMonth, targetYearCode, targetYearName, forwardStatus, activityGroupId, activityGroupName, leadDemand, lastUpdatedAt, amount, tags[], assigneeAvatars (ว่างเสมอ), accessors[]`
- `unassigned = salePersonId == null || salePersonId == 0` (`[LR]:1970-1971`)
- `amount` null → `0` (`[LR]:1997-1999`)
- `assigneeAvatars` = `[]` คงที่ (dummy) (`[LR]:2000-2001`)

**Errors:** token เสีย → ขึ้นกับ `tokenManagerService` `(ยังไม่ยืนยัน)` · page < 1 → OFFSET ติดลบ → DB error → 500 `(ยังไม่ยืนยัน)` · query เกิน statement timeout → 503 (`[GEH]:162-174`)
**Side effect:** ไม่มี (อ่านอย่างเดียว) · log `INFO` SQL ของ wfStepSummary ทุกครั้ง (`[LR]:1226`)

### 5.2 `GET /api/v1/leads/{id}` — รายละเอียด lead
**ผู้เรียก:** `CRM_Lead_View_Admin` (`[LC]:50`) · ⚠️ **ไม่เช็คกฎการมองเห็นรายคน** — เช็คแค่บริษัท (`[LR]:2050-2053` คอมเมนต์ "สิทธิ์ระดับผู้รับผิดชอบยังไม่ได้เช็คในหน้า detail")

**Request:** path `id` (long ≥ 1 ไม่งั้น 400 "LeadId must be greater than or equal to 1" `[LC]:61-63`) · query `activityGroupId` (long, optional) · header `Authorization` (optional — ใช้คำนวณ `permissions`)

**ขั้นตอน** (`[LR]:368-462` + `[LF]:69-76`)
1. `fetchMainLeadInfo` — SELECT lead + prospect + saleperson ของ lead, `WHERE ll.id = :leadId AND ll.ggwbranchid = :permBranch` (`[LR]:2012-2122`) · ไม่เจอ → 400 "ไม่พบ lead: <id>" (`[LR]:377-379`)
2. จำ `headerEmployeeId = lead.employeeid` ไว้ก่อนถูกทับ (`[LR]:380-385`)
3. มี txno → `materialList` (`[LR]:2124-2139`) · `contactHistoryList` (`[LR]:2159-2256`) · `appointmentList` + `taskList` (`[LR]:2435-2515`)
4. `tagList = getLeadTags(leadId)` (`[LR]:393`)
5. `active = fetchActiveSteps(leadId)` (`[LR]:2525-2561`)
6. ไม่ส่ง `activityGroupId` และ active มี > 1 กลุ่ม (distinct `procedureGroupId > 0`) → 400 "ต้องระบุ activityGroupId — lead นี้มีหลายกลุ่มขั้นตอนที่ทำงานอยู่ (N กลุ่ม) …" (`[LR]:401-410`)
7. เลือก `currentStep`: ส่งกลุ่ม → แถวแรกของ active ที่กลุ่มตรง ไม่เจอ → active[0] หรือ `fetchLatestStep` · ไม่ส่ง → active[0] หรือ `fetchLatestStep` (`[LR]:416-425`)
8. `currentStep.assigneeId > 0` → **ทับ** `employee` ของ header ด้วยผู้รับผิดชอบของ step (`[LR]:429-435`)
9. `usesWorkflowStep` + `currentStep.canReturn` (`[LR]:437-447` · สูตรส่วน 8)
10. `accessors` ตามกลุ่ม (ส่งมา > 0 → กลุ่มนั้น · ไม่ส่ง → กลุ่มของ currentStep · non-WF → ระดับ lead) (`[LR]:451-455`)
11. `permissions = buildPermissions(...)` (`[LR]:476-506`)
12. facade: `prospectInfo` จาก `ProspectReadService.getByLeadId` (`sm:service/impl/ProspectReadServiceImpl.java:24-28`) map ด้วย `ProspectToProspectInfo.map` (`sm:mapper/ProspectToProspectInfo.java:14-85`) · ไม่พบ prospect → 400 "Data notfound prospect:<id>"
13. facade: `prospectInfo.firstContactDate = contactHistoryList[last].changeDate` (แถวเก่าสุด เพราะเรียง DESC) (`[LR]:738-747`)

**Query ย่อยหลัก**
- materials: `SELECT mat.id, mat.code, mat.name, llt.detailorderno FROM leadmaterialitem llt JOIN material mat ON llt.materialid = mat.id WHERE llt.leadid = :leadId ORDER BY llt.detailorderno` (`[LR]:2125-2129`)
- contact history (`[LR]:2164-2204`): `contactactivity ca` + `LEFT JOIN LATERAL` lai แถวแรกที่ `lai.cac_txno = ca.txno AND lai.leadid = :leadId` + `LEFT JOIN activitystep ast ON ast.id = ca.procedureid` · `WHERE ca.lead_txno = :txNo [AND ca.contact_from = :channel] ORDER BY ca.createtime DESC`
  - `employee{}` (ผู้รับผิดชอบ ณ ตอนนั้น) = `COALESCE(NULLIF(lai.assign_to*,0/''), NULLIF(ca.assign_to*,0/''), ca.saleperson*)` (`[LR]:2171-2173`)
  - `recorder{}` = `ca.createbycode/createbyname` (ว่าง → ใช้ค่า employee) (`[LR]:2240-2251`)
  - `sla` = `COALESCE(activitystep.sla, 0)` · `slaActual` คำนวณ (ส่วน 8) · `type` จาก `deriveActivityType` (ส่วน 8) · `fromOtherStep` (`[LR]:2179-2189`)
  - `changeDate` = `ca.createtime` รูป `yyyy-MM-dd'T'HH:mm:ss` · `workRecordDate` = `ca.work_record_date` รูปเดียวกัน (`[LR]:2208-2218`)
- schedules (`[LR]:2436-2466`): `FROM schedule s` + lateral fallback ชื่อกลุ่ม/ขั้นตอนจาก lai ล่าสุด · `WHERE s.lead_txno = :txNo AND s.status <> 'cancel' AND s.removestatus <> 'remove'` และตัดนัดหมาย `appointment_status IN ('success','cancel')` และงาน `task_status IN ('success','cancel')` · `ORDER BY appointment_date DESC, appointment_time DESC, id`
  - แยกตาม `schedule_type`: `appointment` → `appointmentList` · `task` → `taskList` (`[LR]:2476-2511`)
  - วันที่ format `yyyy-MM-dd` ด้วย `Locale.US` (กันปี พ.ศ.) (`[LR]:2473-2475`) · `allDay = all_day == 'Y'` · task `completed = task_status == 'success'` (`[LR]:2502`)
  - `workflowStepId` = id ของ WFS จาก `s.workflowstep` (เก็บเป็น txno) (`[LR]:2439-2442`)
- active steps (`[LR]:2537-2557`): `leadactivitystatusitem lai LEFT JOIN workflowstep wfs ON wfs.txno = lai.wfs_refdocno AND wfs.removestatus <> 'remove' WHERE lai.leadid = :leadId AND ((wfs มี AND wfs.status IN ('wait','wait_rework')) OR (ไม่มี wfs AND lai.detailorderno = MAX ของ lead)) ORDER BY lai.detailorderno DESC`
- latest step (`[LR]:2569-2582`): แถว lai ล่าสุด (สถานะ WFS ใดก็ได้)

**Response `result` (`LeadDetailResDTO`)** (`sm:model/dto/response/LeadDetailResDTO.java:8-258`)
| ช่อง | ชนิด | ที่มา |
|---|---|---|
| `id` | long | lead.id (ชื่อ field ใน Java = `Id`; ชื่อ JSON `(ยังไม่ยืนยัน)`) |
| `txNo` | string | lead.txno |
| `contactDate` | string | lead.txdate |
| `targetMonth` | string | lead.target_month |
| `targetYear` | int | `Integer.parseInt(lead.target_yearcode)` (ว่าง → 0) (`[LR]:2094-2097`) |
| `saleGroup` | `{id,code,name}` | lead.salegroup* |
| `employee` | `{id,code,name}` | lead.employee* หรือผู้รับผิดชอบของ currentStep |
| `salePerson` | `{id,code,name,attachFile}` | lead.assign_to* + `saleperson.attachfile` (เติม domain) |
| `accessors[]` | `{id,code,name,type,attachFile}` | ส่วน 5.4 |
| `activeStatus` / `leadStatus` | string | lead |
| `leadDemand` | string | lead.lead_demand |
| `amount` | decimal | lead.amount |
| `materialList[]` | `{id, detailOrderNo, code, name}` | leadmaterialitem+material |
| `appointmentList[]` | `{id, subject, detail, date, time, status, allDay, procedureGroupName, procedureName, workflowStepId, taskAssigneeId/Name/Code}` | schedule |
| `taskList[]` | `{id, date, time, subject, description, completed, status, allDay, procedureGroupName, procedureName, workflowStepId, taskAssigneeId/Name/Code}` | schedule |
| `contactHistoryList[]` | `LeadContactHistoryResDTO` | contactactivity |
| `tagList[]` | `{id,code,name,colorCode}` | leadtagitem+ggwtag |
| `usesWorkflowStep` | bool | |
| `currentStep` | `{wfsId, wfsTxNo, wfsStatus, workflowStepStatus, canReturn, parentRefDocNo, detailOrderNo, procedureGroupId/Code/Name, procedureId/Code/Name, assigneeId/Code/Name}` | lai + WFS |
| `prospect` | `{id,name,customerTel,phoneCountryCode,contactDate,currentDistrictName,currentCityName,currentCountry*,currentDistrict*,currentCity*,attachFile,salePerson*,employee*,procedureGroup*}` | ggwprospect |
| `permissions` | `{canAddContactActivity}` | ส่วน 3.3 · ไม่มี token = false |
| `prospectInfo` | `ProspectInfoResDTO` (customerCode, customerType, fullName, createBy = `salePersonCode + " " + salePersonName`, contactInfo{mobile1-3, phone1-3, instagram, email, lineId, facebook, fax, x}, personalInfo{age, occupation, birthDate, officeAddress, officePhone, officeContactName}, addressInfo{currentAddress, documentAddress}, firstContactDate …) | `sm:mapper/ProspectToProspectInfo.java:14-85` |

**Errors:** id < 1 → 400 · ไม่พบ/คนละบริษัท → 400 · fork ไม่ระบุกลุ่ม → 400 · ไม่พบ prospect → 400 · `target_yearcode` ไม่ใช่ตัวเลข → `NumberFormatException` → 500 `(ยังไม่ยืนยัน)`
**Side effect:** ไม่มี

### 5.3 `GET /api/v1/leads/{id}/contact-history` — ประวัติการติดต่อแบบ SLA (กลุ่ม → ขั้นตอน → รายการ)
**ผู้เรียก:** `CRM_ContactActivity_View` (`[LC]:73`) · เช็คบริษัทผ่าน `resolveLeadMovementType` (`findByIdForCurrentBranch`) (`[LR]:238-242`) · ไม่เช็คการมองเห็นรายคน
**Request:** path `id` ≥ 1 · query (`ContactHistoryFilterReqDTO`): `procedureGroupId`, `procedureId`, `employeeId` (ว่าง/0 = ไม่กรอง), `channels` (CSV; ว่าง/`all`/`ทั้งหมด` = ไม่กรอง; `manual` = `note`) (`sm:model/dto/request/ContactHistoryFilterReqDTO.java:10-27`)
**ขั้นตอน** (`[LR]:771-799`)
1. ดึงประวัติทั้งหมด (เหมือน 5.2) → `all`
2. `groups = buildSlaGroups(leadId, all)` (สูตรส่วน 8.3) (`[LR]:2284-2433`)
3. กรองด้วย `ContactHistoryFilterUtil.apply` (`sm:util/ContactHistoryFilterUtil.java:24-61`) — ถ้าผลน้อยกว่าทั้งหมด → ลบรายการที่ไม่ผ่านออกจาก step, ลบ step ว่าง, ลบกลุ่มว่าง · **ยอด SLA ยังคิดจากข้อมูลเต็ม** (`[LR]:781-794`)

**Response:** `{groups: [{procedureGroupId, procedureGroupCode, procedureGroupName, sla, slaActual, steps: [{procedureId, procedureCode, procedureName, sla, slaActual, startDate, employee{}, status ('pending'|'done'|'current'), wfsId, wfsStatus, items: [LeadContactHistory...]}]}]}` (`sm:model/dto/response/LeadContactHistoryListResDTO.java:20-77`)
- ส่งเฉพาะ step ที่มีรายการแล้ว · กลุ่มไม่มี step เหลือ = ไม่ส่ง (`[LR]:2415-2431`)
- lead ไม่มี config (non-WF ที่ไม่มีกลุ่ม) → `groups = []` (`[LR]:2283`)
**Errors:** id < 1 → 400 · ไม่พบ/คนละบริษัท → 400 "Data notfound lead:<id>"

### 5.4 `GET /api/v1/leads/{id}/accessors` — ผู้มีสิทธิ์เข้าถึง lead
**ผู้เรียก:** `CRM_Lead_View_Admin` (`[LC]:89`) · `getById` เช็คบริษัท (`[LR]:725`)
**Request:** `page` (ค่าเริ่ม 1) · `perPage` (20) · `searchText` · `all` (false) (`[LC]:92-96`)
**ขั้นตอน**
1. `getAccessors` → `usesWorkflowStep` → `fetchAccessors(leadId, isWf)` ระดับ lead (ไม่ผูกกลุ่ม) (`[LR]:722-736`)
2. facade กรอง `searchText` (lowercase contains ใน name หรือ code) (`[LF]:82-88`)
3. `all=true` → คืนทั้งหมด · ไม่งั้น `size = perPage ≤ 0 ? 20 : perPage`; `from = min(max(1,page)-1, MAX/size) * size`; ตัดช่วง `[from, from+size)` (`[LF]:89-97`)
4. controller ทำ meta: `page = all?1:page`, `perPage = all?total:perPage`, `total`, `totalPages = all?1:ceil(total/perPage)` (`[LC]:104-111`)

**query ผู้มีสิทธิ์ (ระดับ lead)** (`[LR]:582-640`) — UNION ALL แล้ว GROUP BY `code,name`, `type` = priority ต่ำสุด:
| priority | type | แหล่ง |
|---|---|---|
| 1 | `responsible` | `lead.employeeid` · + WF: WFS active (`wait/wait_rework`, employeeid > 0) · + non-WF: `leadresponsibleitem.res_employee*` |
| 2 | `salesperson` | `saleperson` ที่ `id = lead.assign_toid` → employee |
| 3 | `supervisor` | R4 direct (`lead_employee_access.employee_id`, ตำแหน่งในบริษัท lead) + R4b หัวหน้า (ancestor ใน `position_closure` depth > 0, ตำแหน่งหัวหน้าในบริษัท) |
- กรองบริษัทของพนักงาน: ต้องมีแถว `employeeemployeetradingbranchitem` ของบริษัทนี้ **หรือ** ไม่มีแถวสังกัดเลย (fail-open ชั่วคราว) (`[LR]:89-112`)
- `attachFile` = `employeeemployee.attachfile` (join ด้วย code) เติม domain (`[LR]:638` · `[LR]:654`)
- เรียง `MIN(type_priority), code`
- แบบผูกกลุ่ม (ใช้ใน detail/board WF): responsible = handler WFS active ของกลุ่ม (ผ่าน `workflowstepactivitystatusitem.proceduregroupid`) · supervisor = ancestor ของตำแหน่ง handler นั้น · ไม่มี R4 direct (`[LR]:535-581`)
- `crm.accessors.branch-audit=true` → ยิง query เพิ่มเพื่อ log คนที่ถูกตัดด้วยบริษัท (`[LR]:122-127` · `[LR]:642-647`)

**Response:** `result = Accessor[]` + `meta`

### 5.5 `GET /api/v1/leads/{id}/activity-groups` — กลุ่มขั้นตอนของ lead
**ผู้เรียก:** `CRM_Lead_View_Admin` · `getById` เช็คบริษัท (`[LR]:187`)
**SQL** (`[LR]:191-198`):
```sql
SELECT gp.activitygroupid AS id, gp.activitygroupcode AS code, gp.activitygroupname AS name
FROM workflowstepconfiggrouppipelineitem gp
JOIN workflowstepconfig c ON c.id = gp.workflowstepconfigid
JOIN activitygroup ag ON ag.id = gp.activitygroupid AND ag.removestatus<>'remove' AND ag.usagestatus='release'
WHERE c.removestatus<>'remove' AND c.movementtypeid = :mvId AND gp.activitygroupid <> 0
ORDER BY gp.orderno
```
- ⚠️ ไม่กรอง `c.ggwbranchid` (ต่างจาก chip ของ listing) → movement type ของกลางที่มี config หลายบริษัทอาจได้กลุ่มซ้ำ/ข้ามบริษัท `(ยังไม่ยืนยันกับข้อมูลจริง)`
**Response:** `[{id, code, name}]`

### 5.6 `GET /api/v1/leads/{id}/activity-steps?activityGroupId=` — ขั้นตอนของ lead
**ผู้เรียก:** `CRM_Lead_View_Admin` · `getById` (`[LR]:218`)
**SQL** (`[LR]:220-232`): `SELECT sp.activitystepid, sp.activitystepcode, sp.activitystepname FROM workflowstepconfigsteppipelineitem sp JOIN workflowstepconfig c ON c.id = sp.workflowstepconfigid WHERE c.removestatus<>'remove' AND c.movementtypeid=:mvId AND sp.activitystepid<>0 [AND sp.activitygroupid=:gid] ORDER BY sp.orderno`
- id ที่ได้ = `procedureId` ที่ใช้ตอน `POST /{id}/contact-activities` (`[LC]:166-167`)
**Response:** `[{id, code, name}]` (ไม่มี orderNo)

### 5.7 `GET /api/v1/leads/{id}/forward-groups?currentActivityGroupId=` — กลุ่มปลายทางของการส่งต่อ
**ผู้เรียก:** `CRM_Lead_Forward` (`[LC]:219`) · `findByIdForCurrentBranch` ไม่เจอ → 400 (`[LR]:258-259`)
**กติกา** (`[LR]:251-317`)
- WF lead + ไม่ส่ง/≤0 `currentActivityGroupId` → 400 "ต้องระบุ currentActivityGroupId …" (`[LR]:263-266`)
- SQL ฐาน = กลุ่มของ config (เหมือน 5.5) + `gp.orderno`
- ส่งกลุ่มปัจจุบัน → เพิ่ม:
  - `gp.orderno >= orderno ของกลุ่มปัจจุบัน` (ย้อนหลังไม่ได้ · กลุ่มขนาน orderno เท่ากันยังได้) (`[LR]:284-289`)
  - ตัด "fork sibling": กลุ่มที่มี WFS active (`wait/wait_rework`) ซึ่ง `parent_refdocno` เดียวกับ WFS active ล่าสุดของกลุ่มปัจจุบัน — **ยกเว้นกลุ่มปัจจุบันติดมาเสมอ** (`[LR]:290-313`)
- non-WF → config ไม่มีกลุ่ม → `[]` (`[LC]:215-216`)
**Response:** `[{id, code, name, orderNo}]` (`OrderedSimpleResDTO`; orderNo ซ้ำ = ขนาน) (`[LR]:336-345`)

### 5.8 `GET /api/v1/leads/{id}/forward-steps?activityGroupId=` — ขั้นตอนปลายทาง
**ผู้เรียก:** `CRM_Lead_Forward` · `activityGroupId` บังคับ (`@RequestParam` + ≤0 → 400 "ต้องระบุ activityGroupId") (`[LR]:2698-2700`)
**กติกา** (`[LR]:2695-2731`)
1. lead มี txno และมี WFS `status='wait'` ที่ item ล่าสุดอยู่กลุ่มนี้ → คืน **step ปัจจุบันของกลุ่มนั้นตัวเดียว** `[{id, code, name, activityGroupId}]` (convergence ต้องใช้ step เดิม) (`[LR]:2707-2727`)
2. ไม่งั้น → step ทั้งหมดของกลุ่มใน config พร้อม `orderNo` (`[LR]:2729-2730`)
- ⚠️ รูป response ต่างกัน 2 เส้น (มี `activityGroupId` แต่ไม่มี `orderNo` vs มี `orderNo` แต่ไม่มี `activityGroupId`) (`[LC]:290-293`)

### 5.9 `GET /api/v1/leads/{id}/forward-employees?activityGroupId=&currentActivityGroupId=` — ผู้รับงานปลายทาง
**ผู้เรียก:** `CRM_Lead_Forward` · `activityGroupId` บังคับ (≤0 → 400) · lead ต้องอยู่บริษัทนี้ (`[LR]:2736-2740`)
**กติกา** (`[LR]:2733-2802`)
1. ตัดสิน "ส่งในกลุ่มเดิม" (`sameGroup`): ส่ง `currentActivityGroupId > 0` → `== activityGroupId` · ไม่ส่ง → lead มีกลุ่มค้าง (WFS `wait/wait_rework`) กลุ่มเดียวและตรงกับปลายทาง (`[LR]:2753-2763` · `[LR]:2821-2844`)
2. `sameGroup` → รายชื่อพนักงานตามตำแหน่งของกลุ่ม (`MasterReadService.getEmployeesByActivityGroup`) (`[LR]:2767-2772` · `[LR]:2857-2868`)
3. ข้ามกลุ่ม: WFS ล่าสุดของ lead ที่ item ล่าสุดอยู่กลุ่มปลายทาง สถานะ `wait` และ `employeeid > 0` → คืน **คนเดิมคนเดียว** (`[LR]:2778-2799`)
4. ไม่งั้น → รายชื่อตามตำแหน่งของกลุ่ม (`[LR]:2800-2801`)
**Response:** `[{id (employee id), code, name, activityGroupId}]` · กลุ่มยังไม่ตั้งตำแหน่ง → `[]`

### 5.10 `GET /api/v1/leads/{id}/return-groups?currentActivityGroupId=` — สายที่ส่งกลับได้
**ผู้เรียก:** `CRM_Lead_WorkflowStep_Rework` (`[LC]:238`)
**กติกา** (`[LR]:2629-2693`)
1. `SELECT txno, txtype, movementtypeid, lead_status FROM lead WHERE id = :leadId` — ไม่เจอ → 400 "Lead not found id:<id>" · ⚠️ **ไม่กรองบริษัท** (`[LR]:2633-2639`)
2. non-WF → `[]` (`[LR]:2647-2649`)
3. WF + ไม่ส่งกลุ่ม → 400 "ต้องระบุ currentActivityGroupId …" (`[LR]:2651-2654`)
4. วน `fetchActiveSteps`: ข้ามแถวคนละกลุ่ม · ข้ามที่ `computeCanReturn` = false · dedupe ด้วย `wfsId` (`[LR]:2664-2676`)
5. ต่อแถว: `returnTo*` = employee ของ WFS แม่ (`parent_refdocno`) (`[LR]:2920-2936`) · `returnDestinations[]` = กลุ่มที่เคยส่งเข้ามา (`workflowstepactivitystatusitem.from_proceduregroupid NOT IN (0, กลุ่มตัวเอง) AND rework_status <> 2`) + WFS ล่าสุดของกลุ่มนั้น + employee (`[LR]:2876-2918`)
**Response:** `[{wfsId, wfsTxNo, activityGroupId/Code/Name, procedureId, procedureName, returnToId/Code/Name, returnDestinations:[{activityGroupId/Code/Name, wfsTxNo, returnToId/Code/Name}]}]` (`sm:model/dto/response/LeadReturnGroupResDTO.java:12-49`)

### 5.11 `GET /api/v1/leads/{id}/tags` — แท็กของ lead
**ผู้เรียก:** `CRM_Lead_View_Admin` · `getById` (`[LR]:161`)
**SQL** (`[LR]:162-166`): `SELECT li.tagid, li.tagcode, li.tagname, COALESCE(t.color_code,'') FROM leadtagitem li LEFT JOIN ggwtag t ON t.id = li.tagid WHERE li.leadid = :leadId ORDER BY li.detailorderno`
**Response:** `[{id, code, name, colorCode}]`

### 5.12 `GET /api/v1/leads/{leadId}/contact-activities/{caTxNo}` — contact activity รายตัว
**ผู้เรียก:** `CRM_ContactActivity_View` (`[LC]:132`) + ต้องระบุตัวผู้ใช้จาก token ได้ (ไม่ได้ → **403** "ไม่มีสิทธิ์ — ระบุตัวผู้ใช้จาก token ไม่ได้") (`sm:service/impl/ContactActivityReadServiceImpl.java:198-220`)
**ขั้นตอน** (`ContactActivityReadServiceImpl.java:162-196`)
1. lead ไม่ถูกลบ ในบริษัทนี้ (`findByIdAndRemoveStatusNotForCurrentBranch`) และผู้เรียก**มองเห็น** (`isLeadVisibleTo`) — ไม่ผ่าน = **404** "ไม่พบ contact activity txno: <caTxNo>" (`:227-234`)
2. `contactActivityRepository.findIdsOfLeadForCurrentBranch(caTxNo, lead.txno)` — ว่าง → 404 · หลายแถว → ใช้แถวแรก (id น้อยสุด) (`:168-173`)
3. `SELECT ca.txno, ca.contact_from, ca.content, ca.work_record_date, ca.createtime, ca.procedurename FROM contactactivity ca WHERE ca.id = :caId AND ca.removestatus <> 'remove' AND ca.ggwbranchid = :permBranch` (`:174-178`)
**Response:** `{caTxNo, channel, content, workRecordDate, createTime, procedureName}` (วันเวลารูป `yyyy-MM-dd'T'HH:mm:ss`)

---

## 6. Endpoint ฝั่งเขียน

### 6.0 กติการ่วมของงานเขียน
- **transaction:** ทุก method ใน `[LW]` มี `@Transactional` ของตัวเอง (`[LW]:153-1916` ฯลฯ) · facade ห่ออีกชั้นยกเว้น `addAccessors` / `updateContactActivityWorkRecordDate` (แต่ service มี `@Transactional` เอง `[LW]:641` · `[LW]:1427`)
- **"lead ปิดแล้ว = ดูอย่างเดียว"** `assertLeadOpen`: `lead_status ∈ {sold(success), lost}` → 400 "Lead ปิดแล้ว (<code>) — view only แก้ไขไม่ได้" (`[LW]:609-625`) · ใช้กับเกือบทุกงานเขียน ยกเว้น `addResponsible` และ `updateContactActivityWorkRecordDate` (ตั้งใจให้ทำได้หลังปิด `[LW]:654` · `[LW]:1422`)
- **ตัวเลขเอกสาร (txno)** `TransactionUtil.getTransactionNumber(type)` = `"<prefix>-<yyyy-MMdd-HHmmss>-<สุ่ม 1000..9999>"` (`sm:util/TransactionUtil.java:14-61`)

| type | prefix | ตัวอย่างรูป |
|---|---|---|
| `LD` (lead) | `LD:00` | `LD:00-2026-0101-093000-4821` |
| `WFS` | `WFS:00` | `WFS:00-…` |
| `CAC` (contact activity) | `CAC:M01` | `CAC:M01-…` |
| `SCD` (schedule) | `SCD:M00` | `SCD:M00-…` |
  - ⚠️ ไม่มีตัวกันซ้ำ (สุ่ม 4 หลักต่อวินาที) · ไม่มี unique constraint ที่เห็นในโค้ด · error → คืน `null` แล้ว log (`TransactionUtil.java:34-37`)
- **id ของแถว** `GenIdService.generateAndUpdateGenId(<table>)` = อ่าน `genid.lastid` ของ `genkey=<table>` +1 แล้ว merge ใน transaction ใหม่ (`REQUIRES_NEW`) · **ไม่ lock / ไม่มี @Version** → ชนกันได้ถ้าเรียกพร้อมกัน `(ยังไม่ยืนยันพฤติกรรมจริง)` · ไม่พบ key → 404 `system.notfound.genid.key.<table>` (`sm:service/impl/GenIdServiceImpl.java:26-37`)
- **ผู้ใช้ปัจจุบัน** จาก `tokenManagerService.getUserDetailByToken(authorization)` → `userId`, `userName` · บาง endpoint แปลงเป็น employee (code/name) ด้วย `resolveCurrentUser` (`[LW]:2840-2873` `(ยังไม่ได้อ่านเนื้อ)`)
- **ด่านระดับคน + `_Sup`** (หลัง `@RequirePermission`) — ตอบ 403 จริง **ไม่ขึ้นกับ `permission.enforce`**:

| งาน | ผ่านเมื่อ | ไม่ผ่าน | อ้างอิง |
|---|---|---|---|
| close | `isLeadResponsible` ∨ `CRM_Lead_Close_Sup` | 403 "ไม่มีสิทธิ์ปิดการขาย Lead นี้" | `[LW]:478-489` |
| close-step | `isStepResponsible(wfs.employeeid)` ∨ `CRM_Lead_WorkflowStep_Close_Sup` | 403 "ไม่มีสิทธิ์ปิดขั้นตอนนี้" | `[LW]:586-597` |
| assign · POST accessors | lead ยังไม่มีผู้รับผิดชอบ (`employeeid ≤ 0` และ `leadresponsibleitem` ว่าง) ∨ `isLeadResponsible` ∨ `CRM_Lead_Assign_Sup` | 403 | `[LW]:854-872` · `[LW]:658-684` |
| add CA · PATCH CA | `canAddContactActivity` ∨ (`isLeadVisibleTo` ∧ `CRM_ContactActivity_Create_Sup`) | add: **400** · PATCH: 404 (มองไม่เห็น) / 403 (ไม่มี _Sup) | `[LW]:1751-1773` · `[LW]:1437-1451` |
| add schedule | WF: `isStepResponsible` · non-WF: `isLeadResponsible` · ∨ (`isLeadVisibleTo` ∧ `CRM_Schedule_Create_Sup`) | **400** | `[LW]:356-410` |
| forward | WF: `isStepResponsible(WFS ต้นทาง)` · non-WF: `isLeadResponsible` · ∨ `CRM_Lead_Assign_Sup` | 403 "ไม่มีสิทธิ์โอนสิทธิ์ Lead นี้" | `[LW]:1959-1967` · `[LW]:3186-3194` |
| return | `isStepResponsible(WFS ต้นทาง)` ∨ `CRM_Lead_WorkflowStep_Rework_Sup` | 403 | `[LW]:2430-2438` |

### 6.1 `PATCH /api/v1/leads/target-month` — เดือนเป้าหมาย
- **ผู้เรียก:** `CRM_Lead_Edit` (`[LC]:334`)
- **Body (`LeadChangFiscalMonthReqDTO`):** `leadId` long `@NotNull @Positive` · `month` int `@Positive` (`sm:model/dto/request/LeadChangFiscalMonthReqDTO.java`)
- **ขั้นตอน** (`[LW]:153-160`): `findByIdForCurrentBranch` ไม่เจอ → 400 "Lead not found" → `assertLeadOpen` → `lead.target_month = toEnum(TargetMonth, String.valueOf(month))` → JPA dirty-check บันทึกตอน commit
- ⚠️ ค่าเกิน 12 → `toEnum` ได้ค่าอะไร `(ยังไม่ยืนยัน — ไม่ได้อ่าน MapperUtil.toEnum)` · ไม่มีค่า "N/A" ทางนี้ (month ต้อง ≥ 1)
- **Response:** 200 `result` ไม่มี (null) · **Side effect:** UPDATE `lead.target_month` · ไม่มีประวัติ/CA

### 6.2 `PATCH /api/v1/leads/target-year` — ปีงบเป้าหมาย
- **ผู้เรียก:** `CRM_Lead_Edit` (`[LC]:343`)
- **Body:** `leadId` long · `yearCode` string `@NotBlank`
- **ขั้นตอน** (`[LW]:162-180`): `fiscalYearRepository.findViewByCode(yearCode)` (projection id/code/name จาก `ggwfiscalyears`) ไม่เจอ → 400 "Year Not found" → lead ในบริษัท ไม่เจอ → 400 "Lead Not found" → `assertLeadOpen` → set `target_yearid/code/name` → save
- master: ปีงบ = `ggwfiscalyears` (ไม่กรองบริษัทใน finder `(ยังไม่ยืนยัน)`)
- **Response:** 200 · **Side effect:** UPDATE `lead.target_year*`

### 6.3 `PATCH /api/v1/leads/demand` — ความต้องการ
- **ผู้เรียก:** `CRM_Lead_Edit` (`[LC]:352`) · **Body:** `leadId` · `demand` `@NotBlank` (ไม่มีเพดานความยาวใน DTO)
- **ขั้นตอน** (`[LW]:182-190`): lead ไม่ถูกลบในบริษัท ไม่เจอ → 400 "Lead Not found" → `assertLeadOpen` → `lead_demand = demand` → save

### 6.4 `PATCH /api/v1/leads/active-status` — ระดับความสนใจ / สถานะ
- **ผู้เรียก:** `CRM_Lead_Edit` (`[LC]:362`) · **Body:** `leadId` · `activeStatus` `@NotBlank`
- **ขั้นตอน** (`[LW]:192-224`) — dropdown เดียวคุมได้ 2 แกน:

| ค่าที่ส่ง (ไม่สนตัวพิมพ์) | ผล |
|---|---|
| `hot` / `warm` / `cold` | `active_status = ค่านั้น` **และ** `lead_status = active` |
| `new` / `inactive` | `lead_status = ค่านั้น` (`active_status` ไม่เปลี่ยน) |
| อื่น (รวม `sold`, `lost`, `active`) | 400 "invalid status: <v> (expected hot\|warm\|cold \| new\|inactive)" |
- ปิดการขายต้องผ่าน `POST /{id}/close` เท่านั้น (`[LW]:203-204`)
- **Side effect:** UPDATE `lead.active_status` / `lead.lead_status` + log INFO

### 6.5 `PATCH /api/v1/leads/amount` — มูลค่า
- **ผู้เรียก:** `CRM_Lead_Edit` (`[LC]:372`) · **Body:** `leadId` `@NotNull` · `amount` BigDecimal `@NotNull @PositiveOrZero`
- **ขั้นตอน** (`[LW]:226-235`): lead ไม่ถูกลบในบริษัท → `assertLeadOpen` → `lead.amount = amount` (ไม่ปัดเศษ · scale ตามคอลัมน์ `(ยังไม่ยืนยันชนิดคอลัมน์)`) → save
- ไม่มีสกุลเงิน · ไม่คำนวณจากสินค้า (amount กรอกเอง)

### 6.6 `POST /api/v1/leads/materials` — เพิ่มสินค้า/วัสดุ
- **ผู้เรียก:** `CRM_Lead_AddItem` (`[LC]:385`) · **Body (`MaterialReqDTO`):** `leadId` · `materialId` `@Positive`
- **ขั้นตอน** (`[LW]:432-454`)
  1. `materialRepository.findById(materialId)` ไม่เจอ → 400 "Data notfount materialId:<id>" · ⚠️ **ไม่กรองบริษัท/สถานะของ material**
  2. `leadReadService.getById(leadId)` (บริษัท) → `assertLeadOpen`
  3. `detailorderno = COALESCE(MAX(detailorderno),0) + 100` ของ lead (`LeadMaterialRepository.findMaxDetailOrderNoByLeadId`)
  4. INSERT `leadmaterialitem (leadid, detailorderno, materialid, materialcode, materialname, remark='')`
- ไม่กันสินค้าซ้ำ (เพิ่มตัวเดิมได้หลายแถว) · ไม่มีจำนวน/ราคา
- **Response:** 201 `created`, result null · master: `material`

### 6.7 `DELETE /api/v1/leads/materials` — ลบสินค้า (body)
- **ผู้เรียก:** `CRM_Lead_AddItem` (`[LC]:394`) · **Body (`MaterialDeleteReqDTO`):** `leadId` · `detailOrderNo` int `@Positive`
- **ขั้นตอน** (`[LW]:456-469`): `assertLeadOpen(leadId)` (lead ไม่ถูกลบในบริษัท ไม่เจอ → 400 "Lead not found id:") → หา PK `(leadId, detailOrderNo)` ไม่เจอ → 400 "Data notfound LeadMaterial for Lead: x at Order: y" → **DELETE จริง**
- **Response:** 204 ไม่มี body

### 6.8 `POST /api/v1/leads/{id}/tags` — เพิ่มแท็ก (หา-หรือ-สร้าง)
- **ผู้เรียก:** `CRM_Lead_Tag` (`[LC]:470`) · **Body (`AddTagReqDTO`):** `tagName` `@NotBlank`
- **ขั้นตอน** (`[LW]:1040-1084`)
  1. lead ในบริษัท ไม่เจอ → 400 · `assertLeadOpen`
  2. `name = trim(tagName)` ว่าง → 400 "tagName is required"
  3. `tagRepository.findActiveByName(name)` (ไม่สนตัวพิมพ์ ตามคอมเมนต์) → ไม่มี → **สร้าง master tag ใหม่** ใน `ggwtag`: `id = genId(ggwtag)`, `code = "TAG-" + id`, `name`, `usagestatus='release'`, `removestatus='use'`, `color_code='#9CA3AF'`, `status=''` · ⚠️ tag ไม่ผูกบริษัทในโค้ดนี้ `(ยังไม่ยืนยันว่า entity มี ggwbranchid)`
  4. lead ยังไม่มีแท็กนี้ → INSERT `leadtagitem (leadid, detailorderno = max+100, tagid, tagcode, tagname)` · มีแล้ว = ไม่ทำ (idempotent)
- **Response:** 201 `{id, code, name, colorCode}`

### 6.9 `PUT /api/v1/leads/{id}/tags` — แทนที่ชุดแท็ก
- **ผู้เรียก:** `CRM_Lead_Tag` (`[LC]:480`) · **Body (`SetTagsReqDTO`):** `tagIds` List<long> (ค่าเริ่ม `[]`)
- **ขั้นตอน** (`[LW]:1094-1133`): lead ในบริษัท → `assertLeadOpen` → **DELETE ทุกแถว** `leadtagitem` ของ lead → วน `tagIds` (dedupe คงลำดับ) ข้าม id ≤ 0 / ไม่พบ / `removestatus='remove'` → INSERT `detailorderno = 100, 200, …`
- ⚠️ ไม่ตรวจว่า tag เป็นของบริษัทนี้ · id ที่ใช้ไม่ได้ถูก**ข้ามเงียบ** (ไม่ error)
- **Response:** 200 `[{id, code, name, colorCode}]` (เฉพาะที่ใส่สำเร็จ) · `tagIds` ว่าง = ล้างแท็กทั้งหมด คืน `[]`

### 6.10 `DELETE /api/v1/leads/{id}/tags/{tagId}` — เอาแท็กออก
- **ผู้เรียก:** `CRM_Lead_Tag` (`[LC]:489`)
- **ขั้นตอน** (`[LW]:1086-1092`): `assertLeadOpen(leadId)` → `DELETE FROM leadtagitem WHERE leadid=? AND tagid=?` (ไม่มีแถว = ไม่ error)
- **Response:** 200 (ไม่ใช่ 204)

### 6.11 `POST /api/v1/leads/{id}/close` — ปิดการขาย (won / lost)
- **ผู้เรียก:** `CRM_Lead_Close` (`[LC]:407`) + ด่านคน (6.0) · `Authorization` บังคับ
- **Body (`CloseLeadReqDTO`):** `outcome` `@NotBlank` — `sold`/`won`/`success` = ชนะ · `lost` = แพ้ · อื่น → 400 "invalid outcome: … (expected sold|lost)" (`[LW]:627-638`)
- **ขั้นตอน** (`[LW]:472-564`)
  1. lead ในบริษัท ไม่เจอ → 400 "Data notfound leadId:<id>"
  2. ด่านคน → 403
  3. `lead_status ∈ {sold, lost}` → 400 "Lead already closed: <code>"
  4. นับ WFS ของ lead (`flow_refdocno = lead.txno AND flow_refdoctype = lead.txtype AND removestatus <> 'remove'`) ที่ `status ∈ crm.lead.close.blocking-statuses` (ค่าเริ่ม `wait`) → **> 1 ใบ** → 400 "ปิดโอกาสขายไม่ได้ ยังมีขั้นตอนที่รอดำเนินการค้างอยู่ N รายการ ต้องปิดให้เหลือไม่เกิน 1 รายการก่อน" (`_Sup` ข้ามกฎนี้ไม่ได้) (`[LW]:498-522`)
  5. `lead.status = success` · `lead.lead_status = sold (won) / lost` (`[LW]:527-530`)
  6. **cascade ทุก WFS** ของ lead (ไม่ถูกลบ ทุกสถานะ): `status = success` · `workflowstep_status = sold / lost` (`[LW]:542-548`)
  7. `syncCurrentStepItems` → ไม่มี WFS active → ลบ `leadcurrentstepitem` ของ lead จนเหลือ 0 (`[LW]:551`)
  8. มี WFS อย่างน้อย 1 → `rebuildResponsibleFromActiveWfs` → ล้าง `leadresponsibleitem` เหลือ 0 (non-WF ไม่แตะ) (`[LW]:557-559`)
- **ทั้งหมดใน transaction เดียว** (ล้มที่ใดก็ rollback) (`[LW]:535-536`)
- **Response:** 200 · **Side effect:** UPDATE `lead`, `workflowstep` (หลายแถว), DELETE/INSERT `leadcurrentstepitem`, `leadresponsibleitem` · **ไม่สร้าง contact activity** · ไม่มี noti

### 6.12 `POST /api/v1/leads/{id}/close-step` — ปิดแก้ไขกลุ่มขั้นตอน (WF เท่านั้น)
- **ผู้เรียก:** `CRM_Lead_WorkflowStep_Close` (`[LC]:420`) + ด่านคน · `Authorization` บังคับ
- **Body (`CloseStepReqDTO`):** `wfsId` long `@NotNull @Positive` · `remark` string (ไม่ถูกใช้ในโค้ดนี้)
- **ขั้นตอน** (`[LW]:566-607`)
  1. lead ในบริษัท → `assertLeadOpen`
  2. `workflowStepRepository.findById(wfsId)` ไม่เจอ → 400 "ไม่พบ WFS doc id:<id>"
  3. WFS ต้องผูก lead นี้ (`flow_refdocno == lead.txno && flow_refdoctype == lead.txtype`) ไม่งั้น 400
  4. ด่านคน → 403
  5. `workflowstep_status == inactive` แล้ว → 400 "กลุ่มขั้นตอนนี้ถูกปิดแล้ว"
  6. `workflowstep_status = inactive` → save
- ผล: WFS ยัง `status` เดิม (ยังเป็น currentStep) แต่**เพิ่ม CA / schedule บน WFS นั้นไม่ได้** (`[LW]:1670-1673` · `[LW]:352-355`) · ไม่มีทาง "เปิดใหม่" ใน controller นี้ `(ยังไม่ยืนยันว่าไม่มีที่อื่น)`

### 6.13 `PATCH /api/v1/leads/assign` — มอบหมายทีมขาย / พนักงานขาย / ผู้รับผิดชอบ
- **ผู้เรียก:** `CRM_Lead_Assign` (`[LC]:435`) + ด่านคน · `Authorization` บังคับ
- **Body (`AssignLeadReqDTO`):** `leadId` `@NotNull @Positive` · `saleGroupId` · `salePersonId` · `employeeId` · `wfsId` (ทุกตัว optional; ไม่ส่ง/0 = คงเดิม)
- **ขั้นตอน** (`[LW]:841-965`)
  1. lead ในบริษัท ไม่เจอ → 400 · ปิดแล้ว → 400 "Lead already closed — cannot assign: <code>"
  2. ด่านคน → 403 "ไม่มีสิทธิ์มอบหมายผู้รับผิดชอบ Lead นี้"
  3. `saleGroupId > 0` → `salegroup` findById (ไม่เจอ 400) → set `lead.salegroup*`
  4. `salePersonId > 0` → `saleperson` findById (ไม่เจอ 400) → set `lead.assign_to*`
  5. `employeeId > 0`:
     - lead มีผู้รับผิดชอบแล้วและ**ต่างคน** → 400 "เปลี่ยนผู้รับผิดชอบต้องผ่านการส่งต่อ (forward) — assign ตั้งผู้รับผิดชอบได้เฉพาะครั้งแรกที่ยังไม่มี" (`[LW]:893-901`)
     - `employeeemployee` findById (ไม่เจอ 400) → set `lead.employee*` → `grantLeadAccess` → `syncResponsibleItem(replace=false)` (INSERT `leadresponsibleitem` ถ้ายังไม่มี, `detailorderno = max+100`, แล้ว grant ทุกผู้รับผิดชอบ) (`[LW]:725-753`)
  6. save lead
  7. WF lead + มีการ assign อย่างน้อย 1 ช่อง → UPDATE WFS (ตัวที่ส่ง `wfsId` ต้องเป็นของ lead ไม่งั้น 400 · ไม่ส่ง = WFS active ล่าสุด `ORDER BY createtime DESC, id DESC`) ด้วยค่า `salegroup* / assign_to* / employee*` ของ lead (`[LW]:914-946`)
  8. `seedWf1OnAssignIfNeeded` — ถ้า lead ยังไม่มี lai เลย สร้างแถวขั้นตอนแรก (WF1) ตอนนี้ (`[LW]:950-959` · รายละเอียด 6.21.1)
  9. `syncProspectFromAssign` — เขียน `ggwprospect.sale_person*` (owner) และ `sale_group*` จาก lead (ข้ามถ้า code ว่าง / prospect คนละบริษัท / ไม่พบ — log แล้วไม่ล้ม) (`[LW]:967-1034`)
- **ไม่สร้าง CA** (`[LW]:964`) · **Response:** 200

### 6.14 `POST /api/v1/leads/{id}/accessors` — เพิ่มผู้มีสิทธิ์เข้าถึง (non-WF)
- **ผู้เรียก:** `CRM_Lead_Assign` (`[LC]:447`) + ด่านคน (ไม่มี token = 403)
- **Body (`AddAccessorReqDTO`):** `employeeIds` List<long> `@NotEmpty`
- **ขั้นตอน** (`[LW]:640-712`)
  1. ว่าง → 400 · id null/≤0 → 400 "employeeId ไม่ถูกต้อง" · dedupe
  2. lead ไม่ถูกลบในบริษัท ไม่เจอ → **404** "Data notfound leadId:" · **lead ปิดแล้วก็เพิ่มได้**
  3. ด่านคน → 403 "ไม่มีสิทธิ์เพิ่มผู้มีสิทธิ์เข้าถึง Lead นี้"
  4. WF lead → 400 "Lead แบบ Workflow เพิ่มผู้มีสิทธิ์เข้าถึงไม่ได้ (ใช้ส่งต่องาน/ขั้นตอนแทน)"
  5. ตรวจพนักงานทั้งชุดใน query เดียว: ไม่ถูกลบ + มีแถว `employeeemployeetradingbranchitem` ของบริษัท lead + ถือตำแหน่ง (`employeeemployeesubpositionitem` → `positionposition.ggwbranchid = บริษัท lead`) · ขาดตัวไหน → 400 "พนักงานไม่อยู่ในบริษัทของ Lead นี้หรือถูกลบแล้ว: [ids]" (`[LW]:690-708`)
  6. `grantLeadAccessForBranch` → INSERT/UPSERT `lead_employee_access` (เฉพาะตำแหน่งในบริษัท lead) (`[PU]:489-507`)
- เป็นสิทธิ์ "เห็น" (R4/R5) ไม่ใช่ผู้รับผิดชอบ · ไม่แตะ `leadresponsibleitem` · re-add = no-op
- **Response:** 201 result null

### 6.15 `POST /api/v1/leads/schedules` — เพิ่มนัดหมาย / งาน
- **ผู้เรียก:** `CRM_Schedule_Create` (`[LC]:310`) + ด่านคน · ไม่มี token → **401** "ต้องเข้าสู่ระบบก่อน (ไม่พบ token) …" (`[LW]:241-243`)
- **Body (`ScheduleReqDTO`):**

| ช่อง | ชนิด | บังคับ | ค่าเริ่ม / กติกา |
|---|---|---|---|
| `leadId` | long | `@Positive` | |
| `procedureGroupId` | long | บังคับเมื่อ lead มี WFS active | |
| `subject` | string | `@NotBlank` | → `schedule.topic` |
| `detail` | string | `@NotBlank` | → `schedule.detail` |
| `date` | string `yyyy-MM-dd` | – | วันนี้ (`ApplicationConfig.java:72-73`) |
| `time` | string `HH:mm` | – | เวลาปัจจุบัน (`ApplicationConfig.java:77-79`) |
| `type` | `APPOINTMENT` \| `TASK` | `@NotNull` | → `schedule_type` ตัวเล็ก |
| `status` | string | – | APPOINTMENT → `appointment_status` (ค่าเริ่ม `scheduled`, รับค่าอิสระ) · TASK → `task_status` `doing`/`success`/`cancel` (ค่าเริ่ม/ค่าแปลกเป็น `doing`) |
| `allDay` | bool | – | false → `all_day` |
| `remark` | string | – | `""` |
| `taskAssigneeId` | long (employee id) | – | ไม่ส่ง/ไม่พบ = `0/""` |
- **ขั้นตอน** (`[LW]:237-430`)
  1. token → `userId`, `userName` · `getById(leadId)` (บริษัท) · `assertLeadOpen`
  2. movement type ของ schedule = `findByCode("SCD-01")` ไม่เจอ → 400
  3. สร้าง `Schedule`: `id = genId(schedule)` · `txno = SCD:M00-…` · `lead_txno` · `start/due/end_date = now` · `status = new1` · `txtype = SCD` · prospect* จาก lead · `createby/createbyid = userId`, `createbycode = ""`, `createbyname = userName` · `ggwbranch*` จาก lead · ฟิลด์อ้างอิงอื่นว่าง
  4. `task_assignee*` = employee (ไม่ถูกลบ) ของ `taskAssigneeId` (`[LW]:1207-1224`)
  5. **lead มี WFS active (`wait/wait_rework`)**:
     - ไม่ส่ง `procedureGroupId` → 400 "ต้องระบุ procedureGroupId …"
     - หา WFS active ที่ item ล่าสุดอยู่กลุ่มนั้น ไม่เจอ → 400 "กลุ่มที่ระบุไม่มีขั้นตอน workflow ที่ทำงานอยู่ …"
     - `workflowstep_status = inactive` → 400 "กลุ่มขั้นตอนนี้ถูกปิดแล้ว เพิ่มนัดหมาย/งานไม่ได้"
     - ด่านคน (`isStepResponsible` ∨ เห็น lead + `CRM_Schedule_Create_Sup`) → 400
     - set `workflowstep = WFS txno` · `flow_refdoctype = 'WFS'`, `flow_refdocno = WFS txno` · `activitystep* / activitygroup*` จาก item ล่าสุด
  6. **ไม่มี WFS active** → ด่านคน (`isLeadResponsible` ∨ …) → set `activitystep* / activitygroup*` จาก lai ล่าสุด (ถ้ามี)
  7. save
- **Response:** **200** `success` (ไม่ใช่ 201) result null · **ไม่สร้าง CA** ตอนสร้าง

### 6.16 `PATCH /api/v1/leads/schedules` — แก้นัดหมาย / งาน (บางช่อง)
- **ผู้เรียก:** `CRM_Schedule_Edit` (`[LC]:320`) · ไม่มีด่านคน
- **Body (`SchedulePatchReqDTO`):** `id` `@Positive` + ช่องที่จะแก้: `subject`, `detail`, `remark`, `date` (yyyy-MM-dd), `time` (HH:mm), `status`, `allDay`, `taskAssigneeId`
- **ขั้นตอน** (`[LW]:1135-1186`)
  1. `scheduleRepository.findByIdForCurrentBranch(id)` ไม่เจอ → 400 "Data notfoud scheduleId:"
  2. หา lead ด้วย `schedule.lead_txno` ในบริษัท · มี → `assertLeadOpen` · ไม่มี → ข้ามการเช็ค
  3. แก้เฉพาะช่องที่ส่ง (null = ไม่แตะ; `date`/`time`/`status` ว่าง = ไม่แตะ) · `type` เปลี่ยนไม่ได้
  4. `status`: TASK → `TaskStatus.fromString` (ค่าแปลก = ไม่เปลี่ยน) · APPOINTMENT → เก็บข้อความตรง ๆ
  5. ได้ `success` หรือ `cancel` (และมี lead) → **สร้าง CA อัตโนมัติ** `createAutoContactActivity` (best-effort ล้มไม่ rollback) (`[LW]:1176-1185`)
- **CA อัตโนมัติ** (`[LW]:1249-1316`): `contact_from = 'system'` · `content` = `"งานสำเร็จ: " / "นัดหมายสำเร็จ: " / "ยกเลิกงาน: " / "ยกเลิกนัดหมาย: "` + topic · `schedule_txno` · flow_refdoc = ของ schedule · `assign_to*` = task_assignee · procedure*/group* = snapshot ใน schedule → ผูก WFS (INSERT `workflowstepactivitystatusitem` `detailorderno = max+100`) **เฉพาะเมื่อ** WFS ยังอยู่ที่ step/group เดียวกับ snapshot (`[LW]:1381-1401`)
- **Response:** 200 · ตัวที่ success/cancel แล้วจะไม่แสดงใน detail (5.2)
- มีอีกเส้นที่เรียก `createScheduleCloseActivity` จากนอก controller นี้ (`[LW]:1188-1205`) `(ยังไม่ยืนยันผู้เรียก — น่าจะ ScheduleServiceImpl)`

### 6.17 `POST /api/v1/leads/{id}/contact-activities` — บันทึกการติดต่อ
- **ผู้เรียก:** `CRM_ContactActivity_Create` (`[LC]:120`) + ด่านคน · `Authorization` บังคับ
- **Body (`ContactActivityAddReqDTO`):** `channel` `@NotBlank` (→ `contact_from`; เช่น note/call/sms/email/line `(ค่าที่ UI ส่ง ดูส่วน 9)`) · `content` `@NotBlank` · `procedureId` (optional เปลี่ยนขั้นตอน) · `procedureGroupId` (บังคับเมื่อ fork) · `createById` (ไม่ถูกใช้) · `workRecordDate` (ISO datetime หรือ date; date → 00:00:00; ค่าเริ่ม = now ของ entity) · `leadId` มาจาก path (`[LF]:179-183`)
- **ขั้นตอน** (`[LW]:1480-1908`)
  1. token → userId/userName · `id = genId(contactactivity)` · `getById(leadId)` (บริษัท) · `assertLeadOpen`
  2. สร้าง CA: `status = new1` · `txtype = CAC` · `txdate = วันนี้` · `createtime = now` · `time_check_in/out = now` · `txno = CAC:M01-…` · `lead_txno` · `priority = medium` · `saleperson* = lead.assign_to*` · prospect* · `ggwbranch*` จาก lead · movement type `CAC-01` (ไม่เจอ → 400) · ช่องอื่นว่าง/0
  3. `procedureId > 0` → `activitystep` findById (ไม่เจอ 400) → eff step + กลุ่มของ step (`resolveStepGroup`)
  4. **WF lead** — เลือก WFS เป้าหมาย:
     - ส่ง `procedureGroupId` → `leadcurrentstepitem c JOIN workflowstep ws ON ws.txno = c.ref_txno AND status IN (wait, wait_rework) WHERE c.leadid AND c.activitygroupid = :g ORDER BY ws.id DESC LIMIT 1` · ไม่เจอ → 400 (`[LW]:1619-1635`)
     - ไม่ส่ง → WFS active > 1 (fork) → 400 "… ต้องระบุ procedureGroupId …" · ไม่งั้นใช้ WFS ของ lai ล่าสุดที่มี `wfs_refdocno` · หาไม่ได้แต่มี WFS active → 400 (`[LW]:1636-1667`)
     - WFS `workflowstep_status = inactive` → 400 "กลุ่มขั้นตอนนี้ถูกปิดแล้ว เพิ่มการติดต่อไม่ได้"
     - handler = `WFS.employee*` · current step = item ล่าสุดของ WFS · ไม่ส่ง procedureId → eff = current
  5. **non-WF** — current step = lai ล่าสุด · handler = `lead.employee*`
  6. handler ≤ 0 → 400 "ต้องเลือกผู้รับผิดชอบ (employee) ก่อนสร้างการติดต่อ — …" (`[LW]:1737-1743`)
  7. ด่านคน → 400 (ไม่ใช่ 403)
  8. set CA `procedure*/proceduregroup*` = eff · `createby*` = employee ของผู้ใช้ (`resolveCurrentUser`) · `flow_refdoc` = `'WFS'`/WFS txno (WF) หรือว่าง · `assign_to*` = handler → INSERT `contactactivity`
  9. **`stepChanged` = eff step/group ≠ current** (`[LW]:1819`) → INSERT `leadactivitystatusitem` (`detailorderno = max+100`, `cac_txno`, `wfs_refdocno`, `assign_to = handler`, `saleperson = lead.assign_to`, `emp_login = ผู้ใช้`, procedure*) และ (WF) INSERT `workflowstepactivitystatusitem` (`detailorderno = max+100` ของ WFS) — **บันทึกธรรมดาที่ไม่เปลี่ยนขั้นตอนจะไม่สร้าง 2 แถวนี้**
  10. `syncCurrentStepItems` (refresh `leadcurrentstepitem`)
- exception อื่นที่ไม่ใช่ ValidatorException ถูกห่อเป็น `RuntimeException` → 500 (`[LW]:1903-1907`)
- **Response:** 201 `created` result null

### 6.18 `PATCH /api/v1/leads/{leadId}/contact-activities/{caTxNo}` — แก้วันที่บันทึกของ CA
- **ผู้เรียก:** `CRM_ContactActivity_Create` (`[LC]:144`) + ด่านคน
- **Body (`ContactActivityUpdateReqDTO`):** `workRecordDate` `@NotBlank` (ISO datetime หรือ yyyy-MM-dd → 00:00:00; ผิดรูป → 400)
- **ขั้นตอน** (`[LW]:1418-1463`)
  1. parse วันที่ (ผิด → 400 "workRecordDate รูปแบบไม่ถูกต้อง …")
  2. lead ไม่ถูกลบในบริษัท ไม่เจอ → **404** "ไม่พบ lead: <id>"
  3. ไม่มี/อ่าน token ไม่ได้ → **403** "ไม่มีสิทธิ์ — ระบุตัวผู้ใช้จาก token ไม่ได้"
  4. ไม่ใช่ผู้รับผิดชอบ → มองไม่เห็น lead = 404 · เห็นแต่ไม่มี `CRM_ContactActivity_Create_Sup` = 403
  5. CA ของ lead นี้ในบริษัท (`findIdsOfLeadForCurrentBranch`) ไม่เจอ → 404 · พบ > 1 แถว (txno ซ้ำ) → 400
  6. `UPDATE contactactivity SET work_record_date = ? WHERE id = ? AND ggwbranchid = ?`
- **lead ปิดแล้วก็แก้ได้** · แก้ได้เฉพาะ `work_record_date` · **Response:** 200

### 6.19 `POST /api/v1/leads/{id}/forward` — ส่งต่องาน (ข้ามกลุ่ม / แตกสาย / เปลี่ยนขั้นตอน)
- **ผู้เรียก:** `CRM_Lead_Forward` (`[LC]:183`) + ด่านคน · `Authorization` บังคับ
- **Body (`LeadForwardReqDTO`):**

| ช่อง | ชนิด | บังคับ | ความหมาย |
|---|---|---|---|
| `targets[]` | list | `@NotEmpty @Valid` | ปลายทาง 1 ตัว = 1 สาย (หลายตัว = fork) |
| `targets[].activityGroupId` | long `@PositiveOrZero` | WF: บังคับ ≠ 0 | กลุ่มปลายทาง (ใช้ `/forward-groups`) |
| `targets[].activityStepId` | long `@PositiveOrZero` | WF: บังคับ · non-WF: บังคับถ้า movement type มี step | ขั้นตอนปลายทาง (ใช้ `/forward-steps`) |
| `targets[].assigneeEmployeeId` | long `@PositiveOrZero` | – | ผู้รับงาน · null/0 = "ไม่ระบุชื่อ" (id 0, code `""`) (`[LW]:71-76`) |
| `targets[].channel` | string | – | `contact_from` ของ CA ส่งต่อ (ค่าเริ่ม `system`) |
| `currentActivityGroupId` | long | WF: บังคับ | กลุ่มที่ผู้ใช้กดเข้ามา (เลือก WFS ต้นทาง) |
| `remark` | string | – | ไม่ว่าง → สร้าง CA โน้ต `contact_from='forward_note'` ก่อนวน target |

#### 6.19.1 ขั้นตอน WF lead (`[LW]:1914-2396`)
1. token → user · `resolveCurrentUser` (employee ของ username ในบริษัทนี้ → code/name, ไม่เจอ = username) (`[LW]:2840-2864`)
2. lead ไม่ถูกลบในบริษัท ไม่เจอ → 400 "Lead not found id:" · ปิดแล้ว → 400 "Lead already closed — cannot forward: …"
3. non-WF → 6.19.2
4. **WFS ต้นทาง** `resolveActiveSourceWfs` (`[LW]:2866-2913`): ไม่ส่ง `currentActivityGroupId` → 400 · หา WFS ของ lead ที่ item ล่าสุดอยู่กลุ่มนี้ (เรียง id DESC) ไม่เจอ → 400 "ไม่พบกลุ่มขั้นตอน …" · หลายใบ → เลือกใบ active ก่อน · สถานะไม่ใช่ `wait`/`wait_rework` → 400 "ส่งต่อได้เฉพาะกลุ่มขั้นตอนที่กำลังทำงานอยู่ (wait) — สถานะปัจจุบัน: <s>"
5. WFS ต้นทาง `employeeid ≤ 0` → 400 "ต้องกำหนดผู้รับผิดชอบของขั้นตอนปัจจุบันก่อนส่งต่อ"
6. ด่านคน: `isStepResponsible(wfs.employeeid)` ∨ `CRM_Lead_Assign_Sup` (⚠️ ใช้ `_Assign_Sup` ไม่ใช่ `_Forward_Sup`) → 403 "ไม่มีสิทธิ์โอนสิทธิ์ Lead นี้"
7. `baseOrderNo = MAX(lai.detailorderno)` ของ lead · current step = item ล่าสุดของ WFS ต้นทาง · ไม่มี procedure → 400 (`[LW]:1979-2000`)
8. target ซ้ำกลุ่มใน call เดียว → 400 "ส่งต่อไปกลุ่มขั้นตอนเดียวกันซ้ำ…" (`[LW]:2002-2011`)
9. `remark` ไม่ว่าง → `createForwardNoteCa` (ผูก WFS ต้นทาง; INSERT wfs item ถ้า step ล่าสุดตรง) (`[LW]:2763-2829`)
10. **วนแต่ละ target (idx = 1..N)**:
    - กลุ่ม/ขั้นตอน = 0 → 400 · ผู้รับ id > 0 ไม่พบใน `employeeemployee` → 400
    - `resolveStepGroup(step, group)` จาก `workflowstepconfigsteppipelineitem` (config ใดก็ได้ที่ไม่ถูกลบ) ไม่ตรง → 400 "step id=… ไม่อยู่ในกลุ่ม …" (`[LW]:2644-2668`)
    - `sameGroup` = กลุ่มปลายทาง == กลุ่มปัจจุบัน
    - **ข้ามกลุ่ม** → WFS ต้นทาง `wait → wait_send` / `wait_rework → wait_rework_send` (`[LW]:2082-2087`)
    - หา WFS เดิมของกลุ่มปลายทาง (`flow_refdocno/type` ของ lead + item ใดก็ได้ที่ `proceduregroupid` = กลุ่ม · **ไม่กรองสถานะ** · id DESC LIMIT 1) (`[LW]:2088-2093`)
    - **มี (reuse, 1 กลุ่ม = 1 WFS)**:
      - ข้ามกลุ่ม + ปลายทาง `wait` → step ต้องเท่า step ปัจจุบันของปลายทาง และผู้รับต้องเท่าคนเดิม (ถ้ามี) ไม่งั้น 400 (`[LW]:2104-2125`)
      - เปลี่ยนสถานะตามตาราง 7.3 (`[LW]:2126-2151`)
      - set `employee*` ของ WFS ปลายทาง = ผู้รับ · `wfsItemOrderNo = MAX + 100`
    - **ไม่มี** → สร้าง WFS ใหม่: `id = genId(workflowstep)` · `txno = WFS:00-…` · `status = wait` · `parent_refdoctype='WFS'`, `parent_refdocno = WFS ต้นทาง` · `refdocno` = ของต้นทาง หรือ lead txno · `lead_txno`, `flow_refdocno/type` = lead · copy `workflowstep_status, active_status, lead_type, lead_demand, referral, target_month, salegroup*, ggwbranch*, target_year*, documentcategory*, prospect*, movementtype*` จาก WFS ต้นทาง · `employee*` = ผู้รับ · `assign_to*` = lead.assign_to (พนักงานขาย) · `createby*` = ผู้ใช้ · `wfsItemOrderNo = 100` (`[LW]:2164-2235`)
    - ทั้ง 2 ทาง: `lead.employee* = ผู้รับ` + `grantLeadAccess` (fork → target สุดท้ายชนะ)
    - CA ส่งต่อ `buildForwardCa`: `content = "ส่งต่อขั้นตอน <stepName> <codeชื่อคนเดิม> → <codeชื่อคนใหม่|ไม่ระบุชื่อ>"` · `next_step = "<stepCode> <stepName>"` · `contact_from = channel|system` · `flow_refdoc = WFS ปลายทาง` · `parent_refdoc = WFS ต้นทาง` · `assign_to* = ผู้รับ` · procedure* = step ปลายทาง (`[LW]:2670-2719`)
    - `changestep_status`: กลุ่มเดิม = 1 · ข้ามกลุ่มปกติ = 2 · ข้ามกลุ่มแล้วต้นทางกลายเป็น `wait_delay` = 3 (`[LW]:2260-2271`)
    - ข้ามกลุ่ม → `stampPrevDuration` (ส่วน 8)
    - INSERT `workflowstepactivitystatusitem` (WFS ปลายทาง, `detailorderno = wfsItemOrderNo`, `cac_txno`, `from_*` = item ล่าสุดของต้นทาง, `assign_to*` = ผู้รับ, `emp_login*` = ผู้ใช้, procedure* = ปลายทาง)
    - INSERT `leadactivitystatusitem` (`detailorderno = baseOrderNo + 100 × idx`, `wfs_refdocno = WFS ปลายทาง`, `wfs_detailorderno`, `changestep_status`, `from_*`, `assign_to* = ผู้รับ`, `saleperson* = lead.assign_to`)
11. save lead → `syncCurrentStepItems` → `rebuildResponsibleFromActiveWfs`
- **Response 201** `{prevWfsTxNo, created: [{wfsId, wfsTxNo, leadActivityDetailOrderNo, cacTxNo, activityStepId, assigneeEmployeeId}]}`
- ⚠️ `detailorderno = MAX+100×idx` ชนกันได้ถ้า forward 2 ครั้งพร้อมกัน (โค้ดยอมรับเอง `[LW]:1975-1978`)

#### 6.19.2 ขั้นตอน non-WF lead ("ส่งต่องาน" = โอนผู้รับผิดชอบ) (`[LW]:3160-3377`)
1. `lead.employeeid ≤ 0` → 400 "ต้องเลือกผู้รับผิดชอบ (employee) ก่อนส่งต่อ"
2. ด่านคน `isLeadResponsible` ∨ `CRM_Lead_Assign_Sup` → 403
3. `hasSteps` = config ของ movement type มี step (`[LW]:3094-3103`)
4. `remark` → CA โน้ต (ไม่ผูก WFS)
5. วน target: `activityStepId > 0` → ต้องอยู่ใน config ของ movement type นี้ (`findStepInConfig` · กลุ่มเอาจาก config ไม่ใช้ค่าที่ส่ง) ไม่งั้น 400 · ไม่ส่งแต่ `hasSteps` → 400 "ต้องระบุ activityStepId …"
6. `lead.employee* = ผู้รับ` + `grantLeadAccess` (`lead.assign_to` ไม่เปลี่ยน)
7. CA: `content = "ส่งต่องาน <คนเดิม|(ยังไม่ระบุ)> → <คนใหม่|ไม่ระบุชื่อ>"` · `next_step` ถ้ามี step · flow/parent refdoc ว่าง
8. มี step → INSERT lai (`detailorderno = MAX + 100×idx`, `wfs_refdocno = ''`)
9. save → `syncCurrentStepItems`
- **ไม่** rebuild `leadresponsibleitem` และไม่ sync `leadresponsibleitem` กับผู้รับใหม่ `(ยังไม่ยืนยันว่าเป็นความตั้งใจ)`
- **Response 201** `{prevWfsTxNo: null, created: [{wfsTxNo: null, leadActivityDetailOrderNo (0 ถ้าไม่มี step), cacTxNo, activityStepId, assigneeEmployeeId}]}`

```mermaid
sequenceDiagram
    participant U as ผู้ใช้ (หน้า Lead Detail)
    participant C as LeadController
    participant W as LeadWriteServiceImpl.forward
    participant DB as PostgreSQL
    U->>C: POST /leads/{id}/forward {currentActivityGroupId, targets[], remark}
    C->>W: @RequirePermission CRM_Lead_Forward ผ่าน
    W->>DB: lead (บริษัท, ไม่ถูกลบ) · ปิดแล้ว? → 400
    alt non-WF
        W->>W: forwardNonWf (โอน lead.employee + CA + lai ถ้ามี step)
    else WF
        W->>DB: WFS ต้นทางของกลุ่ม (wait/wait_rework) · employee>0 · ด่านคน
        opt remark
            W->>DB: INSERT CA forward_note (+ wfs item)
        end
        loop ทุก target
            W->>DB: ข้ามกลุ่ม → UPDATE WFS ต้นทาง wait_send/wait_rework_send
            alt กลุ่มปลายทางมี WFS แล้ว
                W->>DB: UPDATE WFS ปลายทาง (status ตามตาราง 7.3, employee)
            else
                W->>DB: INSERT workflowstep ใหม่ (wait, parent=ต้นทาง)
            end
            W->>DB: INSERT CA ส่งต่อ · stampPrevDuration (ข้ามกลุ่ม)
            W->>DB: INSERT workflowstepactivitystatusitem + leadactivitystatusitem
        end
        W->>DB: UPDATE lead.employee · sync leadcurrentstepitem · rebuild leadresponsibleitem
    end
    W-->>U: 201 {prevWfsTxNo, created[]}
```

### 6.20 `POST /api/v1/leads/{id}/return` — ส่งกลับแก้ไข (rework, WF เท่านั้น)
- **ผู้เรียก:** `CRM_Lead_WorkflowStep_Rework` (`[LC]:196`) + ด่านคน · `Authorization` บังคับ
- **Body (`LeadReturnReqDTO`, ไม่ส่ง body ได้):** `currentActivityGroupId` (บังคับในทางปฏิบัติ) · `returnToActivityGroupId` (บังคับเมื่อรับงานมาหลายสาย) · `remark`
- **ขั้นตอน** (`[LW]:2398-2642`)
  1. lead ไม่ถูกลบในบริษัท · ปิดแล้ว → 400 "Lead already closed — cannot return"
  2. non-WF → 400 "ส่งกลับได้เฉพาะ lead ที่มี workflow step (หลายกลุ่มขั้นตอน)" (`returnNonWf` เป็นโค้ดที่ไม่ถูกเรียกแล้ว `[LW]:2417-2422`)
  3. WFS ต้นทาง = `resolveActiveSourceWfs` (เหมือน forward)
  4. ด่านคน `isStepResponsible` ∨ `CRM_Lead_WorkflowStep_Rework_Sup` → 403 "ไม่มีสิทธิ์ส่งขั้นตอนนี้ย้อนกลับ"
  5. **หา WFS แม่** `resolveReturnParent` (`[LW]:2915-2978`): กลุ่มแม่ = `DISTINCT from_proceduregroupid` ของ item ใน WFS ต้นทาง ที่ไม่ใช่ 0/กลุ่มตัวเอง และ `rework_status <> 2` · ว่าง → 400 "WFS นี้เป็น root (ไม่มี parent) ส่งกลับไม่ได้" · ส่ง `returnToActivityGroupId` ที่ไม่อยู่ในชุด → 400 · ไม่ส่ง + หลายกลุ่ม → 400 "ใบนี้รับงานมาจากหลายสาย — ระบุ returnToActivityGroupId …" · WFS แม่ = WFS ล่าสุดของกลุ่มนั้น
  6. lai ของ WFS ต้นทาง/แม่ (`findFirstByLeadidAndWfsRefDocNo`) ไม่เจอ → 400
  7. WFS ต้นทาง → `wait_send` · WFS แม่ → `wait_rework`
  8. `lead.employee*` = employee ของ WFS แม่ → save → `flush` → `rebuildResponsibleFromActiveWfs`
  9. CA `contact_from='system'`: `content = "ส่งกลับขั้นตอน <stepต้นทาง> → <stepแม่>"` + ` (<remark>)` ถ้ามี · `flow_refdoc = WFS แม่` · `parent_refdoc = WFS ต้นทาง` · `assign_to* / procedure*` = ของแม่ · `remark`
  10. กลุ่มต่างกัน → `stampPrevDuration` ของต้นทาง
  11. INSERT lai: `detailorderno = MAX + 100` · `wfs_refdocno = WFS แม่` · `rework_status = 2` · `from_*` = ต้นทาง · procedure* = แม่
  12. INSERT wfs item ใน WFS แม่: `detailorderno = MAX + 100` · `rework_status = 2` · `from_*` = ต้นทาง
  13. `syncCurrentStepItems`
- **Response 200** `{revivedWfsId, revivedWfsTxNo, cancelledWfsId, cancelledWfsTxNo, newDetailOrderNo, cacTxNo}` (ชื่อ `cancelled*` แต่จริงคือ WFS ต้นทางที่เป็น `wait_send`)

### 6.21 `POST /api/v1/leads` — สร้าง Lead (Opportunity) จาก Prospect
- **ผู้เรียก:** `CRM_Lead_Create` (`[LC]:508`) · `Authorization` บังคับ · ไม่มีด่านระดับคน
- **อีกทางที่สร้าง lead:** `ContactFacade.createContact` (สร้าง Prospect ใหม่ "บันทึกและสร้าง Lead") เรียก `createLead` **ทุกครั้ง** โดยส่ง `movementTypeId, procedureGroupId, assignToId, employeeId` (ไม่ผ่าน Bean Validation ของ DTO) (`sm:facade/ContactFacade.java:295-305`)
- **Body (`CreateLeadReqDTO`):**

| ช่อง | ชนิด | validation | ใช้จริงอย่างไร |
|---|---|---|---|
| `prospectId` | long | `@NotNull @Positive` | Prospect ต้องอยู่บริษัทที่เลือก (`findByIdForCurrentBranch`) ไม่งั้น 400 "Prospect not found id:" |
| `saleGroupId` | long | `@NotNull @Positive` | ⚠️ **ไม่ถูกใช้** — ทีมขายคิดจากพนักงานขาย (ด้านล่าง) (`[LW]:3535-3538`) |
| `movementTypeId` | long | `@NotNull @Positive` | ผลิตภัณฑ์/ประเภท · `movementtype` findById ไม่เจอ → 400 · ⚠️ ไม่ตรวจบริษัท/ว่าเป็นชนิด LD |
| `procedureGroupId` | long | `@Positive` | **บังคับ** เมื่อ movement type มีกลุ่มใน config (`[LW]:3435-3440`) → เลือก entry step ของกลุ่มนั้น |
| `assignToId` | long (saleperson id) | – | พนักงานขาย · ไม่พบ = ว่างเงียบ |
| `employeeId` | long (employee id) | – | ผู้รับผิดชอบ · ไม่พบ → 400 · ไม่ส่ง = ว่าง (ไม่ default จาก prospect) |
| `leadDemand` · `referral` | string | – | ว่าง = `""` |
| `leadType` | string | – | `main_stream` (ค่าเริ่ม) / `cross_sale` · แปลงด้วย `toEnum` ได้ null = คงค่าเริ่ม (`[LW]:3575-3580`) |
- **ขั้นตอน** (`[LW]:3414-3652`)
  1. token → userId/userName · prospect ในบริษัท · ตรวจ `procedureGroupId`
  2. `id = genId(lead)` · `txno = LD:00-yyyy-MMdd-HHmmss-NNNN` · `txtype = LD` · `txdate = createtime = now`
  3. ค่าเริ่ม: `status = wait` · `lead_status = new` · `active_status = hot` · `lead_type = main_stream` · `createby = userId` · ช่องอ้างอิง/เจ้าของ = `""`
  4. ปีเป้าหมาย = `ggwfiscalyears.code = ปีปัจจุบัน ค.ศ.` (เช่น "2026") ถ้าไม่พบ = ว่าง (`[LW]:3483-3494`) · เดือนเป้าหมาย = เดือนปัจจุบัน (`[LW]:3582-3584`)
  5. `employee*` จาก `employeeId` · `movementtype*` · `ggwbranch*` = **ของ prospect** · `salegroup*` = แถวแรกของ `salepersonitem WHERE salepersonid = assignToId ORDER BY salegroupname` (`[LW]:3539-3553`) · `assign_to*` = saleperson
  6. `createby*` = employee ของ username ในบริษัทนี้ (fallback ทุกบริษัท) · ไม่พบ → 400 "Data notfound currentUserName:" (`[LW]:3586-3596`)
  7. INSERT `lead` → `grantLeadAccess(employee)` → `syncResponsibleItem(employee, replace=false)`
  8. `cacTxNo` ล่วงหน้า → `createWf1IfApplicable` (6.21.1) → `createLeadContactActivity` (CA `contact_from='system'`, `content='สร้าง Lead อัตโนมัติ'`, WF: `flow_refdoc = 'WFS'/WFS1` + procedure* = entry step · non-WF: `flow_refdoc = 'LD'/lead txno`, procedure 0) (`[LW]:3741-3833`)
  9. **ส่ง ERP แบบ async** `syncToErp` ผ่าน `CompletableFuture.runAsync` (common pool) → `apiCalloutService.callPost("customer_create", body)` body: `prospectCode, userID=0, taxId, phone (ว่าง = "000"), name, email, sex, address, districtCode, cityCode, zipcode, leadTxNo, movementtypeCode (null → "LD-01"), assignToCode, salegroupCode, leadDemand` · สำเร็จ = มี `bpCode` · ล้ม = log ERROR เท่านั้น (ต้อง manual sync) (`[LW]:3622-3739`) · ⚠️ ยิงทันที **ไม่รอ commit** (คอมเมนต์บอก "after transaction completes" แต่โค้ดไม่ได้ผูก) `(ยังไม่ยืนยันผลจริง)`
  10. `ValidatorException` ส่งต่อ (400) · exception อื่น (รวม `DataNotFoundException` ของ genid) → ห่อเป็น `RuntimeException("ไม่สามารถสร้าง Lead ได้: " + e.getMessage())` → 500 (`[LW]:3646-3651`) · ⚠️ ข้อความ exception เดิมติดไปด้วย
- **ไม่กัน lead ซ้ำ** (prospect เดียวกัน + movement type เดียวกัน สร้างได้หลายใบ) `(ไม่พบ guard ในโค้ด)`
- **ทางที่หน้าเว็บใช้จริง:** BFF `LeadCreateServlet` **ไม่ส่ง `employeeId`** ใน POST แล้วตามด้วย `PATCH /leads/assign {leadId, employeeId}` (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:73-81` · `:102-129`) → lead จากหน้าเว็บจึงเข้ากิ่ง "ยังไม่มีผู้รับผิดชอบ" ของ 6.21.1 แล้วค่อย seed WF1 ตอน assign · ส่ง `saleGroupId` เป็นค่าคงที่ในโค้ดเมื่อผู้ใช้ไม่เลือก (backend ไม่ใช้อยู่แล้ว) (`LeadCreateServlet.java:30` · `:68-69`) · คอมเมนต์ใน BFF เชื่อว่า backend ไม่ผูก employee ให้ — ไม่ตรงกับ sm ปัจจุบันที่ผูกให้ (`[LW]:3509-3513`)
- **Response 201** (`[LF]:310-331`): `{id, txNo, prospectId, prospectCode, prospectName, movementTypeId, movementTypeCode, movementTypeName, status: "WAIT", leadStatus: "NEW", activeStatus: "HOT", txDate}` — enum เป็นชื่อ Java ตัวใหญ่ (`.name()`) ไม่ใช่ code ตัวเล็ก

#### 6.21.1 สร้างขั้นตอนแรก (WF1) ตอนสร้าง lead (`[LW]:3835-4085`)
- `resolveWf1Config(mvId, groupId)`: step แรก (`ORDER BY sp.orderno LIMIT 1`) ของ config movement type (กรองกลุ่มถ้าส่ง) · ไม่มี config → ไม่สร้างอะไร (`[LW]:3987-4006`)
- **WF lead** → INSERT `workflowstep` (WFS1): `status = wait` · `workflowstep_status = lead_status (new)` · copy `active_status, lead_type, lead_demand, referral, target_month, assign_to*, salegroup*, ggwbranch*, target_year*, employee*, documentcategory*, prospect*, createby*` จาก lead · **movement type ของ WFS = `movementtyperulemovementtyperuleitem.movementtypeto*`** ของกฎ `txtypeto='WFS'` (ไม่พบ = ของ lead) · `refdocno = lead_txno = flow_refdocno = lead.txno` · `flow_refdoctype = 'LD'` · parent ว่าง
- **มีผู้รับผิดชอบแล้ว** → `seedWf1Items`: (WF) INSERT wfs item `detailorderno=100` + INSERT lai `detailorderno=100` (`wfs_refdocno = WFS1` หรือ `""`, `assign_to = lead.employee`, `saleperson = lead.assign_to`, `rework_status=1`, `changestep_status=1`, `duration=0`) → `syncCurrentStepItems`
- **ยังไม่มีผู้รับผิดชอบ** → ไม่สร้าง item/lai (เลื่อนไปตอน assign ครั้งแรก `seedWf1OnAssignIfNeeded` ใช้ `cac_txno` ของ CA แรกของ lead) · `syncCurrentStepItems` ใส่ entry step ของ WF1 ลง `leadcurrentstepitem` เพื่อให้โผล่บน board (`[LW]:3966-3974` · `[LW]:4087-4130`)

```mermaid
flowchart TD
    A[POST /leads] --> B{prospect อยู่บริษัทนี้?}
    B -- ไม่ --> E1[400 Prospect not found]
    B -- ใช่ --> C{movement type มีกลุ่ม<br/>และไม่ส่ง procedureGroupId?}
    C -- ใช่ --> E2[400 procedureGroupId is required]
    C -- ไม่ --> D[INSERT lead<br/>status=wait lead_status=new active=hot]
    D --> F[grant + leadresponsibleitem]
    F --> G{มี WF1 config?}
    G -- ไม่ --> K
    G -- มี --> H{WF lead?}
    H -- ใช่ --> I[INSERT workflowstep WFS1 status=wait]
    H -- ไม่ --> J
    I --> J{มีผู้รับผิดชอบ?}
    J -- มี --> J1[INSERT wfs item#100 + lai#100<br/>sync currentstepitem]
    J -- ไม่มี --> J2[sync currentstepitem = entry step<br/>รอ seed ตอน assign]
    J1 --> K[INSERT CA 'สร้าง Lead อัตโนมัติ']
    J2 --> K
    K --> L[async ERP customer_create]
    L --> M[201 LeadCreatedResDTO]
```

### 6.22 ฟังก์ชันภายในที่หลาย endpoint ใช้
| ฟังก์ชัน | ทำอะไร | อ้างอิง |
|---|---|---|
| `syncCurrentStepItems(leadId)` | **ตัวเดียวที่เขียน `leadcurrentstepitem`** · flush JPA ก่อน · lead ปิด (`sold/success/lost`) หรือไม่พบ → ลบทุกแถว · WF: 1 แถวต่อ WFS `wait/wait_rework` (เรียง id) ชี้ item ล่าสุด หรือ entry step ของ WF1 ถ้ายังไม่มี item · non-WF: 1 แถวจาก lai ล่าสุด หรือ entry step · คำนวณได้ 0 แถวทั้งที่ lead เปิด → **ไม่ลบของเดิม** + log WARN · ลบแล้ว INSERT ใหม่ `detailorderno = 100, 200, …` (`ref_txno` = WFS txno หรือ `""`) · ท้ายสุด `syncProspectFromCurrentStep` | javadoc `[LW]:4140-4155` · เมธอด `[LW]:4156` · INSERT `[LW]:4359` |
| `syncProspectFromCurrentStep` | เขียน `ggwprospect.proceduregroup*/procedure*` = แถวแรก (detailorderno ต่ำสุด) · ข้ามถ้า prospect คนละบริษัท/ไม่พบ · ล้มไม่ throw (log WARN) · ไม่แตะ `saleperson*/employee*` ของ prospect | `[LW]:4286-4298` |
| `syncResponsibleItem(replace=false)` | INSERT `leadresponsibleitem` ถ้ายังไม่มีคนนี้ · `detailorderno = max+100` · grant ทุกผู้รับผิดชอบ | `[LW]:714-753` |
| `rebuildResponsibleFromActiveWfs` | WF: ล้างแล้วใส่ `DISTINCT employee` ของ WFS `wait/wait_rework` ที่ `employeeid > 0` · lead เปิดแต่ไม่มี WFS active → ไม่แตะ + WARN · grant ทุกคน | `[LW]:755-827` |
| `stampPrevDuration` | เขียน `duration` (วันปฏิทิน) ลง lai ล่าสุดที่ชี้ WFS ต้นทาง และ wfs item ล่าสุดของ WFS ต้นทาง (ส่วน 8) | `[LW]:4371-4419` |
| `resolveCurrentUser` | username → `employeeemployee` (ที่มีสังกัดบริษัทปัจจุบัน; fallback ไม่สนบริษัท) → `{userId, code, name}` · ไม่พบ = username ทั้ง code/name | `[LW]:2833-2864` |

---

## 7. Lifecycle / สถานะ / workflow

### 7.1 `lead.lead_status` (สถานะโอกาสขาย)
```mermaid
stateDiagram-v2
    [*] --> new: POST /leads
    new --> active: PATCH active-status hot|warm|cold
    active --> active: PATCH active-status hot|warm|cold
    new --> inactive: PATCH active-status inactive
    active --> inactive: PATCH active-status inactive
    active --> new: PATCH active-status new
    inactive --> new: PATCH active-status new
    inactive --> active: PATCH active-status hot|warm|cold
    new --> sold: POST close (sold|won|success)
    active --> sold: POST close
    inactive --> sold: POST close
    new --> lost: POST close (lost)
    active --> lost: POST close
    inactive --> lost: POST close
    sold --> [*]: view-only
    lost --> [*]: view-only
```
- ค่าที่ DB เก็บสำหรับขายได้ = `success` (enum `SOLD("success")`) · อ่าน `sold` ได้ด้วย (ข้อมูลเก่า) (`sm:model/enums/LeadStatus.java:9-18`)
- `allocate_new` · `delivered` มีใน enum แต่**ไม่พบโค้ดใน `[LW]` ที่ตั้งค่า** `(ยังไม่ยืนยันว่ามาจากข้อมูล migrate / ระบบอื่น)`
- ปิดแล้ว (`sold`/`lost`) = ห้ามแก้ทุกอย่าง ยกเว้น เพิ่มผู้มีสิทธิ์เข้าถึง (6.14) และแก้วันที่บันทึก CA (6.18) · **ไม่มี endpoint เปิดใหม่ (reopen)**

### 7.2 `lead.status` (สถานะเอกสาร) และ `active_status`
- `status`: สร้าง = `wait` → ปิด (ทั้ง won/lost) = `success` · listing ตัด `cancel` (`[LW]:3459` · `[LW]:528` · `[LR]:1790`) · ไม่พบโค้ดตั้ง `cancel` ใน `[LW]` `(ยังไม่ยืนยัน)`
- `active_status`: สร้าง = `hot` · เปลี่ยนผ่าน `PATCH /active-status` เท่านั้น · ความหมายต่อ summary ใช้เฉพาะเมื่อ `lead_status = active`

### 7.3 สถานะเอกสาร workflow step (WFS) `workflowstep.status`
| สถานะ | ความหมาย | active? |
|---|---|---|
| `wait` | กำลังทำงานอยู่ในกลุ่มนี้ | ✅ |
| `wait_rework` | ถูกส่งกลับมาแก้ไข | ✅ |
| `wait_send` | ส่งต่อออกไปแล้ว (รอ/จบช่วง) | ❌ |
| `wait_rework_send` | แก้ไขเสร็จแล้วส่งต่อออก | ❌ |
| `wait_delay` | ส่งไปกลุ่มที่ส่งต่อไปแล้ว (ถูกหน่วง) | ❌ |
| `success` | lead ปิดแล้ว (cascade) | ❌ |
(`[LW]:2904-2906` · `[LW]:4198`)

```mermaid
stateDiagram-v2
    [*] --> wait: สร้าง lead (WFS1) / forward ไปกลุ่มใหม่
    wait --> wait_send: forward ข้ามกลุ่ม (ผู้ส่ง)
    wait --> wait_delay: forward ข้ามกลุ่ม ไปกลุ่มที่เป็น wait_send
    wait --> wait_send: return (ผู้ส่งกลับ)
    wait_rework --> wait_rework_send: forward ข้ามกลุ่ม (ผู้ส่ง)
    wait_rework --> wait_delay: forward ไปกลุ่มที่ยัง wait
    wait_rework --> wait_send: return (ผู้ส่งกลับ)
    wait_send --> wait: เป็นปลายทางของ forward จากผู้ส่งที่เป็น wait_rework
    wait_send --> wait_rework: ถูก return กลับมา (WFS แม่)
    wait_rework_send --> wait_rework: ถูก return กลับมา
    wait --> success: close lead
    wait_rework --> success: close lead
    wait_send --> success: close lead
    wait_delay --> success: close lead
    success --> [*]
```

**ตารางการเปลี่ยนสถานะตอน forward ข้ามกลุ่ม** (`[LW]:2072-2151`):

| ผู้ส่ง (ก่อน) | WFS ปลายทาง (ก่อน) | ผู้ส่ง (หลัง) | ปลายทาง (หลัง) | `changestep_status` |
|---|---|---|---|---|
| `wait` | ยังไม่มี | `wait_send` | สร้างใหม่ `wait` | 2 |
| `wait_rework` | ยังไม่มี | `wait_rework_send` | สร้างใหม่ `wait` | 2 |
| `wait` | `wait` (convergence) | `wait_send` | `wait` (step/คนต้องตรงของเดิม) | 2 |
| `wait` | `wait_send` | `wait_delay` | `wait_send` (ไม่แตะ) | 3 |
| `wait_rework` | `wait_send` | `wait_rework_send` | `wait` (revive) | 2 |
| `wait_rework` | `wait` | `wait_delay` | `wait` | 3 |
| ใดก็ได้ | `wait_rework` | flip ปกติ | `wait_rework_send` | 2 |
| ใดก็ได้ | สถานะอื่น (`wait_delay`, `wait_rework_send`, `success` …) | flip ปกติ | **คงเดิม** (เปลี่ยนแค่ employee + เพิ่ม item) | 2 |
- ส่งในกลุ่มเดิม (เปลี่ยนขั้นตอน/คน): ผู้ส่งไม่เปลี่ยนสถานะ · `changestep_status = 1` · ไม่ stamp duration
- ⚠️ แถวสุดท้ายของตาราง: ปลายทางที่สถานะไม่ active จะยังไม่ active หลัง forward → lead อาจ "หาย" จาก board ของกลุ่มนั้น `(ยังไม่ยืนยันว่าเกิดได้จริง)`

### 7.4 `workflowstep.workflowstep_status` (สถานะ lead ระดับ WFS)
- WFS1 = `lead_status` ตอนสร้าง (`new`) · WFS ใหม่จาก forward = copy จาก WFS ต้นทาง (คอมเมนต์บอก "active" แต่โค้ด copy) (`[LW]:2185-2187` · `[LW]:3891`)
- close lead → `sold`/`lost` ทุกใบ · close-step → `inactive` (ล็อก: เพิ่ม CA/schedule ไม่ได้)

### 7.5 ตาราง runtime ของ workflow ต่อ lead
```mermaid
flowchart LR
    L[lead] -- "flow_refdocno/type = lead.txno/txtype" --> W[workflowstep WFS 1..n]
    W -- workflowstepid --> WI[workflowstepactivitystatusitem<br/>ประวัติขั้นตอนต่อ WFS]
    L -- leadid --> LAI[leadactivitystatusitem<br/>ประวัติขั้นตอนต่อ lead<br/>wfs_refdocno → WFS]
    L -- leadid --> CSI[leadcurrentstepitem<br/>ขั้นตอนปัจจุบัน 1 แถว/WFS active]
    L -- lead_txno --> CA[contactactivity]
    L -- lead_txno --> S[schedule]
    L -- leadid --> RI[leadresponsibleitem]
    L -- lead_id --> LEA[lead_employee_access]
    W -- parent_refdocno --> W
```
- `leadactivitystatusitem.changestep_status`: 1 = ในกลุ่มเดิม · 2 = ข้ามกลุ่ม · 3 = ข้ามกลุ่มแล้วผู้ส่ง `wait_delay` (`[LW]:2263-2271`) · ⚠️ คอมเมนต์ใน entity เขียนว่า 3 = "ส่งมาเมื่อสถานะปิดไปแล้ว" (`sm:model/entity/postgres/ts/LeadActivityStatusItem.java:69-71`) — ไม่ตรงกับโค้ด ใช้ความหมายตามโค้ด `(ยังไม่ยืนยันกับ BA)`
- ทุกคอลัมน์ของ lai เป็น NOT NULL ใน DDL (ตาม javadoc `LeadActivityStatusItem.java:29-30`) → ทุกช่องมีค่าเริ่ม
- `rework_status`: 1 = ปกติ (ค่าเริ่ม) · 2 = แถวที่เกิดจาก return (`sm:model/entity/postgres/ts/LeadActivityStatusItem.java:80-82` · ตั้ง 2 ตอน return: lai `[LW]:2551` · wfs item `[LW]:2594`)
- `duration`: วันที่แถวนั้นค้างอยู่ (เขียนย้อนหลังตอนขยับข้ามกลุ่ม) · แถวใหม่ = 0
- `from_*`: ขั้นตอน/กลุ่ม/คน ที่ส่งมา

---

## 8. การคำนวณทั้งหมด

| # | ค่า | สูตร | ปัดเศษ | อ้างอิง |
|---|---|---|---|---|
| C1 | `meta.totalPages` (listing, kanban) | `ceil(total / perPage)` | ปัดขึ้น | `[LR]:877-883` |
| C2 | accessors paging | กรองคำค้นในหน่วยความจำก่อน · `all=true` → คืนทั้งหมด · ไม่งั้น `size = perPage ≤ 0 ? 20 : perPage` · `from = min((max(1,page)−1) × size, n)` · `meta.totalPages = all ? 1 : (perPage > 0 ? ceil(total/perPage) : 0)` · `meta.perPage = all ? total : perPage` | – | `[LF]:89-97` · `[LC]:104-111` |
| C3 | `statusSummary.*` | ตาราง 5.1.1(ง) | – | `[LR]:1259-1267` |
| C4 | `wfStepSummary[].count` | `COUNT(DISTINCT leadid)` ของ `leadcurrentstepitem` ต่อกลุ่ม (lead เปิด, main_stream, ไม่ cancel, ตาม scope) | – | `[LR]:1176-1188` |
| C5 | `kanban[].amount` (closed view) | `Σ amount` ของการ์ด**ในหน้าปัจจุบัน** · null = 0 | ไม่ปัด (BigDecimal) | `[LR]:961-964` |
| C6 | `amount` ของการ์ด | `lead.amount` · null → `0` | – | `[LR]:1997-1999` |
| C7 | `unassigned` | `salePersonId == null ∨ == 0` | – | `[LR]:1970-1971` |
| C8 | `lastUpdatedAt` | `COALESCE(MAX(contactactivity.createtime WHERE lead_txno = lead.txno), lead.createtime)` | – | `[LR]:1461-1467` |
| C9 | `forwardStatus` | `activitygroupname + ' - ' + activitystepname` ของ `leadcurrentstepitem` แถวแรก | – | `[LR]:1401-1412` |
| C10 | `targetYear` (detail) | `Integer.parseInt(target_yearcode)` · ว่าง = 0 | – | `[LR]:2094-2097` |
| C11 | `currentStep.canReturn` | `lead_status ∉ {sold, lost}` ∧ WF ∧ `parentRefDocNo` ไม่ว่าง | – | `[LR]:2616-2627` |
| C12 | `firstContactDate` | `changeDate` ของ CA เก่าสุด (แถวสุดท้ายของ list เรียง DESC) | – | `[LR]:738-747` |
| C13 | `type` ของประวัติ (`deriveActivityType`) | `contact_from='system'`: content ขึ้นต้น `ส่งต่อ` → `forward` · `ส่งกลับ`/`ส่งคืน` → `return` · `สร้าง Lead` → `create` · อื่น → `system` · ไม่ใช่ system → `contact_from` | – | `[LR]:2146-2157` |
| C14 | `slaActual` ต่อแถวประวัติ | `DAYS(changeDate แถวนี้ → changeDate แถวที่ใหม่กว่าถัดไป)` · แถวใหม่สุด → ถึงวันนี้ · ติดลบ = 0 | วันปฏิทิน (ตัดเวลา) | `[LR]:2258-2270` |
| C15 | `step.sla` | `COALESCE(activitystep.sla, 0)` | – | `[LR]:2292` |
| C16 | `step.slaActual` (contact-history SLA) | วน lai ที่ผูก WFS (เรียง detailorderno): แต่ละแถว `DAYS(changedate แถวนี้ → changedate แถวถัดไป)` · แถวสุดท้าย: WFS `wait` → ถึงวันนี้ · ไม่งั้น → วันกิจกรรมล่าสุด · บวกเข้า step ของแถว (กลับมา step เดิม = บวกสะสม) · ติดลบ = 0 · ไม่มี lai ผูก WFS → ใช้ Σ C14 ของ CA ใน step | วันปฏิทิน | `[LR]:2349-2400` |
| C17 | `group.sla` / `group.slaActual` | `Σ step.sla` / `Σ step.slaActual` ของ**ทุก** step ใน config ของกลุ่ม (ก่อนตัด step ที่ไม่มี CA) | – | `[LR]:2415-2431` |
| C18 | `step.status` | ค่าเริ่ม `pending` · มี CA → `done` · step ที่ WFS active และมี CA → `current` | – | `[LR]:2327` · `[LR]:2341-2345` · `[LR]:2402-2413` |
| C19 | `duration` (lai / wfs item) | `DAYS(changedate ของแถวล่าสุดของต้นทาง → now)` ตามวันปฏิทินของ timezone เครื่อง · ติดลบ = 0 · เขียนเฉพาะตอนข้ามกลุ่ม | `double` จำนวนเต็ม | `[LW]:4405-4419` |
| C20 | `detailorderno` | `leadmaterialitem`, `leadtagitem` (add), `leadresponsibleitem`, lai (CA / return), wfs item (ทุกที่) = `MAX + 100` · lai (forward) = `MAX(ก่อน loop) + 100 × idx` · tags (PUT) = `100, 200, …` · `leadcurrentstepitem` = `100, 200, …` · WFS ใหม่ item แรก = 100 · WF1 = 100 | – | วัสดุ `[LW]:450` · แท็ก `[LW]:1070` · `[LW]:1109-1122` · ผู้รับผิดชอบ `[LW]:741-744` · `[LW]:817` · lai CA `[LW]:1827-1830` · lai forward `[LW]:1979` · `[LW]:2322` · lai forward non-WF `[LW]:3322-3323` · lai return `[LW]:2529` · wfs item `[LW]:1331-1335` · `[LW]:1869-1873` · `[LW]:2157-2159` · `[LW]:2532-2534` · csi `[LW]:4248-4252` |
| C21 | ปี/เดือนเป้าหมายตอนสร้าง | ปี = `ggwfiscalyears.code == String(LocalDate.now().getYear())` · เดือน = `now().getMonthValue()` | – | `[LW]:3489` · `[LW]:3584` |
| C22 | ทีมขายตอนสร้าง | `salepersonitem` ของพนักงานขาย เรียง `salegroupname ASC` แถวแรก | – | `[LW]:3542-3553` |
| C23 | การปิดได้ไหม | นับ WFS ที่ `status ∈ blocking-statuses` (ค่าเริ่ม `{wait}`) ต้อง `≤ 1` | – | `[LW]:504-522` |
- **ไม่มี**การคำนวณเงิน/ภาษี/ส่วนลด/ยอดรวมจากสินค้าในโมดูลนี้ · `amount` กรอกเอง (6.5)
- ⚠️ C16 `lastActivity` จาก lai แปลงด้วย `Timestamp.toString()` → `LocalDateTime.parse` (รูปมีช่องว่าง ไม่ใช่ `T`) น่าจะได้ `null` เสมอ แล้วใช้วัน CA ใหม่สุดแทน (`[LR]:2367-2368` · `[LR]:2272-2276`) `(ยังไม่ยืนยันจากการรันจริง)`

---

## 9. ฝั่ง BFF (crm) และหน้าจอ

> ขอบเขต: war `crm` (JSF + servlet proxy, context `/triplesale`) ส่วนที่เรียก `/triplesale-service/api/v1/leads...` ของ backend (sm)
> ทุกข้ออ้างอิง `crm/<path>:บรรทัด` · ข้อที่อนุมานเอง = (ยังไม่ยืนยัน) · ไม่มีค่า secret / host / token ในเอกสารนี้

### 9.1 การเชื่อม upstream

#### 9.1.1 ค่าตั้ง (ชื่อ property เท่านั้น)
| เรื่อง | property / ค่า | ที่มา |
|---|---|---|
| base ของ backend (sm) | `triplesale.api.base` ใน `config.properties` | `crm/src/java/com/ace/utils/TriplesaleApi.java:24-33` |
| base ของ auth service | `triplesale.auth.base` | `crm/src/java/com/ace/utils/TriplesaleApi.java:39-46` |
| path กลุ่ม lead | hardcode `/triplesale-service/api/v1/leads` (ไม่มี property) | `crm/src/java/com/ace/utils/TriplesaleApi.java:280-282` |
| key เก่า `triplesale.api.lead.*` | ไม่มีใน config แล้ว (comment บอกว่าเคยพัง) | `crm/src/java/com/ace/utils/TriplesaleApi.java:263-268` |
| สวิตช์ด่านสิทธิ์ระดับหน้า | `triplesale.page.guard.enabled` (ไม่ตั้ง = เปิด) | `crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:198-203` |
| log ไฟล์ของ Data_API | `label.general.monitor.api` = `1`/`2` → เขียน URL + body + output ลง `AppUtils.saveLogs` | `crm/src/java/com/ace/utils/Data_API.java:446-452` |
| เมนู Log ในหน้าเว็บ | `triplesale.apilog.enabled` · `triplesale.apilog.max` (default 300) · `triplesale.apilog.require.superadmin` | `crm/src/java/com/ace/utils/ApiLog.java:9-12`, `crm/src/java/com/ace/utils/ApiLog.java:67-73` |
| key ของวิธี token แบบเก่า (ปิดเป็น comment แล้ว) | `triplesale.api.auth.username` · `triplesale.api.auth.password` · `triplesale.api.auth.deviceid` | `crm/src/java/com/ace/utils/TriplesaleApi.java:113-163` |

- หลาย servlet ต่อ URL เองเป็น `TriplesaleApi.base() + "/triplesale-service/api/v1/leads/..."` ไม่ได้ใช้ helper ใน `TriplesaleApi` ทุกตัว (เช่น `crm/src/java/com/ace/manage/content/LeadForwardServlet.java:83`) · helper ที่มีจริงใน `TriplesaleApi`: `leadGetLead`, `leadGetLeadDetail`, `leadChangeDemand`, `leadChangeFiscalMonth`, `leadChangeFiscalYear`, `leadClose`, `leadSchedules`, `leadSchedulesCancel`, `leadActivityGroups`, `leadContactActivities`, `leadForwardAssignees`, `leadAssign` (`crm/src/java/com/ace/utils/TriplesaleApi.java:288-396`)

#### 9.1.2 token
- token ของผู้ใช้อยู่ใน session attribute `ss_access_token` · `LoginProxyServlet.finishLogin` เก็บ `ss_access_token`, `ss_refresh_token`, `ss_token_expires` (= เวลาปัจจุบัน + `expires_in` วินาที, default 3600) (`crm/src/java/com/ace/spring/servlet/login/LoginProxyServlet.java:654-668`) · ไม่พบโค้ดที่ใช้ `ss_refresh_token` ขอ token ใหม่ในกลุ่ม lead (ยังไม่ยืนยันทั้งระบบ) ·
- role ของผู้ใช้อ่านจาก session `ss_roles` (`crm/src/java/com/ace/utils/SessionRoles.java:238`) · `SessionRoles.hasRole("A,B")` = มีตัวใดตัวหนึ่ง · super_admin ผ่านทุก role (`crm/src/java/com/ace/utils/SessionRoles.java:144-165`)
- `TriplesaleApi.authTokenFresh()` อ่านจาก session ของ request ปัจจุบัน (ThreadLocal `CurrentRequest`) แล้วตัดคำนำหน้า `Bearer ` ออก · ไม่มี session = คืน `""` (`crm/src/java/com/ace/utils/TriplesaleApi.java:86-111`)
- ชื่อเมธอดยังเป็น "Fresh" แต่ไม่ได้ refresh จริงแล้ว · โค้ด auto-refresh แบบเก่า (ขอ token ด้วย user/password ใน config) ถูก comment ทิ้ง (`crm/src/java/com/ace/utils/TriplesaleApi.java:113-163`)
- `Data_API.send*` เติม header `Authorization: Bearer <token>` เอง (`crm/src/java/com/ace/utils/Data_API.java:419`, `:611`, `:676`, `:745`, `:794`)
- ไม่มีการส่ง `Accept-Language` ไป backend · servlet แปลชื่อจังหวัด/ประเทศเองตามภาษา UI (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:112-130`)

#### 9.1.3 ด่าน login / สิทธิ์ ก่อนถึง servlet
- `SessionTokenFilter` ครอบ `/pages/*`, `/board/*`, `/rvapi`, `/dashboardapi`, `/dashboard/*`, `/golddashboard/*`, `/api/*` ฯลฯ (`crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:46-53`) → servlet lead ทุกตัวในเอกสารนี้อยู่หลัง filter นี้
- ไม่ผ่านเมื่อ: ไม่มี `ss_access_token` (`NO_TOKEN`) หรือเลยเวลา `ss_token_expires` (`TOKEN_EXPIRED` + ลบ token ออกจาก session) (`crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:66-97`)
- รูปการตอบ: JSF ajax → partial-response redirect · หน้า `.face/.xhtml` → 302 ไป `/index.face?auth=<code>` · API → **401** `{"authRequired":true,"responseCode":"NO_TOKEN|TOKEN_EXPIRED","message":"..."}` (`crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:104-137`)
- ด่าน role ระดับหน้า: หน้า `lead`, `lead_detail`, `lead_detail_step`, `lead_detail_sub1`, `lead_detail_sub3`, `lead_step` ต้องมี `FEATURE_CRM_Lead` (`crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:74-80`) · ไม่มี = 403 หน้า HTML (`crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:234-271`) · ด่านนี้ตรวจเฉพาะหน้า ไม่ตรวจ API (`crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:153-156`)
- ระดับ servlet: มีแค่ `LeadsBoardServlet` และ `LeadDetailServlet` ที่ตรวจ role `CRM_Lead_View` เอง (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:36-55`, `crm/src/java/com/ace/manage/content/LeadDetailServlet.java:37-59`) · servlet เขียนข้อมูล (update/forward/return/close/materials/accessors/assign) **ไม่ตรวจ role เอง** ปล่อยให้ backend ตัดสิน (ซึ่ง backend ก็แค่ log ถ้า `permission.enforce=false` — ส่วน 2 · ด่านระดับคนใน 6.0 เป็นตัวบล็อกจริงตัวเดียว)

#### 9.1.4 ตัวยิง HTTP กลาง (`com.ace.utils.Data_API`)
| เมธอด | พฤติกรรมเมื่อ backend ไม่ใช่ 2xx | timeout | ที่มา |
|---|---|---|---|
| `sendGET` | คืน `""` (body error แค่ log + เข้าเมนู Log) | connect/read 240000 ms | `crm/src/java/com/ace/utils/Data_API.java:406-457`, `crm/src/java/com/ace/utils/Data_API.java:228-251` |
| `sendGETWithStatus` | คืน `PostResult(status, body)` ทั้ง error body · status 0 = ต่อไม่ได้ | 240000 ms | `crm/src/java/com/ace/utils/Data_API.java:249-293` |
| `sendPOST` / `sendPOSTWithStatus` | คืน body ของ error ด้วย (อ่าน error stream) · `sendPOST` ไม่บอก status | ไม่ตั้ง (ยังไม่ยืนยันค่า default) | `crm/src/java/com/ace/utils/Data_API.java:570-662` |
| `sendPUT` | คืน body ของ error ด้วย | ไม่ตั้ง | `crm/src/java/com/ace/utils/Data_API.java:664-728` |
| `sendPATCH` | คืน body ดิบทุกกรณี (HttpClient) | ไม่ตั้ง | `crm/src/java/com/ace/utils/Data_API.java:734-772` |
| `sendPatchRequest(url, body, token)` | คืน body ดิบ · ไม่แนบ Authorization ถ้า token ว่าง | ไม่ตั้ง | `crm/src/java/com/ace/utils/Data_API.java:1138-1170` |
| `sendDELETE` | ห่อเป็น `{"status":n,"success":bool,"message":"<body>"}` | ไม่ตั้ง | `crm/src/java/com/ace/utils/Data_API.java:774-825` |

- ผลกระทบ: servlet แบบ GET ที่ใช้ `sendGET` **มองไม่เห็น error ของ backend** → ส่งต่อให้หน้าเว็บเป็น HTTP 200 + `{"status":204,"message":"no content"}` (เช่น `crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:54-57`)
- servlet แบบ POST/PATCH/PUT ส่ง body ของ backend (รวม error envelope) ต่อด้วย **HTTP 200 เสมอ** · หน้าเว็บต้องอ่าน `status` ใน JSON เอง (เช่น `crm/src/java/com/ace/manage/content/LeadCloseServlet.java:66-81`)
- หัว HTTP ที่ส่งเสมอ: `User-Agent: Mozilla/5.0`, `Content-Type: application/json; charset=UTF-8` (`crm/src/java/com/ace/utils/Data_API.java:35`, `crm/src/java/com/ace/utils/Data_API.java:416-417`)
- URL ผ่าน `kom.util.tis2UTF8.convert(...)` ก่อนยิง (`crm/src/java/com/ace/utils/Data_API.java:413`)

#### 9.1.5 helper error ของกลุ่ม lead (`LeadBoardView`)
- `leadErrorJson(status, message)` → `{"status":s,"message":m,"error":{"code":s,"message":m}}` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:379-388`)
- `unwrapLeadResult(pr)` → สำเร็จเมื่อ HTTP 200 + envelope `status==200` + มี `result` → คืน `result` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:394-407`)
- `leadErrorResult(pr, defaultMsg)` → HTTP 200 แต่ envelope ไม่ใช่ 200 = ใช้ status ใน envelope (≥400) ไม่งั้น 502 · ต่อไม่ได้ (status<100) = 502 · มี body JSON = ส่งต่อดิบ ไม่มี = สร้างด้วย `leadErrorJson` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:414-433`)
- `patchLeadJson(path, body)` = `Data_API.sendPatchRequest` + token · พัง = `""` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:466-474`)
- `putLeadJson(path, body)` = `Data_API.sendPUT` + token (`crm/src/java/com/ace/manage/content/LeadBoardView.java:477-485`)

#### 9.1.6 logging
- ทุก `Data_API.send*` บันทึกลง `ApiLog` (in-memory ต่อ session, ring buffer, ตัด body 4000 ตัวอักษร, เก็บสูงสุด 30 session) (`crm/src/java/com/ace/utils/ApiLog.java:1-16`, `crm/src/java/com/ace/utils/ApiLog.java:110-126`)
- เมนู Log ดูได้เฉพาะ super_admin โดย default (`REQUIRE_SUPER_ADMIN = true`) (`crm/src/java/com/ace/utils/ApiLog.java:47-73`)
- ⚠ `Data_API` พิมพ์คำสั่ง curl ลง log พร้อม token จริง (`CURL_DUMP_ENABLED = true`, `CURL_DUMP_SHOW_TOKEN = true`) (`crm/src/java/com/ace/utils/Data_API.java:40-54`) · ระบบใหม่ห้ามทำแบบนี้
- request ที่ error: พิมพ์ request body / response body (ตัด 2000 ตัวอักษร) ลง `System.err` (`crm/src/java/com/ace/utils/Data_API.java:643-647`)
- `LeadMaterialsServlet` แบบ DELETE ยิงเองด้วย `HttpURLConnection` ไม่ผ่าน `Data_API` → ไม่เข้า `ApiLog` (`crm/src/java/com/ace/manage/content/LeadMaterialsServlet.java:74-107`)

### 9.2 ตาราง servlet → upstream (ทั้งหมด)

> URL ฝั่ง browser = `<context>/<path>` (context จริง `/triplesale`; comment ในโค้ดเขียน `/triplesalemain` หรือ `/triple_sale_demo` เป็นของเก่า) · upstream ทุกเส้น = `{triplesale.api.base}/triplesale-service/api/v1/...` ยกเว้นที่ระบุ
> "HTTP ที่ตอบ browser" = รหัสที่ servlet ตั้งเอง · คำว่า "200 เสมอ" = ส่ง body ของ backend ต่อโดยไม่ copy status

#### 9.2.1 servlet ที่หน้า lead / lead_detail ใช้ (ยิง `/leads...` ตรง)
| # | Servlet class | URL (method) | upstream method + path | params ที่เพิ่ม / แปลง | transform | errors → browser | cite |
|---|---|---|---|---|---|---|---|
| 1 | `LeadsBoardServlet` | `/board/leads` (GET) | GET `/leads?viewMode&movementTypeId&activityGroupId&activityStepId&search&showClosed&dateRangeType&dateFrom&dateTo&provinceId&districtId&activeStatus&saleGroupId&employeeId&tagIds&sortBy&page&perPage` | default `viewMode=board`, `sortBy=txdate_desc`, `page=1`, `perPage=20` · ส่งเฉพาะ param ที่มีค่า · `search` URL-encode · ไม่ส่ง `salePersonId` (ส่ง `""`) | คืน `result` ของ envelope ดิบ + แปลชื่อจังหวัด/เขต/ประเทศตามภาษา UI ใน `leads.items[]` และ `kanban[].items[]` | ไม่มี role `CRM_Lead_View` → 200 `[]` · backend พัง/ไม่ใช่ 200 → 200 `[]` · exception → 500 `[]` | `crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:49-97`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:125-214` |
| 2 | `LeadDetailServlet` | `/board/lead` (GET `id`, `activityGroupId`) | GET `/leads/{id}[?activityGroupId=]` | แนบ `activityGroupId` เมื่อมีค่า | สำเร็จ = คืน `result` + เติม `prospect.currentCityNameI18n / currentDistrictNameI18n / currentCountryNameI18n` | ไม่มี role → 403 `{status,message,error}` · backend error → status จริง + body ของ backend (ไม่มี body = สร้างเอง) · ต่อไม่ได้ → 502 · exception → 500 | `crm/src/java/com/ace/manage/content/LeadDetailServlet.java:51-128`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:355-433` |
| 3 | `LeadUpdateServlet` | `/board/lead-update?action=` (POST form params) | `target-year` → PATCH `/leads/target-year` · `target-month` → PATCH `/leads/target-month` · `amount` → PATCH `/leads/amount` · `tags` → **PUT** `/leads/{leadId}/tags` · `assign` → PATCH `/leads/assign` · `active-status` → PATCH `/leads/active-status` · `demand` → PATCH `/leads/demand` | สร้าง body JSON จาก form param (ดู 9.3.3) · `leadId` ผิดรูป = 0 · `amount` ผิดรูป = 0 | ส่ง body ของ backend ต่อดิบ · ว่าง = `{}` | action ไม่รู้จัก → 400 · exception → 500 `{"status":500,"message":"server error"}` · backend error → **200** + body error | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:31-154` |
| 4 | `LeadForwardServlet` | `/board/lead/forward` (POST JSON) | POST `/leads/{leadId}/forward` | ตัด `leadId` ไปไว้ใน path · ส่ง `targets` เสมอ · `currentActivityGroupId` เฉพาะ >0 · `remark` เฉพาะไม่ว่าง | ส่ง body ต่อดิบ · ว่าง = `{"status":204,"message":"no content"}` | ขาด `leadId`/`targets` → 400 · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadForwardServlet.java:34-99` |
| 5 | `LeadForwardGroupsServlet` | `/board/lead/forward-groups` (GET `leadId`, `currentActivityGroupId`) | GET `/leads/{leadId}/forward-groups[?currentActivityGroupId=]` | URL-encode param | passthrough | ขาด `leadId` → 400 · backend error → 200 `{"status":204,"message":"no content"}` · exception → 500 | `crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:29-69` |
| 6 | `LeadForwardEmployeesServlet` | `/board/lead/forward-employees` (GET `leadId`, `activityGroupId`, `currentActivityGroupId`) | GET `/leads/{leadId}/forward-employees?activityGroupId&currentActivityGroupId` | ส่งเฉพาะที่มีค่า | passthrough | เหมือน #5 | `crm/src/java/com/ace/manage/content/LeadForwardEmployeesServlet.java:30-78` |
| 7 | `LeadReturnServlet` | `/board/lead/return` (POST JSON) | POST `/leads/{leadId}/return` | body `{currentActivityGroupId, returnToActivityGroupId, remark}` (remark ส่งเสมอ แม้ว่าง) | passthrough | ขาด/≤0 → 400 · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadReturnServlet.java:31-91` |
| 8 | `LeadReturnGroupsServlet` | `/board/lead/return-groups` (GET `leadId`, `currentActivityGroupId`) | GET `/leads/{leadId}/return-groups[?currentActivityGroupId=]` | URL-encode | passthrough | เหมือน #5 | `crm/src/java/com/ace/manage/content/LeadReturnGroupsServlet.java:30-69` |
| 9 | `LeadCloseServlet` | `/board/lead/close` (POST JSON) | POST `/leads/{leadId}/close` body `{"outcome":"sold"\|"lost"}` | รับเฉพาะ `sold` / `lost` | passthrough | ค่าอื่น/ขาด → 400 · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadCloseServlet.java:29-82` |
| 10 | `LeadCloseStepServlet` | `/board/lead/close-step` (POST JSON) | POST `/leads/{leadId}/close-step` body `{wfsId, remark}` | `wfsId` ต้อง >0 | passthrough | ขาด → 400 · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadCloseStepServlet.java:30-87` |
| 11 | `LeadMaterialsServlet` | `/board/lead-materials` (POST / DELETE JSON) | POST `/leads/materials` · DELETE `/leads/materials` (มี body) | ส่ง body ต่อดิบ ไม่ตรวจอะไร | passthrough · ว่าง = `{}` | exception → 500 + `{}` · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadMaterialsServlet.java:47-107` |
| 12 | `LeadAccessorAddServlet` | `/board/lead/accessor-add?leadId=` (POST JSON `{employeeIds:[...]}`) | POST `/leads/{leadId}/accessors` | body ส่งต่อดิบ | passthrough · ว่าง = `{}` | ขาด `leadId`/body → 400 · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/LeadAccessorAddServlet.java:31-75` |
| 13 | `LeadAccessorsSearchServlet` | `/board/lead/accessors?leadId=` (GET) | GET `/leads/{leadId}/accessors?all=true` | บังคับ `all=true` · ไม่ส่ง `searchText/page/perPage` | passthrough | เหมือน #5 | `crm/src/java/com/ace/manage/content/LeadAccessorsSearchServlet.java:29-65` |
| 14 | `AssignLeadServlet` | `/board/lead-assign` (POST JSON) | PATCH `/leads/assign` | body ส่งต่อดิบ | passthrough · ว่าง = `{}` | body ว่าง → 400 `{"error":"body required"}` · exception → 500 · backend error → 200 + body | `crm/src/java/com/ace/manage/content/AssignLeadServlet.java:30-66` |
| 15 | `LeadContactHistoryServlet` | `/board/lead/contact-history?leadId=` (GET) | GET `/leads/{leadId}/contact-history` | – | passthrough · ว่าง = `{}` | ขาด → 400 · backend error → 200 `{}` · exception → 500 `{}` | `crm/src/java/com/ace/manage/content/LeadContactHistoryServlet.java:29-63` |
| 16 | `ActivityGroupsServlet` | `/board/activity-groups?leadId=` (GET) | GET `/leads/{leadId}/activity-groups` | – | UI อังกฤษ → เขียนทับ `result[].name` ด้วยคำแปลตาม `code` | ขาด → 400 · backend error → 200 `{}` · exception → 500 `{}` | `crm/src/java/com/ace/manage/content/ActivityGroupsServlet.java:31-65`, `crm/src/java/com/ace/utils/MasterDataI18n.java:99` |
| 17 | `ActivityStepsServlet` | `/board/activity-steps?leadId=&activityGroupId=` (GET) | GET `/leads/{leadId}/activity-steps[?activityGroupId=]` | – | คืน `result[]` ที่ **ถูกตัดเหลือ** `id, code, name, nameTh, colorCode, attachFile, postCode, employee` (ผ่าน `MasterDataItemBean`) | ขาด → 400 `[]` · backend error → 200 `[]` · exception → 500 `[]` | `crm/src/java/com/ace/manage/content/ActivityStepsServlet.java:22-61`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:235-258`, `crm/src/java/com/ace/manage/bean/MasterDataItemBean.java:78` |
| 18 | `ForwardAssigneesServlet` | `/board/forward-assignees?id=&activityStepId=` (GET) | GET `/leads/{id}/forward-assignees[?activityStepId=]` ⚠ **ไม่อยู่ใน LeadController** | – | passthrough · ว่าง = `{"status":200,"result":[]}` | ขาด `id` → 400 · exception → 500 | `crm/src/java/com/ace/manage/content/ForwardAssigneesServlet.java:27-61`, `crm/src/java/com/ace/utils/TriplesaleApi.java:390-392` |
| 19 | `ContactActivitiesServlet` | `/board/contact-activities` (POST JSON) | POST `/leads/{leadId}/contact-activities` | ตัด `leadId` ออกจาก body · แปลง `channel` เป็นป้าย o2o (`call_out`→`Call Out` ฯลฯ) | passthrough | JSON เสีย/ขาด `leadId` → 400 · **copy status ของ backend** (ต่อไม่ได้ = 502) · exception → 500 | `crm/src/java/com/ace/manage/content/ContactActivitiesServlet.java:35-102`, `crm/src/java/com/ace/utils/ContactChannel.java:40-77` |
| 20 | `LeadCreateServlet` (`com.ace.spring.servlet`) | `/board/lead-create` (POST JSON) | POST `/leads` (create from prospect) แล้ว (ถ้ามี `employeeId`) PATCH `/leads/assign` | ต้องมี `prospectId`, `movementTypeId` >0 · `saleGroupId` ไม่ส่ง = ค่าคงที่ในโค้ด · `procedureGroupId`, `assignToId` ส่งเฉพาะ >0 · ไม่ส่ง `employeeId` ใน POST | เติม `ownerAssigned` / `ownerAssignMessage` ลง response | ขาด → 400 · backend ว่าง → 200 `{"status":502,...}` · exception → 500 | `crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:33-167` |
| 21 | `ProspectLeadsServlet` | `/board/prospect-leads?prospectId=&keyword=` (GET) | GET `/master-data/movement-types/LD` แล้ว GET `/leads?viewMode=list&page=1&perPage=100&movementTypeId&search` ทีละผลิตภัณฑ์ + ทีละกลุ่มใน `wfStepSummary` ที่ `count>0` | กรอง `prospectId` ฝั่ง BFF · กันซ้ำด้วย id | คืน `{status:200,total,result:[{id,txNo,txDate,leadStatus,activeStatus,movementTypeName,employeeName,salePersonName,saleGroupName,amount,activityGroupId}]}` เรียง `txDate` ใหม่→เก่า | ขาด `prospectId` → 400 · exception → 500 · เส้นย่อยพลาด = ข้าม | `crm/src/java/com/ace/manage/content/ProspectLeadsServlet.java:58-246` |

#### 9.2.2 servlet ที่เกี่ยวกับ lead แต่ upstream ไม่ใช่ `/leads...` (ไว้เทียบ)
| Servlet class | URL (method) | upstream | หมายเหตุ | cite |
|---|---|---|---|---|
| `AddScheduleServlet` | `/board/schedule/add` (POST JSON) | POST `/schedules` (ไม่ใช่ `/leads/schedules`) | ลบ `movementTypeId` · map `activityGroupId` → `procedureGroupId` ถ้ายังไม่มี · ว่าง = `{"status":201,"success":true}` · body status ≥400 → copy เป็น HTTP status | `crm/src/java/com/ace/manage/content/AddScheduleServlet.java:30-95` |
| `EditScheduleServlet` | `/board/schedule/edit` (POST/PATCH JSON) | PATCH `/schedules/{id}` | ลบ `leadId`, ย้าย `id` ไป path · ว่าง = `{"status":200,"success":true}` | `crm/src/java/com/ace/manage/content/EditScheduleServlet.java:20-75` |
| `ScheduleStatusServlet` | `/board/schedule/status` (POST `{id, completed}`) | PATCH `/schedules/{id}` body `{id, status:"success"\|"doing"}` | ติ๊กงานเสร็จ/ไม่เสร็จ · ไม่ใช่ JSON = 502 | `crm/src/java/com/ace/manage/content/ScheduleStatusServlet.java:34-106` |
| `ActivityDetailServlet` | `/board/activity-detail?id&wfsId&txNo&all&activityGroupId` (GET) | GET `/leads/{id}[?activityGroupId]` (แนบกลุ่มแล้วพลาด = ลองใหม่ไม่แนบ) | หน้า activity (การติดต่อ) · map เป็น `{customer_name, location, interest, phone, ...}` · error → status จริง | `crm/src/java/com/ace/manage/content/ActivityDetailServlet.java:27-89`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:1426-1470` |
| `ActivityListServlet` | `/board/activity-list` (GET) | GET `/contact-activities` (+ GET `/leads/{id}/contact-history` เฉพาะ lead ที่ `groupCount>1`) · config `activity.list.source=aggregate` = ย้อนไปใช้ GET `/leads` ทุกหน้า + contact-history ทีละ lead | หน้า activity · ไม่ใช่หน้า lead | `crm/src/java/com/ace/manage/content/ActivityListServlet.java:28-82`, `crm/src/java/com/ace/manage/content/ContactActivityApiService.java:1-20`, `crm/src/java/com/ace/manage/content/ContactActivityApiService.java:554-582` |
| `ContactActivitiesListServlet` | `/api/v1/contact-activities` (GET) | GET `/leads` (ดึงทุกหน้า สูงสุด `activity.list.maxrows` default 1000, หน้าละ `activity.list.perpage` default 200) + GET `/leads/{id}/contact-history` ต่อ lead (parallel stream) | เลียนแบบ backend `/contact-activities` · alias `procedureGroupId→activityGroupId`, `procedureId→activityStepId`, `contactName→search`, `appointmentFrom/To→dateRangeType=lastAppointmentDate` | `crm/src/java/com/ace/manage/content/ContactActivitiesListServlet.java:25-79`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:993-1253`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:1633-1706` |
| `RvApiServlet` | `/rvapi?action=leads&search=` (GET) | GET `/rv/leads?page=0&pageSize=500[&search=]` (คนละ controller) | normalize เป็น `result:[{leadId, code, name, txNo, employeeName, leadStatus}]` · ตัดแถวที่ไม่มี `prospectCode` | `crm/src/java/com/ace/spring/servlet/RvApiServlet.java:1-17`, `crm/src/java/com/ace/spring/servlet/RvApiServlet.java:84-86`, `crm/src/java/com/ace/manage/content/RvApiService.java:170-216` |
| `Dashboard*Lead*` / `GoldDashboard*Lead*` | ดู 9.3.24 | dashboard service (`triplesale.api.dashboard`) ไม่ใช่ `/leads` | – | 9.3.24 |

#### 9.2.3 JSF bean / class อื่นที่ยิง `/leads...` เอง (ไม่ผ่าน servlet)
| Class | method | upstream | ใช้ที่ไหน | cite |
|---|---|---|---|---|
| `LeadView` (`@Named("leadView")`, ViewScoped) | `api_getlead_detail` | GET `/leads/{id}` | หน้าเก่า `lead_step` / `lead_detail_step` / `lead_detail_sub*` (ดู 9.4) | `crm/src/java/com/ace/manage/content/LeadView.java:698-714` |
| `LeadView` | `patchLeadField` (month / yearCode / demand) | PATCH `/leads/target-month`, `/leads/target-year`, `/leads/demand` | หน้าเก่า | `crm/src/java/com/ace/manage/content/LeadView.java:1119-1190` |
| `LeadView` | list ของ `lead_step` | GET `/leads?...` | หน้าเก่า | `crm/src/java/com/ace/manage/content/LeadView.java:1296` |
| `LeadView` | ปิด lead | POST `/leads/{id}/close` | หน้าเก่า | `crm/src/java/com/ace/manage/content/LeadView.java:1458-1485` |
| `LeadView` | เพิ่ม / แก้ / ยกเลิก นัดหมาย | POST `/leads/schedules` · PATCH `/leads/schedules` · POST `/leads/schedules/cancel` ⚠ **cancel ไม่อยู่ใน LeadController** (comment บอก 404) | หน้าเก่า | `crm/src/java/com/ace/manage/content/LeadView.java:3716-3823`, `crm/src/java/com/ace/manage/content/LeadView.java:3918-3939`, `crm/src/java/com/ace/manage/content/LeadView.java:3991-3997`, `crm/src/java/com/ace/utils/TriplesaleApi.java:337-356` |
| `ContractView` | `assignOwnerToCreatedLead` + `findLeadIdByProspect` | GET `/leads?viewMode=list&sortBy=txdate_desc&page=1&perPage=..&movementTypeId=` แล้ว PATCH `/leads/assign` | หน้า contracts (ลูกค้า) หลังสร้าง prospect | `crm/src/java/com/ace/manage/content/ContractView.java:3339-3399` |
| `AiHubCustomerData` | สรุปลูกค้า (AI) | `ProspectLeadsServlet.leadsOf` + GET `/leads/{id}` ต่อใบ | หน้า AI hub | `crm/src/java/com/ace/spring/servlet/AiHubCustomerData.java:149` |

#### 9.2.4 endpoint ของ LeadController ที่ **ไม่มี** BFF ตัวไหนเรียก (จาก grep `src/java`)
- `GET` / `PATCH /leads/{leadId}/contact-activities/{caTxNo}` — ไม่พบใน Java (grep `contact-activities/` ไม่เจอ)
- `GET` / `POST /leads/{id}/tags` และ `DELETE /leads/{id}/tags/{tagId}` — BFF ใช้แค่ `PUT /leads/{id}/tags` (`crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:76-94`)
- `GET /leads/{id}/accessors` แบบมี `page/perPage/searchText` — BFF ส่ง `all=true` อย่างเดียว (`crm/src/java/com/ace/manage/content/LeadAccessorsSearchServlet.java:49`)
- `GET /leads/{id}/forward-steps` — grep `forward-steps` ใน `.java/.xhtml/.js` ไม่เจอ
- `POST` / `PATCH /leads/schedules` — มีแค่ `LeadView` (หน้าเก่า) · หน้า lead_detail ปัจจุบันใช้ `/schedules` แทน (ยังไม่ยืนยันว่าหน้าไหนยังเรียก `LeadView` จริง ดู 9.4)

#### 9.2.5 path ที่ BFF เรียกแต่ **ไม่อยู่ใน** รายการ LeadController
- `GET /leads/{id}/forward-assignees` (`crm/src/java/com/ace/manage/content/ForwardAssigneesServlet.java:45`)
- `POST /leads/schedules/cancel` (`crm/src/java/com/ace/manage/content/LeadView.java:3992`) — comment ใน `TriplesaleApi` บอก backend ยังไม่ deploy (`crm/src/java/com/ace/utils/TriplesaleApi.java:337-353`)
- `PATCH /leads/amount` (`crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:72-73`) — อยู่ในรายการแล้ว (`PATCH /amount`) ✓
- `GET /rv/leads` (คนละ controller) · `GET /contact-activities` (คนละ controller) · `/schedules`, `/schedules/{id}` (คนละ controller)

### 9.3 รายละเอียดต่อ servlet

> ทุกตัว: ตั้ง `Content-Type: application/json; charset=UTF-8` · token = `TriplesaleApi.authTokenFresh()` (9.1.2) · ไม่มีตัวไหนรับ บริษัท / ผู้ใช้ จาก request (backend อ่านจาก token) · **ยกเว้นที่เขียนไว้ ไม่มีการเช็ค role** (มีแค่ #1 #2)
> "passthrough" = เอา string จาก `Data_API` เขียนตอบตรง ๆ ไม่ parse

#### 9.3.1 `LeadsBoardServlet` — `/board/leads` (GET)
- เช็ค `SessionRoles.hasRole("CRM_Lead_View")` ไม่ผ่าน = ตอบ `[]` HTTP 200 (ไม่ใช่ 403) (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:49-55`)
- อ่าน param + ค่าเริ่ม แล้วเรียก `LeadBoardView.fetchLeadsJson(...)` (static helper) (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:57-78`)
- `fetchLeadsJson` ประกอบ query เฉพาะค่าที่ไม่ว่าง · `page < 1 → 1` · `perPage < 1 → 20` · ไม่บังคับเพดาน perPage (`crm/src/java/com/ace/manage/content/LeadBoardView.java:125-214`)
- backend ตอบ `status != 200` หรือไม่ใช่ JSON → `"[]"` (ซ่อน error ทุกชนิด) (`crm/src/java/com/ace/manage/content/LeadBoardView.java:196-214`)
- แปลชื่อสถานที่: ภาษา `en` → ใส่ชื่อจังหวัด/เขตภาษาอังกฤษ · `th` → ชื่อประเทศภาษาไทย ทั้ง `leads.items[]` และ `kanban[].items[]` (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:131-182`)
- ⚠ `salePersonId` ที่หน้าส่งมาถูกทิ้ง (ส่ง `""` ให้ helper) (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:57-78`)

#### 9.3.2 `LeadDetailServlet` — `/board/lead` (GET)
- เช็ค role `CRM_Lead_View` → ไม่ผ่าน 403 + ข้อความ i18n `label.ld2.lead_no_permission` (`crm/src/java/com/ace/manage/content/LeadDetailServlet.java:51-59`)
- header กัน cache (`no-cache, no-store`) (`crm/src/java/com/ace/manage/content/LeadDetailServlet.java:43-47`)
- param `id` (บังคับ), `activityGroupId` (ไม่บังคับ) (`crm/src/java/com/ace/manage/content/LeadDetailServlet.java:61-68`)
- สำเร็จ: คืน `result` (ไม่ใช่ envelope) + เติมชื่อสถานที่ 3 ช่อง `...NameI18n` ใน `prospect` (`crm/src/java/com/ace/manage/content/LeadDetailServlet.java:76-80`, `crm/src/java/com/ace/manage/content/LeadDetailServlet.java:109-128`)
- error: `LeadBoardView.leadErrorResult` → status จริงของ backend · envelope 200 แต่ไม่มี `result` = ใช้ `status` ใน envelope หรือ 502 · status < 100 = 502 · body ว่าง = ข้อความ i18n `label.ld2.lead_load_failed_default` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:414-433`, `crm/src/java/com/ace/manage/content/LeadDetailServlet.java:83-87`)

#### 9.3.3 `LeadUpdateServlet` — `/board/lead-update` (POST, form param `action`)
| action | form param | upstream | body | cite |
|---|---|---|---|---|
| `target-year` | `leadId`, `yearCode` | PATCH `/leads/target-year` | `{leadId, yearCode}` (yearCode เป็น string) | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:44-53` |
| `target-month` | `leadId`, `month` | PATCH `/leads/target-month` | `{leadId, month:int}` | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:54-63` |
| `amount` | `leadId`, `amount` | PATCH `/leads/amount` | `{leadId, amount:BigDecimal}` · parse ไม่ได้ = **0** | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:64-75` |
| `tags` | `leadId`, `tagIds` (คั่น `,`) | **PUT** `/leads/{leadId}/tags` | `{tagIds:[long]}` (แทนทั้งชุด) · ค่าที่ parse ไม่ได้ถูกข้าม (ยังไม่ยืนยัน) | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:76-94` |
| `assign` | `leadId`, `saleGroupId?`, `salePersonId?`, `employeeId?` | PATCH `/leads/assign` | ใส่เฉพาะช่องที่ส่งมา | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:95-108` |
| `active-status` | `leadId`, `activeStatus` | PATCH `/leads/active-status` | `{leadId, activeStatus}` | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:109-118` |
| `demand` | `leadId`, `demand` | PATCH `/leads/demand` | `{leadId, demand}` | `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:119-128` |
- action อื่น → 400 (`crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:129-131`) · `leadId` parse ไม่ได้ → 0 แล้วยังยิงต่อ (`crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:152-154`)
- ไม่ตรวจค่าใด ๆ ฝั่ง BFF (เดือน 1–12, ปี, ค่า activeStatus) → ปล่อยให้ backend ตัดสิน (ยังไม่ยืนยันว่า backend ตรวจ)

#### 9.3.4 `LeadForwardServlet` — `/board/lead/forward` (POST JSON)
- รับ `{leadId, targets:[{activityGroupId, activityStepId, assigneeEmployeeId}], currentActivityGroupId?, remark?}` (`crm/src/java/com/ace/manage/content/LeadForwardServlet.java:1-13`)
- ตรวจ: `leadId` มีค่า + `targets` ไม่ว่าง ไม่งั้น 400 (`crm/src/java/com/ace/manage/content/LeadForwardServlet.java:64-71`)
- ส่ง upstream `{targets, currentActivityGroupId (เมื่อ >0), remark (เมื่อไม่ว่าง)}` (`crm/src/java/com/ace/manage/content/LeadForwardServlet.java:75-84`)
- ไม่ตรวจข้างใน `targets` (id ≤ 0 / ซ้ำ) → backend ตัดสิน

#### 9.3.5 `LeadForwardGroupsServlet` — `/board/lead/forward-groups` (GET)
- ใช้ตอนเปิดหน้า lead_detail (preload ปุ่มส่งต่อ) (`crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:1-9`)
- `sendGET` → backend error กลายเป็น `{"status":204,"message":"no content"}` HTTP 200 (`crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:33-57`)

#### 9.3.6 `LeadForwardEmployeesServlet` — `/board/lead/forward-employees` (GET)
- param `leadId` (บังคับ), `activityGroupId` (กลุ่มปลายทาง), `currentActivityGroupId` (`crm/src/java/com/ace/manage/content/LeadForwardEmployeesServlet.java:34-66`)
- พฤติกรรม error เหมือน 9.3.5

#### 9.3.7 `LeadReturnServlet` — `/board/lead/return` (POST JSON)
- รับ `{leadId, currentActivityGroupId, returnToActivityGroupId, remark}` · 3 ตัวแรกต้อง >0 ไม่งั้น 400 (`crm/src/java/com/ace/manage/content/LeadReturnServlet.java:61-67`)
- ส่ง `{currentActivityGroupId, returnToActivityGroupId, remark}` (`crm/src/java/com/ace/manage/content/LeadReturnServlet.java:70-79`)
- BFF ไม่บังคับ `remark` (ยังไม่ยืนยันว่าหน้าบังคับหรือไม่ ดู 9.5)

#### 9.3.8 `LeadReturnGroupsServlet` — `/board/lead/return-groups` (GET)
- param `leadId`, `currentActivityGroupId` → GET `/leads/{id}/return-groups` (`crm/src/java/com/ace/manage/content/LeadReturnGroupsServlet.java:33-57`) · error เหมือน 9.3.5

#### 9.3.9 `LeadCloseServlet` — `/board/lead/close` (POST JSON)
- รับ `{leadId, outcome}` · `outcome` ต้องเป็น `sold` หรือ `lost` ไม่งั้น 400 (`crm/src/java/com/ace/manage/content/LeadCloseServlet.java:55-62`)
- ส่ง `{"outcome": ...}` (`crm/src/java/com/ace/manage/content/LeadCloseServlet.java:66-67`)
- ไม่ส่งเหตุผล/หมายเหตุการปิด (ไม่มีช่องใน body)

#### 9.3.10 `LeadCloseStepServlet` — `/board/lead/close-step` (POST JSON)
- รับ `{leadId, wfsId, remark}` · `wfsId > 0` (`crm/src/java/com/ace/manage/content/LeadCloseStepServlet.java:58-64`) → ส่ง `{wfsId, remark}` (`crm/src/java/com/ace/manage/content/LeadCloseStepServlet.java:68-72`)

#### 9.3.11 `LeadMaterialsServlet` — `/board/lead-materials` (POST / DELETE)
- POST: body ส่งต่อดิบ → POST `/leads/materials` · ไม่ตั้ง request encoding UTF-8 ก่อนอ่าน body (ภาษาไทยอาจเพี้ยน ยังไม่ยืนยัน) (`crm/src/java/com/ace/manage/content/LeadMaterialsServlet.java:47-62`)
- DELETE: ยิงเองด้วย `HttpURLConnection` (DELETE มี body) → DELETE `/leads/materials` · ไม่ตั้ง timeout · ไม่เข้า ApiLog (`crm/src/java/com/ace/manage/content/LeadMaterialsServlet.java:64-107`)
- รูป body ไม่ได้กำหนดใน BFF (ดู 9.5 ว่าหน้าส่งอะไร)

#### 9.3.12 `LeadAccessorAddServlet` — `/board/lead/accessor-add?leadId=` (POST JSON)
- `leadId` อยู่ใน query · body `{employeeIds:[...]}` ส่งต่อดิบ → POST `/leads/{leadId}/accessors` (`crm/src/java/com/ace/manage/content/LeadAccessorAddServlet.java:40-69`)
- ขาด `leadId` → 400 `missing param: leadId` · body ว่าง → 400 `body required` (`crm/src/java/com/ace/manage/content/LeadAccessorAddServlet.java:42-55`)

#### 9.3.13 `LeadAccessorsSearchServlet` — `/board/lead/accessors?leadId=` (GET)
- ยิง `.../accessors?all=true` เสมอ (ไม่แบ่งหน้า ไม่ค้นฝั่ง server) (`crm/src/java/com/ace/manage/content/LeadAccessorsSearchServlet.java:49-53`) · ค้นหาทำฝั่ง JS (ดู 9.5)

#### 9.3.14 `AssignLeadServlet` — `/board/lead-assign` (POST JSON)
- body `{leadId, employeeId, salePersonId, saleGroupId, wfsId}` ส่งต่อดิบ → PATCH `/leads/assign` ผ่าน `Data_API.sendPATCH` (`crm/src/java/com/ace/manage/content/AssignLeadServlet.java:39-60`)
- ใช้ตอน "เพิ่มการติดต่อ" กับ lead ที่ยังไม่มีผู้รับผิดชอบ (`crm/src/java/com/ace/manage/content/AssignLeadServlet.java:8`)

#### 9.3.15 `LeadContactHistoryServlet` — `/board/lead/contact-history?leadId=` (GET)
- → GET `/leads/{id}/contact-history` · backend error / exception → `{}` (`crm/src/java/com/ace/manage/content/LeadContactHistoryServlet.java:33-57`)

#### 9.3.16 `ActivityGroupsServlet` — `/board/activity-groups?leadId=` (GET)
- → `TriplesaleApi.leadActivityGroups(leadId)` แล้ว `MasterDataI18n.translateEnvelopeResult(json, lang)` (ภาษาอังกฤษเท่านั้นที่ทับ `name`) (`crm/src/java/com/ace/manage/content/ActivityGroupsServlet.java:35-58`, `crm/src/java/com/ace/utils/MasterDataI18n.java:99`)

#### 9.3.17 `ActivityStepsServlet` — `/board/activity-steps` (GET)
- → GET `/leads/{id}/activity-steps[?activityGroupId=]` ผ่าน `fetchMasterArrayJson` → คืน array ที่ normalize แล้ว (เหลือ 8 ช่อง) (`crm/src/java/com/ace/manage/content/ActivityStepsServlet.java:26-55`, `crm/src/java/com/ace/manage/content/LeadBoardView.java:235-258`)
- ⚠ ช่องอื่นของ backend (เช่น สถานะขั้นตอน / ลำดับ) หายระหว่างทาง (ยังไม่ยืนยันว่าหน้าต้องใช้)

#### 9.3.18 `ForwardAssigneesServlet` — `/board/forward-assignees` (GET)
- → GET `/leads/{id}/forward-assignees[?activityStepId=]` ⚠ path นี้ไม่อยู่ใน LeadController ที่ระบุ → น่าจะ 404 → BFF คืน `{"status":200,"result":[]}` (ยังไม่ยืนยันว่าหน้าไหนยังเรียก) (`crm/src/java/com/ace/manage/content/ForwardAssigneesServlet.java:35-55`)

#### 9.3.19 `ContactActivitiesServlet` — `/board/contact-activities` (POST JSON)
- รับ `{leadId, channel, content, procedureGroupId?, procedureId, ...}` · อ่าน body ด้วย UTF-8 · JSON เสีย → 400 `invalid json body` · ไม่มี `leadId` → 400 `leadId required` (`crm/src/java/com/ace/manage/content/ContactActivitiesServlet.java:39-67`)
- ช่องอื่นส่งต่อตามเดิม (pure passthrough) · comment บอกว่า UI ยังไม่ส่งวันที่/เวลา (`crm/src/java/com/ace/manage/content/ContactActivitiesServlet.java:8-10`) แต่หน้า lead_detail ส่ง `workRecordDate` แล้ว (`crm/web/pages/lead_detail.xhtml:7606-7682`) → backend รับ key นี้หรือไม่ (ยังไม่ยืนยัน)
- ลบ `leadId` จาก body · แปลง `channel` ด้วย `ContactChannel.toO2oLabel` (`manual→Manual`, `callin→Call In`, `callout→Call Out`, `sms→SMS`, `email→Email`, `facebook→Facebook`, `line→Line`, `whatsapp→WhatsApp` · key ถูก normalize เหลือ `a-z0-9` ตัวเล็ก ดังนั้น `call_out` = `callout`) (`crm/src/java/com/ace/utils/ContactChannel.java:40-77`)
- `sendPOSTWithStatus` → copy status ของ backend (≥100 ไม่งั้น 502) (`crm/src/java/com/ace/manage/content/ContactActivitiesServlet.java:35-101`)
- ใช้ทั้ง "บันทึกการติดต่อ" และ "ย้ายขั้นตอน" (ส่ง `procedureId` ปลายทาง) — ดู 9.5

#### 9.3.20 `LeadCreateServlet` — `/board/lead-create` (POST JSON)
- รับ `{prospectId, movementTypeId, saleGroupId?, procedureGroupId?, assignToId?, employeeId?}` · `prospectId` และ `movementTypeId` ต้อง >0 (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:57-77`)
- `saleGroupId` ไม่ส่ง = ใช้ค่าคงที่ที่ฝังในโค้ด (รหัสทีมขาย 1 ตัว) (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:30-31`) — ระบบใหม่ห้ามฝังแบบนี้
- ขั้น 2: `employeeId > 0` → PATCH `/leads/assign {leadId, employeeId}` · ผลเติม `ownerAssigned` (true/false) + `ownerAssignMessage` · ขั้น 2 พลาดไม่ทำให้ขั้น 1 ล้ม (ไม่ rollback) (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:80-146`)
- เรียกจาก modal "สร้าง Lead" ในหน้า contracts / contracts_master_data (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:9`)

#### 9.3.21 `ProspectLeadsServlet` — `/board/prospect-leads` (GET)
- หา lead ทั้งหมดของ prospect 1 ราย ด้วยการไล่ list: ผลิตภัณฑ์ทุกตัว × กลุ่มขั้นตอนที่มีงาน → กรองด้วย `prospectId` ฝั่ง BFF (backend ไม่มี filter `prospectId`) (`crm/src/java/com/ace/manage/content/ProspectLeadsServlet.java:55-246`)
- ไม่ส่ง `showClosed` เพราะ backend มีบั๊ก (`crm/src/java/com/ace/manage/content/ProspectLeadsServlet.java:13-14`)
- เพดาน 100 แถวต่อ (ผลิตภัณฑ์ × กลุ่ม) · เกินกว่านั้นหาย (ยังไม่ยืนยันว่าเคยเกิด)
- ใช้โดย `AiHubCustomerData` ด้วย (`crm/src/java/com/ace/manage/content/ProspectLeadsServlet.java:97-100`)

#### 9.3.22 Schedule servlets (`/board/schedule/*`)
- ดู 9.2.2 · หน้า lead_detail ใช้ `/schedules` ของ controller อื่น ไม่ใช่ `/leads/schedules` (`crm/src/java/com/ace/manage/content/AddScheduleServlet.java:47-84`, `crm/src/java/com/ace/manage/content/EditScheduleServlet.java:37-67`, `crm/src/java/com/ace/manage/content/ScheduleStatusServlet.java:34-106`)
- `ScheduleBoDao` เป็น dead code (insert ตรงลง DB) ไม่มีใครเรียก — ห้ามลอก

#### 9.3.23 `LeadView` (JSF bean หน้าเก่า)
- ตัวช่วย envelope: `apiStatus / apiOk / apiMessage / apiResult` (`crm/src/java/com/ace/manage/content/LeadView.java:618-670`) · error → `swal` (`crm/src/java/com/ace/manage/content/LeadView.java:678-683`)
- `patchLeadField` ใช้ร่วม 3 ช่อง: เดือน (`month` int, ต้องเลือก), ปี (`yearCode` string, ต้อง >0), demand (ต้องไม่ว่าง) (`crm/src/java/com/ace/manage/content/LeadView.java:1124-1191`)
- list: `?viewMode=list&sortBy=txdate_desc&page=1&perPage=20[&employeeId]` ไม่แบ่งหน้าต่อ (`crm/src/java/com/ace/manage/content/LeadView.java:1272-1301`)
- ปิด lead: `outcome` จาก request param ต้อง `sold|lost` (`crm/src/java/com/ace/manage/content/LeadView.java:1464-1494`)
- นัดหมาย/งาน: body ประกอบด้วยการต่อ string (escape แค่ `"`) `{leadId, subject, detail, date yyyy-MM-dd, time HH:mm:ss, type APPOINTMENT|TASK}` · หัวข้อว่าง = "นัดลูกค้า"/"งานใหม่" (`crm/src/java/com/ace/manage/content/LeadView.java:3712-3823`) · แก้ = ส่งเฉพาะช่องที่มีค่า (`crm/src/java/com/ace/manage/content/LeadView.java:3910-3987`) · ยกเลิก `{id}` (`crm/src/java/com/ace/manage/content/LeadView.java:3989-3997`)
- ⚠ ยังมีเส้น wiremock mock (`postlead/dialogdetails`, `schedulelist`, `contact_activity`) (`crm/src/java/com/ace/manage/content/LeadView.java:1538`, `crm/src/java/com/ace/manage/content/LeadView.java:1626`, `crm/src/java/com/ace/manage/content/LeadView.java:1796`)
- ⚠ ต่อ DB ตรงด้วย JDBC + SQL ต่อ string (`update leadlead ...`, `delete from leadleadmaterialitem ...`, `INSERT INTO leadleadtradeitem ...`) — SQL injection ได้ · config `jdbc.url/username/password/driverClassName` (`crm/src/java/com/ace/manage/content/LeadView.java:3268-3391`, `crm/src/java/com/ace/manage/content/LeadView.java:4280`, `crm/src/java/com/ace/manage/content/LeadView.java:4559`, `crm/src/java/com/ace/manage/content/LeadView.java:5181-5227`) — ระบบใหม่ห้ามลอก

#### 9.3.24 Dashboard (สรุปสั้น · คนละ service)
| Servlet | URL | method ใน view | upstream (base `triplesale.api.dashboard`) | cite |
|---|---|---|---|---|
| `DashboardLeadsServlet` | `/dashboard/leads` | `DashboardView.fetchLeadListWithFilters(year, month, cs, chanel, country, occupation, province, activitygroup, page, search)` | GET `/dashboard-triplesale-service/api/v1/sundashboard/lead_list?...` (ไม่แนบ token) | `crm/src/java/com/ace/manage/content/DashboardView.java:1583`, `crm/src/java/com/ace/manage/content/DashboardView.java:3361-3377` |
| `DashboardLeadDetailServlet` | `/dashboard/lead-detail?prospectCode=` | `fetchLeadListDetail` | GET `.../sundashboard/lead_list/detail?prospectCode=` | `crm/src/java/com/ace/manage/content/DashboardView.java:1598` |
| `DashboardEmployeeLeadsServlet` | `/dashboard/employee-leads?type=pending\|completed` | `fetchEmployeePending/CompletedListWithFilters` | GET `.../sundashboard/employee_performance/pending_list` · `/completed_list` | `crm/src/java/com/ace/manage/content/DashboardView.java:1562-1572`, `crm/src/java/com/ace/manage/content/DashboardView.java:3281-3321` |
| `GoldDashboard*` 3 ตัว | `/golddashboard/leads` · `/lead-detail` · `/employee-leads` | `GoldDashboardView` ตัวเดียวกัน | `_callDashboardApiNoToken("lead_list" / "lead_list/detail" / "employee_performance/...")` | `crm/src/java/com/ace/manage/content/GoldDashboardView.java:1055-1099` |
- ไม่ยิง LeadController เลย → นอกขอบเขต spec นี้ · comment ใน `DashboardView` มี IP เครื่อง dashboard ฝังอยู่ (ไม่คัดลอก) (`crm/src/java/com/ace/manage/content/DashboardView.java:80-96`)
- servlet ของ dashboard ไม่ได้อ่านทีละบรรทัดในรอบนี้ (ยังไม่ยืนยัน: การเช็ค role / error ของ servlet เหล่านี้)

#### 9.3.25 sequence: ส่งต่อ (forward) จากหน้า lead_detail

```mermaid
sequenceDiagram
    autonumber
    actor U as ผู้ใช้
    participant P as lead_detail.xhtml (JS)
    participant F as SessionTokenFilter
    participant G as LeadForwardGroupsServlet
    participant E as LeadForwardEmployeesServlet
    participant W as LeadForwardServlet
    participant SM as sm LeadController
    P->>G: GET /board/lead/forward-groups?leadId&currentActivityGroupId (preload ตอนเปิดหน้า)
    G->>F: (ผ่าน filter: มี ss_access_token + ยังไม่หมดอายุ)
    G->>SM: GET /leads/{id}/forward-groups?currentActivityGroupId + Bearer
    SM-->>G: {status,result:[กลุ่ม]} / error
    G-->>P: body ดิบ (error = {"status":204,"message":"no content"} HTTP 200)
    U->>P: เลือกกลุ่มปลายทาง
    P->>E: GET /board/lead/forward-employees?leadId&activityGroupId&currentActivityGroupId
    E->>SM: GET /leads/{id}/forward-employees?... + Bearer
    SM-->>E: {result:[พนักงาน]}
    E-->>P: body ดิบ
    U->>P: เลือกขั้นตอน + ผู้รับ + หมายเหตุ แล้วกด "ส่งต่อ"
    P->>W: POST /board/lead/forward {leadId, targets[], currentActivityGroupId, remark}
    alt ขาด leadId หรือ targets ว่าง
        W-->>P: 400
    else
        W->>SM: POST /leads/{leadId}/forward {targets, currentActivityGroupId?, remark?} + Bearer
        SM-->>W: envelope (สำเร็จ / error)
        W-->>P: HTTP 200 + body ของ backend (หน้าต้องอ่าน status ใน body เอง)
    end
```
- อ้างอิง: `crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:33-57`, `crm/src/java/com/ace/manage/content/LeadForwardEmployeesServlet.java:34-66`, `crm/src/java/com/ace/manage/content/LeadForwardServlet.java:64-93`, `crm/src/java/com/ace/spring/servlet/login/SessionTokenFilter.java:66-97` · ฝั่ง JS ของหน้าดู 9.5

### 9.4 หน้าจอ (ใช้จริง vs สำรอง · ต้นไม้ include)

> FacesServlet map แค่ `*.face` (`crm/web/WEB-INF/web.xml:150-151`) → ไฟล์ที่นามสกุลไม่ใช่ `.xhtml` เปิดไม่ได้ · หน้าที่ไม่อยู่ใน `PageAccessRules` = login แล้วเปิดได้โดยไม่เช็ค feature (`crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:16-17`, `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:133-136`)

#### 9.4.1 สถานะแต่ละหน้า
| ไฟล์ | บรรทัด | bean / ทางเรียกข้อมูล | ทางเข้า | สถานะ | cite |
|---|---|---|---|---|---|
| `web/pages/lead.xhtml` | 2360 | `leadBoardView` (แค่ `savedFilterJson`, `hasLeadViewAccess`) + JS fetch `/board/*` | เมนู topbar "โอกาสขาย" | **ใช้จริง** (บอร์ด + รายการ) | `crm/web/WEB-INF/pages/topbar.xhtml:245-246`, `crm/web/WEB-INF/pages/topbar.xhtml:549`, `crm/web/pages/lead.xhtml:452`, `crm/web/pages/lead.xhtml:523` |
| `web/pages/lead_detail.xhtml` | 7918 | ไม่ใช้ `leadView` · JS fetch `/board/*` ทั้งหมด | คลิกการ์ด/แถวจาก `lead.xhtml` (`ldSelectLead`) | **ใช้จริง** (รายละเอียด) | `crm/web/pages/lead.xhtml:497-505`, `crm/web/pages/lead_detail.xhtml:5184-5188` |
| `web/pages/lead_step.xhtml` | 1630 | `leadView` (server-side) + `resources/support/lead.js` | ไม่มีลิงก์ (อยู่ใน PageAccessRules) | ไม่ใช้ (เปิดได้ถ้ารู้ URL) | `crm/web/pages/lead_step.xhtml:13`, `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:80` |
| `web/pages/lead_detail_step.xhtml` | 2330 | `leadView` (79 จุด) · ไม่เรียก `/board/` | ลิงก์จาก `resources/support/lead.js` เท่านั้น (ซึ่งโหลดแค่ `lead_step` + backup) | ไม่ใช้ | `crm/web/resources/support/lead.js:60`, `crm/web/resources/support/lead.js:65`, `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:77` |
| `web/pages/lead_detail_sub1.xhtml` | 786 | `leadView` · โหลด `js/lead/lead.js` (comment ทั้งไฟล์) | include จาก `lead_detail_bak.xhtml:209` เท่านั้น | ไม่ใช้ | `crm/web/pages/lead_detail_bak.xhtml:209`, `crm/web/pages/lead_detail_sub1.xhtml:786`, `crm/web/js/lead/lead.js:6-59` |
| `web/pages/lead_detail_sub3.xhtml` | 273 | `leadView` | include จาก `lead_detail_sub1.xhtml:380` | ไม่ใช้ | `crm/web/pages/lead_detail_sub1.xhtml:380` |
| `web/pages/lead_detail_sub2-.xhtml` | 285 | – | ไม่มีใครอ้าง (include ใน bak ถูก comment) | ไม่ใช้ | `crm/web/pages/lead_detail_bak.xhtml:210` |
| `web/pages/lead_detail_bak.xhtml` | 1050 | `leadView` (127 จุด) | ไม่มีใครอ้าง · ไม่อยู่ใน PageAccessRules | **backup** ไม่ใช้ | grep ชื่อไฟล์ไม่เจอ |
| `web/pages/lead_detail_bk_20260602.xhtml` | 4081 | `leadView` (60 จุด) | ไม่มีใครอ้าง · ไม่อยู่ใน PageAccessRules | **backup** ไม่ใช้ | grep ชื่อไฟล์ไม่เจอ |
| `web/pages/lead_bk_20260602.xhtml` | 1667 | `leadView` + `support/lead.js` | ไม่มีใครอ้าง · ไม่อยู่ใน PageAccessRules | **backup** ไม่ใช้ | `crm/web/pages/lead_bk_20260602.xhtml:14` |
| `web/pages/lead_bk20260220.xhtml-tae` | 1129 | JSF แบบเก่า | นามสกุลไม่ใช่ `.xhtml` | **backup** เปิดไม่ได้ | `crm/web/pages/lead_bk20260220.xhtml-tae:1-13` |
| `web/pages/activity_step.xhtml` | 837 | `activityView` · ข้อมูล mock 3 แถว hardcode | ไม่มีลิงก์ (อยู่ใน PageAccessRules `FEATURE_CRM_ContactActivity`) | ไม่ใช้ | `crm/src/java/com/ace/manage/content/ActivityView.java:238-253`, `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:84` |

#### 9.4.2 ไฟล์ JS
| ไฟล์ | ใช้โดย | สถานะ | cite |
|---|---|---|---|
| `web/js/lead/lead_create_dropdowns.js` (180) | `contracts.xhtml`, `contracts_master_data.xhtml` (modal สร้าง lead) | **ใช้จริง** | `crm/web/pages/contracts.xhtml:903`, `crm/web/pages/contracts_master_data.xhtml:4819` |
| `web/js/lead/lead.js` (60) | `lead_detail_sub1.xhtml` | comment ทั้งไฟล์ · ไม่ใช้ | `crm/web/js/lead/lead.js:6-59` |
| `web/resources/support/lead.js` (83) | `lead_step.xhtml`, `lead_bk_20260602.xhtml` | ไม่ใช้ (หน้าที่โหลดไม่ใช้) | `crm/web/pages/lead_step.xhtml:13` |
| `web/resources/support/lead_detail.js` (70) | บรรทัด `<script>` ใน `lead_detail_step` / `lead_detail_bk_20260602` ถูก comment | ไม่ใช้ | `crm/web/pages/lead_detail_step.xhtml:15`, `crm/web/pages/lead_detail_bk_20260602.xhtml:15` |
| JS หลักของหน้าใช้จริง | inline IIFE ในหน้า | ใช้จริง | `crm/web/pages/lead.xhtml:449-2351`, `crm/web/pages/lead_detail.xhtml:1517-7883` |
| `resources/js/phone_format.js` (TsPhone) · `tag_pill_color.js` · `attach_file_types.js` | lead / lead_detail | ใช้จริง | `crm/web/pages/lead.xhtml:446-448`, `crm/web/pages/lead_detail.xhtml:1515-1516` |

#### 9.4.3 ต้นไม้ include ของหน้าที่ใช้จริง
```
lead.xhtml  (template /WEB-INF/pages/template.xhtml)                     crm/web/pages/lead.xhtml:6
├─ components/access_pop.xhtml          popup ผู้มีสิทธิ์เข้าถึง                crm/web/pages/lead.xhtml:2353
├─ components/lead/filter_modal.xhtml   modal ตัวกรอง                       crm/web/pages/lead.xhtml:2356
└─ components/move_step_modal.xhtml     modal ย้ายขั้นตอน (ลากการ์ด)           crm/web/pages/lead.xhtml:2358

lead_detail.xhtml  (template เดียวกัน)                                  crm/web/pages/lead_detail.xhtml:1-6
├─ components/lead_detail/tag_modal.xhtml
├─ components/lead_detail/sales_owner_modal.xhtml
├─ components/lead_detail/add_product_modal.xhtml
├─ components/work_modal.xhtml (param page=lead_detail)   นัดหมาย / งาน
├─ components/lead_detail/history_filter_modal.xhtml
├─ components/lead_detail/access_modal.xhtml
├─ components/lead_detail/return_step_modal.xhtml
├─ components/lead_detail/close_group_modal.xhtml
├─ components/lead_detail/close_lead_modal.xhtml
├─ components/lead_detail/next_group_modal.xhtml
├─ components/access_pop.xhtml            (ใช้ร่วมกับ lead.xhtml)
└─ components/move_step_modal.xhtml       (ใช้ร่วมกับ lead.xhtml)
   ลำดับ include: crm/web/pages/lead_detail.xhtml:7887-7916

หน้าเก่า (ไม่ใช้): lead_detail_bak.xhtml ─ lead_detail_sub1.xhtml ─ lead_detail_sub3.xhtml
```
- template โหลด `open_down_select.js` และ `crm_error_popup.js` ให้ทุกหน้า (`crm/web/WEB-INF/pages/template.xhtml:2508`, `crm/web/WEB-INF/pages/template.xhtml:2524`)

### 9.5 JS logic ต่อ action

> `L` = `crm/web/pages/lead.xhtml` · `LD` = `crm/web/pages/lead_detail.xhtml` · `F` = `crm/web/pages/components/lead/filter_modal.xhtml` · `C/` = `crm/web/pages/components/lead_detail/` · `WM` = `crm/web/pages/components/work_modal.xhtml` · `MS` = `crm/web/pages/components/move_step_modal.xhtml` · `A` = `crm/web/pages/components/access_pop.xhtml` · `O` = `crm/web/resources/js/open_down_select.js`
> ทุก fetch ใช้ `credentials:'same-origin'` · path แบบ relative `../board/...` = `/triplesale/board/...`
> **"ok rule" ของ lead_detail** = `HTTP ok && (body.status ไม่มี หรือ ∈ {200,201,204})` — จำเป็นเพราะ servlet POST ส่ง error ของ backend กลับมาเป็น HTTP 200 (9.2.1)

#### 9.5.1 หน้าบอร์ด / รายการ (`lead.xhtml`)
**ตอนเปิดหน้า** (`L:2318-2319`)
1. bean ไม่ยิง API · ส่งแค่ `savedFilterJson` (session `ld_filter_state`) + `hasLeadViewAccess` (`crm/src/java/com/ace/manage/content/LeadBoardView.java:34-62`, `L:452`, `L:523`)
2. GET `{ctx}/board/chat-master-data?type=countries` (จัดรูปเบอร์) (`L:732`, `crm/web/resources/js/phone_format.js:129-139`)
3. master ตัวกรอง 4 เส้นขนาน: `../board/tags`, `../board/sale-groups`, `../board/provinces`, `../board/employees` (`F:442-470`)
4. ผลิตภัณฑ์ GET `../board/master/movement-types?type=LD` · ว่าง = ซ่อน dropdown + บอร์ดว่าง (`L:2099-2122`)
5. คืนค่าตัวกรองที่จำไว้ (sort ต้องอยู่ใน whitelist) แล้ว `loadLeads()` (`L:2189-2316`, `L:2254-2255`)
6. `loadLeads()`: skeleton → POST `../board/filter-state` (sendBeacon) → GET `../board/leads?...` → ทิ้ง response เก่า (`_leadsReqId`) → `applyServerResult` · พัง = `console.error` เงียบ (`L:1572-1600`)

**param ของ `../board/leads`** (`L:1494-1554`)
| param | ค่า | เงื่อนไข |
|---|---|---|
| `viewMode` | `board` (เริ่ม) / `list` | เสมอ |
| `movementTypeId` | ผลิตภัณฑ์ที่เลือก | มีค่า |
| `activityGroupId` | board: กลุ่มที่เลือก (ว่าง = server เลือก) · list: กลุ่มใน filter หรือ `0` (= ทุกกลุ่ม) | – |
| `activityStepId` | list: ขั้นตอนใน filter · board-infinite: id คอลัมน์ | มีค่า |
| `search` | ข้อความ trim | ไม่ว่าง |
| `showClosed` | `true/false` (เริ่ม `false`) | เสมอ |
| `dateRangeType=custom` + `dateFrom` + `dateTo` | `YYYY-MM-DD` | ต้องครบ 2 ช่อง |
| `provinceId` `districtId` `activeStatus` `saleGroupId` `employeeId` | จาก modal | มีค่า |
| `tagIds` | id คั่น `,` | ≥1 และไม่ใช่ "ทุกตัว" |
| `sortBy` | `txdate_desc` (เริ่ม) `txdate_asc` `id_asc` `id_desc` `status` | เสมอ |
| `page` / `perPage` | 1 / 20 · reset ทุกครั้งที่เปลี่ยน filter | เสมอ |

**action ของผู้ใช้**
| # | action | URL | สิ่งที่ส่ง / ผล | cite |
|---|---|---|---|---|
| 1 | เลือกผลิตภัณฑ์ | GET `../board/leads` | `movementTypeId` ใหม่ · ล้างกลุ่ม/ขั้น · page 1 | `L:2126-2132`, `L:1603-1609` |
| 2 | เลือกกลุ่มขั้นตอน (board) | GET `../board/leads` | `activityGroupId` · pill กดไม่ได้เมื่อกลุ่ม ≤1 | `L:1807-1820`, `L:1775-1781` |
| 3 | สลับ Board / List | GET `../board/leads` | `viewMode` · list ส่ง `activityGroupId` หรือ `0` | `L:1557-1569` |
| 4 | สลับแถบสรุป (สถานะ ↔ WF step) | ไม่ยิง | วาดจากข้อมูลเดิม | `L:1866-1919` |
| 5 | เปลี่ยนการเรียง | POST filter-state + GET `../board/leads` | `sortBy` | `L:2148-2154` |
| 6 | ค้นหา (Enter/ปุ่ม) / ล้าง (X/Esc) | GET `../board/leads` | `search` / ไม่ส่ง | `L:1949-1969` |
| 7 | ช่องแนะนำลูกค้าตอนพิมพ์ | GET `{ctx}/board/prospect-list?page=1&perPage=8&enrich=1&searchText=` (debounce 250ms) | เลือก → ใส่ชื่อแล้วค้นทันที | `O:796-860`, `L:1928-1941` |
| 8 | toggle "ดูที่ปิดแล้ว" ใน filter | ไม่ยิงจนกด "กรอง" | ตัวเลือกสถานะเปลี่ยน: เปิด = SUCCESS/LOST · ปิด = NEW/INACTIVE/HOT/WARM/COLD (hardcode) → ส่งเป็น `activeStatus` | `F:161-169` |
| 9 | เลือกจังหวัด | GET `../board/districts?provinceId=` | เติมอำเภอ | `F:188-221` |
| 10 | เลือกกลุ่มใน filter (tab list) | GET `../board/leads?viewMode=board&page=1&perPage=1&movementTypeId&activityGroupId` | เอาชื่อคอลัมน์มาเป็นตัวเลือกขั้นตอน (ไม่มี master ขั้นตอนแยก) | `F:306-341` |
| 11 | กด "กรอง" | GET `../board/leads` | ส่ง filter ทั้งชุด · page 1 · badge | `F:483-521`, `L:2336-2343` |
| 12 | กด "ล้าง" | **ไม่ยิง** | ล้างค่าใน JS อย่างเดียว | `F:522-538` |
| 13 | คลิกการ์ด / แถว | ไป `lead_detail.face?pid=1&page_id=3&act=3&param_lead_id=<id>[&activityGroupId=<agid>]` (POST filter-state ก่อน) | ต้องมี `CRM_Lead_View` ไม่งั้นเงียบ · ไม่ส่ง agid `0` | `L:497-505`, `L:1323-1329` |
| 14 | ลากการ์ดไปคอลัมน์อื่น | เปิด modal ย้ายขั้นตอน (ย้ายบนจอก่อน) | ยกเลิก = คืนที่เดิม | `L:902-948`, `L:1067-1078` |
| 14.1 | บันทึกใน modal ย้ายขั้นตอน | POST `../board/contact-activities` | `{leadId, channel, content, procedureId=คอลัมน์ปลายทาง, procedureGroupId?}` · `res.ok` → reload เงียบ · ไม่ ok → `crmShowError` | `MS:268-320`, `L:897-899` |
| 15 | เลื่อนคอลัมน์ถึงท้าย (≥ scrollHeight−80) | GET `../board/leads?viewMode=board&activityStepId=<คอลัมน์>&page=<ถัดไป>&...` | ต่อท้าย `kanban[0].items` · พังเงียบ | `L:1253-1293` |
| 16 | เลื่อนตาราง list ถึงท้าย | GET `../board/leads?viewMode=list&page=<ถัดไป>` | ต่อท้าย `leads.items` | `L:1447-1465` |
| 17 | hover avatar ผู้เข้าถึง | ไม่ยิง | popup รายชื่อ (ตัวเองอยู่บน + "(ฉัน)") | `A:110-212` |
- หน้านี้ **ไม่มี** ปุ่มสร้าง / แก้ / ลบ lead (`L:465-466`) · สร้าง lead อยู่หน้า prospect (9.5.3)

#### 9.5.2 หน้ารายละเอียด (`lead_detail.xhtml`)
**ตอนเปิดหน้า** (`LD:5825-5989`)
1. id จาก `param_lead_id` หรือ `id` · `activityGroupId` ไม่บังคับ (`LD:5164-5188`) · ไม่มี id = หน้าเปล่า (`LD:5850-5851`)
2. ขนาน: GET `../board/lead?id=&activityGroupId=` + GET `../board/activity-groups?leadId=` (`LD:5864-5870`)
3. ไม่มีกลุ่มจาก API → เดาจาก `taskList` / `appointmentList` (`LD:5883-5897`)
4. GET `../board/activity-steps?leadId=&activityGroupId=` ทีละกลุ่ม (cache) (`LD:6240-6287`)
5. preload ปุ่ม workflow: GET `../board/lead/return-groups` + `../board/lead/forward-groups` (`LD:1687-1766`)
6. ประวัติจาก `api.contactHistoryList` + GET `../board/detail-filter-state` (ถ้าเป็นของใบอื่น = POST `null` ล้าง) (`LD:5934-5947`)
7. ลูกค้า: GET `../board/prospect/attachments`, `../board/prospect/rv-attachments`, `../board/prospect?id=` + master 5 ชุด + ภูมิศาสตร์ (`LD:5959-5980`, `LD:4370-4411`, `LD:4696-4742`)
8. โหลดใบล้ม: 401 + `authRequired` = เงียบ (ให้ตัวกลาง redirect) · อื่น ๆ = swal ข้อความจาก `error.message` / `message` / i18n แล้วกลับ `lead.face` (`LD:5225-5251`)

**ข้อมูลโอกาสขาย** — ใช้ `leadUpdate(p)` = POST `../board/lead-update` form-urlencoded `leadId=&action=&...` · **ไม่ดูผล (optimistic)** (`LD:5677-5693`)
| action | ตัวกระตุ้น | ส่ง | cite |
|---|---|---|---|
| ยอดเงิน | blur ช่องยอด · ค่าเท่าเดิมไม่ส่ง | `action=amount&amount=<parseFloat>` | `LD:5700-5727` |
| ความต้องการ | blur · ส่งเมื่อค่าเปลี่ยน | `action=demand&demand=<trim>` | `LD:5730-5744` |
| เดือนเป้าหมาย | dropdown | `action=target-month&month=<1-12>` | `LD:5747-5823` |
| ปีเป้าหมาย | dropdown (รายการจาก GET `../board/fiscal-years` cache · โหลดไม่ได้ = ปีนี้..+10) | `action=target-year&yearCode=<ปี>` | `LD:2076-2124`, `LD:5793-5823` |
| อุณหภูมิ / สถานะ | เมนู HOT / WARM / COLD / INACTIVE / NEW | `action=active-status&activeStatus=<ตัวเล็ก>` · badge เปลี่ยนทันที | `LD:6569-6577`, `LD:6704-6715` |
| แท็ก | tag modal (GET `../board/tags` ครั้งเดียว · สูงสุด 6) | `action=tags&tagIds=<id,...>` → servlet PUT แทนทั้งชุด | `C/tag_modal.xhtml:62-204` |
| ทีมขาย / พนักงานขาย | sales modal (GET `../board/sale-groups`, `../board/sale-persons?saleGroupId=`) | `action=assign&saleGroupId&salePersonId&employeeId(เดิม)` | `C/sales_owner_modal.xhtml:119-172`, `C/sales_owner_modal.xhtml:289-316` |
| ผู้รับผิดชอบ | owner modal (GET `../board/employees`, `../board/sale-persons`) | `action=assign&saleGroupId&salePersonId&employeeId` | `C/sales_owner_modal.xhtml:199-288` |

**สินค้า (materials) · ผู้เข้าถึง (accessors)**
| action | URL | body | ผล | cite |
|---|---|---|---|---|
| เพิ่มสินค้า | GET `../board/material-groups` → GET `../board/materials?groupId=` → POST `../board/lead-materials` | `{leadId, materialId:Number}` (ไม่มีจำนวน/ราคา) | ไม่ดู status → `location.reload()` | `C/add_product_modal.xhtml:63-158` |
| ลบสินค้า | DELETE `../board/lead-materials` | `{leadId, detailOrderNo}` | ลบแถวบนจอทันที ไม่ดู `r.ok` · ไม่มี confirm | `LD:6840-6859` |
| ดูผู้เข้าถึง | GET `../board/lead/accessors?leadId=&all=true` | – | ค้นหาในรายการฝั่ง JS | `C/access_modal.xhtml:81-130` |
| เพิ่มผู้เข้าถึง | GET `../board/employees` → POST `../board/lead/accessor-add?leadId=` | `{employeeIds:[...]}` (คนที่มีอยู่แล้วเลือกไม่ได้) | ok rule → toast + โหลดใหม่ | `C/access_modal.xhtml:219-270` |
| ลบผู้เข้าถึง | – | **ไม่มีใน UI** | – | notes (h) ข้อ 9 |

**workflow (ส่งต่อ / ส่งกลับ / ปิด)**
| action | URL | body | ตรวจฝั่ง JS | ผล | cite |
|---|---|---|---|---|---|
| ส่งต่อ (forward) หลายปลายทาง | GET `../board/lead/forward-employees?leadId&activityGroupId&currentActivityGroupId` (cache) → POST `../board/lead/forward` | `{leadId:Number, targets:[{activityGroupId, activityStepId, assigneeEmployeeId}], remark?, currentActivityGroupId}` (non-WF ไม่มี `activityGroupId` ใน target) | ทุกการ์ดต้องเลือกครบ · WF ต้องมีกลุ่มปัจจุบัน · ห้ามกลุ่มซ้ำ · ≥2 การ์ดต้อง `orderNo` เดียวกัน | ok rule → reload 1500ms · ไม่งั้น toast `body.message` | `LD:7066-7116`, `LD:7187-7227`, `LD:7514-7600` |
| ไปกลุ่มถัดไป (จากตาราง) | POST `../board/lead/forward` | `{leadId, targets:[1 ตัว], currentActivityGroupId}` | ต้องเลือกผู้รับ | ok rule → reload | `C/next_group_modal.xhtml:102-212` |
| ส่งกลับ (return) | POST `../board/lead/return` | `{leadId, currentActivityGroupId, returnToActivityGroupId, remark}` | **ต้องมีเหตุผล** + กลุ่มปลายทาง · ปุ่มเปิดเมื่อ `currentStep.canReturn` | ok rule → reload | `C/return_step_modal.xhtml:93-242`, `LD:5458-5470` |
| ปิดกลุ่มขั้นตอน | POST `../board/lead/close-step` | `{leadId, wfsId: cs.wfsId หรือ cs.procedureGroupId, remark: <ข้อความ i18n ตายตัว>}` | dialog ยืนยัน | ok rule → toast + reload | `C/close_group_modal.xhtml:42-101` |
| ปิดโอกาสขาย | POST `../board/lead/close` | `{leadId, outcome: success→'sold' / fail→'lost'}` (ไม่มีเหตุผล) | เลือก success/fail (เริ่ม success) | ok เฉพาะ `status` 200/201 → reload 1200ms | `C/close_lead_modal.xhtml:33-121` |
| จบขั้น → ขั้นถัดไปในกลุ่ม | POST `../board/contact-activities` (ผ่าน move_step modal) | `{leadId, channel, content, procedureId=ขั้นถัดไป, procedureGroupId?}` | gate สิทธิ์ (9.5.4) | `res.ok` → reload | `LD:6308-6349`, `MS:180-320` |

**การติดต่อ (contact activity) · ประวัติ**
| action | URL | body / param | cite |
|---|---|---|---|
| บันทึกการติดต่อ | POST `../board/contact-activities` | `{leadId, channel (manual/call_in/call_out/line/facebook/whatsapp/email/sms · เริ่ม manual), content (trim · ไม่บังคับ), procedureGroupId, procedureId, workRecordDate: "<datetime-local>:00"}` · `res.ok` → toast + reload 3000ms | `LD:7606-7682`, `LD:196-203` |
| เพิ่มการติดต่อจากตาราง | POST `../board/contact-activities` | เหมือนบน + `workRecordDate` จาก move_step modal | `LD:6308-6349`, `MS:292-296` |
| ตารางประวัติ | GET `../board/lead/contact-history?leadId=` | – | `LD:6290-6305` |
| กรองประวัติ | GET activity-groups / activity-steps / employees + GET/POST `../board/detail-filter-state` | POST `{leadId, procedureGroupId, procedureId, employeesId, selectChannal}` · กรองฝั่ง JS | `C/history_filter_modal.xhtml:198-329`, `LD:5257-5287` |

**นัดหมาย / งาน (work_modal → `/schedules` ไม่ใช่ `/leads/schedules`)**
| action | URL | body | cite |
|---|---|---|---|
| เพิ่ม | POST `../board/schedule/add` | `{leadId, taskAssigneeId, subject, detail, date, time (null ถ้าทั้งวัน), type:'APPOINTMENT'\|'TASK', status, allDay, remark:'', procedureGroupId?, movementTypeId?, activityGroupId?}` | `WM:1371-1450` |
| แก้ | PATCH `../board/schedule/edit` | `{id, taskAssigneeId, subject, detail, date, time, status, allDay, remark:''}` | `WM:731-776` |
| เปลี่ยนสถานะจากหน้าดู | PATCH `../board/schedule/edit` | เหมือนแก้ | `WM:1453-1483` |
| ผู้รับผิดชอบงาน | GET `../board/master/employees-by-activity-group?activityGroupId=` หรือ `../board/employees` | – | `WM:1256-1295` |
- ค่า status: นัดหมาย `scheduled` `re-schedule` `cancel` `success` · งาน `doing` `cancel` `success` · `cancel`/`success` แก้ไม่ได้ (`WM:439-455`)

**เอกสารแนบ (ของ prospect ไม่ใช่ของ lead)**
| action | URL | body | cite |
|---|---|---|---|
| รายการ | GET `../board/prospect/attachments?prospectId=` | – | `LD:2679-2688` |
| อัปโหลด (ทีละไฟล์ ต่อคิว) | POST `../board/prospect/attachments` | `{prospectId, fileContentBase64:<data URL>, fileName, description:fileName}` · ตรวจชนิดไฟล์ · JS ไม่จำกัดขนาด | `LD:2716-2835` |
| ดาวน์โหลด | GET `../docproxy?url=` → blob | – | `LD:2850-2873` |
| ลบ | DELETE `../board/prospect/attachments?prospectId=&docNo=` | มีฟังก์ชันแต่ไม่มีปุ่ม (ยังไม่ยืนยัน) | `LD:2875-2895` |
| เอกสารขาย (RV) | GET `../board/prospect/rv-attachments?prospectId=` · สร้าง RV = ไปหน้า `sales_doc_rv.xhtml?...&leadId=&activityGroupId=` | – | `LD:2933-2982` |
| รูปลูกค้า | POST `../board/prospect/avatar` | `{prospectId, fileContentBase64, fileName}` · jpg/png ≤2MB ≥500×500 | `LD:5089-5161` |
- ⚠ หน้า lead_detail **ไม่มีเอกสารแนบระดับ Opportunity** · ไฟล์ทั้งหมดผูกกับ prospect

#### 9.5.3 สร้าง lead (อยู่หน้า prospect · `lead_create_dropdowns.js`)
- โหลด: GET `../board/movement-types` (ตัวเดียว = เลือกให้) · `../board/sale-persons` · `../board/employees` (ผู้รับผิดชอบเริ่ม = ตัวเอง) (`crm/web/js/lead/lead_create_dropdowns.js:84-108`)
- เลือกผลิตภัณฑ์ → GET `../board/master/activity-groups?movementTypeId=` · กลุ่ม "บังคับ" เมื่อมีให้เลือกหรือ `usesWorkflowStep` (`crm/web/js/lead/lead_create_dropdowns.js:114-133`)
- เลือกกลุ่ม → GET `../board/master/employees-by-activity-group?activityGroupId=` (`crm/web/js/lead/lead_create_dropdowns.js:139-163`) · เลือกผู้รับผิดชอบ → เติมพนักงานขายที่ `employee.id` ตรงกัน (`crm/web/js/lead/lead_create_dropdowns.js:72-82`)
- กดสร้าง: ต้องมีลูกค้า + ผลิตภัณฑ์ (+กลุ่มถ้าบังคับ) · กันกดซ้ำ prospect+ผลิตภัณฑ์เดิมใน 15 นาที (sessionStorage) · POST `../board/lead-create` `{prospectId, movementTypeId, procedureGroupId|0, assignToId|0, employeeId|0}` (`crm/web/pages/contracts.xhtml:1855-1914`)

#### 9.5.4 สิทธิ์ที่หน้าใช้ (ฝั่ง client ทั้งหมด)
| key | ผลบนหน้า | กติกา | cite |
|---|---|---|---|
| `FEATURE_CRM_Lead` | เปิดหน้า lead / lead_detail | ตัวกรองหน้า | `crm/src/java/com/ace/spring/servlet/login/PageAccessRules.java:75-76` |
| `CRM_Lead_View` | คลิกการ์ดไป detail · BFF board/detail · ดาวน์โหลดเอกสาร | ตรง ๆ | `L:452`, `L:498`, `LD:2636` |
| `CRM_ContactActivity_Create` / `_Sup` | ลากการ์ด · บันทึกการติดต่อ · move step | `Sup \|\| owner` (บอร์ด: owner = `employeeId == ฉัน`) | `L:465-483`, `LD:1560-1562` |
| `CRM_ContactActivity_View` | เห็นประวัติ | ตรง ๆ | `LD:1532` |
| `CRM_Lead_WorkflowStep_Rework` / `_Sup` | ส่งกลับ | `Sup \|\| (role && owner)` | `LD:1567-1569` |
| `CRM_Lead_Close` / `_Sup` | ปิดโอกาสขาย | `Sup \|\| (role && owner)` | `LD:1572-1574` |
| `CRM_Lead_WorkflowStep_Close` / `_Sup` | ปิดกลุ่มขั้นตอน | `Sup \|\| (role && owner)` | `LD:1577-1579` |
| `CRM_Lead_Assign` / `_Sup` | ส่งต่อ / ผู้รับผิดชอบ | `Sup \|\| (role && owner)` | `LD:1582-1588` |
| `CRM_Lead_Sales_Person_Assign` | ทีมขาย / พนักงานขาย | ตรง ๆ | `LD:1593` |
| `CRM_Schedule_Create` / `_Sup` · `_View` · `_Edit` | นัดหมาย / งาน | create: `Sup \|\| (role && employee == ฉัน)` · edit ไม่เช็คเจ้าของ | `LD:1600-1622`, `WM:314-363` |
| `CRM_Lead_Edit` · `CRM_Prospect_Edit` | แก้ข้อมูล lead / แท็บลูกค้า | ตรง ๆ | `LD:2449-2468` |
| `permissions.canAddContactActivity` (จาก API) | OR กับสิทธิ์บันทึกการติดต่อ | – | `LD:5357` |
- owner บน detail (`ld2OwnerIdMatchesMe`) = `employee.id == ฉัน` **หรือ** `returnToId` ของกลุ่มส่งกลับ == ฉัน (`LD:1627-1644`) — กติกาแปลก ต้องถาม BA
- BFF เขียนข้อมูล (9.2.1 #3–#14, #19) **ไม่เช็ค role เลย** → ถ้า backend ไม่เช็ค = เรียกตรงได้ (ยังไม่ยืนยันฝั่ง backend)

### 9.6 การคำนวณฝั่งหน้าจอ / BFF (สูตร + cite)

> หลักใหญ่: **ตัวเลขธุรกิจ (จำนวน, สรุปสถานะ, SLA) มาจาก backend** · หน้าจอทำแค่จัดรูป / รวมยอดบนจอ / เลือกสี · ไม่พบการคำนวณ "จำนวนวันค้างในขั้น" หรือ "%" บนบอร์ด (`L` ทั้งไฟล์)

#### 9.6.1 บอร์ด / รายการ
| เรื่อง | สูตร | cite |
|---|---|---|
| คอลัมน์ kanban | server จัดให้ (`result.kanban[]` 1 ตัว = 1 คอลัมน์) · id คอลัมน์ = `stepId → id → procedureId → activityStepId` | `L:848-889`, `L:855-862` |
| จำนวนหัวคอลัมน์ | `col.meta.total` ถ้ามี ไม่งั้น `items.length` | `L:881`, `L:885`, `L:1301-1302` |
| ยอดเงินหัวคอลัมน์ | `Σ (item.amount \|\| 0)` **เฉพาะการ์ดที่โหลดแล้ว** (ไม่ตรงกับจำนวนที่ใช้ total) | `L:877`, `L:1304-1307` |
| รูปเงิน | `n.toLocaleString() + ' THB'` (locale ของ browser · ไม่กำหนดทศนิยม) | `L:549`, `L:797` |
| วันที่บนการ์ด | `(lastUpdatedAt \|\| '').split(' ')[0]` ไม่แปลง พ.ศ. | `L:798`, `L:1330` |
| ค่า badge | `leadStatus` ว่าง → `activeStatus` · `leadStatus == 'ACTIVE'` → `activeStatus` · อื่น → `leadStatus` | `L:617-621` |
| สี badge | HOT `#EB5050` · WARM `#FF8E4E` · COLD `#4B84FF` · INACTIVE `#6043B6` · NEW `#EB4FA0` · LOST `#8A92A6` · SUCCESS/SOLD `#008B5A` · อื่น `#6B7280` · พื้น = สี+`33` | `L:602-611` |
| แถบสรุปสถานะ | ค่าจาก `statusSummary` ตรง ๆ: total, new, success, lost, inactive, active{hot,warm,cold} | `L:624-646` |
| แถบ WF step | total = `statusSummary.total` · ต่อกลุ่ม = `wfStepSummary[i].count \|\| 0` | `L:1844-1865` |
| สีกลุ่มขั้นตอน | `STEPPER_PALETTE[min(total,12)][min(idx,len-1)]` fallback `#0C8E6A` | `L:527-545` |
| ที่อยู่ย่อ | ประเทศไม่ใช่ไทย → ชื่อประเทศ · ไทย → `"จังหวัด, เขต"` · ว่าง `-` | `L:1351-1359` |
| ทีมขาย | `saleGroupName (salePersonName)` / ตัวเดียว / `-` | `L:717-721` |
| เบอร์โทร | ตัดเหลือตัวเลข → รหัสประเทศจาก `phoneCountryCode` → `countryCode` → `+66` · จัดกลุ่มตาม `phoneNumberFormat` | `crm/web/resources/js/phone_format.js:51-82`, `crm/web/resources/js/phone_format.js:166-197` |
| คอลัมน์กลุ่ม/ขั้นใน list | แยก `forwardStatus` ที่ `" - "` ตัวแรก (ก่อน = กลุ่ม, หลัง = ขั้น) | `L:1363-1380` |
| badge จำนวน filter | +1 showClosed เสมอ · +1 ช่วงวันที่ครบ · +1 แท็ก · +1 ต่อ select ที่ไม่ใช่ทั้งหมด | `F:367-391` |
| infinite scroll | `scrollTop + clientHeight ≥ scrollHeight − 80` · เติมเองได้ 1 หน้า | `L:1081`, `L:1171-1179` |

#### 9.6.2 หน้ารายละเอียด
| เรื่อง | สูตร | cite |
|---|---|---|
| ยอดเงิน | `Number(amount).toLocaleString()` · NaN → `'0'` · สกุลเริ่ม `THB` · ช่องกรอกรับแค่ `[0-9.]` จุดเดียว | `LD:2242-2247`, `LD:5700-5727` |
| เดือนเป้าหมาย | ส่ง `selectedIndex + 1` · `targetMonth` ไม่อยู่ 1–12 = แสดงเดือนปัจจุบัน (แต่ไม่บันทึก) | `LD:5398-5407`, `LD:5804-5823` |
| ปีเป้าหมาย | ค.ศ. (`getFullYear()`) · `targetYear ≤ 0` = แสดงปีปัจจุบัน · ไม่บวก 543 | `LD:5413-5414`, `LD:2076-2124` |
| ปิดแล้ว | `status ∈ {SOLD, SUCCESS, LOST}` | `LD:1984-2023` |
| สถานะบน badge | `leadStatus` ถ้า = `ACTIVE` ใช้ `activeStatus` | `LD:5367-5369` |
| วันติดต่อครั้งแรก | `prospect.contactDate \| prospectInfo.firstContactDate` ตัด `T` → `dd/mm/yyyy` | `LD:5430-5436` |
| วันเวลาประวัติ | `dd/mm/yyyy h:mm AM/PM` | `LD:5554-5561` |
| `workRecordDate` | `<datetime-local>` + `':00'` → `YYYY-MM-DDTHH:mm:ss` ไม่มี timezone | `LD:7606-7682` |
| SLA กลุ่ม (ตาราง) | `computedTotal = Σ ตัวเลขใน r.sla ของแถวที่ done` · `computedOver = max(0, total − sla_limit)` เมื่อ `sla_limit > 0` · ป้ายจาก API `slaDiff = sla_limit − sla_actual` (< 0 = เกิน สี `#A80000`) | `LD:5991-6137` |
| SLA ขั้น | `slaActual + ' วัน'` (i18n `label.ld2.days_unit`) | `LD:6140-6236` |
| stepper | done = `i < active` หรือ (ปิดแล้ว และ `i == active`) | `LD:2031-2071` |
| ส่งต่อหลายปลายทาง | เพิ่มการ์ดได้เมื่อมีกลุ่มอื่นที่ `orderNo` เท่ากับกลุ่มแรก | `LD:7187-7227` |
| แท็ก | สูงสุด 6 · แสดง `(n/6)` | `C/tag_modal.xhtml:111-176` |
| avatar ผู้เข้าถึง | 3 รูป + `N+` | `LD:1963-1974` |
| สีอ่านง่าย (dark mode) | contrast < 4.5 → ปรับ L ให้ ≥ 4.6 | `LD:1831-1877` |

#### 9.6.3 ฝั่ง BFF (`LeadBoardView` — ใช้กับหน้า activity / emulate `/contact-activities`)
| เรื่อง | สูตร | cite |
|---|---|---|
| ช่องทางติดต่อ → key | LINE/ไลน์→`line` · WHATSAPP→`whatsapp` · FACEBOOK/FB/เฟซ→`fb` · MAIL/อีเมล→`email` · SMS→`sms` · CALL/PHONE/โทร→`call` · VISIT/เยี่ยม→`visit` · อื่น→`note` | `crm/src/java/com/ace/manage/content/LeadBoardView.java:665-675` |
| นับเป็นการติดต่อ | ตัด `system` และ `forward_note` ออก | `crm/src/java/com/ace/manage/content/LeadBoardView.java:638-663` |
| badge | `leadStatus` (ถ้า `ACTIVE` ใช้ `activeStatus`) · ว่าง → `NEW` | `crm/src/java/com/ace/manage/content/LeadBoardView.java:686-690` |
| สรุปจากแถว (fallback) | total · new · success (`SUCCESS`\|`SOLD`) · lost · inactive · active + hot/warm/cold → key `active_high/medium/low` | `crm/src/java/com/ace/manage/content/LeadBoardView.java:699-745` |
| สรุปจาก backend | `statusSummary {total,new,success,lost,inactive,active:{total,hot,warm,cold}}` | `crm/src/java/com/ace/manage/content/LeadBoardView.java:747-762` |
| วันที่ | `yyyy-mm-dd` → `dd/mm/yyyy` | `crm/src/java/com/ace/manage/content/LeadBoardView.java:678-683` |
| ดึงทุกหน้า | หน้าละ `activity.list.perpage` (200) สูงสุด `activity.list.maxrows` (1000) · กันซ้ำด้วย id | `crm/src/java/com/ace/manage/content/LeadBoardView.java:993-1127` |

### 9.7 ช่องว่าง / ยังไม่ยืนยัน

#### 9.7.1 บั๊ก / ความเสี่ยงที่เห็นในโค้ด
1. **error หาย:** GET proxy (`sendGET`) แปลง error ของ backend เป็น `{"status":204,"message":"no content"}` / `{}` / `[]` HTTP 200 · POST proxy ส่ง body error กลับเป็น HTTP 200 · มีแค่ `LeadDetailServlet`, `ContactActivitiesServlet`, `ActivityDetailServlet`, schedule servlets ที่ copy status จริง (9.2.1)
2. **บันทึกแบบไม่ดูผล:** `leadUpdate` ทุก action + เพิ่ม/ลบสินค้า ไม่เช็คผล → ล้มแล้วผู้ใช้ไม่รู้ (`LD:5677-5693`, `C/add_product_modal.xhtml:133-158`, `LD:6840-6859`)
3. **ค่าเพี้ยนเงียบ:** `amount` parse ไม่ได้ = 0 · `leadId` parse ไม่ได้ = 0 แล้วยังยิง (`crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:64-75`, `crm/src/java/com/ace/manage/content/LeadUpdateServlet.java:152-154`)
4. **สิทธิ์:** BFF เขียนข้อมูลไม่เช็ค role · หน้าเช็คแค่ซ่อนปุ่ม · `/board/leads` ไม่มีสิทธิ์ตอบ `[]` ไม่ใช่ 403 (`crm/src/java/com/ace/manage/content/LeadsBoardServlet.java:49-55`)
5. **token หลุด log:** curl dump พร้อม token จริง (`crm/src/java/com/ace/utils/Data_API.java:52-53`)
6. **id ลง path ไม่ตรวจรูป:** `leadId` จาก request ต่อ string ลง URL ตรง ๆ (เช่น `crm/src/java/com/ace/manage/content/LeadAccessorsSearchServlet.java:49`)
7. **ไม่มี timeout:** PATCH (`HttpClient`) และ DELETE materials (`HttpURLConnection`) ไม่ตั้ง timeout (`crm/src/java/com/ace/utils/Data_API.java:734-772`, `crm/src/java/com/ace/manage/content/LeadMaterialsServlet.java:64-107`)
8. **N+1:** emulate `/contact-activities` ยิง contact-history ต่อ lead (parallel stream) และ `ProspectLeadsServlet` ไล่ list ทุก (ผลิตภัณฑ์ × กลุ่ม) (`crm/src/java/com/ace/manage/content/LeadBoardView.java:1216-1253`, `crm/src/java/com/ace/manage/content/ProspectLeadsServlet.java:55-246`)
9. **ค่าฝังในโค้ด:** `saleGroupId` default ใน `LeadCreateServlet` (`crm/src/java/com/ace/spring/servlet/LeadCreateServlet.java:30-31`) · ตัวเลือกสถานะใน filter (`F:89-93`)
10. **หน้าเก่าต่อ DB ตรง** + SQL ต่อ string (`crm/src/java/com/ace/manage/content/LeadView.java:3268-3391`) · ยังเปิดได้ถ้ารู้ URL (`lead_step`, `lead_detail_step`) · backup 3 ไฟล์ไม่อยู่ใน PageAccessRules → login แล้วเปิดได้ไม่เช็ค feature (9.4.1)
11. **ยอดรวมคอลัมน์ไม่ตรงจำนวน** (รวมเฉพาะที่โหลด) (`L:877`, `L:881`)
12. **filter "ล้าง" ไม่ reload** · badge ≥1 เสมอ (`F:522-538`, `F:369`)
13. **ไม่มีเพดานความยาว** ทุกช่องข้อความในหน้า detail (ไม่มี `maxlength`) · เนื้อหาการติดต่อไม่บังคับ · ปิดโอกาสขายไม่มีเหตุผล · ปิดกลุ่มส่ง remark ตายตัว (notes detail (c), (h))
14. **วันเวลาไม่มี timezone** (`workRecordDate`, นัดหมาย) (`LD:7606-7682`, `WM:1425-1434`)
15. **`ownerOk` รวม `returnToId`** — กติกาไม่ชัด (`LD:1627-1644`)
16. `ActivityStepsServlet` ตัดช่องของ backend เหลือ 8 ช่อง (`crm/src/java/com/ace/manage/content/LeadBoardView.java:235-258`)

#### 9.7.2 สิ่งที่ยังไม่ได้ตรวจ (ยังไม่ยืนยัน)
- พฤติกรรมจริงของ backend: status / error code / การเช็คสิทธิ์ / การตรวจค่า (เดือน 1–12, ปี, activeStatus, outcome) — ฝั่ง BFF ไม่ตรวจเลย
- backend รับ `workRecordDate` ใน contact-activities หรือไม่ (comment ใน servlet บอกยังไม่รองรับ)
- `/leads/{id}/forward-assignees` และ `/leads/schedules/cancel` มีจริงใน backend หรือไม่ (comment บอก cancel = 404)
- รูปแบบปีจริงจาก `/board/fiscal-years` (ค.ศ./พ.ศ.) · รูปแบบ `lastUpdatedAt`
- servlet master ที่หน้าใช้ (`/board/tags`, `/board/sale-groups`, `/board/employees`, `/board/material-groups`, `/board/materials`, `/board/fiscal-years`, `/board/master/*`) — ไม่ได้อ่านทีละตัวในงานนี้ (คนละ controller กับ `/leads`)
- servlet dashboard ไม่ได้อ่านทีละบรรทัด (9.3.24)
- `css/lead.css`, `css/lead_detail.css` (สีบางส่วนอยู่ใน CSS) · ส่วนแท็บลูกค้าใน `LD:3257-4045`, `LD:4416-4870`, `LD:6432-6700` (เป็นเรื่อง prospect)
- ไม่ได้รันระบบจริง · ทุกข้อมาจากการอ่านโค้ด

### 9.8 checklist สิ่งที่ระบบใหม่ต้องมี (จากฝั่ง BFF + หน้าจอ)

**ข้อมูล / endpoint**
- [ ] list โอกาสขายแบบ board (ต่อคอลัมน์ขั้นตอน + paging ต่อคอลัมน์ + `meta.total`) และแบบ list (paging) ด้วย filter: ผลิตภัณฑ์ · กลุ่ม · ขั้น · ค้นข้อความ · แสดงที่ปิดแล้ว · ช่วงวันที่ · จังหวัด/อำเภอ · สถานะ · ทีมขาย · ผู้รับผิดชอบ · แท็ก · sort 5 แบบ (9.5.1)
- [ ] response ของ list มี `statusSummary`, `wfStepSummary[{id,name,code,count,orderNo}]`, `usesWorkflowStep`, กลุ่ม default ที่ server เลือก, และ **ยอดเงินรวมต่อคอลัมน์จาก server** (แก้ 9.7.1 ข้อ 11)
- [ ] filter `prospectId` ใน list (แทน `ProspectLeadsServlet` ที่ไล่ทุกผลิตภัณฑ์)
- [ ] ใบเดียว: ข้อมูลลูกค้าย่อ · ยอด · ทีม/พนักงานขาย/ผู้รับผิดชอบ · เดือน/ปีเป้าหมาย · ความต้องการ · สถานะ + อุณหภูมิ · แท็ก · สินค้า · ผู้เข้าถึง · ขั้นปัจจุบัน (`canReturn`) · กลุ่ม/ขั้นทั้งหมด + SLA · นัดหมาย/งาน · ประวัติการติดต่อ · `permissions` ต่อใบ
- [ ] แก้ทีละช่อง (PATCH) ยอด · ความต้องการ · เดือน · ปี · อุณหภูมิ · ทีม/ผู้รับผิดชอบ · แท็ก (แทนทั้งชุด) — **ต้องคืนผลให้หน้าแสดง error ได้**
- [ ] เพิ่ม/ลบสินค้า · เพิ่มผู้เข้าถึง (ลบผู้เข้าถึง = ยังไม่มีในของเดิม → ถาม BA)
- [ ] workflow: ส่งต่อหลายปลายทาง (กลุ่มที่ `orderNo` เท่ากัน) · ส่งกลับ (ต้องมีเหตุผล) · ปิดกลุ่ม · ปิดโอกาสขาย `sold`/`lost` (เหตุผล = ถาม BA) · รายชื่อกลุ่ม/ผู้รับที่ส่งต่อ/ส่งกลับได้
- [ ] บันทึกการติดต่อ (ช่องทาง 8 ค่า · เนื้อหา · ขั้น · เวลาอ้างอิง) และย้ายขั้นผ่านการบันทึกการติดต่อ · เก็บ enum ช่องทางเป็นตัวอักษร ไม่ใช่ป้ายของ o2o
- [ ] ประวัติการติดต่อ + filter (กลุ่ม · ขั้น · พนักงาน · ช่องทาง)
- [ ] สร้างโอกาสขายจาก prospect (ผลิตภัณฑ์ · กลุ่ม · ผู้รับผิดชอบ) ใน **transaction เดียว** (ของเดิมยิง 2 ครั้งไม่ rollback) · กันสร้างซ้ำด้วย `Idempotency-Key` แทน sessionStorage 15 นาที
- [ ] นัดหมาย/งานผูกโอกาสขาย (ของเดิมอยู่ `/schedules` คนละ controller)
- [ ] จำ filter ต่อผู้ใช้ (ของเดิมเก็บใน HTTP session)

**กติกา / คุณภาพ**
- [ ] 401 / 403 / 404 / 422 / 409 ตามมาตรฐาน · ห้ามตอบ 200 เมื่อล้ม (แทน 9.7.1 ข้อ 1)
- [ ] เช็คสิทธิ์ฝั่ง server ทุกการกระทำ (ของเดิมเช็คแค่ซ่อนปุ่ม) · map key เดิม 15 ตัว (9.5.4) เป็นรหัสการกระทำใหม่ · กติกา `_Sup` / เจ้าของ (รวม `returnToId`?) ต้องให้ BA ยืนยัน
- [ ] ตรวจค่า: เดือน 1–12 · ปี · ยอดเงินเป็นทศนิยม (ไม่แปลงผิดเป็น 0) · สถานะเป็น enum · เพดานความยาวทุกช่องข้อความ
- [ ] วันเวลามี timezone (Asia/Bangkok) · ปีเป็น ค.ศ. ใน API
- [ ] ห้าม log token · ห้ามต่อ DB ตรงจากหน้า · ห้ามค่าฝังในโค้ด (`saleGroupId` default)
- [ ] ไม่ต้องทำหน้า backup / `lead_step` / `lead_detail_step` / `activity_step` ตามของเดิม
- [ ] เอกสารแนบของหน้า detail เป็นของ prospect — ถ้าต้องการไฟล์ระดับ Opportunity ต้องถาม BA (ของเดิมไม่มี)

---

## 10. ตาราง / entity ที่แตะ

schema `backoffice` · ชื่อตารางจากค่าคงที่ `DB_PG` (`sm:constant/DB_PG.java` `(ไม่ได้เปิดอ่านทั้งไฟล์ — ชื่อจาก SQL ที่อ่าน)`)

| ตาราง | key | ความหมาย | อ่าน/เขียนโดย |
|---|---|---|---|
| `lead` | `id` (genid) · `txno` | หัวโอกาสขาย (ดูคอลัมน์ 10.1) | ทุก endpoint |
| `leadmaterialitem` | (`leadid`, `detailorderno`) | สินค้า/วัสดุที่สนใจ: `materialid/code/name`, `remark` | 5.2 · 6.6-6.7 |
| `leadtagitem` | (`leadid`, `detailorderno`) | แท็กของ lead: `tagid/code/name` | 5.1 · 5.11 · 6.8-6.10 |
| `ggwtag` | `id` | master แท็ก: `code`, `name`, `color_code`, `usagestatus`, `removestatus`, `status` | 6.8 (สร้างใหม่ได้) |
| `leadactivitystatusitem` (lai) | (`leadid`, `detailorderno`) | ประวัติการขยับขั้นตอนต่อ lead: `changedate, cac_txno, prev_lead, wfs_refdocno/type, wfs_detailorderno, changestep_status, duration, rework_status, salegroup*, assign_to* (ผู้รับงาน), saleperson* (เจ้าของ), emp_login* (ผู้กด), procedure*, proceduregroup*, from_procedure*, from_proceduregroup*, from_assign_to*, prospect*` | ทุกจุดที่ขยับขั้นตอน |
| `leadcurrentstepitem` (csi) | (`leadid`, `detailorderno`) | ขั้นตอนปัจจุบัน 1 แถว/WFS active: `ref_txno, activitygroup*, activitystep*` · board/chip อ่านตารางนี้ | เขียนโดย `syncCurrentStepItems` เท่านั้น |
| `leadresponsibleitem` | (`leadid`, `detailorderno`) | ผู้รับผิดชอบ (grid): `res_employeeid/code/name` | R1b · 5.4 · 6.13 · 6.11 · 6.19 · 6.20 |
| `lead_employee_access` | (`lead_id`, `position_id`, `employee_id`) | สิทธิ์เห็นที่ grant: `first_granted_at, last_granted_at, revoked_flag ('N')` | ส่วน 3 · 6.14 |
| `position_closure` | (`ancestor_position_id`, `descendant_position_id`) + `depth` | ลำดับชั้นตำแหน่ง (หัวหน้าเห็นของลูกน้อง) | R6 · 5.4 |
| `workflowstep` (WFS) | `id` · `txno` | เอกสารขั้นตอนต่อกลุ่ม: `status, workflowstep_status, parent_refdoctype/no, refdocno, lead_txno, flow_refdoctype/no, employee* (ผู้รับงาน), assign_to* (พนักงานขาย), salegroup*, movementtype*, …` | WF ทั้งหมด |
| `workflowstepactivitystatusitem` | (`workflowstepid`, `detailorderno`) | ประวัติขั้นตอนใน WFS (คอลัมน์ชุดเดียวกับ lai + `from_*`, `rework_status`, `duration`) | WF ทั้งหมด |
| `workflowstepconfig` | `id` | config ต่อ movement type (+ `ggwbranchid`, `removestatus`) | 5.x |
| `workflowstepconfiggrouppipelineitem` | – | กลุ่มขั้นตอนใน config: `activitygroupid/code/name, orderno` | 5.x · 6.21 |
| `workflowstepconfigsteppipelineitem` | – | ขั้นตอนใน config: `activitystepid/code/name, activitygroupid/code/name, orderno` | 5.x · 6.19 · 6.21 |
| `activitygroup` | `id` | master กลุ่มขั้นตอน: `code, name, color_code, usagestatus, removestatus` | 5.1 · 5.5 |
| `activitystep` | `id` | master ขั้นตอน: `code, name, sla` (วัน) | 5.2 · 5.3 · 6.17 |
| `contactactivity` (CA) | `id` · `txno` | บันทึกการติดต่อ/เหตุการณ์: `lead_txno, contact_from, content, createtime, work_record_date, assign_to*, saleperson*, createby*, procedure*, proceduregroup*, flow/parent refdoc, next_step, schedule_txno, ggwbranchid, removestatus, …` | 5.2 · 5.3 · 5.12 · 6.x |
| `schedule` | `id` · `txno` | นัดหมาย/งาน: `lead_txno, topic, detail, schedule_type, appointment_date/time, appointment_status, task_status, all_day, task_assignee*, workflowstep (WFS txno), activitystep*/activitygroup*, status, removestatus, ggwbranch*` | 5.2 · 6.15-6.16 |
| `ggwprospect` | `id` | ลูกค้ามุ่งหวัง (อ่านหลายช่อง · เขียน `sale_person*`, `sale_group*`, `procedure*`, `proceduregroup*`) | 5.1 · 5.2 · 6.13 · 6.22 |
| `saleperson` / `salepersonitem` | `id` | พนักงานขาย + mapping ทีมขาย | R4 · 6.13 · 6.21 |
| `salegroup` | `id` | ทีมขาย | 6.13 |
| `employeeemployee` (+ `…subpositionitem`, `…tradingbranchitem`, `…coverforitem`) | `id` | พนักงาน / ตำแหน่ง / สังกัดบริษัท / ผู้ทำแทน | ส่วน 3 · 5.4 · 6.x |
| `positionposition` · `positionpositionrolepositionitem` · `role_permission` · `permission` | – | ตำแหน่ง → role → permission code | ส่วน 2.3 · R9 |
| `movementtype` · `movementtypetxtypeitem` · `movementtyperule` · `movementtyperulemovementtyperuleitem` | – | ประเภทรายการ / กฎ (WF หรือไม่) | 5.1 · 6.21 |
| `material` | `id` | master สินค้า | 6.6 |
| `ggwfiscalyears` | `id` · `code` | ปีงบ | 6.2 · 6.21 |
| `ggwdistrict` · `ggwprovince` | – | ที่อยู่ (กรองจังหวัดผ่าน `ms_province_id`) | 5.1 |
| `genid` | `genkey` | ตัวนับ id ต่อตาราง (`lastid`, `totalcount`) | ทุกการสร้าง |

### 10.1 คอลัมน์ของ `lead` (`sm:model/entity/postgres/ts/Lead.java`)
| กลุ่ม | คอลัมน์ | หมายเหตุ |
|---|---|---|
| เอกสาร | `id`, `txno`, `txtype` (`LD`), `txdate`, `createtime`, `remark`, `refdocno`, `flow_refdoctype/no`, `parent_refdoctype/no`, `status`, `removestatus` (ค่าเริ่ม `""`), `createby` (0) | |
| เจ้าของ (legacy) | `user_owner`, `role_owner`, `user_destination`, `role_destination` | ใส่ `""` เสมอ |
| ธุรกิจ | `lead_status`, `active_status`, `lead_type`, `lead_demand` (text), `amount` (BigDecimal NOT NULL ค่าเริ่ม 0), `referral`, `target_month`, `target_yearid/code/name` | |
| คน | `assign_toid/code/name` (พนักงานขาย), `salegroupid/code/name`, `employeeid/code/name` (ผู้รับผิดชอบ), `createbyid/code/name` | |
| อ้างอิง | `prospectid/code/name`, `movementtypeid/code/name`, `document_categoryid/code/name`, `ggwbranchid/code/name` | |
- **ไม่มี** คอลัมน์ version / updated_at / updated_by ใน entity ที่อ่าน → ไม่มี optimistic lock และไม่มีประวัติการแก้ (audit) ของหัว lead `(ยังไม่ยืนยันจาก schema จริง)`

---

## 11. enum / ค่าสถานะ

| enum (ไฟล์) | ค่า (ชื่อ Java → ค่าใน DB) | ค่าเริ่ม/หมายเหตุ |
|---|---|---|
| `LeadStatus` | NEW→`new` · ALLOCATE_NEW→`allocate_new` · ACTIVE→`active` · INACTIVE→`inactive` · LOST→`lost` · SOLD→`success` (อ่าน `sold` ได้) · DELIVERED→`delivered` | `fromCode` ไม่รู้จัก → NEW · null เขียนเป็น `new` |
| `ActiveStatus` | HOT→`hot` · WARM→`warm` · COLD→`cold` | ไม่รู้จัก → COLD · สร้างใหม่ = HOT |
| `LeadType` | MAIN_STREAM→`main_stream` · CROSS_SALE→`cross_sale` | ค่าเริ่ม MAIN_STREAM · listing แสดงเฉพาะ main_stream |
| `Status` (เอกสาร) | NEW→`new1` (`new` ก็อ่านได้) · WAIT→`wait` · SUCCESS→`success` · REMOVE→`remove` · WAIT_SEND→`wait_send` · WAIT_REWORK→`wait_rework` · WAIT_REWORK_SEND→`wait_rework_send` · WAIT_DELAY→`wait_delay` · WAIT_TO_FOLLOW→`waitToFlow` · CANCEL→`cancel` · INACTIVE→`inactive` | |
| `RemoveStatus` | NOT_REMOVE→`""` · ACTIVE→`active` · REMOVE→`remove` | (`ggwtag` ใช้ `use`) |
| `TargetMonth` | `1`..`12` (ชื่อเดือนไทย) · NA→`N/A` (ไม่ระบุ) | |
| `ScheduleType` | APPOINTMENT · TASK | เก็บตัวเล็กใน `schedule_type` (`sm:model/enums/ScheduleType.java:6-9`) |
| `TaskStatus` | DOING→`doing` · SUCCESS→`success` · CANCEL→`cancel` | `fromString` ไม่รู้จัก → null (`sm:model/enums/TaskStatus.java:7-30`) |
| `appointment_status` | ข้อความอิสระ · ค่าเริ่ม `scheduled` · `success`/`cancel` = จบ (ซ่อน + สร้าง CA) | ไม่มี enum |
| `Priority` | `most_urgent`, `urgent`, `medium`, `few`, `lowest` | CA ใช้ `medium` เสมอ |
| `contact_from` (CA) | ค่าจาก UI (`channel`) · `system` (อัตโนมัติ) · `forward_note` (โน้ตตอนส่งต่อ) · `note` (= `manual` ตอนกรอง) | ไม่มี enum ฝั่ง server |
| `changestep_status` / `rework_status` | 1/2/3 · 1/2 | ส่วน 7.5 |
| `step.status` (SLA view) | `pending` · `done` · `current` | C18 |
| accessor `type` | `responsible` · `salesperson` · `supervisor` | 5.4 |
| board `stepCode` (closed) | `success` · `lost` | 5.1.2 |

---

## 12. ค่าตั้ง (config property)

| property / key | ค่าเริ่ม | ใช้ที่ | ผล |
|---|---|---|---|
| `permission.enforce` | โค้ด `false` · yml `${PERMISSION_ENFORCE:true}` → มีผลจริง `true` | `AccessControlServiceImpl.java:39` · `application.yml:113-114` | false = ไม่มีสิทธิ์ก็แค่ log WARN (ด่าน `@RequirePermission` ไม่บล็อก) · ค่าบน server จริงยังไม่ยืนยัน |
| `auth.require-token` | `true` | `WebMvcConfig.java:28` | ใช้กับ `/api/v1/master-data/**` เท่านั้น — **ไม่ครอบ `/api/v1/leads`** |
| `crm.accessors.branch-audit` | `false` | `[LR]:126` | true = query เพิ่มเพื่อ log ผู้ถูกตัดเพราะบริษัท |
| `crm.lead.close.blocking-statuses` | `wait` | `[LW]:142` | สถานะ WFS ที่นับว่า "ค้าง" ตอนปิด lead (CSV) |
| `triplesale.postgres.statement-timeout-ms` | `110000` | `sm:config/VaultConfig.java:36` | เกิน → 503 "Query canceled" |
| `TripleSale.ERP.PostStandardDataUri` (ตาราง `conf_parametervalue`) | – | `sm:service/ApiCalloutService.java:233` | URL ของ ERP สำหรับ `customer_create` |
| `TripleSale.ERP.ApiKey` (ตาราง `conf_parametervalue`) | – | `ApiCalloutService.java:234` | ส่งเป็น query `apikey` (ค่าเป็นความลับ ไม่คัดลอก) |
| movement type code `SCD-01` | – | `[LW]:249` | ต้องมีใน `movementtype` ไม่งั้นสร้าง schedule ไม่ได้ |
| movement type code `CAC-01` (`Constant.MOVEMENT_TYPE_CODE_CONTACT_ACTIVITY`) | – | `[LW]:1523` | ต้องมี ไม่งั้นบันทึก CA ไม่ได้ |
| genid key ต่อตาราง (`lead`, `contactactivity`, `workflowstep`, `schedule`, `ggwtag`) | – | `GenIdServiceImpl.java:30-31` | ไม่มี = 404 |

---

## 13. ช่องว่าง / ยังไม่ยืนยัน

**ความปลอดภัย / การแยกบริษัท**
1. ด่าน permission code **ไม่บล็อกจริง** ถ้า `permission.enforce=false` (ค่าเริ่มในโค้ด · แต่ yml ตั้ง true ถ้าไม่มี env `PERMISSION_ENFORCE` · ค่าบน server ยังไม่ยืนยัน) · ถ้า false ด่านที่บล็อกจริงคือด่านระดับคนใน `[LW]` บาง endpoint เท่านั้น (ตาราง 6.0) — PATCH field ต่าง ๆ / materials / tags / schedules PATCH / GET ทั้งหมด ไม่มีด่านคน
2. `GET /leads` กรองบริษัท+การมองเห็นเฉพาะเมื่อมี `Authorization` (`[LR]:811-815` · `[LR]:1749-1752`) — ไม่มี token = ไม่มีตัวกรอง (ถ้า `PermissionInterceptor` ปล่อยผ่าน) `(ยังไม่ยืนยันพฤติกรรม resolveUsername เมื่อไม่มี token)`
3. `GET /leads/{id}` และ `/contact-history`, `/accessors`, `/tags`, `/activity-*`, `/forward-*` เช็คแค่บริษัท **ไม่เช็คกฎการมองเห็นรายคน** (`[LR]:2050-2053`)
4. `GET /{id}/return-groups` อ่าน lead **ไม่กรองบริษัท** (`[LR]:2633-2639`)
5. ไม่พบ/ข้ามบริษัทตอบ **400** (ไม่ใช่ 404) เกือบทุกเส้น · มีบางเส้นตอบ 404 (5.12, 6.14, 6.18) → ไม่สม่ำเสมอ
6. master ที่รับ id จาก body ไม่ตรวจบริษัท/สถานะ: `materialId`, `saleGroupId`, `salePersonId`, `employeeId` (assign/create/forward), `tagIds`, `movementTypeId` (create), `taskAssigneeId`
7. `addTag` สร้าง master tag ใหม่โดยไม่ผูกบริษัท `(ยังไม่ยืนยันว่า ggwtag มี ggwbranchid)`
8. `grantLeadAccess` grant ทุกตำแหน่งของพนักงาน (ทุกบริษัท) · `EMPLOYEE_BRANCH_COND` fail-open สำหรับพนักงานที่ไม่มีแถวสังกัด (`[LR]:89-112`)
9. ไม่พบโค้ดที่ revoke `lead_employee_access` → คนที่เคยรับงานเห็น lead ตลอดไป
10. `resolveWfsIdByTxNo` ไม่กรองบริษัท (`[LW]:1366-1379`)
11. `buildSlaGroups` / `/activity-groups` / `/activity-steps` / `resolveStepGroup` อ่าน config ไม่กรองบริษัท

**ความถูกต้องของข้อมูล**
12. เลขเอกสาร = เวลา + สุ่ม 4 หลัก ไม่กันซ้ำ · `genid` ไม่ lock (ชนกันได้เมื่อพร้อมกัน)
13. `detailorderno = MAX+100` ไม่ lock ทุกตาราง item → PK ชนได้เมื่อพร้อมกัน (โค้ดยอมรับเองที่ forward `[LW]:1975-1978`)
14. ไม่มี version / optimistic lock บน lead / WFS → แก้พร้อมกันทับกันเงียบ
15. ไม่มีประวัติการแก้ (audit trail) ของหัว lead (amount, demand, เดือน/ปี, active status, tags, materials) — มีแค่ CA สำหรับ create/forward/return/schedule จบ
16. `POST /leads` รับ `saleGroupId` (บังคับ) แต่ไม่ใช้
17. ERP sync ยิงใน common pool **ทันที** ไม่รอ commit → ถ้า transaction rollback ERP อาจได้ข้อมูลแล้ว `(ยังไม่ยืนยัน)`
18. forward reuse WFS ปลายทาง**ทุกสถานะ** (รวม `success`/`wait_delay`) โดยไม่เปลี่ยนสถานะในบางกรณี (ตาราง 7.3 แถวท้าย)
19. forward ใช้ `_Sup` ของ `CRM_Lead_Assign_Sup` ไม่ใช่ `CRM_Lead_Forward_Sup` `(ยังไม่ยืนยันว่าตั้งใจ)`
20. non-WF forward ไม่อัปเดต `leadresponsibleitem` (ผู้รับผิดชอบคนเก่ายังอยู่ใน grid) `(ยังไม่ยืนยันผลบนจอ)`
21. `allocate_new`, `delivered`, `lead.status=cancel`: ไม่พบโค้ดที่ตั้งค่า
22. `PATCH /target-month` ส่ง `month > 12` → ผลของ `toEnum` ไม่ได้อ่าน
23. `target_yearcode` ไม่ใช่ตัวเลข → detail 500 `(ยังไม่ยืนยัน)`

**ผลลัพธ์ / UX**
24. `statusSummary` ไม่ใช้ตัวกรอง `employeeId`, `tagIds`, `activeStatus`, `leadStatus`, `activityGroupId/StepId` → ตัวเลขไม่ตรงกับรายการที่เห็น
25. closed board `amount` รวมเฉพาะหน้าปัจจุบัน
26. ไม่มีเพดาน `perPage` · `page < 1` → OFFSET ติดลบ `(→ 500 ยังไม่ยืนยัน)` · search ไม่ escape `%`/`_`
27. `dateTo` เทียบ `txdate <= :dateTo::date` — ถ้า `txdate` เป็น timestamp รายการของวันสุดท้ายหลัง 00:00 หลุด `(ยังไม่ยืนยันชนิดคอลัมน์)`
28. ชื่อ step ของ kanban เก็บใน field ของ singleton (`[LR]:1012-1013`) → request พร้อมกันอาจเห็นชื่อผิด `(ยังไม่ยืนยันผลจริง)`
29. lead fork แสดงการ์ดเดียวต่อคอลัมน์ (`[LR]:895-900`)
30. `viewMode` คอมเมนต์บอกค่าเริ่ม list แต่โค้ดเริ่มที่ `board`
31. response ของ `POST /leads` คืน enum เป็นตัวใหญ่ (`WAIT`, `NEW`, `HOT`) ส่วน GET คืนตัวเล็ก
32. timestamp ใน envelope ไม่มี timezone
33. `MissingRequestHeaderException` (ไม่มี `Authorization` บน endpoint ที่ `required=true`) → ไม่มี handler เฉพาะ → 500 `(ยังไม่ยืนยัน)`
34. C16: `lastActivity` จาก lai น่าจะ parse ไม่ได้เสมอ
35. ไฟล์แนบ และ "การอนุมัติ" (approval): **ไม่มีในโมดูล lead** (ไม่พบใน `LeadController` / `[LW]`) · ไฟล์แนบที่เห็นในหน้า detail เป็นของ **prospect** (ส่วน 9.8) · ถ้าระบบใหม่ต้องการไฟล์/อนุมัติระดับ Opportunity = ต้องถาม BA
36. migration ใน `sm-res:db.migration/` ต้อง "รันมือ" (ไม่มี Flyway) (`sm-res:db.migration/20260923_customer_support_lead_all_view.sql:13-14`) — สภาพ schema จริงอาจไม่ตรงไฟล์

**BFF (crm)** — รายละเอียดส่วน 9 (บั๊ก/ความเสี่ยงฝั่งหน้าจอเพิ่มเติมดู 9.7)
37. servlet GET ที่ใช้ `sendGET` กลืน error ของ backend → หน้าเว็บได้ 200 + `{"status":204}` / `[]` / `{}` (แยก "ไม่มีข้อมูล" กับ "ล้ม" ไม่ได้) (`crm/src/java/com/ace/manage/content/LeadForwardGroupsServlet.java:54-57`)
38. servlet เขียนส่ง error envelope ของ backend ต่อด้วย **HTTP 200** (ยกเว้น `ContactActivitiesServlet` / `LeadDetailServlet` ที่ copy status) (`crm/src/java/com/ace/manage/content/LeadCloseServlet.java:66-81`)
39. ⚠️ `Data_API` พิมพ์ curl พร้อม token จริงลง log (`crm/src/java/com/ace/utils/Data_API.java:52-53`) · พิมพ์ body ของ request ที่ error ลง `System.err`
40. BFF เรียก path ที่**ไม่มี**ใน `LeadController`: `GET /leads/{id}/forward-assignees` (`crm/src/java/com/ace/manage/content/ForwardAssigneesServlet.java:45`) · `POST /leads/schedules/cancel` (`crm/src/java/com/ace/manage/content/LeadView.java:3992`) → น่าจะ 404 `(ยังไม่ยืนยัน)`
41. endpoint ที่ BFF ไม่เรียกเลย: `GET/PATCH /{leadId}/contact-activities/{caTxNo}` · `GET /{id}/forward-steps` · `GET/POST /{id}/tags` · `DELETE /{id}/tags/{tagId}` · accessors แบบแบ่งหน้า · `/leads/schedules` (หน้าใหม่ใช้ `/schedules` ของ controller อื่น) — อาจมีผู้เรียกอื่น (เว็บ Angular / แอป) `(ยังไม่ยืนยัน)`
42. ไม่ส่ง `Accept-Language` ไป backend · แปลชื่อ master เองใน BFF
43. `ContactActivitiesListServlet` / `ActivityListServlet` (โหมด aggregate) ดึง `/leads` ทุกหน้า แล้วเรียก `/contact-history` ทีละ lead (N+1) (`crm/src/java/com/ace/manage/content/LeadBoardView.java:993-1253`)

---

## 14. สิ่งที่ระบบใหม่ต้องมี (checklist)

**ข้อมูล / โครง**
- [ ] ตาราง Opportunity (หัว) ครบช่องใน 10.1 (ยกเว้นช่อง legacy ที่ว่างเสมอ) + `version` + `created_*/updated_*`
- [ ] ตารางลูก: สินค้า (materials), แท็ก, ผู้รับผิดชอบ, ผู้มีสิทธิ์เข้าถึง (grant), ประวัติขั้นตอน (lai), ขั้นตอนปัจจุบัน (csi), เอกสาร workflow step + ประวัติ, contact activity, schedule
- [ ] master ที่อ้าง: prospect, movement type (+ กฎ WF), workflow step config (กลุ่ม/ขั้นตอน/orderno/SLA), activity group (สี), activity step (SLA วัน), พนักงาน/ตำแหน่ง/สังกัด/ผู้ทำแทน, พนักงานขาย + ทีมขาย, material, tag (สี), ปีงบ, จังหวัด/อำเภอ
- [ ] เลขเอกสาร `LD/WFS/CAC/SCD` จากตัวออกเลขกลาง (ไม่ใช้เวลา+สุ่ม) · id UUID v7

**กติกา**
- [ ] แยก WF / non-WF จาก movement type
- [ ] สร้าง: ค่าเริ่ม (`lead_status=new`, `active_status=hot`, ปี/เดือนปัจจุบัน, ทีมขายจากพนักงานขาย) · บังคับกลุ่มเมื่อ config มีกลุ่ม · WFS1 + ขั้นตอนแรก (เลื่อนถ้ายังไม่มีผู้รับผิดชอบ) · CA "สร้าง" อัตโนมัติ · ERP `customer_create` แบบ outbox หลัง commit
- [ ] แก้หัว: เดือน/ปี/ความต้องการ/มูลค่า/ระดับความสนใจ (hot|warm|cold → active · new|inactive) · ห้ามแก้เมื่อปิดแล้ว
- [ ] สินค้า: เพิ่ม (ซ้ำได้?) / ลบ · แท็ก: เพิ่ม (หา-หรือ-สร้าง) / ลบ / ตั้งทั้งชุด
- [ ] มอบหมาย: ทีมขาย/พนักงานขาย/ผู้รับผิดชอบ (ครั้งแรกเท่านั้น เปลี่ยนคน = ส่งต่อ) + mirror ไป WFS + sync prospect
- [ ] ผู้มีสิทธิ์เข้าถึง (non-WF): ตรวจพนักงานอยู่บริษัท + มีตำแหน่ง · เพิ่มได้แม้ปิดแล้ว
- [ ] ส่งต่อ (WF): หลายปลายทาง (fork), ห้ามกลุ่มซ้ำ, ย้อนกลุ่มที่ orderno น้อยกว่าไม่ได้, reuse 1 กลุ่ม = 1 WFS, ตารางสถานะ 7.3, convergence ต้องใช้ step/คนเดิม, ผู้รับว่างได้ ("ไม่ระบุชื่อ"), CA + ประวัติ + duration
- [ ] ส่งต่อ (non-WF): โอนผู้รับผิดชอบ + ขั้นตอน (บังคับเมื่อมี step)
- [ ] ส่งกลับ (WF): เลือกสายแม่ (multi-parent), สถานะ `wait_send`/`wait_rework`, CA + ประวัติ `rework_status=2`
- [ ] ปิดการขาย won/lost: ตรวจ WFS ค้าง ≤ 1 (ค่าตั้งได้), cascade WFS, ล้าง csi/ผู้รับผิดชอบ, view-only หลังปิด
- [ ] ปิดแก้ไขกลุ่มขั้นตอน (close-step): ล็อก CA/schedule ของ WFS นั้น
- [ ] contact activity: เลือก WFS เป้าหมายตามกลุ่ม (fork ต้องระบุ), ต้องมีผู้รับผิดชอบ, เปลี่ยนขั้นตอนได้ (สร้างประวัติเฉพาะเมื่อขั้นตอนเปลี่ยน), แก้วันที่บันทึกได้แม้ปิดแล้ว
- [ ] นัดหมาย/งาน: ผูก WFS ของกลุ่ม, สถานะแยกตามชนิด, จบ (success/cancel) → CA อัตโนมัติ + ซ่อนจาก detail
- [ ] ปิด lead ไม่มี reopen (ยืนยันกับ BA ว่าต้องการไหม)

**การมองเห็น / สิทธิ์**
- [ ] กฎเห็น R1–R9 (ส่วน 3.1) map เข้า `VisibilityRule` / `forList` ของระบบใหม่ — ทั้งรายการและรายตัว**ทุก endpoint** (แก้ข้อ 13.2-13.4)
- [ ] สิทธิ์ทำ (permission code) + ด่านระดับคน + `_Sup` (ตาราง 6.0) — map รหัสเดิม → รหัสการกระทำใหม่
- [ ] grant สิทธิ์เห็นตอนเป็นผู้รับผิดชอบ + หัวหน้าตามลำดับชั้นตำแหน่ง + ผู้ทำแทนตามช่วงวัน + "เห็นทั้งบริษัท (ดูอย่างเดียว)"
- [ ] ไม่พบ/ข้ามบริษัท/มองไม่เห็น = 404 เหมือนกัน · id ใน body ผิด = 422

**อ่าน / รายงาน**
- [ ] รายการ + board + chip กลุ่ม (นับ) + สรุปสถานะ + closed board + ตัวกรองทุกตัวในตาราง 5.1 + ค้นหา (ผ่าน `POST /search` สำหรับเบอร์โทร) + เรียง + แบ่งหน้า (เพดาน 100)
- [ ] detail ครบช่อง 5.2 + currentStep + canReturn + permissions
- [ ] ประวัติการติดต่อแบบ SLA (สูตร C14-C18) + ตัวกรอง
- [ ] ผู้มีสิทธิ์เข้าถึง (3 ประเภท) + ค้น + แบ่งหน้า
- [ ] dropdown: กลุ่ม/ขั้นตอน/กลุ่มส่งต่อ/ขั้นตอนส่งต่อ/ผู้รับงาน/กลุ่มส่งกลับ

**จากฝั่ง BFF / หน้าจอ:** ดู checklist ใน 9.8 (filter `prospectId` ใน list · ยอดรวมต่อคอลัมน์จาก server · สร้าง + มอบหมายใน transaction เดียว · ห้ามตอบ 200 เมื่อล้ม · เช็คสิทธิ์ฝั่ง server ทุกการกระทำ · ไม่ทำหน้าเก่า/backup)
