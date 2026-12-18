# mapping F_59_05_02_Create_Gltxprofit_Reverse

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_59_05_02_Create_Gltxprofit_Reverse.xml`

- จาก `-` → `Gltxprofit`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltxprofit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `GLP` |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.{"refDocNo"}` |  |  |
| refDocDate | `$M.{"refDocDate"}` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$M.{"flow_refdocno"}` |  |  |
| parent_refdoctype | `$M.{"parent_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"parent_refdocno"}` |  |  |
| fiscalyears | `$M.{"fiscalyears"}` |  |  |
| period | `$M.{"period"}` |  |  |
| totaldr | `$M.{"totaldr"}` |  |  |
| totalcr | `$M.{"totalcr"}` |  |  |
| internal_refdoctype | `$M.{"internal_refdoctype"}` |  |  |
| internal_refdocno | `$M.{"internal_refdocno"}` |  |  |
| external_refdoctype | `$M.{"external_refdoctype"}` |  |  |
| external_refdocno | `$M.{"external_refdocno"}` |  |  |
| external_refdocdate | `$M.{"external_refdocdate"}` |  |  |
| movementtypeCode |  | `BE-02` |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| departmentCode | `$M.{"departmentCode"}` |  |  |

- **ตารางลูก `SubledgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitCenterItem`** ← แถวต้นทาง = `$M.getProperty("ProfitCenterItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| percentage | `$ITEM.getDouble("percentage")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| profitcenterCode | `$ITEM.getString("profitcenterCode")` |  |  |

- **ตารางลูก `ProfitcentermanualItem`** ← แถวต้นทาง = `$M.getProperty("ProfitcentermanualItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("cramount")` |  |  |
| cramount | `$ITEM.getDouble("dramount")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| profitcenterCode | `$ITEM.getString("profitcenterCode")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdoctype | (ชื่อเดียวกัน) |  | Y |  |
| user_owner | (ชื่อเดียวกัน) |  | Y |  |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**ProfitCenterItem** — refMasterField=GLTXPROFITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterID | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |
| profitcenterCode | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |
| profitcenterName | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |

**ProfitcentermanualItem** — refMasterField=GLTXPROFITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**SubledgerItem** — refMasterField=GLTXPROFITID

