# mapping F_49_04_01_CreateSLU_GL

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_49_04_01_CreateSLU_GL.xml`

- จาก `-` → `Specialledgerupdate`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Specialledgerupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `SLU` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME)==null?"":$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("username")` |  |  |
| fiscalyears | `$M.getInt("fiscalyears")` |  |  |
| period | `$M.getInt("period")` |  |  |
| description | `$M.getString("post_remark")` |  |  |
| internal_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| internal_refdocno | `$M.getString("flow_refdocno")` |  |  |
| external_refdocdate | `$M.getDate("txDate")` |  |  |
| movementtypeCode |  | `BE-01` |  |
| createbyCode | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME)==null?"":$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("SpecialLedgerItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$ITEM.getDouble("dr")` |  |  |
| cr | `$ITEM.getDouble("cr")` |  |  |
| specialledgerview | `$ITEM.getString("specialledgerview")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| glaccountName | `$ITEM.getString("glaccountName")` |  |  |
| specialledgerCode | `$ITEM.getString("specialledgerCode")` |  |  |
| specialledgerName | `$ITEM.getString("specialledgerName")` |  |  |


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
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**GLAccountItem** — refMasterField=SPECIALLEDGERUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
