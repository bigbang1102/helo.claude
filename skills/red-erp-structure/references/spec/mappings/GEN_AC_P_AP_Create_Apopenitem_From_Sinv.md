# mapping GEN_AC_P_AP_Create_Apopenitem_From_Sinv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AP_Create_Apopenitem_From_Sinv.xml`

- จาก `-` → `Apopenitem`
- description: Create_Apopenitem_From_Sinv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apopenitem`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"APO"` |  |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("description")` |  |  |
| in_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| in_refdocno | `$M.getString("flow_refdocno")` |  |  |
| in_refdocdate | `$M.getDate("flow_refdocdate")` |  |  |
| flow_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$M.getString("flow_refdocno")` |  |  |
| flow_refdocdate | `$M.getDate("flow_refdocdate")` |  |  |
| amount | `$M.getDouble("netamount_after_vat")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |
| businesspartnerName | `$M.getString("businesspartnerName")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.detailorderno, e.code as glaccountcode, e.name as glaccountname, b.dramount, b.cramount from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid left join glsubledgerglsubledger c on c.code=(select code from glsubledgerglsubledger z where effectivedate<='" + $M.getDate("txDate") + "' order by effectivedate desc, id desc limit 1) left join glsubledgerglsubledgerglaccountitem d on c.id=d.glsubledgerid left join glaccountglaccount e on b.glaccountid=e.id where a.flow_refdocno='" + $M.getString("txNo") + "' and a.status<>'cancel' and b.glaccountid=d.glaccountid and d.do_ap='Y' order by b.detailorderno", "")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.getProperty("detailOrderNo")` |  |  |
| amount | `$ITEM.getProperty("cramount")` |  |  |
| status |  | `1` |  |
| glaccountCode | `IF($ITEM.getDouble("cramount")>0,$ITEM.getProperty("glaccountname"),null)` |  |  |
| glaccountName | `IF($ITEM.getDouble("cramount")>0,$ITEM.getProperty("glaccountname"),null)` |  |  |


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
