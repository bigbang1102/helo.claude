# mapping GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv.xml`

- จาก `-` → `Apopenitem`
- description: FI_Create_Apopenitem_By_Sinv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apopenitem`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Apopenitem"` |  |  |
| txDate | `$M.getProperty("txDate")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| flowrefdoctype | `$M.getProperty("txType")` |  |  |
| flowrefdocno | `$M.getProperty("txNo")` |  |  |
| flowrefdocdate | `$M.getProperty("txDate")` |  |  |
| amount | `$M.getProperty("after_exchange_netamount_after_vat")` |  |  |
| businesspartnerCode | `$M.getProperty("vendorCode")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.{"APOpenItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.getProperty("detailOrderNo")` |  |  |
| amount | `$ITEM.getProperty("amount")` |  |  |
| glaccountCode | `IF($ITEM.getProperty("amount")>0,$ITEM.getProperty("glaccountCode"),null)` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |

**GLAccountItem** — refMasterField=APOPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
