# mapping PM_UPDATE_ASSET_ITEMPM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/PM_UPDATE_ASSET_ITEMPM.xml`

- จาก `-` → `Assets`
- description: PM_UPDATE_ASSET_ITEMPM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `depreciationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `pmItem`** ← แถวต้นทาง = `$M.{"PreventiveItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pm_status |  | `N` |  |
| preventivelistCode | `($ITEM.getProperty("preventiveCode")!=null&&!$ITEM.getProperty("preventiveCode").equals("")?$ITEM.getProperty("preventiveCode"):"")` |  |  |
| preventivelistName | `($ITEM.getProperty("preventiveName")!=null&&!$ITEM.getProperty("preventiveName").equals("")?$ITEM.getProperty("preventiveName"):"")` |  |  |
| employeeCode | `($ITEM.getProperty("technicianCode")!=null&&!$ITEM.getProperty("technicianCode").equals("")?$ITEM.getProperty("technicianCode"):"")` |  |  |
| employeeName | `($ITEM.getProperty("technicianName")!=null&&!$ITEM.getProperty("technicianName").equals("")?$ITEM.getProperty("technicianName"):"")` |  |  |

- **ตารางลูก `componentsItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| depreciationareaID | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |
| depreciationareaCode | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |
| depreciationareaName | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| locationID | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationCode | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationName | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| assetsgroupID | (ชื่อเดียวกัน) |  |  | reference=assetgroupassetgroup referenceName=assetgroup |
| assetsgroupCode | (ชื่อเดียวกัน) |  |  | reference=assetgroupassetgroup referenceName=assetgroup |
| assetsgroupName | (ชื่อเดียวกัน) |  |  | reference=assetgroupassetgroup referenceName=assetgroup |

**depreciationItem** — refMasterField=ASSETSID


**componentsItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| componentsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| componentsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| componentsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**transferItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| locationID | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationCode | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationName | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**repairItem** — refMasterField=ASSETSID


**pmItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| preventivelistID | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| preventivelistCode | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| preventivelistName | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
