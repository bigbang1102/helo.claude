# mapping GEN_FI_P_Medium_Create_Armedium_By_Rv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_Create_Armedium_By_Rv.xml`

- จาก `-` → `Armedium`
- data-from-expression: `QUERYDATA("select a.txtype as flow_refdoctype, a.txno as flow_refdocno, a.txdate as flow_refdocdate, b.detailorderno , c.code as receivemethodcode , b.paymedium_type, b.paymedium_code, b.paymedium_date, b.medium_amount, if(d.code is not null,d.code,'') as mediumbankbookCode from rvrv a left join rvrvpaymentitem b on a.id=b.rvid left join receivemethodreceivemethod c on b.receivemethodid=c.id left join bankbookbankbook d on c.bankbookid=d.id where a.txno='"+$M.getProperty("txNo")+"' and c.show_in_statement='Y' order by b.detailorderno","")`
- description: Create Armedium

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Armedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Armedium` |  |
| txDate | `$MITEM.getProperty("paymedium_date")` |  |  |
| refDocNo | `$M.getProperty("txNo")` |  |  |
| refDocDate | `$M.getProperty("txDate")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdocdate | `$M.getProperty("txDate")` |  |  |
| flow_refdetailorderno | `$MITEM.getProperty("detailOrderNo")` |  |  |
| mediumtype | `$MITEM.getProperty("paymedium_type")` |  |  |
| mediumno | `$MITEM.getProperty("paymedium_code")` |  |  |
| mediumdate | `$MITEM.getProperty("paymedium_date")` |  |  |
| amount | `$MITEM.getProperty("medium_amount")` |  |  |
| receivemethodCode | `$MITEM.getProperty("receivemethodCode")` |  |  |
| mediumbankbookCode | `$MITEM.getProperty("mediumbankbookCode")` |  |  |
| businesspartnerCode | `$M.getProperty("customerCode")` |  |  |
| businesspartnerName | `$M.getProperty("customerName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
