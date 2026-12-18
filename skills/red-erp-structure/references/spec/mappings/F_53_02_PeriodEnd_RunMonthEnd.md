# mapping F_53_02_PeriodEnd_RunMonthEnd

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_53_02_PeriodEnd_RunMonthEnd.xml`

- จาก `-` → `Periodend`
- description: F_50_02_PeriodEnd_RunMonthEnd

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Periodend`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| periodend_result | `red.plugin.core.CoreFunction.monthEndProcess($M.getInt("processyear"), $M.getInt("processmonth"), $F.getModel("FiscalyearsFacade", $M.getString("fiscalyearsCode")).getInt("yearvalue"), $M.getInt("period"), "PostgltxFacade", $F)` |  |  |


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
| fiscalyearsID | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| fiscalyearsCode | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| fiscalyearsName | (ชื่อเดียวกัน) |  |  | reference=fiscalyearsfiscalyears referenceName=fiscalyears |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
