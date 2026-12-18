# 13 — Master data · เอกสารขาย (Documents) · ใบรับเงิน (RV) · Reference cascade — ระบบ CRM เดิม

> เอกสารนี้อธิบายระบบเดิมเพื่อ **สร้างใหม่ ไม่ port โค้ด** · อ่านจากสำเนาอ่านอย่างเดียว (`git archive HEAD`)
> - `sm` = triplesale-sm (REST service, context `/triplesale-service`) branch develop @a1ba378
> - `crm` = triplesale-crm (BFF WAR + JSF, context `/triplesale`) branch develop-v3 @7c282c0
> - `common` = lib กลางที่ `sm` ใช้
>
> ตัวย่อ path ที่ใช้อ้างอิงในเอกสาร:
> - `SM/` = `sm/src/main/java/com/crm/ace/triplesale/`
> - `CM/` = `common/src/main/java/com/crm/ace/triplesale/common/`
> - `CRM/` = `crm/src/java/com/ace/manage/` · `CRMWEB/` = `crm/web/`
>
> ทุกข้อเท็จจริงมาจากโค้ดที่เปิดอ่าน · อ้าง `ไฟล์:บรรทัด` · ที่อนุมานหรือยังไม่ได้อ่าน = **(ยังไม่ยืนยัน)** · ไม่มีค่า secret ในเอกสารนี้ (มีแต่ชื่อ key)
> ไฟล์ BFF ในหัวข้อ 5–6 อ้างด้วย path เต็มจาก root ของ repo `crm` (`crm/src/java/...`, `crm/web/...`)
>
> สารบัญ: 0 กลไกร่วม · 1 Master data · 2 เอกสารขาย · 3 RV · 4 Reference cascade · 5 BFF · 6 การคำนวณฝั่งหน้าจอ · 7 ช่องว่าง / ยังไม่ยืนยัน · 8 checklist · ตารางฐานข้อมูลดูไฟล์ `19-db-schema-sm.md`

---

## 0. กลไกร่วมที่ทุก endpoint ในเอกสารนี้ใช้

### 0.1 ตัวกรองและ interceptor (ลำดับการทำงาน)

| ลำดับ | ตัว | ใช้กับ path | ทำอะไร | อ้างอิง |
|---|---|---|---|---|
| 1 | `BranchContextFilter` (HIGHEST_PRECEDENCE) | ทุก request | อ่านบริษัท (`ggwbranchid`) จาก token ใส่ `BranchContext` (ThreadLocal) · super admin `s000`/`service` เลือกด้วย claim `org` · ถ้าเลือกได้บริษัทเดียว = เลือกให้อัตโนมัติ · ถ้ายังไม่ได้เลือกและมีหลายบริษัท = **409 `SELECT_ORG_REQUIRED`** ยกเว้น path ก่อนเลือก `/master-data/branches`, `/api/v1/me`, `/api/v1/auth` | `SM/config/WebMvcConfig.java:48-56` · `CM/security/BranchContextFilter.java:63-70`, `:78-83` |
| 2 | `AuthenticationInterceptor` | เฉพาะ `/api/v1/master-data/**` | token ต้องแปลงเป็น username ได้ ไม่งั้น **401** "ต้องเข้าสู่ระบบก่อนใช้งาน" · flag `auth.require-token` (false = log อย่างเดียว) | `SM/config/WebMvcConfig.java:32-42` · `SM/config/AuthenticationInterceptor.java` · `sm/src/main/resources/application.yml:106-110` |
| 3 | `PermissionInterceptor` | `/api/**` | ถ้า method มี `@RequirePermission` → `accessControlService.enforceFromToken(authorization, code)` | `CM/security/PermissionInterceptor.java` · `SM/config/WebMvcConfig.java:32-42` |

`enforceFromToken` (`SM/service/impl/AccessControlServiceImpl.java:58-71`):
1. แปลง token เป็น username
2. ถ้าเป็น system user (`s000` / `service`) → ผ่านเลย
3. ถ้ารหัสสิทธิ์อยู่ใน `getPermissionCodes(username)` (cache Redis `permission-codes` 10 นาที) → ผ่าน
4. ถ้า `permission.enforce=false` → log `[enforce off] would DENY` แล้วผ่าน
5. ไม่งั้น `ForbiddenException("ไม่มีสิทธิ์ใช้งาน (<code>)")` → **403**

ค่าเริ่ม `permission.enforce: ${PERMISSION_ENFORCE:true}` (`sm/src/main/resources/application.yml:113-114`)

### 0.2 การกั้นบริษัท (branch scoping)

- บริษัทปัจจุบัน = `BranchContext` · `COMMON_GGWBRANCH_ID = 0` = แถวกลางที่ทุกบริษัทเห็น (`CM/security/BranchContext.java`)
- ตาราง master / config: `ggwbranchid IN (:branchId, 0)` (เห็นของบริษัทตัวเอง + ของกลาง)
- ตารางธุรกรรม: `ggwbranchid = :branchId` ตรงตัว ผ่าน `BranchScope` (`addTo`, `allows`, `sql`, `appendTo`, `sqlExact`) (`CM/security/BranchScope.java`)
- `BranchTenantResolver` มีอยู่ แต่ไม่มี entity ไหนใช้ `@TenantId` (grep ไม่พบ) → การกรองบริษัททำด้วยมือทุก query (`SM/security/BranchTenantResolver.java`)

### 0.3 รูป response และ error

`ApiResponse` (`SM/model/dto/ApiResponse.java:14-65`): `{timestamp, status, message, result, error, meta}` · `@JsonInclude(NON_NULL)`
- `timestamp` = `LocalDateTime.now()` แบบ `ISO_LOCAL_DATE_TIME` (ไม่มี timezone) (`:23-26`)
- สำเร็จ = `status 200`, `message "success"` (`:29-35`) · มี `created()` 201 แต่ endpoint ในเอกสารนี้ไม่ใช้ (สร้างก็คืน 200)
- error = `{status, message, error: {code: <int เท่ากับ status>, message: <รายละเอียด>}}` (`:57-65` · `SM/model/dto/ErrorDTO.java:6-13`)

`GlobalExceptionHandler` (`SM/exception/GlobalExceptionHandler.java`):

| exception | HTTP | `message` | บรรทัด |
|---|---|---|---|
| `UnauthorizedException` | 401 | Unauthorized | `:29-38` |
| `ForbiddenException` | 403 | Forbidden | `:41-50` |
| `DuplicateProspectException` | 409 | Conflict | `:53-61` |
| `io.jsonwebtoken.JwtException` | 401 | Unauthorized ("token ไม่ถูกต้องหรือหมดอายุ") | `:67-76` |
| `ValidatorException` | **400** | Validation error | `:78-87` |
| `DataNotFoundException` | 404 | Data not found | `:89-98` |
| `MethodArgumentNotValidException` (`@Valid`) | 400 | Validation error · รายละเอียด = `"<field> <defaultMessage>"` ช่องแรกช่องเดียว | `:100-113` |
| `HttpMessageNotReadableException` | 400 | | `:131-143` |
| `DataAccessException` SQLState 57014 (query ถูกยกเลิก) | 503 | Query canceled | `:162-173` |
| `ServiceUnavailableException` | 503 | | `:186-195` |
| `ErpUnavailableException` | 503 | | `:198-207` |
| `ErpBadResponseException` | 502 | | `:210-219` |
| `Exception` อื่น | 500 | | `:234-243` |
| `IllegalArgumentException` | 400 | | `:244-253` |

> ข้อสังเกต: "ไม่พบข้อมูล" หลายจุดในเอกสาร/RV โยน `ValidatorException` → ได้ **400 ไม่ใช่ 404**

### 0.4 ตัวช่วยที่ใช้ซ้ำ

| ตัวช่วย | พฤติกรรม | อ้างอิง |
|---|---|---|
| `GenIdServiceImpl.generateAndUpdateGenId(table)` | ตาราง `genid` (`genkey`, `lastid+1`, `totalcount+1`) transaction `REQUIRES_NEW` · ไม่มี key = `DataNotFoundException("system.notfound.genid.key."+table)` | `SM/service/impl/GenIdServiceImpl.java` |
| `TransactionUtil.withPrefix` | เลขเอกสาร `<prefix>-yyyy-MMdd-HHmmss-<สุ่ม 1000..9999>` · ล้ม = log SEVERE คืน null · RV ใช้ `RV:00` · เอกสารใช้ `<txType>:00` | `SM/util/TransactionUtil.java` |
| `AttachFileServiceImpl.store(folder, fileName, base64)` | ตัด prefix `data:` · decode base64 (ผิด = 400) · POST multipart ไป config `TripleSale.O2O.UploadUri?apikey=<TripleSale.O2O.ApiKey>&folder=<folder>` · folder กรองเหลือ `[a-z0-9_-]` (ว่าง = `misc`) · ชื่อไฟล์อักษรนอก `[a-zA-Z0-9._-]` เป็น `_` ยาวสุด 80 ตัวท้าย · ต้องได้ `{status:"success", attachFile}` · timeout connect 10s read 60s · ถ้า DB rollback ลงทะเบียนย้ายไฟล์ไปถังขยะด้วย `TripleSale.O2O.DeleteUri?apikey&attachfile=` | `SM/service/impl/AttachFileServiceImpl.java` |
| `AttachFileServiceImpl.readAsBase64` | GET `TripleSale.O2O.FileBaseUrl/<path>` | เดียวกัน |
| `ImageReadService.prependDomain` | ต่อหน้า path ด้วย `TripleSale.O2O.FileBaseUrl` · ไม่มีค่า = RuntimeException "System not found domain image" (→ 500) | `SM/service/impl/ImageReadServiceImpl.java` |
| `ApiCalloutService` (ERP) | เรียก ERP JSP ผ่าน Feign `ErpClient` · `callGetResult` คืน null เมื่อ status ไม่ใช่ "200" หรือ exception (`:61-74`) · `probeCodeExists` (`:84-127`) · `callPost` (`:232-249`) · `callUpload("TripleSale.ERP.UploadUri", {file_name, folder, content_base64})` (`:260-276`) · `isSynced(resp)` = `result==true && (hopDone==null || hopDone==true)` (`:299-306`) · Retryable/5xx → `ErpUnavailableException` 503 "ระบบ ERP ไม่พร้อมใช้งาน กรุณาลองใหม่" · อื่น → `ValidatorException` "เรียก ERP API ไม่สำเร็จ" (`:215-221`) · ไม่มี config = `ValidatorException("ไม่พบ config: "+key)` | `SM/service/ApiCalloutService.java` |
| `ConfigServiceImpl` | อ่าน `conf_parametervalue` ผ่าน `ConfigParamCache.forBranch(branchId)` (`DISTINCT ON (config_key)` ค่าของบริษัทชนะค่ากลาง) · `isEnabled` = "Y" · cache Redis `config-param` 1 วัน | `SM/service/impl/ConfigServiceImpl.java` · `SM/repository/postgres/ConfParameterValueRepository.java:29-33` |

---

## 1. Master data — `GET /triplesale-service/api/v1/master-data/...`

Controller: `SM/controller/MasterController.java` (`@RequestMapping("/api/v1/master-data")` บรรทัด 16) · service `SM/service/impl/MasterReadServiceImpl.java`

**สิทธิ์ (ใช้กับทุกเส้นในหัวข้อนี้):** ไม่มี `@RequirePermission` สักเส้น · ด่านเดียวคือ `AuthenticationInterceptor` (ต้องมี token ที่อ่าน username ได้) + `BranchContextFilter` (ต้องเลือกบริษัทแล้ว ยกเว้น `/branches`) · ทุกเส้นเป็น GET · response = `ApiResponse.success(result)` ไม่มี `meta` · ไม่มีการแบ่งหน้าแบบมาตรฐาน (บางเส้นมี `page/perPage` เอง)

**การแปลภาษา:** ฝั่ง `sm` ไม่แปล · คืนชื่อจากฐาน (`name`, บางตารางมี `name_th`/`name_en`) · การแปลข้อความหน้าจอทำที่ BFF ด้วยไฟล์ `masterdata_*.properties` (ดูหัวข้อ 6)

### 1.1 ตารางรวม endpoint

| # | Method + path (ต่อจาก `/triplesale-service/api/v1/master-data`) | parameter | controller บรรทัด | service method (บรรทัด) | cache |
|---|---|---|---|---|---|
| M1 | GET `/countries` | — | 23 | `getCountries` (336) | — |
| M2 | GET `/provinces` | — | 33 | `getProvinces` (342) | — |
| M3 | GET `/districts` | `provinceId` Long **บังคับ** | 43 | `getDistricts` (348) | — |
| M4 | GET `/sub-districts` | `districtId` Long **บังคับ** | 54 | `getSubDistricts` (355) | — |
| M5 | GET `/currencies` | — | 69 | `getCurrencies` (150-173) | Redis `erp-currencies` key `'all'` 60s |
| M6 | GET `/receive-methods` | `outletCode` ค่าเริ่ม `"BR-01"` · `txType` ค่าเริ่ม `"rv"` | 80 | `getReceiveMethods` (185-217) | — |
| M7 | GET `/loan-types` | — | 88 | `getLoanTypes` (362) | — |
| M8 | GET `/attach-file-types` | — | 99 | `getAttachFileTypes` (369) | — |
| M9 | GET `/occupations` | — | 109 | `getOccupations` (375) | — |
| M10 | GET `/nationalities` | — | 119 | `getNationalities` (381) | — |
| M11 | GET `/business-types` | — | 129 | `getBusinessTypes` (387) | — |
| M12 | GET `/contact-types` | — | 139 | `getContactTypes` (393) | — |
| M13 | GET `/material-types` | — | 149 | `getMaterialTypes` (399) | — |
| M14 | GET `/material-groups/{materialGroupCode}/materials` | path `materialGroupCode` | 159 | `getMaterialsByMaterialGroupCode` (405) | — |
| M15 | GET `/material-groups` | — | 170 | `getMaterialGroups` (411) | — |
| M16 | GET `/branches` | header `Authorization` | 181 | `getBranches` (417-445) | — |
| M17 | GET `/materials` | — | 192 | `getMaterials` (456-468) | — |
| M18 | GET `/materials-erp` | — | 202 | `getMaterialsErp` (470-495) | — |
| M19 | GET `/employees-usable` | — | 218 | `getEmployeesUsableForErp` (620-632) | — |
| M20 | GET `/employees-erp` | — | 225 | `getEmployeesErp` (515) | — |
| M21 | GET `/activity-groups` | `movementTypeId` Long ไม่บังคับ | 231 | `getActivityGroups` (528-543) | — |
| M22 | GET `/activity-steps` | `activityGroupId` Long ไม่บังคับ | 246 | `getActivitySteps` (546-553) | — |
| M23 | GET `/employees` | — | 258 | `getEmployees` (556-576) | — |
| M24 | GET `/employees/by-activity-group` | `activityGroupId` **บังคับ** | 272 | `getEmployeesByActivityGroup` (579-607) | — |
| M25 | GET `/sale-person-groups/search` | `key` ไม่บังคับ | 283 | `searchSalePersonGroups` (635) | — |
| M26 | GET `/sale-persons/search` | `key` ไม่บังคับ | 294 | `searchSalePersons` (641) | — |
| M27 | GET `/prospects/search` | `key` ค่าเริ่ม `""` · `page` ค่าเริ่ม 1 · `perPage` ค่าเริ่ม 20 | 305 | `searchProspects` (664-668) | — |
| M28 | GET `/communication-types` | — | 318 | `getCommunicationTypes` (671) | — |
| M29 | GET `/marketing-channels` | — | 328 | `getMarketingChannels` (677) | — |
| M30 | GET `/sale-persons` | `saleGroupId` Long ไม่บังคับ | 338 | `getSalePersons` (683) | — |
| M31 | GET `/sale-groups` | — | 349 | `getSaleGroups` (690) | — |
| M32 | GET `/business-branches` | `page` ค่าเริ่ม 1 · `perPage` ค่าเริ่ม 500 | 360 | `getBusinessBranches` (697-712) | — |
| M33 | GET `/fiscal-years` | — | 373 | `getFiscalYears` (715) | — |
| M34 | GET `/movement-types/{txtype}` | path `txtype` · header `Authorization` | 383 | `MasterFacade` → `getMovementTypes` (737-748) + `tagUsesWorkflowStep` (754-769) | — |
| M35 | GET `/tags` | `key` ค่าเริ่ม `""` | 393 | `searchTags` (772) | — |

รวม **35 endpoint** (grep `@...Mapping` ได้ 36 เพราะนับ `@RequestMapping` ระดับ class ด้วย)

### 1.2 รายละเอียด query ต่อ endpoint

ค่าคงที่ `DEFAULT_PAGE_SIZE = 500` (`MasterReadServiceImpl.java:33`) · ตาราง schema `backoffice` ทั้งหมด · ชื่อตารางมาจาก `SM/constant/DB_PG.java`

**M1 countries** — `CountryRepository.java:18-23`
```sql
SELECT * FROM ggwcountry WHERE removestatus <> 'remove' AND usagestatus = 'release' ORDER BY code
```
- ไม่กรองบริษัท (ตารางกลาง) · map ด้วย ModelMapper เป็น `CountryResDTO`

**M2 provinces** — `ProvinceRepository.java:21-26` · `ggwprovince` เงื่อนไขเดียวกับ M1 · ไม่กรองบริษัท

**M3 districts** — `DistrictRepository.java:21-27` · `ggwdistrict WHERE ms_province_id = :provinceId` + ไม่ถูกลบ + release · ไม่ส่ง `provinceId` = 400 (Spring `MissingServletRequestParameterException`) (ยังไม่ยืนยัน: handler ตัวนี้ตกไป `Exception` 500 หรือไม่ — ไม่มี handler เฉพาะใน `GlobalExceptionHandler`)

**M4 sub-districts** — `SubDistrictRepository.java:22-28` · `ggwsubdistrict WHERE ms_district_id = :districtId` + ไม่ถูกลบ + release

**M5 currencies** — `getCurrencies` (`MasterReadServiceImpl.java:150-173`) `@Cacheable("erp-currencies", key="'all'")`
1. `CurrencyRepository.java:22-28`: `currency` release + ไม่ถูกลบ + `ggwbranchid IN (:b, 0)` เรียง `code`
2. `currentRates()` (`:112`): อ่าน `ExchangeRateRepository.java:21-29`
   ```sql
   SELECT * FROM exchangerate
   WHERE removestatus <> 'remove' AND usagestatus = 'release'
     AND (valid_from IS NULL OR valid_from <= current_timestamp)
     AND ggwbranchid IN (:b, 0)
   ORDER BY valid_from DESC NULLS LAST, id DESC
   ```
   เก็บแถวแรกต่อ `code` ตัวใหญ่ (= อัตราล่าสุดที่มีผลแล้ว)
3. `baseCurrency()` (`:129`):
   ```sql
   select i.keyvalue from systemparametersystemparameterparamitem i
   join systemparametersystemparameter p on p.id = i.systemparameterid
   where p.code = 'GLOBAL' and i.keyname = 'STANDARD_CURRENCY' and p.removestatus <> 'remove' limit 1
   ```
   ไม่มี = `"THB"`
4. ผล `CurrencyListResDTO {baseCurrency, items[{code, name, exchangeRate}]}` · สกุลหลัก rate = 1 เสมอ · ไม่มี rate = 1
- **ความเสี่ยง:** cache key `'all'` ไม่มีบริษัท → บริษัทแรกที่เรียกจะกำหนดผลให้บริษัทอื่นนาน 60 วินาที

**`resolveExchangeRate(currencyCode, override)`** (`:311-334`) — ไม่ใช่ endpoint แต่ RV ใช้ · `@Cacheable("erp-exchange-rate", key = currencyCode:override)` (ไม่มีบริษัทใน key เช่นกัน)
1. `override > 0` → ใช้ override
2. currency ว่าง → 1
3. เป็นสกุลหลัก → 1
4. มีอัตรา master > 0 → ใช้อัตรา master
5. ไม่งั้น → 1 + log warn

**M6 receive-methods** — `getReceiveMethods` (`:185-217`)
1. `receiveMethodRepository.findAllForCurrentBranch()` (`ReceiveMethodRepository.java:23-29`, `receivemethod` + `ggwbranchid IN (:b,0)`)
   - **ไม่ได้ใช้ `outletCode`** แม้ javadoc บอกว่าใช้ · query ที่กรองตาม outlet มีอยู่แต่ไม่ถูกเรียก (`:40-51` join `outletreceivemethoditem` + `outlet`)
2. แบ่งกลุ่มตามชนิด: `RV_TYPES` = cash, creditcard, transfer, check, voucher, thirdparty · `OB_TYPES` = เพิ่ม gl (`:221-229`)
3. `toReceiveMethodDto` (`:260-289`): อ่าน flag `is_cash`…`is_gl` (Y/N) · วิธีที่เป็น GL อย่างเดียวซ่อน ยกเว้น `txType=ob` · `thirdparty` ชนะ flag อื่น
4. ป้ายกลุ่ม `labelOf` (`:232`) ภาษาไทยฝังในโค้ด: เงินสด / บัตรเครดิต / เงินโอน / เช็ค / บัตรกำนัล / รับชำระเงินแทน / GL · ไอคอน `iconOf` (`:246`) `Payment2_Cash` … `Payment2_egl` · ลำดับ `orderNoOf` (`:292`) 1..7
5. ผล `ReceiveMethodGroupResDTO[] {type, label, icon, orderNo, count, items[ReceiveMethodResDTO {code, name, orderNo, type, label}]}`

**M7 loan-types** — `LoanTypeRepository.java:19-26` · `loantype` + `ggwbranchid IN (:b,0)` เรียง `code` · ไม่กรองสถานะ

**M8 attach-file-types** — `AttachFileTypeRepository.java:15-18` · `attachfiletype` release + ไม่ถูกลบ เรียง `id` · ตารางกลาง ไม่กรองบริษัท

**M9 occupations / M10 nationalities** — derived query `findByActiveOrderByCode(true)` (`OccupationRepository.java:13`, `NationalityRepository.java:13`) · ตาราง `occupation`, `ggwnationality` · กรอง `active='Y'` (converter `BooleanYNConverter`) · ไม่กรองบริษัท / removestatus

**M11 business-types** — `BusinessTypeRepository.java:19-28` · `businesstype` (ยังไม่ยืนยันเงื่อนไขละเอียด — กรองบริษัท `IN (:b,0)` ตามรูปแบบเดียวกับ master อื่น)

**M12 contact-types** — `ContactTypeRepository.java:18-25` · `contacttype` + `ggwbranchid IN (:b,0)` · ไม่กรองสถานะ

**M13 material-types** — `materialTypeRepository.findAll()` (`:399`) · entity `MaterialType` ชี้ตาราง **`material`** (`SM/model/entity/postgres/ms/MaterialType.java:16-17` ใช้ `DB_PG.MATERIAL`) → **คืนสินค้าทุกตัวทุกบริษัท ไม่กรองอะไรเลย** (น่าจะเป็นบั๊ก — ชื่อบอกว่าเป็น "ชนิดสินค้า")

**M14 materials by group** — `MaterialRepository.java:41-42` · `material WHERE materialgroupcode = :groupCode` + `ggwbranchid IN (:b,0)` เรียง `code` · ไม่กรอง usagestatus

**M15 material-groups** — `MaterialGroupRepository.java:24-30` · `materialgroup` + บริษัท IN

**M16 branches (บริษัทที่เลือกได้)** — `getBranches` (`:417-445`) · ใช้ได้ก่อนเลือกบริษัท
```sql
SELECT b.id, b.code, b.name FROM ggwbranch b
WHERE b.usagestatus = 'release' AND b.removestatus <> 'remove'
  [ถ้าไม่ใช่ system user:]
  AND EXISTS (SELECT 1 FROM employeeemployeetradingbranchitem t
              JOIN employeeemployee e ON e.id = t.employeeid
              WHERE e.username = :username AND t.ggwbranchid = b.id)
ORDER BY b.code
```
- system user เห็นทุกบริษัท · ไม่กรองคอลัมน์ `active`

**M17 materials** — `getMaterials` (`:456-468`) · `PageRequest(0, 500)`
- config `TripleSale.MATERIAL_FILTER_BY_GROUP_FLAG` = Y → `MaterialRepository.java:36-39` (`materialgroupid = TripleSale.MATERIAL_FILTER_GROUP_ID`)
- ไม่งั้น → `MaterialRepository.java:31-34` (`material` release + บริษัท IN · **ไม่มี ORDER BY** → ลำดับไม่คงที่)

**M18 materials-erp** — `getMaterialsErp` / `erpMaterials` (`:470-495`) · เรียก ERP `material_list` limit 500 · parse id รูป `"x.0"` · ERP ล่ม = list ว่าง (ไม่ error)

**M19 employees-usable** — `getEmployeesUsableForErp` (`:620-632`) · พนักงาน o2o ที่ `code` อยู่ในชุดรหัสจาก ERP `employee_codes` (`erpEmployeeCodes` `:500`) · ชุดว่าง = list ว่าง

**M20 employees-erp** — `getEmployeesErp` (`:515`) · ทำนองเดียวกับ M19 (ยังไม่ยืนยันความต่างละเอียดระหว่าง M19 กับ M20)

**M21 activity-groups** — `getActivityGroups` (`:528-543`)
- มี `movementTypeId` → `ActivityGroupRepository.java:21-34`
  ```sql
  SELECT wpi.activitygroupid AS id, wpi.activitygroupcode AS code, wpi.activitygroupname AS name
  FROM workflowstepconfig wsc
  JOIN workflowstepconfiggrouppipelineitem wpi ON wpi.workflowstepconfigid = wsc.id
  WHERE wsc.movementtypeid = :movementTypeId AND wsc.ggwbranchid IN (:b, 0)
  ORDER BY wpi.orderno
  ```
- ไม่มี → `ActivityGroupRepository.java:36-44` ทุกกลุ่มของบริษัท เรียง `code`

**M22 activity-steps** — `ActivityStepRepository.java:18-27` (ตามกลุ่ม ไม่มี ORDER BY) หรือ `:29-37` (ทั้งหมด เรียง `code`)

**M23 employees** — `getEmployees` (`:556-576`)
```sql
SELECT e.id, e.code, e.name, e.first_name_th AS name_th FROM employeeemployee e
WHERE e.removestatus <> 'remove'
  AND EXISTS (SELECT 1 FROM employeeemployeetradingbranchitem t
              WHERE t.employeeid = e.id AND t.ggwbranchid = <ค่าจาก BranchContext ต่อ string>)
ORDER BY e.name
```
- ค่าบริษัทถูกต่อเข้า SQL เป็น string (ไม่ใช่ parameter) · ค่ามาจาก server จึงไม่ใช่ช่อง injection แต่ไม่ตรงแนวปฏิบัติ

**M24 employees/by-activity-group** — `getEmployeesByActivityGroup` (`:579-607`)
- `activityGroupId` null หรือ ≤ 0 → `ValidatorException` 400 "ต้องระบุ activityGroupId (กลุ่มขั้นตอนที่จะดูผู้รับผิดชอบ)"
- query = M23 + `DISTINCT` + join `employeeemployeesubpositionitem sp` + `sp.positionid IN (SELECT agp.positionid FROM activitygrouppositionitem agp WHERE agp.activitygroupid = :gid)`

**M25 sale-person-groups/search** — `searchSalePersonGroups` (`:635`) · `SaleGroupRepository.java:18-27` (ค้น name/code)

**M26 sale-persons/search** — `SalePersonRepository.java:17-26` · `saleperson WHERE name LIKE %:name% OR code LIKE %:code%` + บริษัท IN · ไม่กรองสถานะ · สนตัวพิมพ์ · `toSalePersonDTO` (`:648`) มีก้อน employee

**M27 prospects/search** — `searchProspects` (`:664-668`)
```java
prospectRepository.findByRemoveStatusNotAndNameContainingOrCodeContaining(REMOVE, key, key, PageRequest.of(page, perPage))
```
- **ไม่กรองบริษัท** → ค้นเห็น prospect ทุกบริษัท
- `PageRequest.of(page, …)` นับหน้าเริ่ม 0 แต่ค่าเริ่ม `page=1` → **เรียกแบบค่าเริ่มจะข้าม 20 แถวแรก**
- derived query `A AND B OR C` → เงื่อนไข removestatus ไม่ครอบ `code` (แถวที่ถูกลบแต่รหัสตรงจะหลุดมา) (อนุมานจากกติกา Spring Data · ยังไม่ยืนยันด้วยการรัน)
- สนตัวพิมพ์

**M28 communication-types** — `CommunicationTypeRepository.java:19-34` · active + บริษัท IN เรียง `code` LIMIT 500
**M29 marketing-channels** — `MarketingChanelRepository.java:23-38` · `marketingchanel` เงื่อนไขเดียวกัน

**M30 sale-persons** — `SalePersonRepository.java:28-47`
```sql
... FROM saleperson WHERE <active> AND ggwbranchid IN (:b,0)
  [AND EXISTS (SELECT 1 FROM salepersonsalegroupitem i
               WHERE i.salepersonid = saleperson.id AND i.salegroupid = :saleGroupId)]
ORDER BY code LIMIT 500 OFFSET 0
```

**M31 sale-groups** — `SaleGroupRepository.java:29-43` · active + บริษัท IN · limit 500

**M32 business-branches (สาขาของบริษัท)** — `getBusinessBranches` (`:697-712`)
- `page < 1` → 400 "page ต้องมากกว่าหรือเท่ากับ 1"
- `perPage` นอก 1..500 → 400 "perPage ต้องอยู่ระหว่าง 1 ถึง 500"
- offset = `(page-1)*perPage` แบบ long · เกิน `Integer.MAX_VALUE` → 400 "page เกินช่วงที่รองรับ"
- `BusinessBranchRepository.java:23-46`: ตาราง `branch` · `usagestatus='release' AND removestatus<>'remove' AND ggwbranchid = :b` (**ตรงตัว ไม่รวม 0**) · `ORDER BY code, id LIMIT/OFFSET`
- entity `BusinessBranch` เป็น `@Immutable`

**M33 fiscal-years** — `FiscalYearRepository.java:39-48` · `ggwfiscalyears` ไม่ถูกลบ + บริษัท IN เรียง `code`

**M34 movement-types/{txtype}** — `MasterFacade` (`@Transactional(readOnly=true)`) → `getMovementTypes` (`:737-748`)
- `seeAll` = system user หรือมีสิทธิ์ `CRM_Lead_ActivityGroup_Admin`
- seeAll → `MovementTypeCustomRepository.java:21-50`
  ```sql
  SELECT a.id, a.code, a.name, b.txtype FROM movementtype a
  JOIN movementtypetxtypeitem b ON a.id = b.movementtypeid
  WHERE b.is_createnew = 'Y' AND a.removestatus <> 'remove' AND a.usagestatus = 'release'
    AND b.txtype = :txtype AND a.ggwbranchid IN (:b, 0)
  ORDER BY a.code LIMIT 30 OFFSET 0
  ```
- ไม่ใช่ → `:58-91` เพิ่ม join `workflowstepconfig` → `workflowstepconfiggrouppipelineitem` → `activitygrouppositionitem` และ `agp.positionid IN (SELECT sp.positionid FROM employeeemployeesubpositionitem sp JOIN employeeemployee e ON e.id = sp.employeeid WHERE e.username = :username)` + DISTINCT (= เห็นเฉพาะประเภทที่ตำแหน่งตัวเองอยู่ใน pipeline)
- `tagUsesWorkflowStep` (`:754-769`) ตั้งค่า `usesWorkflowStep` ต่อแถว:
  ```sql
  SELECT DISTINCT mtri.movementtypefromid FROM movementtyperulemovementtyperuleitem mtri
  JOIN movementtyperule mtr ON mtr.id = mtri.movementtyperuleid AND mtr.txtypeto = 'WFS'
  WHERE mtri.movementtypefromid IN (:ids)
  ```
- เพดาน 30 แถว ฝังในโค้ด

**M35 tags** — `TagRepository.java:17-28` (JPQL) · `ggwtag` ไม่ถูกลบ + release + (`key` ว่าง หรือ `LOWER(name) LIKE` / `LOWER(code) LIKE`) + บริษัท IN เรียง `code`

### 1.3 สรุป scoping ของ master data

| แบบ | endpoint |
|---|---|
| ตารางกลาง ไม่กรองบริษัท | M1–M4, M8, M9, M10 |
| `IN (บริษัท, 0)` | M5, M6, M7, M11 (ยังไม่ยืนยัน), M12, M14, M15, M17, M21, M22, M25, M26, M28–M31, M33–M35 |
| บริษัทตรงตัว | M23, M24, M32 |
| ตามสิทธิ์ผู้ใช้ | M16 (บริษัทที่ผู้ใช้มีพนักงาน) · M34 (ตำแหน่งใน pipeline) |
| **ไม่กรองเลย (ควรกรอง)** | M13 (ทุก material) · M27 (ทุก prospect) |
| ดึงจาก ERP | M18, M19, M20 |

---

## 2. เอกสารขาย (Documents) — `/triplesale-service/api/v1/documents`

Controller: `SM/controller/DocumentController.java` (`@RequestMapping("/api/v1/documents")` บรรทัด 33) · facade `SM/facade/DocumentFacade.java` · service `SM/service/impl/DocumentServiceImpl.java` · repository `SM/repository/postgres/DocumentRepository.java` (JdbcTemplate, schema `backoffice`) · enum `SM/model/enums/DocumentFormType.java`

### 2.1 ชนิดเอกสาร (`DocumentFormType`, บรรทัด 191-208)

| `formType` (= ชื่อตาราง) | ชื่อใน permission (`FORM_TYPE` map, controller `:41-48`) | txType | dipiFlow (ERP) | movementType | หมายเหตุ |
|---|---|---|---|---|---|
| `formintent` | `LetterofIntent` | CJ | `CRM_FormIntent` | "" | หนังสือแสดงเจตนา |
| `formloan` | `LegalCreditServiceRequest` | CA | `CRM_FormLoan` | "" | คำขอบริการสินเชื่อ |
| `loanagreement` | `LoanAgreement` | LA | `CRM_LoanAgreement` | "" | สัญญาเงินกู้ |
| `preloanapprove` | `PreliminaryCreditApproval` | CP | `CRM_PreLoanApprove` | "" | อนุมัติเบื้องต้น |
| `propertycontract` | `PropertyProjectContract` | PC | `CRM_PropertyContract` | "" | สัญญาโครงการ |
| `servicecontract` | `Servicecontract` | SC | `CRM_ServiceContract` | "" | สัญญาบริการ |
| `formsun` | `CreditApplication` | LAF | `GEN_SUN_002_Loanform` | `LAF-01` | ใบสมัครสินเชื่อ (มีช่องผู้กู้ / ผู้กู้ร่วม / ผู้ค้ำ) |

กติกาชื่อจาก enum (ทุกชนิดเหมือนกัน):
- ตารางหัว = `<code>` · ตารางใน ERP = `<code><code>` · ตารางไฟล์แนบ = `<code>attachitem` · FK ในตารางแนบ = `<code>id`
- ช่องลูกค้า = `customerintercode` / `customerintername` / `customerinterid`
- `hasGgwBranch()` = true ทุกชนิด

### 2.2 สิทธิ์

- ตรวจแบบ dynamic ใน controller (ไม่ใช่ `@RequirePermission`): รหัส = `"CRM_Document_" + <ชื่อใน FORM_TYPE> + "_" + <action>` เช่น `CRM_Document_LoanAgreement_Create` (`DocumentController.java:57-62`)
- action: `View` (list, detail) · `Create` · `Edit` · `Attach_Upload`
- ถ้า `formType` ไม่รู้จัก/ว่าง → controller **ข้ามการตรวจสิทธิ์** (`docCode` คืน null, `:50-62`) · แต่ service `resolveType` (`DocumentServiceImpl.java:618-627` → `DocumentFormType.fromCode` `:93-96` เทียบ code แบบไม่สนตัวพิมพ์) จะโยน 400 ต่อ → ผลรวมคือ formType ผิด = 400 ไม่รั่วข้อมูล
- `sm` รับเฉพาะ **รหัส** (`formintent` …) ไม่รับชื่อ PascalCase ในคอลัมน์ที่ 2

### 2.3 ตารางรวม endpoint

| # | Method + path | parameter / body | สิทธิ์ action | controller บรรทัด | HTTP สำเร็จ |
|---|---|---|---|---|---|
| D1 | GET `/api/v1/documents` | `formType`="" · `flowRefDocNo`="" · `search`="" · `page`=1 · `pageSize`=20 | View | 66-78 | 200 |
| D2 | GET `/api/v1/documents/{id}` | `formType` **บังคับ** | View | 81-89 | 200 |
| D3 | POST `/api/v1/documents` | `@Valid DocumentCreateReqDTO` | Create | 92-99 | 200 (ไม่ใช่ 201) |
| D4 | PUT `/api/v1/documents/{id}` | `@Valid DocumentUpdateReqDTO` | Edit | 102-110 | 200 |
| D5 | POST `/api/v1/documents/{id}/attachments` | query `formType` + `DocumentAttachmentReqDTO` | Attach_Upload | 113-122 | 200 |

รวม **5 endpoint** (grep ได้ 6 รวม class-level) · **ไม่มี DELETE** · **ไม่มีการเปลี่ยนสถานะ** (สถานะ = `new` ตลอด) · ไม่มีการพิมพ์

### 2.4 รายละเอียด

**D1 list** — `DocumentServiceImpl.getList` (`:83-97`)
1. `resolveType(formType)` (`:618-627`) ไม่ถูก → `ValidatorException` 400 "formType ไม่ถูกต้อง: x (formintent|formloan|...)"
2. `DocumentRepository.listWhere` (`:39-59`):
   ```sql
   WHERE removestatus <> 'remove' AND ggwbranchid = <BranchContext ต่อ string>
     [AND flow_refdocno = ?]
     [AND (lower(txno) LIKE ? OR lower(customerintername) LIKE ? OR lower(description) LIKE ?)]   -- '%'+lower(search)+'%'
   ```
3. `count` (`:61-67`) + `list` (`:70-85`):
   ```sql
   SELECT id, txno, txdate, status, createby AS created_by,
          customerintercode AS customer_code, customerintername AS customer_name,
          receive_bycode, receive_byname, receive_date, description, remark,
          flow_refdoctype, flow_refdocno, exists_txno
   FROM backoffice.<formType> <where> ORDER BY id DESC LIMIT ? OFFSET ?     -- page เริ่ม 1
   ```
4. เติมรูป avatar ทีละชุด: `prospectRepository.findByCodeIn(codes)` (**ไม่กรองบริษัท**) และ `employeeRepository.findByCodeIn(codes)` → `prependDomain(attachfile)`
5. ผล `{items[{id, txNo, txDate, status, createdBy, customerCode, customerName, customerAvatar, receiveByCode, receiveByName, receiveByAvatar, description, flowRefDocNo, referenceDocNo (null เสมอ), receiveDate}], total}`
- LIKE ไม่ escape `%` `_`

**D2 detail** — `getDetail` (`:145-184`)
1. `DocumentRepository.findById` (`:88-97`): `SELECT * FROM backoffice.<formType> WHERE id = ? AND ggwbranchid = <บริษัท>` (ยังไม่ยืนยันว่ากรอง removestatus)
2. ไม่พบ → `ValidatorException` **400** "ไม่พบเอกสาร id:.."
3. ทำ key ลูกค้าให้เป็นรูปกลาง · `formsun` แปลงช่อง `cs_/ls_/cls_` เป็นก้อน `formsun` ด้วย `FormsunFieldMapper.fromErpFields`
4. ไฟล์แนบ `listAttachments` (`:99-104`): `SELECT detailorderno, attachfile, description FROM <code>attachitem WHERE <code>id = ? ORDER BY detailorderno` → `prependDomain`
5. ผล `{id, txNo, txDate, status, createBy, customerCode, customerName, customerAvatar, receiveByCode, receiveByName, receiveByAvatar, receiveDate, description, remark, referenceDocNo, referenceDocDate, flowRefDocType, flowRefDocNo, existsTxNo, attachItems[{detailOrderNo, attachFile, description}], formsun (NON_NULL)}`

**D3 create** — `DocumentFacade.create` = `createLocal` แล้ว `setErpSynced(pushCreateToErp)` (ทำต่อกันแบบ synchronous ใน request เดียว)

Body `DocumentCreateReqDTO`:

| ช่อง | ชนิด | บังคับ / validation | ค่าเริ่ม / หมายเหตุ |
|---|---|---|---|
| `formType` | String | `@NotBlank` | ต้องเป็น 1 ใน 7 ค่า |
| `customerId` | Long | `@PositiveOrZero` | null/0 = ไม่มีลูกค้า |
| `receiveById` | Long | `@PositiveOrZero` | ผู้รับเรื่อง (employee id) |
| `txDate` | String (yyyy-MM-dd) | — | ว่าง = วันนี้ |
| `remark` | String | — | ตัดเหลือ 50 ตัว |
| `referenceDocNo`, `referenceDocDate` | String | — | **รับแต่ไม่บันทึกและไม่ส่ง ERP** |
| `receiveDate` | String | — | ว่าง = `txDate` |
| `description` | String | — | คอลัมน์ NOT NULL (ยังไม่ยืนยันว่า null แล้วล้มหรือแปลงเป็น "") |
| `flowRefDocType`, `flowRefDocNo` | String | — | อ้าง Lead/เอกสารต้นทาง (ไม่ตรวจว่ามีจริง) |
| `existsTxNo` | String | — | |
| `attachments` | List<`DocumentAttachmentReqDTO`> | — | |
| `formsun` | `FormsunDetailReqDTO {borrower, coBorrower, guarantor}` | — | ใช้เฉพาะ `formsun` |

`createLocal` (`:190-240`) ใน transaction:
1. `id = genid(<formType>)` · `txno = TransactionUtil.getTransactionNumber(txType + ":00")` เช่น `CJ:00-2026-1218-101530-4821`
2. คอลัมน์ที่ใส่: `id, txno, txtype, txdate, status='new', removestatus='', createby=<user id>, ggwbranchid=<BranchContext>, remark(50), description, receive_date, flow_refdoctype, flow_refdocno, exists_txno, role_owner='', parent_role_owner='', movementtypecode` (`LAF-01` เฉพาะ formsun)
3. `putCustomer` (`:516-529`): `customerId` null/≤0 → ว่าง · ไม่งั้น `prospectRepository.findByIdAndRemoveStatusNot` (**ไม่กรองบริษัท**) ไม่พบ → 400 "Data notfound customerId:" · ใส่ `customerinterid/code/name`
4. `putReceiveBy` (`:542-558`): `employeeRepository.findById` (**ไม่กรองบริษัท**) ไม่พบ → 400 "Data notfound receiveById:" · ถ้า ERP ไม่มีรหัสนี้แค่ log warn · ใส่ `receive_byid/bycode/byname`
5. formsun: `toDbValues` · Boolean → 'Y'/'N' · ช่องวันที่ 9 ช่อง → `java.sql.Date`
6. `DocumentRepository.insert` (`:111-135` dynamic column list)
7. `saveAttachments`: แต่ละไฟล์ `AttachFileService.store("document", fileName, base64)` → แถว `<code>attachitem` `detailorderno = (i+1)*100`
8. **push ERP** `pushCreateToErp` (`:343-364`): `baseBody` + ไฟล์แนบ (copy ไฟล์ไป ERP ผ่าน `TripleSale.ERP.UploadUri` folder `document`) + `formsun_fields` → ERP `doc_create`
   - `baseBody` (`:474-490`): `userID, userName, form_type, facade, txtype, dipi_flow, movementtype_code, cus_code, cus_name, receive_by, receive_byname, txdate, remark, receive_date, description, flow_refdoctype, flow_refdocno, exists_txno=<txno ของ o2o>` (ไม่ใช่ค่าที่ผู้ใช้ส่ง)
   - `putFormsunFields` (`:493-505`): ส่งเฉพาะคอลัมน์ที่ไม่ว่าง prefix `cs_` / `ls_` / `cls_`
   - `callErp` (`:419-440`) ไม่โยน error · ล้ม = `erpSynced=false` (เอกสาร o2o ยังคงอยู่)
9. ผล `{id, txNo, erpSynced}`

**D4 update** — `DocumentFacade.update` = `updateLocal` แล้ว `pushUpdateToErp`
- Body `DocumentUpdateReqDTO` = ช่องเดียวกับ create แต่ `attachments` เป็น `DocumentUpdateAttachmentReqDTO {detailOrderNo, attachFile, fileName, fileType, detail, contentBase64}`
- `updateLocal` (`:252-288`): หาเอกสาร (บริษัทตรง) → update `txdate, remark, description, receive_date, flow_*, exists_txno`, ลูกค้า, ผู้รับ, ช่อง formsun
- `updateAttachments` (`:295-317`):
  - `attachments == null` → ไม่แตะไฟล์
  - ไม่ null → เก็บแถวที่ `detailOrderNo` ถูกส่งมา (**ไม่ตรวจว่า `attachFile` ตรงกับในฐาน** แม้ DTO เขียนว่าตรวจ) · **ลบจริง** แถวอื่น (`deleteAttachmentsNotIn` `:154-167`) · ไฟล์ใหม่ (มี `contentBase64`) ต่อท้ายที่ `max + 100` ทีละไฟล์
- `pushUpdateToErp` (`:366-385`): หา id ใน ERP ด้วย `doc_id_by_txno` · ไม่เจอ → `erpSynced=false` · เจอ → `doc_update` พร้อม `doc_id`
- ผล `{id, txNo, erpSynced}`
- ไม่มี version / optimistic lock

**D5 add attachment** — `addAttachmentLocal` (`:319-337`) → `pushAttachToErp` (`:387-413`)
- Body `DocumentAttachmentReqDTO {fileName @NotBlank, fileType, detail, contentBase64 @NotBlank}`
- หาเอกสาร → อัปโหลด → insert `<code>attachitem` ที่ `maxAttachOrder + 100` (`DocumentRepository.java:137`, `:145`)
- ERP `doc_attach {doc_id, attach_file, file_name, file_type, detail}`
- ผล `{id, txNo, attachFile, erpSynced}`

### 2.5 การผูกกับ Lead / Prospect

- ลูกค้าของเอกสาร = prospect (`ggwprospect`) ผ่าน `customerId` → คัดลอก `code/name` ลงเอกสาร
- การผูกกับ Lead = ข้อความใน `flow_refdoctype` / `flow_refdocno` (ไม่มี FK · ไม่ตรวจว่ามี Lead จริง) · D1 กรองด้วย `flowRefDocNo` ได้ = หน้า Lead ใช้ดึงเอกสารของ Lead นั้น (ยังไม่ยืนยันฝั่งหน้าจอ)
- `exists_txno` = ช่องอ้างเลขเอกสารเดิม (ความหมายธุรกิจยังไม่ยืนยัน) · ส่ง ERP เป็น txno ของ o2o แทน

### 2.6 formsun (ใบสมัครสินเชื่อ) — `SM/mapper/FormsunFieldMapper.java` (770 บรรทัด)

- DTO `FormsunDetailReqDTO {borrower, coBorrower, guarantor}`
- คอลัมน์: `cs_*` 141 ช่อง (ผู้กู้) · `ls_*` 126 ช่อง (ผู้กู้ร่วม) · `cls_*` 81 ช่อง (ผู้ค้ำ)
- ตัวอย่างกลุ่มช่อง `cs_`: ประเภทสินเชื่อ / โครงการ / ราคา / เงินดาวน์ / วงเงินกู้ / ระยะกู้ / ดอกเบี้ย / MRTA / ข้อมูลหลักประกัน (โฉนด อาคาร ห้องชุด กรรมสิทธิ์ 1–4) / ชื่อผู้กู้และผู้กู้ร่วม 1–3 / ข้อมูลส่วนตัว คู่สมรส บุตร / ที่อยู่ / อาชีพ ที่ทำงาน รายได้ / บัญชี / ที่อยู่ส่งเอกสาร / โทร อีเมล / ผู้รับผลประโยชน์ / ผู้ติดต่อ 1–2 / สัญชาติ พาสปอร์ต / Facebook LINE / บุคคลอ้างอิง
- `ls_` คล้าย `cs_` + `type_property`, `for_building` · `cls_` = ประวัติผู้ค้ำ (คำนำหน้า ชื่อไทย/อังกฤษ วันเกิด อายุ เพศ เชื้อชาติ สัญชาติ บัตร การศึกษา ที่ทำงาน อายุกิจการ จำนวนพนักงาน ผู้รับผลประโยชน์)
- วันที่รูป `yyyy-MM-dd` · Boolean ได้แก่ `personalId`, `currentAddress`, `allowNotification` → 'Y'/'N'
- ช่องเหล่านี้เป็นข้อมูลส่วนบุคคลจำนวนมาก (เลขบัตร รายได้ บัญชี) · ระบบเดิมไม่มีการปิดบังช่อง

---

## 3. ใบรับเงิน (RV — Receipt Voucher) — `/triplesale-service/api/v1/rv`

Controller: `SM/controller/RvController.java` (`@RequestMapping("/api/v1/rv")` บรรทัด 25) · facade `SM/facade/RvFacade.java` · อ่าน `SM/service/impl/RvReadServiceImpl.java` (class `@Transactional(readOnly=true)`) · เขียน `SM/service/impl/RvWriteServiceImpl.java` · entity `SM/model/entity/postgres/ts/Rv*.java`

### 3.1 ค่าคงที่ (`RvWriteServiceImpl.java:53-71`)

| ค่าคงที่ | ค่า | ความหมาย |
|---|---|---|
| `TX_TYPE` | `RV` | |
| `MOVEMENT_TYPE_CODE` | `RV-13` | ประเภทการเคลื่อนไหว (ฝังในโค้ด) |
| `DOCUMENT_CATEGORY_CODE` | `DT-RV-13-confirm` | |
| `ITEM_CATEGORY_MATERIAL` | `IC_001` | แถวสินค้า |
| `ITEM_CATEGORY_PAYMENT` | `IC_020` | แถวการชำระ |
| `STATUS_NEW` | `new1` | สร้างแล้ว รออนุมัติ |
| `STATUS_APPROVED` | `active1` | อนุมัติแล้ว |
| `UPLOAD_FOLDER` | `rv` | |

### 3.2 สถานะ (state machine)

```
(สร้าง) ──► new1 ──(POST /rv/approve)──► active1
```
- ป้ายสำหรับหน้าจอ `approveStateOf` (`RvReadServiceImpl.java:173-180`): `new1` → `approvable` · `wait` → `waiting` · `active*` → `approved` · อื่น → `none`
- ไม่มียกเลิก / ลบ / แก้ไข RV หลังสร้าง (มีแค่แนบไฟล์เพิ่ม)

### 3.3 ตารางรวม endpoint

| # | Method + path | parameter / body | `@RequirePermission` | controller บรรทัด |
|---|---|---|---|---|
| R1 | GET `/api/v1/rv` | `search`="" · `status`="" · `dateFrom`="" · `dateTo`="" · `page`=1 · `pageSize`=20 | `Document_RV_Search` | 32-47 |
| R2 | GET `/api/v1/rv/{id}` | — | `Document_RV_Search` | 50-55 |
| R3 | GET `/api/v1/rv/leads` | `search` · `status` · `page`=**0** (เริ่ม 0) · `pageSize`=10 | `Document_RV_Search_Lead` | 64-75 |
| R4 | GET `/api/v1/rv/attachments` | `prospectId` **บังคับ** | `Document_RV_Attach_Prospect` | 82-88 |
| R5 | POST `/api/v1/rv/calculate` | `@Valid RvCalculateReqDTO` | `Document_RV_Calculate` | 95-100 |
| R6 | POST `/api/v1/rv` | `@Valid RvCreateReqDTO` + header `Authorization` | `Document_RV_Create` | 103-109 |
| R7 | POST `/api/v1/rv/{id}/attachments` | `RvAttachmentReqDTO` | `Document_RV_Attach_Upload` | 112-119 |
| R8 | POST `/api/v1/rv/approve` | query `txno` | `Document_RV_Approve` | 128-134 |

รวม **8 endpoint** (grep 9 รวม class-level) · ทุกเส้นคืน 200 · การตรวจสิทธิ์ทำที่ `PermissionInterceptor` (หัวข้อ 0.1)

### 3.4 รายละเอียด

**R1 list** — `getRvList` (`RvReadServiceImpl.java:88-134`)
1. `Pageable(page-1, pageSize, sort id DESC)` (page เริ่ม 1)
2. Specification:
   - `removeStatus <> REMOVE` + `BranchScope.addTo` (บริษัทตรงตัว)
   - `status` ว่างหรือ `all` = ไม่กรอง · ไม่งั้น `status = :status`
   - `search` → `lower(txNo) LIKE` OR `lower(payerBusinessPartnerName) LIKE` OR `lower(remark) LIKE`
   - `dateFrom` → `txDate >= ` · `dateTo` → `txDate <= ` · วันที่ผิดรูป = ไม่กรอง (ไม่ error)
3. `toListItem` (`:137-153`): `id, txno, txdate, status, createbycode, createbyname, description(=remark), payercode, payername, amount, movementtypecode, approveState, branchId, branchCode, branchName`
4. `enrichProspect` (`:186-203`): `prospect_id`, `prospect_code` จาก `findByCodeIn(payerCodes)` (**ไม่กรองบริษัท**)
5. `enrichPrintForms` (`:216-261`):
   - `erpSynced` / `erpTxNo`: ใช้ `erp_txno` ที่เก็บไว้ · ว่าง = ถาม ERP `rv_txno_by_refdocno` ทีละชุด
   - จำนวนครั้งพิมพ์ ERP `print_counts`
   - ยังไม่ sync = `print_forms []`
   - `loadPrintForms` (`:264-289`):
     ```sql
     select distinct formcode, formname, formpath, maximum, exportto from wfmanageprintform
     where bdname = 'RV' and enable = 'Y' and showform = 'Y'
       and (movementtypecode = '*' or movementtypecode = ?)
       and (state = '*' or state = ?)
     order by formcode
     ```
   - `printUrlPath` (`:333-355`): URL พิมพ์ = `TripleSale.ERP.AppBaseUrl` + `TripleSale.ERP.AppContextPath` (ค่าเริ่ม `/red`) + `/rpt/jasperReport?...` (พิมพ์ผ่าน ERP)
6. ผล `{items, total}`

**R2 detail** — `getRvDetail` (`:365-407`)
- `findByIdAndRemoveStatusNot` แล้วตรวจ `BranchScope.allows` · ไม่พบ/ข้ามบริษัท → `ValidatorException` **400** "ไม่พบ RV id:"
- หัว: `id, txno, txdate, status, approveState, created_by, created_by_name, description(=remark), remark(=post_remark), payer_code, payer_name, currency_code, exchange_rate, movementtype_code, document_category, duedate, reference_docno(=flow_refdocno), taxinvoice_txno, amount, netamount_before_vat, vat_amount, netamount_after_vat, witholdingtax_amount, pay_amount, branch*, erpTxNo`
- `material_items` (`:409-426`): `detailorderno, materialcode, materialname, detail, vat_type, amount, tax_percent, netamount_before_vat, vat_amount, netamount_after_vat`
- `payment_items` (`:428-440`): `detailorderno, receivemethodcode, receivemethodname, medium_amount, paymedium_date`
- `attach_items` (`:442-459`): `detailorderno, attachfile(ต่อ domain), file_type_code, file_type, description`
- `gl_account_items` = list ว่างเสมอ

**R3 leads (ค้น Lead เพื่ออ้างอิง RV)** — `getLeadsForSearch` (`:573-634`)
- `status` คั่น comma → `toLeadStatus` · ค่าไม่รู้จัก → 400 "status ไม่ถูกต้อง: x"
- `Pageable(page, pageSize, id DESC)` (**page เริ่ม 0** ต่างจาก R1)
- Spec: Lead ไม่ถูกลบ + บริษัท + `leadStatus IN (...)` + `lower(txNo|prospectCode|prospectName) LIKE`
- ผล `{content[{id, leadTxNo, prospectCode, prospectName, employeeCode, employeeName, leadStatus}], totalPages, totalElements, currentPage, size}` (รูปต่างจาก R1)

**R4 attachments by prospect** — `getRvAttachmentsByProspect` (`:465-482`)
- หา prospect (ไม่กรองบริษัท) ไม่พบ → 400 "Data notfound prospectId:"
- `RvAttachItemRepository.findByPayerCodeApproved(code)` (`RvAttachItemRepository.java:25-30`): JPQL `rv.status LIKE 'active%'` + ไม่ถูกลบ + `payer = code` เรียง `r.id DESC, a.detailOrderNo ASC` · **ไม่กรองบริษัท**
- เติม `rv_id, rv_txno, rv_txdate, rv_status`

**R5 calculate** — `calculate` (`RvReadServiceImpl.java:496-559`) · ไม่เขียนฐาน

Body `RvCalculateReqDTO`: `items @NotEmpty [{vatType, value @NotNull @PositiveOrZero, taxPercent, withholdingPercent}]`, `currencyCode`, `exchangeRate`

**สูตรต่อแถว** (`HUNDRED = 100` · `scale2(x)` = 2 ตำแหน่ง · null = 0):

| vatType | ชื่อ | beforeVat | vatAmount | afterVat | บรรทัด |
|---|---|---|---|---|---|
| ว่าง → `"2"` | ค่าเริ่ม | | | | 506-507 |
| `"1"` | รวม VAT (Include) | `taxPct > 0` ? `value ÷ (1 + taxPct÷100 [scale 10, HALF_UP])` [scale 2, HALF_UP] : `afterVat` | `afterVat − beforeVat` | `scale2(value)` | 510-516 |
| `"0"` | ยกเว้น VAT (Exempt) | `scale2(value)` | `0.00` | `= beforeVat` | 517-520 |
| อื่น (`"2"`) | แยก VAT (Exclude) | `scale2(value)` | `value × taxPct ÷ 100` [scale 2, HALF_UP] | `beforeVat + vatAmount` | 521-525 |

- ภาษีหัก ณ ที่จ่าย: `whtAmount = beforeVat × whtPct ÷ 100` [scale 2, HALF_UP] (`:526`)
- `scale2` ใช้วิธีปัดแบบใด (ยังไม่ยืนยัน — ไม่ได้เปิดดูตัว helper)

**ยอดรวม** (รวมค่าที่ปัดแล้วต่อแถว):
- `totalBeforeVat = Σ beforeVat` · `totalVat = Σ vatAmount` · `totalAfterVat = Σ afterVat` · `totalWht = Σ whtAmount`
- `netPayable = totalAfterVat − totalWht` (`:550`)
- `exchangeRate = resolveExchangeRate(currencyCode, exchangeRate)` (`:554` · กติกาในหัวข้อ 1.2 M5)
- `netPayableBase = netPayable × exchangeRate` [scale 2, HALF_UP] (`:556`) = ยอดเป็นสกุลหลัก
- `currencyCode` คืนค่าที่ trim แล้ว

ตัวอย่าง (คำนวณมือตามสูตร): value 1,070 · VAT 7% · Include → before = 1070 ÷ 1.07 = 1,000.00 · vat = 70.00 · after = 1,070.00 · WHT 3% = 30.00 · netPayable = 1,040.00

ผล `RvCalculateResDTO {items[{vatType, value, taxPercent, withholdingPercent, beforeVat, vatAmount, afterVat, whtAmount}], summary{totalBeforeVat, totalVat, totalAfterVat, totalWht, netPayable, currencyCode, exchangeRate, netPayableBase}}`

**R6 create** — `RvFacade.createRv` (`RvFacade.java:64-71`): [0] `precheckCreate` นอก transaction → [1] `createRvLocal` commit → [2] `pushErpAsync(pushCreateToErp)` เบื้องหลัง

Body `RvCreateReqDTO`:

| ช่อง | ชนิด | validation | หมายเหตุ |
|---|---|---|---|
| `payerCode` | String | `@NotBlank` | รหัส prospect / business partner ผู้จ่าย |
| `branchCode` | String | `@NotBlank` ("กรุณาเลือกสาขา") | สาขา (`branch`) |
| `txDate` | String | `@NotBlank` | ผิดรูป = วันนี้ (ไม่ error) |
| `referenceDocNo` | String | — | เลข Lead อ้างอิง |
| `taxInvoiceNo` | String | — | |
| `currencyCode` | String | — | |
| `exchangeRate` | BigDecimal | `@PositiveOrZero` | 0/null = ใช้อัตรา master |
| `remark` | String | — | |
| `items` | List | `@NotEmpty @Valid` · `{vatType, materialCode @NotBlank, detail, value @NotNull @PositiveOrZero, taxPercent @PositiveOrZero, withholdingPercent @PositiveOrZero}` | |
| `payments` | List | `@Valid` · `{methodCode @NotBlank, amount @NotNull @PositiveOrZero}` | ไม่บังคับมี |
| `attachments` | List<`RvAttachmentReqDTO`> | `@Valid` · `{fileName @NotBlank, fileType, detail, contentBase64 @NotBlank}` | |

ขั้นตอน:
1. `precheckCreate` (`RvWriteServiceImpl.java:101-107`) ไม่มี transaction:
   1. `requireBusinessBranch` (`:133-138`): หา `branch` ด้วย `branchCode` ในบริษัท · ว่าง/ไม่พบ → 400 "ไม่พบสาขารหัส X หรือสาขานี้ใช้งานไม่ได้"
   2. `requireReferenceLead` (`:114-127`) ถ้ามี `referenceDocNo`:
      ```sql
      SELECT EXISTS (SELECT 1 FROM lead l WHERE l.txno = ? AND l.ggwbranchid = CAST(? AS numeric) AND l.removestatus <> 'remove')
      ```
      ไม่มี → 400 "ไม่พบ Lead เลขที่ X สำหรับอ้างอิงใบรับเงิน"
   3. `assertErpReady` (`:539-551`): ERP `code_exists` ชนิด `bp` (ผู้จ่าย) → ไม่มี = 400 "ยังไม่มีลูกค้ารหัส X ในระบบ ERP …" · ชนิด `branch` → "ยังไม่มีสาขารหัส X ในระบบ ERP …" · ERP ไม่ตอบ → **503** `ErpUnavailableException` · ตอบผิดรูป → **502** `ErpBadResponseException` (`:554-562`) · timeout precheck connect 3000ms / read `TripleSale.ERP.PrecheckTimeoutMs` (ค่าเริ่ม 10000ms)
2. `createRvLocal` (`:140-243`) `@Transactional`:
   - `calc = calculate(...)` (สูตรเดียวกับ R5)
   - `id = genid("rv")` (`:156`) · `txno = TransactionUtil(RV)` รูป `RV:00-yyyy-MMdd-HHmmss-nnnn` (`:157`) · `status = new1` (`:160`)
   - `txdate` · `duedate = external_refdocdate = txdate` · `createtime = now`
   - `remark = trim(remark, 50)` (`:167`) · `post_remark = remark เต็ม` (`:168`) · `taxinvoice_txno` · `init_type = 'N'`
   - `external_refdoctype = config TripleSale.RV.SOURCE_MARKER` (ค่าเริ่ม `TRIPLESALE`) (`:173`)
   - `flow_refdoctype = 'LD'` ถ้ามี Lead อ้างอิง (`:176`) · `flow_refdocno = external_refdocno = referenceDocNo`
   - ผู้สร้าง: `createby = user id`, `createbyid/code/name` = พนักงาน (`resolveUser` `:772-787`: JWT → `findByUserNameAndTradingBranch` → สำรอง `findByUserName`) · `user_owner = username`
   - บริษัท: `BranchResolver.require()` (`:186`) · บริษัทปิด → 400 "บริษัทนี้ปิดใช้งานแล้ว…" · ใส่ `ggwbranchid/code/name`
   - สาขา: `branchid/code/name` จากข้อ 1.1
   - `currencycode` · `exchange_rate = calc rate` (`:198`)
   - ผู้จ่าย: `payer_businesspartnercode` + id/name จาก prospect `findByCodeIn` (**ไม่กรองบริษัท**)
   - `movementtypecode = RV-13` · `document_categorycode = DT-RV-13-confirm`
   - **ยอดหัวเอกสาร** (`:212-232`, สกุลเอกสาร — ความเห็นในโค้ดบอกว่า ERP คูณ rate ตอนลง GL เอง):

     | คอลัมน์ | ค่า |
     |---|---|
     | `amount`, `netamount_before_vat`, `arap_netamount_before_vat` | `totalBeforeVat` |
     | `vat_amount`, `arap_vat` | `totalVat` |
     | `netamount_after_vat`, `arap_netamount_after_vat` | `totalAfterVat` |
     | `witholdingtax_amount` | `totalWht` |
     | `unpaid_amount`, `pay_amount` | `totalAfterVat` |
     | `payment_medium_amount` | `Σ payments.amount` |
     | `outstanding` | `totalAfterVat − Σ payments.amount` (**ไม่หัก WHT** ต่างจาก `netPayable`) |

   - **ไม่ตรวจว่ายอดชำระเท่ายอดต้องชำระ** · จ่ายบางส่วน / ไม่จ่ายเลย / จ่ายเกิน ได้หมด (outstanding ติดลบได้)
   - `saveMaterialItems` (`:246-291`) ต่อแถว i: `detailorderno=(i+1)*100`, `vat_type` (int ค่าเริ่ม 2), `amount=value`, `netamount_before_vat`, `vat_value=taxPercent เป็น string`, `vat_amount`, `netamount_after_vat`, `remark=detail`, `status='1'`, `quantity=1`, `unpaid_amount=pay_amount=afterVat`, `itemcategorycode=IC_001`, `materialcode` + id/name จาก `MaterialRepository.findByCode` (**ไม่กรองบริษัท** · ไม่พบ = id 0, name = detail), ช่อง business partner / vat business partner = ผู้จ่าย · **ไม่เก็บ WHT ต่อแถว**
   - `savePaymentItems` (`:294-316`): `detailorderno=(i+1)*100`, `paymedium_date=txdate`, `medium_amount`, `status='1'`, `IC_020`, `receivemethodcode` + `applyReceiveMethod`: `select id, name from receivemethod where code = ? limit 1` (**ไม่กรองบริษัท**), payee = ผู้จ่าย
   - `saveAttachItems` (`:339-355`): อัปโหลด folder `rv` → `rvattachitem`
3. `pushErpAsync` (`RvFacade.java:108-128`): `CompletableFuture.runAsync` บน common pool · จับ `BranchContext` แล้ว set ใน thread ใหม่ · ล้ม = log อย่างเดียว
   - `pushCreateToErp` (`RvWriteServiceImpl.java:410-426`): สาขาว่าง = ไม่ส่ง · `ensureMaterialsExist`: `code_exists` material ไม่มี → `material_create {materialCode, materialName, price}` (**สร้าง master สินค้าใน ERP อัตโนมัติ**) → `rv_create` (body `buildCreateBody` `:606-657`: `userID, userName, payer_businesspartnercode, txdate, refdocno=<txno o2o>, flow_refdocno, flow_refdoctype, external_refdoctype, taxinvoice_txno, currency_code, exchange_rate, remark=post_remark, branchCode, createByCode, items[{materialcode, value=amount, tax_percent, vat_type, detail}], payments[{method_code, amount}], attachments[{attach_file(สำเนา ERP), file_type, detail}]`)
   - `saveErpTxNo` (`:432-451`): เลข ERP จาก `resp.txno` หรือถาม `rv_by_refdocno` → `UPDATE rv SET erp_txno = :x WHERE id = :id AND erp_txno = '' AND ggwbranchid = :b` (`RvRepository.java:79-89`)
4. ผล (`RvFacade.java:131-138`): `{id, txno, status, erpSync: "pending", message: "สร้างใบรับเงินสำเร็จ (กำลัง sync ERP เบื้องหลัง): <txno>"}`

**R7 add attachment** — `addAttachmentLocal` (`RvWriteServiceImpl.java:357-373`)
- `findByIdAndRemoveStatusNotForCurrentBranch` · ไม่พบ → 400 "ไม่พบ RV id:"
- `detailorderno = max + 100` (`RvAttachItemRepository.java:18-19`)
- ERP เบื้องหลัง `pushAttachToErp` (`:453-477`): `healThenResolveId` (`:500-510` — ถ้า ERP ยังไม่มี RV ให้สร้างก่อน) → `rv_attach {userID, userName, rv_id, attach_file, file_name, file_type, detail}`
- ผล `{id, detailOrderNo, attachFile, erpSync: "pending", message: "แนบเอกสารสำเร็จ (กำลัง sync ERP เบื้องหลัง)"}` (`RvFacade.java:73-86`)

**R8 approve** — `RvFacade.confirmRv` (`:88-94`) → `approveLocal` (`RvWriteServiceImpl.java:375-404`)
1. `findAllByTxNoForBranch(txno)` (`RvRepository.java:51-57`) เฉพาะที่ไม่ถูกลบ
2. ไม่มี → `DataNotFoundException` **404** "ไม่พบ RV txno:"
3. มีมากกว่า 1 → 400 "RV txno ซ้ำในบริษัท อนุมัติไม่ได้:" (txno ไม่มี unique constraint)
4. `status` ขึ้นต้น `active` → 400 "RV อนุมัติไปแล้ว:"
5. `status ≠ new1` → 400 "RV สถานะ X อนุมัติไม่ได้:"
6. `UPDATE rv SET status = 'active1' WHERE id = :id AND ggwbranchid = :b AND status = 'new1' AND removestatus <> 'remove'` (`RvRepository.java:66-72`) · ได้ 0 แถว → 400 "RV อนุมัติไปแล้ว:" (กันกดซ้ำพร้อมกัน)
7. ERP เบื้องหลัง `pushConfirmToErp` (`:479-492`): `rv_confirm {userID, userName, txno: erpTxNo}`
- ผล `{id, txno, status, erpSync: "pending", message: "อนุมัติ RV สำเร็จ (กำลัง sync ERP เบื้องหลัง): <txno>"}`
- ไม่ตรวจว่าผู้อนุมัติ ≠ ผู้สร้าง · ไม่มีลำดับอนุมัติหลายขั้น

### 3.5 วิธีชำระ (payment methods)

- รายการวิธีชำระมาจาก M6 (`receivemethod` + flag `is_cash`, `is_creditcard`, `is_transfer`, `is_check`, `is_voucher`, `is_thirdparty`, `is_gl`)
- แถวชำระเก็บแค่ `receivemethodcode/id/name` + `medium_amount` + วันที่ · ช่อง `paymedium_type`, `paymedium_code`, `refno1`, `refno2` มีในตาราง (`RvPaymentItem`) แต่ create **ไม่ใส่ค่า** (ไม่มีเลขเช็ค / เลขบัตร / เลขอ้างอิงโอน)
- ไม่มีค่าธรรมเนียม · ไม่มีเงินทอน · ไม่มีการปัดเศษเงินสด

---

## 4. Reference cascade admin — `/triplesale-service/api/v1/admin/reference-cascade`

### 4.1 ปัญหาที่ฟีเจอร์นี้แก้

ระบบเดิมเก็บ `code` / `name` ของ master แบบคัดลอก (denormalize) ลงเอกสารปลายทางหลายสิบตาราง ในรูป `<f>id`, `<f>code`, `<f>name` (เช่น `prospectid/prospectcode/prospectname` ใน `ggwlead`, `ggwquotation`, …) · เมื่อ master เปลี่ยนชื่อ ค่าในเอกสารจะค้าง · ทะเบียนว่า master ไหนถูกคัดลอกไปตารางไหน ช่องไหน อยู่ที่ตาราง `backoffice.redtablereference` (`mastertablename`, `reftablename`, `reffieldname`) (ความเห็นใน `SM/service/impl/ContactWriteServiceImpl.java:768-773`)

### 4.2 สองทางที่ใช้

**(ก) hook อัตโนมัติ** — เมื่อแก้ prospect (`updateContact` ใช้โดย PUT `/contacts/{id}` และ merge 2 ทาง)
1. `ContactWriteServiceImpl.java:774-780`: ถ้า `code` หรือ `name` เปลี่ยน → publish `ReferenceChangedEvent(masterTable="ggwprospect", id, newCode, newName, ggwBranchId)`
2. `ReferenceChangedListener` (`SM/service/reference/ReferenceChangedListener.java:71-72`): `@TransactionalEventListener(AFTER_COMMIT)` + `REQUIRES_NEW` บน `postgresTransactionManager` · ปิดได้ด้วย `triplesale.reference-cascade.hook-enabled` (ค่าเริ่ม true, `:61`) · ฟีเจอร์ถูกปิด (`ReferenceDataSourceCheck`) = ข้ามเงียบ
3. `ReferenceCascadeService` (`SM/service/reference/ReferenceCascadeService.java:19-28`, `:116-117`) ต่อทุกตารางปลายทางใน registry:
   ```sql
   UPDATE backoffice."<t>" SET "<f>code" = ?, "<f>name" = ?
   WHERE "<f>id" = ?
     AND ("<f>code" IS DISTINCT FROM ? OR "<f>name" IS DISTINCT FROM ?)
     [AND "ggwbranchid" IN (?, 0)]      -- เฉพาะตารางที่มีคอลัมน์ ggwbranchid
   ```
   - null → "" เฉพาะคอลัมน์ NOT NULL · ตารางใดล้ม = log แล้วข้าม (ไม่ล้มทั้งชุด)
   - ไม่ hook ตอนสร้าง · ไม่แตะ `<f>id`

**(ข) endpoint ผู้ดูแล** (ตรวจย้อน/ซ่อมทั้งตาราง)

| # | Method + path | parameter | controller บรรทัด | service |
|---|---|---|---|---|
| A1 | POST `/api/v1/admin/reference-cascade/audit` | header `Authorization` · `master` ไม่บังคับ (ไม่ส่ง = ทุก master) · `apply` ค่าเริ่ม `false` | `SM/controller/ReferenceCascadeAdminController.java:38-45` | `ReferenceCascadeAdminService.audit` (`:54-64`) → `ReferenceAuditJob.audit` |
| A2 | POST `/api/v1/admin/reference-cascade/refresh` | header `Authorization` | `:51-56` | `refreshRegistry` (`:67-73`) → `ReferenceRegistry.refresh()` |

รวม **2 endpoint**

**สิทธิ์และ error** (`SM/service/reference/ReferenceCascadeAdminService.java`):
- `requireSystemUser` (`:75-80`): username จาก token ไม่ใช่ `s000`/`service` → **403** "เฉพาะ system user (s000/service) เท่านั้นที่<action>ได้"
- `apply=true` แต่ `triplesale.reference-cascade.job.apply-allowed=false` (ค่าเริ่ม, `:50`) → **403** "apply=true ถูกปิดไว้ — เปิด triplesale.reference-cascade.job.apply-allowed ก่อน" (`:56-60`)
- `requireUsable` (`:90-95`): ถ้า `ReferenceDataSourceCheck.isUsable()=false` → **503** `ServiceUnavailableException` ข้อความ `[reference-cascade] DISABLED: JdbcTemplate ใช้ DataSource คนละตัวกับ postgresTransactionManager …` (ตรวจหลังด่าน 403 เสมอ)
- `ReferenceDataSourceCheck` (`SM/service/reference/ReferenceDataSourceCheck.java`): ตอน startup เทียบว่า `JdbcTemplate` ใช้ DataSource ตัวเดียวกับ `postgresTransactionManager` · ต่างกัน = ปิดฟีเจอร์ (ไม่ล้ม startup) · ระบุไม่ได้ = ปล่อยใช้

**A1 audit** — `ReferenceAuditJob` (`SM/service/reference/ReferenceAuditJob.java`)
- ค่าคงที่: `BATCH_SIZE = 5000` (`:71`) · `MAX_BATCHES = 10000` (`:78`) · ตัวอย่าง 10 แถว (`:80`) · ตัวอย่างข้ามบริษัท 5 แถว (`:81`) · `triplesale.reference-cascade.job.statement-timeout-ms` ค่าเริ่ม 110000 (`:88`)
- ต่อคู่ master × ตารางปลายทาง:
  - FROM `backoffice."<ref>" x JOIN backoffice."<master>" m ON m.id = x."<f>id"` (`:274`)
  - แถวที่แก้ได้ (`fixableWhere` `:357`, `:342-343`): `x."<f>id" > 0 AND (x.code IS DISTINCT FROM COALESCE(m.code,'') OR x.name IS DISTINCT FROM COALESCE(m.name,''))` + ถ้ามีคอลัมน์บริษัท `COALESCE(x.ggwbranchid IN (m.ggwbranchid, 0), FALSE)`
  - แถวที่ไม่ตรงแต่ข้ามบริษัท (`branchSkipWhere` `:363`) = นับและเก็บตัวอย่าง ไม่แก้
  - dry-run (ค่าเริ่ม): นับ + ตัวอย่าง
  - `apply=true`: `UPDATE ... SET <f>code = m.code, <f>name = m.name FROM master m WHERE ...` ทีละ batch ตาม PK (keyset) ใน transaction ที่มี `SET LOCAL statement_timeout` (`:210-236`, `:225-227`, `:299-308`) · ตารางไม่มี PK → error `NO_PK_ERROR` (`:74`, `:178`)
- ผล `List<ReferenceAuditRowDTO>` (`SM/model/dto/response/ReferenceAuditRowDTO.java:29-39`): `{master, table, field, mismatched, updated, crossBranchSkip, error, ms, samples, crossBranchSamples}` (NON_NULL) · `crossBranchSkip = null` เมื่อตารางไม่มีคอลัมน์ `ggwbranchid`

**A2 refresh** — ล้าง cache ของ `ReferenceRegistry` (ปกติหมดอายุเองตาม `triplesale.reference-cascade.cache-ttl-ms` ค่าเริ่ม 600000 = 10 นาที, `ReferenceRegistry.java:85`) · ผล `"reference registry cache refreshed"`

**`ReferenceRegistry`** (`SM/service/reference/ReferenceRegistry.java`)
- `SELECT DISTINCT mastertablename FROM backoffice.redtablereference` (`:118`)
- `SELECT reftablename, reffieldname FROM backoffice.redtablereference WHERE mastertablename = ?` (`:165`)
- ชื่อตาราง/ช่องต้องผ่าน regex `^[a-z_][a-z0-9_]*$` (`:64`) และมีจริงใน `information_schema.columns` (`:266`) · master ต้องมี `id/code/name` · ปลายทางต้องมี `<f>id/<f>code/<f>name` · อ่าน PK จาก `information_schema.table_constraints` + `key_column_usage` (`:299-300`)

> ระบบใหม่ (CLAUDE.md ส่วน 2 "อ้างข้อมูลหลักด้วย id") ไม่ควรมีปัญหานี้ · ถ้าคัดลอกค่าเพราะต้องเป็น "ค่า ณ วันบันทึก" ก็ไม่ควร cascade

---

## 5. BFF (`crm`, context `/triplesale`) ที่เรียก endpoint ข้างบน

### 5.1 กลไกร่วมของ BFF

- ที่อยู่ `sm` = config `triplesale.api.base` (`crm/src/java/com/ace/utils/TriplesaleApi.java:31-33`)
- token ที่ส่งต่อ = token ของผู้ใช้ที่ login อยู่ ใน session attribute `ss_access_token` (`TriplesaleApi.authTokenFresh()` `:94-111`) · ไม่มี session = ส่ง token ว่าง · เมธอดเป็น `static synchronized` (ทุก request รอคิวกันตรงนี้)
- เรียกผ่าน `Data_API.sendGET/sendPOST/sendPUT` (ยังไม่ยืนยันรายละเอียด timeout) · `sendGET` คืน "" เมื่อ HTTP ไม่ใช่ 200 (ความเห็นใน `crm/src/java/com/ace/manage/content/Sales_DocumentView.java:357`)
- สิทธิ์ฝั่ง BFF ใช้ key ใน session (`commonBean.hasFeature(...)`, `SessionRoles.hasRole(...)`) · เอกสารใช้ชื่อเดียวกับ `sm` (5.3) แต่ RV ใช้คนละชุด (5.4)

### 5.2 Master data (path ของ BFF → upstream)

ไฟล์อยู่ `crm/src/java/com/ace/manage/content/` เว้นแต่ระบุ

| BFF path | ไฟล์ | upstream (`/triplesale-service/api/v1/master-data/...`) | แปลงอะไร |
|---|---|---|---|
| `/board/provinces` | `ProvincesServlet.java:38` | `/provinces` (`:70`) | (ยังไม่ได้อ่านส่วนแปลง) |
| `/board/districts` | `DistrictsServlet.java:21` | `/districts?provinceId=` (`:43`) | |
| `/board/sub-districts` | `SubDistrictsServlet.java:25` | `/sub-districts?districtId=` (`:47`) | |
| `/board/employees` | `EmployeesServlet.java:23` | `/employees` (`:43`) | |
| `/board/fiscal-years` | `FiscalYearsServlet.java:11` | `/fiscal-years` (`:29`) | |
| `/board/material-groups` | `MaterialGroupsServlet.java:11` | `/material-groups` (`:29`) | |
| `/board/materials` | `MaterialsServlet.java:11` | `/material-groups/{code}/materials` (`:33`) | |
| `/board/sale-groups` | `SaleGroupsServlet.java:21` | `/sale-groups` (`:39`) | |
| `/board/sale-persons` | `SalePersonsServlet.java:30` | `/sale-persons` (`:50`) | |
| `/board/tags` | `TagsServlet.java:21` | `/tags?key=` (`:39`) | |
| `/board/master/activity-groups` | `MasterActivityGroupsServlet.java:24` | `/activity-groups?movementTypeId=` (ความเห็น `:2`) | `MasterDataI18n.translateEnvelopeResult` (`:52`) |
| `/board/activity-groups` | `ActivityGroupsServlet.java:26` | `TriplesaleApi.leadActivityGroups(leadId)` (`:51`) — endpoint ฝั่ง Lead ไม่ใช่ master-data (ยังไม่ยืนยัน path เต็ม) | `translateEnvelopeResult` (`:54`) |
| `/board/master/employees-by-activity-group` | `MasterEmployeesByActivityGroupServlet.java:28` | `/employees/by-activity-group?activityGroupId=` (ความเห็น `:2`) | `translateEnvelopeResult` (`:56`) |
| `/board/master/movement-types` | `MovementTypeServlet.java:19` | `TriplesaleApi.masterMovementTypes(type)` = `/movement-types/{type}` (`:35`) | |
| `/board/movement-types` | `MovementTypesServlet.java:22` | `LeadBoardView.fetchMovementTypesJson()` (`:37`) (ยังไม่ยืนยัน upstream) | `MasterDataI18n.translate` ต่อแถว (`:55-65`) |
| `/board/chat-master-data` | `ChatMasterDataServlet.java:41` | `/marketing-channels`, `/employees`, `/sale-persons`, `/branches`, `/movement-types/LD`, `/countries?page=1&pageSize=1000`, `/business-types?…`, `/occupations?…`, `/communication-types?…`, `/prospects/search` (`:102-124`) | `translateEnvelopeResultTh` (`:81`) · ส่ง `page/pageSize` ที่ `sm` ไม่ได้ประกาศรับ (ถูกเมิน) |
| เมนูเลือกบริษัท | `crm/src/java/com/ace/utils/ActiveBranch.java:139` | `/branches` | |
| ฟอร์มสัญญา | `ContractView.java:5705`, `:5718`, `:5953` | `/districts?provinceId=…&page=1&pageSize=1000`, `/sub-districts?districtId=…&page=1&pageSize=1000`, `/provinces?page=1&pageSize=3000` | |
| `/board/chat-prospect-create` | `ChatProspectCreateServlet.java:34` | `/activity-groups?movementTypeId=` (`:135`) · ความเห็น `:98` อ้าง `/master-data/outlets` — **ไม่มีใน `MasterController`** | |

**การแปลชื่อ master (`crm/src/java/com/ace/utils/MasterDataI18n.java`)**
- `sm` คืนชื่อภาษาเดียว (ส่วนใหญ่ไทย · ประเทศเป็นอังกฤษ และ `nameTh` ว่างทุกแถว ตามความเห็น `:36-46`)
- BFF เติมชื่ออีกภาษาเองด้วยไฟล์ key = `code`:
  - `crm/src/java/masterdata_en.properties` 162 key: movement-types · activity-groups · `province.<code>` 77 จังหวัด · `district.<code>` (กทม. 50 เขต + ปริมณฑลบางส่วน)
  - `crm/src/java/masterdata_th.properties` 270 key: ชื่อประเทศภาษาไทย
- `translate` / `translateTh` / `translateProvince` / `translateDistrict` (`:56-92`) · ไม่เจอ key = คืนชื่อเดิม · `translateEnvelopeResult` (`:99`) แปลง `result[].name` เมื่อ `lang=en`
- ระบบใหม่: เก็บชื่อหลายภาษาในฐาน (ตารางแปล) ไม่ใช่ไฟล์ใน BFF

### 5.3 เอกสาร (Documents)

| BFF | ไฟล์ | upstream | หมายเหตุ |
|---|---|---|---|
| หน้า list (JSF) | `Sales_DocumentView.java:331-427` (`viewQueryDataAPI` ไล่ดึงทุกหน้า) · `loadFirstPage` | GET `/documents?formType=&page=&pageSize=` | ค้น/กรองทำในหน่วยความจำ BFF เพราะเข้าใจว่า backend ไม่รองรับ filter (ความเห็น `SalesDocumentListService.java:12-14`) ทั้งที่ `sm` มี `search` และ `flowRefDocNo` แล้ว |
| GET `/board/sales-document-list` | `SalesDocumentListServlet.java:28` → `SalesDocumentListService.fetchPage` (`:31-75`) | GET `/documents?formType=X&page=Y&pageSize=Z` | `perPage` ค่าเริ่ม 20 สูงสุด 100 · คืน `{items, total, page, perPage}` (infinite scroll ใน `sales_doc_list.js`) |
| detail | `Sales_DocumentView.java:549-550` | GET `/documents/{id}?formType=` | หา `customerId` เองจาก code (`prospectIdByCode`) เพราะ detail ไม่คืน `customerId` (`:568`, `:1337`) |
| บันทึก | `Sales_DocumentView.saveDocument` (`:793-930`) | สร้าง POST `/documents` · แก้ PUT `/documents/{id}?formType=` (`:893-908`) | ตรวจฝั่ง BFF: สร้างต้องมีลูกค้า (`:805-812`) · ต้องมีวันที่รับเอกสาร (`:813-817`) · แก้ = คัดลอกก้อนเดิมแล้วทับช่องที่ผูกฟอร์ม (เพราะ PUT ล้างช่องที่ไม่ส่ง) ตัดช่อง read-only ทิ้ง (`:819-830`) · formsun เขียนช่อง `b_/c_/g_` กลับเข้า `borrower/coBorrower/guarantor` (`:885-891`) · **log body ทั้งก้อน (มีข้อมูลส่วนบุคคล) ที่ `:900-901`** |
| แนบไฟล์ | `Sales_DocumentView.java:668-733` + `crm/src/java/com/ace/spring/servlet/DocAttachServlet.java` (`/docattach`) | POST `/documents/{id}/attachments` หลังบันทึกสำเร็จ | ระหว่างกรอกฟอร์ม เก็บไฟล์ใน HttpSession key `salesDocAttachStore` · `/docattach?action=` (`view` / `download` / `describe`) เสิร์ฟจาก session (ความเห็น `DocAttachServlet.java:1-12` บอกว่า backend attach ยัง 500 — ยังไม่ยืนยันกับโค้ด `sm` ปัจจุบัน) |
| ค้นลูกค้า / ผู้รับ | `Sales_DocumentView.java:1227`, `:1307`, `:1369` | `/master-data/prospects/search?key=` · `/master-data/employees` · `/prospects/{id}` | |
| ดูไฟล์ | `crm/src/java/com/ace/spring/servlet/DocProxy.java:38` (`/docproxy?url=`) | file server | allowlist host (`FileServerAccess.checkTarget`) · PDF/รูป inline · ชนิดอื่นบังคับดาวน์โหลด + `CSP sandbox` + `nosniff` (`:86-96`) |

- ค่า `formType` ที่ส่ง: config `triplesale.api.documents.formtype.style` (`crm/src/java/config.properties:75` = `old`) · `old` = ส่งรหัส (`formintent`…) · `new` = ส่งชื่อ PascalCase (`LetterofIntent`…) (`Sales_DocumentView.java:300-323`) · `sm` รับแค่รหัส (`DocumentFormType.fromCode` `:93-96`) → ถ้าเปลี่ยนเป็น `new` จะได้ 400 ทุกครั้ง
- สิทธิ์หน้าจอ (`crm/web/pages/supporting_documents.xhtml:142-190`): แสดงการ์ดเอกสารตาม `hasFeature('CRM_Document_<ชื่อ>_View')` — ชื่อตรงกับรหัสใน `sm`

### 5.4 RV

**`/rvapi`** — `crm/src/java/com/ace/spring/servlet/RvApiServlet.java` (`@WebServlet` บรรทัด 35) · logic ใน `crm/src/java/com/ace/manage/content/RvApiService.java`

| action | method | upstream | สิทธิ์ฝั่ง BFF | หมายเหตุ / การแปลง |
|---|---|---|---|---|
| `list` | GET | GET `/rv?search&status&dateFrom&dateTo&page&pageSize` (`RvApiService.java:144-155`) | — | ส่งต่อตรง ๆ |
| `detail` | GET | GET `/rv/{id}` (`:163-165`) | — | `RvDetailNormalizer.normalizeJson` เติม `currency_symbol`, `remark` (จาก `description`), `payment_items[].amount` เป็นตัวเลข + `amount_available` (`RvDetailNormalizer.java:1-25`) |
| `leads` | GET | GET `/rv/leads?page=0&pageSize=500[&search]` (`:180-211`) | — | ตัดแถวที่ไม่มี `prospectCode` · คืน `[{leadId, code, name, txNo, employeeName, leadStatus}]` |
| `materials` | GET | GET `/master-data/materials?page=N&pageSize=30` วนสูงสุด 40 หน้า (`:218-275`) | — | หยุดเมื่อหน้าว่าง / ไม่มี code ใหม่ / ได้ไม่เต็ม 30 (`:246-268`) · ถ้า `sm` ไม่รับ page จะหยุดที่รอบ 2 (อนุมาน) · dedupe ด้วย code · คืน `{code, name, salePrice}` โดย `salePrice = optDouble(standardSalePrice)` (**แปลงเป็น double**, `:262`) · เมธอด `static synchronized` · cache ทั้งเซิร์ฟเวอร์ 30 นาที (`MASTER_CACHE_TTL_MS` `:57`) **ไม่แยกบริษัท** |
| `products` | GET | `/master-data/movement-types/LD` (`:279`) | — | cache 30 นาที ไม่แยกบริษัท/ผู้ใช้ (ผล M34 ขึ้นกับสิทธิ์ผู้ใช้ → คนแรกกำหนดให้ทุกคน) |
| `branches` | GET | `/master-data/business-branches?page=1&perPage=500` (`:289-300`) | — | cache ใน session ของผู้ใช้ 30 นาที (`rv_business_branches_json`) |
| `currencies` | GET | `/master-data/currencies` (`:308`) | — | cache 30 นาที ไม่แยกบริษัท |
| `receiveMethods` | GET | `/master-data/receive-methods?txType=rv` (`:317`) | — | cache 30 นาที ไม่แยกบริษัท |
| `attachFileTypes` | GET | `/master-data/attach-file-types` (`:336`) | — | |
| `calculate` | POST | POST `/rv/calculate` (`:352-353`) | — | หน้าจอ**ไม่ได้เรียก** (คิดเลขเองใน JS ดู 6.1) |
| `create` | POST | POST `/rv` แล้ว "verify" (`:379-404`) | `ROLE_RV_WRITE` = มีอย่างใดอย่างหนึ่งของ `CRM_RV_View, CRM_RV_Edit, FEATURE_CRM_Document` (`RvApiServlet.java:66`, `:127-140`) · ไม่มี = 403 ไม่ยิง backend | นับ total ก่อน/หลัง + ค้นด้วย remark → คืน `{api: <ผลดิบ>, verify: {totalBefore, totalAfter, foundByRemark, persisted}}` (เพราะเคยตอบ 200 แต่ไม่บันทึก ตามความเห็น `:7-10`) |
| `attach` | POST | POST `/rv/{id}/attachments` (`:411-424`) | `ROLE_RV_WRITE` | verify ด้วยจำนวน `attach_items` ก่อน/หลัง |
| `approve` | POST | POST `/rv/approve?txno=` (`:369-370`) | `ROLE_RV_APPROVE` = ชุดเดียวกับ write (`:51`, `:144-150`) · `txno` ว่าง = 400 | |
| อื่น | | | | 400 `unknown action` · exception = 500 `internal error` · ผลที่ไม่ใช่ JSON = `{status:502, message:"backend ไม่ตอบหรือ response ไม่ใช่ JSON"}` (`:534-542`) |

- **ช่องว่างสิทธิ์:** BFF ใช้ key `CRM_RV_*` / `FEATURE_CRM_Document` แต่ `sm` ตรวจ `Document_RV_*` · ความเห็นใน `RvApiServlet.java:40-66` บอกว่า session จริงไม่มี key แยกสำหรับอนุมัติ จึงขยายชุด key ตามที่ผู้ใช้สั่ง (11 ก.ย. 2026) · ผู้อนุมัติ = ชุดเดียวกับผู้บันทึก (ไม่แยกหน้าที่)

**ใบเสร็จ / รายงาน**
- `/rvreport?txno=[&format=png]` — `crm/src/java/com/ace/spring/servlet/RvJasperReportServlet.java:34` → `TriplesaleApi.rvJasperReportUrl(txno)` (`TriplesaleApi.java:606-622`) = ERP `/red/rpt/jasperReport` ฟอร์ม `RV-01` ไฟล์ `/form/rv/rv/newrv/rv3/rv3/page_rv.jasper` · **`externalSQLWhere = (A.txNo = '<txno>' AND A.txType = 'RV')` ต่อ string จากค่าที่ผู้ใช้ส่ง** (`:610`) = ช่อง SQL injection ไปฝั่งรายงาน ERP · `report_by` = config `triplesale.api.auth.username` (ค่าเริ่ม `S000`) · PNG แปลงจาก PDF ฝั่ง server
- `/rvreceipt?id=` — `RvReceiptPdfServlet.java:38` สร้าง PDF เองจาก `RvApiService.detailJson` (ใช้กรณียังไม่ sync ERP) · ไม่พบ = 404 · ดึงไม่ได้ = 502 (`:51-66`)
- `/board/prospect/rv-attachments?prospectId=` — `RvAttachmentsServlet.java:26` → GET `/rv/attachments?prospectId=` (`:44-46`) (แท็บไฟล์ในหน้าลูกค้า)

### 5.5 หน้าจอเอกสาร: ต่อจริง / จำลอง

| หน้า (`crm/web/pages/`) | สถานะ | หลักฐาน |
|---|---|---|
| `supporting_documents.xhtml` + `sales_document.xhtml`, `sales_document_2..7.xhtml`, `sales_document_sub_1..7.xhtml` (เอกสารประกอบ 7 ชนิด) | **ต่อจริง** กับ `/api/v1/documents` ผ่าน `Sales_DocumentView` (bean `#{sales_documentView}`) | `Sales_DocumentView.java:352`, `:549`, `:893-908` · หน้า `sales_document*.xhtml` อ้าง bean `#{quotation.*}` ด้วย (≈17 จุดต่อหน้า — หน้าที่ยังไม่ยืนยัน) |
| `sales_doc_rv.xhtml` (สร้าง RV) · `sales_doc_rv_list.xhtml` (รายการ/อนุมัติ/พิมพ์) | **ต่อจริง** ผ่าน `/rvapi`, `/rvreport`, `/rvreceipt` | `sales_doc_rv.xhtml:2224` · `sales_doc_rv_list.xhtml:396`, `:572`, `:581`, `:816` |
| `sales_doc_qt_form.xhtml` (ใบเสนอราคา) · `sales_doc_bk_form.xhtml` (ใบจอง) · `sales_doc_ob_form.xhtml` · `sales_doc_aq_form.xhtml` · `sales_doc_ad_form.xhtml` (ชุดรถยนต์) · `sales_doc_rv2_form.xhtml` (RV แบบใหม่) · `sales_doc_type_list.xhtml` (รายการของชุดนี้) | **จำลอง (mock)** — บันทึกลง `localStorage` key `sdMock.v1` ของเบราว์เซอร์ · ไม่มี API ฝั่ง backend | `crm/web/resources/support/sales_doc_mock.js:2-11`, `:43-55` · `sales_doc_saved.js:115-118` · `sales_doc_type_list.xhtml:11`, `:45-49` |
| ในชุด mock: master สินค้ารถยนต์ / สินค้าตัวอย่าง | อ่านจากไฟล์ `resources/mock/auto_dealer_master.json`, `resources/mock/sales_doc_products.json` | `sales_doc_auto.js:17`, `:30` · `sales_doc_rv2.js:118-125` (ใช้ไฟล์ mock เมื่อ `/rvapi?action=materials` ว่าง) |
| ค้นเอกสารอ้างอิง (ใบจอง / ใบส่งของ) ใน `sales_doc_rv2` และ `sales_doc_auto` | ยังไม่เชื่อม (ปุ่มแจ้ง "ยังไม่เชื่อมต่อ") | `sales_doc_rv2.js:12` · `sales_doc_auto.js:637-638` |
| `quotation.xhtml` | **ไม่ต่อ** — ปุ่มผูก `#{bean.save}` แต่ไม่มี `bean` ในหน้า · มี `quotation.js` ฝั่ง client · ต้องมีสิทธิ์ `CRM_Prospect_View` | `quotation.xhtml:23`, `:330`, `:444`, `:531`, `:592` (ยังไม่ยืนยันว่า include จากหน้าอื่นส่ง `bean` มาหรือไม่) |
| `sales_doc_pay.xhtml` | **placeholder** — แท็บ "ข้อมูลการชำระ — กำลังจัดทำ (ขั้นถัดไป)" | `sales_doc_pay.xhtml:200` |
| `sales_doc.xhtml` | หน้าเมนู/รายการ static (ไม่มี script เรียก API) | grep ไม่พบ `fetch` / `/rvapi` / bean |

---

## 6. การคำนวณฝั่งหน้าจอ

### 6.1 หน้าสร้าง RV (`crm/web/pages/sales_doc_rv.xhtml`)

**ต่อแถว** `recalc()` (`:1176-1202`) — **VAT 7% ฝังในโค้ด · ไม่ปัดทศนิยมระหว่างทาง** (ปัดแค่ตอนแสดงด้วย `fmt`):

| ตัวเลือกภาษี | beforeVat | vatAmount | charge (afterVat) |
|---|---|---|---|
| `excl` (แยก VAT) | `value` | `value × 7 ÷ 100` | `before + vat` |
| `incl` (รวม VAT) | `value × 100 ÷ 107` | `value − before` | `value` |
| `none` (ไม่มี VAT) | `value` | `0` | `value` |
| `sel` (ยังไม่เลือก) | 0 | 0 | 0 |

- `whtAmt = before × wht ÷ 100`
- `netAmount = Σ charge − Σ wht` (`:1195`)
- ยอดสกุลหลัก `netTHB = netAmount × rate` (`:1303`, `:2121`) · `rate` = 1 ถ้าเป็นสกุลหลัก ไม่งั้นใช้อัตราจาก `/rvapi?action=currencies` ที่ผู้ใช้แก้ได้ (`:2250-2262`) · เปลี่ยนสกุลเงิน = ล้างการชำระทั้งหมด (`:2263-2267`)

**การชำระ** (`:1301-1315`, `:1470-1502`):
- `paidTotal = Σ payments.amount` · `due = netTHB − paidTotal`
- ยอดค้าง (`rvDue`) = `max(due, 0)` · เงินทอน (`rvChange`) = `max(−due, 0)`
- เงินสด: จ่ายเกินได้ (ส่วนเกิน = เงินทอน)
- บัตรเครดิต / เงินโอน: ต้องเท่ายอดค้าง ±0.01 (ปุ่มตัวเลขถูกล็อกและเติมยอดให้)
- วิธีอื่น: ห้ามเกินยอดค้าง (+0.001)
- ประเภทที่มีรายการย่อย (บัญชี / บัตร) ต้องเลือกรายการ · ไม่มีรายการย่อย = ใช้รหัสสำรองของประเภท (เงินสด = `CASH`)

**ก่อนบันทึก** (`:2121-2168`):
- `netTHB ≤ 0` → ไม่ให้บันทึก
- เก็บเฉพาะแถวที่เลือกภาษี + เลือกสินค้า + `value > 0`
- **แปลงค่าก่อนส่ง:** แถว `incl` ส่ง `value = value × 100 ÷ 107` (ทศนิยมเต็ม) · `taxPercent = 0` ถ้า `none` ไม่งั้น 7 · **ไม่ส่ง `vatType`** → `sm` ใช้ค่าเริ่ม `"2"` (Exclude) (ความเห็น `:2133-2135` บอกว่า backend/ERP เมิน vatType — แต่ `sm` ปัจจุบันอ่าน vatType แล้ว)
- ต้องมีการชำระอย่างน้อย 1 รายการ และ `paidTotal ≥ netTHB` (`:2147-2149`) · ต้องเลือกสาขา (`:2151`)
- payload `{payerCode, txDate, referenceDocNo, taxInvoiceNo, remark, branchCode, currencyCode, exchangeRate: rate, items[{materialCode, detail, value, taxPercent, withholdingPercent}], payments[{methodCode, amount}], attachments[{fileName, fileType, contentBase64}]}` → `/rvapi?action=create` (`:2155-2168`, `:2216-2228`)
- popup ยืนยันยอดก่อนส่ง (`:2176-2193`)

**ความไม่ตรงกันระหว่างหน้าจอกับ `sm`** (อนุมานจากการเทียบสูตร · ยังไม่ยืนยันด้วยการรัน):
1. หน้าจอคิดยอดชำระเป็น **สกุลหลัก** (`netAmount × rate`) แต่ `sm` เก็บ `outstanding = totalAfterVat (สกุลเอกสาร) − Σ payments` → สกุลต่างประเทศ outstanding ผิด
2. หน้าจอหัก WHT ออกจากยอดต้องชำระ แต่ `sm` outstanding ไม่หัก WHT → ใบที่มี WHT จะมี outstanding = ยอด WHT แม้จ่ายครบ
3. เงินสดที่จ่ายเกิน ถูกส่งเป็น `amount` เต็ม (รวมเงินทอน) → `payment_medium_amount` รวมเงินทอน · outstanding ติดลบ
4. หน้าจอไม่ปัดต่อแถว · `sm` ปัด 2 ตำแหน่งต่อแถวแล้วรวม → ยอดอาจต่างกันหลักสตางค์ (หน้าจอยอมคลาด 0.001–0.01)

### 6.2 หน้าเอกสารประกอบ 7 ชนิด

- ไม่มีการคำนวณเงินในฟอร์ม (เป็นฟอร์มข้อมูล) · มีแค่ตรวจลูกค้า + วันที่รับเอกสาร (หัวข้อ 5.3)

### 6.3 หน้า mock (ใบเสนอราคา / ใบจอง / ชุดรถยนต์)

- สูตรชุดรถยนต์ตามความเห็น `crm/web/resources/support/sales_doc_auto.js:9`: `ราคารวม = ราคารถ − ส่วนลดสินค้า + ราคาซื้ออุปกรณ์` · `ราคารถสุทธิ = ราคารวม + บวกเพิ่มอื่น ๆ` · เงินดาวน์คิดจาก % (`:346` อธิบายปัญหาการปัด)
- เป็น mock เก็บในเบราว์เซอร์ · ไม่มีกติกาฝั่ง server → ถือเป็น "ข้อสมมติ" เท่านั้น (ยังไม่ได้ไล่สูตรครบใน `sales_doc_items.js`, `sales_doc_payment.js`, `sales_doc_finance.js`)

---

## 7. ช่องว่าง / ยังไม่ยืนยัน

**ความเสี่ยงด้านการกั้นบริษัท / ความปลอดภัย (จากโค้ด)**
1. M27 `/master-data/prospects/search` ไม่กรองบริษัท (`MasterReadServiceImpl.java:664-668`) → เห็น prospect ข้ามบริษัท · และ `page` ค่าเริ่ม 1 ใช้เป็นหน้าเริ่ม 0 (ข้ามหน้าแรก)
2. M13 `/master-data/material-types` คืนทั้งตาราง `material` ทุกบริษัท (`MaterialType.java:16-17` + `findAll()`)
3. lookup ที่ไม่กรองบริษัทในงานเขียน: `ProspectRepository.findByIdAndRemoveStatusNot` / `findByCodeIn`, `EmployeeRepository.findById` / `findByCodeIn`, `MaterialRepository.findByCode`, `receivemethod where code=?`, `RvAttachItemRepository.findByPayerCodeApproved` → อ้าง id/รหัสของบริษัทอื่นได้ และ R4 คืนไฟล์ RV ข้ามบริษัท
4. Cache Redis `erp-currencies` (key `'all'`) และ `erp-exchange-rate` (key `currency:override`) ไม่มีบริษัทใน key · BFF cache `materials` / `products` / `currencies` / `receiveMethods` ร่วมทั้งเซิร์ฟเวอร์ 30 นาที
5. `/rvreport` ต่อ `txno` ลง `externalSQLWhere` (SQL ฝั่งรายงาน ERP) (`TriplesaleApi.java:610`)
6. สิทธิ์ BFF (`CRM_RV_*`, `FEATURE_CRM_Document`) ไม่ตรงกับ `sm` (`Document_RV_*`) · ผู้บันทึก = ผู้อนุมัติได้
7. BFF log body เอกสารทั้งก้อนรวมข้อมูลส่วนบุคคล formsun (`Sales_DocumentView.java:900-901`) · `sm` ตั้ง `org.hibernate.orm.jdbc.bind` และ `StatementCreatorUtils` เป็น `TRACE` เป็นค่าเริ่ม (`sm/src/main/resources/application.yml:82-86`, env `LOG_SQL`, `LOG_SQL_PARAMS`) = ค่า bind (อาจมีข้อมูลส่วนบุคคล) ลง log

**พฤติกรรมที่น่าจะเป็นบั๊ก**
8. M6 `/receive-methods` ไม่ใช้ `outletCode` (`MasterReadServiceImpl.java:185-217`)
9. เอกสาร: `referenceDocNo` / `referenceDocDate` รับแต่ไม่บันทึก ไม่ส่ง ERP · update ไฟล์แนบไม่ตรวจ `attachFile` · ลบไฟล์แนบเป็นลบจริง · "ไม่พบ" = 400 ไม่ใช่ 404 · ไม่มี version กันแก้ชน
10. RV: ไม่ตรวจยอดชำระเทียบยอดต้องชำระ · `outstanding` ไม่หัก WHT และปนสกุลเงิน · ไม่เก็บ WHT ต่อแถว · `txno` ไม่มี unique (มีโค้ดกันซ้ำตอนอนุมัติแทน) · เลข `txno` = เวลา + สุ่ม 4 หลัก (ชนได้) · ERP sync แบบ async ล้มแล้วเงียบ (log อย่างเดียว ไม่มี retry/outbox) · สร้าง master สินค้าใน ERP อัตโนมัติ (`material_create`)
11. R1 page เริ่ม 1 แต่ R3 page เริ่ม 0 · รูป response ต่างกัน
12. `quotation.xhtml` ผูก `#{bean.save}` ที่ไม่มีในหน้า

**ยังไม่ได้อ่าน / ยังไม่ยืนยัน**
13. `scale2(...)` ใน `RvReadServiceImpl` ใช้ RoundingMode อะไร
14. `BusinessTypeRepository` เงื่อนไขละเอียด · M19 กับ M20 ต่างกันอย่างไร
15. `Data_API` (BFF) timeout / การจัดการ status · `FileServerAccess.checkTarget` รายการ host
16. `/board/activity-groups`, `/board/movement-types` เรียก upstream ไหน · `/master-data/outlets` อยู่ service ไหน
17. ความเห็นใน BFF ที่บอกว่า `sm` "POST /rv ไม่ insert จริง" และ "attachments 500" เป็นสถานะ ณ ก.ค.–ก.ย. 2026 · โค้ด `sm` @a1ba378 มี insert ครบ → ยังไม่ยืนยันว่ายังเกิดอยู่
18. สูตรในหน้า mock (`sales_doc_items.js`, `sales_doc_payment.js`, `sales_doc_finance.js`, `quotation.js`) ยังไม่ได้ไล่
19. param บังคับที่ไม่ส่ง (`MissingServletRequestParameterException`) ไม่มี handler เฉพาะ → อาจตกไป `Exception` = 500
20. ความไม่ตรงกันของสูตรหน้าจอกับ `sm` (หัวข้อ 6.1) อนุมานจากการอ่านโค้ด ยังไม่ได้รันเทียบ

---

## 8. สิ่งที่ระบบใหม่ต้องมี (checklist)

**Master data**
- [ ] ทุก list กรองบริษัทใน SQL ด้วยกติกาเดียวกันทุกตาราง (ระบบเดิมบางตาราง `IN (b,0)` บางตารางตรงตัว บางตารางไม่กรอง)
- [ ] ค้นลูกค้า (prospect) กรองบริษัท · ไม่สนตัวพิมพ์ · escape `%` `_` · แบ่งหน้าตามมาตรฐาน (`page` เริ่ม 1)
- [ ] list ทุกตัวมีลำดับคงที่ (ปิดท้ายด้วย id) · ไม่มีเพดานแอบ (500 / 30) ที่ไม่ประกาศ
- [ ] วิธีรับชำระกรองตามหน้าร้าน (outlet) ถ้ากติกานี้มีจริง · ส่ง enum ชนิด (`CASH`, `CREDIT_CARD`, …) ไม่ส่งป้ายไทยฝังโค้ด
- [ ] ชื่อ master หลายภาษาเก็บในฐาน · ไม่ใช้ไฟล์ properties ใน BFF
- [ ] สกุลเงิน + อัตราแลกเปลี่ยนตามวันที่เอกสาร · cache (ถ้ามี) key มีบริษัท · **ห้ามค่าสำรอง rate = 1 เมื่อหาอัตราไม่ได้** (CLAUDE.md 5.4 / SEC-41)
- [ ] สาขา (business branch) กับบริษัท (ggwbranch) แยกชัด

**เอกสารขาย (7 ชนิด)**
- [ ] สิทธิ์ต่อชนิด × การกระทำ (`View`, `Create`, `Edit`, `Attach_Upload`) ด้วย `@RequiresAction` · formType ไม่รู้จัก = 400
- [ ] ลูกค้า / ผู้รับเอกสาร ตรวจด้วย `requireUsable` (บริษัทเดียวกัน) → 422
- [ ] บันทึก `referenceDocNo` / `referenceDocDate` จริง
- [ ] PATCH แทน PUT (ช่องที่ไม่ส่ง = ไม่เปลี่ยน) + `version`
- [ ] สถานะเอกสาร (ระบบเดิมมีแค่ `new`) — ให้ BA กำหนด
- [ ] ไฟล์แนบตาม CLAUDE.md 5.1 (key server สร้าง · ดาวน์โหลดผ่าน API · ไม่ลบจริงข้อมูลที่ถูกอ้าง)
- [ ] ช่องข้อมูลส่วนบุคคลใน formsun (เลขบัตร รายได้ บัญชี ฯลฯ) ติดป้ายชั้นข้อมูล + ปิดบังช่อง · ห้าม log body
- [ ] ผูกกับ Lead/Opportunity ด้วย id (ไม่ใช่ข้อความ `flow_refdocno`) และตรวจว่ามีจริง
- [ ] ตัดสินว่าจะส่ง ERP หรือไม่ · ถ้าส่ง = หลัง commit ผ่าน outbox + retry + สถานะ sync ที่ผู้ใช้เห็น
- [ ] ตัดสินว่าเอกสารที่ระบบเดิมเป็น mock (ใบเสนอราคา ใบจอง ชุดรถยนต์ RV2) อยู่ในขอบเขตหรือไม่

**RV (ใบรับเงิน)**
- [ ] เลขเอกสารจากตัวออกเลขกลาง (`util/numbering`) + unique ต่อบริษัท
- [ ] สูตร VAT / WHT ที่เดียวฝั่ง server (Include / Exclude / Exempt) · อัตรา VAT จาก master ไม่ฝัง 7% · `vatType` เป็น enum ตัวอักษร
- [ ] กำหนดการปัด: ต่อแถวหรือต่อใบ · `HALF_UP` 2 ตำแหน่ง (`numeric(17,2)`) · `BigDecimal`
- [ ] เก็บ WHT ต่อแถว
- [ ] นิยาม "ยอดต้องชำระ" ให้ชัด (หลัง WHT หรือไม่) และใช้ตัวเดียวกันทั้งหน้าจอ / สูตร / `outstanding`
- [ ] กติกาการจ่ายบางส่วน / จ่ายเกิน / เงินทอน (เก็บเงินทอนแยก) · สกุลเงินของแถวชำระ
- [ ] แถวชำระเก็บข้อมูลอ้างอิง (เลขเช็ค วันที่เช็ค ธนาคาร เลขอ้างอิงโอน) ตาม BA · ห้ามเก็บเลขบัตรเต็ม
- [ ] อ้างอิง Lead/Opportunity ด้วย id ในบริษัทเดียวกัน
- [ ] อนุมัติด้วย UPDATE มีเงื่อนไข (`status` + `version`) · 409 เมื่อซ้ำ · แยกผู้อนุมัติจากผู้สร้าง (ถ้า BA ต้องการ)
- [ ] ยกเลิก RV (ระบบเดิมไม่มี) — ให้ BA ตัดสิน
- [ ] `Idempotency-Key` บน POST สร้าง / อนุมัติ (CLAUDE.md S7) แทนการ "verify" นับแถวแบบ BFF เดิม
- [ ] ส่ง ERP ผ่าน outbox หลัง commit + สถานะ sync ใน response · ไม่สร้าง master สินค้าใน ERP เอง
- [ ] พิมพ์ใบเสร็จ: ไม่ต่อ string ลง SQL ของรายงาน
- [ ] ไฟล์แนบ RV ตามลูกค้า กรองบริษัท

**Reference cascade**
- [ ] ไม่ต้องมี ถ้าอ้าง master ด้วย id และดึงชื่อสดตอนอ่าน · ถ้าเก็บค่าคัดลอก ให้เป็น "ค่า ณ วันบันทึก" โดยตั้งใจ (ไม่ cascade)

**ทั่วไป**
- [ ] รูป response / error ตามมาตรฐาน v0.1.5 (timestamp มี `Z`, `error.code` เป็นรหัสตัวอักษร, `details[]`) · ไม่พบ / ข้ามบริษัท = 404 body เดียวกัน
- [ ] API คืนรูปเดียวคงที่ (ไม่ต้องมี BFF แปลงชื่อช่อง / normalize แบบ `RvDetailNormalizer`)

