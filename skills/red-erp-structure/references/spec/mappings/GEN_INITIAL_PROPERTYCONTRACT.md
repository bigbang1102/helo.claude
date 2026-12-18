# mapping GEN_INITIAL_PROPERTYCONTRACT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_INITIAL_PROPERTYCONTRACT.xml`

- จาก `-` → `Propertycontract`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Propertycontract`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `attachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receive_date | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| customerinterID | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
| customerinterCode | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
| customerinterName | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
| receive_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receive_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receive_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**attachItem** — refMasterField=PROPERTYCONTRACTID

