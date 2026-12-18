# mapping GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv.xml`

- จาก `-` → `Chequebook`
- description: Update_ChequeBook_Form_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Chequebook`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| current_no | `((Model)QUERYDATA("select a.code, ifnull(max(b.mediumno),'') as current_no, count(b.mediumno) as cheque_use from chequebookchequebook a left join apmediumapmedium b on a.bankbookid=b.mediumbankbookid and a.id=b.mediumbooknoid where a.code='" + $P.getString("code") + "'","").get(0)).getString("current_no")` |  |  |
| cheque_use | `((Model)QUERYDATA("select a.code, ifnull(max(b.mediumno),'') as current_no, count(b.mediumno) as cheque_use from chequebookchequebook a left join apmediumapmedium b on a.bankbookid=b.mediumbankbookid and a.id=b.mediumbooknoid where a.code='" + $P.getString("code") + "'","").get(0)).getInt("cheque_use")` |  |  |
| is_complete | `IF(((Model)QUERYDATA("select a.code, ifnull(max(b.mediumno),'') as current_no, count(b.mediumno) as cheque_use from chequebookchequebook a left join apmediumapmedium b on a.bankbookid=b.mediumbankbookid and a.id=b.mediumbooknoid where a.code='" + $P.getString("code") + "'","").get(0)).getInt("cheque_use")>=$P.getInt("no_of_cheque"),"Y","N")` |  |  |

- **ตารางลูก `ChequeItem`** ← แถวต้นทาง = `$M.getProperty("PaymentItem[cheque_booknoCode="+$P.getString("code")+"]")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cheque_no | `$ITEM.getString("paymedium_code")` |  |  |
| cheque_date | `$ITEM.getDate("paymedium_date")` |  |  |
| cheque_amount | `$ITEM.getDouble("medium_amount")` |  |  |
| cheque_type | `$ITEM.getString("paymedium_type")` |  |  |
| status | `"new"` |  |  |
| voidreason | `""` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| businesspartnerCode | `$M.getString("vendorCode")` |  |  |
| businesspartnerName | `$M.getString("vendorName")` |  |  |
| payeeCode | `$ITEM.getString("payeeCode")` |  |  |
| payeeName | `$ITEM.getString("payeeName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**ChequeItem** — refMasterField=CHEQUEBOOKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
