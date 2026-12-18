# mapping GEN_CR_INITIAL_BRANCH

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_BRANCH.xml`

- จาก `-` → `Branch`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Branch`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `DeliveryPlaceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| address | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| holidaygroupID | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupCode | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupName | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| provinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| provinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| provinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| patternworkdayID | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayCode | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayName | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| businessplaceID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |

**DeliveryPlaceItem** — refMasterField=BRANCHID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
