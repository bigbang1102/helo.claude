# mapping GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM.xml`

- จาก `-` → `Employee`
- description: GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Employee`

- **ตารางลูก `FamilyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WorkingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `EmergencyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TreatmentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CautionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WelfareItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| description | `$M.{"description"}` |  |  |
| amount | `$M.{"amount"}` |  |  |
| remark | `$M.{"remark"}` |  |  |

- **ตารางลูก `RelativecompanyItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DelinquentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GuaranteeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `EducationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `RewardItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PositionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| holidaygroupID | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupCode | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| holidaygroupName | (ชื่อเดียวกัน) |  |  | reference=holidaygroupholidaygroup referenceName=holidaygroup |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| typeID | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| typeCode | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| typeName | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| position_commandID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| position_commandCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| position_commandName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employeegroupID | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| employeegroupCode | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| employeegroupName | (ชื่อเดียวกัน) |  |  | reference=employeegroupemployeegroup referenceName=employeegroup |
| partyID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| partyCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| partyName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**PositionItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| partyID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| partyCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| partyName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| unitName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**EducationItem** — refMasterField=EMPLOYEEID


**WorkingItem** — refMasterField=EMPLOYEEID


**FamilyItem** — refMasterField=EMPLOYEEID


**GuaranteeItem** — refMasterField=EMPLOYEEID


**RelativecompanyItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |

**EmergencyItem** — refMasterField=EMPLOYEEID


**RewardItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| rewardID | (ชื่อเดียวกัน) |  |  | reference=rewardreward referenceName=reward |
| rewardCode | (ชื่อเดียวกัน) |  |  | reference=rewardreward referenceName=reward |
| rewardName | (ชื่อเดียวกัน) |  |  | reference=rewardreward referenceName=reward |

**DelinquentItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| delinquentID | (ชื่อเดียวกัน) |  |  | reference=delinquentdelinquent referenceName=delinquent |
| delinquentCode | (ชื่อเดียวกัน) |  |  | reference=delinquentdelinquent referenceName=delinquent |
| delinquentName | (ชื่อเดียวกัน) |  |  | reference=delinquentdelinquent referenceName=delinquent |

**CautionItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cautionID | (ชื่อเดียวกัน) |  |  | reference=cautioncaution referenceName=caution |
| cautionCode | (ชื่อเดียวกัน) |  |  | reference=cautioncaution referenceName=caution |
| cautionName | (ชื่อเดียวกัน) |  |  | reference=cautioncaution referenceName=caution |

**WelfareItem** — refMasterField=EMPLOYEEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| welfareID | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |
| welfareCode | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |
| welfareName | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |

**TreatmentItem** — refMasterField=EMPLOYEEID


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
