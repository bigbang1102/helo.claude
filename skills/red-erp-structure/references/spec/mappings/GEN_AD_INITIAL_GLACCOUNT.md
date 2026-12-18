# mapping GEN_AD_INITIAL_GLACCOUNT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AD_INITIAL_GLACCOUNT.xml`

- จาก `-` → `Glaccount`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Glaccount`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SubledgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReportItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReversetItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| charttype | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| controlaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| controlaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| controlaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**SubledgerItem** — refMasterField=GLACCOUNTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subledgerID | (ชื่อเดียวกัน) |  |  | reference=subledgersubledger referenceName=subledger |
| subledgerCode | (ชื่อเดียวกัน) |  |  | reference=subledgersubledger referenceName=subledger |
| subledgerName | (ชื่อเดียวกัน) |  |  | reference=subledgersubledger referenceName=subledger |

**ReportItem** — refMasterField=GLACCOUNTID


**ReversetItem** — refMasterField=GLACCOUNTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| reverseglaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| reverseglaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| reverseglaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
