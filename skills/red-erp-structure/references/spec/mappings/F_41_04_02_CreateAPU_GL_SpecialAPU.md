# mapping F_41_04_02_CreateAPU_GL_SpecialAPU

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_41_04_02_CreateAPU_GL_SpecialAPU.xml`

- จาก `-` → `Apspecialsubledgerupdate`
- description: CreateAPSU_GL

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apspecialsubledgerupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `APSU` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| fiscalyears | `$M.getInt("fiscalyears")` |  |  |
| period | `$M.getInt("period")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| branchName | `$M.getString("branchName")` |  |  |
| movementtypeCode | `"APSU-01"` |  |  |
| createbyCode | `$M.getString("branchName")` |  |  |
| businesspartnerCode | `$M.getString("vat_businesspartnerCode")==null?"":$M.getString("vat_businesspartnerCode")` |  |  |
| departmentCode | `$M.getString("departmentCode")==null?"":$M.getString("departmentCode")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, sum(ifnull(b.dramount,0)) as dramount, sum(ifnull(b.cramount,0)) as cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxspecialsubledgeritem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code=(select code from apsubledgerapsubledger x where valid_from_fiscalyearscode<a.fiscalyears or (valid_from_fiscalyearscode=a.fiscalyears and valid_from_period<=a.period) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.txno='"+$M.getProperty("txNo")+"' and a.status<>'cancel' and f.glaccountid is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" group by b.glaccountcode, b.vat_businesspartnercode order by b.glaccountcode, b.vat_businesspartnercode ", "")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$RESULT.getDouble("dramount")` |  |  |
| cr | `$RESULT.getDouble("cramount")` |  |  |
| glaccountCode | `$RESULT.getString("glaccountCode")` |  |  |
| glaccountName | `$RESULT.getString("glaccountName")` |  |  |
| vat_businesspartnerCode | `$RESULT.getString("vat_businesspartnerCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**GLAccountItem** — refMasterField=APSPECIALSUBLEDGERUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
