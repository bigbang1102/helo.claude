# mapping GEN_FI_IB5_Update_UsedAmount_PTX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_IB5_Update_UsedAmount_PTX.xml`

- จาก `-` → `Purchasetaxinvoice`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Purchasetaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| check_used_amount | `($M.{"txType"}.equals("AP5") \|\| $M.{"txType"}.equals("IB5"))?($P.getDouble("check_used_amount")+($M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]")==null?0:$M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]").getDouble("cn_used_amount"))):$P.getDouble("check_used_amount")` |  |  |
| check_used_qty | `($M.{"txType"}.equals("AP5") \|\| $M.{"txType"}.equals("IB5"))?($P.getDouble("check_used_qty")+($M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]")==null?0:$M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]").getDouble("cn_qty"))):$P.getDouble("check_used_qty")` |  |  |
| reserve_amount | `($M.{"txType"}.equals("IB5"))?($P.getDouble("reserve_amount")-($M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]")==null?0:$M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]").getDouble("cn_used_amount"))):$P.getDouble("reserve_amount")` |  |  |
| reserve_qty | `($M.{"txType"}.equals("IB5"))?($P.getDouble("reserve_qty")-($M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]")==null?0:$M.getProperty("ReferenceTaxInvoiceItem[flow_refdocno="+$P.getString("txNo")+"]").getDouble("cn_qty"))):$P.getDouble("reserve_qty")` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"ReferenceTaxInvoiceItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailorderno=$ITEM.refdetailorderno,$P.txNo=$ITEM.flow_refdocno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| check_used_amount | `($M.{"txType"}.equals("AP5") \|\| $M.{"txType"}.equals("IB5"))?($DESTITEM.getDouble("check_used_amount")+$ITEM.getDouble("cn_used_amount")):$DESTITEM.getDouble("check_used_amount")` |  |  |
| check_used_qty | `($M.{"txType"}.equals("AP5") \|\| $M.{"txType"}.equals("IB5"))?($DESTITEM.getDouble("check_used_qty")+$ITEM.getDouble("cn_qty")):$DESTITEM.getDouble("check_used_qty")` |  |  |
| reserve_amount | `($M.{"txType"}.equals("IB5"))?($DESTITEM.getDouble("reserve_amount")-$ITEM.getDouble("cn_used_amount")):$DESTITEM.getDouble("reserve_amount")` |  |  |
| reserve_qty | `($M.{"txType"}.equals("IB5"))?($DESTITEM.getDouble("reserve_qty")-$ITEM.getDouble("cn_qty")):$DESTITEM.getDouble("reserve_qty")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| taxinvoice_customer_vatbranchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_customer_vatbranchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_customer_vatbranchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=PURCHASETAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
