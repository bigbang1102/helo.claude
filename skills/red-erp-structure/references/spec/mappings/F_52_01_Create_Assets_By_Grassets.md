# mapping F_52_01_Create_Assets_By_Grassets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_52_01_Create_Assets_By_Grassets.xml`

- จาก `Assets` → `Assets`
- data-from-expression: `QUERYDATA("select b.*,round( e.lifetime_depreciation,0)as useful_life,d.scrap_value,a.branchcode,a.branchname from grassetsgrassets a left join grassetsgrassetsmaterialitem b on a.id=b.grassetsid left join materialmaterial c on b.materialid=c.id and c.usagestatus='release' and c.removestatus<>'remove' left join matgroupasassetmatgroupasasset d on c.materialgroupid=d.materialgroupid and c.usagestatus='release' and c.removestatus<>'remove' left join assetsclassassetsclass e on b.assetsclassid=e.id where a.txno='" + $M.getString("txNo") + "' group by a.txno, b.detailorderno ", "")`
- description: Create_Assets_By_GrAssets  :: Code=serialno

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$MITEM.getProperty("serialno")==null?"":$MITEM.getProperty("serialno")` |  |  |
| name | `($MITEM.getProperty("materialName")==null?"":$MITEM.getProperty("materialName"))+($MITEM.getProperty("description")==null?"":$MITEM.getProperty("description"))` |  |  |
| assets_status |  | `inuse` |  |
| isloan |  | `1` |  |
| serial_no | `$MITEM.getProperty("serialno")==null?"":$MITEM.getProperty("serialno")` |  |  |
| pictrue_assets | `$MITEM.getProperty("pictrue_assets")==null?"":$MITEM.getProperty("pictrue_assets")` |  |  |
| downloadpictrue_assets |  | `__NEW` |  |
| usagestatus | `$F.{"AssetsclassFacade",$MITEM.getString("assetsclassCode")}==null?"":$F.{"AssetsclassFacade",$MITEM.getString("assetsclassCode")}.getProperty("usagestatus")` |  |  |
| description | `$MITEM.getProperty("description")==null?"":$MITEM.getProperty("description")` |  |  |
| depreciation_status |  | `Y` |  |
| parent_txno | `$M.getString("flow_refdocno")` |  |  |
| parent_txtype | `$M.getString("flow_refdoctype")` |  |  |
| grassets_txno | `$M.{"txNo"}` |  |  |
| grassets_txtype | `$M.{"txType"}` |  |  |
| grassets_remark | `$MITEM.getProperty("remark")==null?"":$MITEM.getProperty("remark")` |  |  |
| price_assets | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| price_depreciation | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| salvage_value | `$MITEM.getDouble("scrap_value")` |  |  |
| lifetime | `$MITEM.getInt("useful_life")` |  |  |
| lifetime_depreciation | `$MITEM.getInt("useful_life")*365` |  |  |
| startcal_date | `$M.{"txDate"}` |  |  |
| endcal_date | `red.kernel.util.MyDate.dateAdd("D", $M.getDate("txDate"),$MITEM.getInt("useful_life")*365)` |  |  |
| book_value | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| costcenterCode | `$MITEM.getProperty("costcenterCode")==null?"":$MITEM.getProperty("costcenterCode")` |  |  |
| costcenterName | `$MITEM.getProperty("costcenterName")==null?"":$MITEM.getProperty("costcenterName")` |  |  |
| branchCode | `$MITEM.getProperty("branchCode")==null?"":$MITEM.getProperty("branchCode")` |  |  |
| branchName | `$MITEM.getProperty("branchName")==null?"":$MITEM.getProperty("branchName")` |  |  |
| employeeCode | `$MITEM.getString("employeeCode")` |  |  |
| employeeName | `$MITEM.getString("employeeName")` |  |  |
| materialCode | `$MITEM.getString("materialCode")` |  |  |
| materialName | `$MITEM.getString("materialName")` |  |  |
| assetsgroupCode | `((Model)QUERYDATA("select code from assetsgroupassetsgroup where flow_refdocno='"+$M.{"flow_refdocno"}+"' and ref_materialcode='"+$MITEM.getProperty("materialCode")+"'","").get(0)).getString("code")!=null?((Model)QUERYDATA("select code from assetsgroupassetsgroup where flow_refdocno='"+$M.{"flow_refdocno"}+"' and ref_materialcode='"+$MITEM.getProperty("materialCode")+"'","").get(0)).getString("code"):""` |  |  |
| assetsclassCode | `$MITEM.getString("assetsclassCode")` |  |  |
| assetsclassName | `$MITEM.getString("assetsclassName")` |  |  |
| storagelocationCode | `$MITEM.getString("storagelocationCode")` |  |  |
| storagelocationName | `$MITEM.getString("storagelocationName")` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutofareaItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepreciationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `AssetsclassFacade`: `"AssetsclassFacade",$MITEM.getString("assetsclassCode")}.getProperty("usagestatus`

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
