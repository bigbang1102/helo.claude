# mapping AS_P_007_Update_StatusAssets_loan

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AS_P_007_Update_StatusAssets_loan.xml`

- จาก `-` → `Assets`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| isloan |  | `2` |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `repairItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutofareaItem`** ← แถวต้นทาง = `$M.{"AssetItem"}.getModelsByCondition("assetsCode="+$P.{"code"})` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| status |  | `2` |  |

- **ตารางลูก `DepreciationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `transferItem`** (คัดลอกทั้งตาราง)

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
| depreciationmethodID | (ชื่อเดียวกัน) |  |  | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationmethodCode | (ชื่อเดียวกัน) |  |  | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationmethodName | (ชื่อเดียวกัน) |  |  | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationkeyID | (ชื่อเดียวกัน) |  |  | reference=depreciationkeydepreciationkey referenceName=depreciationkey |
| depreciationkeyCode | (ชื่อเดียวกัน) |  |  | reference=depreciationkeydepreciationkey referenceName=depreciationkey |
| depreciationkeyName | (ชื่อเดียวกัน) |  |  | reference=depreciationkeydepreciationkey referenceName=depreciationkey |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| employeeID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| assetsclassID | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassCode | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassName | (ชื่อเดียวกัน) |  |  | reference=assetsclassassetsclass referenceName=assetsclass |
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
