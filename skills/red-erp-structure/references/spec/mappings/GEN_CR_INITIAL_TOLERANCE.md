# mapping GEN_CR_INITIAL_TOLERANCE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_TOLERANCE.xml`

- จาก `-` → `Tolerance`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Tolerance`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `ToleranceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**ToleranceItem** — refMasterField=TOLERANCEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| termofpaymentkeyID | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyCode | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyName | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
