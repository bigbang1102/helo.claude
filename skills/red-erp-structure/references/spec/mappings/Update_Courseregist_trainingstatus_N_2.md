# mapping Update_Courseregist_trainingstatus_N_2

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/Update_Courseregist_trainingstatus_N_2.xml`

- จาก `-` → `Courseregist`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Courseregist`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| hr_result |  | `unapprove` |  |
| training_status |  | `N` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| oa_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| oa_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| oa_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| oa_supervisorID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| oa_supervisorCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| oa_supervisorName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_officerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_officerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_officerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| courseID | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| courseCode | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| courseName | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
