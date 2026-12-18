# mapping GEN_FI_P_Medium_001_Create_Armedium_By_Rv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_001_Create_Armedium_By_Rv.xml`

- จาก `-` → `Armedium`
- data-from-expression: `QUERYDATA("select a.txtype as flowrefdoctype, a.txno as flowrefdocno, a.txdate as flowrefdocdate, b.detailorderno, b.paymentmethod , b.paymedium_type, b.paymedium_code, b.paymedium_date, b.amount, b.after_exchange_amount, c.code as payee_bankbookcode from rvrv a left join rvrvpaymentitem b on a.id=b.rvid left join bankbookbankbook c on b.payee_bankbookid=c.id where b.paymentmethod in ('CSH','CRD','TRF','CHQ','CSL') and a.txno='"+$M.getProperty("txNo")+"'","")`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Armedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Armedium` |  |
| txDate | `$MITEM.getProperty("paymedium_date")` |  |  |
| refDocNo | `$M.{"txNo"}` |  |  |
| refDocDate | `$M.{"txDate"}` |  |  |
| flowrefdoctype | `$M.{"txType"}` |  |  |
| flowrefdocno | `$M.{"txNo"}` |  |  |
| flowrefdocdate | `$M.{"txDate"}` |  |  |
| flowrefdetailorderno | `$MITEM.getProperty("detailorderno")` |  |  |
| mediumtype | `$MITEM.getProperty("paymedium_type")` |  |  |
| mediumno | `$MITEM.getProperty("paymedium_code")` |  |  |
| mediumdate | `$MITEM.getProperty("paymedium_date")` |  |  |
| paymenttype | `$MITEM.getProperty("paymentmethod")` |  |  |
| amount | `$MITEM.getProperty("after_exchange_amount")` |  |  |
| mediumbankbookCode | `$MITEM.getProperty("payee_bankbookcode")` |  |  |
| businesspartnerCode | `$M.{"customerCode"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| mediumdate | (ชื่อเดียวกัน) |  | Y |  |
| paymenttype | (ชื่อเดียวกัน) |  | Y |  |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
