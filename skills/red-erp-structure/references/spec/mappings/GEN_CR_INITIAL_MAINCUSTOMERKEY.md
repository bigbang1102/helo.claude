# mapping GEN_CR_INITIAL_MAINCUSTOMERKEY

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_MAINCUSTOMERKEY.xml`

- จาก `-` → `Maincustomerkey`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Maincustomerkey`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `HistoryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| taxinvoiceinfoID | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoCode | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoName | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |

**HistoryItem** — refMasterField=MAINCUSTOMERKEYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| taxinvoiceinfoID | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoCode | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoName | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**AttachItem** — refMasterField=MAINCUSTOMERKEYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
