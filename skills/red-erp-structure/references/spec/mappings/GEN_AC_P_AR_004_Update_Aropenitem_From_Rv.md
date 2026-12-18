# mapping GEN_AC_P_AR_004_Update_Aropenitem_From_Rv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AR_004_Update_Aropenitem_From_Rv.xml`

- จาก `-` → `Aropenitem`
- description: Update_AROpenItem_From_Rv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Aropenitem`

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("AROpenItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.getProperty("glaccountCode").equals($ITEM.getProperty("glaccountCode")) && $DESTITEM.getProperty("refdetailorderno").equals($ITEM.getProperty("refdetailorderno"))` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| payamount | `$DESTITEM.getProperty("payamount")+$ITEM.getProperty("payamount")` |  |  |
| status | `IF(($DESTITEM.{"amount"}<=($DESTITEM.{"payamount"}+$ITEM.{"payamount"})),0,1)` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GLAccountItem** — refMasterField=AROPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
