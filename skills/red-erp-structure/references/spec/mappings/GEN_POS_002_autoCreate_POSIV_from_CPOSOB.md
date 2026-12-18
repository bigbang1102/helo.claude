# mapping GEN_POS_002_autoCreate_POSIV_from_CPOSOB

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_POS_002_autoCreate_POSIV_from_CPOSOB.xml`

- จาก `-` → `Possalestaxinvoice`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Possalestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `POSIV` |  |
| txDate | `((Model)QUERYDATA("select a.txdate from posoutbounddeliveryposoutbounddelivery a where a.txno='"+$M.getString("posob_txno")+"' " ,"").get(0)).getDate("txdate")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| posob_txno | `$M.getString("posob_txno")` |  |  |
| businessplace_for_txno | `$M.{"businessplace_for_txno"}==null?"":$M.{"businessplace_for_txno"}` |  |  |
| vat_businesspartner_name | `$M.{"vat_businesspartner_name"}==null?"":$M.{"vat_businesspartner_name"}` |  |  |
| vat_businesspartner_taxid | `$M.{"vat_businesspartner_taxid"}==null?"":$M.{"vat_businesspartner_taxid"}` |  |  |
| vat_businesspartner_vatbranch | `$M.{"vat_businesspartner_vatbranch"}==null?"":$M.{"vat_businesspartner_vatbranch"}` |  |  |
| vat_businesspartner_address | `$M.{"vat_businesspartner_address"}==null?"":$M.{"vat_businesspartner_address"}` |  |  |
| vat_businesspartner_city | `$M.{"vat_businesspartner_city"}==null?"":$M.{"vat_businesspartner_city"}` |  |  |
| vat_businesspartner_zipcode | `$M.{"vat_businesspartner_zipcode"}==null?"":$M.{"vat_businesspartner_zipcode"}` |  |  |
| vat_businesspartner_country | `$M.{"vat_businesspartner_country"}==null?"":$M.{"vat_businesspartner_country"}` |  |  |
| vat_businesspartner_tel | `$M.{"vat_businesspartner_tel"}==null?"":$M.{"vat_businesspartner_tel"}` |  |  |
| outletCode | `$M.{"outletCode"}==null?"":$M.{"outletCode"}` |  |  |
| branchCode | `$M.{"branchCode"}==null?"":$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "POSIV" , $M.{"movementtypeCode"})` |  |  |
| vat_businesspartnerCode | `$M.{"vat_businesspartnerCode"}==null?"":$M.{"vat_businesspartnerCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "POSIV" , $M.{"document_categoryCode"})` |  |  |
| posidCode | `$M.{"posidCode"}==null?"":$M.{"posidCode"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| posob_txno | (ชื่อเดียวกัน) |  | Y |  |
| businessplace_for_txno | (ชื่อเดียวกัน) |  | Y |  |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| posidID | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidCode | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidName | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
