# mapping SD_Update_RoomRequest

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Update_RoomRequest.xml`

- จาก `-` → `Roomrequest`
- description: SD_Update_RoomRequest_TenantCode

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Roomrequest`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contact_address | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_address"):$M.getProperty("tenant_company_address")):$M.getProperty("contact_address")` |  |  |
| contact_road | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_road"):$M.getProperty("tenant_company_road")):$M.getProperty("contact_road")` |  |  |
| contact_subdistrict | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_subdistrict"):$M.getProperty("tenant_company_subdistrict")):$M.getProperty("contact_subdistrict")` |  |  |
| contact_district | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_district"):$M.getProperty("tenant_company_district")):$M.getProperty("contact_district")` |  |  |
| contact_city | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_city"):$M.getProperty("tenant_company_city")):$M.getProperty("contact_city")` |  |  |
| contact_zipcode | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_zipcode"):$M.getProperty("tenant_company_zipcode")):$M.getProperty("contact_zipcode")` |  |  |
| contact_country | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_country"):$M.getProperty("tenant_company_coutry")):$M.getProperty("contact_country")` |  |  |
| contact_tel | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_tel"):$M.getProperty("tenant_company_tel")):$M.getProperty("contact_tel")` |  |  |
| contact_mobile | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_mobile"):$M.getProperty("tenant_company_mobile")):$M.getProperty("contact_mobile")` |  |  |
| contact_fax | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_fax"):$M.getProperty("tenant_company_fax")):$M.getProperty("contact_fax")` |  |  |
| contact_email | `$M.getProperty("contact_address").equals("")?(!$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_email"):$M.getProperty("tenant_company_email")):$M.getProperty("contact_email")` |  |  |
| tenantCode | `$M.getProperty("tenant_code_ref")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| tenant_businesssectionID | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesssectionCode | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesssectionName | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**FirstroomItem** — refMasterField=ROOMREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**SecondroomItem** — refMasterField=ROOMREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**ThirdroomItem** — refMasterField=ROOMREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
