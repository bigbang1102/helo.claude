# mapping GEN_HR_INITIAL_EMPLOYEEATTENDANCE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_INITIAL_EMPLOYEEATTENDANCE.xml`

- จาก `-` → `Employeeattendance`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Employeeattendance`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `LeaveItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LeaveprofileItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LateItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| leaveprofileID | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |
| leaveprofileCode | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |
| leaveprofileName | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| employeeID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |

**LeaveprofileItem** — refMasterField=EMPLOYEEATTENDANCEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| leaveprofileID | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |
| leaveprofileCode | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |
| leaveprofileName | (ชื่อเดียวกัน) |  |  | reference=leaveprofileleaveprofile referenceName=leaveprofile |

**LateItem** — refMasterField=EMPLOYEEATTENDANCEID


**LeaveItem** — refMasterField=EMPLOYEEATTENDANCEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| leavetypeID | (ชื่อเดียวกัน) |  |  | reference=leavetypeleavetype referenceName=leavetype |
| leavetypeCode | (ชื่อเดียวกัน) |  |  | reference=leavetypeleavetype referenceName=leavetype |
| leavetypeName | (ชื่อเดียวกัน) |  |  | reference=leavetypeleavetype referenceName=leavetype |
