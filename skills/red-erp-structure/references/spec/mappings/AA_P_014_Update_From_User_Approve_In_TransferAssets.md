# mapping AA_P_014_Update_From_User_Approve_In_TransferAssets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_014_Update_From_User_Approve_In_TransferAssets.xml`

- จาก `-` → `Transferassets`
- description: ÍÑ¾à´·¾¹Ñ¡§Ò¹áÅÐÊ¶Ò¹·Õèà´ÔÁà¢éÒä»ã¹ãºâÍ¹ÂéÒÂ

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Transferassets`

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| default_warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| default_warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| default_warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| default_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| default_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| default_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**AssetItem** — refMasterField=TRANSFERASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| from_warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| from_warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| from_warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| from_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| from_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| from_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| to_warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| to_warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| to_warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| to_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| to_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| to_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**reminderItem** — refMasterField=TRANSFERASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
