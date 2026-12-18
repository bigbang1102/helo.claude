# mapping GEN_FI_P_Medium_003_Create_Apmedium_From_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_003_Create_Apmedium_From_Pv.xml`

- จาก `-` → `Apmedium`
- data-from-expression: `$M.{"PaymentItem"}`
- description: FI_Create_Apmedium_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apmedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Apmedium` |  |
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
| paydate | `$MITEM.getProperty("paymedium_date")` |  |  |
| withdrawdate | `$MITEM.getProperty("paymedium_date")` |  |  |
| paymentmethodCode | `$MITEM.getProperty("paymentmethodCode")` |  |  |
| paymentmethodName | `$MITEM.getProperty("paymentmethodName")` |  |  |
| mediumbankbookCode | `($F.getModel("PaymentmethodFacade",$MITEM.getProperty("PaymentmethodCode"))!=null)?($F.getModel("PaymentmethodFacade",$MITEM.getProperty("PaymentmethodCode")).getProperty("bankbookCode")):""` |  |  |
| businesspartnerCode | `$M.getProperty("vendorCode")` |  |  |
| businesspartnerName | `$M.getProperty("vendorName")` |  |  |
| payee_nameCode | `$M.getProperty("payeeCode")` |  |  |
| payee_nameName | `$M.getProperty("payeeName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_nameID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_nameCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_nameName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
