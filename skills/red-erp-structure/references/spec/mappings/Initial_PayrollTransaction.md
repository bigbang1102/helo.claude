# mapping Initial_PayrollTransaction

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/Initial_PayrollTransaction.xml`

- จาก `-` → `Payrolltransaction`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Payrolltransaction`

- **ตารางลูก `EmployeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `EmployeetypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayrollItem`** ← แถวต้นทาง = `red.plugin.hr.HrDAO.runPayrollTransaction($M)` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| salary | `$ITEM.{"salary"}` |  |  |
| daily_wage | `$ITEM.{"daily_wage"}` |  |  |
| parttime_wage | `$ITEM.{"parttime_wage"}` |  |  |
| position_allowance | `$ITEM.{"position_allowance"}` |  |  |
| professional_fee | `$ITEM.{"professional_fee"}` |  |  |
| allowance | `$ITEM.{"allowance"}` |  |  |
| gasoline_fee | `$ITEM.{"gasoline_fee"}` |  |  |
| car_depreciation | `$ITEM.{"car_depreciation"}` |  |  |
| mobile_allowance | `$ITEM.{"mobile_allowance"}` |  |  |
| other_income1 | `$ITEM.{"other_income1"}` |  |  |
| other_income2 | `$ITEM.{"other_income2"}` |  |  |
| other_income3 | `$ITEM.{"other_income3"}` |  |  |
| other_income4 | `$ITEM.{"other_income4"}` |  |  |
| other_income5 | `$ITEM.{"other_income5"}` |  |  |
| social_security_expense | `$ITEM.{"social_security_expense"}` |  |  |
| provident_fund_expense | `$ITEM.{"provident_fund_expense"}` |  |  |
| saving_expense | `$ITEM.{"saving_expense"}` |  |  |
| other_expense1 | `$ITEM.{"other_expense1"}` |  |  |
| other_expense2 | `$ITEM.{"other_expense2"}` |  |  |
| other_expense3 | `$ITEM.{"other_expense3"}` |  |  |
| other_expense4 | `$ITEM.{"other_expense4"}` |  |  |
| other_expense5 | `$ITEM.{"other_expense5"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |

**EmployeetypeItem** — refMasterField=PAYROLLTRANSACTIONID


**EmployeeItem** — refMasterField=PAYROLLTRANSACTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PayrollItem** — refMasterField=PAYROLLTRANSACTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
