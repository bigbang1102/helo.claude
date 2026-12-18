# mapping GEN_FI_INITIAL_BANK

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_INITIAL_BANK.xml`

- จาก `-` → `Bank`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Bank`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `CreditcardItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| usagestatus | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**CreditcardItem** — refMasterField=BANKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
