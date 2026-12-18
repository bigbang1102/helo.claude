# mapping AA_P_001_Update_Assets_locationItem

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_001_Update_Assets_locationItem.xml`

- จาก `Assets` → `Assets`
- description: Update_Assets_warehouseItem_By_Grassets ::  Transferitem ¶éÒ warehouse ¡Ñº employee äÁèÁÕàÍÒ¤èÒ default

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

- **ตารางลูก `loanitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `componentsItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `pmItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}.getModelsByCondition("serialno="+$P.{"code"})` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdocno | `$ITEM.getProperty("parent_refdocno")` |  |  |
| flow_refdoctype | `$ITEM.getProperty("parent_refdoctype")` |  |  |
| flow_refdocdate | `$ITEM.getProperty("parent_refdocdate")` |  |  |
| warehouseCode | `($ITEM.getProperty("warehouseCode")!=null&&!$ITEM.getProperty("warehouseCode").equals("")?$ITEM.getProperty("warehouseCode"):$M.{"default_warehouseCode"})` |  |  |
| warehouseName | `($ITEM.getProperty("warehouseName")!=null&&!$ITEM.getProperty("warehouseName").equals("")?$ITEM.getProperty("warehouseName"):$M.{"default_warehouseName"})` |  |  |
| employeeCode | `($ITEM.getProperty("employeeCode")!=null&&!$ITEM.getProperty("employeeCode").equals("")?$ITEM.getProperty("employeeCode"):$M.{"default_employeeCode"})` |  |  |
| employeeName | `($ITEM.getProperty("employeeName")!=null&&!$ITEM.getProperty("employeeName").equals("")?$ITEM.getProperty("employeeName"):$M.{"default_employeeName"})` |  |  |

- **ตารางลูก `depreciationItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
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
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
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

**loanitem** — refMasterField=ASSETSID

