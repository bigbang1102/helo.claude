# mapping GEN_FI_P_WT_002_Create_Taxtx_By_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_WT_002_Create_Taxtx_By_Pv.xml`

- จาก `-` → `Taxtx`
- data-from-expression: `$M.{"PaymentItem"}`
- description: FI_Create_Taxtx_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxtx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Taxtx` |  |
| txDate | `$MITEM.getProperty("paymedium_date")` |  |  |
| refDocDate | `$MITEM.getProperty("paymedium_date")` |  |  |
| remark | `AUTOGENERATECODE("$Str(MARS)$Date(yyyymmdd)",CURRENTDATE())` |  |  |
| flowrefdoctype | `$M.{"txType"}` |  |  |
| flowrefdocno | `$M.{"txNo"}` |  |  |
| flowrefdocdate | `$M.{"txDate"}` |  |  |
| businesspartnerCode | `$M.{"vendorCode"}` |  |  |

- **ตารางลูก `TaxTxItem`** ← แถวต้นทาง = `$M.{"WitholdingTaxItem"}.groupBy("witholdingtaxCode,taxdate","taxamount")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| paydate | `$ITEM.{"taxdate"}.compareTo($MITEM.getProperty("paymedium_date"))==0?$ITEM.{"taxdate"}:null` |  |  |
| amount | `$ITEM.{"payamount"}` |  |  |
| taxamount | `$ITEM.{"taxamount"}` |  |  |
| taxrate | `$ITEM.{"taxrate"}` |  |  |
| witholdingtaxCode | `$ITEM.{"witholdingtaxCode"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |

**TaxTxItem** — refMasterField=TAXTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax |
