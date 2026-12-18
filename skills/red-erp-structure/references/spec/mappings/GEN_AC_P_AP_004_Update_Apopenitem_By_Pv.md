# mapping GEN_AC_P_AP_004_Update_Apopenitem_By_Pv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AP_004_Update_Apopenitem_By_Pv.xml`

- จาก `-` → `Apopenitem`
- description: FI_Update_Apopenitem_By_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apopenitem`

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("APOpenItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.glaccountCode=$ITEM.glaccountCode,$DESTITEM.refdetailorderno=$ITEM.refdetailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| payamount | `$DESTITEM.getDouble("payamount")+$ITEM.getDouble("payamount")` |  |  |
| status | `IF(($DESTITEM.getDouble("amount")<=($DESTITEM.getDouble("payamount")+$ITEM.getDouble("payamount"))),0,1)` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GLAccountItem** — refMasterField=APOPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
