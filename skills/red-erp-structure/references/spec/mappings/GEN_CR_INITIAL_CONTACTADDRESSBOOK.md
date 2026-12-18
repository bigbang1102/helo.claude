# mapping GEN_CR_INITIAL_CONTACTADDRESSBOOK

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_CONTACTADDRESSBOOK.xml`

- จาก `-` → `Contactaddressbook`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Contactaddressbook`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `BusinesspartnerItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| contactaddressbooktypeID | (ชื่อเดียวกัน) |  |  | reference=contactaddressbooktypecontactaddressbooktype referenceName=contactaddressbooktype |
| contactaddressbooktypeCode | (ชื่อเดียวกัน) |  |  | reference=contactaddressbooktypecontactaddressbooktype referenceName=contactaddressbooktype |
| contactaddressbooktypeName | (ชื่อเดียวกัน) |  |  | reference=contactaddressbooktypecontactaddressbooktype referenceName=contactaddressbooktype |

**BusinesspartnerItem** — refMasterField=CONTACTADDRESSBOOKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
