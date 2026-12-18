# 19 — โครงฐานข้อมูลที่ CRM service (`sm`) ใช้ — ระบบ CRM เดิม

> เอกสารนี้อธิบายตารางที่ระบบเดิมใช้ เพื่อ **ออกแบบใหม่ ไม่ port ตาราง** · อ่านจากสำเนาอ่านอย่างเดียว (`git archive HEAD`)
> `sm` = triplesale-sm develop @a1ba378 · `common` = lib กลาง · ไม่ได้ต่อฐานจริง → ชนิดคอลัมน์ / ขนาด / NOT NULL มาจาก annotation ใน entity และไฟล์ SQL ใน repo เท่านั้น · ที่ไม่ได้ประกาศไว้ = (ยังไม่ยืนยัน)
> ไม่มีค่า secret / ข้อมูลลูกค้าจริงในเอกสารนี้ (ชื่อ property / key เท่านั้น)

**ตัวย่อ path**
- `SM/` = `sm/src/main/java/com/crm/ace/triplesale/`
- `ENT/` = `SM/model/entity/postgres/` (`ms/` = master · `ts/` = transaction)
- `CM/` = `common/src/main/java/com/crm/ace/triplesale/common/`
- `MIG/` = `sm/src/main/resources/db.migration/`
- `DB_PG` = `SM/constant/DB_PG.java` (ชื่อตารางเป็นค่าคงที่ที่นี่)

---

## 0. สรุปสั้น

- ฐาน PostgreSQL schema `backoffice` ฐานเดียว · **ใช้ร่วมกับระบบ O2O / ERP** (ตารางส่วนใหญ่สร้างโดย "datamodule gen" ของ O2O ไม่ใช่โดย `sm` — `MIG/20260929_rv_branch.sql:5-13`)
- `sm` **ไม่สร้างตารางเอง**: `hibernate.hbm2ddl.auto = none` · ไม่มี Flyway / Liquibase (`pom.xml` ไม่มี · ความเห็น `MIG/20260929_rv_branch.sql:11` "โปรเจกต์ไม่มี Flyway — manual apply")
- entity JPA 48 ตัว (master 30 · transaction 18) + ตารางที่ใช้ผ่าน native SQL อย่างเดียวอีก ≈ 30 ตาราง + ตารางเอกสาร 7 ชนิด × 2 (หัว + ไฟล์แนบ) ที่ตั้งชื่อแบบ dynamic
- **ไม่มี FK ประกาศในโค้ด** (ไม่มี `@ManyToOne` เลย · มี `@OneToMany` ตัวเดียวที่ `ENT/ms/SalePerson.java:32-33`) · ความสัมพันธ์อ้างด้วย "ชุดสามช่อง" `<x>id` / `<x>code` / `<x>name` ที่คัดลอกค่าลงแถว (ระบบเดิมเรียก sref)
- บริษัท = คอลัมน์ `ggwbranchid` (ไม่ใช่ `businessentityid`) · ค่า `0` = ของกลางทุกบริษัท (`COMMON_GGWBRANCH_ID = 0`)
- id เป็นตัวเลข (`numeric(10,0)` / `bigint`) ออกจากตาราง `genid` (ไม่ใช่ sequence ไม่ใช่ UUID)

---

## 1. การต่อฐาน / config (ชื่อ property เท่านั้น)

| เรื่อง | ชื่อ property / key | ที่มา |
|---|---|---|
| Vault | `spring.cloud.vault.host` · `.port` · `.scheme` · `.authentication` (= `TOKEN`) · `.token` (= env `VAULT_TOKEN`) · `.kv.backend` (= `authen`) | `sm/src/main/resources/application.yml` |
| path ความลับฐาน | Vault path `authen/data/triplesale` | `SM/config/VaultConfig.java:32` |
| key ในความลับ | `postgres.jdbcUrl` · `postgres.username` · `postgres.password` · `postgres.driverClassName` | `VaultConfig.createDataSource` |
| api key อื่น | Vault path `authen/data/apikeysecret` | `SM/config/VaultConfig.java:30` |
| Redis | Vault key `redis.host` · `redis.port` · `redis.password` (อ่านจาก path ความลับฐานเดียวกัน `VaultConfig.java:90`) | `SM/config/RedisConfig.java:30-32` |
| statement timeout | `triplesale.postgres.statement-timeout-ms` (ค่าเริ่ม 110000 · 0 = ไม่ตั้ง) → `connectionInitSql = "SET statement_timeout = …"` | `SM/config/VaultConfig.java:25`, `:36` |
| Hikari | max pool 20 · minIdle 2 · idleTimeout 30000 · maxLifetime 300000 · connectionTimeout 15000 · leakDetection 60000 | `VaultConfig.createDataSource` |

**DataSource / JPA**
- `postgresDataSource` (@Primary) และ `gwbods` (prefix `postgres` เดียวกัน = **ฐานเดียวกัน 2 pool**) (`SM/config/DataSourceConfig.java`)
- `PgDataSourceConfig`: `@EnableJpaRepositories(basePackages = "com.crm.ace.triplesale.repository.postgres")` · `packagesToScan = "com.crm.ace.triplesale.model.entity.postgres"` · `hibernate.hbm2ddl.auto = none` · `PostgreSQLDialect` · `postgresTransactionManager` (JpaTransactionManager) · `postgresJdbcTemplate` (@Primary)
- `gwboTemplate` (JdbcTemplate บน `gwbods`)
- `ReferenceDataSourceCheck` ตรวจตอนเริ่มว่า JdbcTemplate ที่ reference cascade ใช้ อยู่ DataSource เดียวกับ `postgresTransactionManager` หรือไม่ · ต่างกัน = ปิดฟีเจอร์ cascade (log ขึ้นต้น `[reference-cascade] DISABLED:`) — ดูไฟล์ 13 หัวข้อ 4
- ค่าตั้งอื่นในฐาน: ตาราง `conf_parametervalue` (key/value) อ่านผ่าน `ConfigServiceImpl` cache `config-param` 1 วัน · key ที่โค้ดใช้: `TripleSale.ERP.ApiKey` · `TripleSale.ERP.AppBaseUrl` · `TripleSale.ERP.AppContextPath` · `TripleSale.ERP.DrilldownApiKey` · `TripleSale.ERP.GetDrilldownUri` · `TripleSale.ERP.GetStandardDataUri` · `TripleSale.ERP.PostStandardDataUri` · `TripleSale.ERP.PrecheckTimeoutMs` · `TripleSale.ERP.UploadUri` · `TripleSale.MATERIAL_FILTER_BY_GROUP_FLAG` · `TripleSale.MATERIAL_FILTER_GROUP_ID` · `TripleSale.O2O.ApiKey` · `TripleSale.O2O.DeleteUri` · `TripleSale.O2O.FileBaseUrl` · `TripleSale.O2O.UploadUri` · `TripleSale.RV.SOURCE_MARKER` (เลิกใช้: `TripleSale.DOMAIN_ERP`)
  - **api key เก็บเป็นข้อความธรรมดาในตาราง** (`MIG/migration.sql:226-232`, `:294-303` ใช้ placeholder ใน repo ไม่มีค่าจริง) · ระบบใหม่ต้องเก็บใน Vault

---

## 2. รูปแบบคอลัมน์ร่วม

### 2.1 class ฐานของ entity (`SM/model/dto/`)

| class | คอลัมน์ | หมายเหตุ |
|---|---|---|
| `BaseMS` (master) | `status` (`StatusConverter`) · `createby` (Long ค่าเริ่ม 0) · `removestatus` (`RemoveStatusConverter` ค่าเริ่ม `NOT_REMOVE`) · `usagestatus` (`UsageStatusConverter` ค่าเริ่ม `RELEASE`) | |
| `BaseMSI` (แถวลูกของ master) | `detailorderno` int · `description` | |
| `BaseTS` (transaction) | `status` · `createby` · `removestatus` | `modifiedtimestamp` ถูก comment ออก |
| `BaseTSI` (แถวลูกของ transaction) | `@Id detailorderno` int · `remark` | |

### 2.2 ความหมายคอลัมน์ที่เจอทุกตาราง

| คอลัมน์ | ความหมาย | ค่า |
|---|---|---|
| `id` | PK ตัวเลข | ออกจาก `genid` (`GenIdServiceImpl` `REQUIRES_NEW`) |
| `code` / `name` | รหัส / ชื่อ (master) | |
| `txno` / `txtype` / `txdate` | เลขเอกสาร / ชนิด / วันที่ (transaction) | `txno` ไม่มี unique ในโค้ด / SQL ที่เห็น |
| `status` | สถานะเอกสาร | ข้อความ เช่น `new1`, `active1` (ค่าต่อตารางดูไฟล์ของเรื่องนั้น) |
| `removestatus` | ลบแบบ soft | `remove` = ลบ · อื่น = ยังอยู่ · query ทั่วไปกรอง `removestatus <> 'remove'` |
| `usagestatus` | สถานะใช้งาน master | ค่าเริ่ม `RELEASE` (ค่าอื่นดู `UsageStatusConverter` — ยังไม่ยืนยันรายการครบ) |
| `createby` | id ผู้สร้าง | ตัวเลข (บางตารางเป็น varchar — `ggwschedule.createby` ถูกแก้เป็น `varchar(50)` ที่ `MIG/migration.sql:4`) |
| `createtime` | เวลาสร้าง | ไม่มีคอลัมน์ "แก้ล่าสุดโดย / เมื่อ" ในตาราง transaction ส่วนใหญ่ (`modifiedtimestamp` ถูก comment ออกจาก `BaseTS`) |
| `ggwbranchid` / `ggwbranchcode` / `ggwbranchname` | บริษัทเจ้าของแถว | `0` = ของกลาง · เพิ่มทีหลังด้วย `bigint NOT NULL DEFAULT 0` (`MIG/20260810_*`, `20260813_*`, `20260819_*`) |
| `flow_refdoctype` / `flow_refdocno` | เอกสารต้นทาง (เช่น Lead) | ข้อความ ไม่ใช่ id |
| `parent_refdoctype` / `parent_refdocno` | เอกสารแม่ | |
| `user_owner` / `role_owner` / `user_destination` / `role_destination` | เจ้าของ / ปลายทาง workflow ของ O2O | ข้อความ |
| `<x>id` / `<x>code` / `<x>name` | อ้าง master แบบคัดลอก (sref) | ไม่มี FK · ชื่อเปลี่ยนที่ master ต้องตามแก้ (reference cascade) |
| `attachfile` / `downloadattachfile` | path ไฟล์ / URL ดาวน์โหลด | |

- ชนิดที่เห็นใน DDL ของ repo: id `numeric(10,0)` · code `varchar(50)` · name `varchar(250)` · ข้อความส่วนใหญ่ `NOT NULL DEFAULT ''` (ค่าว่างแทน null) · วันเวลา `timestamp` (ไม่มี time zone) · ตัวอย่าง `MIG/20260727_schedule_switch_from_ggwschedule.sql`, `MIG/20260803_satisfaction_table.sql`

---
## 3. entity JPA — master (`ENT/ms/`, 30 ตัว)

> คอลัมน์ทุกตัวของ class ฐานไม่เขียนซ้ำ · `*` = triplet `id/code/name` · L = ความยาวที่ประกาศใน `@Column` · ไม่ระบุ = ไม่ได้ประกาศ (ยังไม่ยืนยันชนิดจริงในฐาน) · PK = `id` เว้นแต่ระบุ · ไม่มีตัวไหนประกาศ unique / FK
> "ใช้ใน" = ไฟล์ที่อ้างค่าคงที่ใน `DB_PG` หรือ repository ของ entity (ดูไฟล์ 13 หัวข้อ 1 สำหรับ endpoint)

| entity (ไฟล์:บรรทัด `@Table`) | ตาราง | ฐาน | คอลัมน์ (นอกจาก class ฐาน) | ใช้ใน |
|---|---|---|---|---|
| `ActivityGroup` (`ms/ActivityGroup.java:15`) | `activitygroup` | BaseMS | id, code, name | `ActivityGroupRepository`, `DashboardRepository`, `ContactWriteServiceImpl`, `LeadReadServiceImpl` |
| `ActivityStep` (`ms/ActivityStep.java:13`) | `activitystep` | BaseMS | id, code, name, activitygroup*, sla | `ActivityStepRepository`, `DrilldownRepository`, `LeadReadServiceImpl` |
| `AttachFileType` (`ms/AttachFileType.java:10`) | `attachfiletype` | — | id, code, name | `AttachFileTypeRepository` (M-attach-file-types) |
| `Branch` (`ms/Branch.java:13`) | `ggwbranch` | BaseMS | id, code, name, active (L1, ค่าเริ่ม `Y`) | **ตารางบริษัท** · `MasterReadServiceImpl`, `TokenManagerServiceImpl` |
| `BusinessBranch` (`ms/BusinessBranch.java:22`) | `branch` | BaseMS · `@Immutable` | id, code, name, ggwbranchid, ggwbranchcode (L50), ggwbranchname (L250) | **สาขาภายในบริษัท** (ใช้ใน RV) · `BusinessBranchRepository` |
| `BusinessType` (`ms/BusinessType.java:11`) | `businesstype` | — | id, code, name | `BusinessTypeRepository` |
| `CommunicationType` (`ms/CommunicationType.java:11`) | `communicationtype` | — | id, code, name | `CommunicationTypeRepository` |
| `ConfParameterValue` (`ms/ConfParameterValue.java:9`) | `conf_parametervalue` | — | **PK `config_key`**, config_value | `ConfParameterValueRepository` (ค่าตั้ง) |
| `ContactType` (`ms/ContactType.java:9`) | `contacttype` | — | id, code, name | `ContactTypeRepository` |
| `Country` (`ms/Country.java:10`) | `ggwcountry` | — | id, code, name, name_th, phonecountry_code, phonenumber_format, active (`BooleanYN`) | `CountryRepository` |
| `Currency` (`ms/Currency.java:14`) | `currency` | BaseMS | id, code, name | `CurrencyRepository` |
| `District` (`ms/District.java:10`) | `ggwdistrict` | — | id, code, name, name_th, active | `DistrictRepository`, `LeadReadServiceImpl` |
| `Employee` (`ms/Employee.java:17`) | `employeeemployee` | BaseTS | id, code, name, create_by, create_date, modify_by, modify_date, version (BigDecimal), active, first_name_th, last_name_th, first_name_en, last_name_en, home_phone_number, phone_number, email, working_date, address1, address2, post_code, ms_sub_district*, ms_district*, ms_province*, ms_department*, ms_prefix_id (BigDecimal)/code/name, username, attachfile, downloadattachfile | **พนักงาน + key ผูก login (`username`)** · ใช้หลายที่ (`EmployeeRepository`, `MovementTypeCustomRepository`, `ContactReadServiceImpl`, `LeadRead/WriteServiceImpl`, `MasterReadServiceImpl`, `ScheduleServiceImpl`, `TokenManagerServiceImpl`, `PermissionUtil`, `CM/.../AccessControlCoreImpl`) · มีข้อมูลส่วนบุคคล (เบอร์ อีเมล ที่อยู่) |
| `ExchangeRate` (`ms/ExchangeRate.java:21`) | `exchangerate` | BaseMS | id, code, name, exchangerate (BigDecimal), valid_from, currency* | `ExchangeRateRepository` |
| `FiscalYear` (`ms/FiscalYear.java:15`) | `ggwfiscalyears` | BaseTS | id, code, name, effectivedate, yearvalue | `FiscalYearRepository` |
| `LoanType` (`ms/LoanType.java:9`) | `loantype` | — | id, code, name | `LoanTypeRepository` |
| `MainCustomerKey` (`ms/MainCustomerKey.java:23`) | `ggwmaincustomerkey` | BaseMS | id, code, name, taxinvoiceinfo, updatemaster, prospect_taxid, prospect_tel, phone, taxid, branchno, branchname, ggwbranch*, begindate, issuedate, expiredate, sex, birthdate, income, age, fax, email, facebook(+id), lineid, uid, twitter(+id), instagram(+id), address (text), district_t, city_t, country_t, zipcode, image, downloadimage, country*, district*, occupation*, member*, city*, businesspartner*, prospect* | ข้อมูลหลักลูกค้า (ข้อมูลส่วนบุคคลเต็ม) · `ContactFacade`, `MainCustomerKeyServiceImpl` |
| `MarketingChanel` (`ms/MarketingChanel.java:13`) | `marketingchanel` | BaseTS | id, code, name, marketinggroup* | `MarketingChanelRepository` |
| `Material` (`ms/Material.java:16`) | `material` | BaseMS | id, code, name, description, barcode, material_image, downloadmaterial_image, weight, do_stock, do_batch, standard_purchase_price, standard_sale_price, baseunit*, weightunit*, materialsubgroup*, materialgroup*, name_en, description_en, do_serial, name_l3, name_l4, product_condition | สินค้า · `MaterialRepository` (ใช้ใน RV / Lead) |
| `MaterialGroup` (`ms/MaterialGroup.java:14`) | `materialgroup` | BaseMS | id, code, name | `MaterialGroupRepository` |
| `MaterialType` (`ms/MaterialType.java:17`) | **`material`** (ตารางเดียวกับ `Material`) | — | id, code, name | `MaterialTypeRepository` — map ผิดตาราง (ไฟล์ 13 หัวข้อ 1) |
| `MovementType` (`ms/MovementType.java:13`) | `movementtype` | BaseMS | id, code, name, description, name_en, name_l3, name_l4 | ประเภทรายการ (ใช้เป็น "ประเภท Lead/สินค้า") · `MovementTypeCustomRepository`, `ContactActivityReadServiceImpl`, `LeadReadServiceImpl` |
| `Nationality` (`ms/Nationality.java:10`) | `ggwnationality` | — | id, code, name, name_th, active | `NationalityRepository` |
| `Occupation` (`ms/Occupation.java:10`) | `occupation` | — | id, code, name_en, name, active | `OccupationRepository` |
| `Province` (`ms/Province.java:10`) | `ggwprovince` | — | id, code, name, name_th, active | `ProvinceRepository` |
| `ReceiveMethod` (`ms/ReceiveMethod.java:20`) | `receivemethod` | BaseMS | id, code, name, is_cash, is_creditcard, is_transfer, is_check, is_voucher, is_thirdparty, is_gl | วิธีรับชำระ · `ReceiveMethodRepository`, `RvWriteServiceImpl` |
| `SaleGroup` (`ms/SaleGroup.java:13`) | `salegroup` | BaseMS | id, code, name | `SaleGroupRepository` |
| `SalePerson` (`ms/SalePerson.java:12`) | `saleperson` | BaseTS | id, code, name, description, phone, email, facebook, lineid, employee* · `@OneToMany(LAZY) @JoinColumn("salepersonid")` → `SalePersonGroupItem` (`:32-33`) | `SalePersonRepository`, `ContactRead/WriteServiceImpl`, `LeadReadServiceImpl`, `PermissionUtil` |
| `SalePersonGroupItem` (`ms/SalePersonGroupItem.java:10`) | `salepersonsalegroupitem` | — | **`@Id salegroupid`** (`:12`), salegroupcode, salegrouname [สะกดตามโค้ด], salepersonid, detailorderno, description | PK ใน JPA = `salegroupid` อย่างเดียว → พนักงานหลายคนในกลุ่มเดียวกันจะชน identity ใน session (ยังไม่ยืนยันผลจริง) |
| `SubDistrict` (`ms/SubDistrict.java:10`) | `ggwsubdistrict` | — | id, code, name, ms_district_id, name_th, post_code, active | `SubDistrictRepository` |

---

## 4. entity JPA — transaction (`ENT/ts/`, 18 ตัว)

| entity (ไฟล์:บรรทัด `@Table`) | ตาราง | PK | คอลัมน์ (นอกจาก class ฐาน) | ใช้ใน |
|---|---|---|---|---|
| `ContactActivity` (`ts/ContactActivity.java:18`) | `contactactivity` | id | txno, txtype, txdate (LocalDate), work_record_date (`timestamp` — `MIG/20260818_contactactivity_work_record_date.sql`), remark, createtime, flow_refdoctype/no, parent_refdoctype/no, user_owner, role_owner, user_destination, role_destination, content, next_step, lead_txno, contact_from, schedule_txno, priority (`PriorityConverter`), send_sms, send_email, copy_send_email, topic, detail, notifier_name, topic_detail, answer_detail, time_check_in/out, latitude/longitude_check_in/out, est_1..5, assign_to*, saleperson*, ggwbranch*, contacttype*, procedure*, status* (statusid/code/name), proceduregroup*, document_category*, prospect*, communicationtype*, createby*, movementtype* | บันทึกการติดต่อ · `ContactActivityRepository`, `DrilldownRepository`, `ContactActivityReadServiceImpl`, `LeadRead/WriteServiceImpl` · **อ้าง Lead ด้วย `lead_txno` (ข้อความ)** · มีพิกัด GPS |
| `GenId` (`ts/GenId.java:13`) | `genid` | **`genkey`** | totalcount, lastid, description, createby, modifiedtimestamp (+ `genidtype`, `expression` ที่ SQL seed ใช้ `MIG/20260819_genid_seed_missing_keys.sql`) | ตัวออก id ทุกตาราง |
| `Lead` (`ts/Lead.java:13`) | `lead` | id | txno, txtype, txdate, remark, createtime, refdocno, flow_*, parent_*, user/role owner/destination, lead_status (`LeadStatusConverter`), active_status, lead_type, lead_demand (text), amount, referral, target_month, assign_to*, salegroup*, ggwbranch*, target_year*, employee*, document_category*, prospect*, createby*, movementtype* | **Opportunity ในคำศัพท์ใหม่** · ใช้มากที่สุด (78 จุด) · `LeadRepository`, `DashboardRepository`, `DrilldownRepository`, `SalesRepository`, `ContactActivityReadServiceImpl`, `LeadRead/WriteServiceImpl`, `RvWriteServiceImpl`, `ScheduleServiceImpl`, `PermissionUtil` |
| `LeadActivityStatusItem` (`ts/LeadActivityStatusItem.java:35`) | `leadactivitystatusitem` | `@IdClass(leadid, detailorderno)` (`:36`, `:41`, `:45`) | changedate, cac_txno, prev_lead, wfs_refdocno, wfs_refdoctype, wfs_detailorderno, changestep_status, duration (Double), rework_status, salegroup*, assign_to*, saleperson*, from_procedure*, emp_login*, from_proceduregroup*, procedure*, proceduregroup*, from_assign_to*, prospect* | ประวัติเปลี่ยนขั้น / ผู้รับผิดชอบของ Lead (72 จุด) |
| `LeadMaterial` (`ts/LeadMaterial.java:11`) | `leadmaterialitem` | `@IdClass(LeadMaterialId(id, detailOrderNo))` (`:12`) · BaseTSI | leadid, materialid, materialcode, materialName (ชื่อคอลัมน์ implicit) | สินค้าที่สนใจใน Lead |
| `LeadTagItem` (`ts/LeadTagItem.java:18`) | `leadtagitem` | `@IdClass(leadid, detailorderno)` (`:19`) | tag* | แท็กของ Lead |
| `Prospect` (`ts/Prospect.java:19`) | `ggwprospect` | id | 117 คอลัมน์: usagestatus, customertype, customertel, convenient_time, convenient, contact_date, country, remark, prospect_phone1..3, prospect_tel1..3, prospect_fax, phonecountry_code, prospect_email, prospect_line, prospect_facebook, prospect_twitter, prospect_instragram, id_card, birthdate, sex, age, nationality, refferal, referral_tel, workplace_*, referral_relate, taxid, taxbranch, contact_business, contact_position, current_* (ที่อยู่ปัจจุบัน), senddoc_* (ที่อยู่ส่งเอกสาร), saleperson*, employee* (เพิ่ม `MIG/20260910_ggwprospect_employee_columns.sql`), sale_person*, proceduregroup*, procedure*, country*, contact_back*, current_city*/country*/district*/subdistrict*, marketingchanel*, senddoc_city*/country*/district*/subdistrict*, sale_group*, ggwbranch*, occupation*, businesstype*, attachfile, downloadattachfile | ลูกค้ามุ่งหวัง · **ข้อมูลส่วนบุคคลหนัก (เลขบัตร วันเกิด เบอร์ อีเมล ที่อยู่)** · `ProspectRepository` + 10 ไฟล์ |
| `ProspectAttachItem` (`ts/ProspectAttachItem.java:19`) | `ggwprospectattachitem` | `@IdClass(ggwprospectid, detailorderno)` (`:20`, `:25-29`) | attachfile, description, attachfiletype* | ไฟล์แนบลูกค้า (ย้ายข้อมูลเก่าที่ `MIG/20260826_prospect_attach_item_migrate.sql`) |
| `Rv` (`ts/Rv.java:33`) | `rv` | id (`:38-40`) | ดูหัวข้อ 7 | ใบรับเงิน |
| `RvAttachItem` (`ts/RvAttachItem.java:17`) | `rvattachitem` | `@IdClass(RvItemId(rvid, detailorderno))` (`:18`) | attachfile (L250), description (L250), attachfiletype* | |
| `RvMaterialItem` (`ts/RvMaterialItem.java:22`) | `rvmaterialitem` | `@IdClass(RvItemId)` (`:23`) | ดูหัวข้อ 7 | |
| `RvPaymentItem` (`ts/RvPaymentItem.java:20`) | `rvpaymentitem` | `@IdClass(RvItemId)` (`:21`) | ดูหัวข้อ 7 | |
| `Satisfaction` (`ts/Satisfaction.java:17`) | `satisfaction` | id | code (L50 NN), prospect*, ggwbranch* · DDL เต็มใน `MIG/20260803_satisfaction_table.sql` (customer_gender, customer_age, customer_status, customer_country, customer_job, customer_marketing_channel_1..7, customer_marketing_other, customer_reason_1..6, customer_reason_other, satisfaction_* 14 ช่อง — `varchar(10)`/`varchar(1000)`) | แบบสอบถามความพึงพอใจ · `ContactWriteServiceImpl` · entity map แค่บางคอลัมน์ (ยังไม่ยืนยันว่าส่วนที่เหลือเขียนผ่าน native SQL) |
| `Schedule` (`ts/Schedule.java:17`) | `schedule` | id | txno, txtype, txdate, remark, createtime, startdate, duedate, enddate, flow_*, parent_*, user/role owner/destination, schedule_type, lead_txno, topic, detail, appointment_status, task_status (`TaskStatusConverter`), all_day (L1 `BooleanYN`), workflowstep, activitygroup*, activitystep*, appointment_date (LocalDate), appointment_time (LocalTime), assign_to*, task_assignee*, ggwbranch*, document_category*, prospect*, createby*, movementtype* | นัดหมาย / งาน · ย้ายจาก `ggwschedule` (`MIG/20260727_schedule_switch_from_ggwschedule.sql:1-12`) · อ้าง Lead ด้วย `lead_txno` |
| `SunProspectInfo` (`ts/SunProspectInfo.java:16`) | `sunprospectinfo` | id | 170 คอลัมน์: code (L50 NN), name (L250), usagestatus (NN), txdate, researcher (L250 NN) แล้วกลุ่ม `cs_` (5) · `mb_` (29) · `cb_` (29) · `pls_` (2) · `ls_` (10) · `le_` (2) · `doc_` (4) · `cus_` (81) · `crm_` (1) ส่วนใหญ่ L250 NN | ข้อมูลสำรวจลูกค้าเชิงลึก (สินเชื่อ) · `SunProspectInfoRepository`, `DrilldownRepository`, `ContactWriteServiceImpl` · **migration เติมคอลัมน์ลงตาราง `ggwsunprospectinfo` (คนละชื่อ)** (`MIG/20260724_sun_missing_columns.sql:14`) → มี 2 ตารางหรือไม่ = ยังไม่ยืนยัน |
| `Tag` (`ts/Tag.java:16`) | `ggwtag` | id | status, createby, removestatus, code, name, usagestatus, color_code, ggwbranchid (ไม่สืบ class ฐาน) | `TagRepository`, `LeadRead/WriteServiceImpl` |
| `WorkflowStep` (`ts/WorkflowStep.java:36`) | `workflowstep` | id (`:41-43`) | คล้าย `Lead` + lead_txno, workflowstep_status (`WorkflowStepStatusConverter`) | ขั้นงาน workflow ของ Lead (51 จุด) |
| `WorkflowStepActivityStatusItem` (`ts/WorkflowStepActivityStatusItem.java:26`) | `workflowstepactivitystatusitem` | `@IdClass(workflowstepid, detailorderno)` (`:27`) | คล้าย `LeadActivityStatusItem` ไม่มี `wfs_*` | ประวัติขั้นงาน |

---
## 5. ตารางที่ใช้ผ่าน native SQL อย่างเดียว (ไม่มี entity)

> ชื่อตารางจาก `DB_PG` (บรรทัดในวงเล็บ) · คอลัมน์ = ที่เห็นใน SQL ของ `sm` เท่านั้น (ไม่ครบทั้งตาราง) · ชนิด = (ยังไม่ยืนยัน) เว้นแต่มี DDL ใน `MIG/`

| ตาราง (`DB_PG` บรรทัด) | คอลัมน์ที่โค้ดใช้ | หน้าที่ | ใช้ใน |
|---|---|---|---|
| `leadresponsibleitem` (`:47`) | leadid, res_employeeid | ผู้รับผิดชอบ Lead ที่ไม่ใช่ตาม workflow | `LeadRead/WriteServiceImpl`, `PermissionUtil` (การมองเห็น) |
| `leadcurrentstepitem` (`:53`) | leadid, detailorderno, ref_txno, activitygroupid/name, activitystepid/name | ขั้นปัจจุบันของ Lead | `ContactActivityReadServiceImpl`, `LeadRead/WriteServiceImpl` |
| `lead_employee_access` (`:46`) | lead_id, position_id, employee_id, first_granted_at, last_granted_at, revoked_flag | ตารางสรุป "ใครเห็น Lead ไหน" (สร้างโดย CRM) | `LeadReadServiceImpl:597`, `:625`, `PermissionUtil` · DDL `MIG/20260809_lead_access_tables.sql` · PK เปลี่ยนเป็น `(lead_id, position_id, employee_id)` ใน `MIG/20260824_lead_employee_access_employee_id.sql` · backfill `MIG/20260826_lead_employee_access_backfill_responsible.sql` |
| `position_closure` (`:36`) | ancestor_position_id, descendant_position_id, depth | ต้นไม้ตำแหน่งแบบ closure table (หัวหน้า → ลูกน้องทุกชั้น) | `LeadReadServiceImpl`, `PermissionUtil` · DDL `MIG/20260809_lead_access_tables.sql` · เพิ่ม `ggwbranch*` ใน `MIG/20260810_ggwbranch_tenant_columns.sql` |
| `positionposition` (`:41`) | id, ggwbranchid | ตำแหน่ง (ต้นไม้องค์กร) แยกบริษัท | `PermissionUtil`, `LeadRead/WriteServiceImpl`, `CM/service/impl/AccessControlCoreImpl.java:37-38` |
| `positionpositionrolepositionitem` (`:43`) | positionid, rolepositionname | ตำแหน่ง → role | `PermissionUtil`, `AccessControlCoreImpl` |
| `role_permission` (`:45`) | role_code, permission_code · PK `(role_code, permission_code)` | role → permission | DDL `MIG/20260731_permission_access_control.sql` |
| `permission` (`CM/constant/RbacTables.java`) | code (PK `varchar(120)`), name, type, parent_code, element_type, screen, action_desc, orderno | รายการสิทธิ์กลาง | DDL + seed `MIG/20260731_permission_access_control.sql`, `MIG/20260817_rv_permission_per_controller.sql`, `MIG/20260923_customer_support_lead_all_view.sql` |
| `employeeemployeesubpositionitem` (`:27`) | employeeid, positionid | พนักงาน → ตำแหน่ง (หลายตำแหน่งได้) | `PermissionUtil`, `MasterReadServiceImpl`, `MovementTypeCustomRepository`, `LeadRead/WriteServiceImpl`, `AccessControlCoreImpl` |
| `employeeemployeetradingbranchitem` (`:29`) | employeeid, ggwbranchid | พนักงานทำงานได้ในบริษัทไหน | `MasterReadServiceImpl`, `LeadRead/WriteServiceImpl` |
| `employeeemployeecoverforitem` (`:35`) | employeeid, cover_employeeid, valid_from, valid_to | ทำงานแทน (ช่วงเวลา) | `PermissionUtil` |
| `workflowstepconfig` (`:66`) | id, movementtypeid, removestatus | ตั้งค่า pipeline ต่อประเภท Lead | `ActivityGroupRepository`, `MovementTypeCustomRepository`, `LeadRead/WriteServiceImpl` |
| `workflowstepconfiggrouppipelineitem` (`:67`) | workflowstepconfigid, activitygroupid/code/name, orderno | กลุ่มขั้น (stage) ใน pipeline | seed `MIG/20260724_config1004400007_pipeline.sql` |
| `workflowstepconfigsteppipelineitem` (`:68`) | id, workflowstepconfigid, activitygroup*, activitystep*, employeeid, positionid, orderno, attachfile | ขั้นย่อยใน pipeline + ผู้รับผิดชอบ | `LeadRead/WriteServiceImpl` |
| `movementtyperule` (`:94`) | id, txtypeto | กติกาเปลี่ยนประเภทเอกสาร | `DashboardRepository`, `ContactActivityReadServiceImpl`, `LeadRead/WriteServiceImpl`, `MasterReadServiceImpl` |
| `movementtyperulemovementtyperuleitem` (`:95`) | movementtyperuleid, detailorderno, movementtypefromid, movementtypeto* | คู่ from → to | (เหมือนข้างบน) |
| `movementtypetxtypeitem` (`:83`) | movementtypeid, txtype, is_createnew | ประเภทไหนใช้กับเอกสารชนิดไหน | `MovementTypeCustomRepository`, `ContactActivityReadServiceImpl`, `LeadReadServiceImpl` |
| `activitygrouppositionitem` (`:63`) | activitygroupid, positionid | ตำแหน่งที่ใช้ขั้นงานได้ | `MovementTypeCustomRepository`, `MasterReadServiceImpl` |
| `holidayyearholidayitem` (`:62`) | holidaydate | วันหยุด (คิด SLA) | `DrilldownRepository` |
| `outlet` (`:113`) | id, code, removestatus, usagestatus | หน้าร้าน | `ReceiveMethodRepository` |
| `outletreceivemethoditem` (`:115`) | outletid, receivemethodid | วิธีรับชำระต่อหน้าร้าน | `ReceiveMethodRepository` |
| `wfmanageprintform` (`:118`) | formcode, formname, formpath, maximum, exportto, bdname, enable, showform, movementtypecode, state | ฟอร์มพิมพ์ของ ERP | `RvReadServiceImpl` · เพิ่ม `ggwbranch*` ใน `MIG/20260810_ggwbranch_tenant_columns.sql` |
| `systemparametersystemparameter` (`:122`) | id, code, removestatus | หัวค่าตั้งระบบ | `MasterReadServiceImpl` |
| `systemparametersystemparameterparamitem` (`:124`) | systemparameterid, keyname, keyvalue | ค่าตั้งรายตัว | `MasterReadServiceImpl` |
| `users` (`:127`) | user_name, ggwbranchid (+ อื่น ยังไม่ยืนยัน) | ผู้ใช้ login ของ O2O | `TokenManagerServiceImpl` · index `users_branch_username_idx (ggwbranchid, lower(user_name))` (`MIG/20260811_auth_tables_ggwbranch.sql`) |
| `usersdetail` (`RbacTables.USERS_DETAIL`) | users_id, position_id | user → ตำแหน่งเมนูของ O2O (CRM ไม่ใช้ผูกสิทธิ์) | ความเห็น `CM/constant/RbacTables.java` |
| `position` (`RbacTables.POSITION`) | — | ทะเบียนเมนู/ปุ่มของ O2O (CRM ไม่ใช้) | ความเห็นใน `RbacTables` |
| `user_preference` (`:128`) | username (PK `varchar(150)`), user_id bigint, lang `varchar(10)`, theme `varchar(20)`, font_size `varchar(5)`, created_at, updated_at (`timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`) | ค่าหน้าจอของผู้ใช้ (สร้างโดย CRM) | `UserPreferenceServiceImpl` · DDL `MIG/20260729_user_preference.sql` |
| `ggwmaincustomerkeyhistoryitem` | prospectid | ประวัติข้อมูลหลักลูกค้า | เห็นแค่ใน index (`MIG/20260927_manual_indexes_backfill.sql`) · โค้ดที่ใช้ = ยังไม่ยืนยัน |
| `redtablereference` | — | ตารางอ้างอิงของ ERP | เห็นในความเห็น `ContactWriteServiceImpl.java:769` เท่านั้น |
| `information_schema.*` | — | ตรวจว่าตาราง/คอลัมน์มีจริง | reference cascade (ไฟล์ 13 หัวข้อ 4) |

- ชื่อแบบ `ggwlead`, `ggwleadactivitystatusitem`, `ggwsaleperson`, `ggwworkflowstep`, `ggwactivitystep`, `ggwquotation`, `steppipelineitem` เจอ**ในความเห็น / DTO เท่านั้น** ไม่อยู่ใน SQL ที่รัน (เช่น `SM/model/dto/response/LeadDetailResDTO.java:10`, `DB_PG.java:65`) = ชื่อตารางของ ERP ที่ใช้เทียบช่อง
- ตาราง `ggwschedule`, `ggwcontactactivity` ถูก ALTER ใน `MIG/migration.sql:4-37`, `:122`, `:197` แต่โค้ดปัจจุบันใช้ `schedule`, `contactactivity` → ตารางเก่ายังอยู่ในฐาน (ยังไม่ยืนยัน)

---

## 6. ตารางเอกสารขาย (Documents · 7 ชนิด)

ชื่อตารางมาจาก enum `SM/model/enums/DocumentFormType.java:23-40` (whitelist) · SQL dynamic ใน `SM/repository/postgres/DocumentRepository.java`

| enum | ตารางหัว | ตารางไฟล์แนบ (`code + "attachitem"` `:75-76`) | FK ไฟล์แนบ (`code + "id"` `:80-81`) | `txType` (ERP · ใช้ขึ้นต้นเลข `txno` `DocumentServiceImpl.java:197`) | หมายเหตุ |
|---|---|---|---|---|---|
| `FORM_INTENT` | `formintent` | `formintentattachitem` | `formintentid` | CJ | |
| `FORM_LOAN` | `formloan` | `formloanattachitem` | `formloanid` | CA | |
| `LOAN_AGREEMENT` | `loanagreement` | `loanagreementattachitem` | `loanagreementid` | LA | |
| `PRELOAN_APPROVE` | `preloanapprove` | `preloanapproveattachitem` | `preloanapproveid` | CP | `ggwbranch*` เพิ่มใน `MIG/20260813_preloanapprove_ggwbranch.sql` |
| `PROPERTY_CONTRACT` | `propertycontract` | `propertycontractattachitem` | `propertycontractid` | PC | |
| `SERVICE_CONTRACT` | `servicecontract` | `servicecontractattachitem` | `servicecontractid` | SC | |
| `FORM_SUN` | `formsun` | `formsunattachitem` | `formsunid` | LAF | ≈400 คอลัมน์ (ความเห็น `DocumentRepository.java:87`) · `ls_family_avg_expense/income` เปลี่ยนเป็น `varchar(210)` (`MIG/20260817_formsun_ls_family_numeric_to_varchar.sql`) |

**คอลัมน์หัวเอกสารที่ `sm` ใช้ร่วมกันทั้ง 7 ตาราง**
- list (`DocumentRepository.java:74-78`): `id`, `txno`, `txdate`, `status`, `createby`, `customerintercode`, `customerintername` (ชื่อจาก enum), `receive_bycode`, `receive_byname`, `receive_date`, `description`, `remark`, `flow_refdoctype`, `flow_refdocno`, `exists_txno`
- กรอง: `removestatus <> 'remove'` · `ggwbranchid = <บริษัท>` (`:40-44`) · `hasGgwBranch()` คืน true ทุกชนิด (`DocumentFormType.java:88-89`)
- detail: `SELECT *` (`:89`) — คืนทุกคอลัมน์ของตาราง
- เพิ่มภายหลัง: `exists_txno varchar(250) NOT NULL DEFAULT ''` (`MIG/20260817_document_exists_txno.sql`) · `role_owner`, `parent_role_owner` (`MIG/20260817_document_role_owner_columns.sql`) · `ggwbranch*` (`MIG/20260810_ggwbranch_master_document_columns.sql`)
- ลูกค้า: `customerinterid/code/name` — ความเห็น `DocumentFormType.java:10-13`, `:21` บอกว่า 3 ตาราง (`formintent`, `formloan`, `loanagreement`) ย้ายจาก `cus_code/cus_name` ด้วย `20260916_document_customerinter_columns.sql` แต่**ไฟล์นี้ไม่อยู่ใน `MIG/`** (ยังไม่ยืนยันว่ารันแล้ว)

**ตารางไฟล์แนบ**: `<code>id`, `detailorderno`, `attachfile`, `description` (`:100-103`, `:147-150`) · ลบจริงด้วย `DELETE … NOT IN (…)` (`:154-167`)

**จุดเสี่ยงใน SQL**
- `ggwbranchid` ต่อเป็นตัวเลขลง SQL ตรง ๆ จาก `BranchContext` (`:43`, `:93`) — ไม่ใช่ค่าจากผู้ใช้ แต่ไม่ใช่ parameter
- `update` กรองแค่ `id` (`:133-134`) — พึ่ง `findById` ที่กรองบริษัทก่อนหน้า
- ไม่มี `version` / ไม่มีคอลัมน์ผู้แก้ล่าสุด

---

## 7. ตาราง RV (ใบรับเงิน)

**`rv`** (`ENT/ts/Rv.java:33`) — PK `id`

| กลุ่ม | คอลัมน์ (L = ความยาวที่ประกาศ) | ค่าที่ `sm` เขียน (`SM/service/impl/RvWriteServiceImpl.java`) |
|---|---|---|
| หัว | id · txno (L50) · txtype (L20) · txdate · status (L20) · removestatus (L20) · remark (L50) · post_remark (text) · taxinvoice_txno (L250) · duedate · init_type | `txno` จาก `TransactionUtil` · `status = new1` · `remark` ตัด 50 ตัวอักษร · `post_remark` = remark เต็ม (ไฟล์ 13 หัวข้อ 3) |
| อ้างอิง | external_refdoctype (L250) · external_refdocno (L250) · external_refdocdate · flow_refdoctype · flow_refdocno (L250) | `external_refdoctype` = config `TripleSale.RV.SOURCE_MARKER` (`:173`) · Lead อ้างด้วย **txno** ใส่ทั้ง `flow_refdocno` และ `external_refdocno` · `flow_refdoctype = "LD"` (`:175-178`) |
| ผู้สร้าง | createby · createbyid · createbycode (L250) · createbyname (L250) · createtime · user_owner | จาก token (`:180-184`) |
| บริษัท / สาขา | ggwbranchid/code/name · branchid/code/name (`numeric(10)`/`varchar(50)`/`varchar(250)` — `MIG/20260929_rv_branch.sql`) | บริษัท = บริษัทที่เลือก · สาขา = จาก master `branch` (`:186-193`) |
| สกุลเงิน | currencycode (L50) · exchange_rate | rate จาก `calculate` (`:197-198`) |
| ผู้ชำระ | payer_businesspartnerid · payer_businesspartnercode (L50) · payer_businesspartnername (L250) | code จาก request · id/name หาใน `ggwprospect` ด้วย code (**ไม่กรองบริษัท** `:201-207`) |
| ประเภท | movementtype* · document_category* | ค่าคงที่ (`:209-210`) |
| ยอด | amount · netamount_before_vat · vat_amount · netamount_after_vat · arap_netamount_before_vat · arap_netamount_after_vat · arap_vat · witholdingtax_amount · unpaid_amount · pay_amount · payment_medium_amount · outstanding | `:214-232` (สูตรในไฟล์ 13 หัวข้อ 3) |
| ERP | erp_txno (`varchar(250) NOT NULL DEFAULT ''` — `MIG/20260929_rv_erp_txno.sql`) | เลขจาก ERP หลัง sync |

**`rvmaterialitem`** (`ENT/ts/RvMaterialItem.java:22`) — PK `(rvid, detailorderno)` · `detailorderno = (i+1)×100` (`:257`)
- vat_type (Integer · ค่าเริ่ม 2) · amount · netamount_before_vat · vat_value (**L250 ข้อความ** เก็บ % เช่น `"7"`) · vat_amount · netamount_after_vat · remark · status (`"1"`) · quantity (= 1 เสมอ) · unpaid_amount · pay_amount · material* · businesspartner* · vat_businesspartner* (+ address text, taxid) · itemcategory*
- **ไม่มีคอลัมน์ WHT ต่อแถว** (ความเห็น `:264-265`)
- สินค้าไม่พบใน master ก็บันทึกได้ (`materialid = 0`, ชื่อ = detail) (`:273-278`)

**`rvpaymentitem`** (`ENT/ts/RvPaymentItem.java:20`) — PK `(rvid, detailorderno)`
- paymedium_date (NOT NULL — `:304`) · paymedium_type · paymedium_code · medium_amount · refno1 · refno2 · remark · status (`"1"`) · payee* · receivemethod* · itemcategory*
- ชื่อ/id วิธีรับชำระหาจาก `receivemethod where code = ? limit 1` (**ไม่กรองบริษัท** `:319-336`) · `refno1/refno2` ไม่ถูกเขียนตอนสร้าง (ยังไม่ยืนยันว่าเขียนที่อื่น)

**`rvattachitem`** (`ENT/ts/RvAttachItem.java:17`) — PK `(rvid, detailorderno)` · attachfile (L250) · description (L250) · attachfiletype*

---

## 8. ตารางสิทธิ์ (RBAC) และการมองเห็น

**สายสิทธิ์** (ความเห็น `CM/constant/RbacTables.java` + SQL `CM/service/impl/AccessControlCoreImpl.java:106-121`):

```
employeeemployee (username, removestatus <> 'remove')
  → employeeemployeesubpositionitem (employeeid → positionid)
  → positionposition (id, ggwbranchid = บริษัทที่เลือก)          ← POSITION_IN_BRANCH :37-38
  → positionpositionrolepositionitem (positionid → rolepositionname)
  → role_permission (role_code = rolepositionname → permission_code)
```

- system user (`SystemUsers.isSystem`) = ได้ทุก `permission.code` (`:107-108`)
- ไม่มีบริษัท (`branchId <= 0`) = ไม่มีสิทธิ์ (`:60-62`)
- cache key `codes:<branchId>:<username>` / `roles:<branchId>:<username>` (`:98-104`) · ล้างด้วย `evict` (`:78-96`)
- มีเมธอดเก่า (deprecated) ไม่ผูกบริษัท (`:139-198`) ยังอยู่ในโค้ด

**การมองเห็น Lead** (ไฟล์ Lead / สิทธิ์ ของชุดเอกสารนี้อธิบายละเอียด): `lead_employee_access` + `position_closure` + `leadresponsibleitem` + `employeeemployeecoverforitem` + `leadactivitystatusitem.assign_toid` (`SM/util/PermissionUtil.java`, `LeadReadServiceImpl.java:597`, `:625`)

---
## 9. index / constraint ที่เห็นใน repo

> ระบบเดิมไม่มี DDL สร้างตารางหลัก (ตาราง gen จาก O2O) → index / PK ที่ไม่อยู่ในไฟล์ข้างล่าง = ไม่รู้ (ยังไม่ยืนยัน) · **ไม่มี FK และ unique (นอกจาก PK) ในไฟล์ใดเลย**

| ตาราง | index / PK | ไฟล์ |
|---|---|---|
| `lead` | `idx_lead_assign_toid (assign_toid)` · `idx_lead_employeeid (employeeid)` · `idx_lead_ggwbranchid (ggwbranchid)` · `idx_lead_txdate (txdate)` · `ix_lead_prospectid (prospectid)` | `MIG/20260927_manual_indexes_backfill.sql` |
| `leadactivitystatusitem` | `idx_lai_cac_txno (cac_txno)` · `ix_leadactivitystatusitem_prospectid` · `idx_lai_leadid_assign_to (leadid, assign_toid)` | `20260927_…` · `20260826_visibility_responsible_indexes.sql` |
| `leadresponsibleitem` | `idx_lri_leadid_res_emp (leadid, res_employeeid)` | `20260826_visibility_responsible_indexes.sql` |
| `lead_employee_access` | PK `(lead_id, position_id, employee_id)` · `idx_lead_employee_access_position (position_id) WHERE revoked_flag = 'N'` | `20260809_…` · `20260824_…` |
| `position_closure` | PK `(ancestor_position_id, descendant_position_id)` · `idx_position_closure_descendant (descendant_position_id)` | `20260809_lead_access_tables.sql` |
| `employeeemployee` | `idx_employee_username (username)` (ไม่ unique) | `20260927_…` |
| `employeeemployeecoverforitem` | `idx_coverfor_cover_emp (cover_employeeid, valid_from, valid_to)` | `20260826_…` |
| `contactactivity` | `idx_contactactivity_lead_communicationtype (lead_txno, communicationtypecode)` · `idx_contactactivity_lead_createdate (lead_txno, createtime DESC)` · `ix_contactactivity_prospectid` | `20260927_…` |
| `schedule` | `idx_schedule_lead_txno (lead_txno)` · `ix_schedule_prospectid` | `20260927_…` |
| `workflowstep` | `idx_wfs_employeeid` · `idx_wfs_refdocno_employeeid (refdocno, employeeid)` · `idx_wfs_flow_refdocno_employeeid (flow_refdocno, employeeid)` · `ix_workflowstep_prospectid` | `20260927_…` · `20260924_workflowstep_flow_refdocno_index.sql` |
| `workflowstepactivitystatusitem` | `ix_workflowstepactivitystatusitem_prospectid` | `20260927_…` |
| `saleperson` | `idx_saleperson_employeeid` | `20260927_…` |
| `sunprospectinfo` | `idx_sunprospectinfo_prospectid_id (prospectid, id DESC)` | `20260927_…` |
| `ggwmaincustomerkey` / `ggwmaincustomerkeyhistoryitem` | `ix_…_prospectid` | `20260927_…` |
| `activitystep` | `idx_activitystep_code (code)` | `20260927_…` |
| `users` | `users_branch_username_idx (ggwbranchid, lower(user_name))` (ไม่ unique) | `20260811_auth_tables_ggwbranch.sql` |
| `role_permission` | PK `(role_code, permission_code)` · `idx_role_permission_role (role_code)` | `20260731_permission_access_control.sql` |
| `permission` | PK `code` | (เดียวกัน) |
| `satisfaction` | PK `id` · `idx_satisfaction_prospectid` | `20260803_satisfaction_table.sql` |
| `user_preference` | PK `username` | `20260729_user_preference.sql` |

- `20260927_manual_indexes_backfill.sql` มีทั้งรูป `CREATE INDEX` ธรรมดา และ `CREATE INDEX CONCURRENTLY` (ให้เลือกรันมือ) · ความเห็นในไฟล์เตือนว่า `IF NOT EXISTS` ดูแค่ชื่อ ไม่ดูคอลัมน์
- **ไม่มี index บน `rv`, `rvmaterialitem`, ตารางเอกสาร 7 ชนิด** ในไฟล์ของ repo (ยังไม่ยืนยันว่ามีจาก O2O)

---

## 10. migration (`MIG/`, รันมือ · ไม่มีตัวจัดการ)

- 36 ไฟล์ (34 ไฟล์มีวันที่ 2026-07-24 → 2026-09-29 + `migration.sql` + `migration_uat.sql`) · รวม ≈ 2,650 บรรทัด (ผู้ตรวจนับใหม่ 18 ธ.ค. 2569 จาก `ls db.migration` · ฉบับแรกเขียน 37/35) · ไม่รวม `20260916_document_customerinter_columns.sql` ที่โค้ดอ้างถึง (`DocumentFormType.java`) แต่ไม่มีไฟล์
- **ไม่มีตารางบันทึกว่ารันไฟล์ไหนแล้ว** · ทุกไฟล์เขียนให้รันซ้ำได้ (`IF NOT EXISTS`, `ON CONFLICT`, guard `to_regclass`) · ต้องรัน "SQL ก่อน jar" มือ (ความเห็น `20260929_rv_branch.sql:8-11`)
- `migration.sql` / `migration_uat.sql` = รวม ALTER ตารางเก่า (`ggwschedule`, `ggwprospect`, `ggwcontactactivity`, `workflowstep`, `lead`) + ค่าตั้งใน `conf_parametervalue` (59 คำสั่ง) + seed `genid` · แยกไฟล์ต่อสภาพแวดล้อม (ค่าต่างกัน)

| ไฟล์ | ทำอะไร |
|---|---|
| `20260724_activitystep_fi_le_rv_mk.sql` · `20260724_crm_group_step.sql` | seed `activitygroup` / `activitystep` |
| `20260724_config1004400007_pipeline.sql` | seed pipeline (`workflowstepconfiggrouppipelineitem`, `…steppipelineitem`) |
| `20260724_sun_missing_columns.sql` · `20260727_sun_crm_typepayment_ls_province.sql` | เติมคอลัมน์ `ggwsunprospectinfo` / `formsun` (ยังไม่ยืนยันตารางที่ 2) |
| `20260727_schedule_switch_from_ggwschedule.sql` | เติม 12 คอลัมน์ให้ `schedule` · seed genid `schedule` · (ทางเลือก) คัดลอกข้อมูลจาก `ggwschedule` |
| `20260729_user_preference.sql` | สร้าง `user_preference` |
| `20260731_permission_access_control.sql` · `20260817_rv_permission_per_controller.sql` · `20260827_fix_role_permission_sup_retroactive.sql` · `20260923_customer_support_lead_all_view.sql` | สร้าง / seed `permission`, `role_permission` |
| `20260803_satisfaction_table.sql` | สร้าง `satisfaction` + ย้ายข้อมูลจาก `cus_sf_*` ของ sunprospectinfo |
| `20260809_lead_access_tables.sql` · `20260824_…employee_id.sql` · `20260826_…backfill_responsible.sql` | ตารางการมองเห็น Lead |
| `20260810_ggwbranch_master_document_columns.sql` · `20260810_ggwbranch_tenant_columns.sql` · `20260811_auth_tables_ggwbranch.sql` · `20260813_mck_ggwbranch.sql` · `20260813_preloanapprove_ggwbranch.sql` · `20260819_employeeemployee_ggwbranch.sql` | เพิ่ม `ggwbranchid/code/name` ให้ตาราง master / เอกสาร / สิทธิ์ (ค่าเริ่ม 0) |
| `20260817_document_exists_txno.sql` · `20260817_document_role_owner_columns.sql` · `20260817_formsun_ls_family_numeric_to_varchar.sql` | คอลัมน์ตารางเอกสาร |
| `20260818_contactactivity_work_record_date.sql` | `contactactivity.work_record_date timestamp` |
| `20260819_genid_seed_missing_keys.sql` | seed key ใน `genid` |
| `20260826_prospect_attach_item_migrate.sql` | ย้ายไฟล์แนบลูกค้าเข้า `ggwprospectattachitem` |
| `20260826_visibility_responsible_indexes.sql` · `20260924_…` · `20260927_manual_indexes_backfill.sql` | index |
| `20260910_ggwprospect_employee_columns.sql` | `ggwprospect.employeeid/code/name` |
| `20260912_mck_backfill_blank_to_unspecified.sql` | แก้ค่าว่างใน `ggwmaincustomerkey` |
| `20260929_rv_branch.sql` · `20260929_rv_erp_txno.sql` | `rv.branchid/code/name`, `rv.erp_txno` |

---

## 11. แผนภาพความสัมพันธ์ (ER) ของตารางหลัก

> เส้นทั้งหมด = **ความสัมพันธ์ตามชื่อคอลัมน์ ไม่มี FK จริง** · ป้ายบนเส้น = คอลัมน์ที่ใช้เชื่อม · `txno` = เชื่อมด้วยเลขเอกสาร (ข้อความ) ไม่ใช่ id

```mermaid
erDiagram
    ggwbranch ||--o{ branch : "ggwbranchid"
    ggwbranch ||--o{ employeeemployee : "ggwbranchid"
    ggwbranch ||--o{ ggwprospect : "ggwbranchid"
    ggwbranch ||--o{ lead : "ggwbranchid"
    ggwbranch ||--o{ rv : "ggwbranchid"
    ggwbranch ||--o{ positionposition : "ggwbranchid"

    employeeemployee ||--o{ employeeemployeesubpositionitem : "employeeid"
    positionposition ||--o{ employeeemployeesubpositionitem : "positionid"
    positionposition ||--o{ positionpositionrolepositionitem : "positionid"
    positionpositionrolepositionitem }o--o{ role_permission : "rolepositionname = role_code"
    permission ||--o{ role_permission : "code = permission_code"
    positionposition ||--o{ position_closure : "ancestor / descendant"
    employeeemployee ||--o{ employeeemployeecoverforitem : "employeeid"
    employeeemployee ||--o{ employeeemployeetradingbranchitem : "employeeid"
    employeeemployee ||--o{ saleperson : "employeeid"
    saleperson ||--o{ salepersonsalegroupitem : "salepersonid"
    salegroup ||--o{ salepersonsalegroupitem : "salegroupid"

    ggwprospect ||--o{ ggwprospectattachitem : "ggwprospectid"
    ggwprospect ||--o{ sunprospectinfo : "prospectid"
    ggwprospect ||--o{ satisfaction : "prospectid"
    ggwprospect ||--o{ ggwmaincustomerkey : "prospectid"
    ggwprospect ||--o{ lead : "prospectid"
    ggwprospect ||--o{ contactactivity : "prospectid"
    ggwprospect ||--o{ schedule : "prospectid"
    ggwprospect ||--o{ rv : "code = payer_businesspartnercode"
    ggwprospect ||--o{ formintent : "customerinterid"

    movementtype ||--o{ lead : "movementtypeid"
    movementtype ||--o{ workflowstepconfig : "movementtypeid"
    workflowstepconfig ||--o{ workflowstepconfiggrouppipelineitem : "workflowstepconfigid"
    workflowstepconfig ||--o{ workflowstepconfigsteppipelineitem : "workflowstepconfigid"
    activitygroup ||--o{ activitystep : "activitygroupid"

    lead ||--o{ leadactivitystatusitem : "leadid"
    lead ||--o{ leadcurrentstepitem : "leadid"
    lead ||--o{ leadresponsibleitem : "leadid"
    lead ||--o{ leadmaterialitem : "leadid"
    lead ||--o{ leadtagitem : "leadid"
    lead ||--o{ lead_employee_access : "lead_id"
    ggwtag ||--o{ leadtagitem : "tagid"
    lead ||--o{ workflowstep : "txno = flow_refdocno"
    workflowstep ||--o{ workflowstepactivitystatusitem : "workflowstepid"
    lead ||--o{ contactactivity : "txno = lead_txno"
    lead ||--o{ schedule : "txno = lead_txno"
    lead ||--o{ rv : "txno = flow_refdocno"
    lead ||--o{ formintent : "txno = flow_refdocno"
    formintent ||--o{ formintentattachitem : "formintentid"

    branch ||--o{ rv : "branchid"
    rv ||--o{ rvmaterialitem : "rvid"
    rv ||--o{ rvpaymentitem : "rvid"
    rv ||--o{ rvattachitem : "rvid"
    material ||--o{ rvmaterialitem : "materialid"
    materialgroup ||--o{ material : "materialgroupid"
    material ||--o{ leadmaterialitem : "materialid"
    receivemethod ||--o{ rvpaymentitem : "receivemethodid"
    outlet ||--o{ outletreceivemethoditem : "outletid"
    receivemethod ||--o{ outletreceivemethoditem : "receivemethodid"
    currency ||--o{ exchangerate : "currencyid"

    lead {
        numeric id PK
        varchar txno
        numeric ggwbranchid
        numeric prospectid
        numeric movementtypeid
        varchar lead_status
        numeric amount
        varchar removestatus
    }
    ggwprospect {
        numeric id PK
        varchar code
        numeric ggwbranchid
        varchar id_card "PII"
        varchar prospect_email "PII"
    }
    rv {
        numeric id PK
        varchar txno
        varchar status
        numeric ggwbranchid
        numeric branchid
        varchar payer_businesspartnercode
        varchar flow_refdocno
        numeric netamount_after_vat
        numeric outstanding
        varchar erp_txno
    }
    formintent {
        numeric id PK
        varchar txno
        numeric ggwbranchid
        numeric customerinterid
        varchar flow_refdocno
        varchar exists_txno
    }
```

- `formintent` ในแผนภาพแทนทั้ง 7 ตารางเอกสาร (โครงเดียวกัน)
- ชนิดในกล่อง = ชนิดที่เห็นใน DDL ของ `MIG/` หรืออนุมานจากชนิด Java (ยังไม่ยืนยันกับฐานจริง)

---

## 12. Redis / cache

ตั้งค่า: `spring.cache.type: redis` · TTL เริ่ม 60 วินาที · ไม่ cache null · key prefix `triplesale:<cacheName>:` (`sm/src/main/resources/application.yml:32-38`, `SM/config/RedisCacheConfig.java:62-92`) · `spring.cache.type: none` = ปิด cache (ใช้ `NoOpCacheManager`) · `transactionAware()` · serializer JSON เปิด default typing `NON_FINAL` (`:65-71`)

| cache | TTL | key | ใส่ / ล้าง | แยกบริษัท |
|---|---|---|---|---|
| `prospect-quick-view` | 60 วินาที (`:85`) | `<BranchContext>:<id>` (`ContactReadServiceImpl.java:505-506`) | ล้างที่ `ContactWriteServiceImpl.java:204`, `:690`, `:862`, `:930` | ใช่ |
| `permission-context` | 5 นาที (`:86`) | `branches:<userName>` · `pickable:<userName>` (`PermissionContextProviderImpl.java:28`, `:36`) | — | ไม่จำเป็น (ต่อผู้ใช้) |
| `permission-codes` | 10 นาที (`:87`) | `codes:<branchId>:<username>` · `roles:<branchId>:<username>` (`CM/.../AccessControlCoreImpl.java:98-104`) | `evict` (`:78-96`) | ใช่ |
| `config-param` | 1 วัน (`:88`) | `#branchId` (`ConfigParamCache.java:35`) | `allEntries` (`:47`) | ใช่ |
| `erp-currencies` | 60 วินาที (ค่าเริ่ม) | `'all'` (`MasterReadServiceImpl.java:151`) | — | **ไม่** |
| `erp-exchange-rate` | 60 วินาที (ค่าเริ่ม) | `<currencyCode>:<override>` (`MasterReadServiceImpl.java:312`) | — | **ไม่** |

- Hazelcast: bean `authHazelcastInstance` (`SM/config/ApplicationConfig.java:100-104`, property `hazelcast.kubernetes.enabled/namespace/service-name/service-port`, `hazelcast.tcp-ip.members`) ใช้กับ map ค่าตั้งใน `VaultConfig.getConfig` (ยังไม่ยืนยันขอบเขตเต็ม)
- BFF มี cache ของตัวเองในหน่วยความจำ (ไฟล์ 13 หัวข้อ 5.4)

---
## 13. ช่องว่าง / ยังไม่ยืนยัน

**ไม่รู้เพราะไม่มี DDL ใน repo (ต้องดู `information_schema` ของฐานจริง — งานนี้ห้ามต่อฐาน)**
1. ชนิด / ความยาว / NOT NULL / ค่าเริ่ม ของคอลัมน์ส่วนใหญ่ (entity ประกาศ `length` แค่บางช่อง) · PK จริงของตารางที่ entity ใช้ `@IdClass`
2. index / constraint อื่นที่ O2O สร้าง (โดยเฉพาะ `rv*`, `lead`, `ggwprospect`, ตารางเอกสาร)
3. ตารางเก่าที่ยังอยู่หรือไม่: `ggwschedule`, `ggwcontactactivity`, `ggwsunprospectinfo` (migration แก้ชื่อนี้ แต่ entity ใช้ `sunprospectinfo`)
4. `20260916_document_customerinter_columns.sql` ถูกอ้างในโค้ด (`DocumentFormType.java:12-13`) แต่ไม่มีไฟล์ใน `MIG/`
5. คอลัมน์ของตารางที่ใช้ผ่าน native SQL ระบุได้แค่ส่วนที่โค้ดอ่าน
6. ค่าครบของ `UsageStatusConverter` / `StatusConverter` / `LeadStatusConverter` / `TaskStatusConverter` (อยู่ในไฟล์ของเรื่องนั้น)
7. `refno1` / `refno2` ของ `rvpaymentitem` เขียนจากที่ไหน · คอลัมน์ `satisfaction` ส่วนที่ entity ไม่ map เขียนอย่างไร
8. `users` มีคอลัมน์อะไรบ้าง (โค้ดใช้แค่ `user_name`, `ggwbranchid`)

**ปัญหาโครงที่เห็นจากโค้ด**
9. ไม่มี FK / unique เลย → ข้อมูลกำพร้าได้ · `txno` ซ้ำได้ · `employeeemployee.username` ไม่ unique (index ธรรมดา) แต่ใช้เป็นตัวตน login
10. อ้าง Lead ด้วย `txno` ข้อความ (`lead_txno`, `flow_refdocno`) ไม่ใช่ id
11. ชื่อ master คัดลอกลงทุกแถว (`<x>name`) → ต้องมีงาน cascade ตามแก้ (ไฟล์ 13 หัวข้อ 4)
12. ข้อความว่าง `''` แทน null ทั่วไป · `ggwbranchid = 0` แทน "ไม่มีบริษัท / ของกลาง" (ปนความหมาย)
13. ไม่มี `updated_at` / `updated_by` / `version` ในตาราง transaction · ไม่มีตาราง audit ที่ `sm` เขียน (ยังไม่ยืนยันว่า O2O มี)
14. `timestamp` ไม่มี time zone
15. `MaterialType` map ตาราง `material` · `SalePersonGroupItem` PK ใน JPA = `salegroupid` อย่างเดียว
16. `rvmaterialitem.vat_value` เก็บ % เป็นข้อความ · ไม่มี WHT ต่อแถว
17. ค่าตั้งที่เป็นความลับ (ERP/O2O api key) อยู่ในตาราง `conf_parametervalue` ไม่ใช่ Vault
18. migration รันมือ ไม่มีบันทึกว่ารันแล้ว · แยกไฟล์ต่อสภาพแวดล้อม
19. ใช้ตารางร่วมกับ O2O / ERP โดยตรง → เปลี่ยนโครงไม่ได้โดยอิสระ
20. logging ค่า bind SQL เป็นค่าเริ่ม (ไฟล์ 13 หัวข้อ 7 ข้อ 7)

---

## 14. สิ่งที่ระบบใหม่ต้องมี (checklist)

**โครงตาราง**
- [ ] schema ของตัวเอง (`backoffice` ของ Triple Sales ใหม่) · ไม่เขียนตาราง O2O / ERP (CLAUDE.md 0.1 ข้อ 3)
- [ ] id UUID v7 · ไม่ใช้ตาราง `genid`
- [ ] เลขเอกสารจากตัวออกเลขกลาง + unique `(businessentityid, code)` ต่อชนิด
- [ ] `businessentityid NOT NULL` + FK ทุกตารางธุรกิจ · ไม่ใช้ค่า 0 แทน "ของกลาง" (ถ้าต้องมีของกลาง ให้ออกแบบชัด เช่น ระดับกลุ่ม)
- [ ] FK จริงทุกความสัมพันธ์ · index บนคอลัมน์ FK ฝั่งลูก · อ้าง Lead/Opportunity ด้วย id ไม่ใช่ txno
- [ ] อ้าง master ด้วย id · คัดลอกชื่อเฉพาะช่องที่ต้องเป็น "ค่า ณ วันบันทึก" (เช่น ชื่อลูกค้าบนใบรับเงิน)
- [ ] `created_at` `created_by` `updated_at` `updated_by` + `version` ในตารางที่ผู้ใช้แก้ได้ · `timestamptz`
- [ ] master: `usagestatus` 4 ค่า + CHECK · ไม่ลบแถว · แทน `removestatus` / `usagestatus` / `status` ปนกันของเดิม
- [ ] unique ไม่สนตัวพิมพ์ (`lower(code)` + บริษัท) สำหรับรหัส master · `username` unique ในกลุ่ม
- [ ] เงิน `numeric(17,2)` · อัตรา / % ใช้ชนิดทศนิยมที่กำหนด (ไม่เก็บเป็นข้อความ) · เก็บ WHT ต่อแถว
- [ ] null แทนค่าว่างเมื่อ "ไม่มีค่า" · ข้อความมี `varchar(n)` ตาม 7 ขนาด
- [ ] ตารางไฟล์แนบตาม CLAUDE.md 5.1 (key server สร้าง · ไม่เก็บ URL เต็ม)
- [ ] เอกสาร 7 ชนิด: ตัดสินว่าใช้ตารางกลาง + ตารางรายละเอียดต่อชนิด หรือแยกตาราง · ไม่ทำ SQL dynamic ด้วยชื่อตาราง
- [ ] ข้อมูลส่วนบุคคล (เลขบัตร วันเกิด เบอร์ อีเมล ที่อยู่ รายได้ พิกัด GPS) ติดป้ายใน `field_data_class` ทุกช่อง

**สิทธิ์ / การมองเห็น**
- [ ] สายสิทธิ์ employee → ตำแหน่ง → role → permission แยกต่อบริษัท ผ่านชั้นกลาง (`@RequiresAction`) · ไม่ JOIN ตารางสิทธิ์ใน endpoint
- [ ] การมองเห็นตามหัวหน้า / ผู้รับผิดชอบ / ทำงานแทน ใช้ตัวกลาง (ถ้าต้องมีตารางสรุปแบบ `lead_employee_access` / `position_closure` ให้อยู่ในชั้นกลาง)

**การจัดการฐาน**
- [ ] migration ด้วย dbmate (CLAUDE.md ส่วน 6) · ไม่รันมือแยกต่อสภาพแวดล้อม
- [ ] index ที่ระบบเดิมต้องเติมทีหลัง (lead ตามบริษัท / ผู้รับผิดชอบ / วันที่ · กิจกรรมตาม Lead + เวลา · นัดหมายตาม Lead) วางแผนตั้งแต่แรก
- [ ] ค่าตั้งที่เป็นความลับอยู่ Vault · ค่าตั้งทั่วไปมี key บริษัท
- [ ] cache (ถ้ามี) key มีบริษัททุกตัว · ไม่ cache ข้อมูล ERP แบบไม่แยกบริษัท
- [ ] ไม่ log ค่า bind SQL
