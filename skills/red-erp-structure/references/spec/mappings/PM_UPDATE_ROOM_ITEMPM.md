# mapping PM_UPDATE_ROOM_ITEMPM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/PM_UPDATE_ROOM_ITEMPM.xml`

- จาก `-` → `Room`
- description: PM_UPDATE_ROOM_ITEMPM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Room`

- **ตารางลูก `AvailabilityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `RoomStatusItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContractItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PmItem`** ← แถวต้นทาง = `$M.{"PreventiveItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pm_status |  | `N` |  |
| preventivelistCode | `($ITEM.getProperty("preventiveCode")!=null&&!$ITEM.getProperty("preventiveCode").equals("")?$ITEM.getProperty("preventiveCode"):"")` |  |  |
| employeeCode | `($ITEM.getProperty("technicianCode")!=null&&!$ITEM.getProperty("technicianCode").equals("")?$ITEM.getProperty("technicianCode"):"")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| projectsiteID | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| projectsiteCode | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| projectsiteName | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| water_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| water_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| water_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| roomtypeID | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| roomtypeCode | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| roomtypeName | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| floorID | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |
| floorCode | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |
| floorName | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |

**ContractItem** — refMasterField=ROOMID


**AvailabilityItem** — refMasterField=ROOMID


**RoomStatusItem** — refMasterField=ROOMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomstatusID | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusCode | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusName | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusvalueID | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |
| roomstatusvalueCode | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |
| roomstatusvalueName | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |

**PmItem** — refMasterField=ROOMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| preventivelistID | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| preventivelistCode | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| preventivelistName | (ชื่อเดียวกัน) |  |  | reference=preventivelistpreventivelist referenceName=preventivelist |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
