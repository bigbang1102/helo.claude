# mapping GEN_AD_INITIAL_ARSUBLEDGER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AD_INITIAL_ARSUBLEDGER.xml`

- จาก `-` → `Arsubledger`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Arsubledger`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `glaccountItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| document_type | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| valid_from_fiscalyearsID | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| valid_from_fiscalyearsCode | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| valid_from_fiscalyearsName | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |

**glaccountItem** — refMasterField=ARSUBLEDGERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| side | (ชื่อเดียวกัน) |  | Y |  |
| materialtypeID | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialgroupID | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| previous_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| previous_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| previous_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
