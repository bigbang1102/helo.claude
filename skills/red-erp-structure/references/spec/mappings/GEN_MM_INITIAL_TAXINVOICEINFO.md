# mapping GEN_MM_INITIAL_TAXINVOICEINFO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_INITIAL_TAXINVOICEINFO.xml`

- จาก `-` → `Taxinvoiceinfo`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxinvoiceinfo`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `ShippingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProductItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| reportname | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| address_AmphurID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| address_AmphurCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| address_AmphurName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| address_TumbolID | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| address_TumbolCode | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| address_TumbolName | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| address_ProvinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| address_ProvinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| address_ProvinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| maincustomerkeyID | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyCode | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyName | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |

**ProductItem** — refMasterField=TAXINVOICEINFOID


**ShippingItem** — refMasterField=TAXINVOICEINFOID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subdistrictID | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| subdistrictCode | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| subdistrictName | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| provinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| provinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| provinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
