# mapping AA_P_015_Update_Date_RequestoutareaAssets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_015_Update_Date_RequestoutareaAssets.xml`

- จาก `-` → `Requestoutareaassets`
- description: ÍÑ·à´µ ÇÑ¹·Õè¹ÓÊÔ¹·ÃÑ¾ÂìÍÍ¡ áÅÐ ÇÑ¹·Õè ¹ÓÊÔ¹·ÃÑ¾Âìà¢éÒ

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Requestoutareaassets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| out_date | `($M.getProperty("status").equals("active")?CURRENTDATE():$M.getProperty("out_date"))` |  |  |
| return_date | `($M.getProperty("status").equals("success")?CURRENTDATE():$M.getProperty("return_date"))` |  |  |

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**AssetItem** — refMasterField=REQUESTOUTAREAASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**reminderItem** — refMasterField=REQUESTOUTAREAASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
