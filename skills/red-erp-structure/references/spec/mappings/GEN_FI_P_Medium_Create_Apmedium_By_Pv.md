# mapping GEN_FI_P_Medium_Create_Apmedium_By_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_Create_Apmedium_By_Pv.xml`

- จาก `-` → `Apmedium`
- data-from-expression: `QUERYDATA("select a.txtype as flow_refdoctype, a.txno as flow_refdocno, a.txdate as flow_refdocdate, b.detailorderno, c.code as paymentmethodCode, c.name as paymentmethodName, b.paymedium_type, b.paymedium_code, b.paymedium_date, b.medium_amount, if(d.code is not null,d.code,'') as mediumbankbookCode, if(d.name is not null,d.name,'') as mediumbankbookName, b.cheque_booknoCode, b.cheque_booknoname from pvpv a left join pvpvpaymentitem b on a.id=b.pvid left join paymentmethodpaymentmethod c on b.paymentmethodid=c.id left join bankbookbankbook d on c.bankbookid=d.id where c.show_in_statement='Y' and a.txno='"+$M.getProperty("txNo")+"' order by b.detailorderno","")`
- description: FI_Create_Apmedium_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apmedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Apmedium` |  |
| txDate | `$MITEM.getDate("paymedium_date")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getString("txDate")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$MITEM.getInt("detailOrderNo")` |  |  |
| mediumtype | `$MITEM.getString("paymedium_type")` |  |  |
| mediumno | `$MITEM.getString("paymedium_code")` |  |  |
| mediumdate | `$MITEM.getDate("paymedium_date")` |  |  |
| amount | `$MITEM.getDouble("medium_amount")` |  |  |
| paydate | `$MITEM.getDate("paymedium_date")` |  |  |
| withdrawdate | `$MITEM.getDate("paymedium_date")` |  |  |
| paymentmethodCode | `$MITEM.getString("paymentmethodCode")` |  |  |
| paymentmethodName | `$MITEM.getString("paymentmethodName")` |  |  |
| mediumbooknoCode | `$MITEM.getString("cheque_booknoCode")` |  |  |
| mediumbooknoName | `$MITEM.getString("cheque_booknoName")` |  |  |
| mediumbankbookCode | `$MITEM.getString("mediumbankbookCode")` |  |  |
| mediumbankbookName | `$MITEM.getString("mediumbankbookName")` |  |  |
| businesspartnerCode | `$M.getString("vendorCode")` |  |  |
| businesspartnerName | `$M.getString("vendorName")` |  |  |
| payeeCode | `$M.getString("payeeCode")` |  |  |
| payeeName | `$M.getString("payeeName")` |  |  |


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
