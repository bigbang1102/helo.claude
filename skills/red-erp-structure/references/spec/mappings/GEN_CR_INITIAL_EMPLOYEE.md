# mapping GEN_CR_INITIAL_EMPLOYEE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_EMPLOYEE.xml`

- จาก `-` → `Employee`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Employee`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `FacebookaccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LineaccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutletItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `StoragelocationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BranchItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DirectReportItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `JournalItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepartmentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubPositionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CharttypeItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| lastname | (ชื่อเดียวกัน) |  | Y |  |
| username | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| holidaygroupID | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupCode | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupName | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| typeID | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| typeCode | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| typeName | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| patternworkdayID | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayCode | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayName | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| employeegroupID | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| employeegroupCode | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| employeegroupName | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |

**DirectReportItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| directreporttoID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| directreporttoCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| directreporttoName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**DepartmentItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**SubPositionItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |

**BranchItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |

**StoragelocationItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |

**OutletItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |

**JournalItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| journalID | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalCode | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalName | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |

**CharttypeItem** — refMasterField=EMPLOYEEID


**AssetItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| senderassetID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| senderassetCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| senderassetName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receiverassetID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receiverassetCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receiverassetName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**LineaccountItem** — refMasterField=EMPLOYEEID


**FacebookaccountItem** — refMasterField=EMPLOYEEID

