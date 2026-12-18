# mapping autocreate_businesspartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/autocreate_businesspartner.xml`

- จาก `-` → `Businesspartner`
- description: autocreate_businesspartner

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businesspartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getProperty("tenant_code_ref")` |  |  |
| name | `$M.getProperty("tenant_company_name").equals("")?$M.getProperty("tenant_name")+" "+$M.getProperty("tenant_surname"):$M.getProperty("tenant_company_name")` |  |  |
| reportname | `$M.getProperty("tenant_company_name").equals("")?$M.getProperty("tenant_name"):$M.getProperty("tenant_company_name")` |  |  |
| businesstype | `$M.getProperty("tenant_businesstypeCode")` |  |  |
| taxno | `$M.getProperty("tenant_company_taxno").equals("")?$M.getProperty("tenant_idcardno"):$M.getProperty("tenant_company_taxno")` |  |  |
| txType |  | `Businesspartner_Regular` |  |
| socialno |  | `1234` |  |
| phone | `$M.getProperty("tenant_tel").equals("")?$M.getProperty("tenant_company_tel"):$M.getProperty("tenant_tel")` |  |  |
| mobile | `$M.getProperty("tenant_mobile").equals("")?$M.getProperty("tenant_company_mobile"):$M.getProperty("tenant_mobile")` |  |  |
| fax | `$M.getProperty("tenant_fax ").equals("")?$M.getProperty("tenant_company_fax"):$M.getProperty("tenant_fax ")` |  |  |
| email | `$M.getProperty("tenant_email").equals("")?$M.getProperty("tenant_company_email"):$M.getProperty("tenant_email")` |  |  |
| address | `$M.getProperty("tenant_address").equals("")?$M.getProperty("tenant_company_address"):$M.getProperty("tenant_address")` |  |  |
| road | `$M.getProperty("tenant_road").equals("")?$M.getProperty("tenant_company_road"):$M.getProperty("tenant_road")` |  |  |
| subdistrict | `$M.getProperty("tenant_subdistrict").equals("")?$M.getProperty("tenant_company_subdistrict"):$M.getProperty("tenant_subdistrict")` |  |  |
| district | `$M.getProperty("tenant_district").equals("")?$M.getProperty("tenant_company_district"):$M.getProperty("tenant_district")` |  |  |
| city | `$M.getProperty("tenant_city").equals("")?$M.getProperty("tenant_company_city"):$M.getProperty("tenant_city")` |  |  |
| zipcode | `$M.getProperty("tenant_zipcode").equals("")?$M.getProperty("tenant_company_zipcode"):$M.getProperty("tenant_zipcode")` |  |  |
| country | `$M.getProperty("tenant_country").equals("")?$M.getProperty("tenant_company_country"):$M.getProperty("tenant_country")` |  |  |
| profile_status | `"1"` |  |  |
| begindate | `$M.getProperty("txDate")` |  |  |
| iscustomer |  | `Y` |  |
| businesspartnertypeCode | `$M.getProperty("tenant_businesstypeCode")` |  |  |

- **ตารางลูก `ContactItem`** 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contactname | `$M.getProperty("tenant_company_name").equals("")?null:$M.getProperty("tenant_company_name")` |  |  |
| phoneno | `$M.getProperty("tenant_company_tel")` |  |  |
| email | `$M.getProperty("tenant_company_email ")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businesspartnertypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| salemanID | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanCode | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanName | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**ContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |

**AddressBookItem** — refMasterField=BUSINESSPARTNERID


**AlternativePayerItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| alternativepayerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AlternativePayeeItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| alternativepayeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**BankBookItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| booktypeID | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
| booktypeCode | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
| booktypeName | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
