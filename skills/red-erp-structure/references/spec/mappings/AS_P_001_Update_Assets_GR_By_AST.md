# mapping AS_P_001_Update_Assets_GR_By_AST

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AS_P_001_Update_Assets_GR_By_AST.xml`

- จาก `-` → `Assets`
- data-from-expression: `QUERYDATA("select c.* from transferassetstransferassets a left join transferassetstransferassetsgiassetsitem b on a.id=b.transferassetsid left join assetsassets c on b.assetsid=c.id where a.txno='" + $M.getString("txNo") + "' limit 1 ", "")`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| price_assets | `$MITEM.getDouble("price_assets")` |  |  |
| price_depreciation | `$MITEM.getDouble("price_depreciation")` |  |  |
| salvage_value | `$MITEM.getDouble("salvage_value")` |  |  |
| lifetime | `$MITEM.getInt("lifetime")` |  |  |
| lifetime_depreciation | `$MITEM.getInt("lifetime_depreciation")` |  |  |
| acc_depreciation | `$MITEM.getDouble("acc_depreciation")` |  |  |
| book_value | `$MITEM.getDouble("book_value")` |  |  |
| costcenterCode | `$M.getString("movementtypeCode").equals("AST-02")?$MITEM.getString("costcenterCode"):$P.getString("costcenterCode")` |  |  |
| assetsclassCode | `$M.getString("movementtypeCode").equals("AST-01")?$MITEM.getString("assetsclassCode"):$P.getString("assetsclassCode")` |  |  |
| old_assetsCode | `$MITEM.getString("code")==null?"":$MITEM.getString("code")` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutofareaItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepreciationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| assets_status | (ชื่อเดียวกัน) |  | Y |  |
| isloan | (ชื่อเดียวกัน) |  | Y |  |
| serial_no | (ชื่อเดียวกัน) |  | Y |  |
| price_assets | (ชื่อเดียวกัน) |  | Y |  |
| price_depreciation | (ชื่อเดียวกัน) |  | Y |  |
| salvage_value | (ชื่อเดียวกัน) |  | Y |  |
| lifetime_depreciation | (ชื่อเดียวกัน) |  | Y |  |
| startcal_date | (ชื่อเดียวกัน) |  | Y |  |
| endcal_date | (ชื่อเดียวกัน) |  | Y |  |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| assets_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| assets_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| assets_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| employeeID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| assetsgroupID | (ชื่อเดียวกัน) |  |  | reference=assetsgroupassetsgroup referenceName=assetsgroup |
| assetsgroupCode | (ชื่อเดียวกัน) |  |  | reference=assetsgroupassetsgroup referenceName=assetsgroup |
| assetsgroupName | (ชื่อเดียวกัน) |  |  | reference=assetsgroupassetsgroup referenceName=assetsgroup |
| assetsclassID | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassCode | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassName | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
| main_assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| main_assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| main_assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| old_assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| old_assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| old_assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |

**DepreciationItem** — refMasterField=ASSETSID


**OutofareaItem** — refMasterField=ASSETSID


**transferItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**repairItem** — refMasterField=ASSETSID


**AttachItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**DistributeprofitcenterItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |

**DistributecostcenterItem** — refMasterField=ASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| costcenterviewID | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
