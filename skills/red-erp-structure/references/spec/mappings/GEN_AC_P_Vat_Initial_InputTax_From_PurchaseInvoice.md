# mapping GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice.xml`

- จาก `-` → `Inputtax`
- description: GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Inputtax`

- **ตารางลูก `NotRefundItem`** ← แถวต้นทาง = `QUERYDATA("SELECT S"+"UM(B.netamount_before_vat) as netamount_before_vat ,S"+"UM(B.vat_amount) as vat_amount ,S"+"UM(B.netamount_after_vat) as netamount_after_vat,A.txno,A.tax_vat_amount,A.taxinvoice_txno FROM purchasetaxinvoicepurchasetaxinvoice A,purchasetaxinvoicepurchasetaxinvoicenotrefunditem B where A.id=B.purchasetaxinvoiceid and A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"InputtaxItem"},"flow_refdocno") , "\|")+"group by A.txno","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txno | `$ITEM.getString("taxinvoice_txno")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| prohibit_vat | `$ITEM.getDouble("vat_amount")` |  |  |

- **ตารางลูก `InputTaxItem`** ← จาก `InputTaxItem` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailOrderNo=$ITEM.detailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `($ITEM.getString("flow_movementtypeCode").equals("PTX-04") \|\| $ITEM.getString("flow_movementtypeCode").equals("PTX-06"))?($ITEM.getDouble("netamount_before_vat")*(-1)):$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `($ITEM.getString("flow_movementtypeCode").equals("PTX-04") \|\| $ITEM.getString("flow_movementtypeCode").equals("PTX-06"))?($ITEM.getDouble("vat_amount")*(-1)):$ITEM.getDouble("vat_amount")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vat_year | (ชื่อเดียวกัน) |  | Y |  |
| vat_month | (ชื่อเดียวกัน) |  | Y |  |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**InputTaxItem** — refMasterField=INPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| flow_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**NotRefundItem** — refMasterField=INPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| flow_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
