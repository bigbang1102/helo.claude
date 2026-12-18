# mapping GEN_CR_INITIAL_CHARATERISTIC

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_CHARATERISTIC.xml`

- จาก `-` → `Characteristic`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Characteristic`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `PropertyItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| characteristicclassID | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |
| characteristicclassCode | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |
| characteristicclassName | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |

**PropertyItem** — refMasterField=CHARACTERISTICID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
