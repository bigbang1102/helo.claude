# mapping GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium.xml`

- จาก `-` → `Apmedium`
- data-from-expression: `QUERYDATA("select a.txtype as flow_refdoctype, a.txno as flow_refdocno, a.txdate as flow_refdocdate, b.detailorderno, c.code as paymentmethodCode, c.name as paymentmethodName, b.mediumtype, b.mediumno, b.mediumdate, b.amount, ifnull(d.code,'') as mediumbankbookCode, if(d.name is not null,d.name,'') as mediumbankbookName, b.mediumbooknoCode, b.mediumbooknoname, ifnull(e.code,'') as payeeCode, ifnull(e.name,'') as payeeName from changemediumchangemedium a left join changemediumchangemediumnewmediumitem b on a.id=b.changemediumid left join paymentmethodpaymentmethod c on b.paymentmethodid=c.id left join bankbookbankbook d on c.bankbookid=d.id left join businesspartnerbusinesspartner e on b.payeeid=e.id where c.show_in_statement='Y' and a.txno='"+$M.getProperty("txNo")+"' order by b.detailorderno","")`
- description: FI_Create_Apmedium_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apmedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `APM` |  |
| txDate | `$MITEM.getDate("mediumdate")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getString("txDate")` |  |  |
| flow_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$M.getString("flow_refdocno")` |  |  |
| mediumtype | `$MITEM.getString("mediumtype")` |  |  |
| mediumno | `$MITEM.getString("mediumno")` |  |  |
| mediumdate | `$MITEM.getDate("mediumdate")` |  |  |
| amount | `$MITEM.getDouble("amount")` |  |  |
| paydate | `$MITEM.getDate("mediumdate")` |  |  |
| withdrawdate | `$MITEM.getDate("mediumdate")` |  |  |
| paymentmethodCode | `$MITEM.getString("paymentmethodCode")` |  |  |
| paymentmethodName | `$MITEM.getString("paymentmethodName")` |  |  |
| mediumbooknoCode | `$MITEM.getString("mediumbooknoCode")` |  |  |
| mediumbooknoName | `$MITEM.getString("mediumbooknoName")` |  |  |
| mediumbankbookCode | `$MITEM.getString("mediumbankbookCode")` |  |  |
| mediumbankbookName | `$MITEM.getString("mediumbankbookName")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |
| businesspartnerName | `$M.getString("businesspartnerName")` |  |  |
| payeeCode | `$MITEM.getString("payeeCode")` |  |  |
| payeeName | `$MITEM.getString("payeeName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| mediumbooknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbooknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbooknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
