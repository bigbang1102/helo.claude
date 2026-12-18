# mapping AA_P_001_Update_Calculatedepreciation

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_001_Update_Calculatedepreciation.xml`

- จาก `-` → `Calculatedepreciation`
- description: Update_Calculatedepreciation     :: CalculatedepreciationAssetItem set AssetCode

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Calculatedepreciation`

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** ← แถวต้นทาง = `QUERYDATA("select a.code as assets_code, a.name as assets_name from assetsassets as a ,depreciationareadepreciationarea AS b, depreciationareadepreciationarea as c where c.code='"+$M.{"depreciationareaCode"}+"' and a.depreciationareaid=b.id and a.depreciationareaid=c.id and a.assets_status<>'sale' and a.depreciationareaid >0 ","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| assetsCode | `$ITEM.getProperty("ASSETS_CODE")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| depreciationareaID | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |
| depreciationareaCode | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |
| depreciationareaName | (ชื่อเดียวกัน) |  |  | reference=depreciationareadepreciationarea referenceName=depreciationarea |

**AssetItem** — refMasterField=CALCULATEDEPRECIATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**reminderItem** — refMasterField=CALCULATEDEPRECIATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
