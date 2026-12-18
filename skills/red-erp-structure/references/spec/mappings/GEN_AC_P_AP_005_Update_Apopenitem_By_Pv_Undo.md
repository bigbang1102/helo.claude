# mapping GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo.xml`

- จาก `-` → `Apopenitem`
- description: Update_APOpenItem

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apopenitem`

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("APOpenItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.getProperty("glaccountCode").equals($ITEM.getProperty("glaccountCode")) && $DESTITEM.getProperty("refdetailorderno").equals($ITEM.getProperty("refdetailorderno"))` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| payamount | `$DESTITEM.getProperty("payamount")-$ITEM.getProperty("payamount")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |

**GLAccountItem** — refMasterField=APOPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
