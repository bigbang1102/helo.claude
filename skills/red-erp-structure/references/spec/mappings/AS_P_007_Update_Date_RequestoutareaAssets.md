# mapping AS_P_007_Update_Date_RequestoutareaAssets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AS_P_007_Update_Date_RequestoutareaAssets.xml`

- จาก `-` → `Requestoutareaassets`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Requestoutareaassets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| out_date | `($M.getProperty("status").equals("active")?CURRENTDATE():$M.getProperty("out_date"))` |  |  |
| return_date | `($M.getProperty("status").equals("success")?CURRENTDATE():$M.getProperty("return_date"))` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| createbyID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**AssetItem** — refMasterField=REQUESTOUTAREAASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**AttachItem** — refMasterField=REQUESTOUTAREAASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
