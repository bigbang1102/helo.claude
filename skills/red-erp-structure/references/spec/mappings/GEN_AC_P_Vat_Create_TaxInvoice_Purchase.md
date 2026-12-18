# mapping GEN_AC_P_Vat_Create_TaxInvoice_Purchase

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_Vat_Create_TaxInvoice_Purchase.xml`

- จาก `-` → `Taxinvoice`
- data-from-expression: `$M.getProperty("InvoiceItem")`
- description: GEN_AC_P_Vat_Create_TaxInvoice_Purchase

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"PurchaseInvoice"` |  |  |
| refDocNo | `$M.getProperty("txNo")` |  |  |
| refDocDate | `$M.getProperty("txDate")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| taxinvoice_txdate | `$MITEM.getProperty("taxinvoice_txdate")` |  |  |
| taxinvoice_txno | `$MITEM.getProperty("taxinvoice_txno")` |  |  |
| netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| taxinvoice_vendorCode | `$MITEM.getProperty("taxinvoice_vendorCode")` |  |  |
| taxinvoice_vendorName | `$MITEM.getProperty("taxinvoice_vendorName")` |  |  |
| taxinvoice_customerCode | `$MITEM.getProperty("customerCode")` |  |  |
| taxinvoice_customerName | `$MITEM.getProperty("customerName")` |  |  |
| departmentCode | `$M.getProperty("departmentCode")` |  |  |
| departmentName | `$M.getProperty("departmentName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
