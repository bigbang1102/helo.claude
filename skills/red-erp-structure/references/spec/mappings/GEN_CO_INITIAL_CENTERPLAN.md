# mapping GEN_CO_INITIAL_CENTERPLAN

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CO_INITIAL_CENTERPLAN.xml`

- จาก `-` → `Centerplan`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Centerplan`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `GlaccountItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| fiscalyearsID | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| fiscalyearsCode | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| fiscalyearsName | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| costcenterhierarchyID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchyCode | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchyName | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| profitcenterhierarchyID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchyCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchyName | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |

**GlaccountItem** — refMasterField=CENTERPLANID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
