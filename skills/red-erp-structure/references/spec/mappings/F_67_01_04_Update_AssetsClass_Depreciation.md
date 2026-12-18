# mapping F_67_01_04_Update_AssetsClass_Depreciation

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_67_01_04_Update_AssetsClass_Depreciation.xml`

- จาก `-` → `Assetsclass`
- description: Update_AssetsClass_Depreciation

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assetsclass`

- **ตารางลูก `AssetValueItem`** ← แถวต้นทาง = `QUERYDATA("select c.from_fiscalyears as processyear, c.from_period as processmonth, b.code as assetsclasscode, sum(a.price_assets) as total_price_assets , sum(ifnull(d.depreciation_amount,0)) as total_depreciation, d.remark from assetsassets a left join assetsclassassetsclass b on a.assetsclassid=b.id left join depreciationrundepreciationrun c on c.txno='"+$M.getString("txNo")+"' left join depreciationrundepreciationrundepreciationassetitem d on c.id=d.depreciationrunid and d.assetsid=a.id where b.code='"+$P.getString("code")+"' group by b.code ", "")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| processyear | `$ITEM.getInt("processyear")` |  |  |
| processmonth | `$ITEM.getInt("processmonth")` |  |  |
| total_price_assets | `$ITEM.getDouble("total_price_assets")` |  |  |
| total_depreciation | `$ITEM.getDouble("total_depreciation")` |  |  |

- **ตารางลูก `BranchItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| asset_glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| asset_glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| asset_glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccount_accumulateID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccount_accumulateCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccount_accumulateName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| depreciationmethodID | (ชื่อเดียวกัน) |  | Y | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationmethodCode | (ชื่อเดียวกัน) |  | Y | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationmethodName | (ชื่อเดียวกัน) |  | Y | reference=depreciationmethoddepreciationmethod referenceName=depreciationmethod |
| depreciationkeyID | (ชื่อเดียวกัน) |  | Y | reference=depreciationkeydepreciationkey referenceName=depreciationkey |
| depreciationkeyCode | (ชื่อเดียวกัน) |  | Y | reference=depreciationkeydepreciationkey referenceName=depreciationkey |
| depreciationkeyName | (ชื่อเดียวกัน) |  | Y | reference=depreciationkeydepreciationkey referenceName=depreciationkey |

**AssetValueItem** — refMasterField=ASSETSCLASSID


**BranchItem** — refMasterField=ASSETSCLASSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
