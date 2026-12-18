# mapping GEN_AD_INITIAL_CONTACTACTIVITY

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AD_INITIAL_CONTACTACTIVITY.xml`

- จาก `-` → `Contactactivity`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Contactactivity`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| procedureID | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| procedureCode | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| procedureName | (ชื่อเดียวกัน) |  |  | reference=activitystepactivitystep referenceName=activitystep |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| communicationtypeID | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| communicationtypeCode | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| communicationtypeName | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| contacttypeID | (ชื่อเดียวกัน) |  |  | reference=contacttypecontacttype referenceName=contacttype |
| contacttypeCode | (ชื่อเดียวกัน) |  |  | reference=contacttypecontacttype referenceName=contacttype |
| contacttypeName | (ชื่อเดียวกัน) |  |  | reference=contacttypecontacttype referenceName=contacttype |
| prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| contact_employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| statusID | (ชื่อเดียวกัน) |  |  | reference=activitystatusactivitystatus referenceName=activitystatus |
| statusCode | (ชื่อเดียวกัน) |  |  | reference=activitystatusactivitystatus referenceName=activitystatus |
| statusName | (ชื่อเดียวกัน) |  |  | reference=activitystatusactivitystatus referenceName=activitystatus |
| proceduregroupID | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupCode | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupName | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**AttachItem** — refMasterField=CONTACTACTIVITYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  | Y | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  | Y | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  | Y | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
