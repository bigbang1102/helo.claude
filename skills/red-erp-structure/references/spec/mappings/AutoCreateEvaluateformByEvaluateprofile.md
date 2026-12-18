# mapping AutoCreateEvaluateformByEvaluateprofile

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AutoCreateEvaluateformByEvaluateprofile.xml`

- จาก `-` → `Evaluateform`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Evaluateform`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Evaluateform` |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdocdate | `$M.{"txDate"}` |  |  |

- **ตารางลูก `KpilevelItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DocumentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CompetencyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `KpitopicItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payrollareaID | (ชื่อเดียวกัน) |  |  | reference=payrollareapayrollarea referenceName=payrollarea |
| payrollareaCode | (ชื่อเดียวกัน) |  |  | reference=payrollareapayrollarea referenceName=payrollarea |
| payrollareaName | (ชื่อเดียวกัน) |  |  | reference=payrollareapayrollarea referenceName=payrollarea |
| employeetypeID | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeCode | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeName | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| commanderID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| commanderCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| commanderName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**CompetencyItem** — refMasterField=EVALUATEFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| competencyID | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| competencyCode | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| competencyName | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |

**KpilevelItem** — refMasterField=EVALUATEFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| kpilevelID | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelCode | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelName | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |

**KpitopicItem** — refMasterField=EVALUATEFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| kpilevelID | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelCode | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelName | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpitopicID | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |
| kpitopicCode | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |
| kpitopicName | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |

**DocumentItem** — refMasterField=EVALUATEFORMID

