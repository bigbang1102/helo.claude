# mapping GEN_HR_INITIAL_PAYROLLAREA

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_INITIAL_PAYROLLAREA.xml`

- จาก `-` → `Payrollarea`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Payrollarea`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| employer_authorize_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employer_authorize_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employer_authorize_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| employer_authorize_nameID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employer_authorize_nameCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employer_authorize_nameName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| companyID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| companyCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| companyName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
