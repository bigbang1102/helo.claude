# mapping AA_P_001_Create_Assets_By_GrAssets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_001_Create_Assets_By_GrAssets.xml`

- จาก `Assets` → `Assets`
- data-from-expression: `$M.{"MaterialItem"}.getModelsByCondition("serialno!=")`
- description: Create_Assets_By_GrAssets  :: Code=serialno

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$MITEM.getProperty("serialno")` |  |  |
| name | `$MITEM.getProperty("materialName")` |  |  |
| assets_status |  | `new` |  |
| description | `$MITEM.getProperty("description")` |  |  |
| serial_no | `$MITEM.getProperty("serialno")` |  |  |
| pictrue_assets | `$MITEM.getProperty("pictrue_assets")` |  |  |
| downloadpictrue_assets |  | `__NEW` |  |
| parent_txno | `$MITEM.getProperty("parent_refdocno")` |  |  |
| parent_txtype | `$MITEM.getProperty("parent_refdoctype")` |  |  |
| parent_txdate | `$MITEM.getProperty("parent_refdocdate")` |  |  |
| grassets_txno | `$M.{"txNo"}` |  |  |
| grassets_txtype | `$M.{"txType"}` |  |  |
| grassets_remark | `$MITEM.getProperty("remark")` |  |  |
| price | `$MITEM.getProperty("amount")` |  |  |
| salvage_value | `1` |  |  |
| startcal_date | `$M.{"txDate"}` |  |  |
| book_value | `$MITEM.getProperty("amount")` |  |  |
| materialsubgroupCode | `($F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialsubgroupCode")!=null?$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialsubgroupCode"):0)` |  |  |
| depreciationareaCode | `($F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialtypeCode")!=null?$F.{"MaterialtypeFacade",$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialtypeCode")}.getProperty("depreciationareaCode"):($F.{"MaterialgroupFacade",$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialgroupCode")}.getProperty("materialtypeCode")!=null?$F.{"MaterialtypeFacade",$F.{"MaterialgroupFacade",$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialgroupCode")}.getProperty("materialtypeCode")}.getProperty("depreciationareaCode"):0))` |  |  |
| materialgroupCode | `($F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialgroupCode")!=null?$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialgroupCode"):($F.{"MaterialsubgroupFacade",$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialsubgroupCode")}.getProperty("materialgroupCode")!=null?$F.{"MaterialsubgroupFacade",$F.{"MaterialFacade",$MITEM.getProperty("materialCode")}.getProperty("materialsubgroupCode")}.getProperty("materialgroupCode"):0))` |  |  |
| materialCode | `$MITEM.getProperty("materialCode")` |  |  |
| materialName | `$MITEM.getProperty("materialName")` |  |  |

- **ตารางลูก `loanitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `componentsItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `pmItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `depreciationItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MaterialtypeFacade`: `depreciationareaCode`, `depreciationareaCode`
- `MaterialgroupFacade`: `materialtypeCode`, `materialtypeCode`
- `MaterialFacade`: `materialsubgroupCode`, `materialsubgroupCode`, `materialtypeCode`, `materialtypeCode`, `materialgroupCode`, `materialgroupCode`, `materialgroupCode`, `materialgroupCode`, `materialsubgroupCode`, `materialsubgroupCode`
- `MaterialsubgroupFacade`: `materialgroupCode`, `materialgroupCode`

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

