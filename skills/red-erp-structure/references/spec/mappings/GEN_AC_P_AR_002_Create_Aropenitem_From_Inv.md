# mapping GEN_AC_P_AR_002_Create_Aropenitem_From_Inv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AR_002_Create_Aropenitem_From_Inv.xml`

- จาก `-` → `Aropenitem`
- description: FI_Create_Aropenitem_By_Invoice

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Aropenitem`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Aropenitem"` |  |  |
| txDate | `$M.getProperty("txDate")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| flowrefdoctype | `$M.getProperty("txType")` |  |  |
| flowrefdocno | `$M.getProperty("txNo")` |  |  |
| flowrefdocdate | `$M.getProperty("txDate")` |  |  |
| amount | `$M.getProperty("after_exchange_netamount_after_vat")!=null?$M.getProperty("after_exchange_netamount_after_vat"):$M.getProperty("after_exchange_amount")` |  |  |
| businesspartnerCode | `$M.getProperty("customerCode")!=null?$M.getProperty("customerCode"):$M.getProperty("vendorCode")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.{"AROpenItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.getProperty("detailOrderNo")` |  |  |
| amount | `$ITEM.getProperty("amount")` |  |  |
| glaccountCode | `IF($ITEM.getProperty("amount")>0, $ITEM.getProperty("glaccountCode"), null)` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GLAccountItem** — refMasterField=AROPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
