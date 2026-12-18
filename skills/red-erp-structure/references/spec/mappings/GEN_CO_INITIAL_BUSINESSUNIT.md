# mapping GEN_CO_INITIAL_BUSINESSUNIT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CO_INITIAL_BUSINESSUNIT.xml`

- จาก `-` → `Businessunit`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businessunit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `CostcenterHierarchyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitcenterHierarchyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostcenterMaterialGroupItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitcenterMaterialGroupItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitcenterItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessunitgroupID | (ชื่อเดียวกัน) |  |  | reference=businessunitgroupbusinessunitgroup referenceName=businessunitgroup |
| businessunitgroupCode | (ชื่อเดียวกัน) |  |  | reference=businessunitgroupbusinessunitgroup referenceName=businessunitgroup |
| businessunitgroupName | (ชื่อเดียวกัน) |  |  | reference=businessunitgroupbusinessunitgroup referenceName=businessunitgroup |

**ProfitcenterHierarchyItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterhierarchyID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchyCode | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchyName | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |

**ProfitcenterItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  | Y | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  | Y | reference=profitcenterprofitcenter referenceName=profitcenter |

**CostcenterHierarchyItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterhierarchyID | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchyCode | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchyName | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |

**CostcenterItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  | Y | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  | Y | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  | Y | reference=costcentercostcenter referenceName=costcenter |

**ProfitcenterMaterialGroupItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialgroupID | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |

**CostcenterMaterialGroupItem** — refMasterField=BUSINESSUNITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
