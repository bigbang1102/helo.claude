# mapping GEN_AD_INITIAL_LEAD

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AD_INITIAL_LEAD.xml`

- จาก `-` → `Lead`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Lead`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `Activitystatusitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Tradeitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Materialitem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| lead_status | (ชื่อเดียวกัน) |  | Y |  |
| assign_toID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| assign_toCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| assign_toName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| target_yearID | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| target_yearCode | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| target_yearName | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**Materialitem** — refMasterField=LEADID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |

**Tradeitem** — refMasterField=LEADID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |

**Activitystatusitem** — refMasterField=LEADID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| proceduregroupID | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupCode | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupName | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| procedureID | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| procedureCode | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| procedureName | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| assign_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| emp_loginID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| emp_loginCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| emp_loginName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
