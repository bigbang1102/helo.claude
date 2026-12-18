# mapping GEN_FI_Create_ARM_BY_MTR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_Create_ARM_BY_MTR.xml`

- จาก `-` → `Armedium`
- data-from-expression: `QUERYDATA("select a.txtype as flow_refdoctype, a.txno as flow_refdocno, a.txdate as flow_refdocdate, b.detailorderno , c.code as receivemethodcode , b.paymedium_type, b.paymedium_code, b.paymedium_date, b.medium_amount, c.bankbookcode, if(a.parent_refdoctype='OB' and a.movementtypecode='RV-12' and a.role_destination='autoaction',if(c.pos_reconcile_by_bill='Y','Y','N'),'') as reconcile_by_bill, b.remark from transferpaymenttransferpayment a left join transferpaymenttransferpaymentreceiveitem b on a.id=b.transferpaymentid left join receivemethodreceivemethod c on b.receivemethodid=c.id where a.txno='"+$M.getProperty("txNo")+"' and c.show_in_statement='Y' order by b.detailorderno","")`
- description: Create Armedium

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Armedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `ARM` |  |
| txDate | `$MITEM.getProperty("paymedium_date")` |  |  |
| refDocNo | `$M.getProperty("flow_refdocno")` |  |  |
| refDocDate | `$M.getProperty("txDate")` |  |  |
| remark | `$MITEM.getString("remark")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdetailorderno | `$MITEM.getProperty("detailOrderNo")` |  |  |
| matchtype | `$MITEM.getString("reconcile_by_bill")` |  |  |
| mediumtype | `$MITEM.getProperty("paymedium_type")` |  |  |
| mediumno | `$MITEM.getProperty("paymedium_code")` |  |  |
| mediumdate | `$MITEM.getProperty("paymedium_date")` |  |  |
| amount | `$MITEM.getProperty("medium_amount")` |  |  |
| outletCode | `""` |  |  |
| receivemethodCode | `$MITEM.getProperty("receivemethodCode")` |  |  |
| movementtypeCode | `$MITEM.getString("paymedium_code").equals("")?"ARM-01":"ARM-02"` |  |  |
| mediumbankbookCode | `$MITEM.getProperty("bankbookcode")` |  |  |
| businesspartnerCode | `$M.getProperty("payer_businesspartnerCode")` |  |  |
| businesspartnerName | `$M.getProperty("payer_businesspartnerName")` |  |  |
| document_categoryCode | `$MITEM.getString("paymedium_code").equals("")?"DT-ARM-01":"DT-ARM-02"` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| mediumbooknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbooknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbooknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
