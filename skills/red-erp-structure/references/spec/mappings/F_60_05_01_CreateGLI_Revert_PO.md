# mapping F_60_05_01_CreateGLI_Revert_PO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_60_05_01_CreateGLI_Revert_PO.xml`

- จาก `-` → `Gltxinternalorder`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltxinternalorder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `GLI` |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocDate | `$M.{"txDate"}` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| movementtypeCode |  | `BE-02` |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| departmentCode | `$M.{"departmentCode"}` |  |  |

- **ตารางลูก `InternalOrderManualItem`** ← แถวต้นทาง = `$M.getProperty("InternalOrderManualItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("cramount")` |  |  |
| cramount | `$ITEM.getDouble("dramount")` |  |  |
| internalorderCode | `$ITEM.getString("internalorderCode")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |

- **ตารางลูก `SpecialledgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CenterItem`** (คัดลอกทั้งตาราง)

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

**CenterItem** — refMasterField=GLTXINTERNALORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| internalorderID | (ชื่อเดียวกัน) |  | Y | reference=internalorderinternalorder referenceName=internalorder |
| internalorderCode | (ชื่อเดียวกัน) |  | Y | reference=internalorderinternalorder referenceName=internalorder |
| internalorderName | (ชื่อเดียวกัน) |  | Y | reference=internalorderinternalorder referenceName=internalorder |

**InternalOrderManualItem** — refMasterField=GLTXINTERNALORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| internalorderID | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| internalorderCode | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| internalorderName | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**SpecialledgerItem** — refMasterField=GLTXINTERNALORDERID

