# mapping updateManpowerrequest2

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/updateManpowerrequest2.xml`

- จาก `-` → `Manpowerrequest`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Manpowerrequest`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| ceo_result | `GETAPPROVEINFO($M.{"txType"},$M.{"txNo"},"0","4").getProperty("REMARK")` |  |  |

- **ตารางลูก `DocumentItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeetypeID | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeCode | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeName | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| requestbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requestbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requestbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| hr_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| ceo_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| ceo_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| ceo_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| supervisorID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| supervisorCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| supervisorName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| hr_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| ceo_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| ceo_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| ceo_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| companyID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| companyCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| companyName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**DocumentItem** — refMasterField=MANPOWERREQUESTID

