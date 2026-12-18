# mapping GEN_GGW_001_CreateProspect

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_001_CreateProspect.xml`

- จาก `-` → `Prospect`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Prospect`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.{"prospect_tel"}` |  |  |
| name | `$M.{"prospect_name"}` |  |  |
| usagestatus | `"release"` |  |  |
| prospect_taxid | `$M.{"prospect_taxid"}` |  |  |
| prospect_vatbranch | `$M.{"prospect_vatbranch"}==null?"":$M.{"prospect_vatbranch"}` |  |  |
| prospect_address | `$M.{"prospect_address"}` |  |  |
| prospect_city | `$M.{"prospect_city"}` |  |  |
| prospect_zipcode | `$M.{"prospect_zipcode"}` |  |  |
| prospect_country | `$M.{"prospect_country"}` |  |  |
| prospect_tel | `$M.{"prospect_tel"}` |  |  |
| prospect_email | `$M.{"prospect_email"}` |  |  |
| prospect_fax | `$M.{"prospect_fax"}` |  |  |
| contact_addressbook_name | `$M.{"contact_addressbook_name"}` |  |  |
| contact_position | `$M.{"contact_position"}` |  |  |
| contact_addressbook_address | `$M.{"contact_addressbook_address"}` |  |  |
| contact_addressbook_tel | `$M.{"contact_addressbook_tel"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| prospect_zipcode | (ชื่อเดียวกัน) |  | Y |  |
