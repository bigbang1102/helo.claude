# mapping GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno.xml`

- จาก `-` → `Bankbook`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Bankbook`

- **ตารางลูก `ChequeBookItem`** ← แถวต้นทาง = `$M.{"PaymentItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.{"bookno"}.equals($ITEM.{"cheque_lotno"}) && $ITEM.{"paymentmethod"}.equals("CHQ")` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| currentno | `((new Integer($ITEM.{"paymedium_code"})).intValue()+1)+""` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| bankbranchID | (ชื่อเดียวกัน) |  |  | reference=bankbranchbankbranch referenceName=bankbranch |
| bankbranchCode | (ชื่อเดียวกัน) |  |  | reference=bankbranchbankbranch referenceName=bankbranch |
| bankbranchName | (ชื่อเดียวกัน) |  |  | reference=bankbranchbankbranch referenceName=bankbranch |

**ChequeBookItem** — refMasterField=BANKBOOKID


**ChequeVoidItem** — refMasterField=BANKBOOKID

