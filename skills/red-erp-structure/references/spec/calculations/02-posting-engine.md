# กลไกการลงบัญชี / สต็อก / ต้นทุน / ยอดคงเหลือ (posting engine)

อ่านจากโค้ดที่ถอดจาก 233 (2026-12-18): `red.plugin.posting.PostingProcess` (red-plugin-1.0.0.jar), `Post*SummaryEJB` / `Post*DAO` (jar `red-post*`, `red-macost*`, `red-stcost*` …), workflow `predefineaction/FT_*ProcedurePost*.xml`, `documentmapping/*.xml`

## ภาพรวม 3 ชั้น

```
เอกสารธุรกิจ (GR, GI, AP, AR, PV, RV, Gltx …)
   │  ① predefine mapping  (เช่น F_17_04_01_CreateMCU_GR_GI)  — สร้าง "เอกสาร update"
   ▼
เอกสาร update (Macostupdate, Stcostupdate, Stockupdate, Budgetupdate, Gltx …)  ← มีสถานะ success / cancel ใน workflow
   │  ② documentmapping  (เช่น MacostupdateModel2MacostMovementModels) — 1 แถวสินค้า/บัญชี → 1 movement
   ▼
<x>movement  (รายการเคลื่อนไหว ทีละแถว เก็บ txtype/txno/txdate/detailorderno)
   │  ③ Post*SummaryEJB  — สะสมยอดตามคีย์ (material+คลัง+batch…, หรือ glaccount+ปี+งวด…)
   ▼
<x>summary  (ยอดยกมา OPENDR/OPENCR + ยอดเดือนนี้ DR/CR [+ DR2/CR2] ต่อ PROCESSYEAR/PROCESSMONTH)
```

- ① อยู่ใน `spec/mappings/<ชื่อ>.md` ② อยู่ใน `02b-documentmapping.md` ③ อธิบายด้านล่าง
- รายงานยอดคงเหลือ/งบทดลอง/ต้นทุนคงเหลือ อ่านจากตาราง `*summary` (ดู SQL ใน `spec/reports/`)

## ขั้นตอน `PluginControllerFacade.doPostingProcess` (= `PostingProcess.doPosting`)

พารามิเตอร์ที่ workflow ส่งมา (ดูตัวอย่าง `processes/…` ที่อ้าง `FT_19_04_01_StockProcedurePost_GR_GI`):
`aPostTxFacade` (facade ของเอกสาร update), `aPostingFacade` (facade ของ posting), `aPostingMapFrom` / `aPostingMapTo` (ชื่อ documentmapping), `aPredefineNameCR` (mapping สร้างรายการกลับ/revert), `aPredefineNameDR` (mapping สร้างรายการใหม่), `aPredefineNameRevertRef`, `aPostingType` = `post` | `cancel` | `revert_ref_post`

ทำงานภายใต้ `synchronized` ต่อ posting facade (กันลงยอดซ้อน)

**post / cancel**
1. หาเอกสาร update เดิมของเอกสารนี้: `flow_refdoctype=<txType>,flow_refdocno=<txNo>,status=success` (ยกเว้น GR/GI ที่มาจาก TSO ใช้ `parent_refdoctype/parent_refdocno`)
2. ถ้ามีของเดิม → สร้างเอกสาร update "กลับรายการ" ด้วย mapping `aPredefineNameCR` → เปลี่ยนสถานะเป็น success → เปลี่ยนสถานะชุดเดิมทั้งหมดเป็น `success1` (post) หรือ `cancel` (cancel) → แปลงเป็น movement แล้ว `repost_None2Begin` + monthEnd (ยอดเดิมถูกหักออก)
3. ถ้า `post` → สร้างเอกสาร update ใหม่ด้วย `aPredefineNameDR` → success → แปลงเป็น movement → `repost_None2Begin` + monthEnd

ผลคือ **แก้เอกสารแล้วโพสต์ใหม่ = กลับรายการเก่าทั้งชุด แล้วลงชุดใหม่** (ไม่แก้ movement เดิม) — ประวัติเก็บครบใน `*update` + `*movement`

**revert_ref_post** — ใช้ตอนเอกสารปลายทางยกเลิกผลของเอกสารอ้างอิง: หา update ของเอกสารอ้างอิง (`RED_REF_DATAFROM`) แล้วสร้างรายการกลับด้วย `aPredefineNameRevertRef` (เติม `revert_ref_txtype/revert_ref_txno`)

`doCancelPostingProcess` (71 ครั้งใน workflow) และ `doRevertRefPostingProcess` (8) เรียกเมธอดเดียวกันด้วย `aPostingType` ต่างกัน

## ชั้น summary (`Post*SummaryEJB`)

ทุก component สร้างจาก template เดียวกัน (โค้ด generate) ต่างกันแค่คีย์และคอลัมน์ยอด:

| เมธอด | ทำอะไร |
|---|---|
| `post` / `post2` | INSERT summary (ครั้งแรกของคีย์) แล้ว monthEndByKeys (`post2` ไม่ทำ monthEnd) |
| `repost` / `repost_None2Begin` | `UPDATE summary SET DR=DR+x, CR=CR+y WHERE <คีย์> AND PROCESSYEAR/PROCESSMONTH = เดือนของ txdate` (ไม่มีแถว → INSERT) |
| `unpost` | เหมือน repost แต่คูณ −1 |
| `monthEnd(year, month)` | ยกยอดทั้งตาราง |

**คีย์ของ summary** = ทุกคอลัมน์ในตาราง summary ยกเว้น `DR, CR, OPENDR, OPENCR, DR2, CR2, OPENDR2, OPENCR2, PROCESSMONTH, PROCESSYEAR, MODIFIEDTIMESTAMP` (อ่านจาก metadata ตารางตอนรัน — `PostingProcess.getFieldList`)

**ยกยอด (monthEnd) หลังโพสต์ย้อนหลัง** — ถ้า txdate อยู่ก่อนเดือนปัจจุบัน จะไล่ปิดทุกเดือนตั้งแต่เดือนนั้นถึงเดือนก่อนเดือนปัจจุบัน ทีละเดือน:

```
เดือนถัดไป.OPENDR = SUM(เดือนนี้.OPENDR + เดือนนี้.DR)   ; OPENCR เช่นกัน (และ OPENDR2/OPENCR2 ถ้ามี)
เดือนถัดไป.DR/CR  = ยอดเคลื่อนไหวเดิมของเดือนถัดไป (คงไว้)
แล้วหักกลบยอดยกมา: OPENDR = max(ΣOPENDR − ΣOPENCR, 0) ; OPENCR = max(ΣOPENCR − ΣOPENDR, 0)
```

ทำผ่านตารางพัก `<x>summarymonthend` (ถ้าไม่มีจะ `CREATE TABLE … AS SELECT`) — **ไม่ทำ monthEnd อัตโนมัติ** กับ facade ที่ชื่อมี `budget`, ขึ้นต้น `stcost`, มี `gltx` หรือ `specialledger` (`checkDOMonthEnd`) — GL ยกยอดด้วยงานปิดงวด (ดู `backend/FI-AC.md`)

**ยอดคงเหลือ ณ เดือน** = `OPENDR − OPENCR + DR − CR` ของแถว PROCESSYEAR/PROCESSMONTH นั้น (สูตรเดียวกับที่ `CoreFunction.F14_04_checkPeroidEnd_InventoryCost` ใช้กับ `postgltxpostgltxsummary`)

## ความหมายคอลัมน์ยอดต่อ component

- `postgltx` (บัญชีแยกประเภท): DR/CR = จำนวนเงินเดบิต/เครดิต จาก `GLAccountItem.dramount/cramount`; คีย์ `fiscalyears, period, glaccount …`
- `poststock` (สต็อกต่อคลัง): DR = `handling_quantity` เมื่อ GR/GD, CR = `handling_quantity` เมื่อ GI; DR2/CR2 = `quantity2` (หน่วยที่สอง) — จาก mapping `F_19_04_01_CreateSTU_GR_GI`; movement มี `balance_qty, balance_amount`
- `macost*` (ต้นทุนถัวเฉลี่ย): DR = `cost_amount` ของแถว GR/GD, CR = `cost_amount` ของแถว GI (mapping `F_17_04_01_CreateMCU_GR_GI`) — mapping นี้แค่ส่งต่อ `cost_amount` ที่มีอยู่ในแถว; ส่วน `cost_amount` ของ GI (ต้นทุนที่จ่ายออก) คำนวณก่อนหน้านั้นโดยฟังก์ชันฝั่ง server (ดู `backend/MM-stock-cost.md`)
- `stcost*` (ต้นทุนมาตรฐาน): DR/CR = `st_cost_per_unit × handling_quantity` (mapping `F_18_04_01_CreateSCU_GR_GI`)
- `*company` = ระดับบริษัท (ไม่แยกคลัง) ใช้เมื่อ system parameter `CALCULATE_COST` = `COMPANY`; `*transit` = สินค้าระหว่างทาง
- `postbudget` (งบประมาณ), `postglinternalorder`, `postgltxcostcenter`, `postgltxprofitcenter`, `postapsubledger`/`postarsubledger` (ลูกหนี้/เจ้าหนี้ราย partner), `postgold*` (ทองฝาก/คงเหลือ/ออม), `postmemberpoint` (แต้มสมาชิก)

## ตาราง movement / summary ทั้งหมดใน DB (red2)

| component | คีย์ของยอดสะสม (summary) | ค่าที่สะสม | คอลัมน์เพิ่มใน movement |
|---|---|---|---|
| `araproomsummaryaraproomsummary` | aptype, artype, room, glaccount, amount, payamount, openamount, openpayamount, description, lockstatus |  | detailorderno, businesspartner, processtime, txtype, txno, txdate |
| `arapsummaryarapsummary` | invoicetxno, invoicetxtype, detailorderno, aptype, artype, businesspartner, glaccount, payamount, amount, openpayamount, openamount, description, lockstatus |  | invoicetxdate, processtime, txtype, txno, txdate |
| `macostcompanymacostcompany` | material, stockstatus, batchnumber, serialnumber, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `macostmacost` | material, description, lockstatus, STORAGELOCATION, BATCHNUMBER, SERIALNUMBER, STOCKSTATUS | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `macosttransitmacosttransit` | material, storagelocation, stockstatus, batchnumber, serialnumber, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postapspecialsubledgerpostapspecialsubledger` | fiscalyears, period, businesspartner, glaccount, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postapsubledgerpostapsubledger` | fiscalyears, period, businesspartner, glaccount, description, lockstatus, INTERNAL_REFDOCTYPE, INTERNAL_REFDOCNO | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postarpostar` | flow_refdoctype, flow_refdocno, businesspartner, description, lockstatus | dr, cr, opendr, opencr | doc_type, doc_status, processtime, txtype, txno, txdate |
| `postarspecialsubledgerpostarspecialsubledger` | fiscalyears, period, businesspartner, glaccount, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postarsubledgerpostarsubledger` | fiscalyears, period, businesspartner, glaccount, description, lockstatus, INTERNAL_REFDOCTYPE, INTERNAL_REFDOCNO | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postavailablepostavailable` | materialcode, storagelocationcode, stockstatuscode, companycode, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postbudgetpostbudget` | doctype, department, materialgroup, budgetyear, budgetmonth, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, doc_status, processtime, txtype, txno, txdate |
| `postcreditpostcredit` | doctype, customer, description, lockstatus | dr, cr, opendr, opencr | processtime, txtype, txno, txdate |
| `postdepreciationpostdepreciation` | fiscalyears, period, assets, description, lockstatus | dr, cr, opendr, opencr | remark, flow_refdoctype, flow_refdocno, detailorderno, processtime, txtype, txno, txdate |
| `postglcenterpostglcenter` | fiscalyears, period, internalorder, glaccount, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postglinternalorderpostglinternalorder` | internalorder, fiscalyears, period, glaccount, description, lockstatus | dr, cr, opendr, opencr | remark, flow_refdoctype, flow_refdocno, detailorderno, processtime, txtype, txno, txdate |
| `postglprofitcenterpostglprofitcenter` | fiscalyears, period, profitcenter, glaccount, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `postgltxcostcenterpostgltxcostcenter` | fiscalyears, period, depstatus, glaccount, costcenter, costcenterview, costcenterhierarchy1, costcenterhierarchy2, costcenterhierarchy3, costcenterhierarchy4, costcenterhierarchy5, costcenterhierarchy6, costcenterhierarchy7, costcenterhierarchy8, costcenterhierarchy9, costcenterhierarchy10, costcenterhierarchy11, costcenterhierarchy12, costcenterhierarchy13, costcenterhierarchy14, costcenterhierarchy15, description, lockstatus | dr, cr, opendr, opencr | remark, glctxtype, glctxno, glctxdate, detailorderno, processtime, txtype, txno, txdate |
| `postgltxpostgltx` | fiscalyears, period, depstatus, glaccount, description, lockstatus | dr, cr, opendr, opencr | remark, gltxtype, gltxno, gltxdate, detailorderno, processtime, txtype, txno, txdate |
| `postgltxprofitcenterpostgltxprofitcenter` | fiscalyears, period, depstatus, glaccount, costcenter, costcenterview, costcenterhierarchy1, costcenterhierarchy2, costcenterhierarchy3, costcenterhierarchy4, costcenterhierarchy5, costcenterhierarchy6, costcenterhierarchy7, costcenterhierarchy8, costcenterhierarchy9, costcenterhierarchy10, costcenterhierarchy11, costcenterhierarchy12, costcenterhierarchy13, costcenterhierarchy14, costcenterhierarchy15, description, lockstatus, PROFITCENTERHIERARCHY1, PROFITCENTER, PROFITCENTERVIEW, PROFITCENTERHIERARCHY2, PROFITCENTERHIERARCHY3, PROFITCENTERHIERARCHY4, PROFITCENTERHIERARCHY5, PROFITCENTERHIERARCHY6, PROFITCENTERHIERARCHY7, PROFITCENTERHIERARCHY8, PROFITCENTERHIERARCHY9, PROFITCENTERHIERARCHY10, PROFITCENTERHIERARCHY11, PROFITCENTERHIERARCHY12, PROFITCENTERHIERARCHY13, PROFITCENTERHIERARCHY14, PROFITCENTERHIERARCHY15 | dr, cr, opendr, opencr | remark, glptxtype, glptxno, glptxdate, detailorderno, processtime, txtype, txno, txdate |
| `postgoldavastockpostgoldavastock` | member, businesspartner, material, description, lockstatus | dr, cr, dr2, cr2, opendr, opencr, opendr2, opencr2 | remark, detailorderno, processtime, txtype, txno, txdate |
| `postgolddepstockpostgolddepstock` | member, businesspartner, material, description, lockstatus | dr, cr, dr2, cr2, opendr, opencr, opendr2, opencr2 | remark, detailorderno, processtime, txtype, txno, txdate |
| `postgoldpaidstockpostgoldpaidstock` | member, businesspartner, material, description, lockstatus | dr, cr, dr2, cr2, opendr, opencr, opendr2, opencr2 | remark, detailorderno, processtime, txtype, txno, txdate |
| `postgoldsavingcompanypostgoldsavingcompany` | material, description, lockstatus | dr, cr, dr2, cr2, opendr, opencr, opendr2, opencr2 | remark, detailorderno, processtime, txtype, txno, txdate |
| `postgoldsavingpostgoldsaving` | member, businesspartner, material, description, lockstatus | dr, cr, dr2, cr2, opendr, opencr, opendr2, opencr2 | remark, detailorderno, processtime, txtype, txno, txdate |
| `postmemberpointpostmemberpoint` | member, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postoutstandingpostoutstanding` | material, stockstatus, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postoutstandingtestfieldsizepostoutstandingtestfieldsize` | material, stockstatus, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, testtext, testtextmid, testextlarge, testtextint, testDate, testdouble, testdouble5p, testdouble10p, testdouble15p, testdouble20p, testboolean, testTime, testTimestamp, testStringXXS, testStringXS, testStringS, testStringM, testStringL, testStringXL, testStringXXL, testLong, testUpload, testSelectString, testSelectint, testRadioString, testRadioint, processtime, txtype, txno, txdate |
| `postproductspostproducts` | productsCode, unit, amount, productsID, stockType, openunit, description, lockstatus, CREATEBY |  | txtype, txno, txdate, detailorderno, processtime |
| `postrebatepostrebate` | customer, member, expire_date, description, lockstatus | dr, cr | processtime, txtype, txno, txdate |
| `postreservepostreserve` | material, storagelocation, stockstatus, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postspecialledgercostcenterpostspecialledgercostcenter` | fiscalyears, period, glaccount, specialledgerview, specialledger, costcenter, costcenterview, costcenterhierarchy1, costcenterhierarchy2, costcenterhierarchy3, costcenterhierarchy4, costcenterhierarchy5, costcenterhierarchy6, costcenterhierarchy7, costcenterhierarchy8, costcenterhierarchy9, costcenterhierarchy10, costcenterhierarchy11, costcenterhierarchy12, costcenterhierarchy13, costcenterhierarchy14, costcenterhierarchy15, description, lockstatus | dr, cr, opendr, opencr | remark, flow_refdoctype, flow_refdocno, detailorderno, processtime, txtype, txno, txdate |
| `postspecialledgerpostspecialledger` | fiscalyears, period, glaccount, description, lockstatus, SPECIALLEDGERVIEW, SPECIALLEDGER | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate, DETAILORDERNO |
| `poststockcompanypoststockcompany` | material, stockstatus, batchnumber, open_qty, open_qty2, open_amount, qty, qty2, amount, movement_id, process_yyyymm, serialnumber, description, lockstatus | dr, cr, opendr, opencr, DR2, CR2, OPENDR2, OPENCR2 | id, processtime, txdate, txyear, txtype, txno, detailorderno, status, balance_qty, balance_qty2, balance_amount, remark, ref_id, movementtypecode, moving_type |
| `poststockingredientpoststockingredient` | materialID, materialTypeID, warehouseID, amount, quantity, openamount, openquantity, description, lockstatus |  | detailorderno, processtime, txtype, txno, txdate |
| `poststockpoststock` | material, storagelocation, stockstatus, batchnumber, open_qty, open_qty2, open_amount, qty, qty2, amount, movement_id, process_yyyymm, description, lockstatus, serialnumber | dr, cr, opendr, opencr, DR2, CR2, OPENDR2, OPENCR2 | id, processtime, txdate, txyear, txtype, txno, detailorderno, status, balance_qty, balance_qty2, balance_amount, remark, ref_id, movementtypecode, moving_type |
| `poststockreservepoststockreserve` | materialID, materialCode, warehouseID, warehouseCode, batchno, dep, amount, quantity, stockTypeID, stockTypeCode, materialTypeID, materialTypeCode, serialno, openamount, openquantity, description, lockstatus |  | detailorderno, processtime, txtype, txno, txdate, MOVEMENTTYPEID, MOVEMENTTYPECODE |
| `poststocktransitpoststocktransit` | material, storagelocation, stockstatus, batchnumber, serialnumber, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `postsubledgerpostsubledger` | fiscalyears, period, businesspartner, glaccount, description, lockstatus | dr, cr, opendr, opencr | flow_refdoctype, flow_refdocno, remark, processtime, txtype, txno, txdate |
| `stcostcompanystcostcompany` | material, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `stcoststcost` | material, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |
| `stcosttransitstcosttransit` | material, description, lockstatus | dr, cr, opendr, opencr | remark, detailorderno, processtime, txtype, txno, txdate |

## จับคู่ เอกสาร update → posting (จาก predefineaction ที่เรียก doPostingProcess, 61 ไฟล์)

| เอกสาร update | posting facade | จำนวน action |
|---|---|---|
| BudgetupdateFacade | PostbudgetFacade | 24 |
| GltxinternalorderFacade | PostglinternalorderFacade | 16 |
| StockupdateFacade | PoststockFacade | 10 |
| StcostupdateFacade | StcostFacade | 10 |
| StcostcompanyupdateFacade | StcostcompanyFacade | 10 |
| MacostupdateFacade | MacostFacade | 10 |
| MacostcompanyupdateFacade | MacostcompanyFacade | 10 |
| StockcompanyupdateFacade | PoststockcompanyFacade | 7 |
| StocktransitupdateFacade | PoststocktransitFacade | 3 |
| StcosttransitupdateFacade | StcosttransitFacade | 3 |
| MacosttransitupdateFacade | MacosttransitFacade | 3 |
| MemberpointupdateFacade | PostmemberpointFacade | 2 |
| GoldsavingupdateFacade | PostgoldsavingFacade | 2 |
| GoldpaidstockupdateFacade | PostgoldpaidstockFacade | 2 |
| GolddepstockupdateFacade | PostgolddepstockFacade | 2 |
| GoldavastockupdateFacade | PostgoldavastockFacade | 2 |
| GoldsavingcompanyupdateFacade | PostgoldsavingcompanyFacade | 1 |
| ArsubledgerupdateFacade | PostarsubledgerFacade | 1 |
| ApsubledgerupdateFacade | PostapsubledgerFacade | 1 |

GL (`postgltx`) ไม่ผ่าน doPostingProcess — action เช่น `FT_48_04_GltxProcedurePost`, `GEN_AC_M_GL_PostGL` เรียก `Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",…)` แล้ว `PostgltxFacade.repost_None2Begin` ตรง; การยกเลิกใช้ `…_Undo` (unpost)

## ข้อเสนอสำหรับระบบใหม่

- คงแนวคิด "เอกสาร update + movement + summary รายเดือน" ได้ แต่ควรทำใน transaction เดียวกับการบันทึกเอกสาร และใช้ row lock แทน `synchronized` ระดับ JVM (ระบบเดิมกันซ้อนได้เฉพาะในเครื่องเดียว)
- ยอดยกมาคำนวณจาก movement ได้เสมอ — ใช้ summary เป็น cache ที่ rebuild ได้
- กลับรายการแบบ reverse-and-repost ตามเดิม เพื่อให้รายงานย้อนหลังตรงกับระบบเก่า
