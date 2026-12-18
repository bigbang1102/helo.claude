# mapping F_58_05_02_Create_Gltxcenter_Reverse

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_58_05_02_Create_Gltxcenter_Reverse.xml`

- จาก `-` → `Gltxcenter`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltxcenter`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `GLC` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getDate("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$M.getString("flow_refdocno")` |  |  |
| parent_refdoctype | `$M.getString("parent_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("parent_refdocno")` |  |  |
| fiscalyears | `$M.{"fiscalyears"}` |  |  |
| period | `$M.{"period"}` |  |  |
| postingtype | `$M.{"postingtype"}` |  |  |
| totaldr | `$M.getString("totaldr")` |  |  |
| totalcr | `$M.getString("totalcr")` |  |  |
| movementtypeCode |  | `BE-02` |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| departmentCode | `$M.getString("departmentCode")` |  |  |

- **ตารางลูก `SubledgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CenterItem`** ← แถวต้นทาง = `$M.getProperty("CenterItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| percentage | `$ITEM.getDouble("percentage")` |  |  |
| centerCode | `$ITEM.getDouble("percentage")` |  |  |

- **ตารางลูก `CentermanualItem`** ← แถวต้นทาง = `$M.getProperty("CentermanualItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("cramount")` |  |  |
| cramount | `$ITEM.getDouble("dramount")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| centerCode | `$ITEM.getString("centerCode")` |  |  |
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

**CenterItem** — refMasterField=GLTXCENTERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerID | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |
| centerCode | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |
| centerName | (ชื่อเดียวกัน) |  | Y | reference=centercenter referenceName=center |

**CentermanualItem** — refMasterField=GLTXCENTERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerID | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerCode | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerName | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**SubledgerItem** — refMasterField=GLTXCENTERID

