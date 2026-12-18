# mapping GEN_CR_INITIAL_CHARACTERISTICCLASS

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_CHARACTERISTICCLASS.xml`

- จาก `-` → `Characteristicclass`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Characteristicclass`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `PropertyDependencyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GenerateItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PropertyItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**PropertyItem** — refMasterField=CHARACTERISTICCLASSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertygroupID | (ชื่อเดียวกัน) |  |  | reference=propertygrouppropertygroup referenceName=propertygroup |
| propertygroupCode | (ชื่อเดียวกัน) |  |  | reference=propertygrouppropertygroup referenceName=propertygroup |
| propertygroupName | (ชื่อเดียวกัน) |  |  | reference=propertygrouppropertygroup referenceName=propertygroup |

**PropertyDependencyItem** — refMasterField=CHARACTERISTICCLASSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| dependency_propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| dependency_propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| dependency_propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |

**GenerateItem** — refMasterField=CHARACTERISTICCLASSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
