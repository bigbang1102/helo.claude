# mapping GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo.xml`

- จาก `-` → `Chequebook`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Chequebook`

- **ตารางลูก `ChequeItem`** ← แถวต้นทาง = `$M.getProperty("PaymentItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `$P.getString("code").equals($ITEM.getString("paymedium_booknoCode")) && $DESTITEM.getString("cheque_no").equals($ITEM.getString("paymedium_code"))` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cheque_amount | `""` |  |  |
| cheque_type | `""` |  |  |
| status | `"new"` |  |  |
| voidreason | `""` |  |  |
| flow_refdoctype | `""` |  |  |
| flow_refdocno | `""` |  |  |
| flow_refdetailorderno | `""` |  |  |
| businesspartnerCode | `""` |  |  |
| businesspartnerName | `""` |  |  |
| payeeCode | `""` |  |  |
| payeeName | `""` |  |  |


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
