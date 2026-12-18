# mapping GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG.xml`

- จาก `-` → `Consignmentgoldconfig`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Consignmentgoldconfig`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `InterestItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InterestfractionItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| material_feeID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| material_feeCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| material_feeName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| forfeit_storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| forfeit_storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| forfeit_storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |

**InterestItem** — refMasterField=CONSIGNMENTGOLDCONFIGID


**InterestfractionItem** — refMasterField=CONSIGNMENTGOLDCONFIGID

