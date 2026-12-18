# mapping GEN_CR_INITIAL_REGISTERCUSTOMER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_REGISTERCUSTOMER.xml`

- จาก `-` → `Registercustomer`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Registercustomer`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `BankItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| mobile | (ชื่อเดียวกัน) |  | Y |  |
| email | (ชื่อเดียวกัน) |  | Y |  |
| titlename | (ชื่อเดียวกัน) |  | Y |  |
| lastname | (ชื่อเดียวกัน) |  | Y |  |
| password | (ชื่อเดียวกัน) |  | Y |  |
| confirm_password | (ชื่อเดียวกัน) |  | Y |  |
| birthdate | (ชื่อเดียวกัน) |  | Y |  |
| facebook | (ชื่อเดียวกัน) |  | Y |  |
| lineid | (ชื่อเดียวกัน) |  | Y |  |
| nationality | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**BankItem** — refMasterField=REGISTERCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
