# mapping GEN_CO_FTP_004_UNREVERT_REF

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CO_FTP_004_UNREVERT_REF.xml`

- จาก `-` → `Budgetupdate`
- description: BudgetUpdateRevertRef

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Budgetupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"BGU"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| flow_refdoctype | `$M.{"revert_ref_txtype"}` |  |  |
| flow_refdocno | `$M.{"revert_ref_txno"}` |  |  |
| budgetyear | `$M.getDate("txDate").getYear()+1900` |  |  |
| budgetmonth | `$M.getDate("txDate").getMonth()+1` |  |  |
| movementtypeCode | `"BE-02"` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BudgetItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem").findAll("flow_refdocno",$M.getString("revert_ref_txno"))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| budgetdate | `$ITEM.getDate("parent_date")==null?$M.getDate("txDate"):$ITEM.getDate("parent_date")` |  |  |
| departmentCode | `$M.{"txType"}.startsWith("AP")?$M.{"departmentCode"}:($ITEM.getString("request_departmentCode")!=null?$ITEM.getString("request_departmentCode"):$ITEM.getString("departmentCode"))` |  |  |
| materialgroupCode | `$F.{ "MaterialFacade", $ITEM.getString("materialCode") }.getString("materialgroupCode")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- ``: `terialgroupCode`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**BudgetItem** — refMasterField=BUDGETUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |

**AttachItem** — refMasterField=BUDGETUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
