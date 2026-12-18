# mapping GEN_FI_P_WHT_Create_TaxTx_By_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_WHT_Create_TaxTx_By_Pv.xml`

- จาก `-` → `Taxtx`
- data-from-expression: `$M.getProperty("WitholdingTaxItem")`
- description: FI_Create_Taxtx_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxtx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `($F.getModel("BusinesspartnerFacade",$M.getString("vendorCode"))!=null && $F.getModel("BusinesspartnertypeFacade",$F.getModel("BusinesspartnerFacade",$M.getString("vendorCode")).getString("businesspartnertypeCode"))!=null && $F.getModel("BusinesspartnertypeFacade",$F.getModel("BusinesspartnerFacade",$M.getString("vendorCode")).getString("businesspartnertypeCode")).getString("taxform").equals("3"))?"WHT03":"WHT53"` |  |  |
| txDate | `$MITEM.getProperty("witholdingtax_date")` |  |  |
| refDocNo | `$M.getProperty("refDocNo")` |  |  |
| refDocDate | `$M.getProperty("refDocDate")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| witholdingtax_book_no | `$MITEM.getProperty("witholdingtax_book_no")` |  |  |
| witholdingtax_date | `$MITEM.getProperty("witholdingtax_date")` |  |  |
| witholdingtax_condition | `$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("witholdingtax_condition"):$VG.getProperty("WITHOLDINGTAX_CONDITION")` |  |  |
| pay_amount | `$MITEM.getDouble("pay_amount")` |  |  |
| pay_amount_before_vat | `$MITEM.getDouble("pay_amount_before_vat")` |  |  |
| witholdingtax_amount | `$MITEM.getDouble("witholdingtax_amount")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| witholdingtax_vendorCode | `$MITEM.getProperty("witholdingtax_vendorCode")` |  |  |
| witholdingtax_vendorName | `$MITEM.getProperty("witholdingtax_vendorName")` |  |  |
| taxtypeCode | `$MITEM.getProperty("taxtypeCode")` |  |  |
| taxtypeName | `$MITEM.getProperty("taxtypeName")` |  |  |

- **ตารางลูก `WitholdingTaxItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pay_amount | `$MITEM.getDouble("pay_amount")` |  |  |
| pay_amount_before_vat | `$MITEM.getDouble("pay_amount_before_vat")` |  |  |
| witholdingtax_rate | `$MITEM.getDouble("witholdingtax_rate")` |  |  |
| witholdingtax_amount | `$MITEM.getDouble("witholdingtax_amount")` |  |  |
| witholdingtaxCode | `$MITEM.getProperty("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$MITEM.getProperty("witholdingtaxName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_date | (ชื่อเดียวกัน) |  | Y |  |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxtypeID | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |

**WitholdingTaxItem** — refMasterField=TAXTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| pay_amount | (ชื่อเดียวกัน) |  | Y |  |
| pay_amount_before_vat | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
