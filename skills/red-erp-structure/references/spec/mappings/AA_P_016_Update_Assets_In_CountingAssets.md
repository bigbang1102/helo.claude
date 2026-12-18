# mapping AA_P_016_Update_Assets_In_CountingAssets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_016_Update_Assets_In_CountingAssets.xml`

- จาก `-` → `Countingassets`
- description: update  ¢éÍÁÙÅÊÔ¹·ÃÑ¾Âì ã¹àÍ¡ÊÒÃµÃÇ¨¹Ñº

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Countingassets`

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CountingAssetItem`** ← แถวต้นทาง = `QUERYDATA("SELECT a.id, a.assets_status, a.code as asset_code, a.name as asset_name, d.code as warehouse_code, d.name as warehouse_name , e.code as emp_code, e.name as emp_name FROM assetsassets as a, assetsassetstransferitem as b, (SELECT item.assetsid, max(item.detailorderno) as lastdetail FROM assetsassetstransferitem as item GROUP BY item.assetsid) as c, warehousewarehouse as d, employeeemployee as e WHERE a.id=b.assetsid AND b.assetsid =c.assetsid AND b.detailorderno =c.lastdetail AND b.warehouseid=d.id AND b.employeeid=e.id AND a.assets_status not in('sale') AND d.code like '"+($M.getProperty("warehouseCode")==null \|\| $M.getProperty("warehouseCode").equals("")?"%":"%"+$M.getProperty("warehouseCode")+"%")+"' AND e.code like '"+($M.getProperty("employeeCode")==null \|\| $M.getProperty("employeeCode").equals("")?"%":"%"+$M.getProperty("employeeCode")+"%")+"' ORDER BY a.id","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| total_assets | `1` |  |  |
| total_count | `0` |  |  |
| difference | `1` |  |  |
| status_counting | `"N"` |  |  |
| assetsCode | `$ITEM.getProperty("ASSET_CODE")` |  |  |
| assetsName | `$ITEM.getProperty("ASSET_NAME")` |  |  |

- **ตารางลูก `CountingUploadItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| employee_countingID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_countingCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_countingName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**CountingAssetItem** — refMasterField=COUNTINGASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**CountingUploadItem** — refMasterField=COUNTINGASSETSID


**reminderItem** — refMasterField=COUNTINGASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
