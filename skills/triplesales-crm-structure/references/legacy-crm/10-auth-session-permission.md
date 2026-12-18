# 10 · Login · Session/Token · Keycloak · Role/Permission · Page guard · ภาษา (ระบบ CRM เดิม)

> สเปกจากโค้ดระบบเดิม (อ่านอย่างเดียว) · ใช้สร้างระบบใหม่ให้พฤติกรรมเหมือนของจริง **โดยไม่ port โค้ด**
> ซอร์ส (สำเนา `git archive HEAD` 18 ธ.ค. 2569): `crm` = triplesale-crm develop-v3 `7c282c0` · `sm` = triplesale-sm develop `a1ba378` · `auth` = triplesale-auth develop `c51aabd` · `common` = triplesale-common develop `2defe5f`
> branch ใหม่ของ auth `feat/login-requires-org-selection-multibranch` มีบนเครื่อง server แต่**ไม่อยู่ในสำเนานี้** → พฤติกรรมในไฟล์นี้ = develop `c51aabd` เท่านั้น
> ทุกข้ออ้าง `repo/path:line` · ข้อที่ไม่เห็นในโค้ดเขียนว่า **(ยังไม่ยืนยัน)** · ไม่มีค่า secret (มีแต่ชื่อ property)
> คำว่า **lead** ในโค้ดเดิม = โอกาสขาย (ระบบใหม่เรียก Opportunity)

## 0. ตัวย่อ path ที่ใช้ในไฟล์นี้

| ตัวย่อ | path เต็ม |
|---|---|
| `AUTH/` | `auth/app/src/main/java/com/crm/ace/triplesale/auth/` |
| `AUTHRES/` | `auth/app/src/main/resources/` |
| `SPI/` | `auth/keycloak-spi/src/main/java/com/crm/ace/triplesale/kcspi/` |
| `COMMON/` | `common/src/main/java/com/crm/ace/triplesale/common/` |
| `SM/` | `sm/src/main/java/com/crm/ace/triplesale/` |
| `SMRES/` | `sm/src/main/resources/` |
| `SMMIG/` | `sm/src/main/resources/db.migration/` |
| `CRM/` | `crm/src/java/` (ส่วน 6) |
| `WEB/` | `crm/web/` (ส่วน 6) · ไฟล์ที่อ้างแค่ชื่อ เช่น `topbar.xhtml`, `groupedMenu.xhtml`, `template.xhtml` อยู่ `crm/web/WEB-INF/pages/` · หน้าจอ เช่น `lead_detail.xhtml` อยู่ `crm/web/pages/` |

---

## 1. ภาพรวม

ระบบเดิมแยกเรื่องตัวตนออกเป็น 4 ชั้น:

| ชั้น | อยู่ที่ | ทำอะไร |
|---|---|---|
| Keycloak 26.0.8 + SPI | `auth/keycloak`, `auth/keycloak-spi`, `auth/deploy` | ตรวจรหัสผ่านจากตาราง `ms_authentication` (ผ่าน User Storage SPI) · 1 realm ต่อ 1 บริษัท · ออก JWT ให้ auth service เท่านั้น |
| triplesale-auth (`/triplesale-auth`) | `auth/app` | "token facade" — รับ username/password ไปแลก JWT กับ Keycloak แล้วเก็บ claims ใน Redis · ส่ง **opaque token** (สุ่ม ไม่ใช่ JWT) ให้ client · refresh หมุน token · ตรวจ refresh ซ้ำ · logout ลบทั้ง session |
| triplesale-common (lib) | `common` | ใช้ร่วมใน sm และ service อื่น: อ่าน opaque token จาก Redis · หา "บริษัทที่เลือก" (BranchContext) · หา permission code ของ user (AccessControlCore) · interceptor `@RequirePermission` |
| triplesale-sm (`/triplesale-service`) | `sm` | API ธุรกิจ CRM · บังคับ permission ต่อ endpoint · บังคับการมองเห็น lead (R1–R9) · override `_Sup` |
| triplesale-crm (BFF WAR + JSF, `/triplesale`) | `crm` | หน้าเว็บ · login 3 ขั้นผ่าน servlet · เก็บ token ใน HTTP session · page guard · ซ่อน/แสดงเมนูและปุ่มตาม permission code (ส่วน 7) |

```mermaid
flowchart LR
  B[Browser JSF] -->|cookie JSESSIONID| CRM[triplesale-crm BFF /triplesale]
  CRM -->|POST /api/v1/auth/*| AUTH[triplesale-auth /triplesale-auth]
  AUTH -->|password / refresh grant| KC[Keycloak realm = ggwbranch.id]
  KC -->|SPI JDBC| DB[(ms_authentication)]
  AUTH -->|optoken:* keys| R[(Redis)]
  CRM -->|Authorization: Bearer opaque| SM[triplesale-sm /triplesale-service]
  SM -->|lookupAccess อ่านอย่างเดียว| R
  SM -->|permission / employee / branch| PG[(PostgreSQL backoffice)]
```

หลักสำคัญที่ระบบใหม่ต้องรู้:
1. client ไม่เคยเห็น JWT ของ Keycloak — เห็นแค่ opaque ref (`AUTH/service/OpaqueTokenStore.java:24-26`)
2. "บริษัท" = แถวใน `ggwbranch` · realm ของ Keycloak ตั้งชื่อเป็น `ggwbranch.id` (ตัวเลข) · claim `org` ใน token = id บริษัท (`COMMON/security/JwtTokenService.java:33`)
3. permission เป็นแบบ "มี/ไม่มี" (binary) ต่อ code ต่อบริษัท · ไม่มีระดับ (`COMMON/service/impl/AccessControlCoreImpl.java:107-116`)
4. การมองเห็นข้อมูล lead คิดใน SQL แยกจาก permission (ส่วน 5)
5. user ระบบ `s000` / `service` = super admin ข้ามทุกด่าน (`COMMON/constant/SystemUsers.java:40-42`)

---

## 2. triplesale-auth (token facade)

### 2.1 ค่าตั้ง (`AUTHRES/application.yml`)

| property | ค่า / ที่มา | หมายเหตุ |
|---|---|---|
| `server.port` | 3310 | README บอก dev 8082 (ไม่ตรงกัน) |
| `server.servlet.context-path` | `/triplesale-auth` | |
| `server.tomcat.accesslog.*` | env `ACCESS_LOG_ENABLED`, `ACCESS_LOG_DIR` · pattern `%h %t %r %s %b %Dms` | |
| `spring.cloud.vault.*` | env `VAULT_HOST`, `VAULT_PORT`, `VAULT_SCHEME`, auth TOKEN env `VAULT_TOKEN`, kv backend `authen` | |
| `poc.keycloak.base-url` | env `POC_KEYCLOAK_BASE_URL` | `AUTH/service/KeycloakClient.java:25` |
| `poc.keycloak.client-id` | `triplesale-web` | `KeycloakClient.java:26` |
| `poc.keycloak.default-realm` | `triplesale` (default ในโค้ดก็ `triplesale`) | `KeycloakClient.java:27` |
| `poc.token.access-idle-seconds` | yml = `86400` · default ในโค้ด = `900` | `AUTH/security/OpaqueReferenceIntrospector.java:32` |
| Redis | Vault path `authen/data/triplesale` key `redis.host`, `redis.port`, `redis.password` · Lettuce command timeout 2000 ms | `AUTH/config/RedisConfig.java`, `AUTH/config/VaultConfig.java` |
| springdoc | `/swagger-ui/**`, `/v3/api-docs/**` เปิด permitAll | `AUTH/config/SecurityConfig.java:36` |

### 2.2 ด่านของ auth service (`AUTH/config/SecurityConfig.java`)
- ปิด CSRF (`:30`) · STATELESS ไม่มี HTTP session (`:31`)
- `/api/v1/auth/**` = permitAll (`:33`) · GET `/actuator/health`, `/` = permitAll (`:34`) · swagger permitAll (`:36`)
- ทางอื่นทั้งหมดต้อง authenticated ผ่าน opaque introspector (`:37`) → ใช้กับ `GET /api/v1/me` เท่านั้น

### 2.3 รูป response กลาง (`AUTH/.../dto/ApiResponse`)
```json
{ "timestamp": "2026-12-18T10:00:00.123", "status": 200, "message": "success", "result": { }, "error": null }
```
- `timestamp` = `ISO_LOCAL_DATE_TIME` (ไม่มี timezone) · ฟิลด์ null ไม่ส่ง (`@JsonInclude NON_NULL`)
- error: `ApiResponse.error(status, msg, msg)` → `message` และ `error` เป็นข้อความเดียวกัน (`AUTH/exception/AuthExceptionHandler.java`)
- validation ล้ม (`MethodArgumentNotValidException`) → 400 `message` = "request ไม่ถูกต้อง" · `error` = ข้อความของทุกช่องต่อกัน

`TokenResDTO` (ใช้ใน login / refresh / select-org):

| ช่อง JSON | ชนิด | ค่า |
|---|---|---|
| `access_token` | string | opaque ref 43 ตัว (32 byte สุ่ม base64url ไม่มี padding · `OpaqueTokenStore.java:201`) |
| `token_type` | string | `"Bearer"` |
| `expires_in` | int (วินาที) | TTL ของ access |
| `refresh_token` | string / ไม่ส่ง | opaque ref · select-org ไม่ส่ง |
| `requires_org_selection` | boolean | `true` เฉพาะ system user ที่ login โดยไม่ระบุ org |

### 2.4 `POST /triplesale-auth/api/v1/auth/login`
- โค้ด: `AUTH/controller/AuthController.java:42` → `AUTH/service/impl/AuthServiceImpl.java:39-55`
- ใครเรียกได้: ทุกคน (permitAll) · ในระบบจริงเรียกจาก servlet login ของ crm (ส่วน 7)
- request body (`LoginReqDTO`):

| ช่อง | ชนิด | บังคับ | ตรวจ | default |
|---|---|---|---|---|
| `username` | string | ✅ | `@NotBlank` "ต้องมี username" | – |
| `password` | string | ✅ | `@NotBlank` "ต้องมี password" | – |
| `org` | string | ❌ | ไม่ตรวจรูป | ว่าง = realm `poc.keycloak.default-realm` |

- ขั้นตอน:
  1. `realm = org` ถ้าไม่ว่าง ไม่งั้น `triplesale` (`realmOrDefault`)
  2. `KeycloakClient.password(realm, username, password)` → `POST {base-url}/realms/{realm}/protocol/openid-connect/token` (`KeycloakClient.java:39`) · header `Content-Type: application/x-www-form-urlencoded` · form `grant_type=password&client_id=triplesale-web&username=..&password=..&scope=triplesale-identity` (`:43-47`) · ไม่มี client secret (client public) · ไม่ตั้ง timeout (`RestClient.create()` `:19`)
  3. Keycloak ไม่คืน `access_token` → `IllegalStateException("Keycloak ไม่คืน access_token")` (`:67`)
  4. `OpaqueTokenStore.newSession(org, kcJwt, kcRefresh, accessTtl, refreshTtl)` (`OpaqueTokenStore.java:53`) — สร้าง `sid` ใหม่ แล้ว `issueIntoSession`
  5. `accessTtl` = `expires_in` ของ Keycloak · `refreshTtl` = `refresh_expires_in` ถ้า > 0 ไม่งั้น 1800 (`AuthServiceImpl.java:131-133`)
  6. `requires_org_selection = isSystemUser(username) && org ว่าง` · system user = `s000` / `service` (`AuthServiceImpl.java:58-60`)
- response 200: `result` = `TokenResDTO`
- error: exception ใด ๆ (รหัสผิด · realm ไม่มี · Keycloak ล่ม) → **401** "login ล้มเหลว: " + ข้อความ exception (`AuthServiceImpl.java:39-55`) · ไม่แยก 503 · body ไม่ครบ → 400
- side effect: Redis 3 key (ส่วน 2.9) · ไม่มี audit log · ไม่มี cookie

### 2.5 `POST /triplesale-auth/api/v1/auth/refresh`
- โค้ด: `AuthController.java:47` → `AuthServiceImpl.java:63-88`
- body (`RefreshReqDTO`): `refresh_token` string บังคับ (`@NotBlank` "ต้องมี refresh_token")
- ขั้นตอน:
  1. `checkAndConsumeRefresh(ref)` (`OpaqueTokenStore.java:153-174`)
     - ไม่พบ key → `NOT_FOUND`
     - `consumed = true` แล้ว → `REUSE`
     - ยังไม่ใช้ → ตั้ง `consumed = true` (เก็บ TTL เดิม เพื่อจับการใช้ซ้ำ) → `OK` + `{kc, sid, org}`
  2. `NOT_FOUND` → **401** "refresh_token ใช้ไม่ได้ (หมดอายุ/ไม่รู้จัก)"
  3. `REUSE` → `revokeSession(sid)` + log WARN → **401** "ตรวจพบการใช้ refresh token ซ้ำ — ยกเลิกทั้ง session แล้ว (ต้อง login ใหม่)" (หลัก RFC 6819)
  4. `OK` → `KeycloakClient.refresh(org, kcRefresh)` form `grant_type=refresh_token&client_id=triplesale-web&refresh_token=..` (`KeycloakClient.java:52`) → `issueIntoSession(sid เดิม, org เดิม, ...)` ได้ access + refresh ใหม่คู่ใหม่ใน session เดิม · ล้ม → **401** "refresh ล้มเหลว: ..."
  5. สถานะอื่น → 500
- response 200: `TokenResDTO` (มี refresh ใหม่)
- หมายเหตุ: access ตัวเก่ายังใช้ได้จนหมด TTL (ไม่ได้ลบ) · refresh ใช้ได้ครั้งเดียว

### 2.6 `POST /triplesale-auth/api/v1/auth/select-org`
- โค้ด: `AuthController.java:53` → `AuthServiceImpl.java:96-120`
- header `Authorization` บังคับ (`@RequestHeader`) · body (`SelectOrgReqDTO`): `org` string บังคับ (`@NotBlank` "ต้องมี org (ggwbranchid ที่เลือก)")
- ขั้นตอน:
  1. ตัด `(?i)^Bearer\s+` ออก · ว่าง → **401** "ต้องมี Authorization: Bearer <token>"
  2. `lookupAccess(ref)` ไม่พบ → **401** "token ใช้ไม่ได้ (หมดอายุ/ไม่รู้จัก)"
  3. `org` ต้องตรง `\d+` ไม่งั้น **400** "org ต้องเป็น ggwbranchid (ตัวเลข)"
  4. `accessTtl` = TTL ที่เหลือของ access ปัจจุบัน ถ้า > 0 ไม่งั้น 3600
  5. `OpaqueTokenStore.selectOrg(ref, org, accessTtl)` (`OpaqueTokenStore.java:95-112`): คัด claims เดิม · ตั้ง `org` ใหม่ · สร้าง access key ใหม่ (ไม่มี refresh) · ผูกเข้า set ของ session เดิม (`:109`) · ไม่พบ → **401** "token ใช้ไม่ได้"
- response 200: `TokenResDTO` · `refresh_token` = null (ไม่ส่ง) · `expires_in` = accessTtl
- **auth service ไม่ตรวจว่า user เป็นพนักงานบริษัทนั้นจริง** · ตรวจเฉพาะรูปตัวเลข · การกันเลือกข้ามบริษัทอยู่ที่ sm (`BranchContextFilter` ส่วน 4.2)
- access ตัวเดิมยังใช้ได้ต่อ (ไม่ถูกลบ)
- ผลต่อ refresh: refresh ตัวเดิมยังเก็บ `org` เดิม → refresh ครั้งถัดไปได้ token ของ org ตอน login ไม่ใช่ org ที่เลือก **(ยังไม่ยืนยันว่า crm เรียก select-org ซ้ำหลัง refresh หรือไม่ — ดูส่วน 7)**

### 2.7 `POST /triplesale-auth/api/v1/auth/logout`
- โค้ด: `AuthController.java:60` → `AuthServiceImpl.java:91`
- body (`LogoutReqDTO`): `access_token` string บังคับ (`@NotBlank` "ต้องมี access_token")
- ขั้นตอน: `revokeSessionByAccess(access_token)` (`OpaqueTokenStore.java:189`) → อ่าน `sid` จาก claims → `revokeSession(sid)` (`:178`) ลบทุก member key + set
- response 200: `result` = `{"detail":"logout แล้ว — ทั้ง session ถูก revoke ทันที"}` · token ไม่รู้จัก = ก็ตอบ 200 (ไม่ error)
- **ไม่เรียก Keycloak logout** · Keycloak session ยังค้างจนหมดอายุเอง **(ยังไม่ยืนยันผลกระทบ)**

### 2.8 `GET /triplesale-auth/api/v1/me` (auth)
- โค้ด: `AUTH/controller/MeController.java:96` · ต้องมี Bearer (ผ่าน introspector)
- introspector (`AUTH/security/OpaqueReferenceIntrospector.java`): `lookupAccess` ไม่พบ → `BadOpaqueTokenException` (`:41`) → 401 · พบ → **`touchAccess` ต่ออายุแบบเลื่อน (sliding)** (`:45`) · ใส่ `_source=redis-opaque` (`:48`) · role → authority `ROLE_<role>` (`:58`)
- response `result`:

| ช่อง | ที่มา |
|---|---|
| `org` | claim `org` |
| `identity.username / email / fullName / employeeCode / branchId / teamId` | claims |
| `roles` | `realm_access.roles` ตัด `ROLE_` |
| `accessLevel` | role L01–L05 ที่ rank ต่ำสุด → `{level, rank, title, visibilityScope, visibilityDescription}` · ไม่มี = `{level:"UNKNOWN"}` |
| `introspectedVia` | `_source` |
| `sessionId` | claim `sid` |
| `tokenTtlSeconds` | TTL ที่เหลือ |

- **ข้อสังเกต:** sliding เกิดเฉพาะเมื่อเรียกผ่าน auth service · sm อ่าน Redis อย่างเดียว ไม่ต่ออายุ (`SM/config/AuthClientConfig.java` สร้าง `OpaqueTokenReader` แต่ไม่เรียก `touchAccess`) **(ยังไม่ยืนยันว่า crm เรียก `/me` ของ auth เป็นระยะหรือไม่)**

`AccessLevel` (`AUTH/security/AccessLevel.java`):

| level | rank | title | visibilityScope |
|---|---|---|---|
| L01 | 1 | บริหารระดับสูง | ALL |
| L02 | 2 | บริหารระดับต้น | ALL_TEAMS |
| L03 | 3 | ระดับจัดการ | OWN_TEAM |
| L04 | 4 | ระดับปฏิบัติการ | OWN_ONLY |
| L05 | 5 | โซเชียลแอดมิน | UNASSIGNED_ONLY |

> L01–L05 **ไม่ถูกใช้ตัดสินสิทธิ์ใน sm** (sm ใช้ permission code + R1–R9) · ใช้แค่แสดงผลใน `/me` ของ auth · ระบบใหม่ไม่ต้องลอก

### 2.9 สัญญา Redis (token store)

| key | ค่า | TTL | ตั้งที่ |
|---|---|---|---|
| `optoken:access:<aref>` | JSON claims แบบย่อ + `sid` + `org` | `max(1, accessTtl)` วินาที | `OpaqueTokenStore.java:69` |
| `optoken:refresh:<rref>` | JSON `{kc: <refresh ของ Keycloak>, sid, org, consumed:false}` | `max(1, refreshTtl)` | `:75-76` |
| `optoken:sess:<sid>` | SET ของชื่อ key ทั้งหมดใน session | `max(accessTtl, refreshTtl) + 60` | `:78-80` |

claims ที่เก็บ (`slim`, `OpaqueTokenStore.java:204-223`): `preferred_username`, `sub`, `email`, `given_name`, `family_name`, `branchId`, `teamId`, `employeeCode`, `userId`, `username` (= `preferred_username`), `realm_access.roles`, `exp` (ไม่มี = now+3600), `active=true` · ถอด JWT โดย**ไม่ตรวจลายเซ็น** (`AUTH/util/JwtPayloadDecoder.java`) เพราะได้มาจาก Keycloak ตรง

การคำนวณอายุ:
- login: access TTL = `expires_in` ของ Keycloak (realm JSON 3600 · realm ที่ provision 86400 — ส่วน 3.4)
- sliding (เฉพาะ auth `/me`): `newTtl = min(idleSeconds, exp - now)` · ≤ 0 ไม่ทำ (`OpaqueTokenStore.java:130-137`) → ต่อได้ไม่เกิน `exp` ของ Keycloak
- refresh: ได้คู่ใหม่ · TTL ตามค่าที่ Keycloak ตอบ · refresh ไม่มีค่า → 1800

```mermaid
sequenceDiagram
  autonumber
  participant C as crm servlet
  participant A as auth /api/v1/auth
  participant K as Keycloak realm
  participant S as SPI -> ms_authentication
  participant R as Redis
  C->>A: POST /login {username,password,org?}
  A->>K: POST /realms/{org|triplesale}/protocol/openid-connect/token (password grant, scope triplesale-identity)
  K->>S: LOWER(username) lookup + bcrypt/plaintext check
  S-->>K: user + role L0x + attr userId
  K-->>A: access JWT + refresh JWT + expires_in
  A->>R: SET optoken:access:<a> claims (TTL=expires_in)
  A->>R: SET optoken:refresh:<r> {kc,sid,org,consumed=false}
  A->>R: SADD optoken:sess:<sid> + EXPIRE
  A-->>C: {access_token:a, refresh_token:r, expires_in, requires_org_selection}
  Note over C,A: system user + ไม่ระบุ org -> requires_org_selection=true
  C->>A: POST /select-org (Bearer a) {org:"<ggwbranch.id>"}
  A->>R: GET access a, SET access a2 (claims+org) , SADD sess
  A-->>C: {access_token:a2, expires_in}
```

```mermaid
sequenceDiagram
  autonumber
  participant C as client
  participant A as auth
  participant K as Keycloak
  participant R as Redis
  C->>A: POST /refresh {refresh_token:r}
  A->>R: GET optoken:refresh:r
  alt ไม่พบ
    A-->>C: 401 refresh_token ใช้ไม่ได้
  else consumed=true (ใช้ซ้ำ)
    A->>R: DEL ทุก key ใน optoken:sess:<sid>
    A-->>C: 401 ตรวจพบการใช้ refresh token ซ้ำ
  else ยังไม่ใช้
    A->>R: SET consumed=true (TTL เดิม)
    A->>K: refresh_token grant (realm=org เดิม)
    K-->>A: JWT ใหม่
    A->>R: access/refresh ใหม่ใน sid เดิม
    A-->>C: token คู่ใหม่
  end
  C->>A: POST /logout {access_token}
  A->>R: DEL ทั้ง session
  A-->>C: 200 detail
```

---

## 3. Keycloak · SPI · การตั้ง realm

### 3.1 realm ต้นแบบ (`auth/keycloak/realm-triplesale.json`)
- realm `triplesale` · `sslRequired: none` · `accessTokenLifespan: 3600` (`:9`)
- realm role `L01`–`L05` พร้อมคำอธิบาย (`:15-19`)
- client `triplesale-web` (`:36`): public (`:39`) · standard flow · direct access grants (`:41`) · redirectUris localhost (`:42`) · webOrigins `*` (`:43`) · default client scope `triplesale-identity`
- client `triplesale-service` (`:50`): confidential (`:54`) · ไม่เปิด direct grants (`:56`) · มี secret (ไม่คัดลอก) · ใช้ใน postman เพื่อ introspect ตรงกับ Keycloak เท่านั้น
- client scope `triplesale-identity` (`:63`) mapper: realm roles → `realm_access.roles` (`:76`) · `username`→`preferred_username` (`:89-90`) · `email` (`:102`) · `firstName`→`given_name` (`:115`) · `lastName`→`family_name` (`:128`) · attr `branchId` (`:141`) · `teamId` (`:154`) · `employeeCode` (`:167`) · audience `triplesale-service` (`:180`)
- มีผู้ใช้ตัวอย่าง dev 5 คน (L01–L05) — ข้อมูลสมมติ ไม่ใช้ในระบบจริง

### 3.2 User Storage SPI (`SPI/`)
- Factory id `ggwemployee-storage` (`SPI/EmployeeUserStorageProviderFactory.java`)
- หา user: `SELECT username, enabled, level, user_id FROM ms_authentication WHERE LOWER(username) = LOWER(?)` (`SPI/EmployeeUserStorageProvider.java:50`) · `user_id` = `backoffice.users.id` → attribute `userId` (`:59-60`)
- ตรวจรหัส: `SELECT password FROM ms_authentication WHERE LOWER(username)=LOWER(?) AND enabled = true` (`:92`) · ขึ้นต้น `$2` → `BCrypt.checkpw` (`:101-103`) · ไม่งั้นเทียบข้อความตรง ๆ (plaintext เดิมจาก `backoffice.users.user_pass`) (`:108`)
- รองรับเฉพาะ credential แบบ password (`:78`) · หา user ด้วย email ไม่ได้ (คืน null)
- JDBC: ค่าจาก component config `jdbcUrl` / `dbUser` / `dbPassword` ไม่มี → env `APPDB_JDBC_URL` / `APPDB_DB_USER` / `APPDB_DB_PASSWORD` (`:121-123`)
- `EmployeeUser`: role = realm role ชื่อเดียวกับ `level` ตัวใหญ่ · email สังเคราะห์ `<username>@ms-auth.local` (verified) · attribute `userId`
- `PositionMapping` (EXEC→L01, REGION→L02, MANAGER→L03, SALES→L04, SOCIAL→L05) **ไม่ถูกเรียกใช้** (โค้ดค้างจาก PoC)
- ตาราง `ms_authentication` (จาก seed SQL ใน `auth/deploy`): `id`, `username`, `password`, `enabled` (default true), `level` (nullable), `user_id` (nullable) · schema ระบุผ่าน `currentSchema` ใน jdbcUrl

### 3.3 provision realm ต่อบริษัท (`auth/deploy/provision-orgs.ps1`)
ต่อ 1 realm:
1. สร้าง realm · `accessTokenLifespan = ssoSessionIdleTimeout = ssoSessionMaxLifespan = 86400`
2. user profile `unmanagedAttributePolicy = ENABLED`
3. role L01–L05
4. client scope `triplesale-identity` + mapper ชุดเดียวกับ 3.1 + **`userId` (jsonType long)**
5. client `triplesale-web` public · redirectUris `*`
6. federation component ชื่อ `ms-auth-federation` providerId `ggwemployee-storage` · jdbcUrl ใส่ `?currentSchema=<schema>`
- รายการ org ในสคริปต์: `triplesale`/`authorization`, `acme`, `globex`, `1004400123`/`authorization` (ทดสอบ) · env dev/uat/local
- `auth/deploy/dist/*`: docker-compose Keycloak `start-dev --import-realm` + Postgres 16 · Dockerfile (temurin 21, KC 26.0.8, ฝัง SPI jar + realm) · `post-deploy-federation.sh` (kcadm สร้าง component) · `gen-env-from-vault.sh` (Vault path `authen/data/triplesale-auth`)
- postman `AddOrg`: ขั้น 0–12 เพิ่ม org ผ่าน Keycloak admin API

### 3.4 ผลของการตั้งค่าต่อพฤติกรรม
- realm ชื่อตัวเลข (= `ggwbranch.id`) → claim `org` เป็นตัวเลข → sm รู้บริษัททันที
- realm ชื่อไม่ใช่ตัวเลข (`triplesale`, `acme`, `globex`) → `org` ไม่ใช่ตัวเลข → `JwtTokenService` ไม่ตั้ง `branchId` → sm ใช้รายการบริษัทของพนักงานแทน (ส่วน 4.2)
- อายุ token: realm JSON 3600 วินาที แต่ realm ที่ provision 86400 วินาที (1 วัน) **(ยังไม่ยืนยันค่าที่ใช้จริงบน UAT/PRD)**

---

## 4. triplesale-common (ใช้ใน sm)

### 4.1 อ่านตัวตนจาก token (`COMMON/security/JwtTokenService.java`)
- `getUserDetail(token)` (`:68`): ตัด `Bearer ` · `JwtTokenCodec.isOpaque` = จำนวนจุด ≠ 2 (`:74`)
  - opaque → `OpaqueTokenReader.lookupAccess` ไม่พบ → `UnauthorizedException("token หมดอายุหรือใช้ไม่ได้ กรุณา login ใหม่")` (`:75-77`)
  - `userName` = `username` → `preferred_username` → `sub` (`:81`)
  - `userId` = claim `userId` แปลง long · ไม่มี = 0 + log warn (`:83-90`)
  - `branchId` = `Long(org)` เฉพาะเมื่อ `org` เป็นตัวเลข (`:96`)
  - JWT (3 ส่วน) → ตรวจลายเซ็น RS256 ด้วย public key · claim `UserID` / `UserName` (`:26-27`, `:108-109`) · JWT ที่ออกเองอายุ 24 ชม. (`:34`, `:55`) — ใช้ระหว่าง service **(ยังไม่ยืนยันว่ายังมีใครเรียกด้วย JWT)**
- `OpaqueTokenReader` / `OpaqueTokenKeys` = ฝั่งอ่าน key `optoken:access:` ชุดเดียวกับ auth (อ่านอย่างเดียว + ttl + touchAccess ที่ sm ไม่เรียก)

### 4.2 บริษัทที่เลือก (`COMMON/security/BranchContextFilter.java` + `BranchContext.java`)
- `BranchContext`: ThreadLocal 3 ตัว (บริษัทปัจจุบัน · เป็น system caller · ต้องเลือกบริษัทก่อน) · ค่า default = `0` (`COMMON_GGWBRANCH_ID` = ข้อมูลกลาง) · `allows(row)` = row 0 หรือ = บริษัทปัจจุบัน
- filter ทำงานทุก request (sm ลงทะเบียน `/*` ลำดับสูงสุด `SM/config/WebMvcConfig.java`) · ล้างค่าใน `finally` (`:73`)
- ตัดสิน (`resolve`, `:85-146`):

| กรณี | ผล |
|---|---|
| ไม่มี header `Authorization` | ไม่ตั้ง = บริษัท 0 (`:86-88`) |
| user ระบบ (`s000`/`service`) + `org` เป็นตัวเลข | ใช้ `org` (`:98-104`) — **ไม่ตรวจว่ามีบริษัทนี้จริง** |
| user ระบบ + ไม่มี `org` ตัวเลข | บริษัทที่เลือกได้ (`pickableBranchIds`) มี 1 → ใช้เลย · ไม่งั้น "ต้องเลือก" (`:106-112`) |
| user ทั่วไป มีบริษัท > 1 | `org` ต้องอยู่ในรายการของตัวเอง → ใช้ · ไม่งั้น "ต้องเลือก" (`:126-134`) |
| user ทั่วไป มีบริษัท = 1 | ใช้บริษัทนั้น · **เมิน `org`** (`:138-140`) |
| user ทั่วไป ไม่มีบริษัท | ไม่ตั้ง = บริษัท 0 |
| อ่าน token ไม่ได้ | กลืน exception (log debug) = บริษัท 0 (`:142-144`) |

- "ต้องเลือก" + path ไม่ใช่ pre-select → ตอบ **409** ทันที body
  `{"status":409,"error":"SELECT_ORG_REQUIRED","message":"กรุณาเลือกบริษัทก่อนใช้งาน"}` (`:63-69`)
- path ที่ผ่านได้ก่อนเลือก (ใช้ `contains`): `/master-data/branches`, `/api/v1/me`, `/api/v1/auth` (`:80-82`)
- รายการบริษัท (sm `SM/service/impl/PermissionContextProviderImpl.java`):
  - `selectableBranchIds(u)` = `EmployeeRepository.findGgwBranchIdsByUserName` จาก `employeeemployeetradingbranchitem t JOIN employeeemployee e` (`t.ggwbranchid <> 0`, เรียงตาม id) · cache Redis `triplesale:permission-context:branches:<u>` 5 นาที
  - `pickableBranchIds(u)` = user ระบบที่มี trading branch 0 → ทุกบริษัท `SELECT id FROM ggwbranch WHERE usagestatus='release' AND removestatus <> 'remove' ORDER BY code` · อื่น ๆ = `selectable` · cache `...:pickable:<u>`

### 4.3 กรองบริษัทใน SQL (`COMMON/security/BranchScope.java`)
- parameter ชื่อ `permBranch` · fragment ` AND <alias>.ggwbranchid = <branch> ` · มี `sqlExact` และแบบ JPA (`ggwBranchId`) · `allows` = เท่ากับบริษัทปัจจุบันเท่านั้น
- sm มี `SM/security/BranchTenantResolver.java` (Hibernate tenant = `BranchContext.get()`) แต่**ไม่มี entity ไหนใช้ `@TenantId`** → ไม่มีผล
- `SM/security/BranchResolver.require()`: ไม่พบบริษัท → `ValidatorException` "ไม่พบบริษัทของผู้ใช้ที่ login (ggwbranchid:..)" · บริษัทปิด → "บริษัทนี้ปิดใช้งานแล้ว: code (name)"

### 4.4 หา permission code (`COMMON/service/impl/AccessControlCoreImpl.java`)
- `getPermissionCodes(user, branchId)`:
  - user ว่าง หรือ (ไม่ใช่ user ระบบ และ `branchId <= 0`) → ว่าง (`:60`, `:71`)
  - user ระบบ → `SELECT code FROM permission` (ทุกตัวในตาราง permission) (`:107-108`)
  - user ทั่วไป (`:110-116`):
    ```sql
    SELECT DISTINCT rp.permission_code
    FROM backoffice.employeeemployee e
    JOIN backoffice.employeeemployeesubpositionitem sp ON sp.employeeid = e.id
    JOIN backoffice.positionposition pp ON pp.id = sp.positionid AND pp.ggwbranchid = ?
    JOIN backoffice.positionpositionrolepositionitem pr ON pr.positionid = pp.id
    JOIN role_permission rp ON rp.role_code = pr.rolepositionname
    WHERE e.username = ? AND e.removestatus <> 'remove'
    ```
    (ชื่อตารางจาก `COMMON/constant/RbacTables.java`)
- `getRoles(user, branchId)` = `SELECT DISTINCT pr.rolepositionname` ด้วย JOIN เดียวกัน · user ระบบ = `SELECT DISTINCT role_code FROM role_permission` (`:124-132`)
- cache key `codes:<branch>:<user>` / `roles:<branch>:<user>` (`:99`, `:103`) ใน cache `permission-codes` (Redis 10 นาที · prefix `triplesale:permission-codes:`)
- `evict(user, branchIds)` ลบ key ของบริษัท 0 + ทุกบริษัทในรายการ + key แบบเก่า (`:78-95`)
- ทางเชื่อม: **employee → ตำแหน่งย่อย (sub position) → ตำแหน่ง (ของบริษัทที่เลือก) → role (ชื่อ) → permission code** · role ไม่มีตารางของตัวเอง เป็นแค่ชื่อใน `role_permission.role_code`

### 4.5 interceptor (`COMMON/security/PermissionInterceptor.java`, `RequirePermission.java`, `PermissionEnforcer.java`)
- `@RequirePermission("<code>")` บน method · ไม่มี annotation = ผ่าน
- มี → `PermissionEnforcer.enforce(Authorization header, code)` (sm ทำใน `AccessControlServiceImpl.enforceFromToken`, ส่วน 5.3)
- `PermissionContextProvider` (interface) มี `selectableBranchIds` / `pickableBranchIds` default ว่าง

### 4.6 exception กลาง (`COMMON/exception/`)
`UnauthorizedException` → 401 · `ForbiddenException` → 403 · `DataNotFoundException` → 404 · `ValidatorException` → 400 (แปลงใน `SM/exception/GlobalExceptionHandler.java`)

---

## 5. triplesale-sm (`/triplesale-service`) — ด่านของ API ธุรกิจ

### 5.1 ค่าตั้งที่เกี่ยวกับตัวตน (`SMRES/application.yml`)

| property | ค่า | ผล |
|---|---|---|
| `server.servlet.context-path` | `/triplesale-service` | |
| `server.port` | `${SERVER_PORT:3300}` | |
| `auth.require-token` | `${AUTH_REQUIRE_TOKEN:true}` | ปิด = `/master-data/**` ไม่มี token ก็ผ่าน (log WARN) |
| `permission.enforce` | `${PERMISSION_ENFORCE:true}` · **default ในโค้ด = false** (`SM/service/impl/AccessControlServiceImpl.java:39`) | ปิด = ไม่มีสิทธิ์ก็ผ่าน (log WARN "[enforce off] would DENY") |
| `spring.cache.type` | `redis` · prefix `triplesale:` | TTL: `permission-codes` 10 นาที · `permission-context` 5 นาที · `config-param` 1 วัน · `prospect-quick-view` 60 วิ · อื่น 60 วิ (`SM/config/RedisCacheConfig.java`) |
| `key-path.pubkeypath` / `key-path.prikeypath` | path ไฟล์ key (ไม่คัดลอกค่า) | ใช้ตรวจ JWT แบบ self-issued |
| Vault `jwt_issuer` / `jwt_audience` | Hazelcast map ก่อน แล้ว Vault `authen/data/apikeysecret` | `SM/config/AuthClientConfig.java` |
| `crm.accessors.branch-audit` | – | เกี่ยวกับ `POST /leads/{id}/accessors` (ยังไม่ยืนยันรายละเอียด) |
| LocaleResolver | `Accept-Language` · default ENGLISH · `messages_en/th.properties` | ข้อความ error ส่วนใหญ่ในโค้ดเป็นไทยฝัง (ไม่ผ่าน messages) |

### 5.2 ลำดับด่านต่อ request

| ลำดับ | ตัว | ใช้กับ | ทำอะไร | อ้าง |
|---|---|---|---|---|
| 0 | Spring Security | ทุก path | **permitAll ทั้งหมด** · ปิด CSRF · ปิด frameOptions | `SM/config/SecurityConfig.java` |
| 1 | `BranchContextFilter` | `/*` (HIGHEST_PRECEDENCE) | หาบริษัท · 409 `SELECT_ORG_REQUIRED` | `SM/config/WebMvcConfig.java:53-54` · ส่วน 4.2 |
| 2 | `AuthenticationInterceptor` (order 0) | `/api/v1/master-data/**` เท่านั้น | ไม่มี token / token เสีย → 401 "ต้องเข้าสู่ระบบก่อนใช้งาน" | `WebMvcConfig.java:36-38` · `SM/config/AuthenticationInterceptor.java:63-64` |
| 3 | `PermissionInterceptor` (order 1) | `/api/**` | มี `@RequirePermission` → ตรวจ code | `WebMvcConfig.java:39-41` |
| 4 | ใน service | แล้วแต่ endpoint | อ่าน token อีกครั้ง (401) · R1–R9 · ผู้รับผิดชอบ · `_Sup` · `isSystemUser` | ส่วน 5.5–5.6 |

```mermaid
sequenceDiagram
  autonumber
  participant C as crm / client
  participant F as BranchContextFilter
  participant AI as AuthenticationInterceptor
  participant PI as PermissionInterceptor
  participant CT as Controller/Service
  participant R as Redis
  participant DB as PostgreSQL
  C->>F: request + Authorization: Bearer <opaque>
  F->>R: GET optoken:access:<ref>
  F->>DB: บริษัทของ user (cache 5 นาที)
  alt ต้องเลือกบริษัท และ path ไม่ใช่ pre-select
    F-->>C: 409 SELECT_ORG_REQUIRED
  end
  F->>AI: (เฉพาะ /api/v1/master-data/**)
  alt ไม่มี/เสีย token และ auth.require-token=true
    AI-->>C: 401 ต้องเข้าสู่ระบบก่อนใช้งาน
  end
  AI->>PI: /api/**
  alt มี @RequirePermission(code)
    PI->>DB: permission codes ของ (user, บริษัท) (cache 10 นาที)
    alt ไม่มี code และ permission.enforce=true
      PI-->>C: 403 ไม่มีสิทธิ์ใช้งาน (code)
    end
  end
  PI->>CT: ทำงาน
  CT->>DB: SQL + BranchScope + R1–R9 / _Sup
  CT-->>C: ApiResponse
```

### 5.3 ตรวจ permission (`SM/service/impl/AccessControlServiceImpl.java`)
- `getPermissionCodes(u)` = `AccessControlCore.getPermissionCodes(u, BranchContext.get())` (`:47-48`) → ใช้บริษัทที่เลือกเสมอ
- `getRoles(u)` = role ของบริษัทที่เลือก (`:53`)
- `enforceFromToken(auth, code)` (`:58-70`):
  1. หา username จาก token · **อ่านไม่ได้ = "" (กลืน exception)**
  2. user ระบบ → ผ่าน (`:60`)
  3. มี code → ผ่าน (`:63`)
  4. `permission.enforce = false` → log WARN แล้วผ่าน (`:67`)
  5. ไม่งั้น `ForbiddenException("ไม่มีสิทธิ์ใช้งาน (<code>)")` → **403** (`:70`)
- ผล: endpoint ที่มี `@RequirePermission` + token เสีย → ได้ **403 ไม่ใช่ 401** (ระบบใหม่ควรแยก 401)
- user ระบบได้ทุก code **ที่อยู่ในตาราง `permission`** แต่ `_Sup` ไม่อยู่ในตารางนั้น (ส่วน 6.3) — ไม่กระทบเพราะ gate `_Sup` ทุกจุดเช็ค `isSystemUser` ก่อน (ผ่าน `isLeadResponsible` / `isStepResponsible` ที่คืน true ให้ user ระบบ)

### 5.4 รูป response / error ของ sm
- สำเร็จ `{timestamp, status, message:"success"|"created", result, meta?}` · `timestamp` = `ISO_LOCAL_DATE_TIME` · null ไม่ส่ง (`SM/model/dto/ApiResponse.java:13-60`)
- error `{timestamp, status, message, error:{code:<int = status>, message:<detail>}}` (`SM/model/dto/ErrorDTO.java:6-11`) · ไม่มีรหัส error แบบตัวอักษร
- `SM/exception/GlobalExceptionHandler.java`:

| exception | status | อ้างบรรทัด |
|---|---|---|
| `UnauthorizedException` | 401 | `:29` |
| `ForbiddenException` | 403 | `:41` |
| `DuplicateProspectException` | 409 | `:53` |
| `JwtException` | 401 | `:67` |
| `ValidatorException` | 400 | `:78` |
| `DataNotFoundException` | 404 | `:89` |
| `MethodArgumentNotValidException` | 400 | `:100` |
| `AsyncRequestNotUsableException` | ไม่ตอบ (log WARN) | `:119` |
| `HttpMessageNotReadableException` | 400 "Malformed request body" | `:131` |
| `DataAccessException` SQLState 57014 | 503 | `:162` |
| `ServiceUnavailable` / `ErpUnavailable` | 503 | `:186`, `:198` |
| `ErpBadResponse` | 502 | `:210` |
| `Exception` อื่น | 500 | `:234` |
| `IllegalArgumentException` | 400 | `:244` |

- ไม่มี handler ของ `MissingRequestHeaderException` → endpoint ที่ `@RequestHeader("Authorization")` บังคับ แล้วไม่ส่ง header น่าจะได้ **500** (ตก `Exception`) **(ยังไม่ยืนยัน — ไม่ได้รัน)**
- 409 `SELECT_ORG_REQUIRED` ของ filter **คนละรูป** กับ ApiResponse (`{"status":409,"error":"SELECT_ORG_REQUIRED","message":"..."}` ไม่มี timestamp)

### 5.5 endpoint ด้านตัวตน / admin ใน sm

#### `GET /triplesale-service/api/v1/auth/user-detail`
- `SM/controller/AuthenController.java:28` · header `Authorization` บังคับ (`:30`) · `@CrossOrigin(origins="*")`
- ไม่มี `@RequirePermission` · ผ่าน filter ได้ก่อนเลือกบริษัท (`/api/v1/auth` เป็น pre-select)
- ขั้นตอน (`SM/service/impl/TokenManagerServiceImpl.java:91-180`):
  1. `getUserDetailByToken` (`:57-68`): token หมด → 401 "token หมดอายุ กรุณา login ใหม่" · JWT ผิด → 401 "token ไม่ถูกต้อง" · opaque ไม่พบ → 401 "token หมดอายุหรือใช้ไม่ได้ กรุณา login ใหม่"
  2. `SELECT name, email, mobile, internalphone, defaultlang FROM users WHERE user_name = ? LIMIT 1` (`:102-103`) — ล้ม = log WARN ทำต่อ
  3. ```sql
     SELECT e.id, e.code, e.name, e.first_name_th, e.last_name_th, e.first_name_en, e.last_name_en,
            e.email, e.phone_number, b.code AS ggwbranchcode, b.name AS ggwbranchname
     FROM employeeemployee e LEFT JOIN ggwbranch b ON b.id = :selectedBranch
     WHERE e.username = ? AND e.removestatus <> 'remove' ORDER BY e.id LIMIT 1
     ``` (`:125-131`) · `selectedBranch` = `BranchContext.get()`
  4. ช่องว่างใน users → เติมจาก employee (`name`, `email`, `phone_number`)
  5. preference: `user_preference` > `users.defaultlang` (เฉพาะ lang) > ค่าเริ่ม `th` / `light` / `M` (`:31-33`)
- response `result` (`UserProfileResDTO`):
  ```json
  { "userId": 0, "userName": "",
    "profile": {"name": "", "firstName": "", "lastName": "", "firstNameEn": "", "lastNameEn": ""},
    "contact": {"email": "", "mobile": "", "internalPhone": ""},
    "employee": {"id": 0, "code": "", "branch": {"id": 0, "code": "", "name": ""}},
    "preference": {"lang": "th", "theme": "light", "fontSize": "M"} }
  ```
- ข้อสังเกต: ข้อความไม่พบใช้ `""` ไม่ใช่ null · `employee.branch.id` = บริษัทที่เลือก (0 ถ้ายังไม่เลือก)

#### `GET /triplesale-service/api/v1/me/branches`
- `SM/controller/MeController.java:41` · header บังคับ (`:43`) · pre-select path
- `pickableBranchIds(userName)` (ส่วน 4.2) → `MasterReadServiceImpl.getBranchesByIds` (`SM/service/impl/MasterReadServiceImpl.java:448`) = `findAllById` (**ไม่กรอง usagestatus**) → `[{id, code, name, nameTh}]` (`:50`)
- ใช้เป็นรายการให้เลือกบริษัทหลัง login (ส่วน 7)

#### `GET /triplesale-service/api/v1/me/roles`
- `MeController.java:58` · header บังคับ (`:60`) · คืน `Set<String>` ชื่อ role ของบริษัทที่เลือก (`:63`) · user ระบบ = ทุก role ใน `role_permission`

#### `PATCH /triplesale-service/api/v1/me/preference`
- `MeController.java:70` · header บังคับ · body `UserPreferenceReqDTO {lang, theme, fontSize}` ทุกช่องไม่บังคับ
- `userId` จาก token (ไม่มี = 0) (`:76`)
- `SM/service/impl/UserPreferenceServiceImpl.java:56-97`:
  - username ว่าง → 400 "ไม่พบผู้ใช้ (username ว่าง) — แก้การตั้งค่าไม่ได้" (`:58`)
  - ตัดช่องว่าง · ว่าง = null (ไม่เปลี่ยน) (`:97`)
  - ค่าที่ยอม (ตัวพิมพ์ตรง): `lang` ∈ {`th`,`en`} · `theme` ∈ {`light`,`dark`} · `fontSize` ∈ {`S`,`M`,`L`} (`:24-26`) · ผิด → 400 "<field> ต้องเป็นค่าใน [..] (ได้รับ: ..)" (`:91`)
  - `INSERT ... ON CONFLICT (username) DO UPDATE SET lang = COALESCE(EXCLUDED.lang, เดิม), ...` (`:70-77`)
  - คืนค่าที่มีผล (เติมค่าเริ่ม)
- ตาราง `backoffice.user_preference` (`SMMIG/20260729_user_preference.sql`): `username` varchar(150) PK · `user_id` bigint · `lang` varchar(10) · `theme` varchar(20) · `font_size` varchar(5) · `created_at` · `updated_at`

#### `GET /triplesale-service/api/v1/master-data/branches`
- `SM/controller/MasterController.java:181` · header บังคับ · ผ่าน `AuthenticationInterceptor` · pre-select path
- `MasterReadServiceImpl.getBranches` (`:418-445`): `SELECT b.id, b.code, b.name FROM ggwbranch b WHERE b.usagestatus='release' AND b.removestatus <> 'remove'` + (ไม่ใช่ user ระบบ) `EXISTS employeeemployeetradingbranchitem ของ username` · `ORDER BY b.code`
- ต่างจาก `/me/branches`: อันนี้กรอง `release` · user ระบบเห็นทุกบริษัท

#### `POST /triplesale-service/api/v1/admin/permissions/refresh?username=`
- `SM/controller/PermissionAdminController.java:30` · header บังคับ (`:32`) · query `username` บังคับ (`:33`)
- `AccessControlServiceImpl.refreshPermissionCache` (`:74-86`): ผู้เรียกไม่ใช่ user ระบบ → 403 "เฉพาะ system user (s000/service) เท่านั้นที่ล้าง cache ได้" · username ว่าง → 400 "ต้องระบุ username" · ลบ cache codes/roles ทุกบริษัทของ user + key `triplesale:permission-context:branches:<u>` และ `...:pickable:<u>` (`:90-93`)
- response `result` = `"evicted permission cache: <u>"`
- ใช้หลังแก้ตำแหน่ง/role ของพนักงาน (ไม่งั้นรอ TTL 10 นาที)

#### `POST /triplesale-service/api/v1/admin/config/refresh`
- `SM/controller/ConfigAdminController.java:32` · header **ไม่บังคับ** (`:34`)
- `SM/service/impl/ConfigServiceImpl.java:50-61`: ไม่มี header → 401 "ต้องเข้าสู่ระบบก่อนใช้งาน" · token เสีย → 401 · ไม่ใช่ user ระบบ → 403 "เฉพาะ system user (s000/service) เท่านั้นที่ล้าง config cache ได้" · ล้าง cache `config-param` ทั้งหมด (`:58`) · คืน `"config cache refreshed"`

#### `POST /triplesale-service/api/v1/admin/reference-cascade/audit` · `/refresh`
- `SM/controller/ReferenceCascadeAdminController.java:38` (query `master` ไม่บังคับ · `apply` default false) · `:51`
- `SM/service/reference/ReferenceCascadeAdminService.java:75-80` `requireSystemUser`: ไม่ใช่ user ระบบ → 403 "เฉพาะ system user (s000/service) เท่านั้นที่<การกระทำ>ได้" · เนื้องานอยู่นอกขอบเขตไฟล์นี้ (ดู 13/19)

### 5.6 การมองเห็น lead (R1–R9) — `SM/util/PermissionUtil.java`

"ฉัน" = แถว `employeeemployee` ที่ `username` = ผู้ login และ `removestatus <> 'remove'` (อาจหลายแถว) (`:173-174`)

เห็น lead ใบหนึ่งได้ เมื่อข้อใดข้อหนึ่งจริง (`visibleExists`, `:170-252`):

| ข้อ | เงื่อนไข | ตาราง |
|---|---|---|
| R1 | `lead.employeeid` = ฉัน (ผู้รับผิดชอบหลัก) | `lead` |
| R1b | เป็นผู้รับผิดชอบร่วม `leadresponsibleitem.res_employeeid` | `leadresponsibleitem` |
| R2 | เป็นผู้รับผิดชอบขั้นงาน (workflow step) ที่ยัง active: `status IN ('wait','wait_rework')` และไม่ถูกลบ (`:200`) | workflow step (`flow_refdocno = lead.txno`, `flow_refdoctype = lead.txtype`) |
| R3 | `lead.assign_toid` = saleperson ที่ `employeeid` = ฉัน | `saleperson` |
| R4 | ได้สิทธิ์ตรง `lead_employee_access.employee_id` = ฉัน และ `revoked_flag='N'` (`:213`) | `lead_employee_access` |
| R4b | เป็นหัวหน้า: ตำแหน่งฉันเป็น ancestor (`depth > 0`) ของตำแหน่งที่ได้สิทธิ์ใน R4 (`:222-223`) | `position_closure` |
| R5 | เป็นคนทำแทน (cover-for) ของ `lead.employeeid` หรือของผู้รับผิดชอบร่วม และวันนี้อยู่ใน `valid_from..valid_to` (รวมปลาย) (`:233`) | `employeeemployeecoverforitem` |
| R6 | `lead.employeeid = 0` (ยังไม่มีผู้รับผิดชอบ → ทุกคนในบริษัทเห็น) (`:247`) | |
| R9 | lead อยู่บริษัทที่เลือก และฉันมีตำแหน่ง**ของบริษัทนั้น**ที่ผูก role ซึ่งมี code `Customer_Support_Lead_All_View_Only` (`:71`, `:86-97`) — เห็นอย่างเดียว | `positionposition` … `role_permission` |

- กติกาเดียวกันมีอีกรูปแบบ UNION (`visibleLeadIds`, `:292-358`) สำหรับหน้า list · คอมเมนต์ในโค้ดเตือนให้แก้คู่กัน (`:167`, `:265`)
- `appendEmployeeScope` (`:388-396`) / `employeeScope` (`:411-420`): user ระบบ หรือมี R9 → กรองแค่บริษัท (`BranchScope`) · ไม่งั้น `lead.id IN (visible set)` + บริษัท
- `holdsLeadAllView` (`:127-150`) ยิง SQL ตรง (ไม่ผ่าน cache) · จำผลต่อ request · SQL ล้ม → false
- `isLeadVisibleTo(pg, u, leadId)` (`:439-452`): user ระบบ = true · ไม่งั้น `EXISTS(lead ll WHERE ll.id=? AND visibleExists AND บริษัท)`
- การให้สิทธิ์ (R4) — INSERT `lead_employee_access (lead_id, position_id, employee_id, first_granted_at, last_granted_at, revoked_flag='N')` ทุกตำแหน่งของพนักงาน · ซ้ำ = อัปเดต `last_granted_at` และ `revoked_flag='N'`:
  - `grantLeadAccess(pg, leadId, empId)` (`:467-479`)
  - `grantLeadAccessForBranch(npj, leadId, empIds, branchId)` เฉพาะตำแหน่งของบริษัทนั้น (`:489-506`)
  - `grantLeadAccessAllResponsible(pg, leadId)` ทุกผู้รับผิดชอบร่วม (`:518-537`)
- ไม่พบโค้ดที่ตั้ง `revoked_flag` เป็นค่าอื่นนอกจาก `'N'` ทั้ง repo sm (ส่วน 11 ข้อ 10)

จุดที่ใช้กติกาการมองเห็น (จากการค้นในโค้ด):

| ใช้ที่ | รูป | อ้าง |
|---|---|---|
| Dashboard | `appendEmployeeScope` | `SM/repository/postgres/DashboardRepository.java:45` |
| Sales stats / schedule / schedule-date | scope | `SM/repository/postgres/SalesRepository.java:41`, `:129`, `:179`, `:234` |
| Contact activity ใบเดียว | `isLeadVisibleTo` → ไม่เห็น = 404 | `SM/service/impl/ContactActivityReadServiceImpl.java:229` |
| Contact activity สรุปสถานะ / list | scope | `ContactActivityReadServiceImpl.java:436`, `:609` |
| Lead list (ค้นหา) | `appendEmployeeScope` | `LeadReadServiceImpl.java:1750` |
| Lead สรุปขั้นงาน | scope | `LeadReadServiceImpl.java:1193` |
| Lead ปุ่มที่ทำได้ (`permissions`) | `canAddContactActivity` + `_Sup` | `LeadReadServiceImpl.java:497-503` |
| Schedule สร้าง / list | gate + scope | `ScheduleServiceImpl.java:303`, `:339`, `:461` |
| Lead เขียน (ส่วน 5.7) | gate | `LeadWriteServiceImpl.java` หลายจุด |
| ให้สิทธิ์ R4 | grant | `LeadWriteServiceImpl.java:711`, `:752`, `:826`, `:905`, `:2161`, `:2210`, `:3269`, `:3604` (createLead) |

### 5.7 ด่าน "ผู้รับผิดชอบ หรือ หัวหน้า (`_Sup`)"
นอกจาก `@RequirePermission` แล้ว การกระทำกับ lead ใบหนึ่งต้องผ่านด่านระดับใบ:
- `isLeadResponsible(u, leadId, leadEmpId)` (`PermissionUtil.java:662-696`): user ระบบ · เป็น `lead.employeeid` · ทำแทนเขา · หรือเป็น/ทำแทนผู้รับผิดชอบร่วม
- `isStepResponsible(u, stepEmpId)` (`:634-660`): user ระบบ · เป็นผู้รับผิดชอบขั้นงานปัจจุบัน · หรือทำแทนเขา (ใช้กับ lead แบบ workflow)
- `canAddContactActivity(...)` (`:568-600`): user ระบบ · เป็น `lead.employeeid` · หรือ (ตัวเอง/ทำแทน) เป็น: ผู้รับผิดชอบร่วม · เคย/เป็นผู้รับผิดชอบขั้นงานใดก็ได้ · พนักงานขายของ lead · เคยถูกมอบหมายใน `leadactivitystatusitem.assign_toid`

| การกระทำ | ด่านหลัก | ไม่ผ่าน → ถ้ามี code นี้ผ่านได้ | ไม่ผ่านทั้งคู่ | อ้าง |
|---|---|---|---|---|
| เพิ่มนัด/งาน (WF lead) | `isStepResponsible` | ต้อง**เห็น** lead ก่อน แล้วมี `CRM_Schedule_Create_Sup` | 400 (ValidatorException) "ไม่มีสิทธิ์เข้าถึงงานนี้…" / "คุณไม่ใช่ผู้รับผิดชอบขั้นตอนปัจจุบัน…" | `LeadWriteServiceImpl.java:356-372` |
| เพิ่มนัด/งาน (non-WF) | `isLeadResponsible` | เห็น + `CRM_Schedule_Create_Sup` | 400 | `:393-406` |
| สร้างนัดจาก `/schedules` | เหมือนกัน | `CRM_Schedule_Create_Sup` | 400 | `ScheduleServiceImpl.java:310`, `:346` |
| ปิดการขาย lead | `isLeadResponsible` | `CRM_Lead_Close_Sup` | 403 "ไม่มีสิทธิ์ปิดการขาย Lead นี้" | `LeadWriteServiceImpl.java:481-488` |
| ปิดขั้นงาน | `isStepResponsible` | `CRM_Lead_WorkflowStep_Close_Sup` | 403 "ไม่มีสิทธิ์ปิดขั้นตอนนี้" | `:589-596` |
| เพิ่มผู้เข้าถึง (accessors) | ยังไม่มีผู้รับผิดชอบเลย หรือ `isLeadResponsible` | `CRM_Lead_Assign_Sup` | 403 "ไม่มีสิทธิ์เพิ่มผู้มีสิทธิ์เข้าถึง Lead นี้" | `:675-684` |
| มอบหมายผู้รับผิดชอบ | ยังไม่มีผู้รับผิดชอบ หรือ `isLeadResponsible` | `CRM_Lead_Assign_Sup` | 403 "ไม่มีสิทธิ์มอบหมายผู้รับผิดชอบ Lead นี้" | `:862-872` |
| แก้วันบันทึกการติดต่อ | `canAddContactActivity` | เห็น (ไม่เห็น = **404** "ไม่พบ lead") แล้วมี `CRM_ContactActivity_Create_Sup` | 403 | `:1437-1449` |
| เพิ่มการติดต่อ | `canAddContactActivity` | เห็น + `CRM_ContactActivity_Create_Sup` | 400 | `:1750-1766` |
| ส่งต่อ (WF) | `isStepResponsible` (ขั้นปัจจุบันต้องมีผู้รับผิดชอบ ไม่งั้น 400) | `CRM_Lead_Assign_Sup` | 403 "ไม่มีสิทธิ์โอนสิทธิ์ Lead นี้" | `:1955-1966` |
| ส่งกลับแก้ไข | `isStepResponsible` | `CRM_Lead_WorkflowStep_Rework_Sup` | 403 "ไม่มีสิทธิ์ส่งขั้นตอนนี้ย้อนกลับ" | `:2430-2437` |
| ส่งต่อ (non-WF) | `isLeadResponsible` (ต้องมี `lead.employeeid` ไม่งั้น 400) | `CRM_Lead_Assign_Sup` | 403 "ไม่มีสิทธิ์โอนสิทธิ์ Lead นี้" | `:3182-3193` |
| ปุ่ม "เพิ่มการติดต่อ" ในรายละเอียด lead | `canAddContactActivity` | `CRM_ContactActivity_Create_Sup` | ปุ่มปิด | `LeadReadServiceImpl.java:497-503` |
| ดูประเภทการเคลื่อนไหวทั้งหมด | เงื่อนไขในเมธอด | `CRM_Lead_ActivityGroup_Admin` | เห็นเฉพาะของตัวเอง (ยังไม่ยืนยันรายละเอียด) | `MasterReadServiceImpl.java:743` |

- ข้อสังเกต: ด่าน `_Sup` ของปิดการขาย / ปิดขั้น / มอบหมาย / ส่งต่อ / ส่งกลับ **ไม่เช็คการมองเห็นก่อน** (ต่างจากนัด/การติดต่อ) → หัวหน้าที่มี `_Sup` ทำกับ lead ที่มองไม่เห็นได้ ถ้ารู้ id และ lead อยู่บริษัทเดียวกัน **(ยังไม่ยืนยันว่า query โหลด lead กรองบริษัท — ดู 11)**
- 400 / 403 / 404 ใช้ไม่สม่ำเสมอระหว่างการกระทำ · ระบบใหม่ควรใช้ 404 (มองไม่เห็น) และ 403 (เห็นแต่ทำไม่ได้)

---

## 6. triplesale-crm (BFF + JSF, context `/triplesale`)

path ในส่วนนี้: `CRM/` = `crm/src/java/` · `WEB/` = `crm/web/`

### 6.1 ค่าตั้ง (`config.properties` ในเครื่อง · อ่านผ่าน `PropertyFileConfig`)

| key | ใช้ที่ | ความหมาย |
|---|---|---|
| `triplesale.auth.base` | `CRM/com/ace/spring/servlet/login/LoginProxyServlet.java:81`, `:376-379` · `CRM/com/ace/utils/TriplesaleApi.java:39-46` | base URL ของ triplesale-auth (ไม่รวม context) |
| `triplesale.api.base` | `LoginProxyServlet.java:382-385` · `TriplesaleApi.java:31-33` | base URL ของ triplesale-service |
| `triplesale.api.branches.base` | `LoginProxyServlet.java:436-440` | base แยกเฉพาะ `/master-data/branches` (หลบบั๊ก gateway) · ว่าง = ใช้ `triplesale.api.base` |
| `triplesale.auth.org` | log ตอน start เท่านั้น (`:94`) | **ไม่ถูกใช้แล้ว** (`:261-263`) |
| `triplesale.page.guard.enabled` | `CRM/com/ace/spring/servlet/login/SessionTokenFilter.java:198-203` | `false` = ปิด page guard · ไม่ตั้ง = เปิด · อ่านใหม่ทุก request (แก้ไฟล์มีผลทันที) |
| `triplesale.report.<CODE>.jasper` | `TriplesaleApi.reportCodes()` (ผ่าน `CommonBean.getReportPermJson`) | ทะเบียนรหัสรายงาน → ใช้ประกอบชื่อสิทธิ์ `Report_<CODE>_View` |

ตัวเลขเวลา (hard-code):
- HTTP client: connect timeout 10 วิ (`LoginProxyServlet.java:83-85`) · login / select-org request timeout 30 วิ (`:271`, `:535`) · branches / user-detail / roles 20 วิ (`:447`, `:711`, `:798`)
- HTTP session ของ Tomcat: **180 นาที** (`WEB/WEB-INF/web.xml:80-84`)
- `ss_token_expires` = เวลาตอน login + `expires_in` × 1000 (ไม่มีค่า = 3600 วิ) (`LoginProxyServlet.java:664-665`)

### 6.2 Spring Security ของ crm (`CRM/applicationSecurity.xml`)
- `<http auto-config="true" request-matcher="ant">` (`:22`) · CSRF ปิด (`:167`)
- **permitAll เกือบทุกทาง**: `/login/**`, `/`, `/index.*`, `/login_proxy`, `/dashboard/**`, `/golddashboard/**`, `/goldapi/**`, `/board/**`, `/chat-api/**`, `/ai-api/**`, `/help-api/**`, `/socket.io/**`, `/docproxy`, `/api/**`, `/rvapi`, `/dashboardapi`, `/docattach`, `/rvreceipt`, `/rvreport`, `/report-pdf`, `/aitran`, `/aitran-api/**`, `/aihub/**`, **`/pages/**`**, static ทั้งหมด (`:24-158`)
- ⇒ Spring Security **ไม่ได้กันอะไรจริง** · ด่านจริงคือ `SessionTokenFilter` (6.4) + ด่านในแต่ละ servlet (6.6)
- `form-login` (`/login/` · success handler `CustomAuthenticationHandler` · fail `/login/index.face?auth=fail`) + `UserDetailsServiceImpl` = เส้นทาง login เก่าของ template O2O (6.9) (`:161-165`, `:189-204`)
- `logout` (`:170-171`): `invalidate-session="true"` · ลบ cookie `JSESSIONID`, `SPRING_SECURITY_REMEMBER_ME_COOKIE` · ไปหน้า `/index.face` · URL ค่าเริ่มของ Spring Security = `/logout`
- `web.xml`: `springSecurityFilterChain` `/*` (REQUEST, FORWARD) (`WEB/WEB-INF/web.xml:56-65`) · CorsFilter ถูก comment (`:22-53`) · JSF state เก็บฝั่ง client (`:97-100`)

### 6.3 Login 3 ขั้น — `POST /triplesale/login_proxy`
- servlet: `CRM/com/ace/spring/servlet/login/LoginProxyServlet.java:62` · หน้า: `WEB/index.xhtml` (`LOGIN_URL = "login_proxy"` `:409`)
- request: `Content-Type: application/json` body ตามขั้น · เลือกขั้นด้วยช่อง `action` (ไม่มี = `login`) (`:228-236`)
- token ของจริงอยู่ใน HTTP session ฝั่ง server เท่านั้น · **browser ไม่เคยเห็น token** (`:2-11`, `:366-373`)
- response ทุกขั้น: `{"responseCode":"COMPLETE"|"ORG_REQUIRED"|"ERROR", "failMessage"?, "username"?, "branches"?}`

#### ขั้น 1 `{username, password}`
| ขั้นตอน | รายละเอียด | อ้าง |
|---|---|---|
| ตรวจ | username (trim) หรือ password ว่าง → **400** `ERROR` "กรุณาระบุ Username และ Password" | `:238-249` |
| เรียก | `POST {auth.base}/triplesale-auth/api/v1/auth/login` header `Content-Type: application/json`, `Accept: application/json` body `{username, password}` · **ไม่ส่ง org** | `:253-275` |
| แกะผล | รองรับทั้ง `{result:{...}}` และ payload ชั้นบน (`unwrapResult`) | `:398-404` |
| สำเร็จ + `requires_org_selection=true` | เก็บ `ss_pending_token`, `ss_pending_username` ใน session → ตอบ `ORG_REQUIRED` + username | `:311-326` |
| สำเร็จ ปกติ | `finishLogin` → ตอบ `COMPLETE` + username | `:328-334` |
| ล้ม | status = ของ auth (0 → 502) · `failMessage`: มี "Invalid user credentials" หรือ 401 → "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" · ว่าง → "เข้าสู่ระบบไม่สำเร็จ (HTTP n)" · อื่น = ข้อความ `error` ของ auth | `:346-355` |
| ต่อไม่ได้ | **502** "เชื่อมต่อระบบยืนยันตัวตนไม่ได้: …" | `:358-363` |

#### ขั้น 2 `{action:"branches"}`
| ขั้นตอน | รายละเอียด | อ้าง |
|---|---|---|
| ตรวจ | ไม่มี `ss_pending_token` → **401** "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่" | `:420-427` |
| เรียก | `GET {branches.base หรือ api.base}/triplesale-service/api/v1/master-data/branches` `Authorization: Bearer <pending>` | `:436-451` |
| ล้ม | status ของ sm + "โหลดรายชื่อบริษัทไม่สำเร็จ (HTTP n)" · ต่อไม่ได้ 502 "เชื่อมต่อระบบไม่ได้ระหว่างโหลดรายชื่อบริษัท" | `:458-464`, `:497-501` |
| สำเร็จ | เก็บ `ss_branch_map` = JSON `{id: code}` · ตอบ `{responseCode:"COMPLETE", branches:[{id,code,name,...}]}` | `:478-495` |
| หน้าเว็บ | dropdown ป้าย `nameTh || name || code` + ` (code)` · ว่าง → "บัญชีนี้ยังไม่ถูกผูกกับบริษัทใด กรุณาติดต่อผู้ดูแลระบบ" | `WEB/index.xhtml:556-594` |

#### ขั้น 3 `{action:"select-org", org:"<id>"}`
| ขั้นตอน | รายละเอียด | อ้าง |
|---|---|---|
| ตรวจ | ไม่มี pending → 401 · `org` ว่าง → **400** "กรุณาเลือกบริษัท" | `:513-527` |
| เรียก | `POST {auth.base}/triplesale-auth/api/v1/auth/select-org` `Authorization: Bearer <pending>` body `{org}` | `:529-540` |
| ล้ม | ไม่ 2xx / ไม่มี token / ยัง `requires_org_selection` → status ของ auth + `error` หรือ "เลือกบริษัทไม่สำเร็จ…" | `:555-565` |
| สำเร็จ | `finishLogin(…, "select-org")` → `ensureBranchCode` (ถ้า `ss_branch_code` ว่าง ใช้ `ss_branch_map[org]`) → ลบ `ss_pending_token`, `ss_pending_username`, `ss_branch_map` → `COMPLETE` | `:568-584`, `:617-648` |
| หน้าเว็บ | 401 → กลับหน้า login หลัง 1.5 วิ | `WEB/index.xhtml:617-619` |

#### `finishLogin` (ใช้ทั้งขั้น 1 และ 3) — `LoginProxyServlet.java:654-691`
1. `SharedCaches.clearAll()` (ล้าง cache static ทั้งเครื่อง) · ลบ `rv_business_branches_json`, `rv_business_branches_at` (`:659-661`)
2. ตั้ง `ss_access_token`, `ss_refresh_token`, `ss_token_expires`, `ssousername` (`:662-666`)
3. `GET {api.base}/triplesale-service/api/v1/auth/user-detail` (`:699-785`): เก็บ `ss_user_detail` (JSON ของ `result`), `ss_branch_code` (= `employee.branch.code`), `ss_employee_id`, `ss_profile_name` · ไม่ 2xx = ข้ามเงียบ (log)
4. **ไม่คืนภาษาจาก preference** — ทุก login เริ่มภาษาไทย (`:772-783` ถูก comment ตั้งใจ)
5. `GET {api.base}/triplesale-service/api/v1/me/roles` (`TriplesaleApi.meRoles()` `TriplesaleApi.java:62-64`) → `ss_roles` = `Set<String>` ชื่อ role (`:792-844`) · ล้ม → `storeTemporaryRolesOnly` (ทำงานเฉพาะเมื่อ `TEMP_GRANT_SUPER_ADMIN=true` ซึ่งตอนนี้ **false** `CRM/com/ace/utils/SessionRoles.java:57`) ⇒ ไม่มี role = **ไม่เห็นเมนูเลย (fail-closed)**

#### หน้า login ฝั่ง browser (`WEB/index.xhtml`)
- เปิดหน้า login แล้วมี `sessionStorage.ts_login.responseCode=="COMPLETE"` → พาไป `pages/index.face?pid=1&page_id=1&act=1&navbar_menu=navbar_menu_home` ทันที · ถ้า URL มี `auth=` (ถูกเด้งมา) → ล้าง `ts_login`/`ts_username` แล้วแสดงหน้า login (`:27-48`)
- สำเร็จ → เก็บ `ts_login`, `ts_username` ใน sessionStorage → ไปหน้า CRM (`:474-485`)
- ลืมรหัส → แค่ข้อความ "กรุณาติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสผ่าน" (`:452-455`) · **ไม่มี reset password**

```mermaid
sequenceDiagram
  autonumber
  participant U as Browser index.face
  participant P as crm /login_proxy
  participant A as auth
  participant S as sm
  U->>P: POST {username,password}
  P->>A: POST /auth/login {username,password}
  A-->>P: token (+requires_org_selection?)
  alt requires_org_selection
    P->>P: session ss_pending_token / ss_pending_username
    P-->>U: ORG_REQUIRED
    U->>P: POST {action:branches}
    P->>S: GET /master-data/branches (Bearer pending)
    S-->>P: [{id,code,name}]
    P->>P: session ss_branch_map
    P-->>U: COMPLETE + branches
    U->>P: POST {action:select-org, org}
    P->>A: POST /auth/select-org (Bearer pending) {org}
    A-->>P: token ใหม่ (org ตั้งแล้ว)
  end
  P->>P: finishLogin: ss_access_token / ss_refresh_token / ss_token_expires / ssousername
  P->>S: GET /auth/user-detail (Bearer)
  S-->>P: profile/employee/branch -> ss_user_detail, ss_branch_code, ss_employee_id, ss_profile_name
  P->>S: GET /me/roles (Bearer)
  S-->>P: [role names] -> ss_roles
  P-->>U: COMPLETE
  U->>U: sessionStorage ts_login -> ไป pages/index.face
```

> ⚠️ ใน auth develop `c51aabd` `requires_org_selection` เป็น true **เฉพาะ s000/service** (ส่วน 2.4) · คอมเมนต์ใน crm บอกว่า auth "API ใหม่ 13/08/2026" ให้เลือกบริษัทสำหรับบัญชีหลายบริษัท (`WEB/index.xhtml:513`) → น่าจะอยู่ใน branch `feat/login-requires-org-selection-multibranch` ที่ไม่มีในสำเนา **(ยังไม่ยืนยัน)** · ถ้า user ทั่วไปมีหลายบริษัทแต่ไม่ได้เลือก → sm ตอบ 409 `SELECT_ORG_REQUIRED` ทุก API ธุรกิจ (ส่วน 4.2) และหน้าเว็บมีแถบแจ้ง `commonBean.noBranchAccount` (`WEB/WEB-INF/pages/template.xhtml:1218-1224`, `CRM/com/ace/utils/CommonBean.java:1137`)

### 6.4 ด่าน login + หมดอายุ — `SessionTokenFilter` (`CRM/com/ace/spring/servlet/login/SessionTokenFilter.java`)
- `@WebFilter` url: `/pages/*`, `/board/*`, `/rvapi`, `/dashboardapi`, `/dashboard/*`, `/golddashboard/*`, `/api/*`, `/chat-api/*`, `/ai-api/*`, `/help-api/*`, `/rvreceipt`, `/rvreport`, `/report-pdf`, `/docproxy`, `/docattach` (`:46-53`)
- **ไม่ครอบ**: `/socket.io`, `/index.face` (หน้า login), `/goldapi/**`, `/aitran`, `/aitran-api/**`, `/aihub/**` (servlet ตรวจ session เอง ตามคอมเมนต์ใน `applicationSecurity.xml:102-124`)
- ขั้นตอน:
  1. `missing` = ไม่มี session หรือ `ss_access_token` ว่าง (`:66-68`)
  2. `expired` = `now >= ss_token_expires` (`:70-76`)
  3. ผ่าน → ใส่ header `X-Content-Type-Options: nosniff` (`:79`) → **page guard** `denyByRole` (`:82`) → บันทึกการเปลี่ยนหน้าให้ ApiLog → ทำต่อ
  4. หมดอายุ → ลบ `ss_access_token`, `ss_refresh_token`, `ss_token_expires` (`:91-95`)
  5. code = `TOKEN_EXPIRED` ("เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่") หรือ `NO_TOKEN` ("กรุณาเข้าสู่ระบบ") (`:97-98`) · ปลายทาง `/triplesale/index.face?auth=<code>` (`:101`)
  6. ตอบตามชนิด request:
     - JSF ajax (`Faces-Request: partial/ajax`) → XML `<partial-response><redirect url="..."/>` (`:105-113`)
     - หน้า (`/pages/*`, `/rvreceipt`, `/rvreport`, `/report-pdf`, `/docproxy`, `/docattach`, `*.face`, `*.xhtml`) → **302** (`:120-127`)
     - API อื่น → **401** `{"authRequired":true,"responseCode":"<code>","message":"<msg>"}` + `Cache-Control: no-store` (`:130-137`)
- ฝั่ง browser: `template.xhtml` ห่อ `window.fetch` · 401 ที่มี `authRequired` → popup "เซสชันหมดอายุ"/"กรุณาเข้าสู่ระบบ" → ไปหน้า login (`WEB/WEB-INF/pages/template.xhtml:1145-1200`)
- **ไม่มีการ refresh token เลย**: ค้นทั้ง repo ไม่พบการเรียก `/auth/refresh` · `ss_refresh_token` ถูกเก็บแต่ไม่ถูกใช้ (`LoginProxyServlet.java:663`, `SessionTokenFilter.java:93`) ⇒ ใช้งานได้นานสุด = `expires_in` (หรือ 180 นาทีของ HTTP session ถ้าสั้นกว่า) แล้วต้อง login ใหม่
- token ใน Redis หมดก่อน `ss_token_expires` (เช่น logout ที่อื่น / revoke) → filter ยังปล่อยผ่าน แต่ sm ตอบ 401 · ฝั่ง crm แค่ได้ body ว่าง/ข้อผิดพลาด (`Data_API.sendGET` คืน "" เมื่อไม่ใช่ 200 — `CRM/com/ace/utils/Data_API.java:218-257`) **(ยังไม่ยืนยันว่าทุกหน้าแสดงอะไร)**

### 6.5 Page guard (สิทธิ์ระดับหน้า) — `PageAccessRules` + `denyByRole`
- `SessionTokenFilter.denyByRole` (`:160-182`): ปิดด้วย config → ผ่าน · หา role ที่หน้านี้ต้องมี · ไม่มีในทะเบียน หรือเป็น super_admin หรือ `SessionRoles.hasRole(roles)` → ผ่าน · ไม่งั้นปฏิเสธ · **เกิด exception = ปล่อยผ่าน** (log นาทีละครั้ง `:176-181`, `:208-227`)
- ปฏิเสธ (`writeDenied` `:234-271`): JSF ajax → redirect ไป `/pages/index.face?pid=1&page_id=1&act=1` · อื่น → **403** HTML "ไม่มีสิทธิ์เข้าใช้งานหน้านี้" + ปุ่ม "กลับหน้าหลัก"
- ชื่อหน้า = ชื่อไฟล์ไม่มีนามสกุลของ path ที่ลงท้าย `.face`/`.xhtml` (`PageAccessRules.java:139-155`) — ตรวจเฉพาะ "หน้า" ไม่ตรวจ API
- ทะเบียน (`CRM/com/ace/spring/servlet/login/PageAccessRules.java:49-125`) · ตัวใดตัวหนึ่งพอ:

| หน้า (`/pages/<name>.face`) | role ที่ต้องมี |
|---|---|
| `chatbot` | `MODULE_CHATBOX` |
| `dashboard`, `dashboard_sun`, `dashboard_gold`, `dashboard_company`, `dashboard_kpi_frame`, `dashboard_calendar_frame` | `FEATURE_CRM_Dashboard` |
| `drilldown`, `drilldown_tcs01` | `CRM_Dashboard_View` |
| `contracts`, `contracts_master_data`, `supporting_documents` | `FEATURE_CRM_Prospect` |
| `lead`, `lead_detail`, `lead_detail_step`, `lead_detail_sub1`, `lead_detail_sub3`, `lead_step` | `FEATURE_CRM_Lead` |
| `activity`, `activity_step`, `contact_history` | `FEATURE_CRM_ContactActivity` |
| `schedule` | `FEATURE_CRM_Calendar` |
| `sales_document`, `sales_document_2`…`_7`, `sales_document_sub_2`…`_7`, `sales_doc`, `sales_doc_pay`, `sales_doc_rv`, `sales_doc_rv_list`, `quotation`, `AA` | `FEATURE_CRM_Document` |
| `report` | `FEATURE_CRM_Report` |
| ไม่อยู่ในทะเบียน (ตั้งใจ): `index`, `ai_translator`, `market_plan*`, `promotion*`, `pt_*`, `tk_dashboard`, `underconstruction` (`:116-124`) และหน้าอื่นทั้งหมด | ไม่บังคับ (login แล้วเข้าได้) |

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant SS as Spring Security (permitAll)
  participant F as SessionTokenFilter
  participant G as PageAccessRules
  participant J as JSF page / servlet
  B->>SS: GET /triplesale/pages/lead.face (cookie JSESSIONID)
  SS->>F: ผ่าน (permitAll)
  alt ไม่มี ss_access_token / เลย ss_token_expires
    alt Faces-Request: partial/ajax
      F-->>B: partial-response redirect index.face?auth=CODE
    else หน้า (.face/.xhtml ฯลฯ)
      F-->>B: 302 index.face?auth=CODE
    else API
      F-->>B: 401 {authRequired:true,responseCode,message}
    end
  else token ยังใช้ได้
    F->>G: requiredRoles("lead") = FEATURE_CRM_Lead
    alt ไม่มี role และไม่ใช่ super_admin (และ guard เปิด)
      F-->>B: 403 HTML ไม่มีสิทธิ์ (ajax = redirect หน้าแรก)
    else ผ่าน
      F->>J: render · เมนู/ปุ่มซ่อนด้วย commonBean.hasFeature(...)
      J-->>B: 200
    end
  end
```

### 6.6 ตรวจ role ใน crm (`CRM/com/ace/utils/SessionRoles.java` + `CommonBean`)
- ที่มา: `ss_roles` = **ชื่อ role** จาก sm `/me/roles` (= `positionpositionrolepositionitem.rolepositionname` ของบริษัทที่เลือก) — **ไม่ใช่ permission code** · parse: array ของ string หรือ object ที่มี `roleName`/`role`/`name`/`code` (`:261-286`)
- `hasRole("A,B")` = มีตัวใดตัวหนึ่ง (ตรงตัว · ตัวพิมพ์ตรง) (`:144-165`) · `hasAllRoles` = ต้องครบ (`:204-222`) · `hasRolePrefix("Report_")` = มี role ที่ขึ้นต้นแบบนี้ (`:176-199`)
- **super_admin**: ถ้ามี role ชื่อใดชื่อหนึ่งใน `super_admin`, `superadmin`, `super admin`, `role_super_admin`, `super_super_crm` (เทียบตัวเล็กหลัง trim) → ผ่านทุกด่านของ crm (`:101-103`, `:121-123`, `:156-158`)
- `TEMP_GRANT_SUPER_ADMIN = false` — เดิมเคยเติม super_admin ให้ทุกคนตอน `/me/roles` ล้ม (`:49-83`)
- `CommonBean.hasFeature(key)` = `SessionRoles.hasRole(key)` (`CRM/com/ace/utils/CommonBean.java:1033-1035`) · `hasFeaturePrefix` (`:1041-1043`) · `isSuperAdmin` (`:1050-1052`)
- ⚠️ `CommonBean.hasRoles()` / `hasRolesAll()` **คืน true เสมอ** (โค้ดจริงถูก comment) (`:987-1025`) — หน้าไหนใช้ 2 ตัวนี้ = ไม่ได้กันอะไร **(ยังไม่ยืนยันว่ายังมีหน้าใช้)**
- user ระบบ `s000`/`service` ได้ทุก role ที่อยู่ใน `role_permission.role_code` (ส่วน 4.4) แต่ role ที่ไม่อยู่ในตารางนั้น (เช่น `Chat_*`, `Report_*`, super_admin) จะไม่ได้ ถ้าไม่ได้ผูกตำแหน่ง **(ยังไม่ยืนยันกับข้อมูลจริง)**

ด่าน role ใน servlet ของ crm (ปฏิเสธที่ BFF ก่อนเรียก backend):

| servlet / URL | ตรวจ | ไม่ผ่าน | อ้าง |
|---|---|---|---|
| `LeadDetailServlet` `/board/lead` | `CRM_Lead_View` | 403 JSON (`label.ld2.lead_no_permission`) | `CRM/com/ace/manage/content/LeadDetailServlet.java:31`, `:37`, `:51-55` |
| `LeadsBoardServlet` `/board/leads` | `CRM_Lead_View` | 200 `[]` (เงียบ) | `CRM/com/ace/manage/content/LeadsBoardServlet.java:30`, `:36`, `:49-53` |
| `DrilldownApiServlet` `/board/drilldown` | `CRM_Dashboard_View` (ข้ามเมื่อเปิด mock) | 403 `{"success":false,"message":"ไม่มีสิทธิ์ใช้งานรายงาน DrillDown","data":{}}` | `CRM/com/ace/spring/servlet/DrilldownApiServlet.java:30`, `:37`, `:48-51` |
| `RvApiServlet` `/rvapi` action `create`, `attach` | `CRM_RV_View,CRM_RV_Edit,FEATURE_CRM_Document` (ตัวใดตัวหนึ่ง) | 403 (`denyWrite` `:177-180`) | `CRM/com/ace/spring/servlet/RvApiServlet.java:35`, `:66`, `:128-139` |
| `RvApiServlet` action `approve` | ชุดเดียวกัน | 403 | `:51`, `:146-150` |
| `RvApiServlet` action `calculate` | ไม่ตรวจ role | – | `:141-143` |
| `ReportPdfServlet` `/report-pdf?code=` | `Report_<code>_View` · code ผิดรูป 400 | 403 "ไม่มีสิทธิ์เรียกดูรายงาน <code>" | `CRM/com/ace/spring/servlet/ReportPdfServlet.java:58`, `:95-112` |
| `ChatApiProxy` `/chat-api/*` | ทุกเส้น `MODULE_CHATBOX` + (`Chat_Assigner_View` หรือ `Chat_Social_Admin_View`) · POST `…/conversations/*/messages` `Chat_Reply` · PATCH/DELETE `…/profile-name` `Chat_Reply` · POST/DELETE `/prospect-social/link` `Chat_Prospect_Create` · PATCH/PUT `…/chatbot/…` `Chat_AI_Chat_Bot` · เขียน `/chat-channels` + GET `…/secrets` `…/webhook-info` `Chat_Social_Admin_View` · เขียน `/ai-companies` `Chat_AI_Chat_Bot` · เขียน `/quick-messages` `Chat_Social_Admin_View` | ข้อความเหตุผลภาษาไทย (403) | `CRM/com/ace/spring/servlet/ChatApiProxy.java:44`, `:75-91`, `:107-182` |
| `AnalyticsApiProxy` `/ai-api/*` | `MODULE_CHATBOX` และ `Chat_AI_Analytics_AI` | ปฏิเสธ + บันทึก ApiLog | `CRM/com/ace/spring/servlet/AnalyticsApiProxy.java:55`, `:111` |
| `ChatProspectCreateServlet` `/board/chat-prospect-create` | `Chat_Prospect_Create` | 403 `{"status":403,"message":"ไม่มีสิทธิ์สร้างลูกค้าจากห้องแชท"}` | `CRM/com/ace/manage/content/ChatProspectCreateServlet.java:34`, `:46-50` |
| `AiHubCustomerData` (ใน `/aihub/*`) | ดูลูกค้า `CRM_Prospect_View` (ไม่มี = 403) · แนบ lead เมื่อมี `CRM_Lead_View` | 403 | `CRM/com/ace/spring/servlet/AiHubCustomerData.java:36-37`, `:86`, `:119` |
| `AiHubProxyServlet` `/aihub/*` | ธงผู้ดูแล `RICHAI_Library_Manage`, `RICHAI_ClaudeCode_Manage` (หรือ super_admin) ส่งต่อให้บริการ | – | `CRM/com/ace/spring/servlet/AiHubProxyServlet.java:50`, `:89-90`, `:315-317` |
| `SessionRolesDebugServlet` `/board/debug/session-roles` | super_admin | 403 `{"error":"forbidden",...}` | `CRM/com/ace/manage/content/SessionRolesDebugServlet.java:22`, `:38` |
| `ApiLogServlet` `/board/api-log` + ปุ่ม Log | super_admin เมื่อ `ApiLog.REQUIRE_SUPER_ADMIN` เปิด | – | `CRM/com/ace/utils/ApiLog.java:62` · `CRM/com/ace/spring/servlet/ApiLogServlet.java:33` |

### 6.7 เมนู / ปุ่ม (ซ่อนด้วย `commonBean.hasFeature`)
path: `WEB/WEB-INF/pages/` (topbar, groupedMenu, template) · `WEB/pages/` (หน้าจอ)

| key | จุดที่ใช้ | ผล |
|---|---|---|
| `MODULE_CRM` | `groupedMenu.xhtml:272` | เมนูซ้ายกลุ่ม CRM |
| `MODULE_CHATBOX` | `groupedMenu.xhtml:340` · `template.xhtml:2724` | ปุ่มแชทมุมล่าง |
| `FEATURE_CRM_Dashboard` | `groupedMenu.xhtml:234`, `:241` (ไม่มี = เมนูแบบอื่น) · `topbar.xhtml:233` | เมนูแดชบอร์ด |
| `FEATURE_CRM_Prospect` | `topbar.xhtml:239` | เมนูลูกค้าเป้าหมาย |
| `FEATURE_CRM_Lead` | `topbar.xhtml:245` | เมนูโอกาสขาย |
| `FEATURE_CRM_ContactActivity` | `topbar.xhtml:251` | เมนูการติดต่อ |
| `FEATURE_CRM_Calendar` | `topbar.xhtml:257` | เมนูปฏิทินงาน |
| `FEATURE_CRM_Document` | `topbar.xhtml:280` · `groupedMenu.xhtml:282` · ฟอร์มเอกสารขาย `WEB/pages/sales_doc_*_form.xhtml` · `components/sales_doc_*` | เมนูงานขาย/เอกสาร |
| `FEATURE_CRM_Report` | `groupedMenu.xhtml:315` | เมนูรายงาน |
| `CRM_Dashboard_View` | `topbar.xhtml:297` | เมนูย่อย DrillDown |
| `CRM_Prospect_View` | `topbar.xhtml:220` (AI HUB nav), `:512` (เมนูลูกค้า disabled) · `WEB/pages/contracts_master_data.xhtml:1953`, `:1970` · `activity_step.xhtml:200` · `contact_history.xhtml:379` · `drilldown_tcs01.xhtml:479` · `quotation.xhtml:23` · `ai_hub.xhtml:2624` · หน้า promotion/pt/tk หลายจุด | ปุ่ม/ลิงก์ดูลูกค้า |
| `CRM_Prospect_Create` | `WEB/pages/contracts.xhtml:591` · `drilldown_tcs01.xhtml:497` · `lead_step.xhtml:346`, `:368`, `:376` · promotion | ปุ่มสร้างลูกค้า |
| `CRM_Prospect_Edit` | `WEB/pages/lead_detail.xhtml:2456` | แก้ลูกค้าจากหน้า lead |
| `CRM_Lead_View` | `lead_detail.xhtml:2636` · `lead_detail_step.xhtml:158` · `lead_detail_sub1.xhtml:177` · `lead_step.xhtml:184` · `schedule.xhtml:969` · `CRM/com/ace/manage/content/LeadBoardView.java:1804` | ดู lead |
| `CRM_Lead_Edit` | `lead_detail.xhtml:2449` · `lead_detail_sub1.xhtml:219`, `:258` · `lead_detail_sub3.xhtml:159`, `:165`, `:201`, `:261` | แก้ช่องของ lead |
| `CRM_Lead_Close` / `_Sup` | `lead_detail.xhtml:1572` / `:1573` | ปุ่มปิดการขาย |
| `CRM_Lead_WorkflowStep_Rework` / `_Sup` | `lead_detail.xhtml:1567` / `:1568` | ปุ่มส่งกลับแก้ไข |
| `CRM_Lead_WorkflowStep_Close` / `_Sup` | `lead_detail.xhtml:1577` / `:1578` | ปุ่มปิดขั้นงาน |
| `CRM_Lead_Assign` / `_Sup` | `lead_detail.xhtml:1582` / `:1583` | ปุ่มมอบหมาย/โอน |
| `CRM_Lead_Sales_Person_Assign` | `lead_detail.xhtml:1593` | ปุ่มกำหนดพนักงานขาย (ไม่มี code นี้ใน sm) |
| `CRM_ContactActivity_View` | `activity.xhtml:750` · `lead_detail.xhtml:1532` | ดูการติดต่อ |
| `CRM_ContactActivity_Create` / `_Sup` | `activity.xhtml:754` · `lead.xhtml:465` / `:466` · `lead_detail.xhtml:1560` / `:1561` | ปุ่มเพิ่มการติดต่อ |
| `CRM_Schedule_View` | `activity.xhtml:764`, `:780`, `:2738` · `index.xhtml:721`, `:753` · `lead_detail.xhtml:1617` · `schedule.xhtml:965` | ดูนัด/งาน |
| `CRM_Schedule_Create` / `_Sup` | `activity.xhtml:768`, `:784`, `:2734` / `:2735` · `index.xhtml:727`, `:758`, `:1016` / `:1017` · `lead_detail.xhtml:1600` / `:1601` · `schedule.xhtml:961` / `:962` | ปุ่มเพิ่มนัด/งาน |
| `CRM_Schedule_Edit` | `activity.xhtml:2739` · `lead_detail.xhtml:1622` · `schedule.xhtml:966` | แก้นัด/งาน |
| `CRM_Document_<Type>_View` | `sales_document*.xhtml` (`_1`:65/21, `_2`:64/20, `_3`…`_7`:61/20 · `sub_7`:24) · `supporting_documents.xhtml:142-190` | ดูเอกสารแต่ละชนิด |
| `CRM_Document_<Type>_Create` | `sales_document.xhtml:84` · `sales_document_2.xhtml:83` · `_3`…`_7`:80 | ปุ่มสร้างเอกสาร |
| `CRM_Document_<Type>_Edit` | `sales_document_sub_1.xhtml:401` · `sub_2`…`sub_6`:400 · `sub_7`:1680 | ปุ่มแก้เอกสาร |
| `CRM_RV_View,CRM_RV_Edit,FEATURE_CRM_Document` | `sales_doc_rv.xhtml:619`, `:639` · `sales_doc_rv_list.xhtml:57`, `:176` | หน้าใบรับเงิน |
| `Chat_AI_Chat_Bot` | `chatbot.xhtml:2561`, `:2649`, `:9456` | ปุ่มบอท |
| `Chat_AI_Analytics_AI` | `chatbot.xhtml:2748` | แผงวิเคราะห์ AI |
| `Chat_Prospect_Create` | `chatbot.xhtml:2657`, `:3427`, `:5939` | ผูก/สร้างลูกค้าจากแชท |
| `Chat_Reply` | `chatbot.xhtml:2693`, `:4922`, `:5940` | ตอบข้อความ |
| `Chat_Social_Admin_View` | `chatbot.xhtml:3358`, `:4920` | มุมมองแอดมินโซเชียล |
| `Report_` (prefix) / `Report_<CODE>_View` | `CommonBean.java:1039` · `getReportPermJson` `:1105-1117` → `WEB/pages/report.xhtml:255-260` | รายการรายงานที่เห็น |
| super_admin | `topbar.xhtml:112` (เครื่องมือ dev) | ปุ่ม Log / debug |

- `viewTopbarPage('topbar-page-0xx')` = จัดกลุ่มเมนูตาม navbar ไม่ใช่สิทธิ์ (`CommonBean.java:479`)
- คอมเมนต์ในโค้ดบอกว่าเมนู "AI HUB", "แผนเดินตลาด", "แปลภาษา" ยังไม่ห่อด้วย key (`groupedMenu.xhtml:307-325`) → ทุกคนที่ login เห็น

### 6.8 Logout
- ปุ่มออกจากระบบ: `isLogout()` (ยืนยันด้วย SweetAlert) / `goLogout()` → ล้างของใน browser (`clearSessionUi`, `sessionStorage.ts_login`, `ts_username`, ประวัติผู้ช่วย AI) → ไป `/triplesale/logout` (`WEB/WEB-INF/pages/template.xhtml:1922-1945`, `WEB/WEB-INF/pages/topbar.xhtml:1138-1148`) · กด ESC ในบางหน้าเรียก `rc_checkLogin()` (`template.xhtml:1913-1918`)
- `/logout` = Spring Security: invalidate HTTP session · ลบ cookie · ไป `/index.face` (`CRM/applicationSecurity.xml:170-171`) · `LoginController.logout()` forward ไป `/logout` (`CRM/com/ace/manage/LoginController.java:204-214`)
- `SharedCachesSessionListener` ล้าง cache เมื่อ session ถูกทำลาย (`CRM/com/ace/manage/content/SharedCachesSessionListener.java:9`)
- **ไม่เรียก `POST /auth/logout`** ⇒ opaque token ใน Redis ยังใช้ได้จนหมด TTL (ถ้าถูกคัดลอกไป) — ระบบใหม่ต้อง revoke ฝั่ง server

### 6.9 เส้น login เก่าที่ยังค้างในโค้ด (ไม่ใช่ทางหลัก)
- Spring form-login `/login` → `UserDetailsServiceImpl` อ่านบัญชี `yot_user_account` (template O2O) → `CustomAuthenticationHandler` ตั้ง session `roles`, `authen` แล้วไป `/pages/dashboard.face` (`CRM/applicationSecurity.xml:161-204`, `CRM/com/ace/authen/CustomAuthenticationHandler.java:18-35`) — ไม่ตั้ง `ss_access_token` ⇒ เข้าหน้า `/pages/*` ไม่ได้อยู่ดี
- `/loginsso` (`CRM/com/ace/spring/servlet/login/loginsso.java:32`): รับ `ssousername`, `ssopassword`, `ssocompanyid`, `ssooutletcode`, `pageurl`, `ssocompanynamespace` แล้ว**เก็บรหัสผ่านลง session** (`:99`) และประกอบ SQL ด้วยการต่อ string จาก username (`:147`) — ⚠️ เสี่ยงด้านความปลอดภัย · ไม่อยู่ในรายการ permitAll และไม่อยู่ใน `SessionTokenFilter` **(ยังไม่ยืนยันว่าเข้าถึงได้จากภายนอก)** · ระบบใหม่ไม่ต้องลอก
- `/login_do`, `/login_error` (`login_do.java:20`, `login_error.java:20`) — ของเก่า · `LoginController.login()` (JSF) ตั้ง session `user`, `namespace`, `ssousername`, `roles` (`LoginController.java:185-188`)

### 6.10 ภาษา
- ภาษาที่รองรับ `th`, `en` · ค่าเริ่ม `th` (`CRM/com/ace/utils/I18n.java:35`, `:38`)
- เก็บใน session `session_change_language` (`CommonBean.java:142-143`)
- เปลี่ยน 2 ทาง:
  1. `?lang=th|en` ในทุกหน้า → `applyLanguageFromRequest` ตั้ง session + sync (`CommonBean.java:957-970`)
  2. action `selectChangeLanguage` (param `param_language`, `param_return_url`) → ตั้ง session + sync → redirect กลับหน้าเดิม (ตรวจ open redirect ด้วย `safeReturnPath`) (`:803-822`)
- sync ไป backend: `PATCH {auth.base}/triplesale-auth/api/v1/me/preference` body `{"lang":".."}` (`CommonBean.java:828-841` → `TriplesaleApi.mePreference()` `TriplesaleApi.java:54-56`) · best-effort ล้ม = เงียบ
  - ⚠️ auth develop `c51aabd` **ไม่มี** endpoint นี้ (มีแค่ `GET /api/v1/me`) · ตัวจริงอยู่ที่ sm `PATCH /triplesale-service/api/v1/me/preference` (ส่วน 5.5) ⇒ sync น่าจะล้มทุกครั้ง **(ยังไม่ยืนยันบน server)**
- login ใหม่ = ไทยเสมอ (ไม่อ่าน preference กลับ `LoginProxyServlet.java:772-783`)
- sm: ข้อความ error ส่วนใหญ่ฝังไทยในโค้ด · มี `LocaleResolver` อ่าน `Accept-Language` default EN (ส่วน 5.1)
- ธีม (light/dark) จำใน browser (localStorage `app-theme` / cookie ของ `WEB/resources/js/ui_pref.js:14`) ไม่ใช่ backend

### 6.11 session attribute ที่เกี่ยวกับตัวตน (crm)

| key | ชนิด | ตั้งที่ | ใช้ / ลบ |
|---|---|---|---|
| `ss_pending_token` | String (opaque) | `LoginProxyServlet.java:316` | ขั้น 2–3 · ลบ `:578` |
| `ss_pending_username` | String | `:317` | ลบ `:579` |
| `ss_branch_map` | String JSON `{id:code}` | `:490` | `ensureBranchCode` · ลบ `:580` |
| `ss_access_token` | String (opaque) | `:662` | ทุกการเรียก backend (`TriplesaleApi.authTokenFresh` `TriplesaleApi.java:94-111`) · ลบเมื่อหมดอายุ (`SessionTokenFilter.java:92`) |
| `ss_refresh_token` | String | `:663` | **ไม่ถูกใช้** · ลบเมื่อหมดอายุ |
| `ss_token_expires` | Long epoch ms | `:664-665` | `SessionTokenFilter` |
| `ssousername` | String | `:666` | log / แสดงผล |
| `ss_user_detail` | String JSON (`result` ของ user-detail) | `:741` | `ActiveBranch` ฯลฯ |
| `ss_branch_code` | String | `:747` · สำรอง `:642` | ส่งให้ API ที่ต้องรู้บริษัท (เช่น dashboard) |
| `ss_employee_id` | String | `:758` | หน้า lead/นัด |
| `ss_profile_name` | String | `:767` | topbar |
| `ss_roles` | `Set<String>` (unmodifiable) | `:836` | `SessionRoles.current()` |
| `ss_active_branch_id` / `_code` / `_name` / `_tried` | String / Long | `CRM/com/ace/utils/ActiveBranch.java` | ป้ายบริษัทบน topbar · ลองเรียก `GET /me/permission-context` ซ้ำทุก 10 นาทีถ้าหาไม่ได้ (endpoint นี้ไม่มีใน sm สำเนานี้ → 404) |
| `session_change_language` | String `th`/`en` | `CommonBean.java:816`, `:965` | ภาษา |
| `rv_business_branches_json` / `_at` | cache สาขาของ RV | – | ลบตอน login `:660-661` |
| browser: `sessionStorage.ts_login`, `ts_username` | JSON / String | `WEB/index.xhtml:476-477` | auto-redirect หน้า login · ลบตอน logout / `?auth=` |

### 6.12 บริการอื่นที่ตรวจตัวตน (สรุป · รายละเอียดในไฟล์ 30–33)
- **chat** (`chat/src/main/java/com/crm/ace/triplesale/service/impl/TokenAuthServiceImpl.java`): `auth.verify-remote=true` → เรียก `auth.verify-url` (sm `/auth/user-detail`) ด้วย Bearer · cache ผล `auth.cache-seconds` แต่ไม่เกิน `exp` (`:164-211`) · 401/403 = token ใช้ไม่ได้ · มีโหมด `verify-mode=session` (`:229`) · `verify-remote=false` = **รับ token โดยไม่ตรวจ** (log WARN) (`:44-48`, `:104-110`) · หาบริษัทจาก `/me/permission-context` (ไม่มีแล้ว → ถอยไปใช้ค่าอื่น) (`:376`, `:484`)
- **chatbot** (`chatbot/src/main/java/com/example/chatbot/config/ServiceApiKeyInterceptor.java`): ด่าน `X-Api-Key` (`chatbot.api-key`, `chatbot.api-key-required` default true) ไม่ตรง = 401 (`:20-38`, `:63`) · ใช้กับ `/api/chat/**`, `/api/translator/**`, `/api/diagnostics/**`, `/api/products/**` และ `/api/analytics/**` (ยกเว้น health) (`chatbot/.../config/WebConfig.java:37-42`) — ไม่รู้จักผู้ใช้ปลายทาง
- **ai (aihub-app)**: `ApiKeyFilter` ต้องมี `X-Api-Key` ตรง `aihub.api.key` · ไม่ตั้งคีย์ = ปฏิเสธทุกคำขอ 503 (`ai/aihub-app/src/main/java/com/ace/aihub/app/api/ApiKeyFilter.java:17-20`, `:59`) · `SessionVerifier` ออกแบบให้ตรวจกับ **triplesales-api ระบบใหม่** (`POST /api/v1/me/session`, `GET /api/v1/me/permissions` + `X-Expected-Company`) (`ai/aihub-app/src/main/java/com/ace/aihub/app/identity/SessionVerifier.java:28-37`) — ไม่ใช่ระบบเดิม

---

## 7. ทะเบียน permission / role ทั้งหมด และจุดที่ตรวจ

### 7.1 โครงตาราง (`SMMIG/20260731_permission_access_control.sql`)
- `backoffice.permission`: `code` varchar(120) PK · `name` · `type` (`MODULE` / `FEATURE` / `ACTION`) · `parent_code` · `element_type` (ปุ่ม / Table / การมองเห็น / ไอคอน) · `screen` · `action_desc` · `orderno`
- `backoffice.role_permission`: `role_code` varchar(250) · `permission_code` varchar(120) · PK (role_code, permission_code)
- seed แบบ DELETE แล้ว INSERT ใหม่ · ไฟล์เพิ่มเติม: `20260817_rv_permission_per_controller.sql` (RV 7 code + role `Document_RV_Create` / `Document_RV_Approve`) · `20260827_fix_role_permission_sup_retroactive.sql` (`_Sup` 6 ตัว — ใส่เฉพาะ `role_permission` **ไม่อยู่ในตาราง permission**) · `20260923_customer_support_lead_all_view.sql` (R9)
- รวม **110 code** ในตาราง `permission` + **6 code `_Sup`** ที่มีแต่ใน `role_permission`

คำอธิบายคอลัมน์ตารางถัดไป: **sm** = endpoint ที่มี `@RequirePermission` หรือจุดตรวจใน service (`SM/controller/<X>Controller.java:<บรรทัด mapping>`) · **crm** = จุดที่ crm เช็คชื่อ role เดียวกัน (ส่วน 6.5–6.7) · "–" = ไม่พบจุดตรวจในโค้ดที่อ่าน (อาจใช้ใน Angular / mobile — ยังไม่ยืนยัน)

### 7.2 MODULE / FEATURE

| code | parent | sm | crm |
|---|---|---|---|
| `MODULE_DASHBOARD` | – | – | – |
| `MODULE_CRM` | – | – | เมนูซ้าย `groupedMenu.xhtml:272` |
| `MODULE_DOCUMENT` | – | – | – |
| `MODULE_CHATBOX` | – | – | page `chatbot` (`PageAccessRules.java:53`) · `groupedMenu.xhtml:340` · `template.xhtml:2724` · `ChatApiProxy.java:75,108` · `AnalyticsApiProxy.java:111` |
| `FEATURE_CRM_Dashboard` | MODULE_CRM | – | page dashboard* (`PageAccessRules.java:56-61`) · `groupedMenu.xhtml:234,241` · `topbar.xhtml:233` |
| `FEATURE_CRM_Prospect` | MODULE_CRM | – | page contracts* (`:69-72`) · `topbar.xhtml:239` |
| `FEATURE_CRM_Lead` | MODULE_CRM | – | page lead* (`:75-80`) · `topbar.xhtml:245` |
| `FEATURE_CRM_ContactActivity` | MODULE_CRM | – | page activity* (`:83-85`) · `topbar.xhtml:251` |
| `FEATURE_CRM_Calendar` | MODULE_CRM | – | page schedule (`:88`) · `topbar.xhtml:257` |
| `FEATURE_CRM_Document` | MODULE_CRM | – | page sales_doc* (`:91-111`) · `topbar.xhtml:280` · `groupedMenu.xhtml:282` · `RvApiServlet.java:51,66` |

### 7.3 Prospect (ลูกค้าเป้าหมาย)

| code | sm | crm |
|---|---|---|
| `CRM_Prospect_View` | `GET /api/v1/prospects` (`ContactController.java:45`) · `GET /prospects/{id}` (`:75`) · `GET /{id}/quick-view` (`:87`) · `GET /{id}/attachments` (`:101`) | ปุ่ม/ลิงก์หลายหน้า (6.7) · `AiHubCustomerData.java:86` |
| `CRM_Prospect_Create` | `POST /prospects` (`:110`) · `POST /prospects/chat` (`:124`) | `contracts.xhtml:591` ฯลฯ |
| `CRM_Prospect_Edit` | `PUT /{id}/extra-info` (`:144`) · `PUT /{id}` (`:156`) | `lead_detail.xhtml:2456` |
| `CRM_Prospect_Attach_Upload` | `POST /{id}/attachments` (`:180`) | – |
| `CRM_Prospect_Attach_Delete` | `DELETE /{id}/attachments/{detailOrderNo}` (`:200`) | – |
| `CRM_Prospect_Attach_Download` · `CRM_Prospect_Update` · `CRM_Prospect_Tab` · `CRM_Prospect_Delete` | – | – |

### 7.4 Lead (โอกาสขาย)

| code | sm | crm |
|---|---|---|
| `CRM_Lead_View_Admin` | `GET /api/v1/leads` (`LeadController.java:36`) · `GET /{id}` (`:49`) · `GET /{id}/accessors` (`:88`) · `GET /{id}/activity-groups` (`:159`) · `GET /{id}/activity-steps` (`:168`) · `GET /{id}/tags` (`:462`) | – |
| `CRM_Lead_View` | (role นี้ให้ code `View_Admin`) | `LeadDetailServlet.java:51` · `LeadsBoardServlet.java:49` · `AiHubCustomerData.java:119` · หน้า lead (6.7) |
| `CRM_Lead_Create` | `POST /leads` (`:507`) | – |
| `CRM_Lead_Edit` | `PATCH /leads/target-month` (`:333`) · `/target-year` (`:342`) · `/demand` (`:351`) · `/active-status` (`:361`) · `/amount` (`:371`) | หน้า lead_detail* (6.7) |
| `CRM_Lead_AddItem` | `POST /leads/materials` (`:384`) · `DELETE /leads/materials` (`:393`) | – |
| `CRM_Lead_Tag` | `POST /{id}/tags` (`:469`) · `PUT /{id}/tags` (`:479`) · `DELETE /{id}/tags/{tagId}` (`:488`) | – |
| `CRM_Lead_Assign` | `PATCH /leads/assign` (`:434`) · `POST /{id}/accessors` (`:446`) | `lead_detail.xhtml:1582` |
| `CRM_Lead_Forward` | `POST /{id}/forward` (`:182`) · `GET /{id}/forward-groups` (`:218`) · `/forward-employees` (`:273`) · `/forward-steps` (`:295`) | – |
| `CRM_Lead_WorkflowStep_Rework` | `POST /{id}/return` (`:195`) · `GET /{id}/return-groups` (`:237`) | `lead_detail.xhtml:1567` |
| `CRM_Lead_WorkflowStep_Close` | `POST /{id}/close-step` (`:419`) | `lead_detail.xhtml:1577` |
| `CRM_Lead_Close` | `POST /{id}/close` (`:406`) | `lead_detail.xhtml:1572` |
| `CRM_Lead_ActivityGroup_Admin` | เห็นประเภทการเคลื่อนไหวทั้งหมด `MasterReadServiceImpl.java:743` | – |
| `Customer_Support_Lead_All_View_Only` | R9 `PermissionUtil.java:71` | – |
| `CRM_Lead_Entry` · `CRM_Lead_Attach_Download` · `CRM_Lead_MovementType` · `CRM_Lead_ActivityGroup_User` · `CRM_Lead_ChangeStep` · `CRM_Lead_TargetMonth` · `CRM_Lead_DealValue` · `CRM_Lead_Attach_Upload` · `CRM_Lead_Demand` · `CRM_Lead_AddResponsible` | – | – |

### 7.5 การติดต่อ / ปฏิทิน / แดชบอร์ด

| code | sm | crm |
|---|---|---|
| `CRM_ContactActivity_View` | `GET /api/v1/contact-activities` (`ContactActivityController.java:36`) · `GET /wfs/{wfsId}` (`:49`) · `GET /{leadId}` (`:64`) · `GET /leads/{id}/contact-history` (`LeadController.java:72`) · `GET /leads/{leadId}/contact-activities/{caTxNo}` (`:131`) | `activity.xhtml:750` · `lead_detail.xhtml:1532` |
| `CRM_ContactActivity_Create` | `POST /leads/{id}/contact-activities` (`LeadController.java:119`) · `PATCH /leads/{leadId}/contact-activities/{caTxNo}` (`:143`) | `activity.xhtml:754` · `lead.xhtml:465` · `lead_detail.xhtml:1560` |
| `CRM_Schedule_Create` | `POST /dashboard/schedules` (`DashboardController.java:81`) · `POST /leads/schedules` (`LeadController.java:309`) · `POST /schedules` (`ScheduleController.java:45`) | 6.7 |
| `CRM_Schedule_View` | `GET /dashboard/schedules` (`DashboardController.java:68`) · `GET /sales/schedule` (`SalesController.java:56`) · `GET /sales/schedule-date` (`:69`) · `GET /schedules` (`ScheduleController.java:60`) | 6.7 |
| `CRM_Schedule_Edit` | `PATCH /leads/schedules` (`LeadController.java:319`) · `PATCH /schedules/{id}` (`ScheduleController.java:75`) | 6.7 |
| `CRM_Schedule_Task_*` · `CRM_Schedule_Appointment_*` (Create/View/Edit) | – | – |
| `CRM_Dashboard_View` | `GET /dashboard` (`DashboardController.java:40`) · `GET /sales` (`SalesController.java:29`) · drilldown 11 เส้น `GET /api/v1/drilldown/{tcs01,tf1,tpls01,ls01,ls02,ls03,ls04,ls05,tle01,tpls02,tpls03}` (`DrilldownController.java:33,42,56,70,84,94,104,114,124,134,144`) | `topbar.xhtml:297` · page drilldown* (`PageAccessRules.java:65-66`) · `DrilldownApiServlet.java:48` |

### 7.6 เอกสารขาย / RV

เอกสาร: code = `CRM_Document_<Type>_<Action>` · ตรวจในโค้ดแบบ dynamic (`SM/controller/DocumentController.java:41-60`)

| `formType` (request) | `<Type>` |
|---|---|
| `formintent` | `LetterofIntent` |
| `formloan` | `LegalCreditServiceRequest` |
| `loanagreement` | `LoanAgreement` |
| `preloanapprove` | `PreliminaryCreditApproval` |
| `propertycontract` | `PropertyProjectContract` |
| `servicecontract` | `Servicecontract` |
| `formsun` | `CreditApplication` |
| อื่น / ว่าง | **ไม่ตรวจ** (`:52-53`, `:75`) |

| action | sm | crm |
|---|---|---|
| `_View` | `GET /api/v1/documents?formType=` (`:75` — formType ว่าง = ไม่ตรวจ) · `GET /documents/{id}` (`:87`) | `sales_document*.xhtml` · `supporting_documents.xhtml:142-190` |
| `_Create` | `POST /documents` (`:97`) | `sales_document*.xhtml:80-84` |
| `_Edit` | `PUT /documents/{id}` (`:108`) | `sales_document_sub_*.xhtml:400-401`, `sub_7:1680` |
| `_Attach_Upload` | `POST /documents/{id}/attachments` (`:120`) | – |
| `_Save` · `_Attach_Download` · `_Attach_Delete` | – | – |

| code (RV ใบรับเงิน) | sm (`SM/controller/RvController.java`) |
|---|---|
| `Document_RV_Search` | `GET /api/v1/rv` (`:32`) · `GET /rv/{id}` (`:50`) |
| `Document_RV_Search_Lead` | `GET /rv/leads` (`:64`) |
| `Document_RV_Attach_Prospect` | `GET /rv/attachments` (`:82`) |
| `Document_RV_Calculate` | `POST /rv/calculate` (`:95`) |
| `Document_RV_Create` | `POST /rv` (`:103`) |
| `Document_RV_Attach_Upload` | `POST /rv/{id}/attachments` (`:112`) |
| `Document_RV_Approve` | `POST /rv/approve` (`:128`) |

crm ใช้ชื่อ `CRM_RV_View`, `CRM_RV_Edit` (ไม่มีใน migration ของ sm) หรือ `FEATURE_CRM_Document` (`RvApiServlet.java:51,66`)

### 7.7 code "หัวหน้า" (`_Sup`) — มีเฉพาะใน `role_permission`

| code | ใช้ใน sm | crm |
|---|---|---|
| `CRM_Lead_Assign_Sup` | `LeadWriteServiceImpl.java:680`, `:868`, `:1963`, `:3190` | `lead_detail.xhtml:1583` |
| `CRM_Lead_WorkflowStep_Rework_Sup` | `:2434` | `lead_detail.xhtml:1568` |
| `CRM_Lead_Close_Sup` | `:485` | `lead_detail.xhtml:1573` |
| `CRM_Lead_WorkflowStep_Close_Sup` | `:593` | `lead_detail.xhtml:1578` |
| `CRM_ContactActivity_Create_Sup` | `:1446`, `:1765` · `LeadReadServiceImpl.java:501` | `lead.xhtml:466` · `lead_detail.xhtml:1561` |
| `CRM_Schedule_Create_Sup` | `LeadWriteServiceImpl.java:367`, `:402` · `ScheduleServiceImpl.java:310`, `:346` | `activity.xhtml:2735` · `index.xhtml:1017` · `lead_detail.xhtml:1601` · `schedule.xhtml:962` |

### 7.8 ชื่อที่ crm ใช้แต่ไม่มีใน migration ของ sm
ได้มาจาก `positionpositionrolepositionitem.rolepositionname` ตรง ๆ (ผ่าน `/me/roles`) — ต้องตั้งชื่อ role ให้ตรงในข้อมูลตำแหน่ง **(ยังไม่ยืนยันว่ามีในข้อมูลจริง)**

| ชื่อ | ใช้ที่ |
|---|---|
| `FEATURE_CRM_Report` | page report · เมนูรายงาน |
| `Report_<CODE>_View` | รายงานแต่ละตัว (`ReportPdfServlet.java:108` · `CommonBean.java:1114`) · `<CODE>` จาก `triplesale.report.<CODE>.jasper` เช่น `CRMG10`, `SUN-LD-06` (ตัวอย่างในคอมเมนต์ `CommonBean.java:1096`) |
| `CRM_Lead_Sales_Person_Assign` | `lead_detail.xhtml:1593` |
| `CRM_RV_View`, `CRM_RV_Edit` | `RvApiServlet.java:51,66` · `sales_doc_rv*.xhtml` |
| `Chat_Assigner_View`, `Chat_Social_Admin_View`, `Chat_Reply`, `Chat_Prospect_Create`, `Chat_AI_Chat_Bot`, `Chat_AI_Analytics_AI` | แชท (ส่วน 6.6) |
| `RICHAI_Library_Manage`, `RICHAI_ClaudeCode_Manage` | AI HUB (`AiHubProxyServlet.java:89-90`) |
| `super_admin`, `superadmin`, `super admin`, `role_super_admin`, `super_super_crm` | ผ่านทุกด่านของ crm (`SessionRoles.java:101-103`) — **sm ไม่รู้จัก** (sm ให้สิทธิ์พิเศษเฉพาะ username `s000`/`service`) |

### 7.9 role → permission (ที่ seed ใน migration)

| role (`role_code`) | permission ที่ได้ |
|---|---|
| `CRM_ContactActivity_View` | `CRM_ContactActivity_Create`, `CRM_ContactActivity_View` |
| `CRM_Lead_Assign` | `CRM_Lead_AddResponsible`, `CRM_Lead_Assign`, `CRM_Lead_Forward` |
| `CRM_Lead_Edit` | `CRM_Lead_AddItem`, `CRM_Lead_Attach_Upload`, `CRM_Lead_ChangeStep`, `CRM_Lead_DealValue`, `CRM_Lead_Demand`, `CRM_Lead_Edit`, `CRM_Lead_Tag`, `CRM_Lead_TargetMonth` |
| `CRM_Lead_View` | `CRM_Lead_Attach_Download`, `CRM_Lead_Entry`, `CRM_Lead_View`, `CRM_Lead_View_Admin` |
| `CRM_Prospect_Edit` | `CRM_Prospect_Attach_Delete`, `CRM_Prospect_Attach_Upload`, `CRM_Prospect_Edit`, `CRM_Prospect_Tab`, `CRM_Prospect_Update` |
| `CRM_Prospect_View` | `CRM_Prospect_Attach_Download`, `CRM_Prospect_View` |
| `CRM_Schedule_Create` / `_Edit` / `_View` | ตัวเอง + `CRM_Schedule_Task_<x>` + `CRM_Schedule_Appointment_<x>` |
| `CRM_Document_<T>_Create` | `_Attach_Delete`, `_Attach_Download`, `_Attach_Upload`, `_Create`, `_Save` |
| `CRM_Document_<T>_Edit` / `_View` | ตัวเอง |
| `Document_RV_Create` | `Document_RV_Attach_Prospect`, `Document_RV_Attach_Upload`, `Document_RV_Calculate`, `Document_RV_Create`, `Document_RV_Search`, `Document_RV_Search_Lead` |
| `Document_RV_Approve` | ตัวเอง |
| อื่น ๆ (ชื่อเดียวกับ code) | ตัวเอง: `CRM_Dashboard_View`, `CRM_Lead_Create`, `CRM_Lead_Close`, `CRM_Lead_WorkflowStep_Rework`, `CRM_Lead_WorkflowStep_Close`, `CRM_Lead_MovementType`, `CRM_Lead_ActivityGroup_Admin`, `CRM_Lead_ActivityGroup_User`, `CRM_Prospect_Create`, `CRM_Prospect_Delete`, `_Sup` ทั้ง 6, `FEATURE_*`, `MODULE_*`, `Customer_Support_Lead_All_View_Only` |

> ⚠️ ผลที่ต้องระวัง: crm เช็ค **ชื่อ role** ส่วน sm เช็ค **permission code** · ทำงานตรงกันเพราะส่วนใหญ่ชื่อ role = ชื่อ code · แต่บางคู่ไม่เท่ากัน เช่น role `CRM_ContactActivity_View` ให้ code `CRM_ContactActivity_Create` ด้วย → ฝั่ง sm สร้างการติดต่อได้ แต่ crm ซ่อนปุ่มถ้าไม่มี role `CRM_ContactActivity_Create` · ระบบใหม่ควรใช้ชุดเดียว (permission code) ทั้งหน้าจอและ API

---

## 8. ตาราง / entity ที่เกี่ยวข้อง

| ตาราง | ใช้ทำอะไร | ใครอ่าน/เขียน |
|---|---|---|
| `ms_authentication` (schema ตาม `currentSchema`) | username · password (bcrypt หรือข้อความตรง) · enabled · level · user_id | SPI อ่าน (3.2) |
| `backoffice.users` | `user_name`, `name`, `email`, `mobile`, `internalphone`, `defaultlang`, `ggwbranchid` (เพิ่มใน `SMMIG/20260811_auth_tables_ggwbranch.sql`) | sm อ่าน (user-detail) |
| `backoffice.user_preference` | ภาษา / ธีม / ขนาดตัวอักษร ต่อ username | sm อ่าน/เขียน (5.5) |
| `backoffice.employeeemployee` | พนักงาน · `username` · `removestatus` · ชื่อ th/en · `ggwbranchid/code/name` (เพิ่มใน `SMMIG/20260819_employeeemployee_ggwbranch.sql`) | ทุกด่าน |
| `backoffice.employeeemployeetradingbranchitem` | บริษัทที่พนักงานใช้ได้ (`ggwbranchid`; 0 = ข้อมูลกลาง) | รายการบริษัท (4.2) |
| `backoffice.employeeemployeesubpositionitem` | พนักงาน ↔ ตำแหน่ง | permission + R4 |
| `backoffice.positionposition` | ตำแหน่ง (`ggwbranchid`) | permission ต่อบริษัท |
| `backoffice.positionpositionrolepositionitem` | ตำแหน่ง ↔ ชื่อ role (`rolepositionname`) | permission + `/me/roles` |
| `backoffice.role_permission` / `backoffice.permission` | role → code · ทะเบียน code | 7.1 |
| `backoffice.ggwbranch` | บริษัท (`usagestatus`, `removestatus`, `code`, `name`) | รายการบริษัท |
| `backoffice.lead_employee_access` | (lead_id, position_id, employee_id) PK · `first_granted_at`, `last_granted_at`, `revoked_flag` (`SMMIG/20260809_lead_access_tables.sql`, `20260824`) | R4 |
| `backoffice.position_closure` | (ancestor_position_id, descendant_position_id, depth) | R4b หัวหน้า |
| `backoffice.employeeemployeecoverforitem` | คนทำแทน (`employeeid`, `cover_employeeid`, `valid_from`, `valid_to`) | R5 |
| `backoffice.leadresponsibleitem` | ผู้รับผิดชอบร่วม (`leadid`, `res_employeeid`) | R1b |
| `backoffice.workflowstep` | ขั้นงาน (`flow_refdocno`, `flow_refdoctype`, `employeeid`, `status`, `removestatus`) | R2 |
| `backoffice.saleperson` | พนักงานขาย (`id`, `employeeid`) | R3 |
| `backoffice.leadactivitystatusitem` | ประวัติมอบหมาย (`assign_toid`) | canAddContactActivity |
| `backoffice.lead` | `employeeid`, `assign_toid`, `txno`, `txtype`, `ggwbranchid` | R1–R9 |
| Redis | `optoken:*` (2.9) · `triplesale:permission-codes:*` · `triplesale:permission-context:*` · `triplesale:config-param:*` | auth / sm |

## 9. enum / ค่าคงที่

| เรื่อง | ค่า | อ้าง |
|---|---|---|
| level ผู้ใช้ (Keycloak role) | `L01`–`L05` | 2.8 |
| permission type | `MODULE`, `FEATURE`, `ACTION` | 7.1 |
| `responseCode` ของ login_proxy | `COMPLETE`, `ORG_REQUIRED`, `ERROR` | 6.3 |
| `responseCode` ของ SessionTokenFilter | `NO_TOKEN`, `TOKEN_EXPIRED` | 6.4 |
| error ของ sm filter | `SELECT_ORG_REQUIRED` (409) | 4.2 |
| refresh state | `NOT_FOUND`, `REUSE`, `OK` | `OpaqueTokenStore.java:141` |
| user ระบบ | `s000`, `service` | `SystemUsers.java:40-42` |
| super_admin ของ crm | `super_admin`, `superadmin`, `super admin`, `role_super_admin`, `super_super_crm` | `SessionRoles.java:101-103` |
| ภาษา / ธีม / ขนาดตัวอักษร | `th`,`en` / `light`,`dark` / `S`,`M`,`L` · ค่าเริ่ม `th` / `light` / `M` | 5.5 |
| สถานะขั้นงานที่นับว่า active | `wait`, `wait_rework` | `PermissionUtil.java:200` |
| `revoked_flag` | `N` (ใช้งาน) · ค่าอื่น = ถอนแล้ว (ไม่พบโค้ดตั้ง) | 5.6 |
| บริษัท 0 | ข้อมูลกลาง (`COMMON_GGWBRANCH_ID`) | `BranchContext.java` |

## 10. property / ค่าตั้งทั้งหมด (ชื่อเท่านั้น)

| service | property |
|---|---|
| auth | `server.port`, `server.servlet.context-path`, `server.tomcat.accesslog.*` (`ACCESS_LOG_ENABLED`, `ACCESS_LOG_DIR`), `spring.cloud.vault.*` (`VAULT_HOST`, `VAULT_PORT`, `VAULT_SCHEME`, `VAULT_TOKEN`), Vault `authen/data/triplesale` → `redis.host`, `redis.port`, `redis.password`, `poc.keycloak.base-url` (`POC_KEYCLOAK_BASE_URL`), `poc.keycloak.client-id`, `poc.keycloak.default-realm`, `poc.token.access-idle-seconds`, springdoc paths |
| Keycloak SPI | component config `jdbcUrl`, `dbUser`, `dbPassword` · env `APPDB_JDBC_URL`, `APPDB_DB_USER`, `APPDB_DB_PASSWORD` · docker `KC_*` · Vault `authen/data/triplesale-auth` (`gen-env-from-vault.sh`) |
| sm | `server.port` (`SERVER_PORT`), `server.servlet.context-path`, `auth.require-token` (`AUTH_REQUIRE_TOKEN`), `permission.enforce` (`PERMISSION_ENFORCE`), `spring.cache.type`, cache key-prefix, `key-path.pubkeypath`, `key-path.prikeypath`, Vault/Hazelcast `jwt_issuer`, `jwt_audience` (`authen/data/apikeysecret`), `triplesale.postgres.statement-timeout-ms`, `crm.accessors.branch-audit`, `crm.lead.close.blocking-statuses`, `SPRINGDOC_ENABLED`, `hazelcast.*` |
| crm | `config.properties`: `triplesale.auth.base`, `triplesale.api.base`, `triplesale.api.branches.base`, `triplesale.auth.org` (ไม่ใช้แล้ว), `triplesale.page.guard.enabled`, `triplesale.report.<CODE>.jasper` · `web.xml` `session-timeout` |
| chat | `auth.verify-remote`, `auth.verify-url`, `auth.verify-mode`, `auth.session-url`, `auth.cache-seconds` |
| chatbot / ai | `chatbot.api-key`, `chatbot.api-key-required`, `chatbot.cors.allowed-origins` · `aihub.api.key` |

---

## 11. ช่องว่าง / ยังไม่ยืนยัน

1. **branch ใหม่ของ auth ไม่อยู่ในสำเนา** (`feat/login-requires-org-selection-multibranch`) — crm คาดว่า user หลายบริษัทจะได้ `requires_org_selection=true` แต่ develop ให้เฉพาะ s000/service · ต้องเปิด branch นั้นอ่านก่อนสรุปพฤติกรรม login ของ PRD
2. ค่าอายุ token ที่ใช้จริง (realm 3600 vs provision 86400) และ `poc.token.access-idle-seconds` (yml 86400 vs code 900) — ต้องดู Keycloak / env จริง
3. crm **ไม่ refresh token และไม่เรียก auth logout** → ผู้ใช้ถูกเด้งเมื่อครบ `expires_in` · token ค้างใน Redis หลัง logout — ยืนยันแล้วจากการค้นโค้ด (ไม่พบการเรียก) แต่ยังไม่ได้ดูผลบน server
4. sliding expiration เกิดเฉพาะ `GET /triplesale-auth/api/v1/me` · ไม่พบว่า crm เรียกเส้นนี้ → น่าจะไม่มี sliding ในการใช้งานจริง (ยังไม่ยืนยัน)
5. `PATCH /triplesale-auth/api/v1/me/preference` ที่ crm เรียก ไม่มีใน auth develop → sync ภาษาน่าจะล้มทุกครั้ง (ยังไม่ยืนยัน)
6. `GET /me/permission-context` ที่ crm (`ActiveBranch`) และ chat เรียก ไม่มีใน sm develop (changelog บอกว่าถอดออก 20/08)
7. sm: endpoint ที่ `@RequestHeader("Authorization")` บังคับ ไม่ส่ง header → น่าจะ 500 (ไม่มี handler) · token เสียบน endpoint ที่มี `@RequirePermission` → 403 แทน 401
8. sm `SecurityConfig` permitAll ทั้งหมด · endpoint ที่ไม่มี `@RequirePermission` (`/me/*`, `/auth/user-detail`, `/admin/*`, `/documents` เมื่อ formType ไม่รู้จัก, `/master-data/*`) พึ่งการอ่าน token ในโค้ดเท่านั้น
9. ด่าน `_Sup` ของปิดการขาย / ปิดขั้น / มอบหมาย / ส่งต่อ / ส่งกลับ ไม่ตรวจการมองเห็น · ยังไม่ได้อ่านว่าการโหลด lead ในเมธอดเหล่านั้นกรองบริษัทหรือไม่ (ดูไฟล์ 11)
10. ค้นทั้ง repo sm (Java + SQL) ไม่พบการตั้ง `lead_employee_access.revoked_flag` เป็นค่าอื่นนอกจาก `N` — การถอนสิทธิ์น่าจะไม่มี (อาจทำมือในฐาน — ยังไม่ยืนยัน)
11. permission code หลายตัวไม่มีจุดตรวจใน sm/crm (7.3–7.6 แถว "–") · อาจใช้ใน Angular (`triple_sales_web`) หรือ mobile — ไม่ได้อ่านในงานนี้
12. ชื่อ role ที่ crm ใช้แต่ไม่มีใน migration (7.8) — ไม่รู้ว่ามีในข้อมูลตำแหน่งจริงหรือไม่ · RV ใน crm ใช้ `CRM_RV_*` แต่ sm ใช้ `Document_RV_*`
13. `CommonBean.hasRoles()` / `hasRolesAll()` คืน true เสมอ — ไม่ได้ไล่ว่าหน้าไหนยังเรียก
14. `/loginsso` เก็บรหัสผ่านใน session และต่อ string เข้า SQL · ไม่รู้ว่าเปิดถึงจากภายนอกหรือไม่ (ไม่อยู่ใน permitAll · Spring Security ไม่มี rule `/**` ปิดท้าย)
15. KeycloakClient ไม่ตั้ง timeout · SPI ใช้ JDBC connection เดียวต่อ provider instance · รองรับรหัสผ่านข้อความตรง (plaintext)
16. `TEST_CASES.md` ของ auth อ้าง endpoint `visibility-demo`, `management-dashboard` ที่ไม่มีในโค้ด · README ของ common อ้างคลาส `PermissionLevel`, `PermissionContext` ที่ไม่มี
17. `BranchTenantResolver` ไม่มีผล (ไม่มี entity ใช้ `@TenantId`) · `PositionMapping` ใน SPI ไม่ถูกใช้
18. auth `select-org` ไม่ตรวจว่า user อยู่บริษัทนั้น · sm ตรวจเฉพาะ user ทั่วไปที่มี > 1 บริษัท · user ระบบเลือก id อะไรก็ได้ (ไม่ตรวจว่ามีจริง)
19. ไม่ได้อ่าน hint doc `C:\git\triple_sales_web\docs\analysis\02-backend-auth-api-i18n.md` เทียบ (ข้อมูลในไฟล์นี้มาจากโค้ดล้วน)
20. ไม่มี audit log ของ login / logout / เลือกบริษัท / เปลี่ยนสิทธิ์ ในโค้ดที่อ่าน (มีแค่ log ข้อความ + ApiLog ของ crm)

---

## 12. สิ่งที่ระบบใหม่ต้องมี (checklist)

พฤติกรรมที่ต้องคงไว้ (ผู้ใช้คุ้นเคย):
- [ ] login ด้วย username + password · username ไม่สนตัวพิมพ์ (`LOWER(username)` ใน SPI)
- [ ] ขั้นเลือกบริษัทหลัง login เมื่อผู้ใช้มีมากกว่า 1 บริษัท · รายการ = บริษัทที่ใช้งานอยู่และพนักงานผูกไว้ · เรียงตามรหัส · ป้าย `ชื่อ (รหัส)` · มี 1 บริษัท = เข้าเลย · 0 บริษัท = แจ้ง "บัญชีนี้ยังไม่ถูกผูกกับบริษัทใด กรุณาติดต่อผู้ดูแลระบบ"
- [ ] super admin (`s000` / `service`) เลือกบริษัทใดก็ได้ที่ใช้งานอยู่ · ยังไม่เลือก = ใช้ API ธุรกิจไม่ได้ (409 `SELECT_ORG_REQUIRED`) ยกเว้นรายการบริษัท / ข้อมูลตัวเอง / auth
- [ ] สิทธิ์และการมองเห็นคิด**ต่อบริษัทที่เลือก** (ตำแหน่งของบริษัทนั้นเท่านั้น)
- [ ] สิทธิ์ = employee → ตำแหน่ง → role → permission code (มี/ไม่มี) · cache ได้แต่ต้องมีทางล้างทันทีเมื่อแก้ตำแหน่ง/role (เดิม `POST /admin/permissions/refresh` · TTL 10 นาที)
- [ ] ทะเบียน code ตามส่วน 7 (อย่างน้อยทุกตัวที่ถูกตรวจจริง) + role ที่รวมหลาย code (7.9)
- [ ] การมองเห็นโอกาสขาย R1–R9 ครบทุกข้อ (5.6) รวม "ยังไม่มีผู้รับผิดชอบ = ทุกคนในบริษัทเห็น" และ "หัวหน้าเห็นของลูกทีมผ่านลำดับตำแหน่ง" และ "คนทำแทนตามช่วงวันที่"
- [ ] ด่าน "ผู้รับผิดชอบ หรือ หัวหน้า (`_Sup`)" ต่อการกระทำ (5.7)
- [ ] เมนู / ปุ่ม / หน้า ซ่อนตามสิทธิ์ และ**เปิด URL ตรงก็ต้องถูกกัน** (เดิม page guard)
- [ ] หมดอายุ session → แจ้ง "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่" แล้วกลับหน้า login · หน้าเว็บ (ajax / หน้า / API) ต้องไม่ค้าง
- [ ] logout ยืนยันก่อน · ล้างข้อมูลใน browser (รวมประวัติผู้ช่วย AI)
- [ ] ภาษา th / en · ค่าเริ่มไทย · เปลี่ยนได้ทุกหน้า · ธีม light/dark · ขนาดตัวอักษร S/M/L · ตัดสินใจว่าจะจำภาษาข้าม login หรือไม่ (เดิม: ไม่จำ ทุก login = ไทย)
- [ ] ข้อมูลตัวเอง (`/me`): ชื่อ th/en · อีเมล · มือถือ · เบอร์ภายใน · employee id/code · บริษัทที่เลือก (id/code/name) · preference
- [ ] รายงานแต่ละตัวมีสิทธิ์ของตัวเอง (`Report_<CODE>_View`)
- [ ] สิทธิ์แชทแยก (ดู/ตอบ/ผูกลูกค้า/บอท/แอดมินโซเชียล/วิเคราะห์ AI)

ข้อที่ต้องทำดีกว่าเดิม (ช่องโหว่ของระบบเดิม):
- [ ] refresh token จริง (หรือ sliding) ไม่ใช่เด้งออกเมื่อครบอายุ · ใช้ refresh ซ้ำ = ยกเลิกทั้ง session (คงหลักเดิมของ auth)
- [ ] logout ต้อง revoke token ฝั่ง server ทันที · login ได้ทีละที่ (ตาม CLAUDE.md ระบบใหม่)
- [ ] ตรวจว่าบริษัทที่เลือกเป็นของ user จริงตอนเลือก (ไม่ใช่แค่ตัวเลข) และบริษัทยังใช้งานอยู่
- [ ] 401 / 403 / 404 / 409 / 422 ตามมาตรฐานใหม่ · มองไม่เห็น = 404 เสมอ · token เสีย = 401 (ไม่ใช่ 403) · ไม่มี header = 401 (ไม่ใช่ 500)
- [ ] ปิดทุก endpoint โดยค่าเริ่ม (deny by default) · ไม่มี flag ปิดการตรวจสิทธิ์ใน production (`permission.enforce`, `auth.require-token`, `triplesale.page.guard.enabled`, `verify-remote=false`)
- [ ] หน้าจอกับ API ใช้ชุดสิทธิ์เดียวกัน (permission code) ไม่ใช่ชื่อ role ฝั่งหนึ่ง code อีกฝั่ง
- [ ] super admin ระบุด้วยข้อมูล (ไม่ใช่ username ฝังโค้ด หรือชื่อ role หลายแบบ)
- [ ] รหัสผ่านเก็บแบบ hash เท่านั้น (ไม่มี plaintext) · ไม่เก็บรหัสผ่านใน session · SQL ใช้ parameter
- [ ] มี audit: login สำเร็จ/ล้ม · logout · เลือกบริษัท · แก้สิทธิ์
- [ ] ถอนสิทธิ์เข้าถึงโอกาสขาย (`revoked_flag`) มีทางทำจริง
- [ ] ด่าน `_Sup` ต้องตรวจการมองเห็นก่อนทุกการกระทำ (เดิมบางการกระทำไม่ตรวจ)
- [ ] timeout ทุกการเรียกระบบนอก (Keycloak เดิมไม่มี)
- [ ] ลืมรหัสผ่าน (เดิมไม่มี — แค่ให้ติดต่อผู้ดูแล) · ตัดสินใจว่าจะทำหรือไม่ (ยังไม่มีกติกา)
