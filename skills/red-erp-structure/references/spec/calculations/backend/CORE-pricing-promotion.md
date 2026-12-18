# ตรรกะคำนวณฝั่ง server — ฟังก์ชันกลาง / ราคา / โปรโมชั่น / plugin engine (CORE) ของ red ERP เดิม

เอกสารนี้สรุปตรรกะ business ที่อยู่ใน Java plugin ส่วนกลางของระบบเดิม (decompile ด้วย Fernflower) เพื่อให้ทีมสร้างพฤติกรรมเดียวกันใน ERP ใหม่ได้โดยไม่ต้องเปิดโค้ดเก่า

## สารบัญ

เริ่มอ่าน: [ขอบเขต ที่มา และข้อตกลง](#scope) · [ฟังก์ชันที่ workflow เรียกบ่อยที่สุด](#top)

1. [ดึงค่าจาก flow / เอกสารอ้างอิงก่อนหน้า](#t01) — `getWFBPFlowValue`, `getWFBPFlowAttribute`
2. [ตรวจก่อนสร้าง/ยืนยันเอกสาร (validation)](#t02) — `checkStockSerialAdjust_flow`, `checkNotCreateChild`, `CheckPriceActualWithPolicy`, `CheckPriceActualWithPolicyByModels`, `check_discountvalue_for_ob`, `check_condition_for_ob5`, `checkCN_condition_OB5`, `checkInvoiceforCN_IB5OB5_AP5AR5`, `checkOutstanding_afterVat_ByModels`, `checkConfirmDE`, `validateConfirmTransfer`, `check_createRVfromAR5`, `check_not_createRVfromAR5`, `checkCreate_AP7AR7_fromPVRV`, `checkGL_STX`, `สำเนาโค้ดใน general.ActionList`
3. [System parameter / config lookup](#t03) — `getIsSettlement`, `getSystemParameter`, `getSystemParameterAdmin`, `สำเนาโค้ดใน SystemCoreFunction / general.ActionList`
4. [ยกเลิก / ย้อนรายการ (cancel / undo / revert)](#t04) — `updateStatusConsigmentlogBySTM`, `undoStatusPOSDayend`, `undoPOSDayend_shift`, `undoCampaignSocial`
5. [สร้าง/คัดลอกเอกสารปลายทาง (generate models)](#t05) — `getPTXModels`, `getPTXModels_PV`, `getPTXModels_ByManageInvoiceItem`, `setSTX_for_OB5`, `loadStx_for_ob5`, `loadrefstx`, `findDetailordernoMaterialForReferenceItem`, `createRVfromAR5`, `getSTXModels_RV`, `getSTXModels_createDC`, `getPVModels_createAP7`, `getRVModels_createAR7`, `createAP_fromRVitem`, `createAR_fromPVitem`, `getWIPModels_createIB`, `_createAP7`, `_createGI34`, `_createGR35`, `setPVInvoiceItem`, `orderItemByKeyFlowrefdocno`
6. [ปันส่วน / FIFO / รวมยอด](#t06) — `sumGroupByMainMaterial`, `getMainMaterialCode`, `generalProrateFIFO`, `generalProrateFIFOByKey`, `generalFIFOByKey`, `proRate`, `generalAveraeFIFO`
7. [ราคา / conditiondata / pricing procedure](#t07) — `CoreFunction.getConditiondataByCode`, `getConditiondata`, `F07_01_getMarketPrice`, `getdiscount_value`, `toPriceListDetail`, `toPricingMethod`
8. [โปรโมชั่น / ส่วนลด / แคมเปญ](#t08) — `loadconditiondataFromPromotion`, `CampaignSocialInsertTemptable`, `PromotionFunction.getConditiondataByCode`, `loadpromotionExtra`, `calculatePromotionExtra`
9. [VAT / ภาษี / ยอดบรรทัด](#t09) — `calculateItem / calculateItemStandard / calculateItemProcess / calculateReferenceItemProcess / calculateAndSetItemStandard / calculateAndSetStandard`, `setCalculateOld_beforeSTXModel`, `CALCULATE_ADJUST_VAT_FI`, `CALCULATE_ADJUST_VAT_By_Model`
10. [สต็อก / ต้นทุน / month-end helper](#t10) — `getItemCategoryConfig`, `F19_02_CheckConfigStockUnitUpdate`, `F19_02_CheckConfigStockUnitUpdateByModels`, `F19_02_CheckConfigGIGRNonStock`, `F19_02_CheckConfigCreateGIGRNonStockByModels`, `F19_06_GetStockUnitBalance`, `getCostingModel`, `getCostUnitByField`, `monthEndProcess`, `listMovementGIGR_Adjust`, `stringListMovementGIGR_Adjust_SQL_In`, `fieldNameUpdateQTYTransfer`, `setWIP_AP7Item`, `setWIP_IBItem`, `setWIP_GR35Item`
11. [บัญชี GL / เช็ค / สูตรบัญชี](#t11) — `runChequeNumber`, `loadGlaccountByMaterial`, `createGLTXFromCQM`, `adjusttax_create_revert_GLTX`
12. [สินทรัพย์ / ค่าเสื่อมราคา](#t12) — `F_67_01_DepreciationRun`, `F_67_02_CalculateDepreciation_StraightLine`, `setDateAsset`, `getDateBetweenMonth`, `getDate_endofmonth`
13. [เลขที่เอกสาร / doccontrol / สถานะเอกสาร / generic CRUD](#t13) — `updateDoccontrol`, `loadDoccontrolConf`, `loadDoccontrolConfInit`, `loadBPNameByTxNO`, `loadStateByTxNo`, `updateModel`, `changeStateWFDIList`, `getPIIDByTxNo`, `loadWFPIModelByTxNo`
14. [รายงาน / export helper](#t15) — `getReportPOS`
15. [Utility / macro / interface customize](#t16) — `actionRedoProcess`, `general.ActionList.querydata`, `Customize_interface_function`
16. [Plugin engine actions (`PluginControllerFacade`)](#t17) — `doPostingProcess`, `PostingProcess.monthEnd`, `doCancelPostingProcess`, `doRevertRefPostingProcess`, `Action อื่นๆ`
17. [Config components (pricingprocedure / promotion / discountformula / accountingformular)](#t18) — `red-pricingprocedure`, `red-promotion`, `red-promotiontype`, `red-promotioncreditcard`, `red-discountformula`, `red-accountingformular`
- [ข้อสังเกตก่อน rebuild (จุดแปลก/บั๊กที่พบ)](#bugs)
- [ภาคผนวก A — เมธอดที่ข้าม (trivial / helper)](#skipped)
- [ภาคผนวก B — ไม่พบผู้เรียก (อาจเป็น dead code)](#dead)

<a id="scope"></a>
## ขอบเขต ที่มา และข้อตกลง

**ขอบเขต**
- `red-plugin-core/red/plugin/core/CoreFunction.java` — ทุกเมธอด **ยกเว้น** `F02_*`–`F06_*`, `F09_*`–`F11_*`, `F13_*`–`F18_*`, `getMovementTypeTo`, `getDocumentCategoryTo`, `checkMovementGIGR_Adjust`, `checkPostStockCompanyByMovementtype`, `checkConfirmPricechange`, `CALCULATE_ADJUST_VAT` (อยู่ในเอกสาร backend อื่น เช่น `FI-AC.md`, `MM-stock-cost.md`)
- `PromotionFunction`, `MacroactionFunction`, `ReportFunction`, `SystemCoreFunction`, `UtilFunction1`, `UtilFunction2`, `ValueConverter`, `Customize_interface_function`, `general/ActionList` (โฟลเดอร์เดียวกัน)
- `red-plugin-1.0.0/red/util/script/REDScriptCalculatePlugin.java` (`toPriceListDetail`, `toPricingMethod`) และ `red-plugin-1.0.0/red/plugin/engine/plugincontroller/PluginControllerFacadeEJB.java` (action ทั้งหมดของ `PluginControllerFacade`)
- config component: `red-pricingprocedure`, `red-promotion`, `red-promotiontype`, `red-promotioncreditcard`, `red-discountformula`, `red-accountingformular`

**ที่มาของผู้เรียก**: ค้นจาก workflow XML บน UAT 233 (`predefineaction/`, `predefinemapping/`, `businessprocess/`, `businessdocumentextend/`, `lookupdocument/`, `documentmapping/` …) ด้วยรูปแบบ `red.plugin.core.<Class>.<method>(` และ `<action-handler-ejb facade="PluginControllerFacade" action="…">` — "N ไฟล์" นับไฟล์ (รวมสำเนาใน `predefinestringlist/`), "จุด/ครั้ง" นับจำนวนการเรียก; คลาสที่ไม่ถูกเรียกจาก XML ตรวจผู้เรียกต่อจาก Java (`jsrc/lib`) และ JSP ใน `red.war`

**ระดับความมั่นใจ**: อ่านจากโค้ด decompile เท่านั้น ไม่ได้รันกับฐานข้อมูลจริง — จุดที่เขียนว่า "บั๊ก" / "น่าจะ" / "ไม่ชัดจากโค้ด" ต้องยืนยันกับข้อมูลจริงก่อนตัดสินใจลอกหรือแก้ (สรุปรวมไว้ที่หัวข้อ [ข้อสังเกตก่อน rebuild](#bugs))

**เอกสารที่เกี่ยวข้อง**: `../01-document-line-amounts.md` (สูตรยอดบรรทัด), `../02-posting-engine.md` (posting/summary ละเอียด), `../03-numbering.md` (เลขที่เอกสาร), `../04-expression-language.md` (ภาษาสูตร `$P`/`$F`/`$M`), `FI-AC.md` (GL, ITX/OTX, netting, `changeStateParent*`, งวดบัญชี, ค่าเสื่อม), `MM-stock-cost.md` (ต้นทุน/หน่วย/สต็อก F15–F18), `../../config-data/` (ค่าตั้งค่า)

### ข้อตกลงที่ใช้ทั้งเอกสาร
- **ชื่อตาราง** ของระบบเดิมเป็น `<doc><doc>` (หัว) และ `<doc><doc><item>` (บรรทัด) เช่น `gltxgltx`, `salestaxinvoicesalestaxinvoicematerialitem`; คีย์เชื่อมบรรทัด = `<doc>id`
- **flow reference**: เอกสาร/บรรทัดปลายทางเก็บ `flow_refdocno` (เลขที่ต้นทาง), `flow_refdoctype`, `flow_refdetailorderno` (เลขบรรทัดต้นทาง) — เป็นกลไกหลักที่ใช้ตรวจ "มีเอกสารลูกแล้วหรือยัง" และหาเอกสารก่อนหน้า
- **Model/Models**: อ่าน property แบบไม่สนตัวพิมพ์; `getDouble` ของฟิลด์ที่ไม่มี = 0; `Models.groupBy(keys, sums)` คืน list ใหม่ (ฟิลด์นอก key/sum ได้ค่าแถวแรก)
- **`querydata(sql, …)`** (มีสำเนาในหลายคลาส): SELECT → Models ที่ชื่อคอลัมน์เป็นตัวพิมพ์ใหญ่และค่าเป็น **String**; ไม่ใช่ SELECT → `executeUpdate` (ยกเว้นสำเนาใน `general.ActionList` ที่ไม่ทำอะไร)
- **ปัดเศษ** `MyMath.round(x,n)` = `Math.round(x·10^n)/10^n` บน double — ระบบใหม่ควรใช้ decimal แบบ HALF_UP ให้ชัด
- **master filter** `REDScriptCalculate.toSQLMasterFilter("a,b")` = ต่อเงื่อนไข `usagestatus='release'` / `removestatus` ของตาราง master ตาม alias (ย่อไว้ใน SQL)
- **SQL** ย่อรายการคอลัมน์ด้วย `…` แต่คงตาราง/JOIN/WHERE/GROUP BY/สูตร; `:param` หรือ `'<x>'` = ค่าที่โค้ดต่อสตริงเข้า SQL ตรงๆ (ระบบเดิมไม่ใช้ bind parameter)
- `<sub>File.java:บรรทัด</sub>` = ตำแหน่งในโค้ด decompile (`../../raw/java-decompiled.tar.gz`)
- connection string / รหัสผ่านที่ hardcode ในโค้ดเดิมแทนด้วย `[REDACTED]` / `[internal host]`

<a id="top"></a>
## ฟังก์ชันที่ workflow เรียกบ่อยที่สุด (ในขอบเขตเอกสารนี้)

| ฟังก์ชัน | ครั้งใน XML | ทำอะไร | หัวข้อ |
|---|---|---|---|
| `CoreFunction.getWFBPFlowValue` | 461 (91 ไฟล์) | อ่าน state ปลายทางที่ config ไว้ใน `wfbpflowvalue` | [1](#t01) |
| `CoreFunction.checkNotCreateChild` | 206 (124 ไฟล์) | เอกสารแม่ยังไม่มีลูก (สถานะ ≠ cancel) → สร้างลูกได้ | [2](#t02) |
| `CoreFunction.CALCULATE_ADJUST_VAT_FI` | 103 | ปรับ VAT หัวเอกสาร AR/AP แล้วหักมัดจำ | [9](#t09) |
| `PluginControllerFacade.doCancelPostingProcess` / `doPostingProcess` | 71 / 44 | ยกเลิก / ลง posting (stock, ต้นทุน, ยอดคงเหลือ) | [16](#t17) |
| `CoreFunction.getCostingModel` | 70 | วิธีคิดต้นทุนของสินค้า (`ST` / `MA`) | [10](#t10) |
| `CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels` | 70 | เอกสารนี้มีบรรทัดที่กระทบจำนวนสต็อกไหม | [10](#t10) |
| `PluginControllerFacade.Update_RefOrderKey_Serialnumber` | 52 | ตั้ง `ref_orderkey` ของรายการ serial ให้ชี้เลขบรรทัด (`detailorderno`) ของเอกสาร | [16](#t17) |
| `CoreFunction.generalProrateFIFO` (+`ByKey`) | 44 (+5) | ตัดยอดลงรายการแบบ FIFO | [6](#t06) |
| `CoreFunction.validateConfirmTransfer` | 21 | GI/GR จากใบโอน (TSO) ยืนยันอัตโนมัติได้ไหม | [2](#t02) |
| `CoreFunction.calculateItem*` | 20+ | คำนวณยอดบรรทัดฝั่ง server (→ `CalculateFunction`) | [9](#t09) |
| `CoreFunction.sumGroupByMainMaterial` | 18 | รวมรายการตามรหัสสินค้าหลัก | [6](#t06) |
| `CoreFunction.checkCreate_AP7AR7_fromPVRV` | 16 | PV/RV มีช่องทางชำระที่ต้องตั้งหนี้ AP7/AR7 ไหม | [2](#t02) |
| `CoreFunction.fieldNameUpdateQTYTransfer` | 15 | ช่องจำนวนในใบโอนที่ GI/GR นี้ต้องไปบวก | [10](#t10) |
| `PluginControllerFacade.changeStateParent*` | 1–14 ต่อ action | เปลี่ยนสถานะเอกสารแม่ตามผลของลูก | [16](#t17) |

<a id="t01"></a>
## 1. ดึงค่าจาก flow / เอกสารอ้างอิงก่อนหน้า

สองเมธอดนี้อ่าน config ของ flow เท่านั้น ไม่ได้ไล่เอกสารย้อนหลัง (XML หาเอกสารก่อนหน้าเองจาก `flow_refdocno`/`flow_refdoctype` + `<Facade>.getWFDIReferenceList`)

### `getWFBPFlowValue(String bpname, String actionkey, String bdName, String docstatus, String movementType, String collection_type)` — อ่าน state ปลายทางของ flow
<sub>CoreFunction.java:3633</sub>

- **จุดประสงค์**: คืน `flowvalue` ต่อ (BP, action, txType, สถานะปัจจุบัน, movement type) ให้ XML เลือก state ที่เอกสาร (ตัวเองหรือเอกสารอ้างอิง เช่น `DC`) จะย้ายไป: `success`, `active`, `active1`…`active5` (ขั้นอนุมัติ)
- **เรียกจาก**: 91 ไฟล์ / 461 จุด — `businessprocess/API_GoldTrade_PO_AP1.xml`, `businessprocess/API_CAPP_VENDOR_PO_AP1_PV.xml`, `businessprocess/GEN_MM_013_MovingRequest.xml`; Java: `general.ActionList.getWFBPFlowValue()` (สำเนาเดียวกัน)
- **Input**: `getWFBPFlowValue("GEN_FI_005_AP1", "confirmAP1", model.txType, "", model.movementtypeCode, "").equals("success")`; `bdName` บางจุดเป็น txType ของเอกสารอ้างอิง; `docstatus`: `""` 75 จุด, `active` 12, `new1` 11, `new2` 3, `success1` 2; `collection_type` = `""` เกือบทุกจุด; ค่าที่เทียบ: `success` 61, `active` 14, ที่เหลือ `active1`–`active5`
- **ขั้นตอน/สูตร**:
  ```sql
  SELECT A.flowvalue FROM wfbpflowvalue A
  WHERE A.bpname=:bpname AND A.actionkey=:actionkey AND A.bdname=:bdName
    AND A.docstatus=:docstatus AND A.movementtypecode=:movementType AND A.collection_type=:collection_type
  ```
  พบ → `FLOWVALUE` แถวแรก (ไม่มี ORDER BY); ไม่พบ/exception → `""`
- **ตัวอย่าง routing**: confirm AP1: `=="success"` → DC `success`; ไม่ใช่ และ `flow_refdoctype=="AP1"` มี `flow_refdocno` → DC `active1`; นอกนั้น → DC `wait`. MovingRequest: `active1/2/3` → `TSR2` ไป state ชื่อเดียวกัน
- **กรณีพิเศษ**: ทุกคีย์ต้องตรงเป๊ะ ไม่มี wildcard/default (`""` ต้องตรงกับค่าว่างใน DB); ไม่ได้ config → `""` = "ไม่ใช่ success"; ไม่มี master filter

### `getWFBPFlowAttribute(Model aMD, String bpname, String actionkey, String bdName, String docstatus, String attributeType)` — อ่าน attribute ของ flow
<sub>CoreFunction.java:3652</sub>

- **เรียกจาก**: 3 ไฟล์ — `predefineaction/GEN_FI_CREATE_AR_BY_STX.xml`, `predefinemapping/GEN_FI_CREATE_AR_BY_STX.xml`: `(..., "GEN_FI_008_Sales_TaxInvoice", "confirmSTX", txType, "new", "GET_IS_AUTOCREATE_AR").equals("Y")`; `"GET_BD_AUTOCREATE_AR"` → txType ของ AR ใหม่
- **ขั้นตอน/สูตร**: `attributeType` ขึ้นต้น `GET_USE_CONFIRM_` → `"Y"` ทันที; ไม่เช่นนั้น `SELECT A.attributevalue FROM wfbpflowattribute A WHERE A.attributetype=:t AND A.bpname=:bp AND A.actionkey=:ak AND A.bdname=:bd AND A.docstatus=:ds AND A.movementtypecode=:aMD.movementtypeCode AND A.collection_type=''` → แถวแรก; ไม่พบ/exception → `"ATTRIBUTE_NOT_CONFIG"`

<a id="t02"></a>
## 2. ตรวจก่อนสร้าง/ยืนยันเอกสาร (validation)

### `checkStockSerialAdjust_flow(Model ajModelx)` — ตรวจต้นทุน/สต็อก/serial ของใบปรับปรุงสต็อก (AJ)
<sub>CoreFunction.java:1594</sub>

- **เรียกจาก**: 2 ไฟล์ — `businessprocess/GEN_MM_003_AdjustStock.xml`, `..._NEW.xml`: `!$VG.GEN_MM_003_AdjustStock_CONFIRM_AJ.equals("Y") && check(model)` → AJ `success` + `confirmAdjuststock`; กลับกัน → AJ `wait`
- **Input**: `movementtypeCode`; `MaterialItem[]` (`quantity`, `cost_per_unit`, `materialCode`, `storagelocationCode`, `batchnumberCode`, `serialnumberCode`); `SerialNumberDeleteItem`, `SerialNumberAddItem`
- **ขั้นตอน/สูตร** (บน clone; group key = `materialCode,storagelocationCode,batchnumberCode,serialnumberCode` sum `quantity`):
  1. `autoPRC` = system param `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ` มี `"(" + movementtypeCode + ")"`
  2. ต่อแถว: `autoPRC && cost_per_unit==0` → **false**; `quantity<0` → กลุ่มลด; อื่น (รวม 0) → กลุ่มเพิ่ม
  3. มีกลุ่มลด → group (ยังติดลบ) → `MMFunction.checkStockdetail(model,"MaterialItem","post").size()>0` → false
  4. กลุ่มลดกลับเป็นบวก + `Serialnumberitem=SerialNumberDeleteItem` → `SerialNumberFunction.checkMovementSerial(model,"post")`; ไม่ error → กลุ่มเพิ่ม + `SerialNumberAddItem` → `checkSerial_post_h(model)`
  5. คืน true ถ้า `ERROR` ของผลล่าสุดไม่ใช่ `y`
- **System parameter**: `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ`

### `checkNotCreateChild(Model sourceMD, String listChildDoc[, String listMovementtypeCode])` — เอกสารแม่ยังไม่มีลูก (สร้างลูกได้ไหม)
<sub>CoreFunction.java:6485 (2 พารามิเตอร์ → ส่ง `""`), 6489</sub>

- **จุดประสงค์**: กันสร้างเอกสารลูกซ้ำ — `<condition>` ของ predefineaction ที่ auto-create GLTX/GI/GR/STX/PTX. `true` = ยังไม่มีลูกที่ไม่ใช่ cancel → สร้างได้; `false` = มีแล้ว
- **เรียกจาก**: 206 จุด/124 ไฟล์ (62 ไฟล์ `predefineaction/` + สำเนา 62 ใน `predefinestringlist/`) เช่น `GEN_PC_CREATE_GR.xml`, `GEN_FI_FTM_001_AP_CREATE_PTX_byAP1.xml`; JSP `customizeinterface/util/wf-checkcondition-fi.jsp`; สำเนาเหมือนกันทุกบรรทัด `general/ActionList.checkNotCreateChild` ← `fi/ConditionList`
- **Input**: `sourceMD` = model แม่ (`::RED:DATAFROM::` / `[RT]returnactionmain[ERT]`): `txNo`, `txType`, item = `ReferenceItem` ถ้า txType ขึ้นต้น `AR` ไม่งั้น `MaterialItem` (`detailOrderNo`). `listChildDoc` = facade ลูกคั่น `,` (ตาราง = ชื่อซ้ำ 2 ครั้ง `gltx`→`gltxgltx`). `listMovementtypeCode` คั่น `,` มีผลเฉพาะเมื่อ `listChildDoc` = `"gr"`/`"gi"` พอดี. ค่าใน XML (ไฟล์): `"gltx"` 29, `"salestaxinvoice,gltx"` 9, `"purchasetaxinvoice,gltx"` 7, `"gr"` 6, `"gi"` 4, `"gi","GI-25"` 2, `"gr","GR-25"` 2, `"salestaxinvoice"` 2, `"ptx"` 1
- **ขั้นตอน**:
  1. `"gr"`/`"gi"` (ระดับหัว): `SELECT A.txno FROM gigi A /*หรือ grgr*/ WHERE A.status<>'cancel' AND A.flow_refdocno='<txNo>' [AND A.movementtypecode='<code>']` (วนทีละ code) → เจอ = `false`
  2. อื่นๆ: วนลูกทีละตัว × ทุกแถว item ของแม่ (หยุดเมื่อ false):
     ```sql
     -- gltx (ระดับหัว แต่ยิงซ้ำทุกแถว item)
     SELECT txno FROM gltxgltx WHERE flow_refdocno='<txNo>' AND status<>'cancel'
     -- ลูกอื่น (ระดับบรรทัด)
     SELECT A.txno FROM <c><c> A LEFT JOIN <c><c>materialitem B ON A.id=B.<c>id
     WHERE A.status<>'cancel' AND B.flow_refdocno='<txNo>' AND flow_refdetailorderno=<detailOrderNo>
     ```
  3. ทุกสถานะยกเว้น `cancel` = มีลูก. **ไม่เทียบจำนวน/ยอดเงิน** (existence check ล้วน); ลูกอ้างบรรทัดเดียวก็ `false` ทั้งเอกสาร
- **ตาราง**: อ่าน `grgr`, `gigi`, `gltxgltx`, `salestaxinvoicesalestaxinvoice(materialitem)`, `purchasetaxinvoicepurchasetaxinvoice(materialitem)`, `ptxptx(materialitem)`
- **กรณีพิเศษ**:
  - แม่ไม่มีแถว item → ไม่ query → `true` แม้มี GLTX แล้ว; item = null → NPE ถูก catch → `true`
  - exception ทุกชนิดถูก catch → คืนค่าปัจจุบัน (ปกติ `true`); `"ptx"` อ้าง `ptxptx` ซึ่งไม่ได้ยืนยันว่ามีใน DB — ถ้าไม่มีได้ `true` เสมอ
  - XML: `FT_48_06_01_CreateGltx_GR.xml` → `checkNotCreateChild(::RED:DATAFROM::, "gltx") && !…distribute_cost.equals("userdefine") && …`; `FT_19_06_CreateGI_From_Outbound.xml` → `checkNotCreateChild(::RED:DATAFROM::, "gi", (getMovementTypeTo(txType,"GI",movementtypeCode) ว่าง ? "" : …+",") + "GI-09")` = กันเฉพาะ GI ตาม movement mapping + GI-09
  - JSP fi (`bpFlowID != "5"`): AR1/AR2/AR7 → `"gltx"`, AR อื่น → `"salestaxinvoice,gltx"`; AP แบบเดียวกันกับ `purchasetaxinvoice`; false → `/*er-all-child*/`
  - `ConditionList` สร้าง GLTX เมื่อ `POST_GLTX_ALL_DOC='Y'` ∧ movementtype ∉ `GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE` (`(code)`) ∧ status ≠ `unsuccess` ∧ `checkNotCreateChild(md,"gltx")`

### `CheckPriceActualWithPolicy(materialCode, txno, percent)` / `CheckPriceActualWithPolicyByModels(Model, percent)` — ราคาขายต่ำกว่าราคานโยบายไม่เกิน x%
<sub>CoreFunction.java:4351, 4373</sub>

- **เรียกจาก**: ByModels 6 จุด `businessprocess/GEN_SD_001.xml` (สายอนุมัติ SO; percent = `$VG GEN_SD_001_PERCENT_DIFFERRENCE_1/2`)
- **ขั้นตอน**: ต่อ `MaterialItem.materialCode`: `SELECT b.price_per_unit actualprice, b.policy_price policyprice FROM saleordersaleorder a, saleordersaleordermaterialitem b WHERE a.id=saleorderid AND a.txno='<txno>' AND b.materialcode='<mat>'` (แถวแรก) → ผ่านถ้า `percent > 0` ∧ `actual ≥ policy − policy×percent/100`; แถวใดไม่ผ่าน → `false`
- **กรณีพิเศษ**: `percent ≤ 0`/ไม่เจอแถว → ไม่ผ่าน; สินค้าซ้ำเช็คแถวแรกเท่านั้น

### `check_discountvalue_for_ob($F, txNo)` / `check_condition_for_ob5($F, txNo)` — เงื่อนไข OB
<sub>CoreFunction.java:5936, 5969</sub>

- `check_discountvalue_for_ob` ← `businessprocess/GEN_SD_002_Outbound.xml` (คู่ `flow_refdoctype=TSR2`): OB movementtype ∈ {OB-04, OB-05} และมีบรรทัด `discount_value == ""` → `"false"`; อื่น `"true"`
- `check_condition_for_ob5` ← `GEN_SD_006.xml`, `API_SD_006_OB5(_NEW).xml`: `CheckFunction.checkSTXforOB5` ได้ `""` → `"true"` ไม่งั้น `"false"` (เช่น `/*er-fi-ap-008*/` = OB ไม่มี `ReferenceTaxInvoiceItem`)

### `checkCN_condition_OB5($F, obTxNo, txtype, checkReserve)` / `checkInvoiceforCN_IB5OB5_AP5AR5(Models msRefTax, txtype, checkReserve)` — ใบกำกับยังเหลือยอดพอลดหนี้ไหม
<sub>CoreFunction.java:6902, 6829</sub>

- **เรียกจาก**: `checkCN…` ← `businessprocess/GEN_SD_006.xml` (`(…, txNo, "OB5", "edit").equals("true")`); `checkInvoiceforCN…` ← JSP `util/wf-checkcondition-fi.jsp` (`"new"`), `util/checkduplicateCN_new.jsp`, `util/wf-checkcondition-ib_ib5.jsp`
- **ขั้นตอน** (ต่อแถว `ReferenceTaxInvoiceItem`; `checkCN…` โหลดจาก OB):
  1. `doc` = `purchasetaxinvoice` ถ้า txtype ∈ {IB5, AP5} ไม่งั้น `salestaxinvoice`
  2. อ่าน `A.status`, `B.reserve_amount, check_used_amount, cn_amount, tax_netamount_after_vat` จาก `<doc><doc> A` ⟕ `<doc><doc>materialitem B` WHERE `A.txno='<flow_refdocno>'` ∧ `B.detailorderno=<refdetailorderno>` (`checkInvoiceforCN…` + IB5/AP5 อ่านจากหัว `A` ไม่ผูกบรรทัด)
  3. `balance = tax_netamount_after_vat − (check_used + cn + reserve)` ถ้า `checkReserve="new"`; ไม่งั้น `− (… − cn_used_amount)` (บวกยอดที่ตัวเองจองกลับ)
  4. ไม่ผ่านถ้า `round(balance,2) < round(cn_used_amount,2)` หรือ `status='cancel'` (`checkInvoiceforCN…` เช็คยอดเฉพาะ OB5/AR5; อื่นเช็คแค่ cancel)
  5. `checkCN…` → `"true"/"false"`; `checkInvoiceforCN…` → Models แถวไม่ผ่าน `{stx_txno, stx_materialCode, stx_GP(=discount_value), stx_status}` (ว่าง = ผ่าน)

### `checkOutstanding_afterVat_ByModels(txno, Models ms, srcFacade, srcItem, dstFacade, dstItem)` — กันจ่าย/รับเกินคงค้าง AP/AR
<sub>CoreFunction.java:6625</sub>

- **เรียกจาก**: JSP `util/wf-checkcondition-fi.jsp` 4 จุด: `(pv, "pv","materialitem","ap"|"ar","materialitem")`, `(rv, "rv",…)`
- **ขั้นตอน** (แถว `flow_refdocno≠""` ∧ ยอด>0; ยอด = `netamount_after_vat`, pv/rv = `pay_amount`):
  1. `used = Σ <ยอด>` จาก `<src><src>` ⟕ `<src><src><srcItem>` WHERE `flow_refdocno='<ref>'` ∧ `flow_refdetailorderno=<line>` ∧ `status NOT IN ('cancel','unapprove')` ∧ `txno<>'<txno>'`
  2. `used > 0` → `dest = netamount_after_vat` ของ `<dst><dst><dstItem>` (`txno='<ref>'`, `detailorderno=<line>`); `outstanding = dest − used`; `≤ 0` หรือ `round(outstanding,2) < round(ยอดแถว,2)` → `"not used"`; ผ่าน → `""`
- **กรณีพิเศษ**: ยังไม่มีเอกสารอื่นอ้างบรรทัด (`used=0`) → **ไม่เช็คเลย** แม้ยอดเกินต้นทาง

### `checkConfirmDE(String saleDate, String outletCode)` — วันขายนี้ปิด day-end แล้วหรือยัง
<sub>CoreFunction.java:6560</sub>

- **เรียกจาก**: JSP `util/wf-checkcondition-sd.jsp` (มีค่า → error)
- **ขั้นตอน**: `SELECT a.TXNO FROM dayendtransactiondayendtransaction a WHERE a.SALEDATE='<d>' AND a.OUTLETCODE='<o>' AND a.STATUS='success'` → `"TX1,TX2,"` หรือ `""`

### `validateConfirmTransfer(Model md)` — GI/GR จากใบโอน (TSO) ยืนยันอัตโนมัติได้หรือไม่
<sub>CoreFunction.java:7640</sub>

- **จุดประสงค์**: กัน GI/GR ที่อ้าง TSO + movement type เดียวกันถูก success ซ้ำ
- **เรียกจาก**: 9 ไฟล์ — `businessprocess/GEN_MM_001_GR_NEW.xml`, `GEN_MM_001_GR_Colleteral.xml`, `GEN_MM_002_GI.xml`, `GEN_MM_002_GI_NEW.xml`, `GEN_SD_009_Memberpoint.xml`; ใน GR_NEW อยู่ในเงื่อนไขส่ง GR ไปสถานะ `wait`: `… || !CoreFunction.validateConfirmTransfer((Model)$P.getProperty("model"))) && !role_destination.equals("autoaction")` → `false` = ไม่ยืนยันอัตโนมัติ
- **ขั้นตอน/สูตร**: `status=="success2"` → `false`; `flow_refdoctype != "TSO"` → `true`; ไม่งั้น (txType `gr` → `grgr`, อื่น `gigi`):
  ```sql
  select a.txno from <gigi|grgr> a where a.status='success' and a.txno<>:txNo
    and a.flow_refdocno=:flow_refdocno and a.movementtypecode=:movementtypeCode
  ```
  ไม่พบ → `true`, พบ → `false`. field null → NPE

### `check_createRVfromAR5(String txno)` — AR5 ยังมีแถว AR3/AR4 ให้ตัดหรือไม่
<sub>CoreFunction.java:8772</sub>

- **เรียกจาก**: `predefineaction/GEN_FI_M_AR5_CREATE_RV.xml` (+ `predefinestringlist/`) — เงื่อนไข: `!deduct_type.equals("no") && !movementtypeCode.equals("AR-23") && check_createRVfromAR5(txNo) && check_not_createRVfromAR5(flow_refdocno)`
- **ขั้นตอน/สูตร**: `true` ถ้า SQL นี้ (เรียกว่า **Q-AR34**) มีแถว:
  ```sql
  select e.txno from arar a
  left join ararreferencetaxinvoiceitem b on a.id=b.arid
  left join salestaxinvoicesalestaxinvoice c on b.flow_refdocno=c.txno
  left join salestaxinvoicesalestaxinvoicematerialitem d on d.salestaxinvoiceid=c.id and d.detailorderno=b.refdetailorderno
  left join arar e on e.txno=d.flow_refdocno
  left join ararreferenceitem f on f.arid=e.id and f.detailorderno=d.flow_refdetailorderno
  left join ararmaterialitem g on f.arid=g.arid and f.material_detailorderno=g.detailorderno
  where a.txno=':txno' and g.status<>0 and (g.status not in ('0','2') and e.txtype in ('AR3','AR4'))
  group by e.txno, f.material_detailorderno order by e.txno, f.material_detailorderno
  ```

### `check_not_createRVfromAR5(String flow_refdocno)` — ยังไม่มี doccontrol ลูกของต้นทาง AR5
<sub>CoreFunction.java:8784</sub>

- **เรียกจาก**: `predefineaction/GEN_FI_M_AR5_CREATE_RV.xml`
- **ขั้นตอน/สูตร**: `""` → `true`; ไม่งั้น `select … from doccontroldoccontrol where parent_refdocno=':flow_refdocno'` พบ → `false`

### `checkCreate_AP7AR7_fromPVRV(String txNo, String txType)` — PV/RV มีช่องทางที่ผูก subledger release
<sub>CoreFunction.java:9347</sub>

- **เรียกจาก**: `predefineaction/GEN_FI_M_CreateAP7_APU_FromPV.xml`, `GEN_FI_M_CreateAR7_ARU_FromRV.xml` (+ `predefinestringlist/`); เงื่อนไข: `PaymentItem.size()>0 && $VG "GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7"=="Y" && checkCreate_AP7AR7_fromPVRV(txNo, txType)`
- **ขั้นตอน/สูตร**: `true` ถ้ามีแถว:
  ```sql
  select c.glaccountcode from pvpv a left join pvpvpaymentitem b on a.id=b.pvid
  left join paymentmethodpaymentmethod c on b.paymentmethodcode=c.code
  left join apsubledgerapsubledgerglaccountitem d on d.glaccountcode=c.glaccountcode
  left join apsubledgerapsubledger f on f.id=d.apsubledgerid
  where a.txno=':txNo' and f.usagestatus='release' group by c.glaccountcode
  -- txType<>'PV': rvrv/rvrvpaymentitem/receivemethodreceivemethod/arsubledger… แทน
  ```

### `checkGL_STX(String txNo)` — STX ลงบัญชีแล้วหรือยัง
<sub>CoreFunction.java:9333</sub>

- **เรียกจาก**: Java `CoreFunction.getSTXModels_createDC()`
- **ขั้นตอน/สูตร**: `true` ถ้า `select a.txno from salestaxinvoicesalestaxinvoice a INNER JOIN gltxgltx b on a.txno=b.FLOW_REFDOCNO where a.status<>'cancel' and b.status in ('success','wait') and a.txno=':txNo'` มีแถว

### สำเนาโค้ดใน general.ActionList — `checkNotCreateChild(Model, String[, String])`
<sub>general/ActionList.java:324, :328</sub>

- โค้ดเหมือน `CoreFunction.checkNotCreateChild` ทุกบรรทัด (diff แล้ว); ผู้เรียก: Java `fi/ConditionList` 2 จุด `checkNotCreateChild(sourceMD, "gltx")` — workflow XML (124 ไฟล์) เรียกตัวใน CoreFunction ไม่ใช่ตัวนี้

<a id="t03"></a>
## 3. System parameter / config lookup

### `getIsSettlement(Models sourceMS)` — ธง is_settlement ของประเภทสินค้า
<sub>CoreFunction.java:3618</sub>

- **เรียกจาก**: `predefinemapping/GEN_PC_UPDATE_PO_Settlement.xml`, `GEN_SD_UPDATE_SO_Settlement.xml` (data-from ของ `PaymentItem`)
- **ขั้นตอน/สูตร**: `groupBy("materialCode")` → list (ว่าง → `''`) → `SELECT a.code AS materialcode, c.is_settlement FROM materialmaterial a, materialgroupmaterialgroup b, materialtypematerialtype c WHERE a.materialgroupid=b.id AND b.materialtypeid=c.id AND a.code IN (:list) <mf a,b,c> ORDER BY a.code` → Models (ค่า String)
- หมายเหตุทั้ง fragment: `<mf x>` = `AND x.removestatus<>'remove' AND x.usagestatus='release'`

### `getSystemParameter(String key_name)` / `getSystemParameterAdmin(String key_name)` — อ่านค่าคอนฟิกระบบ
<sub>CoreFunction.java:5567, 5584</sub>

- **เรียกจาก**: XML 2 ไฟล์, `Admin` 3 ไฟล์ (ดูรายการ KEY); JSP 102 ไฟล์/369 จุด (+`Admin` 19/35); Java ตามรายการ KEY
- **ขั้นตอน**: `SELECT b.KEYNAME, b.KEYVALUE FROM systemparametersystemparameter a INNER JOIN systemparametersystemparameterparamitem b ON a.id=b.systemparameterid WHERE a.code='GLOBAL' /*Admin: 'ADMIN'*/ AND b.KEYNAME='<key>' ORDER BY detailorderno LIMIT 1` → `KEYVALUE`; ไม่เจอ/error → `""`
- **กรณีพิเศษ**:
  - **ไม่มี cache** (ยิง DB ทุกครั้ง บางที่ในลูป); key ไม่ escape; สำเนาใน `ACFunction`, `findSTXforOB5`, `general/ActionList`, `SystemCoreFunction`, `TradexFunction`
  - `MMFunction.getSystemParameterGobal` (`MM*` ด้านล่าง): ไม่มี ORDER BY/LIMIT + **cache static `ConcurrentHashMap` ไม่มีจุดล้าง** (ค่าค้างจน restart)
  - XML ส่วนใหญ่ใช้ `$VG.getString("KEY")` ← `WFManagerEJB.loadGlobalVariable()` โหลด GLOBAL ทุกแถว: key ซ้ำ → แถวท้ายชนะ (`getSystemParameter`: detailorderno น้อยสุดชนะ)
  - ความหมาย key ดูในบล็อกที่ใช้ (`setSTX_for_OB5`, `calculateItem*`, `checkNotCreateChild`)

**KEY แบบ literal ใน `jsrc/lib`** (GLOBAL เว้นแต่ระบุ; `MM*` = ผ่าน `getSystemParameterGobal`):
- `API_USERNAME_/API_PASSWORD_ADMIN_GOLDX` → APIRestfulConnector(RF); `API_USERNAME_/API_PASSWORD_KYC_TOKEN`, `HTTP_API_GET_KYC_TOKEN` → APIRestfulConnectorRF; `GOLDX_HTTP_API_TRADEX` → APIRestfulConnector(RF), KYCCorporation
- `AR2_SENDMAIL_AUTH_EMAIL`, `HTTP_API_RegisterCORPORATION_PROCESS`, `HTTP_API_O2O_Acewebservice`, `GOLDX_REGISTER_PROMOCODE/_BRANCH_O2O_ID/_DEPARTMENT_O2O_ID`, `GOLDX_STORAGELOCATION_B/_G/_H`, `GGW_GR_GoldAvailible_Goldtype965/_999`, `STANDARD_CURRENCY`, `GOLDX_PAYMENTMETHOD_REDUCE_/RECEIVEMETHOD_INCREASE_CASH_BALANCE`, `GOLDX_CUSTOMERTYPE_CREATE_USERADMIN`, `GOLDX_URL_WEBHOOK_COMPANY/_CUSTOMER/_NETTING/_SELLING` → KYCCorporation
- `BUSINESSPARTNER_MANY/_UNKNOWN`, `CREATE_PTX_BY_MATERIALITEM`, `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ`, `INPUT_/OUTPUT_TAX_TYPE`, `LOAD_STX_FILTER_BY_OUTLET`, `NAPP_AR7_FEE_CODE`, `PC_PR_MOVEMENTTYPE_GETPRICINGCONDITIONDATA`, `PERIODEND_CHECK_APSUBLEDGER/_ARSUBLEDGER/_ASSET/_COSTCENTER/_INVENTORY/_INVENTORY_GLACCOUNT/_PROFITCENTER/_SPECIALLEDGER` (F14_*) → CoreFunction
- `COMPANY_VAT_TYPE`, `CONSIGN_SETTLEMENT_BY`, `CREATE_STX_BY_MATERIALITEM` → CoreFunction, findSTXforOB5; `CALCULATE_COST` → ACFunction, CoreFunction, MM*; `CALCULATE_COST_BLOCK` → CoreFunction, MM*; `PERIODEND_CHECK_INVENTORY_STOCKSTATUS` → ACFunction, CoreFunction
- `CALCULATE_COST_BY_TXDATE`, `CHECKSTOCK_MICROSERVICE`, `GEN_MM_016_WIP_CALCULATE_COST_FG`, `STOCKTYPE_TRADING_NONSTOCK`, `STOCK_POSTDATE_<mt>/_DEFAUTL`, `USE_CHECK_STOCK`, `WIP_storagelocation_defect` → MM*; `COMPANYID_MICROSERVICE`, `HTTP_API_INVEN_STOCK`, `USE_TSO_ALLOCATE_INVEN_STOCK` → MMFunction; `MOVEMENTTYPE_GI_/GR_SKUITEM` → MMFunction + MM*
- `CONSIGNMENTGOLD_MATERIAL_REVENUE` → FIFunction (+ XML `GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT`); `EXCEPTION_MATERIALTYPE_/TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT` → CalculateFunction; `GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE`, `POST_GLTX_ALL_DOC`, `GEN_FI_CREATE_ALL_GLTX` → fi/ConditionList, general/ActionList; `GEN_MM_002_GI_TXDATE_BY_SOURCE` → SerialNumberFunction; `MOVEMENTTYPE_OB_SKUITEM` → GoldtradeFunction; `OB5_MOV_NOT_CN` → CheckFunction; `HTTP_API_AUTHEN` → MSFunction
- `OUTLET_DELIVER_VAT` (ADMIN) → GoldFunction + XML `GEN_POS_005_POSIV`; XML เท่านั้น: `GEN_MM_001_GR_TXDATE_CURRENT_BY_MOVEMENTYPE` (`GEN_PC_Create_GR_BY_IB`, รูป `(code)`), `POS_SHIFT_USED` (ADMIN, `GEN_SD_Update_POSDayend_undo`, `.toLowerCase().equals("y")`)

**KEY ที่พบใน JSP เท่านั้น**: ADDRESS_STANDARD_CODE, API_KEY_MONEYWALLET, AP_INIT_GROUP_REF_TO_MAT, AUTODATAINTERFACEBYDAYEND, BIRTHDATE_CREATE_TASK_*, DAY_BEFORE_NOTI_EXPIRED_BIRTHDATE, CASUAL_CUSTOMER, COMPANY_COUNTRY_EN, COMPANY_PREFIX_MICROSERVICE, CONSIGNMENTGOLD_MATERIAL(_FEE/_PENALTY)/_RECEIVEMETHOD, CREDITCARD_MATERIAL_FEE, DEALER_AUTOCREATE_AP_FROM_IB, DEALER_UPLOADVOT_GLACCOUNT_* (6), DEPOSIT_PAYING_PERCENT, DOCUMENTCATEGORY_NOT_CANCEL_GI/IB/OB, MOVEMENTTYPE_NOT_CANCEL_AP/AR/GI/GR/PV/RV, ENTER_PRODUCT_NAME_URSELF, ERP_SERVER_TRADER, ERP_USED_ACE_CRM, FRUGAL_* (4), GEN_FI_024_CREATE_GLTX_MOVEMENTTYPE_KEYGROUP, GEN_MM_002_GI_TXDATE_CURRENT_BY_MOVEMENTYPE, GEN_PC_005_/GEN_SD_002_Check_Outstanding, GOLDX_GOLD_* (2), GOLDX_OverdueOrder_* (2), GOLDX_STORAGELOCATION_C/D/Y/Z, HTTP_API_MKP_*, HTTP_API_NAPP_STOCK, MKP_IS_OWN_MKPSYSTEM, NIO, PAWNGOLD_REVENUE_*, USE_PAWNGOLD_REVENUE, POSGOLDPAWN_*_REFDOCNO, POS_CHECK_STOCK, POS_QUANTITY2_BY_WEIGHTMATERIAL, SALE_GOLD_WEIGHT, URL_API_COIN/TOPUP, URL_(IMAGE_)CampaignSocial_line, auto_apply_promotion_gold, group_interface_pos_sales_gold; UI/server: *GUISERVER*, SSOMAINSERVERCONTEXT, (USE_)REP_REPORT_SERVER*, LINKHELPERP, SHOW_USER_INFORM_LINK, SOFTWARE_LOGO*; ADMIN: GOLDSAVING_PRICE, WITHDRAW_PRICE, POINT_EXPIRE, MEMBERYTYPE_EXPIRE, POSIB_/POSOB_APPROVE_AMOUNT_OVER/_DIFF, POS_SELLPRICE_HEADER

### สำเนาโค้ดใน SystemCoreFunction / general.ActionList — `getSystemParameter`, `getWFBPFlowValue`
<sub>SystemCoreFunction.java:159, general/ActionList.java:307, :274</sub>

- `getSystemParameter(key)` ทั้ง 2 คลาส = SQL เดียวกับ `CoreFunction.getSystemParameter` (ชุด `GLOBAL`, ไม่เจอ/error → `""`). Key ที่ผู้เรียกใช้: JSP 11 ไฟล์ (SystemCoreFunction; เช่น `login/posguierror.jsp`, `WEB-INF/jsp/wfgui3/mainmenugui3.jsp`) → `ERPGUISERVERCOLORTHEME(2)`, `POSGUISERVERCOLORTHEME(2)`, `POSGUISERVERTHEMETEXT`, `SOFTWARE_LOGO(_WHITE)`, `LINKHELPERP`, `ERPGUISERVERCONTEXT`, `SSOMAINSERVERCONTEXT`, `CREDITCARD_MATERIAL_FEE`; Java `fi/ActionList`, `fi/ConditionList` (general) → `GEN_FI_CREATE_ALL_GLTX`, `POST_GLTX_ALL_DOC`, `GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE`
- `getWFBPFlowValue(bpname, actionkey, bdName, docstatus, movementType, collection_type)` = โค้ดเดียวกับ CoreFunction (`wfbpflowvalue` ตรงทุกคอลัมน์ → `flowvalue` แถวแรก/`""`). ผู้เรียกเฉพาะ: `sd/ActionList` 2 จุด `getWFBPFlowValue("GEN_SD_001","confirmSO", so_txtype, "active", so_mov, collection_type)` → สถานะ SO ใหม่: `active2` + มี PaymentItem.arap_status≠0 → `active2P`; `active2` + ผลรวม arap_status=0 → `successAR2P`; `active4` → `active4P`; `active1` ไม่มี PaymentItem → `active1P`, มี → `successAR1P` แล้วเรียก `changeStateWFDIList`

<a id="t04"></a>
## 4. ยกเลิก / ย้อนรายการ (cancel / undo / revert)

### `updateStatusConsigmentlogBySTM(String stmTxno)` — ยกเลิก consignment log ของใบ settlement
<sub>CoreFunction.java:4976</sub>

- **เรียกจาก**: `predefinemapping/updateStatusConsigmentlogBySTM.xml` (ฟิลด์ `remark`)
- **ขั้นตอน**: `UPDATE consigmentlog SET status='cancel' WHERE settlement_txno='<stmTxno>'` (ผ่าน `querydata` → `executeUpdate`); คืน `""` เสมอ

### `undoStatusPOSDayend(String txno)` — ปลด `dayend_status` ของเอกสารใน day-end ที่ undo
<sub>CoreFunction.java:8105</sub>

- **เรียกจาก**: `predefinemapping/undoposdayend_update_dayend_status.xml` (`remark = $M.remark + undoStatusPOSDayend($M.txNo)`)
- **ขั้นตอน/สูตร**: UPDATE 4 ครั้ง (ไม่มี transaction รวม):
  ```sql
  update posdayendposdayend a inner join posdayendposdayendpaymentitem b on a.id=b.posdayendid
    inner join posoutbounddeliveryposoutbounddelivery c
      on (b.flow_refdoctype='POSOB' or b.flow_refdoctype='POSOB5') and b.flow_refdocno=c.txno
  set c.dayend_status='N' where a.txno=:txno;
  -- 2) paymentitem → posinbounddeliveryposinbounddelivery (POSIB/POSIB5)
  -- 3) posdayendposdayendreturnpaymentitem → outbounddeliveryoutbounddelivery (OB/OB5)
  -- 4) paymentitem → saleordersaleorder (SO)
  ```
  คืน `"#undo_success"`; exception → `"#undo_not_success"` (ชุดที่รันแล้วไม่ย้อน)

### `undoPOSDayend_shift(String txno)` — ล้างข้อมูลปิดกะที่ผูก day-end
<sub>CoreFunction.java:9634</sub>

- **เรียกจาก**: `predefinemapping/undoposdayend_shift.xml`
- **ขั้นตอน/สูตร**: `update pos_dayend_shift a inner join posdayendposdayend b on a.dayend_txno=b.txno set a.dayend_txno='', a.employee_dayend_code='', a.receive_cash=0, a.pay_cash=0, a.return_cash=0, a.remain_cash=0, a.dayend_time='0000-00-00 00:00:00' where b.txno=:txno` → `"#undo_shift_success"` / `"#undo_shift_not_success"`

### `undoCampaignSocial(Model sourceMD)` — ยกเลิกคิวส่งแคมเปญที่ยังไม่ส่ง
<sub>CoreFunction.java:9893</sub>

- **เรียกจาก**: `predefinemapping/AD_009_CampaignSocial_P_002_cancelSocial.xml` (คืน `""` เสมอ)
- **ขั้นตอน/สูตร**: `UPDATE temp_api_campaign_{email,line,sms} SET send_status='C' WHERE txno=':txNo' and send_status='N'`

<a id="t05"></a>
## 5. สร้าง/คัดลอกเอกสารปลายทาง (generate models)

### `getPTXModels(Model)` / `getPTXModels_PV(Model)` / `getPTXModels(Model sourceMD, String invoiceItemName, String materialItemName)` — สร้าง PTX จาก AP/PV
<sub>CoreFunction.java:3270, 3291, 3296</sub>

- **จุดประสงค์**: 1 แถว `InvoiceItem` = PTX 1 ใบ; `MaterialItem` ของแต่ละใบ = แถวสินค้าที่ถูกปัน FIFO ด้วย `proRate`
- **เรียกจาก**: `GEN_PC_Create_PTX_BY_AP.xml` (`getPTXModels($M)`), `F_31_02_08_Create_PTX_From_STM.xml` (`($M,"APInvoiceItem","APItem")`), `GEN_PC_Create_PTX_BY_PV.xml` (`_PV`)
- **Overloads**: 1-arg: txType อยู่ใน `CREATE_PTX_BY_MATERIALITEM` (คั่น `,`) → item `MaterialItem` ไม่เช่นนั้น `ReferenceItem`; `_PV` ใช้ `MaterialItem` เสมอ; ทั้งคู่ `set_invoice=="N"` → 3-arg กับ `"InvoiceItem"` ไม่เช่นนั้น → `getPTXModels_ByManageInvoiceItem`
- **ขั้นตอน/สูตร (3-arg)**:
  1. ค่าปรับมือ: AP3 → `manual_adjust_before_vat`, `manual_adjust_vat`, `manual_adjust_after_vat`; PV → `adjust_before_vat`, `positive_adjust_vat − negative_adjust_vat`, `adjust_after_vat`
  2. PV: `materialMS` = แถว `is_vat` ไม่ใช่ Y/D; `dep_materialMS` = แถว `is_vat=="D"`
  3. ค่าปรับ≠0 → **บวกเข้าแถวสุดท้าย** (`netamount_before_vat`, `vat_amount`, `netamount_after_vat`)
  4. ทุกแถว `used_amount=0, used_vat=0, remain_amount=netamount_before_vat, remain_vat=vat_amount`; txType ขึ้นต้น AP และ `vat_type==1` → `remain_amount=netamount_after_vat`
  5. AP\*: ต่อใบกำกับตามลำดับ `amount = netamount_before_vat` (vat_type 1 → after_vat), `APTxNo=txNo`, `materialMS = proRate(materialMS,"status",amount,vat_amount,false,"")`; เก็บแถว `used_amount!=0` หรือ (`header.amount==0` และ `used_amount==0`) + set `departmentCode` ของใบ → `invoice.MaterialItem`
  6. PV: amount = before_vat เสมอ; `taxinvoice_type=="deposit"` และมี dep → `movementtypeCode="PV-05"` ปันบน dep; ไม่เช่นนั้นใช้ movementtypeCode หัว ปันบน `materialMS`
  7. proRate ตัดแถว status "0" ทิ้ง → แถวที่ใช้ครบไม่ไปใบถัดไป (FIFO ข้ามใบ)
- **กรณีพิเศษ**: txType ไม่ขึ้นต้น AP และไม่ใช่ PV → คืน Models **ว่าง**; `set_invoice`/`is_vat`/`taxinvoice_type` null → NPE; ไม่ปัดเศษ

### `getPTXModels_ByManageInvoiceItem(Model sourceMD, String invoiceItemName, String getItemName)` — PTX ตามตารางจับคู่ ManageInvoiceItem
<sub>CoreFunction.java:3467</sub>

- **เรียกจาก**: Java: `getPTXModels(Model)`, `getPTXModels_PV(Model)` (เมื่อ `set_invoice != "N"`)
- **ขั้นตอน/สูตร**:
  1. บวกค่าปรับมือเข้าแถวสุดท้ายเหมือนข้างบน **แต่ list นั้นไม่ถูกใช้ต่อ → ไม่มีผล**
  2. ต่อใบกำกับ: `APTxNo`, `APset_invoice`; txType ไม่ขึ้นต้น AP → `movementtypeCode = taxinvoice_type=="deposit" ? "PV-05" : หัว`
  3. clone item list ใหม่, วน `ManageInvoiceItem` **จากท้ายขึ้นต้น**: `taxinvoice_txno` ตรง → item แรกที่ `detailOrderNo==material_orderno` → `departmentCode`, `used_amount=netamount_after_vat`, `used_vat=vat_amount`, `used_before=netamount_before_vat` (ของ manage) → add แล้วลบแถว manage
- **กรณีพิเศษ**: `used_amount` ที่นี่ = ยอดรวม VAT (ต่างจาก getPTXModels); ลำดับ MaterialItem กลับด้าน

### `setSTX_for_OB5($F, txNo)` → `loadStx_for_ob5` → `loadrefstx` — จับคู่บรรทัด OB5 (ลดหนี้/รับคืน) กับใบกำกับขายที่ยังเหลือยอด แล้วแตกบรรทัด
<sub>CoreFunction.java:5011, 5379, 5063</sub>

- **เรียกจาก**: `predefinemapping/GEN_SD_006_Update_getCN_newSTX.xml` (`.getProperty("obref")` → ReferenceTaxInvoiceItem, `"obitem"` → MaterialItem), `UPDATE_OB5_FOR_TSR2.xml`; สำเนาเก่า (ไม่กรอง outlet) ใน `findSTXforOB5`, `UtilFunction1`
- **ขั้นตอน/สูตร**:
  1. group `MaterialItem` ตาม material+storage+batch+serial (sum qty) → ต่อแถว `loadStx_for_ob5` สะสม `h_stx[material ของ STX]` → `loadrefstx` → `{obitem, obref}`
  2. โหมด: OB-06/-1 → `AR3`, OB-07/-1 → `AR4`; txtype ∈ `CREATE_STX_BY_MATERIALITEM` → ตาม `CONSIGN_SETTLEMENT_BY` (`materialgroup`/`materialsubGroup` = จับด้วย `MAINMATERIALID` ของกลุ่ม) ไม่งั้นรายสินค้า
  3. query (ย่อ):
     ```sql
     SELECT a.txno, b.detailorderno, b.quantity, b.order_unitCode, b.price_per_unit, b.discount_value, b.vat_value, b.vat_rate,
       b.tax_netamount_after_vat, ROUND(b.tax_netamount_after_vat-(b.cn_amount+b.reserve_amount+b.check_used_amount),5) balance,
       (b.PREVIOUS_DISCOUNT_VALUE_PER_UNIT+b.EXTRA_DISCOUNT_PER_UNIT) previous_discount,
       CASE WHEN b.settle_unit=0 THEN 1 WHEN b.quantity-b.settle_unit>0 THEN 2 ELSE 3 END f_order, …
     FROM salestaxinvoicesalestaxinvoice a LEFT JOIN …materialitem b ON a.id=b.salestaxinvoiceid
       LEFT JOIN movementtypemovementtype(settleruleitem) c/d ON c.code='<OB mt>'
     WHERE a.movementtypeCode IN ('STX-01','STX-09','STX-11')   -- OB-06*; อื่น STX-02/10/12
       [AND a.outletCode='<OB outlet>']                          -- LOAD_STX_FILTER_BY_OUTLET='Y'
       AND a.vat_type=<OB> AND a.txdate<='<OB txdate>' AND (check_used+cn+reserve)<=tax_netamount_after_vat AND cn_status=1
       AND a.status NOT IN ('new','wait2','activeTS','activeS','cancel') [AND a.taxinvoice_customerCode='<OB vat_bp>']
       AND a.txtype=d.txtype_settle AND a.movementtypecode=d.movementtype_settlecode AND b.materialcode IN (<mat>)
     ORDER BY f_order, a.txno, b.detailorderno
     ```
  4. `loadrefstx` ต่อบรรทัด OB (`remain = qty`) ไล่ STX: `p = round(tax_after/qtySTX,5)`; `used = ceil((tax_after−balance)/p)`; `avail = qtySTX − used`; ข้ามถ้า `avail<1`/หน่วยต่าง; `qty = min(remain, avail)`; `amount = price×qty`; ส่วนลด `%` → `pct%×amount`, บาท → ค่าเต็ม (×qty/qtySTX ถ้า qty<qtySTX); `prev = previous_discount×qtySTX` (×qty/qtySTX เช่นกัน); `base = amount−disc−prev`; VAT (`vat_value` ว่าง → `vat_rate%`): `COMPANY_VAT_TYPE=1` → `before = base×100/(100+r)`, `vat = base×r/(100+r)` (บาท: `vat=v`, `before=base−v`); `=0` → vat 0; อื่น → `vat = base×r%` หรือ `v`; `after = before+vat`; ไม่ปัด
  5. บรรทัดแตก (clone OB): `detailorderno = ref_orderkey = 100,200,…`, `quantity=qty`, ยอดข้างบน, `extra_discount_amount=0`, `prevoius_discount_amount=prev`, `handling_quantity = F15_01_convertUnit(qty→baseunit)`, tag/reference price/batch/serial จาก STX. แถว ref: `flow_refdoctype/flow_refdocno/taxinvoice_txno` = STX, `refdetailorderno`, `cn_balance=balance`, `settlement_status=1`, `cn_used_amount/_status` = `balance/"0"` ถ้า after≥balance ไม่งั้น `after/"1"`; `cn_qty/_status` = `avail/"0"` ถ้า qty≥avail ไม่งั้น `qty/"1"`
  6. STX ไม่พอ → clone `quantity = ที่เหลือ` (**ยอดเงินไม่คำนวณใหม่**); ไม่ได้ ref เลย → `obitem` = บรรทัดที่ group แล้ว
- **บั๊ก/กรณีพิเศษ**: ยอด STX **ไม่ถูกหักระหว่างบรรทัด OB ในรอบเดียว** → สองบรรทัดอ้าง STX บรรทัดเดียวซ้อนได้ (ไปกันตอนยืนยันด้วย `checkCN_condition_OB5`); dedupe `h_stx` ไม่ได้ผล; `previous_discount_value_per_unit = previous_discount×qtySTX/qty` ไม่เฉลี่ย (น่าจะผิดเมื่อ qty<qtySTX); โหมดกลุ่ม key `h_stx` = material STX แต่ค้นด้วย main material → จับได้เฉพาะ STX ที่ขายด้วยรหัส main material; query error ถูกกลืน

### `findDetailordernoMaterialForReferenceItem(Models _sourceMS, Models _destMS, String groupByFieldList)` — หา detailorderno ของ MaterialItem ให้ ReferenceItem
<sub>CoreFunction.java:6683</sub>

- **เรียกจาก**: JSP upload FI 6 ไฟล์ (`fi_upload/upload_ap.jsp`, `upload_ar.jsp`…) — `(matMS, refMS, "price_per_unit,order_unitCode,vat_value")`
- **ขั้นตอน**: key = `materialcode,` + ค่าฟิลด์ (`%` ถูกตัด → double, ว่าง → 0); dest ใช้ main material (materialsubgroup ถ้า `CONSIGN_SETTLEMENT_BY='materialsubGroup'` ไม่งั้น materialgroup) เฉพาะ `flow_refdoctype` ∈ {IB, OB, DC2, STM, upload}; ต่อ dest ไล่ source จากท้าย → key ตรงตัวแรก → `dest.returnvalues = source.detailorderno`; dest นอก 5 ประเภท → ลบ source ที่ใช้แล้ว (1:1)
- **กรณีพิเศษ**: `"10%"` กับ `"10"` key เท่ากัน

`Models.groupBy(keys, sumList)`: หัวกลุ่ม = แถวแรก; sumList ไม่ว่าง → บวกเฉพาะฟิลด์นั้น; ว่าง → บวกทุก Double + ต่อ String ด้วย `,`; ลำดับกลุ่มไม่แน่นอน (HashMap)

### `createRVfromAR5(String txtype, Model arapMD)` — สร้าง RV ตัดหนี้ AR3/AR4 ด้วยยอดลดหนี้ของ AR5
<sub>CoreFunction.java:8202</sub>

- **เรียกจาก**: `predefinemapping/GEN_FI_P_AR5_CREATE_RV.xml` (`createRVfromAR5($M.{"txType"}, $M)`); เปิดโดย `GEN_FI_M_AR5_CREATE_RV.xml`
- **Input**: `txtype` (ทำงานจริงเฉพาะ `"AR5"` — ฝั่ง AP ได้ SQL ว่าง), `txNo`, `deduct_type`, item `ReferenceTaxinvoiceItem` (`flow_refdocno`=STX, `refdetailorderno`, `cn_used_amount`, `ref_orderkey`)
- **ขั้นตอน/สูตร**:
  1. `g = ReferenceTaxinvoiceItem.groupBy("flow_refdocno")`; ต่อ STX หา payer: `select a.payer_businesspartnercode from arar a left join salestaxinvoicesalestaxinvoice b on a.txno=b.flow_refdocno where b.txno=':stx' limit 1` → รายชื่อ payer ไม่ซ้ำ (`all` ข้าม null); sort g ตาม `FLOW_REFDOCNO, PAYEEPAYER`
  2. `deduct_type`: `all` → ทำ; `full` → ทำ**เฉพาะเมื่อมี STX 1 ใบพอดี** (>1 ใบ → ไม่สร้าง RV); อื่น → list ว่าง
  3. ต่อ payer → RV 1 หัว; ต่อ STX ของ payer รัน Q-AR34 (หัวข้อ 2) โดย join `c … and c.txno=':stx'`, select `e.document_categoryCode, e.movementtypeCode, g.arid as id, g.netamount_before_vat, g.vat_value, g.vat_amount, g.netamount_after_vat, (g.netamount_after_vat-g.pay_amount) as unpaid_amount, e.txtype, e.txno, g.detailorderno, e.vat_type, e.vat_businesspartner_…, g.materialcode, …, sum(b.cn_used_amount) as cn_used_amount, group_concat(b.ref_orderkey) as ref_orderkey`
     - หัว: `txType/txNo/movementtypeCode/document_categoryCode` ของ AR3/AR4, `payer_businesspartnerCode` — **`c_header` ไม่เคยเพิ่ม → ตั้งทุกแถว แถวสุดท้ายชนะ**
     - MaterialItem: `pay_amount = min(unpaid_amount, cn_used_amount)`; `flow_refdoctype/no/detailorderno` = e.txtype/e.txno/g.detailorderno; `is_vat = e.movementtypecode` (ตามโค้ด); ที่เหลือคัดลอก
     - เก็บ `{ref_orderkey, pay_amount}` (รีเซ็ตต่อ STX)
     - **`update ararmaterialitem set status='2' where arid=:g.arid and detailorderno=:g.detailorderno` ทันที (ก่อน RV ถูกบันทึก)**
  4. ถ้า STX ได้ ≥1 แถว (`arap_id`, txType3/txNo3 = ของแถวสุดท้าย):
     - `update arar set internal_refdoctype='auto_rv' where txno=':AR5'`
     - **CreditNoteItem**: `select if(a.taxinvoice_txno='',a.txno,a.taxinvoice_txno) …, a.txno, b.detailorderno, b.tax_netamount_before_vat, b.tax_vat_amount, (b.tax_netamount_after_vat-b.settlement_amount) as settle, b.vat_rate, b.flow_refdocno, g1.ref_orderkey … from salestaxinvoicesalestaxinvoice a left join …materialitem b on a.id=b.salestaxinvoiceid left join arar z on a.flow_refdocno=z.txno left join ararreferenceitem z1 … left join ararmaterialitem g … left join ararreferencetaxinvoiceitem g1 on z.id=g1.arid and g1.ref_orderkey=g.ref_orderkey where a.flow_refdocno=':AR5' order by b.detailorderno` → หา entry แรกที่ **`entry.ref_orderkey.indexOf(g1.ref_orderkey) != -1`** (สตริงย่อย: `"1"` match `"11,12"`) → `settle = min(settle, entry.pay_amount)`, `entry.pay_amount −= settle`; แถว CN: `netamount_after_vat = settle`, `remain_amount = settle เดิม`, `creditnote_txno/txdate`, `flow_ref*` = STX ของ AR5, `parent_ref*` = b.flow_ref*
     - **DepositItem** ← `arardeposititem where arid=:arap_id`; **ReferenceTaxInvoiceItem** ← `ararinvoiceitem` (`unpaid_amount = netamount_after_vat−pay_amount`, `flow_ref*` = AR3/AR4, `parent_ref*` = flow_ref* ของแถว); **PrepaidItem** ← `ararprepaiditem` (`netamount_after_vat = txType3=="AR7" ? ค่าเดิม : 0`)
  5. หัวที่มี MaterialItem → ใส่ 5 item; CreditNoteItem `groupBy("flow_refdocno,flow_refdetailorderno")` (บวก `vat_rate` ด้วย). ไม่ปัดเศษ
- **map หัว RV**: `txType="RV"`, `flow_ref*` = AR3/AR4 ที่คืน, `external_refdoctype` = txNo AR5, `movementtypeCode = getMovementTypeTo(txType,"RV",…)`, `init_type="Y"`
- **กรณีพิเศษ**: หลาย AR ต่อ STX → Deposit/RefTax/Prepaid มาจาก AR สุดท้ายเท่านั้น; หลาย STX อ้าง AR เดียว → item ซ้ำ; RV ล้มหลัง UPDATE → แถวค้าง status 2

### `getSTXModels_RV(Model sourceMD)` — แตก RV เป็น STX ตามคู่ค้าภาษี
<sub>CoreFunction.java:7754</sub>

- **เรียกจาก**: `predefinemapping/GEN_PC_Create_STX_BY_RV.xml` (Model ที่คืน 1 ตัว = STX 1 หัว)
- **ขั้นตอน/สูตร**:
  1. `stx_type != "businesspartner"` → คืน MaterialItem ของ RV ตรงๆ
  2. ลบแถว `pay_amount==0` หรือ `is_vat=="Y"`; `groupBy("vat_businesspartnerCode,vat_type,is_vat", "netamount_before_vat,vat_amount,netamount_after_vat")`; `Σvat_type ≤ 0` → คืน MaterialItem **เดิม (ไม่กรอง)**
  3. ต่อกลุ่ม (ข้ามกลุ่ม `vat_type==0`): หัว `movementtypeCode = is_vat=="D" ? "RV-05" : ของ RV`; แถว: `quantity=1`, `price_per_unit = amount = vat_base` = after_vat (vat_type 1) / before_vat (อื่น); ส่วนลด 0; `tax_netamount_before_vat = pay_amount/(1 + vat_amount/netamount_before_vat)`, `tax_vat_amount = pay_amount − round(tax_before,5)`, `tax_netamount_after_vat = pay_amount`, `vat_rate = vat_amount*100/netamount_before_vat`
- **กรณีพิเศษ**: before_vat=0 → Infinity/NaN

### `getSTXModels_createDC(Model sourceMD)` — doccontrol undo GLTX ของ STX ใน ATX
<sub>CoreFunction.java:9310</sub>

- **เรียกจาก**: `predefinemapping/GEN_AC_ATX_Create_DC_UNDO_GLTX_STX.xml` (DC `movementtypeCode="DC-01"`, flow `STX`, parent `ATX`)
- **ขั้นตอน/สูตร**: ต่อ `OutputTaxItem`: `checkGL_STX(flow_refdocno)` → เพิ่ม `{flow_refdocno: STX, parent_refdocno: ATX txNo}`

### `getPVModels_createAP7` / `getRVModels_createAR7(Model sourceMD)` — ตั้งหนี้ AP7/AR7 จาก PaymentItem ของ PV/RV
<sub>CoreFunction.java:9366 / 9500</sub>

- **เรียกจาก**: `predefinemapping/GEN_FI_P_CreateAP7_APU_FromPV.xml` / `GEN_FI_P_CreateAR7_ARU_FromRV.xml` (`txDate = paymedium_date`)
- **ขั้นตอน/สูตร**:
  1. ลบ PaymentItem ที่ช่องทางไม่ผูก subledger release: `select b.glaccountcode from paymentmethodpaymentmethod a inner join apsubledgerapsubledgerglaccountitem b on b.glaccountcode=a.glaccountcode left join apsubledgerapsubledger c on c.id=b.apsubledgerid where c.usagestatus='release' and a.code=':code'` (RV: receivemethod/arsubledger)
  2. `groupBy("<paymentmethodCode|receivemethodCode>,payeeCode,paymedium_date", "medium_amount")` → 1 กลุ่ม = 1 เอกสาร; หัว: `flow_ref*` = PV/RV, `refDocNo`, `branchCode`, PV `departmentCode` / RV `businessplaceCode=""`, `vendorCode` = payee (ว่าง → `"000"`); `materialCode` ← `paymentmethodpaymentmethod.materialcode` (ไม่พบ → ค่าของกลุ่มก่อน)
  3. รายการ = **แถวที่ payeeCode ตรงอย่างเดียว (ไม่เทียบช่องทาง/วันที่ → ซ้ำข้ามใบได้)**: `detailOrderNo` 100,101…; `quantity=1`, `amount = price_per_unit = medium_amount`; `vat_rate`,`order_unitCode` ← `select b.vat_rate, a.baseunitcode from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupcode=b.code where a.code=:mat`
     **สูตร VAT-3 ทาง** (ไม่ปัด): `vat_type=2` → before=amt, vat=amt×rate×0.01, after=amt+vat; `=1` → after=amt, vat=amt×rate/(100+rate), before=amt−vat; อื่น → vat=0. `vat_type = parseInt(getSystemParameter("INPUT_TAX_TYPE"|"OUTPUT_TAX_TYPE"))`; ฟิลด์ส่วนลดทั้งหมด = 0; `vat_value = rate==0 ? "0" : rate+"%"`
  4. `MaterialItem` = `ReferenceItem` (list เดียวกัน)
- **System parameter**: `INPUT_TAX_TYPE`, `OUTPUT_TAX_TYPE`

### `createAP_fromRVitem` / `createAR_fromPVitem(Model sourceMD)` — AP7 จากรายการ RV / AR7 จากรายการ PV
<sub>CoreFunction.java:9951 / 10056</sub>

- **เรียกจาก**: `predefinemapping/GEN_FI_P_Create_AP7_BY_RV.xml` (movementtype `$VG GEN_FI_RV_MOVEMENTTYPE_AUTO_AP` หรือ `"AP-03"`) / `GEN_FI_P_Create_AR7_BY_PV.xml`
- **ขั้นตอน/สูตร**: ลบแถว `pay_amount==0` หรือ `auto_ap=="N"` (`auto_ar`); `groupBy("vat_type,businesspartnerCode","pay_amount")` → หัว: flow_ref = ต้นทาง, `businessplaceCode=""`, `vendorCode = businesspartnerCode`, `vat_type`; รายการตรงกลุ่ม: `detailOrderNo = n×100`, `flow_refdetailorderno` = เดิม, `amount = pay_amount`, ยอดตาม **สูตร VAT-3 ทาง** ด้วย vat_type ของกลุ่ม; ไม่มี ReferenceItem. ไม่มีฟิลด์ auto_* → NPE

### `getWIPModels_createIB` / `_createAP7` / `_createGI34` / `_createGR35 (Model sourceMD, String ItemName)` — เอกสารจ้างทำภายนอกจาก WIP
<sub>CoreFunction.java:8800 / 8882 / 8959 / 9032</sub>

- **เรียกจาก** (`predefinemapping/`): `GEN_MM_CreateIB_Outsource.xml`, `GEN_MM_CreateAP7_Outsource.xml` (AP-03), `GEN_MM_CREATE_GI2_By_WIP_IBItem.xml` (GI movementtype `$VG MOVEMENTTYPE_WIP_CREATE_GI2`), `GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem.xml` (GR-35); ทั้งหมด flow `WIP2`
- **ขั้นตอนร่วม**: ลบแถว `flow_refdocno != ""` → groupBy → เฉพาะ WIP `txType` ขึ้นต้น `"WIP"` → หัว `txNo`, `refDocNo` (+`branchCode`,`departmentCode` ยกเว้น IB) → MaterialItem คัดลอกฟิลด์ชื่อเดียวกัน

| เมธอด | groupBy | เลือกรายการ | ค่าพิเศษ |
|---|---|---|---|
| IB | `vendorCode,storagelocationCode` (sum amount+3 ยอด VAT) | vendor\|storage ตรง (vendor ว่าง=`"000"`) | — |
| AP7 | เหมือน IB | **vendor อย่างเดียว** → หลาย storage = รายการซ้ำ | — |
| GI34 | `storagelocationCode` | **ทุกแถว (ไม่กรอง)** | `cost_amount = netamount_before_vat`, `cost_per_unit = round(before_vat/quantity,5)` |
| GR35 | `storagelocationCode` (บวกทุก Double) | **ทุกแถว** | หัว `businesspartnerCode = vat_businesspartnerCode = "S000"`, `employeeCode = createbyCode` |

### `setPVInvoiceItem(Models aSourceMS)` — แถว InvoiceItem (ใบกำกับภาษีซื้อรอรับ) ของ PV
<sub>CoreFunction.java:9223</sub>

- **เรียกจาก**: `predefinemapping/GEN_FI_INITIAL_PV_InvoiceItem.xml`, `QPV_P_008_Initial_PV_InvoiceItem.xml` (`→ InvoiceItem`)
- **ขั้นตอน/สูตร**:
  1. `groupBy("flow_refdocno","netamount_before_vat,vat_amount,unpaid_amount,netamount_after_vat")`; ต้องมี **1 กลุ่มพอดี** ไม่งั้น Model ว่าง
  2. `is_vat`: `"Y"` → ว่าง; `"N"` → `taxinvoice_type="service"`; อื่น → `"deposit"`
  3. จ่ายเต็ม (`Σunpaid == Σafter_vat`) → ยอดรวมกลุ่ม; บางส่วน → `vat = Σunpaid(แถว vat_amount≠0) × 7/107` (**7% hard-code**), `after = Σunpaid`, `before = after − vat`
  4. คืน Model: `detailOrderNo=100`, `taxinvoice_vendorCode = vat_businesspartnerCode`, `claim_vat = vat`, `status="1"`, `customerCode="S000"`, `customer_vatbranchCode="00000"`, `itemcategoryCode="IC_017"`, `taxid` ← `businesspartnerbusinesspartner.taxid`
- **กรณีพิเศษ**: exception กลืน

### `orderItemByKeyFlowrefdocno(Models aSourceMS)` — เรียงรายการก่อน map
<sub>CoreFunction.java:8091</sub>

- **เรียกจาก**: 7 ไฟล์ เช่น `predefinemapping/GEN_FI_P_orderMaterialItem.xml`, `GEN_FI_P_RV_orderMaterialItem.xml`, `QPV_P_006_Initial_PV_orderMaterialItem.xml`
- **ขั้นตอน/สูตร**: clone แล้ว sort `FLOW_REFDOCTYPE`, `IS_VAT` น้อย→มาก

<a id="t06"></a>
## 6. ปันส่วน / FIFO / รวมยอด

`Models.groupBy(keys, sumFields)`: คีย์ = `String.valueOf(field)` ต่อด้วย `|`; แถวแรกเป็นฐาน; field ใน sumFields: `Double` → บวก, `String` → ต่อค่าไม่ซ้ำด้วย `,`, ชนิดอื่น/field อื่น → ค่าแถวแรก; ลำดับผล = HashMap (ไม่รับประกัน)

### `sumGroupByMainMaterial(String groupByFieldList, String sumFieldList, Models _sourceMS)` — รวมรายการตามรหัสสินค้าหลัก
<sub>CoreFunction.java:2981</sub>

- **เรียกจาก**: 8 ไฟล์ / 18 จุด — `predefinemapping/F_32_02_15_Create_AR_By_OB_List.xml`, `F_32_02_15_Create_AR5_By_OB5_List.xml`, `F_32_01_08_Update_AR_Reference_to_Material.xml`, `GEN_PC_P_AP_01_Reference_to_Material.xml`
- **Input**: `("price_per_unit,order_unitCode,discount_value,vat_value", "quantity,amount,netamount_before_vat,vat_amount,netamount_after_vat", $MITEM.getREDModels("ToarmaterialItem"))`; แถวต้องมี `quantity`, `st_cost_per_unit`, `ma_cost_per_unit`, `cost_per_unit`, `materialcode`
- **ขั้นตอน/สูตร**: deep-clone (null/ว่าง → Models ว่าง); ต่อแถว `st_cost=st_cost_per_unit×quantity`, `ma_cost=ma_cost_per_unit×quantity`, `cost=cost_per_unit×quantity`, `mainmaterialcode=getMainMaterialCode(materialcode)`; คืน `groupBy(keys + ",mainmaterialcode", sums + ",st_cost,ma_cost,cost")`
- **กรณีพิเศษ**: บวกได้เฉพาะค่า `Double`; `materialCode`, `detailOrderNo`, `*_per_unit` = ค่าแถวแรก (ไม่คำนวณใหม่); หา main ไม่เจอ → `""` รวมกลุ่มเดียวกันถ้าคีย์อื่นตรง

### `getMainMaterialCode(String materialCode)` — รหัสสินค้าหลัก
<sub>CoreFunction.java:3010</sub>

- **เรียกจาก**: Java: `sumGroupByMainMaterial`, `loadrefstx` (:5111), `findSTXforOB5` (:269)
- **ขั้นตอน/สูตร**: `CONSIGN_SETTLEMENT_BY=="materialsubGroup"` → `b`=`materialsubgroupmaterialsubgroup ON a.materialsubgroupid=b.id` ไม่เช่นนั้น `materialgroupmaterialgroup ON a.materialgroupid=b.id`:
  `SELECT a.code, IF(b.mainmaterialcode IS NULL OR b.mainmaterialcode='', a.code, b.mainmaterialcode) AS mainmaterialcode FROM materialmaterial a LEFT JOIN b ON … <mf b> WHERE a.code=:mat <mf a>` → แถวแรก; ไม่พบ/exception → `""`
- **System parameter**: `CONSIGN_SETTLEMENT_BY` (`CREATE_STX_BY_MATERIALITEM` อ่านแต่ไม่ใช้)

### `generalProrateFIFO(Models sourceMS, String fieldList, double amount, boolean returnAll, String fieldListNotZero[, boolean revertFIFO])` — ตัดยอดแบบ FIFO
<sub>CoreFunction.java:3046 (5-arg :3042 = revert false; `generalProrate` :3038 = alias)</sub>

- **เรียกจาก**: 44 ไฟล์ — `predefinemapping/F_31_02_03_Update_settle_PTX_from_RV.xml` (+`_UNDO`), `F_31_02_05_RV_Update_PayAmount_PTX.xml` (+`_UNDO`), `F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX.xml`; Java: `generalFIFOByKey`
- **Input**: `fieldList = "<orderAmt>,<prevAmt>,<status>"` (ไม่ครบ 3 → Models ว่าง); `returnAll` true = ทุกแถว / false = เฉพาะ status≠"0"; `fieldListNotZero` = แถวที่ field ใด = 0 ถูกตัดจากผล
  - confirm (22 จุด): `(MaterialItem, "tax_netamount_after_vat,settlement_amount,settlement_status", GETSUMVALUE(<เอกสารปัจจุบัน>,"pay_amount"), false, "")`
  - UNDO (10 จุด): `(MaterialItem, "settlement_amount,\"\",settlement_status", GETSUMVALUE(...), true, "", true)` — prevAmt = field `""` ไม่มีจริง (=0) ⇒ ยอดย้อนได้ต่อแถว = ยอดที่ settle แล้ว
- **ขั้นตอน/สูตร**:
  1. `sign = revertFIFO ? −1 : +1`; คัดกรองตามลำดับเดิม (clone)
  2. วนแถว **ขณะ `amount > 0`** ข้าม status "0" (เว้น returnAll): `remain = orderAmt − prevAmt`
     - `remain <= 0` → ไม่แตะ (ไม่มี `used_amount`)
     - `amount >= remain` → `used_amount = remain×sign`, `prevAmt += remain×sign`, `remain_amount=0`, `status=0`, `amount −= remain`
     - ไม่เช่นนั้น → `used_amount = amount×sign`, `prevAmt += amount×sign`, `status=1`, `amount=0`
  3. คืนทุกแถวที่คัดไว้
- **ปัดเศษ**: ไม่มี (double); แถวสุดท้ายที่ตัดบางส่วนรับยอดที่เหลือ; **ยอดเกินผลรวม remain ถูกทิ้งเงียบๆ**
- **การใช้ผล**: mapping จับคู่ `detailOrderNo` แล้ว `settlement_amount = DEST.settlement_amount + ITEM.used_amount`, status ใหม่ `= (settlement_amount+used_amount) >= tax_netamount_after_vat ? 0 : 1` (ไม่ใช้ status จาก FIFO)
- **ตัวอย่าง**: L1 ยอด 1,070 จ่ายแล้ว 500, L2 1,070/0, L3 535/0; amount 1,200 → L1 used 570 (status 0) → L2 used 630 (status 1) → หยุด, L3 used 0. UNDO 1,200 ทีหลัง: L1 used −1,070 → L2 used −130 ⇒ L1=0, L2=500 — ยอดรวมถูก แต่**ไม่คืนสภาพรายแถวเดิม** (L1=500, L2=0) เพราะย้อนจากแถวแรก ไม่ใช่ LIFO
- **กรณีพิเศษ**: เทียบ status เป็น string `"0"` (Double `"0.0"` = ยังไม่ปิด); status null → NPE แม้ returnAll

### `generalProrateFIFOByKey(Models aSourceMS, Models aDestMS, String fieldList, String fieldKey, boolean retrunAll, String fieldListNotZero)` → `generalFIFOByKey` — FIFO แยกตามคีย์
<sub>CoreFunction.java:3698, 3702 (+ `getSumValue` :3678)</sub>

- **เรียกจาก**: 5 ไฟล์ — `predefinemapping/F_31_01_01_Update_FIFO_AP5.xml`, `F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM.xml`, `GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV.xml`, `..._RV.xml`
- **Input**: `fieldKey = "<keySource>,<keyDest>,<amountField>"`, เช่น `(MaterialItem, ReferenceTaxInvoiceItem, "unpaid_amount,pay_amount,pay_status", "flow_refdocno,flow_refdocno,pay_amount", false, "")`
- **ขั้นตอน/สูตร**: ต่อคีย์ของ `source.groupBy(keySource)`: `amt = Σ parseDouble(String.valueOf(source.findAll(keySource,key)[amountField]))` (parse ไม่ได้ = 0) → `generalProrateFIFO(dest.findAll(keyDest,key), fieldList, amt, retrunAll, notZero, false)` ต่อท้ายผล; exception → คืนเท่าที่ได้
- **กรณีพิเศษ**: แถว dest ที่คีย์ไม่ตรง source **ไม่อยู่ในผล**; ⚠️ `F_31_01_01_Update_FIFO_AP5.xml` ส่ง `"materialCode,materialCode,netamount_after_vat)"` (มี `)` ติดชื่อ field) → amt = 0 ทุกคีย์ → ไม่ตัดยอดเลย

### `proRate(Models sourceMS, String fieldList, double amount, double vatamount, boolean retrunAll, String fieldListNotZero)` — ตัดมูลค่า+VAT คู่กันแบบ FIFO
<sub>CoreFunction.java:3131</sub>

- **เรียกจาก**: Java: `getPTXModels` (3 จุด)
- **ขั้นตอน/สูตร**: token แรกของ fieldList = field status; คัดกรองเหมือน generalProrateFIFO; วน**ทุกแถว** (ไม่หยุดเมื่อยอดหมด) ข้าม status "0" เสมอ; ถ้า `remain_amount>0 || remain_vat>0`: `amount >= remain_amount` → `used_amount=remain_amount`, `amount−=remain_amount`, `remain_amount=0`; ไม่เช่นนั้น `used_amount=amount`, `remain_amount−=amount`, `amount=0`; VAT ทำแยกด้วย `vatamount/remain_vat/used_vat` สูตรเดียวกัน; `status = 0` ถ้าครบทั้งสองส่วน ไม่เช่นนั้น 1
- **กรณีพิเศษ**: ไม่ปัด; ยอดเกินถูกทิ้ง; แถวหลังยอดหมดได้ `used_amount=0` status 1; VAT/มูลค่าตัดอิสระ → อาจครบส่วนเดียว; status null → NPE

### `generalAveraeFIFO(Models sourceMS, String fieldName, double sumAmount)` — เฉลี่ยตามสัดส่วน แถวสุดท้ายรับเศษ
<sub>CoreFunction.java:3807</sub>

- **เรียกจาก**: 9 ไฟล์ — `predefinemapping/F_31_01_04_Average_AP7.xml`, `F_32_01_04_Average_AR7.xml`, `F_31_02_01_Average_InvoiceItem.xml`, `GEN_FI_P_Average_AP.xml` — `(MaterialItem, "netamount_after_vat", GETSUMVALUE(DepositItem,"netamount_after_vat"))`
- **ขั้นตอน/สูตร**: `total = Σ fieldName`; แถว 0..n−2: `div = MyMath.round(field_i/total × sumAmount, 5)` (`Math.round(x·10⁵)/10⁵`, half-up) สะสม `sumDiv`; **แถวสุดท้าย = sumAmount − sumDiv** (ไม่ปัด); เขียน `return_div_amount` บน Models ต้นฉบับ (ไม่ clone)
- **กรณีพิเศษ**: total = 0 → NaN → round = 0 ⇒ แถวสุดท้ายได้ sumAmount ทั้งหมด

<a id="t07"></a>
## 7. ราคา / conditiondata / pricing procedure

> ลำดับการหาราคาหลัก (`F02_02_getPriceConditionData`, pricing procedure → condition group sequence → condition record) อยู่นอกขอบเขตเอกสารนี้ (กลุ่ม `F02_*`) — หัวข้อนี้ครอบคลุม helper ที่ป้อนข้อมูลให้ F02, ราคาตลาด F07 และ `REDScriptCalculatePlugin`

ตัวช่วยของ F02_02_* : `getConditiondata` → `F02_02_getPriceConditionData` (:695); `getConditiondataByCode` + `loadconditiondataFromPromotion` → `F02_02_getPriceConditionDataByPromotion` (:293) ซึ่งคำนวณค่าสุดท้ายใน `F02_02_07_getStandardPriceByConditionData`

### `CoreFunction.getConditiondataByCode(int vat_type, String conditiondataCode, String branchCode, String outletCode, String businesspartnerCode, String materialCode, double item_quantity, String item_uom, double item_amount, double item_weight, double reference_price, double tag_price, double price_per_unit, double policy_price, double amount, String special_condition)` — ส่วนลดจาก condition record ที่ระบุรหัส (+ `loadconditiondataMaster`)
<sub>CoreFunction.java:85 (+ :78)</sub>

- **เรียกจาก**: Java: `F02_02_getPriceConditionDataByPromotion` (`PromotionFunction` มีสำเนาของตัวเอง)
- **ขั้นตอน/สูตร**:
  1. ธง: `SELECT a.code, a.calculation_type, b.businesspartnerview_check, businesspartner_check, customergroup_check, outlet_check, branch_check, materialgroup_check, materialview_check, material_check FROM conditiondataconditiondata a LEFT JOIN conditionmasterconditionmaster b ON a.conditionmasterid=b.id WHERE a.code=:code <mf a>` (ไม่พบ → ทุกธง N)
  2. `listMaterialView`, `materialgroupCode`, `listBusinesspartnerView`, outlet (`saleorganizationCode`, `distributionchannelCode`, `saleorghierarchyCode`) จาก helper `F02_02_06_*` / `F02_02_getMaterialInfo`; list ว่าง → `''`
  3. ```sql
     SELECT DISTINCT a.calculation_type, a.check_condition, a.vat_type, a.uomcode, a.fix_discount, a.code, 'discountitem' AS itemname, b.*
     FROM conditiondataconditiondata a, conditiondataconditiondatadiscountitem b
          [, conditiondataconditiondatabusinesspartneritem c][, conditiondataconditiondataoutletitem e][, conditiondataconditiondatabranchitem d]
     WHERE a.id=b.conditiondataid <mf a> AND a.code=:code
       [materialview_check=Y]  AND b.materialviewcode IN (:listMaterialView)
       [material_check=Y]      AND b.materialcode=:mat
       [materialgroup_check=Y] AND b.materialgroupcode=:mg
       [businesspartnerview_check=Y] AND a.id=c.conditiondataid AND c.businesspartnerviewcode IN (:listBPView)
       [businesspartner_check=Y]     AND a.id=c.conditiondataid AND c.businesspartnercode=:bp
       [branch_check=Y] AND a.id=d.conditiondataid AND d.branchcode=:branch
       [outlet_check=Y] AND a.id=e.conditiondataid AND e.outletcode=:outlet
          + AND (e.saleorganizationcode='' OR =:so) / (e.saleorghierarchycode='' OR =:soh) / (e.distributionchannelcode='' OR =:dc)  -- เฉพาะค่าที่ไม่ว่าง
     ORDER BY a.valid_from DESC, a.id DESC, b.detailorderno
     ```
  4. มีแถว → คืน `F02_02_07_getStandardPriceByConditionData(rows, vat_type, materialCode, item_quantity, item_uom, item_amount, item_weight, reference_price, tag_price, price_per_unit, policy_price, amount, special_condition, "discount")` ถ้าไม่ null; ไม่เช่นนั้น `null`
- **กรณีพิเศษ**: **ไม่กรองช่วงวันที่ valid**; `customergroup_check` ไม่ใช้; ⚠️ เปิดทั้ง `businesspartnerview_check` และ `businesspartner_check` → join alias `c` ซ้ำ → SQL error; ธง null (ไม่มี master) → NPE

### `getConditiondata(Date txDate, String conditiongroupCode, String conditionmasterCode, …, String storagelocation_check)` — แถว condition ที่ valid ณ วันที่ (30 พารามิเตอร์)
<sub>CoreFunction.java:3731</sub>

- **เรียกจาก**: Java: `F02_02_getPriceConditionData` (:695)
- **ขั้นตอน/สูตร**: item table = `discountitem` ถ้า calculationType `discount` ไม่เช่นนั้น `priceitem`; SQL รูปเดียวกับ getConditiondataByCode แต่:
  - ใช้ `a.conditiongroupcode=:cg AND a.conditionmastercode=:cm` แทน `a.code=`
  - เพิ่ม `[materialtype_check=Y] AND b.materialtypecode=:mt`; `[customergroup_check=Y]` join `c` + `c.customergroupcode=:cg`; `[storagelocation_check=Y]` join `conditiondataconditiondatastoragelocationitem f` + `a.id=f.conditiondataid AND f.storagelocationcode=:sloc`
  - `AND a.valid_from<=:txDate AND (a.have_valid_to='N' OR (a.have_valid_to='Y' AND a.valid_to>=:txDate))`
  - คืนทุกแถว (ผู้เรียกเลือก)
- **กรณีพิเศษ**: `vat_type`, `uom_type`, `item_uom` ไม่ใช้; ⚠️ เปิดธงที่ใช้ alias `c` (bpview/bp/customergroup) เกิน 1 ตัว → SQL error

### `F07_01_getMarketPrice(Date txDate, String materialCode, String orderUnitCode, String branchCode[, String businesspartnerCode, String[] listOrderBy, boolean[] listOrderType])` — ราคาตลาด
<sub>CoreFunction.java:883, 889 (+ `F07_01_01_getModelMarketPrice` :2266)</sub>

- **เรียกจาก**: Java: `F06_01_getVendorRecommend` (:1030 → lookup `F06_01_getVendorRecommend.xml` ฯลฯ); 4-arg = BP `""`, เรียง `PRICE_PER_UNIT` น้อย→มาก
- **ขั้นตอน/สูตร**:
  ```sql
  SELECT CONCAT('marketprice-',a.code,'[',CAST(b.detailorderno AS CHAR),']') AS data_source, a.effectivedate AS TXDATE, 0 AS creditterm,
         IFNULL(e.code,'') AS vendorcode, IFNULL(e.name,'') AS vendorname, IFNULL(d.code,'') AS order_unitcode,
         b.price AS price_per_unit, '' AS discount_value
  FROM marketpricemarketprice a, marketpricemarketpricepricelistitem b, materialmaterial c, unitofmeasureunitofmeasure d, businesspartnerbusinesspartner e
  WHERE a.id=b.marketpriceid AND b.materialid=c.id AND b.order_unitid=d.id AND b.vendorid=e.id
    AND a.effectivedate<=:txDate AND c.code=:mat [AND e.code=:bp] <mf a,c,d,e>
  ORDER BY a.effectivedate DESC, c.code
  ```
  ไม่มีแถว → **`null`**; `ORDER_UNITCODE != orderUnitCode` → `PRICE_PER_UNIT = F15_02_convertPriceToPriceUnit(mat, 1, ORDER_UNITCODE, orderUnitCode, price)`; แล้ว `sort(listOrderBy, listOrderType)` (false = น้อย→มาก)
- **กรณีพิเศษ**: ⚠️ `branchCode` ถูกสร้างเงื่อนไขแต่**ไม่ใส่ใน SQL**; คืนทุกประกาศที่ effective แล้ว (ไม่เลือกล่าสุด) → ราคาเก่าที่ถูกกว่าขึ้นก่อนได้

### `getdiscount_value($F, Date currentdate, String storagelocationCode, String materialCode, String order_unitCode, double quantity)` — discount_value จาก price condition OB-05
<sub>CoreFunction.java:4807</sub>

- **เรียกจาก**: `predefinemapping/GEN_MM_TSR_AfterCreate_02_discountvalue.xml` (`getdiscount_value($F, CURRENTDATE(), TSR-05 ? storagelocation_fromCode : storagelocation_toCode, …)`); JSP `util/wf-checkcondition-mm.jsp`
- **ขั้นตอน**: `outletoutlet WHERE storagelocationcode=? order by code limit 1` → branch/outlet/customer → `F02_02_getPriceConditionData("OB", date, "OB-05", vat_type 2, field, …, qty, order_unit, …)` 3 รอบ: `"tag_price"` → `"price_per_unit"` (ส่ง tag) → `"discount_value"` (ส่ง tag+price) → `return_value` รอบสุดท้าย (เช่น `"5%"`) หรือ `""`

ฟังก์ชันใน `red.util.script.REDScriptCalculatePlugin` (engine ราคาจริง `CoreFunction.F02_02_getPriceConditionData` อยู่นอกขอบเขต, config ดู หัวข้อ 17)

### `toPriceListDetail(Models models[, Date startDate, Date endDate])` — แตกอัตราเป็นงวดรายปีแบบทบต้น
<sub>REDScriptCalculatePlugin.java:66 (1 พารามิเตอร์), :20 (3 พารามิเตอร์)</sub>

- **จุดประสงค์**: สร้างแถวค่าเช่ารายปี (startdate/enddate + อัตราทบต้น) ในสัญญา
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/FI_Initial_Salecontract_ContractItem_By_Salecontractinit2.xml` (`toPriceListDetail($ITEMS)` → `SalecontractRentItem`); macro `TOPRICELISTDETAIL(`
- **Input**: `startdate`, `enddate`, `receiverate`, `percent` (สัดส่วน 0.05 = 5%) + คัดลอก `receivetype, receivebase, roomCode, roomName, materialCode, materialName` (overload 3 พารามิเตอร์: `rate`, `type`, `room`)
- **ขั้นตอน/สูตร**:
  1. ข้ามแถว `dateDif(enddate, startdate) < 0`; `year = diffYear(...)`: ปีเดียวกัน → 1, มิฉะนั้น `ปีend − ปีstart` (+1 ถ้าเดือน/วัน end เลยเดือน/วัน start)
  2. วน j < year: `detailOrderNo = (count+1)*100` (นับต่อข้ามแถว); j>0 → `receiverate += percent × receiverate` (ทบต้น ไม่ปัด); `enddate = startdate + 1 ปี − 1 วัน` (งวดสุดท้ายใช้ enddate เดิม)
- **ตาราง**: — (in-memory)
- **System parameter**: —
- **กรณีพิเศษ**: `percent` ไม่หาร 100

### `toPricingMethod(WFFunction wfFunction, REDScriptExecutor script, String pricing_method)` — ราคาจากสูตร pricing method (dead code)
<sub>REDScriptCalculatePlugin.java:226</sub>

- **เรียกจาก**: ไม่พบผู้เรียก (macro `TOPRICINGMETHOD(` ไม่มีใช้); `PricingmethodFacade`/`DatadictFacade` ไม่มีใน source
- **ขั้นตอน/สูตร**: ต่อ item `PricingmethodCalculation`: `conditionexpression` จริง → eval `expression` (แทน `[name]` ด้วย `DatadictFacade.formula`); `type="accumulate"` → `sum += value` อื่นๆ `sum = value`; แล้วบีบ `minimum ≤ sum ≤ maximum`
- **กรณีพิเศษ**: `maximum` ไม่ตั้ง (0) → ได้ 0 เสมอ; cond เท็จ accumulate บวกค่าแถวก่อนซ้ำ

<a id="t08"></a>
## 8. โปรโมชั่น / ส่วนลด / แคมเปญ

### `loadconditiondataFromPromotion(String promotionCode)` — ค่าส่วนลดจากโปรโมชั่น
<sub>CoreFunction.java:245</sub>

- **เรียกจาก**: Java: `F02_02_getPriceConditionDataByPromotion`
- **ขั้นตอน/สูตร**:
  1. ธง: `SELECT a.code, b.<ธง 14 ตัว: extra_discount_*/price_by_*/item_discount_*/freegift_*> FROM promotionpromotion a LEFT JOIN promotiontypepromotiontype b ON a.promotiontypeid=b.id WHERE a.code=:code <mf a>`
  2. `extra_discount_rate_by_amount='Y'` → แถวแรก `promotionpromotiontotaldiscountratebyvalueitem` (`a.id=b.promotionid`) → `extra_discount_value = discount_rate + "%"`
  3. `extra_discount_cash_by_amount='Y'` → แถวแรก `promotionpromotiontotaldiscountamountbyvalueitem` → `extra_discount_value = ""+extra_discount_amount` (ทับข้อ 2)
  4. `item_discount_rate_by_qty='Y'` → แถวแรก `promotionpromotionitemdiscountratebyquantityitem` → `item_discountrate_by_qty_conditiondatacode = price_conditiondatacode`
- **กรณีพิเศษ**: แถวแรกเสมอ ไม่มี ORDER BY **ไม่เทียบขั้น `sale_amount`**; ธงอื่นไม่ใช้; promotion type ไม่มี → NPE; ⚠️ ไม่ได้ set key `extra_discount_rate` แต่ผู้เรียกเช็ค `getDouble("extra_discount_rate") > 0` ก่อนใช้ `extra_discount_value` → ส่วนลดท้ายบิลจากโปรโมชั่นไม่ถูกส่งออกเลย

### `CampaignSocialInsertTemptable(Model sourceMD)` — ใส่คิวส่ง Email/SMS/LINE ของแคมเปญ
<sub>CoreFunction.java:9813</sub>

- **เรียกจาก**: `predefinemapping/AD_009_CampaignSocial_P_001_createSocial.xml` (คืน `""`)
- **ขั้นตอน/สูตร**: `select * from detailcampaignsocial where detailid=:detailid` → ข้อความ (`line_detail` ผ่าน `tis2UTF8.convertBack`); ต่อ `ProspectItem` ตามช่องทางที่ `is_email/is_sms/is_line == "y"` INSERT `temp_api_campaign_email` (email, subject, detail, cc_email) / `_sms` (phonenumber, detail) / `_line` (lineid, detail, image_url, linekey) พร้อม `txno, detailorderno, prospectCode, send_date=transaction_date_timing, send_time=transaction_time_timing, send_status='N', modifiedtimestamp=now`
- **กรณีพิเศษ**: ไม่กันซ้ำ; ยกเลิกด้วย `undoCampaignSocial`

PromotionFunction: ราคา/ส่วนลดจาก conditiondata (override ราคาโปร POS) + ส่วนลดท้ายบิลขั้นบันได — **ไม่มีของแถม/แต้ม ไม่เขียน DB/เอกสาร** คืน Model ให้ JSP ใช้เอง

### `PromotionFunction.getConditiondataByCode(int vat_type, String conditiondataCode, String outletCode, String businesspartnerCode, String materialCode, double item_quantity, double item_amount, double item_weight, double reference_price, double tag_price, double price_per_unit, double policy_price, double amount, String special_condition, String itemName)` — ราคา/ส่วนลดจาก conditiondata รหัสเดียว
<sub>PromotionFunction.java:185 (+ :374, :505)</sub>

- **เรียกจาก**: JSP 4 ไฟล์ — `acewebservice/posapiprocess/promotion/pos_get_promotion_item.jsp`, `customize3/posinterface/posinterfacereportxml.jsp`, `customize2/posinterface/posinterfacereportxml.jsp`, `customize2/posinterface/posinterfacereportjson.jsp`; ทุกจุดส่ง `(vattype, price_conditiondatacode ของโปร, outlet, customer, material, step_qty, 0.0×7, "", "PriceItem")` แล้ว `pro_price = priceMD.getDouble("return_value")` (null/exception → คงราคาเดิม)
- **ขั้นตอน/สูตร** (`F(x)` = `x.removestatus<>'remove' AND x.usagestatus='release'`):
  1. context: branch ของ outlet; `item_uom` = **base unit** สินค้า; รายการ materialview ของสินค้า, materialgroupcode, รายการ businesspartnerview ของลูกค้า; `saleorganizationcode/saleorghierarchycode/distributionchannelcode` ของ outlet
  2. flag จาก `conditiondataconditiondata a left join conditionmasterconditionmaster b on a.conditionmasterid=b.id` (`*_check`); flag=`Y` เพิ่ม: material_check `b.materialcode=`; materialgroup_check `b.materialgroupcode=`; materialview_check `b.materialviewcode in (…)`; businesspartner(view)_check join `conditiondataconditiondatabusinesspartneritem c` (`c.businesspartnercode=` / `c.businesspartnerviewcode in`); branch_check join `…branchitem d` (`d.branchcode=`); outlet_check join `…outletitem e` (`e.outletcode=` และ `(e.saleorganizationcode='' or =<so>)` ฯลฯ อีก 2 มิติ); `customergroup_check` ไม่ใช้
  3. ```sql
     select distinct a.calculation_type, a.check_condition, a.vat_type, a.uomcode, a.fix_discount, a.code, '<itemName>' as itemname, b.*
     from conditiondataconditiondata a, conditiondataconditiondata<itemName> b [,c][,e][,d]
     where a.id=b.conditiondataid AND F(a) and a.code='<code>' <ข้อ 2>
     order by a.valid_from desc, a.id desc, b.detailorderno
     ```
  4. คืน **แถวแรก** ที่ผ่านเงื่อนไขและ `calculation_type ∈ {fix, percent}`; เงื่อนไข: `check_condition` `N` → ผ่าน; `Q` → `base_value_min ≤ (item_quantity|item_amount|item_weight ตาม scale_base_value) ≤ base_value_max`; `P` → ถ้า `special_conditioncode` ไม่ว่างและ = special_condition → ไม่ผ่าน, ไม่งั้น `fv` จาก init1/init2 (`condition_initial1/2` ∈ price_per_unit/policy_price/reference_price/tag_price/amount): `DP` = ส่วนต่าง×100/ค่าที่มากกว่า (ทั้งคู่ 0 → 0), `DF` = i1−i2, `ABSDF` = |i1−i2|; ผ่านถ้า `condition_value_min ≤ fv ≤ condition_value_max`; ค่าอื่น → ผ่าน
  5. `vr` (VAT; vat_type 0 ไม่มี/1 รวม/2 แยก): condition 2 & เอกสาร 1 → `(100+vat_rate)/100`; condition 1 & เอกสาร 2|0 → `100/(100+vat_rate)`; อื่น 1
  6. `return_value`: `fix`+itemname `"priceitem"` → `round5(fix_amount×vr×ratio)` (ratio = `convertUnit(mat,1,baseUnit,uomcode)` ถ้า uomcode ≠ base); `fix` อื่น → `fix_discount` `P` → `SQLDouble(fix_amount,2)+"%"` (ได้ 5 ตำแหน่ง เช่น `"10.00000%"`), `F` → `round5(fix_amount×vr)`; `percent` → vr=1, `rv = round5(base×percent/100)` (base ตาม `initial_value`), priceitem → rv, อื่น `P` → `rv+"%"`, `F` → `SQLDouble(rv,5)`; fix_discount อื่น → ไม่ตั้ง. `return_source` = `reference_code` หรือ `<code>.PriceItem|DiscountItem[detailorderno=n]`. `round5` = `Math.round(x×10^5)/10^5`
- **ตาราง**: อ่านอย่างเดียว (conditiondata*, conditionmaster, outlet, materialview*, businesspartnerview*, material)
- **กรณีพิเศษ**:
  - **ไม่กรอง valid_from/valid_to** — แค่ ORDER BY → แถว valid_from ล่าสุดชนะแม้หมดอายุ/ยังไม่ถึง
  - **"PriceItem" vs "priceitem"**: ผู้เรียกส่ง `"PriceItem"` แต่เทียบ `equals("priceitem")` → ไม่เข้า branch ราคา ไปตก branch ส่วนลด; ถ้า fix_discount ≠ `F` → return_value เป็น `"x%"`/ไม่มี → `getDouble` = 0 → ราคาโปรอาจกลายเป็น 0 (อ่านจากโค้ด ยังไม่ยืนยันกับข้อมูลจริง)
  - businesspartnerview_check + businesspartner_check = Y พร้อมกัน → alias `c` ซ้ำ → SQL error; NULL check_condition → NPE; ชื่อคอลัมน์ซ้ำ a/b → ค่าจาก a (JDBC getString(label) คืนคอลัมน์แรก)

### `loadpromotionExtra(String txDate, Models productItems)` — หาโปรส่วนลดท้ายบิล (AG03) ที่บิลเข้าเงื่อนไข
<sub>PromotionFunction.java:592</sub>

- **เรียกจาก**: ไม่พบ; ตัวที่ใช้จริงคือสำเนา JSP `customize2/posinterface/posinterfacereportjson.jsp:321` (`+outletCode, memberCode, fieldlist`)
- **ขั้นตอน/สูตร**:
  1. group productItems by `materialCode` sum `quantity,amount` → `qtyExpr = if(mat.code='M1',q1, if(mat.code='M2',q2, …0))`, `amtExpr` เช่นกัน
  2. ```sql
     select pro.promotioncode, pro.promotionname, pro.validto_date, pro.description, pro.specialcondition,
       <rate_qty: concat(round(trq.discount_rate,0),'%') | rate_amt: concat(round(trv.discount_rate,0),'%') | cash_qty: round(taq.extra_discount_amount,0) | cash_amt: round(tav.extra_discount_amount,0) | ''> as discount_value,
       '' as price_conditiondatacode, 0 as price_per_unit, pro.agreementgroupcode, pro.matlist
     from (select a.id, a.code promotioncode, a.name promotionname, if(a.have_valid_to='N','ไม่กำหนดวันสิ้นสุด',a.valid_to) validto_date, …,
             group_concat(concat('|',mat.code,'|') order by mat.code) matlist, a.min_sale_quantity, a.min_sale_amount,
             sum(<qtyExpr>) qty, sum(<amtExpr>) amount
           from promotionpromotion a left join materialmaterial mat on mat.code in (<mats>)
             left join promotionpromotionmaterialconditionitem c on a.id=c.promotionid
             left join materialmaterial d on a.agreementmastercode='AM01' and c.materialid=d.id
             left join materialviewmaterialview e on a.agreementmastercode='AM02' and c.materialviewid=e.id
             left join materialviewmaterialviewmaterialitem f on e.id=f.materialviewid
             left join materialgroupmaterialgroup g on a.agreementmastercode='AM03' and c.materialgroupid=g.id
           where a.usagestatus='release' and a.removestatus<>'remove' and a.agreementgroupcode in ('AG03')
             and a.valid_from<='<txDate>' and (a.valid_to>='<txDate>' or a.have_valid_to='N')
             and ((AM01 and d.code=mat.code) or (AM02 and f.materialcode=mat.code) or (AM03 and g.code=mat.materialgroupcode))
           group by a.code) pro
       left join promotiontypepromotiontype protype on pro.promotiontypeid=protype.id
       left join promotionpromotiontotaldiscountratebyquantityitem trq on protype.extra_discount_rate_by_qty='Y' and pro.id=trq.promotionid and pro.min_sale_quantity<=pro.qty
       left join promotionpromotiontotaldiscountratebyvalueitem trv on …rate_by_amount='Y' and pro.id=trv.promotionid and pro.min_sale_amount<=pro.amount
       left join promotionpromotiontotaldiscountamountbyquantityitem taq on …cash_by_qty='Y' and … and pro.min_sale_quantity<=pro.qty
       left join promotionpromotiontotaldiscountamountbyvalueitem tav on …cash_by_amount='Y' and … and pro.min_sale_amount<=pro.amount
     where (flag ชนิดใด='Y' and tier ชนิดนั้น.detailorderno is not null)
     group by pro.promotioncode
     ```
     (`<a|b|…>` = IF ซ้อนตามลำดับ rate_by_qty > rate_by_amount > cash_by_qty > cash_by_amount)
  3. โปรผ่านเมื่อ: release, อยู่ในช่วงวันที่, สินค้าในบิลตรง condition (AM01 สินค้า / AM02 material view / AM03 material group), ผลรวมสินค้าที่ตรง ≥ `min_sale_quantity`/`min_sale_amount` **ของหัวโปร**, มี tier ≥ 1. `discount_value` เป็นแค่ค่าแสดงผลจาก tier ใดก็ได้ (GROUP BY ไม่กำหนดแถว)
- **Output**: promotioncode, promotionname, validto_date, description, specialcondition(''), discount_value, price_conditiondatacode(''), price_per_unit(0), agreementgroupcode, matlist(`|M1|,|M2|`)
- **กรณีพิเศษ**: สินค้าที่ match หลาย condition item ถูก sum ซ้ำ. **สำเนา JSP ต่างตรง**: `specialcondition = if(a.description='coupon','coupon','')`; join `promotionpromotionoutletconditionitem oc` (`oc.outletcode=<outlet>`), `membermember mb`→`membertypemembertype mt`→`promotionpromotionmembertypeconditionitem mc`; WHERE `(pro.outlet_check<>'Y' or oc.outletcode is not null) and (pro.membertype_check<>'Y' or mc.membertypecode is not null)`; คืน JSON ตาม fieldlist

### `calculatePromotionExtra(int index, String promotionCode, double quantity, double amount, double netAmount)` — ส่วนลดท้ายบิลตาม tier ที่ถึง
<sub>PromotionFunction.java:637</sub>

- **เรียกจาก**: ไม่พบ; สำเนาที่ใช้จริง `posinterfacereportjson.jsp:450` (`+outletCode, memberCode, fieldlist`)
- **ขั้นตอน/สูตร**:
  1. ```sql
     select pro.code, pro.name, pro.calculation_type, <index> _index,
       ifnull(<rate_qty: round(trq.discount_rate,2) | rate_amt: round(trv.discount_rate,2) | cash_qty: round(taq.extra_discount_amount,0) | cash_amt: round(tav.extra_discount_amount,0) | ''>,'') discount_value,
       <rate_qty: trq.max_extra_discount_amount | rate_amt: trv.max_extra_discount_amount | 0> max_extra_discount_amount,
       <rate_qty|rate_amt ? 'Y':'N'> check_discount_rate, ifnull(trq|taq.sale_quantity,0) sale_quantity, ifnull(trv|tav.sale_amount,0) sale_amount
     from promotionpromotion pro left join promotiontypepromotiontype protype on pro.promotiontypeid=protype.id
       left join …ratebyquantityitem trq on … and trq.sale_quantity<=<quantity>   left join …ratebyvalueitem trv on … and trv.sale_amount<=<amount>
       left join …amountbyquantityitem taq on … and taq.sale_quantity<=<quantity> left join …amountbyvalueitem tav on … and tav.sale_amount<=<amount>
     where pro.code='<promotionCode>' and (4 flag extra ใดเป็น 'Y' or protype.PRICE_BY_QTY='Y' or protype.PRICE_BY_AMOUNT='Y')
     order by sale_quantity desc, sale_amount desc limit 1
     ```
     → tier สูงสุดที่ threshold ≤ ยอด
  2. ชนิด %: `d = parseDouble(discount_value)` (ไม่ได้ → 0); `max ≠ 0` และ `round(netAmount×d/100, 2) > max` → `discount_value = max` (บาท); ไม่งั้น `"<d>%"`. ชนิดเงินสด → จำนวนเงิน tier ปัด 0 ตำแหน่ง
- **Output**: code, name, calculation_type, _index, discount_value, max_extra_discount_amount, check_discount_rate, sale_quantity, sale_amount (0–1 แถว)
- **กรณีพิเศษ**: ไม่ตรวจสถานะ/วันที่โปร; ยังไม่ถึง tier แรก → ชนิด % ได้ `"%"`, เงินสด `''`; การกระจายลงบรรทัดเป็นหน้าที่ JSP. **สำเนา JSP ต่างตรง** filter outlet/สมาชิกเหมือนข้างบน + คอลัมน์ `is_discount_rate` (เติม `%` เฉพาะ is_discount_rate='Y')

<a id="t09"></a>
## 9. VAT / ภาษี / ยอดบรรทัด

> `CALCULATE_ADJUST_VAT` ตัวหลักอยู่นอกขอบเขตเอกสารนี้; สูตรยอดบรรทัดบนหน้าจอดู `../01-document-line-amounts.md`

### `calculateItem / calculateItemStandard / calculateItemProcess / calculateReferenceItemProcess / calculateAndSetItemStandard / calculateAndSetStandard` — คำนวณยอดบรรทัดฝั่ง server
<sub>CoreFunction.java:5768–5790 → CalculateFunction.java:159–735</sub>

- **จุดประสงค์**: wrapper ไป `CalculateFunction` — สูตรต่อแถว vat_type 0/1/2 เหมือนหน้าจอ ดู `spec/calculations/01-document-line-amounts.md`; ด้านล่างเฉพาะส่วนที่ต่าง
- **เรียกจาก**: `calculateItem` 20 ไฟล์ predefinemapping (เช่น `GEN_PC_INITIAL_PO.xml`: `data-from-expression="CoreFunction.calculateItem((Model)$M)"`); `calculateItemStandard` 2; `calculateReferenceItemProcess($M,true)` 4 (`GEN_FI_AFTER_CREATE_CalRefItem(_AP).xml`); JSP 5 ไฟล์
- **การส่งต่อ** → `calculateItemProcess(md, itemName, useExtra_discount, useHeader_adjust)`: `calculateItem` = `("MaterialItem", false, false)`; `…Standard` = `(…, true, false)`; `calculateItemProcess(md,b)` = `(…, b, false)`; `calculateReferenceItemProcess(md,b)` = `("ReferenceItem", b, true)` + `CALCULATE_ADJUST_VAT`; `calculateAndSetItemStandard` = เขียนผลกลับ `MaterialItem` (PR ไม่เขียน `vat_base`); `calculateAndSetStandard` = ยอดหัว = Σ บรรทัด
- **ขั้นตอนเฉพาะ server**:
  1. `useExtra_discount`: กระจาย `extra_discount_amount` หัว (ยกเว้นบรรทัด materialtype ∈ `EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT` **และ** txType ∈ `EXCEPTION_TXTYPE_…`): `SV` = Σ `vat_base` บรรทัด `vat_amount>0`, `SN` = Σ `netamount_after_vat` บรรทัดไม่มี VAT. `SV ≥ extra` → ตาม `vat_base/SV`; `SV = 0` → ตาม `netamount_after_vat/SN`; `0<SV<extra` → บรรทัด VAT ได้เต็ม `vat_base` ที่เหลือแบ่งบรรทัดไม่มี VAT. ปัด 5 บรรทัดสุดท้ายรับเศษ; `extra_discount_per_unit = round(ส่วนแบ่ง/qty,5)`
  2. `useHeader_adjust`: `net_adjust = (positive_adjust−negative_adjust)+(…_from_exchangerate)+(…_from_other)`; ≠0 → `adjust_amount` ตามสัดส่วน `netamount_after_vat` ปัด 5 บรรทัดสุดท้ายรับเศษ; =0 → ล้างเป็น 0
  3. ต่อบรรทัด: `X = amount − discount_amount − extra_discount_amount − previous_discount_amount + adjust_amount`; `vat_base` = X เฉพาะเมื่อบรรทัดนี้และทุกบรรทัดก่อนหน้ามี `round(netamount_after_vat [vat_type 1] | netamount_before_vat,2) == round(vat_base,2)` ไม่งั้นค่าเดิม; vat = 0 → vat_base = 0; `init_type='Y'` + ส่วนลดบาท → ใช้ `discount_value_per_unit` เดิม; PR คู่ค้า `000-1`/`000-2` ใช้ `vat_type` บรรทัด; บวก `adjust_before_vat/_vat/_after_vat`; `netamount_before_extra_discount = before + extra − adjust_amount`; `netamount_before_adjust = before − adjust_amount`; **ไม่ปัดผลบรรทัด** (หน้าจอปัด 5)

### `setCalculateOld_beforeSTXModel(String stxST, $F)` — ยอดก่อน VAT รวมของใบกำกับเดิมที่ AR อ้าง
<sub>CoreFunction.java:4983</sub>

- **เรียกจาก**: `predefinemapping/GEN_PC_Create_STX_BY_AR.xml` (AR5/AR6: `before_vat = setCalculateOld_beforeSTXModel(txNo,$F) − (arap_netamount_before_vat − deposit_before_vat)` ฯลฯ)
- **ขั้นตอน**: `stxST` = AR txNo คั่น `|` → `ReferenceTaxInvoiceItem[].flow_refdocno` → Σ `SalestaxinvoiceFacade.netamount_before_vat` ครั้งเดียวต่อ STX; หา STX ไม่เจอ → NPE

### `CALCULATE_ADJUST_VAT_FI(WFFunctionImpl $F, Model sourceMD)` — ปรับ VAT หัว AR/AP แล้วหักมัดจำ
<sub>CoreFunction.java:7534</sub>

- **จุดประสงค์**: ต่างจาก `CALCULATE_ADJUST_VAT` ตรงที่คำนวณยอดหัวใหม่แล้ว**หักมัดจำ** + คำนวณ ReferenceItem ด้วย (รายละเอียด CALCULATE_ADJUST_VAT ดูเอกสาร F-series/VAT แยก)
- **เรียกจาก**: 6 ไฟล์ (103 ครั้ง) — `predefinemapping/GEN_FI_P_Update_AdjustVat.xml`, `_AR.xml`, `_AP7_APU.xml`, `_AR7_APU.xml`, `_old.xml`; XML map ทีละฟิลด์ เช่น `netamount_before_vat ← CALCULATE_ADJUST_VAT_FI($F,$M).getDouble("new_netamount_before_vat")`, `vat_amount ← "new_vat_amount"`, `netamount_after_vat ← "new_netamount_after_vat"`, `arap_*`, `deposit_*`, `vat_base_amount_include/exclude`
- **ขั้นตอน/สูตร**:
  1. `m = CALCULATE_ADJUST_VAT(sourceMD, "MaterialItem")` (ไม่แก้รายการ)
  2. `arap_netamount_before_vat = m.new_net_before_vat`, `arap_vat = m.new_vat_amount`, `arap_netamount_after_vat = m.new_net_after_vat`; `vat_base_amount_include/exclude` = ของ m; คีย์ `new_net_after_vat` ถูกตั้ง = new_vat_amount (**บั๊กบรรทัด 7544**; XML ไม่อ่านคีย์นี้)
  3. `dep_x = round(sourceMD.deposit_x, 2)` สำหรับ before_vat/vat/after_vat → คืนใน `deposit_*`;
     `new_netamount_before_vat = new_net_before_vat − dep_before`; `new_vat_amount = new_vat_amount − dep_vat` (ทับ); `new_netamount_after_vat = new_net_after_vat − dep_after`; ถ้า `dep_after == round(new_net_after_vat,2)` → ทั้ง 3 = 0
  4. property `MaterialItem` = m, `ReferenceItem` = `CALCULATE_ADJUST_VAT(sourceMD,"ReferenceItem")` (XML ไม่อ่าน)
- **กรณีพิเศษ**: ตัวหลักคืนเร็วเมื่อ `amount<=0` → ยอด 0 → ผล = `−deposit`; ข้อ 3 อยู่ใน try/catch กลืน exception

### `CALCULATE_ADJUST_VAT_By_Model(Model aMD)` — wrapper
<sub>CoreFunction.java:7530</sub>

- → `CALCULATE_ADJUST_VAT(aMD, "MaterialItem")` (ไม่หักมัดจำ); เรียกจาก Java overload `CALCULATE_ADJUST_VAT($F, sourceMD)` (7526) และ JSP ~18 ไฟล์ เช่น `acewebservice/apiprocess/api_process_inc.jsp:1106`, `customize3/posinterface/pos_createposoutbound_save_process.jsp`

<a id="t10"></a>
## 10. สต็อก / ต้นทุน / month-end helper

> ต้นทุนเฉลี่ย/มาตรฐาน แปลงหน่วย ตรวจสต็อก (`F15`–`F18`) ดู `MM-stock-cost.md`; การลง stock/ต้นทุนดู `../02-posting-engine.md`; `monthEndProcess` ดู `FI-AC.md` §7.3 ประกอบ

### `getItemCategoryConfig(String movementtypeCode, String itemcategroyCode, String stocktypeCode)` — config ผลกระทบสต็อก/ต้นทุน
<sub>CoreFunction.java:1987</sub>

- **เรียกจาก**: Java: `F19_02_*`, `F17_02_CheckConfigMACostUnitUpdate`, `F18_02_CheckConfigSTCostUnitUpdate`, `MMFunction` (3 จุด)
- **ขั้นตอน/สูตร**: `SELECT do_stock, do_ma_cost, do_st_cost FROM itemcategoryconfigitemcategoryconfig a, itemcategoryconfigitemcategoryconfigitemcategoryitem b WHERE a.id=b.itemcategoryconfigid AND b.stocktypecode=:st AND b.itemcategorycode=:ic AND b.movementtypecode=:mvt` → แถวแรกหรือ `null` (ไม่มี master filter/wildcard)
- ความหมาย: `do_stock` กระทบจำนวน, `do_ma_cost` ต้นทุนเฉลี่ย, `do_st_cost` ต้นทุนมาตรฐาน

### `F19_02_CheckConfigStockUnitUpdate(String movementtypeCode, String itemcategroyCode, String stocktypeCode)` — แถวนี้กระทบจำนวนสต็อกไหม
<sub>CoreFunction.java:1943</sub>

- **เรียกจาก**: 17 ไฟล์ — `predefinemapping/F_19_04_01_CreateSTU_GR_GI.xml`, `F_19_04_01_CreateSTCU_GR_GI.xml`, `F_19_04_02_CreateSTU_Adjuststock.xml` — `check($M.movementtypeCode, $ITEM.itemcategoryCode, $ITEM.stocktypeCode) ? ... : null` (กรองแถว)
- **ขั้นตอน/สูตร**: `md != null && do_stock != null && do_stock.toLowerCase()=="y"`; **ไม่มี** fallback `do_gigr`

### `F19_02_CheckConfigStockUnitUpdateByModels(String movementtypeCode, Models ms)` — เอกสารมีแถวที่กระทบสต็อกไหม
<sub>CoreFunction.java:1909 (+ `checkDoTransactionStockByMaterialcode` :1928)</sub>

- **จุดประสงค์**: เงื่อนไข**สร้าง GI/GR ลูก** และ guard ก่อนเช็คสต็อกตอน confirm
- **เรียกจาก**: 37 ไฟล์ / 70 จุด — `businessprocess/GEN_SD_002_Outbound.xml`, `GEN_PC_006.xml`, `API_PC_001_INB.xml` (+ predefineaction `GEN_MM/PC/SD_CREATE_GI/GR(_UNDO)`, `FT_19_*`, `TRADEX_*`). guard: `!ByModels(model.movementtypeCode, model.MaterialItem) || F16_01_CheckStockStausByModels(...)`
- **ขั้นตอน/สูตร**: วนแถวตามลำดับ (`itemcategoryCode`, `stocktypeCode`, `materialCode`):
  1. `F19_02_CheckConfigStockUnitUpdate(mvt, ic, st)` → **true**
  2. ไม่เช่นนั้น `SELECT c.do_gigr FROM materialmaterial a INNER JOIN materialgroupmaterialgroup b ON a.materialgroupid=b.id INNER JOIN materialtypematerialtype c ON b.materialtypeid=c.id WHERE a.code=:mat` → แถวแรก `do_gigr` = y (ไม่สนตัวพิมพ์) → **true**; ไม่พบ/null/exception → ข้าม
  3. ครบทุกแถว/Models ว่าง → **false**
- **กรณีพิเศษ**: short-circuit; SQL do_gigr ไม่มี master filter; `do_gigr` ทำให้สร้าง GI/GR ได้แม้ item category config ไม่กระทบสต็อก

### `F19_02_CheckConfigGIGRNonStock(String movementtypeCode, String itemcategroyCode, String stocktypeCode)` / `F19_02_CheckConfigCreateGIGRNonStockByModels(String movementtypeCode, Models ms)` — non-stock ที่ต้องลงต้นทุน
<sub>CoreFunction.java:7722, 7708</sub>

- **เรียกจาก**: เดี่ยว 9 ไฟล์ — `predefinemapping/F_19_06_CreateGI_From_Outbound.xml`, `F_19_07_CreateGR_From_Outbound.xml` (คู่ `|| F19_02_CheckConfigStockUnitUpdate`); ByModels 8 ไฟล์ — `predefineaction/GEN_PC_CREATE_GI_Nonstock.xml`, `GEN_PC_CREATE_GR_NonStock.xml`, `FT_19_06_CreateGI_From_Outbound_Nonstock.xml`
- **ขั้นตอน/สูตร**: เดี่ยว: `md != null && do_stock=='n' && (do_ma_cost=='y' || do_st_cost=='y')`; ByModels: true เมื่อแถวใดเข้า (ไม่มี fallback do_gigr)
- **กรณีพิเศษ**: `do_stock` null หรือ (`do_stock='n'` และ `do_ma_cost` null) → NPE ไม่ถูก catch

### `F19_06_GetStockUnitBalance(Date txDate, String materialCode, String storagelocationCode, String batchnumberCode)` — จำนวนคงเหลือ ณ วันที่
<sub>CoreFunction.java:1948</sub>

- **เรียกจาก**: Java: `F18_06_GetStandardCost` (sloc/batch `""`, ใช้เป็นตัวหาร `price/quantity`)
- **ขั้นตอน/สูตร**: join `materialmaterial b ON a.material=b.id`, `storagelocationstoragelocation c ON a.storagelocation=c.id`, LEFT `batchnumberbatchnumber d ON a.batchnumber=d.id` + `[c.code=:sloc] [d.code=:batch]` เมื่อไม่ว่าง:
  - `open = Σ a.open_qty FROM poststockpoststocksummary a WHERE a.processmonth=:m AND a.processyear=:y AND b.code=:mat`
  - `mov = Σ a.qty FROM poststockpoststockmovement a WHERE a.txdate>='YYYY-M-1' AND a.txdate<=:txDate AND b.code=:mat`
  - คืน `open + mov`
- **กรณีพิเศษ**: ไม่มี summary เดือนนั้น → open 0 (ไม่ย้อนเดือนก่อน); ไม่มี master filter

### `getCostingModel(String materialCode)` — วิธีคิดต้นทุนของสินค้า (`ST`/`MA`)
<sub>CoreFunction.java:4709</sub>

- **เรียกจาก**: 70 จุด/15 ไฟล์ — `lookupdocument/AJ_/GR_/Gi_Lookup_material.xml`, `F_19_12_Update_GI_AfterCreate(_TSO).xml`, `F_19_13_Update_GR_AfterCreate(_OB5).xml`…; JSP 13 ไฟล์; `KYCCorporation`
- **ขั้นตอน**: `SELECT c.costing_model FROM materialmaterial a, materialgroupmaterialgroup b, materialtypematerialtype c WHERE a.materialgroupid=b.id AND b.materialtypeid=c.id AND a.code='<mat>'` + release ทั้ง 3 ตาราง → แถวแรก/`""`; ไม่มี cache. `"ST"` = ต้นทุนมาตรฐาน, `"MA"` = ถัวเฉลี่ยเคลื่อนที่
- **pattern ใน XML** (`cost_per_unit` ของ GI ใน `F_19_12`; GR แบบเดียวกัน):
  ```
  GI-47 → คงค่าเดิม | quantity=0 หรือ material ว่าง → 0
  "ST" → F18_02_CheckConfigSTCostUnitUpdate(mt,itemcat,stocktype) ? F18_07_GetMaterialStandardCostPrice(txDate,mat,baseunit) : 0
  "MA" → F17_02_CheckConfigMACostUnitUpdate(…) ? (mt ∈ {GI-05,GI-06,GI-18} ? netamount_before_vat / F15_01_convertUnit(…)
         : $VG.CALCULATE_COST ว่าง|"COMPANY" ? F17_06_GetMovingAverageCostCompany(…) : F17_06_GetMovingAverageCostStoragelocation(…)) : 0
  อื่น → 0;   st_cost_per_unit = F18_07_GetMaterialStandardCostPrice(...) เสมอ
  ```

### `getCostUnitByField(Models sourceMS, Models destMS, String fieldQTY)` — ต้นทุน/หน่วยของบรรทัดปลายทางจากต้นทาง (FIFO + ถัวเฉลี่ย)
<sub>CoreFunction.java:4632</sub>

- **เรียกจาก**: `GEN_SD_P_UpdateCost_OB5.xml`, `GEN_PC_P_UpdateCost_IB5.xml`: `getCostUnitByField($M.ReferenceTaxInvoiceItem, $M.MaterialItem, "cn_qty")`
- **ขั้นตอน**: ต่อ dest: `handling_quantity = F15_01_convertUnit(…)` (เขียนกลับ), `remain = handling_quantity`; ไล่ source material เดียวกัน (ข้าม `fieldQTY ≤ 0`): `take = min(remain, src[fieldQTY])`, `dq = dest.tmp_handling_quantity`; ต่อ `st_cost_per_unit`, `ma_cost_per_unit`, `cost_per_unit`: `dest = (src×take + dest×dq)/(take+dq)`; `tmp_handling_quantity += take`; `src[fieldQTY] −= take` (ตัดข้ามบรรทัด dest)
- **กรณีพิเศษ**: `cn_qty` ไม่แปลงหน่วย; source ไม่พอ → เฉลี่ยเท่าที่ได้; exception → คืน dest ทันที; ไม่ปัด

### `monthEndProcess(year, month[, fiscalYears, period], String aMonthEndFacade, $F)` — สั่ง month-end
<sub>CoreFunction.java:4491, 4495, 4525, 4529</sub>

- **เรียกจาก**: `F_53_02_PeriodEnd_RunMonthEnd.xml` (`periodend_result`, facade `"PostgltxFacade"`)
- **ขั้นตอน**: ต่อ facade (คั่น `,`) → `exec(<facade>, "monthEnd", "y|m[|fy|period]")`; สำเร็จต่อ `"Y"`, exception ต่อ `"N"` แล้วหยุด (เช่น `"Y,N"`); logic จริงอยู่ `PostgltxFacade.monthEnd`
- **กรณีพิเศษ**: overload `int` ที่ decompile ได้เรียกตัวเอง — น่าจะ autobox ไป `Integer` ไม่ชัดจากโค้ด

### `listMovementGIGR_Adjust(String txType)` / `stringListMovementGIGR_Adjust_SQL_In(String txType)` — movement GI/GR ปรับปรุงใบโอน
<sub>CoreFunction.java:7587 / 7613</sub>

- **เรียกจาก**: `listMovementGIGR_Adjust` → `CoreFunction.checkMovementGIGR_Adjust()`; `_SQL_In` → ไม่พบ (ภาคผนวก B)
- **ขั้นตอน/สูตร**: `gr` → `"GR-22,GR-23,GR-24"`, `gi` → `"GI-22,GI-23,GI-24"` (ไม่สนตัวพิมพ์), อื่น `""`; `_SQL_In` → `'GR-22','GR-23','GR-24'`

### `fieldNameUpdateQTYTransfer(Model md)` — ช่องจำนวนใน TSO ที่ GI/GR ต้องบวก
<sub>CoreFunction.java:7660</sub>

- **เรียกจาก**: `predefinemapping/Update_TSO_Cost_From_GR_GI.xml` (15 ครั้ง): ช่องที่ได้ ← `ค่าเดิม + F15_01_convertUnit(materialCode, quantity, order_unitCode, หน่วยของ TSO)`; `cost_amount = cost_per_unit × (issue_quantity_gi + adj_issue_increase_quantity − adj_issue_decrease_quantity)`
- **ขั้นตอน/สูตร**: `flow_refdoctype != "TSO"` → `""`; movement ไม่ใช่ -22/23/24 → GI `"issue_quantity_gi"` / GR `"receive_quantity_gr"`; ปรับปรุง → `select storagelocation_fromcode, storagelocation_tocode from transferstocktransferstock where txno=:flow_refdocno`: `storagelocationcode == tocode` → GR `"adj_receive_increase_quantity"` / GI `"adj_receive_decrease_quantity"`; else `== fromcode` → GI `"adj_issue_increase_quantity"` / GR `"adj_issue_decrease_quantity"`; ไม่ตรง → `""`

### `setWIP_AP7Item` / `setWIP_IBItem` / `setWIP_GR35Item (String wip_txno, WFFunctionImpl $F)` — เขียนเลขเอกสาร/ต้นทุนกลับเข้า WIP
<sub>CoreFunction.java:9094 / 9134 / 9176</sub>

- **เรียกจาก**: `predefinemapping/GEN_MM_UpdateWIP_AP7Item.xml`, `GEN_MM_UpdateWIP_IBItem.xml`, `GEN_MM_UpdateWIP_FromGR2.xml` (`.getProperty("MaterialItem")` → รายการ WIP)
- **ขั้นตอน/สูตร**: โหลด WIP (`WorkinprocessFacade`); SQL แถวปลายทางไม่ cancel:
  ```sql
  select a.txno, b.flow_refdetailorderno from apap a inner join apapmaterialitem b on a.id=b.apid
  where a.flow_refdocno=:wip and a.status<>'cancel'                                -- AP7
  -- IB: inbounddeliveryinbounddelivery(+materialitem) + b.cost_amount, b.cost_per_unit
  -- GR35: grgr/grgrmaterialitem + cost_amount, cost_per_unit, ST_COST_PER_UNIT,
  --       (ST_COST_PER_UNIT*quantity) as ST_COST, and movementtypeCode='GR-35'
  ```
  ต่อแถว: รายการ WIP แรกที่ `flow_refdocno==""` และ `detailOrderNo == flow_refdetailorderno` → ตั้ง `ap_txno/ap_detailorderno` | `ib_txno/ib_detailorderno/cost_amount/cost_per_unit` | `gr_txno/gr_detailorderno/cost_amount/cost_per_unit/st_cost_per_unit/st_cost`; คืน Models ที่มี property `MaterialItem` = เฉพาะที่ match
- **กรณีพิเศษ**: exception กลืน (MaterialItem อาจ null); หลายเอกสารอ้าง detail เดียว → เพิ่มซ้ำ

<a id="t11"></a>
## 11. บัญชี GL / เช็ค / สูตรบัญชี

> การสร้าง GL อัตโนมัติหลัก (`fi/ActionList.createGltxAll`) ดู `FI-AC.md` §1

### `runChequeNumber(int noCheque, String firstChequeNo)` — สร้างเลขเช็คต่อเนื่อง
<sub>CoreFunction.java:3837</sub>

- **เรียกจาก**: `lookupdocument/Cheque_ChequeItem.xml`, `_Cheque_ChequeItem.xml` (`($P.no_of_cheque, $P.first_no)`)
- **ขั้นตอน/สูตร**: ตัด 0 นำหน้า → `n0 = parseInt(ส่วนที่เหลือ)`, `L = len(firstChequeNo)`; `i = n0 … n0+noCheque−1` → `cheque_no = "0"×(L−len(i)) + i`; คืน Model `ChequeItem` = Models `{cheque_no}` (เช่น `(3,"000123")` → 000123..000125)
- **กรณีพิเศษ**: มีแต่ 0/ตัวอักษร/เกิน int → NumberFormatException; เลขยาวเกิน L ไม่ตัด

### `loadGlaccountByMaterial(Model gltxMode)` — กระจายยอด cost center ของ AP ลงบัญชีค่าใช้จ่ายใน GLTX
<sub>CoreFunction.java:4390 (+ `loadChartTypeGlaccount` 4477)</sub>

- **เรียกจาก**: `F_48_06_Update_Gltx_AfterCreate_new.xml` (`loadGlaccountByMaterial($M)` → `CostCenterGLItem`)
- **ขั้นตอน**:
  1. GLTX `flow_refdoctype` ไม่ขึ้นต้น `AP` → ว่าง
  2. `SELECT b.materialcode, b.distribute_amount, b.costcenterviewcode, b.costcenterhierarchy1code, c.costcentercode FROM apap a, apapdistributecostcenteritem b, costcenterhierarchycostcenterhierarchy c WHERE a.id=b.apid AND b.costcenterhierarchy1id=c.id AND a.txno='<AP>'`
  3. `SELECT SUM(b.dramount), b.materialcode /*AP3/AP4: d.mainmaterialcode*/, b.glaccountcode FROM gltxgltx a, gltxgltxmaterialitem b, materialmaterial c, materialgroupmaterialgroup d WHERE a.id=b.gltxid AND a.txno='<gltx>' AND b.materialid=c.id AND c.materialgroupid=d.id GROUP BY glaccountcode, materialcode` → เก็บเฉพาะบัญชี `charttype = "5"` (`SELECT charttype FROM glaccountglaccount WHERE code=?`)
  4. ต่อแถว distribute × บัญชีของ material นั้น: `dramount = distribute_amount × dr_i/Σdr` (Σ=0 → 0), `cramount=0`, `glaccountCode`, `costcenterCode`, `costcenterhierarchy1Code`, `costcenterviewCode`; ไม่ปัด

### `createGLTXFromCQM(WFFunctionImpl $F, Model sourceMD, String ItemName)` — GLTX จากเอกสารบริหารเช็ค แยกตามวันที่เช็ค
<sub>CoreFunction.java:9649</sub>

- **เรียกจาก**: `predefinemapping/F_48_06_22_CreateGltx_CQM_APM.xml` (`"APMItem"`), `F_48_06_22_CreateGltx_CQM_ARM.xml` (`"ARMItem"`); GL `movementtypeCode="GL-01"`
- **ขั้นตอน/สูตร** (ผ่าน `WFUtilityFacade.querydata`):
  1. `select chequemanagementid, cheque_txdate from chequemanagementchequemanagement<ItemName> where chequemanagementid=:id GROUP BY cheque_txdate`
  2. ต่อวันที่:
     ```sql
     select detailorderno, movementtype, …, if(sum(gl.dr)>sum(gl.cr),'dr','cr') as accountside, gl.glaccountcode,
            round(if(sum(gl.dr)>sum(gl.cr), sum(gl.dr)-sum(cr), 0),5) as dr,
            round(if(sum(gl.cr)>sum(gl.dr), sum(gl.cr)-sum(dr), 0),5) as cr, gl.branchcode
     from ( (select 0 as detailorderno, …, 0 as dr, b.amount as cr, i.code as glaccountcode …
             from chequemanagementchequemanagement a
             left join chequemanagementchequemanagementapmitem b on a.id=b.chequemanagementid
             left join apmediumapmedium apm on apm.txno=b.flow_refdocno left join pvpv e on apm.flow_refdocno=e.txno
             left join bankbookbankbook c on b.bankbookid=c.id left join glaccountglaccount i on c.glaccountid=i.id
             where a.txno=:txNo and b.cheque_txdate=:date)
            union
            (select b.detailorderno, …, b.amount as dr, 0 as cr … -- paymentmethodpaymentmethod c on b.paymentmethodid=c.id
            ) ) as gl
     group by gl.glaccountcode having gl.glaccountcode<>'' and abs(dr)>0 or abs(cr)>0
     order by gl.accountside desc, gl.glaccountcode
     ```
     APM: Cr GL bankbook / Dr GL paymentmethod; ARM กลับข้าง: Dr bankbook / Cr GL `receivemethodreceivemethod` (armitem/armediumarmedium/rvrv)
  3. ต่อวันที่: หัว `txDate = cheque_txdate`, `branchCode` = แถวแรก; MaterialItem: `detailorderno, dr, cr, glaccountcode, glaccountname, movementtype, …, branchcode`
- **กรณีพิเศษ**: **HAVING ไม่มีวงเล็บ** → `(glaccountcode<>'' AND abs(dr)>0) OR abs(cr)>0`; คอลัมน์นอก GROUP BY ได้ค่าแถวใดก็ได้; exception กลืน; ชื่อตารางข้อ 1 ใช้ตัวพิมพ์ตาม ItemName (ขึ้นกับ MySQL case — ไม่ชัด)

### `adjusttax_create_revert_GLTX(WFFunctionImpl $F, String atxTxNo)` — ใบปรับภาษีขาย (Adjusttax) สั่งสร้าง/ย้อน GL ของ STX
<sub>MacroactionFunction.java:151 (checkGltx :290, getGltxBySTX :276)</sub>

- **เรียกจาก**: PluginControllerFacade action `adjusttax_create_revert_GLTX` (PluginControllerFacadeEJB.java:873) ← `predefineaction/GEN_FI_M_Create_Revert_GLTX_fromATX.xml` (`paramP_1` = `$P.{"model"}.getString("txNo")`, returnkey `createGLTX`)
- **Input**: `AdjusttaxFacade`: `movementtypeCode`, `OutputTaxItem[].flow_refdocno` (= เลข STX)
- **ขั้นตอน/สูตร** (ต่อ item):
  1. `checkGltx`: `ATX-03` → `select b.txno from salestaxinvoicesalestaxinvoice a INNER JOIN gltxgltx b on a.txno=b.FLOW_REFDOCNO where a.MOVEMENTTYPECODE in ('STX-03','STX-13','STX-13-1') and b.STATUS in ('success','wait') and a.txno=<stx>` **ไม่มีแถว** = ต้องสร้าง; `ATX-04` → `… where a.status<>'cancel' and b.status<>'success_revert' and a.txno=<stx>` **มีแถว** = ต้องย้อน; อื่น → ข้าม
  2. ATX-03: `bp_Name=GEN_FI_008_Sales_TaxInvoice`, `bp_FlowID=6`, `txType=Salestaxinvoice`, `txNo=<stx>`, `predefine_action=FT_48_06_14_CreateGltx_STX`; ATX-04: `GEN_AC_005`, `2`, `Gltx`, txNo = `select txno from gltxgltx where status in ('success','wait') and flow_refdocno=<stx>` (ไม่เจอ → ข้าม), `FT_48_05_GltxProcedurePost_Undo`. คงที่: `flow_orderno=1`, `skip_action="#changeStateWFDIList#"`, `user_Name="s000"`, roles hardcode 6 ตัว, `model` = เอกสาร ATX
  3. `pi_ID` = `wfpiwfdilink.wfpiid` ของ txNo (ไม่เจอ = 0) → `actionRedoProcess`
- **Return**: `""` เมื่อปกติ (ไม่ใช่ `"success"`); `"error"` ถ้า exception ตอนเตรียม (วนต่อ); exception ใน redo ถูกกลืน
- **ตาราง**: อ่าน `salestaxinvoicesalestaxinvoice`, `gltxgltx`, `wfpiwfdilink`; เขียนทางอ้อมผ่าน predefine action ที่ redo

<a id="t12"></a>
## 12. สินทรัพย์ / ค่าเสื่อมราคา

> ค่าเสื่อมฝั่ง `AAFunction` / `REDScriptCalculate` ดู `FI-AC.md` §10

### `F_67_01_DepreciationRun(String txNo, int processyear, int processmonth)` + `F_67_02_CalculateDepreciation_StraightLine` — ค่าเสื่อมรายเดือนแบบเส้นตรงรายวัน
<sub>CoreFunction.java:4170, 4218</sub>

- **เรียกจาก**: `F_67_01_01_Update_AssetsItem.xml`: `F_67_01_DepreciationRun(txNo, from_fiscalyears, from_period)` → `DepreciationAssetItem`
- **ขั้นตอน/สูตร**:
  1. `from`/`to` = วันที่ 1/วันสุดท้ายของ `processmonth` (`setDateAsset`)
  2. query `DepreciationrunDepreciationrun dep` ⟕ `depreciationrundepreciationrundrepreciationglitem depgl` ⟕ `assetsclassassetsclass` (`glaccountcode=depgl.glaccountcode`) ⟕ `assetsassets` ⟕ `assetsassetsdepreciationitem asdep` (`assetsid`, `year=<y>`, `month=<m>`) WHERE `dep.txno=?` ∧ `depreciation_status='Y'` ∧ `asdep.depreciation IS NULL` (เดือนนี้ยังไม่คิด) ∧ ช่วง `startcal_date..endcal_date` ทับเดือน; `day_for_cal = DATEDIFF(min(endcal_date,to), max(startcal_date,from))+1`
  3. `amount = price_depreciation × day_for_cal / lifetime_depreciation` (lifetime หน่วยวัน; `depreciationmethodcode` ไม่ถูกใช้ — เส้นตรงเสมอ); `remaining = price_depreciation − acc_depreciation`; `remaining < amount` หรือ `remaining − amount < 1` → `amount = remaining`; ไม่ปัด
  4. แถว: `from_date`, `to_date`, `depreciation_amount`, `book_value = assets.book_value − amount`, `status="1"`, `flow_refdoctype = dep.txtype`, `flow_refodcno = txNo` (สะกดผิดในโค้ด), รหัส/ชื่อ assets + assetsclass
- **กรณีพิเศษ**: exception ถูกกลืน → คืนเท่าที่ได้; `lifetime = 0` → Infinity (ถูกจำกัดเป็น remaining) หรือ NaN ถ้า price = 0

### `setDateAsset(String type, int month, int year)` (+ `getDateBetweenMonth`, `getDate_endofmonth`) — วันเริ่ม/สิ้นงวด
<sub>CoreFunction.java:4310, 4153, 4230</sub>

- **เรียกจาก**: `F_53_01_Create_Gltx_From_PeriodEnd.xml` (`txDate = setDateAsset("after", processmonth−1, processyear)`), `F_67_01`
- **สูตร**: `"before"(m,y)` = วันที่ 1 ของเดือน m+1; `"after"` = วันสุดท้ายเดือน m+1 (m 0–11); m = 12 → `"after"` ได้ 31 ธ.ค. ปี y+1 (ไม่สอดคล้อง). `getDateBetweenMonth(m,y)` = `{วันสุดท้ายเดือน m−1, วันที่ 1 เดือน m+1}`; `getDate_endofmonth(d)` = `SELECT adddate(d,-1) FROM assetsassets LIMIT 1` → **null ถ้า `assetsassets` ว่าง**

<a id="t13"></a>
## 13. เลขที่เอกสาร / doccontrol / สถานะเอกสาร / generic CRUD

### `updateDoccontrol($F, String txNo[, boolean sequence])` — สถานะใบควบคุมเอกสารจากสถานะเอกสารลูก
<sub>CoreFunction.java:6161, 6165</sub>

- **เรียกจาก**: PluginControllerFacade action `updateDoccontrol` (`F_32_02_01_Collective_Update.xml`) → `sequence=false`; `updateDoccontrolSequence` (`F_32_02_01_Collective_Update_Sequence.xml`) → `true`
- **ขั้นตอน**:
  1. `DoccontrolFacade(txNo)` → `conf = loadDoccontrolConf(loadBPNameByTxNO(txNo), movementtypeCode)`
  2. `conf == null` → `checkdocstatus="unsuccess3"`; `now − createtime > 60 นาที` → `"unsuccess2"`
  3. ไม่งั้นต่อแถว `DocumentItem`: `state = loadStateByTxNo(flow_refdocno)` → `flow_refdocstatus`. `sequence`: state ไม่อยู่ทั้ง done/complete → `lineitem_status` `A`→`W`; อยู่ → `N`→`O`, อื่น→`S`; จากนั้นแถวแรกที่เป็น `A`/`W`/`O` → หยุด, เป็น `N` → ตั้ง `A` (เปิดแถวถัดไป)
  4. ทุก state ∈ `completestatuslist` → `"success"` (แต่มี `refdoc_status="error"` → `"unsuccess1"`); ไม่งั้นทุก state ∈ `donestatuslist` หรือ `error` → `"unsuccess1"`; ไม่งั้น `"wait"`
  5. `updateModel($F, "DoccontrolFacade", txNo, model)`
- **กรณีพิเศษ**: ความหมาย N/A/W/O/S ไม่ชัดจากโค้ด; `refdoc_status` ≠ `flow_refdocstatus`

### `loadDoccontrolConf` / `loadDoccontrolConfInit(bpName, movementtypeCode)`, `loadBPNameByTxNO`, `loadStateByTxNo`, `updateModel`
<sub>CoreFunction.java:6307, 6581, 6281, 6294, 6341</sub>

- `loadDoccontrolConf[Init]`: `SELECT donestatuslist, completestatuslist[, initstatuslist] FROM wfdoccontrolconf a WHERE a.bpname=? AND a.movementtypecode=?` → split `,` เป็น HashMap; ไม่เจอ → `null`. `Init` ใช้ใน JSP `util/wf-checkcondition-dc.jsp`: ทุก txNo ต้องมี state ∈ `initstatuslist` ไม่งั้น `/*er-clt-all-dc-01*/`
- `loadBPNameByTxNO`: `SELECT b.name FROM wfpiwfdilink a, wfpi b WHERE a.wfpiid=b.id AND a.wfditxno=?`; `loadStateByTxNo`: `SELECT state FROM wfdi WHERE txno=?`
- `updateModel($F, facade, key, md)`: `exec(facade, "update", "oldKey|model")`; exception ถูกกลืน — **คืน `true` เสมอ**

### `changeStateWFDIList(Models ms, String state, WFFunctionImpl $F)` / `getPIIDByTxNo` / `loadWFPIModelByTxNo` — สถานะ WFDI และ process instance
<sub>general/ActionList.java:293, MacroactionFunction.java:262, Customize_interface_function.java:257</sub>

- `changeStateWFDIList` → `WFControllerFacade.changeStateWFDIList(pi_ID=0, refList=ms[refTxNo,refTxType], state)` (exception กลืน); ผู้เรียก `sd/ActionList` 3 จุด — workflow XML เรียก engine action ตรง (~2,975 ครั้ง) ไม่ใช่ wrapper นี้
- `getPIIDByTxNo`: `select * from wfpiwfdilink where wfditxno=<txNo>` → `wfpiid` (0); `loadWFPIModelByTxNo`: `select b.* from wfpiwfdilink a, wfpi b where wfditxno=<txNo> and a.wfpiid=b.id` → Model/null (JSP ใช้สำเนาของตัวเอง)

<a id="t15"></a>
## 14. รายงาน / export helper

### `getReportPOS(String pos_report_id, String report_group_name, String username, String contextpath)` — HTML เมนูรายงานในหน้า POS
<sub>ReportFunction.java:30 (SQL :53)</sub>

- **เรียกจาก**: JSP `customize1|customize2|customize3/report/getreportgroup.jsp` (+ `getreportgroup - Copy.jsp`) เช่น `getReportPOS("1","Transaction Report",username,contextTheme)`
- **ขั้นตอน/สูตร**:
  ```sql
  SELECT c.displayname filterheader, REPLACE(c.pathurl,'_context_','<contextpath>') pathreport
  FROM pos_report a JOIN pos_report_detail b ON a.id=b.pos_reportid JOIN usermenu c ON b.usermenu_id=c.id
    LEFT JOIN wfreportbyposition d ON c.id=d.reportid LEFT JOIN employeeemployeesubpositionitem e ON d.erppositionid=e.POSITIONID
    LEFT JOIN employeeemployee f ON e.EMPLOYEEID=f.id
  WHERE a.id=<id> AND ('<username>'='s000' OR f.username='<username>') AND b.group_name='<group>' GROUP BY filterheader
  ```
  ไม่มีแถว → `""`; มี → `<div class='pos_report_in_box'>` + หัวกลุ่ม + ต่อแถว `<span onclick='selectmenu("{pathreport}&filter_report_type=pos_default","{filterheader}"); replacewithIframe();'>`
- **กรณีพิเศษ**: SQL error ถูกกลืน → null → `ms.size()` NPE; `s000` เห็นทุกรายงาน

<a id="t16"></a>
## 15. Utility / macro / interface customize

### `actionRedoProcess(HashMap h, REDFacade webFC, WFFunctionImpl wfFunction)` — สั่ง engine redo predefine action
<sub>MacroactionFunction.java:314</sub>

- `$VG = WFControllerFacade.loadSystemVariable(piID=0)` → `WFControllerFacade.doPerformRedoProcess(bp_Name|pi_ID|bp_FlowID|user_Name|user_Roles|user_Info|nameSpace("")|param{$VG, model, txType, txNo, flow_orderno, predefine_action, skip_action})`; exception กลืน. ผู้เรียก: `adjusttax_create_revert_GLTX`

### `general.ActionList.querydata(String sql, String datatype)` — SQL helper ของ fi/sd ActionList
<sub>general/ActionList.java:40</sub>

- ผู้เรียก `fi/ActionList` (~22), `fi/ConditionList` (2). มีคำ `SELECT|select|WITH|with` → ขึ้นต้น `"select "`/`"with "` = query (คอลัมน์ uppercase) ไม่งั้น executeUpdate. **SQL ที่ไม่มีคำ select/with เลย (เช่น `delete from x`) ไม่ถูกรันและไม่ error**

### `Customize_interface_function` — lookup ตัวแปร/ผู้ใช้สำหรับ POS
<sub>Customize_interface_function.java:20–234</sub>

- เรียกแบบระบุคลาสเฉพาะ `getTerminalID` (session `terminalModelInfoKey.cpuID`) และ `executeQueryCustomize` จาก `customizemainmenu/maincustomizemenu.jsp`, `mainmenuguiposdetail.jsp`; เมธอดอื่น JSP เรียกชื่อเดียวกันแต่ไปที่สำเนาใน `customize1/customize_interface_function.jsp`
- `getRetailParameterValueMapByGroupName(g)` ← `redretailvariable` (key `name` หรือ `name|name2`), `getPOSParameterValueMapByGroupName(g[,section])` ← `redposvariable`; `variable_data_type='number'` → Integer (ไม่ได้ → 0); NULL name2/data_type → NPE
- `getPOSOutletInfo` ← outlet+branch+storagelocation (active); `getMappingVariableValue` ← `btncvariable`; `getPropertyFieldMap` ← `btncpropertyfieldmap`; `getUserInfoModel` ← `employeeemployee` by remoteUser (cache session `SESSION_GETUSERINFOMODEL`)
- `getSalepersonInfoModel`: SQL `WHERE AND A.username=…` **ผิดไวยากรณ์ → error ทุกครั้ง**; `getSalepersonFilterOutletInfoModel`: พนักงานขายใน sale group เดียวกับ outlet ใน session `mainpageposparametervalue`
- `getLoginOutletList`: UNION ของ (1) `view_all_branch='Y'` ทุก outlet (2) outlet ในสาขาตัวเอง (3) `employeeemployeeoutletitem` (4) `employeeemployeebranchitem.BRANCH_CHECK_OUTLET='1'`

<a id="t17"></a>
## 16. Plugin engine actions (`PluginControllerFacade`)

> รายละเอียดชั้น posting/summary ดู `../02-posting-engine.md`; action กลุ่ม `GEN_FI_*`, netting, มัดจำ AR1, `changeStateParent*` อธิบายเชิงลึกใน `FI-AC.md` §2–4 และ §11

EJB `red.plugin.engine.plugincontroller.PluginControllerFacadeEJB` เรียกจาก XML: `<action-handler-ejb facade="PluginControllerFacade" action="X" parameter-list="a_1|b_1|…"/>` ค่าใส่ไว้ก่อนใน `<pre-process>` (`$P..{"a_1", …}`) และ **จับคู่ตามตำแหน่ง ไม่ใช่ชื่อ**. ส่วนใหญ่คืน `"success"` และ **กลืน exception คืน `"error"`** (workflow ไม่ rollback); ที่ throw `RemoteException`: doPostingProcess, doCancelPostingProcess, doRevertRefPostingProcess, updateDoccontrol(Sequence), updateSerialnumber, undoSerialnumber, GEN_SD_UpdateSTX_Reserve_fromOB5, debugLog

### `doPostingProcess(Model $P, Model RED_DATAFROM, String aPostTxFacade, String aPostingFacade, String aPostingMapFrom, String aPostingMapTo, String aPredefineNameCR, String aPredefineNameDR[, String aDoctypePosting])` — โพสต์ ledger แบบ "กลับรายการเดิมแล้วโพสต์ใหม่"
<sub>PluginControllerFacadeEJB.java:84 (8 พารามิเตอร์ → ตัว 9 ด้วย aDoctypePosting=""), :153; แกน PostingProcess.java:28 `doPosting` → :36 `doPostingProcess`</sub>

- **จุดประสงค์**: ให้ ledger สะสม (ต้นทุน MA/ST, สต็อก, งบประมาณ, GL internal order, ทอง, แต้มสมาชิก) สะท้อนเอกสารต้นทางล่าสุด ผ่าน "เอกสาร update": ถ้าเคยโพสต์ → สร้างเอกสารกลับรายการ (dr↔cr) โพสต์ก่อน แล้วสร้างเอกสารใหม่จากข้อมูลปัจจุบันโพสต์ซ้ำ → re-post ได้ไม่ซ้ำซ้อน
- **เรียกจาก**: 30 ไฟล์ (44 ครั้ง) — `predefineaction/FT_19_04_01_StockProcedurePost_GR_GI.xml`, `FT_19_04_04_CostingProcedurePost_Pricechange.xml`, `FT_60_04_03_GlInterOrderProcedurePost_GR.xml`, `GEN_CO_FTM_002_POSTBG.xml`, `QPR_M_001_PostBudget.xml`
- **Input**: `paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1[|aDoctypePosting_1]` — `actionmainMD = ::RED:DATAFROM::`, ตำแหน่ง 7 = predefine กลับรายการ, 8 = predefine โพสต์, 9 = `::RED:DATAFROM::.getString("txType")` (บางไฟล์ตั้งชื่อสลับแต่ตำแหน่งถูก). อ่าน `txNo, txType, flow_refdoctype, flow_refdocno` และ `$P.pi_ID`
  - ตัวอย่าง FT_19_04_01: `MacostupdateFacade`→`MacostFacade` (`MacostupdateModel`→`MacostMovementModels`, `F_17_05_01_CreateMCU_Revert_GR_GI` / `F_17_04_01_CreateMCU_GR_GI`); `StcostupdateFacade`→`StcostFacade` (F_18_…); `StockupdateFacade`→`PoststockFacade` (F_19_…)
  - คู่ที่ใช้ (ครั้ง): Budgetupdate→Postbudget 10, Gltxinternalorder→Postglinternalorder 8, Stockupdate→Poststock 3, Macost/Stcost ×(update, transit, company) 2 ต่อชุด, Stocktransit 2, Stockcompany/Memberpoint/Goldsaving(+company)/Goldpaidstock/Golddepstock/Goldavastock 1
- **ขั้นตอน/สูตร**:
  1. ถ้า `aDoctypePosting` ≠ "":
     ```sql
     update <txType><txType> set SYSTEM_REF_DOCS='START_<aPostingFacade>',
       SYSTEM_REF_DOCS_histry=concat(SYSTEM_REF_DOCS_histry,'|','START_<aPostingFacade>:<timestamp>') WHERE TXNO='<txNo>'
     ```
  2. lock ต่อ `aPostingFacade` (`PostingProcessSynchronized`)
  3. **Step1** หาโพสต์ปัจจุบันใน `aPostTxFacade`: `flow_refdoctype=<txType>,flow_refdocno=<txNo>,status=success` (GR/GI ที่ `flow_refdoctype=TSO` ใช้ `parent_refdoctype/parent_refdocno`)
  4. ถ้าพบ: **Step2** `Model2ModelUtil.setpredefineModel(aPredefineNameCR, …, <เอกสารเดิม>)` + `exec create` (เช่น F_17_05_01: `dr=$ITEM.cr`, `cr=$ITEM.dr`, `movementtypeCode="BE-02"`) → **Step3** state `success` (`changeStateWFDIList`) → **Step4** เอกสาร update ทุกใบที่ flow_ref เดียวกันและ `success` → `success1` (post) / `cancel` (cancelpost) → **Step5** `Model2ModelUtil.convert(MapFrom, MapTo)` (documentmapping เช่น `MacostupdateModel2MacostMovementModels.xml`: 1 movement ต่อ MaterialItem — `material/storagelocation/stockstatus/batchnumber/serialnumber` ID, `detailorderno`, `dr`, `cr`) → `exec(aPostingFacade,"repost_None2Begin")` → `monthEnd`
  5. **เฉพาะ post (Step6–8)**: `setpredefineModel(aPredefineNameDR, …, RED_DATAFROM)` (เช่น F_17_04_01: `txType="MCU"`, `BE-01`, `dr=cost_amount` ถ้า GR/GD, `cr=cost_amount` ถ้า GI) → `success` → convert → `repost_None2Begin` → `monthEnd`
  6. `repost_None2Begin` (ตัวอย่าง Macost): INSERT `macostmacostmovement`; `UPDATE macostmacostsummary SET DR=DR+?, CR=CR+?, OPENDR=OPENDR+?, OPENCR=OPENCR+? WHERE PROCESSMONTH/PROCESSYEAR(จาก txdate) + MATERIAL, STORAGELOCATION, STOCKSTATUS, BATCHNUMBER, SERIALNUMBER`; ไม่โดนแถว → INSERT (ไม่ได้ → throw "can't insert MacostSummary Summary"); ค่าเงิน 5 ตำแหน่ง
  7. `updateStatePosting(…,"END")`; exception หลุดถึง EJB → `"ERROR"` + throw
- **ตาราง**: เอกสาร update ของ `aPostTxFacade`; ledger `<x><x>movement`, `<x><x>summary`, `<x><x>summarymonthend`; `<txType><txType>.SYSTEM_REF_DOCS(_histry)`
- **System parameter**: —
- **กรณีพิเศษ**:
  - ⚠️ `PostingProcess.doPostingProcess` จับทุก exception → `return false`, `doPosting` คืน model ว่างเสมอ → EJB ยังเขียน `END`; ขั้นที่ทำไปแล้วค้างครึ่งทางได้ (มี container transaction ครอบหรือไม่ — ไม่ชัดจากโค้ด)
  - `getModelFromReturn` คืนค่าเมื่อ `WFDIReferenceUpdateList` มี 1 แถวพอดี มิฉะนั้น null → NPE → ถูกกลืน
  - ถ้ามี update `success` หลายใบต่อ key → กลับรายการแค่ใบเดียว (ใบไหน ไม่ชัด) แต่ Step4 ปิดทุกใบ
  - กลไกคู่ขนาน: `confirmGR/GI/Adjuststock/PRC` โพสต์สต็อกตรงด้วย JDBC (ไม่ผ่าน PostingProcess)

### `PostingProcess.monthEnd(Models postMapMDs, String aPostingFacade)` — ยกยอดยกมาเมื่อโพสต์ย้อนหลัง
<sub>PostingProcess.java:228 (:218 checkDOMonthEnd, :274 doMonthEnd, :372 getFieldList)</sub>

- **จุดประสงค์**: movement ที่ txdate อยู่เดือนก่อน → คำนวณ OPENDR/OPENCR ของเดือนถัดๆ ไปใหม่ เฉพาะคีย์ที่ถูกโพสต์
- **เรียกจาก**: ภายใน doPosting ทั้ง 3 โหมด
- **Input**: movement models (`txdate`, `objectName`, ค่าคีย์)
- **ขั้นตอน/สูตร**:
  1. ข้ามถ้าชื่อ facade (lowercase) มี `budget`, ขึ้นต้น `stcost`, มี `gltx` หรือ `specialledger`; lock ต่อ facade
  2. ต่อ movement: ถ้าเดือน/ปีของ txdate ≥ เดือนปัจจุบัน → **return ทั้ง method** (⚠️ movement ถัดไปไม่ถูกยกยอด); มิฉะนั้นวนทุกเดือน m จนถึงเดือนปัจจุบัน−1 → `doMonthEnd`
  3. `<s>` = `<x><x>summary`; คีย์ = ทุกคอลัมน์ยกเว้น `DR, CR, OPENDR, OPENCR, DR2, CR2, OPENDR2, OPENCR2, PROCESSMONTH, PROCESSYEAR, MODIFIEDTIMESTAMP` (อ่านจาก `SELECT * … LIMIT 1` — ตารางว่าง → SQL พัง); `<kw>` = `AND COL=<ค่า>`; n = m+1 (13→1, ปี+1)
     ```sql
     DELETE FROM <s>monthend;  -- error → CREATE TABLE <s>monthend AS SELECT * FROM <s>
     INSERT INTO <s>monthend (<keys>,PROCESSMONTH,PROCESSYEAR,OPENDR,OPENCR,OPENDR2,OPENCR2)
       SELECT <keys>,n,ny,(OPENDR+DR),(OPENCR+CR),(OPENDR2+DR2),(OPENCR2+CR2) FROM <s> WHERE PROCESSYEAR=y AND PROCESSMONTH=m <kw>;
     INSERT INTO <s>monthend (<keys>,PROCESSMONTH,PROCESSYEAR,DR,CR,DR2,CR2)
       SELECT <keys>,n,ny,DR,CR,DR2,CR2 FROM <s> WHERE PROCESSYEAR=ny AND PROCESSMONTH=n <kw>;
     DELETE FROM <s> WHERE PROCESSYEAR=ny AND PROCESSMONTH=n <kw>;
     INSERT INTO <s> (…) SELECT <keys>,PROCESSMONTH,PROCESSYEAR,
       IF(SUM(OPENDR)>SUM(OPENCR),SUM(OPENDR)-SUM(OPENCR),0), IF(SUM(OPENCR)>SUM(OPENDR),SUM(OPENCR)-SUM(OPENDR),0),
       SUM(DR),SUM(CR), <เหมือนกันสำหรับ *2> FROM <s>monthend GROUP BY <keys>,PROCESSMONTH,PROCESSYEAR;
     ```
     (ไม่มีคอลัมน์ `*2` → fallback แบบไม่มี `*2`); ยอดยกมาถูก net
- **ตาราง**: เขียน `<x><x>summary`, `<x><x>summarymonthend` (scratch)
- **System parameter**: —
- **กรณีพิเศษ**: O(แถว × เดือน)

### `doCancelPostingProcess(Model $P, Model RED_DATAFROM, String aPostTxFacade, String aPostingFacade, String aPostingMapFrom, String aPostingMapTo, String aPredefineNameCR)` — ยกเลิกโพสต์
<sub>PluginControllerFacadeEJB.java:175 → `PostingProcess.doPosting(…,"cancelpost")`</sub>

- **จุดประสงค์**: ยกเลิกเอกสารต้นทาง → กลับรายการโพสต์ปัจจุบัน และปิดเอกสาร update ทั้งชุดเป็น `cancel`
- **เรียกจาก**: 34 ไฟล์ (71 ครั้ง) — `predefineaction/FT_19_05_01_StockProcedurePost_Undo_GR_GI.xml`, `FT_41_05_01_SubledgerProcedurePost_Undo_ARU_APU.xml`, `GEN_CO_FTM_003_CANCEL_POSTBG.xml`, `LOAD_GR_UNPOSSTOCK_TSO.xml`, `QPR_M_003_UnPostBudget.xml`
- **Input**: 7 ตำแหน่ง `paramP|actionmainMD|aPostTxFacade|aPostingFacade|aPostingMapFrom|aPostingMapTo|<predefine กลับรายการ>` (ชื่อตัวที่ 7 ใน XML มีทั้ง `aPredefineNameRevert_n`/`aPredefineNamePost_n`/`aPredefineNameCR_n`); คู่ facade เดียวกับ doPostingProcess + `Arsubledgerupdate→Postarsubledger`, `Apsubledgerupdate→Postapsubledger`
- **ขั้นตอน/สูตร**: Step1–5 ของ doPostingProcess, finalStatus = `cancel`; ไม่มี Step6–8 และไม่เรียก updateStatePosting; ไม่พบ update `success` → ไม่ทำอะไร
- **ตาราง**: เหมือน doPostingProcess
- **System parameter**: —
- **กรณีพิเศษ**: error ถูกกลืน; คืน model ว่าง

### `doRevertRefPostingProcess(Model $P, Model RED_DATAFROM, Models aDocList, String aPostTxFacade, String aPostingFacade, String aPostingMapFrom, String aPostingMapTo, String aPredefineNameRevert)` — ตัด/คืนยอดงบของเอกสารอ้างอิง (PR→PO→AP)
<sub>PluginControllerFacadeEJB.java:187 → `doPosting(…, RED_REF_DATAFROM, …, "revert_ref_post")` (PostingProcess.java:51)</sub>

- **จุดประสงค์**: เอกสารใหม่อ้างอิงเอกสารที่จองงบแล้ว → โพสต์ BGU ตัดยอดของเอกสารอ้างอิงตามมูลค่ารายการที่อ้าง (REVERT) หรือคืนยอดตอนยกเลิก (UNREVERT) โดยไม่แตะโพสต์เดิม
- **เรียกจาก**: 8 ไฟล์ — `predefineaction/GEN_CO_FTM_004_REVERT_REF_POSTBG.xml`, `GEN_CO_FTM_004_UNREVERT_REF_POSTBG.xml`, `QAP_M_002_revertBudgetPO.xml`, `QPO_M_004_revertPostingProcessPR.xml`, `MatchOrder_API_UPDATE_PO_UNDO.xml`
- **Input**: `paramP_1|actionmainMD_1|aDocList_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1`; ทุกไฟล์ `BudgetupdateFacade`/`PostbudgetFacade`/`BudgetupdateModel`/`PostbudgetMovementModels`; `aDocList = LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")`; predefine `GEN_CO_FTP_004_REVERT_REF` / `GEN_CO_FTP_004_UNREVERT_REF`
- **ขั้นตอน/สูตร**:
  1. `aDocList.groupBy("txNo,txType")`, ข้าม txNo ว่าง
  2. ต่อเอกสารอ้างอิง R: ต้องมี update `flow_refdoctype=<R.txType>,flow_refdocno=<R.txNo>,status=success` ไม่งั้นข้าม
  3. ตั้ง `RED_DATAFROM.revert_ref_txtype/revert_ref_txno = R` → สร้าง BGU จากเอกสารปัจจุบัน: `flow_ref = R`, `BE-02`, `BudgetItem = MaterialItem.findAll("flow_refdocno", R.txNo)`; REVERT `cr = netamount_before_vat`, UNREVERT `dr = netamount_before_vat`
  4. `success` → convert → `PostbudgetFacade.repost_None2Begin` (monthEnd ข้ามเพราะ budget)
  5. ไม่มี Step4 (ไม่ปิดโพสต์เดิมของ R) และไม่มี Step6–8
- **ตาราง**: budgetupdate (BGU), ledger postbudget, state WF
- **System parameter**: —
- **กรณีพิเศษ**: หลัง revert มี BGU `success` หลายใบต่อ R → ถ้า R ถูก re-post ด้วย doPostingProcess ภายหลังจะเจอปัญหา "หลายใบ" ข้างบน

### Action อื่นๆ (ตารางสรุป)
"XML ใช้" = จำนวนครั้งใน workflow XML; `\|` = ตัวคั่น parameter-list; DC = `doccontroldoccontrol`

**ภาษี GEN_FI_* / OB5 / CN-DN** (delegate `FIFunction`, รับ txNo)

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `GEN_FI_Create_OTX_BY_STX_add` | 1 | `paramP_1` | `F14_…`: STX → INSERT `outputtaxoutputtaxoutputtaxitem` ใน OTX เปิด (`status not in (success,active,cancel)`) งวด = ปี/เดือน txdate + `vat_branchcode` (+ `posidCode` ถ้า branch/POS `IS_VAT='Y'`); STX-04/06 กลับเครื่องหมาย; `detailorderno = MAX+100` |
| `GEN_FI_Create_OTX_BY_STX_add_SUMheader` | 2 | `paramP_2`/`_3` | `UPDATE outputtaxoutputtax SET VAT_AMOUNT, NETAMOUNT_BEFORE_VAT = SUM(item)` |
| `GEN_FI_Create_OTX_BY_STX_delete` | 1 | `paramP_1` | `DELETE … outputtaxitem WHERE flow_refdocno=<STX>` |
| `GEN_FI_Create_OTX_BY_STX_clear_amount` | 1 | `paramP_2` | item ของ STX → `netamount_before_vat=0, vat_amount=0` |
| `GEN_FI_Create_ITX_BY_PTX_add` | 1 | `paramP_1` | PTX → INSERT `inputtaxinputtaxinputtaxitem` ใน ITX เปิด งวด = ปี/เดือน **createtime**, branch = `taxinvoice_customer_vatbranchCode`; PTX-04/06 กลับเครื่องหมาย |
| `…_add_taxinvoicedate` / `…_add_nextMonth` | 1 / 1 | `paramP_1` / `paramP_5` | งวด = txdate / createtime+1 เดือน |
| `…_add_SUMheader` (+`_taxinvoicedate`, `_nextMonth`) | 1 ต่อตัว | `paramP_2`/`_2`/`_6` | `UPDATE inputtaxinputtax SET VAT_AMOUNT, NETAMOUNT_BEFORE_VAT, CLAIM_VAT, UNCLAIM_VAT, PROHIBIT_VAT = SUM(item)` |
| `GEN_FI_Create_ITX_BY_PTX_delete` | 1 | `paramP_1` | ลบ ITX item ของ PTX แล้ว re-sum header |
| `GEN_FI_Create_ITX_BY_PTX_delete_fromAP` | 0 | — | ลบ ITX item ของ PTX ที่อ้าง AP; ⚠️ WHERE ใช้ ITX txno แทน PTX txno |
| `GEN_FI_M_Update_ITX_from_ATX` | 2 | `paramP_1` | ATX-01 → copy `adjusttaxadjusttaxinputtaxitem` เข้า ITX `inputtax_txno`; อื่นๆ → outputtaxitem เข้า OTX `outputtax_txno` |
| `GEN_FI_Create_ITX_BY_ATX_delete` | 2 | `paramP_6` | ลบ item ตาม flow_refdocno; ⚠️ เช็ค `ATX-02` → inputtax (add ใช้ ATX-01) |
| `GEN_SD_UpdateSTX_Reserve_fromOB5` | 0 (XML เรียก FIFunction ตรง 2 ไฟล์) | — | `balance = tax_netamount_after_vat − (check_used_amount + cn_amount + reserve_amount)`; `round(balance,2) < round(cn_used_amount,2)` → `check_reserve=1`; ผ่านทุกแถว → `RESERVE_AMOUNT += cn_used_amount, RESERVE_QTY += cn_qty` |
| `GEN_SD_UpdateSTX_unReserve_fromOB5_undo` | 1 | `paramP_1` | AR5/OB5/TSR2 → `RESERVE_* -=` |
| `GEN_FI_OB5_Update_UsedAmount_STX` (+`_undo`) | 1 / 1 | `paramP_1` | `check_used_amount/qty +=` (OB5 ลด RESERVE_* ด้วย); undo `-=` |
| `F_32_02_03_Update_CN_DN_amount` (+`_UNDO`) | 1 / 1 | `paramP_1` | AR5 → STX item `settlement_amount, cn_amount += cn_used_amount` (+`cn_qty` ถ้า AR-13/14/21); AR6 → `dn_amount +=`; คำนวณ `settlement_status`/`cn_status` = (after_vat > ยอด ? 1 : 0); UNDO กลับเครื่องหมาย |

**ยืนยัน/ยกเลิก GI GR PRC Adjuststock** (`MMFunction`)

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `confirmGR` | 7 | `txNo_1\|txType_1` | 1 JDBC transaction: เช็คสต็อก (ไม่ผ่าน → `wait`) → RefOrderKey serial → serial master → `Update_Macost_from_GR` → `poststock` (poststock + poststockcompany movement/summary); error retry ≤10 → `wait1` |
| `confirmGI` | 11 | `txNo_1\|txType_1` | เหมือนกัน + `postdate`; TSO เข้าเกณฑ์ → TSO `active0`; `Update_Macost_from_GI` |
| `confirmAdjuststock` | 4 | `txNo_1\|txType_1` | เติม branch/document_category → ต้นทุน → serial → ไม่ผ่าน `wait` / ผ่าน `poststock` (amount 0) |
| `confirmPRC` | 4 | `txNo_1\|txType_1` | `Update_PricechangeAction` → `poststock`; ไม่ผ่าน `wait` |
| `cancelGR` / `cancelGI` / `cancelAdjuststock` | 5 / 11 / 4 | `txNo_1\|txType_1` | `wait_cancel` → เช็คสต็อก (ไม่ผ่านคืน state) → `unPoststock` (movement ติดลบ, summary ลด, movement เดิม `status='U'`); GI จาก TSO → `updateTSOReferencesOnCancelGI`; AJ → `undoSerialnumber` + `cancel` |
| `cancelPRC` | 8 | `txNo_1\|txType_1`/`_4` | `wait_cancel` → `unPoststock` → `cancel`; error → `success` |

**ต้นทุน**

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `Update_Macost_from_GR` | 7 | `paramP_1` | `MMFunction`: `cost_per_unit` ตาม `CALCULATE_COST`/movementtype (ST/MA/order; GR-33-3/4 ข้าม; GR-35 จาก WIP) → `cost_amount = cost_per_unit × handling_quantity` → UPDATE item + header (error แค่ log) |
| `Update_Macost_from_GI` | 2 | `paramP_1` | ฝั่ง GI ใช้ `F17_02_CheckConfigMACostUnitUpdate`/`F18_02_…` |
| `Update_Cost_OBMat_from_SkuItem` / `…IBMat…` | 3 / 3 | `paramP_7`… | `GoldtradeFunction`: OB/IB มี MaterialItem 1 แถว → `cost_per_unit = Σcost_amount / Σquantity` ของ SkuItem → update |
| `update_cost_parentGR` | 1 | `paramP_1` | `MMFunction.update_cost_parent_GR_GI`: ส่ง cost กลับ OB/IB (materialitem หรือ skuitem ตาม `MOVEMENTTYPE_GI_SKUITEM`/`MOVEMENTTYPE_GR_SKUITEM`) หรือ TSO |
| `Update_Cost_OB_AR_STX_By_Gi` | 0 | — | UPDATE ต้นทุน OB/AR reference item จาก GI |

**Serial** (logic อยู่ใน `SerialNumberFunction` — นอกขอบเขตเอกสารนี้)

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `Update_RefOrderKey_Serialnumber` | 52 | `txNo_n\|txType_n` | `SerialNumberFunction`: ตั้ง `ref_orderkey` = detailorderno ใน `<doc><doc>serialnumberitem` |
| `Update_AJRefOrderKey_Serialnumber` | 1 | `txNo_2\|txType_2` | เหมือนกันสำหรับ AJ + `cost_amount = Σ serial price`, `cost_per_unit = cost_amount / HANDLING_QUANTITY` |
| `updateSerialnumber` / `undoSerialnumber` | 1 / 1 | `paramP_1` | `doUpdateSerialnumber(…,"post"/"unpost")` อัปเดต serial master |

**changeStateParent*** (`FIFunction` ยกเว้นที่ระบุ; เปลี่ยน state ผ่าน `changeStateWFDIList`)

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `changeStateParentAR3` | 7 | `txNo_10\|status_10` | `active` + AR `vat_type=0` → DC (`flow_refdocno=AR`, ไม่ cancel) → `active1` |
| `…AP3` / `AP7` / `AP1` / `AP5` / `AR1` | 7 / 14 / 7 / 7 / 1 | `txNo_n\|status_n` | `active` (AP3/AP7) หรือ `active1` (AP1/AP5/AR1) → DC → `active1` |
| `changeStateParentAR5` | 7 | `txNo_10\|status_10` | `active` → DC `active1`; ⚠️ query ตาราง `apap` ด้วย txNo ของ AR |
| `changeStateParentAR7` | 14 | `txNo_9\|status_9` | `active`: `internal_refdoctype` ขึ้นต้น `NTG:` → nettingtrade `wait_ar`→`success_ar`; ไม่ใช่ → DC `active1` |
| `changeStateParentSO` / `PO` | 6 / 5 | `txNo_2\|status_2` / `txNo_7\|status_7` | active1..5 → DC (`PARENT_REFDOCNO`) → SO: `wait3` (refdocno `LD:`) หรือ `new1`; PO: `new1` |
| `changeStateParentSTX` | 3 | `txNo_4\|status_4` | active/activeS/success → DC ของ AR → `active1` |
| `changeStateParentGI` | 5 | `txNo_6\|status_6` | `wait` → DC `active2`→`active3`; `success` → WIP GI-33/34 → `success_gi1/2/3`; `wait_gi`/`wait_OB` → ggwsellstock → `active`/`active1` |
| `changeStateParentGR` | 1 | `txNo_4\|status_4` | `success` → WIP GR-33/35 → `success_gr1/2`, DC GR-35 → `active2`; `wait_IB` → sellstock → `success_IB` |
| `changeStateParentIB` / `OB` / `OB5` | 2 / 2 / 2 | `txNo_n\|status_n` | `MMFunction`: active1/2, active1, active1CN → DC (`parent_refdocno`, `new`) → `new1` |
| `finishUpdateAR_Flow_AR5` | 7 | `ar_txno_8` | มี STX → STX `new`; ไม่มี → `UPDATE arar SET check_status=1` |
| `finishUpdateAR5_Flow_STX` | 1 | `ar_txno_6` | `finishUpdateCheckStatusAR`: `check_status=1` |
| `changeStateFlowrefOBAfterCreate` / `…Undo` / `…OBConfirm` | 0 | — | `sd.ActionList`: state SO ใหม่จาก flow `GEN_SD_001/confirmSO` + Σstatus + `arap_status` (เช่น `active2P`, `successAR2P`, `active1P`) |

**Netting / มัดจำ / ฝากขาย** (`FIFunction`)

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `UpdateARNettingAll` | 1 | `paramP_22` (PV) | `pvpvarapnettingitem` → AR item `pay_amount +=`, `status = pay ≥ after ? '0':'1'`; AR ครบ → `success`; อัปเดต `ararinvoiceitem`, STX header/item `pay_amount`; STX ครบ → `active*`→`success*` |
| `UpdateARNettingAllUndo` | 7 | `paramP_16`… | กลับยอด; AR → `activeP/active` หรือ `active1P/active1`; STX `success*`→`active*` |
| `UpdateAPNettingAll` | 3 | `paramP_25`… (RV) | `rvrvarapnettingitem` → AP item เหมือนกัน; AP3 พิเศษ → `successT`; ตาราง `simulate_pvpvreferencetaxinvoiceitem_arapnetting`; `apapinvoiceitem`, PTX `pay_amount/settlement_amount/settlement_status` |
| `UpdateAPNettingAllUndo` | 3 | `paramP_16` | กลับยอดข้างบน |
| `UpdateAR1_deposit_settlementAmount` | 2 | `paramP_2`/`_4` | `arardeposititem → STX → RV → AR1 item`: `settlement_amount +=`, `settlement_status`; AR1 ครบ + `success` → `settle_success` |
| `…_undo` | 2 | `paramP_4`/`_6` | `settlement_amount -=` (⚠️ status = `'1'` ทั้งสองกิ่ง); `settle_success` → `success` |
| `UpdateRV_AP5_Consign_Decrease` | 1 | `paramP_3\|txNo_3` | เติม MaterialItem ของ RV = ยอดค้าง AP5 (`activeP`); ส่วนเกินจ่าย → แถว material `CONSIGNMENTGOLD_MATERIAL_REVENUE`; ReferenceTaxInvoiceItem จาก `apapinvoiceitem` → `RvFacade.update` |

**อื่นๆ**

| action | XML ใช้ (ครั้ง) | parameter-list | ทำอะไร / delegate |
|---|---|---|---|
| `updateDoccontrol` / `updateDoccontrolSequence` | 1 / 1 | `paramP_1` | `CoreFunction.updateDoccontrol`: ไม่มี config → `unsuccess3`; เกิน 60 นาที → `unsuccess2`; ทุก item อยู่ `completestatuslist` → `success`; done/error → `unsuccess1`; อื่นๆ `wait`; Sequence: `lineitem_status` A/W/N/O/S |
| `updatePOSOB_Stockstatus` | 3 | `paramP_1` | POS OB ที่ GI `success` + GI item `status='3'` → `STATUS_STOCK='Y'` |
| `adjusttax_create_revert_GLTX` | 1 | `paramP_1` | `MacroactionFunction`: รัน `FT_48_06_14_CreateGltx_STX` ต่อ STX ของ ATX (ATX-04 → `FT_48_05_GltxProcedurePost_Undo`); ⚠️ รันในนาม user ฮาร์ดโค้ด `s000` + role admin |
| `GEN_TRADEX_Create_GoldPaidStockByRv` | 1 | `rvTxNo_1` | `TradexFunction`: RV→AR→SO ยังไม่มี GPS-01 → สร้าง `goldpaidstock` (`amount = qty × price_per_unit`) |
| `debugLog` | 2 | `paramP_1` | log แล้วคืนข้อความ |
| `runMRP1` / `runROP` | 0 | — | stub ว่าง |

<a id="t18"></a>
## 17. Config components (pricingprocedure / promotion / discountformula / accountingformular)

ทั้ง 6 component เป็นโค้ด generate — **CRUD ล้วน ไม่มี logic พิเศษ**; header มีคอลัมน์มาตรฐาน (`CODE, NAME, STATUS, USAGESTATUS, DESCRIPTION, BUSINESSENTITY*` ฯลฯ), item มี `<Header>ID, DETAILORDERNO`

### `red-pricingprocedure` — ลำดับ condition group ของการหาราคา
<sub>PricingprocedureDAO.java:535 (header), :196 (item)</sub>

- **ตาราง**: `pricingprocedurepricingprocedure`; `pricingprocedurepricingprocedurecalculationtypeitem` (`FIELD_NAME, REMARK, CONDITIONGROUPID/CODE/NAME`)
- **ผู้ใช้**: `movementtypemovementtype.PRICINGPROCEDURECODE` → `CoreFunction.F02_02_getPriceConditionData` อ่าน item `where a.code=<code> [and b.field_name in (...)] order by b.detailorderno` วน condition group คืนผลกลุ่มแรกที่หาได้ (CG01/CG07–CG011 = ราคาทองฮาร์ดโค้ด); อ่าน `uom_type` ที่ DAO ไม่มี (ไม่ชัด)

### `red-promotion` — โปรโมชั่น
<sub>PromotionDAO.java (generate)</sub>

- **header** `promotionpromotion`: + `VALID_FROM, HAVE_VALID_TO, VALID_TO, MIN_SALE_QUANTITY, MIN_SALE_AMOUNT, CALCULATION_TYPE, CHECK_MATERIAL_CONDITION, SPECIALCONDITION_CHECK, FREE_GIFT_QUANTITY, BAHT_EQUAL_1POINT, POINT_EQUAL_1BAHT, SHARE_EXPENSE, RATIO_EXPENSE, SETTLE_METHOD, AGREEMENTMASTER*, PROMOTIONTYPE*`
- **item 17 ตาราง** (prefix `promotionpromotion`): เงื่อนไข `materialconditionitem`, `outletconditionitem`, `conditionitem`, `planningitem`; ท้ายบิล `totaldiscountamountbyquantityitem/byvalueitem`, `totalunitdiscountbyquantityitem`, `totaldiscountratebyquantityitem/byvalueitem`; รายชิ้น `pricebyquantityitem/byvalueitem`, `itemdiscountratebyquantityitem/byvalueitem`, `itemdiscountamountbyquantityitem/byvalueitem`; ของแถม `freegiftbyquantityitem/byamountitem` — เกณฑ์ `SALE_QUANTITY|SALE_AMOUNT` + ค่าส่วนลด + `MAX_*`
- **ผู้ใช้**: `PromotionFunction.loadpromotionExtra/calculatePromotionExtra` (`usagestatus='release'`, ช่วงวัน, `MIN_SALE_*`, AM01–03) — ดู หัวข้อ 8

### `red-promotiontype` — สวิตช์ชนิดการคำนวณโปรโมชั่น
<sub>PromotiontypeDAO.java</sub>

- **ตาราง**: `promotiontypepromotiontype`: flag `EXTRA_DISCOUNT_CASH/UNIT/RATE_BY_QTY|AMOUNT, PRICE_BY_*, ITEM_DISCOUNT_RATE/CASH_BY_*, FREEGIFT_BY_*, WARANTY`
- **ผู้ใช้**: flag `'Y'` เปิดตารางขั้นที่ตรงกันของ promotion ใน PromotionFunction

### `red-promotioncreditcard` — โปรผ่อนบัตรเครดิต
<sub>PromotioncreditcardDAO.java</sub>

- **ตาราง**: `promotioncreditcardpromotioncreditcard` (`INTEREST_CUSTOMER, INTEREST_SHOP, INSTALLMENT_MONTH, MIN_CREDITCARD_SWIPE, STARTDATE, ENDDATE`); `…detailitem` (`PROMOTION*, CREDITCARDTYPE*`)
- **ผู้ใช้**: ไม่พบใน Java plugin / predefine XML

### `red-discountformula` — สูตรส่วนลดแบบขั้น
<sub>DiscountformulaDAO.java</sub>

- **ตาราง** (prefix `discountformuladiscountformula`): `conditonitem` (สะกดตามต้นฉบับ: material/group, outlet, shift, customer/group, membertype, channel), `discountpriceitem` (`PRICE_PER_UNIT`), `discountamountitem` (`RECEIPT_VALUE, ADDITION_VALUE, CHANNEL_COST`), `discountpercentquantityitem`/`discountpercentvalueitem` (`SALE_QUANTITY|RECEIPT_VALUE, DISCOUNT_RATE, CALCULATION_TYPE`), `freegiftitem` (`RECEIPT_VALUE, FREE_QUANTITY, MATERIAL*`)
- **ผู้ใช้**: ไม่พบใน Java plugin / predefine XML

### `red-accountingformular` — สูตรบัญชี Dr/Cr
<sub>AccountingformularDAO.java</sub>

- **ตาราง**: `accountingformularaccountingformular` (`MODULE, PRODUCT2GL, JOURNAL*`); `…formularitem` (`DR, CR, GLACCOUNT*`); `…productformularitem` (`DR, CR, ACCOUNT_SOURCE, GLACCOUNT*`)
- **ผู้ใช้**: แค่ lookup `acc_formularID/Code/Name` บน SO/AR/GR/PO/PR/PTX/RV/PV; ไม่พบโค้ดอ่าน formularitem

<a id="bugs"></a>
## ข้อสังเกตก่อน rebuild — จุดที่โค้ดเดิมทำแปลก / น่าจะเป็นบั๊ก

รวบรวมจากการอ่านโค้ด decompile เท่านั้น **ยังไม่ได้ยืนยันกับข้อมูลจริงหรือ runtime** — ต้องตัดสินใจทีละข้อว่าจะลอกพฤติกรรมเดิมหรือแก้ (รายละเอียดอยู่ในบล็อกของแต่ละฟังก์ชัน)

| # | ฟังก์ชัน | สิ่งที่โค้ดเดิมทำ | ผลที่อาจเกิด |
|---|---|---|---|
| 1 | `generalProrateFIFOByKey` ใน `predefinemapping/F_31_01_01_Update_FIFO_AP5.xml` | XML ส่ง fieldKey `"materialCode,materialCode,netamount_after_vat)"` (มี `)` เกิน) | ยอดรวมต่อคีย์ = 0 → FIFO ของ AP5 ไม่ตัดอะไรเลย |
| 2 | `generalProrateFIFO` (โหมด undo / revert) | ย้อนยอดเริ่มจากแถวแรก ไม่ใช่แถวสุดท้าย | ยอดรวมถูก แต่การแบ่งรายแถวไม่ตรงกับตอนตัด |
| 3 | `loadconditiondataFromPromotion` | ไม่เคย set คีย์ `extra_discount_rate` | `F02_02_getPriceConditionDataByPromotion` ไม่เคยใช้ `extra_discount_value` (ส่วนลดท้ายบิลของโปรไม่ไปถึงผล) |
| 4 | `F07_01_getMarketPrice` | สร้างเงื่อนไข `branchCode` แต่ไม่ได้ต่อเข้า SQL | ราคาตลาดไม่กรองตามสาขา |
| 5 | `getConditiondata` / `getConditiondataByCode` (CoreFunction) | เปิด check มากกว่า 1 ตัวใน BP-view / BP / customer group → join alias `c` ซ้ำ | SQL error เมื่อ config แบบนั้น |
| 6 | `PromotionFunction.getConditiondataByCode` | JSP ส่ง `"PriceItem"` แต่โค้ดเทียบ `equals("priceitem")` (case-sensitive); ไม่กรอง `valid_from`/`valid_to` (แค่เรียง `valid_from desc`) | ราคาโปรอาจเป็น 0 ตาม `fix_discount`; record หมดอายุ/ยังไม่เริ่มยังถูกใช้ |
| 7 | `checkNotCreateChild` | ตรวจแค่ "มีลูกที่ไม่ใช่ cancel" ไม่เทียบจำนวน/ยอด; แม่ไม่มีบรรทัด → `true`; exception → `true` | สร้างลูกบางส่วนแล้วจะสร้างเพิ่มไม่ได้; error ถูกตีเป็น "ผ่าน" |
| 8 | `getSystemParameter` | ไม่มี cache (query ทุกครั้ง); `MMFunction.getSystemParameterGobal` cache ถาวรจน restart; key ซ้ำ: `$VG` เอาแถวสุดท้าย แต่ `getSystemParameter` เอาแถวแรกตาม `detailorderno` | ค่าเปลี่ยนแล้วบางจุดไม่เห็นผล; ค่าไม่ตรงกันถ้า key ซ้ำ |
| 9 | `setSTX_for_OB5` → `loadrefstx` | ไม่ลดยอดคงเหลือ STX ระหว่างบรรทัด OB ในรอบเดียวกัน; de-dup แถว STX ไม่ทำงาน | OB 2 บรรทัดอาจจองบรรทัด STX เดียวกันเกินยอด |
| 10 | `checkOutstanding_afterVat_ByModels` | ข้ามการตรวจเมื่อยังไม่มีเอกสารอื่นอ้างบรรทัดนั้น | ครั้งแรกจ่าย/รับเกินคงค้างได้ |
| 11 | `createRVfromAR5` | ตัวนับ `c_header` ไม่เคยเพิ่ม (หัว RV/`arap_id` = แถวสุดท้าย); จับคู่ `ref_orderkey` ด้วย `indexOf`; UPDATE `status='2'` ก่อนบันทึก RV; `deduct_type="full"` + STX > 1 ใบ → ไม่สร้าง RV | จับคู่ผิด / สถานะค้างถ้าบันทึก RV ล้ม |
| 12 | `getPVModels_createAP7` / `getRVModels_createAR7` | group ด้วย method+payee+date แต่ดึงรายการด้วย payee อย่างเดียว | รายการซ้ำข้ามเอกสาร |
| 13 | `getWIPModels_createAP7` / `_createGI34` / `_createGR35` | AP7 เลือกรายการด้วย vendor อย่างเดียว; GI34/GR35 ไม่กรองรายการตามกลุ่ม | หลาย storagelocation → รายการซ้ำ |
| 14 | `setPVInvoiceItem` | VAT `7/107` hardcode | อัตรา VAT เปลี่ยนแล้วผิด |
| 15 | `createGLTXFromCQM` | `HAVING` ไม่มีวงเล็บ (AND/OR precedence) | แถวไม่มีรหัสบัญชีแต่มียอด Cr หลุดเข้า GL |
| 16 | `PostingProcess.doPostingProcess` (ใต้ `doPostingProcess`) | catch ทุก exception แล้วคืน false แต่ EJB ยังเขียน `END` | posting ล้มเงียบ workflow ไม่รู้ |
| 17 | `PostingProcess.monthEnd` | ใช้ `return` แทน `continue`; สร้าง key column จาก `SELECT * LIMIT 1` | ยกยอดย้อนหลังไม่ครบ; summary ว่าง → SQL พัง |
| 18 | `changeStateParentAR5` | query ตาราง `apap` ด้วย txno ของ AR | น่าจะไม่เจอแถว → ไม่เปลี่ยนสถานะ |
| 19 | `GEN_FI_M_Update_ITX_from_ATX` vs `GEN_FI_Create_ITX_BY_ATX_delete` | ฝั่งเพิ่มใช้ movement `ATX-01` ฝั่งลบใช้ `ATX-02` | ลบไม่ตรงกับที่เพิ่ม |
| 20 | `UpdateAR1_deposit_settlementAmount_undo` | set `settlement_status='1'` ทั้งสองกิ่งของ if | สถานะมัดจำหลัง undo อาจผิด |
| 21 | `adjusttax_create_revert_GLTX` | รันด้วย user hardcode `s000` + สิทธิ์ admin; สำเร็จคืน `""` ไม่ใช่ `"success"` | audit trail ไม่ใช่ผู้ใช้จริง |
| 22 | `CoreFunction.createUpdateSerialnumber` | stub คืน `false` เสมอ | `createUpdateSerialnumberIB.xml` ตั้ง `remark="error"` ทุกครั้ง |
| 23 | `getPTXModels` | `txType` ไม่ขึ้นต้น `AP` และไม่ใช่ `PV` → คืน Models ว่าง | ไม่สร้าง PTX (เช่นจาก STM) — ต้องเช็ค txType จริง |
| 24 | `general.ActionList.querydata` | SQL ที่ไม่มี select/with → ไม่ทำอะไร ไม่ error | UPDATE ผ่าน helper นี้หายเงียบ |
| 25 | `Customize_interface_function.getSalepersonInfoModel` | SQL `WHERE AND` | ล้มทุกครั้ง (ตัวที่ใช้จริงเป็นสำเนาใน JSP) |
| 26 | config component | ไม่พบโค้ดที่อ่าน `promotioncreditcard`, `discountformula`, รายการสูตรของ `accountingformular`; `F02_02_getPriceConditionData` อ่าน `uom_type` ที่ไม่มีใน DAO ของ pricingprocedure | config เหล่านี้อาจไม่มีผลจริงในระบบเดิม |

<a id="skipped"></a>
## ภาคผนวก A — เมธอดที่ข้าม (trivial / helper)

**CoreFunction.java**

- `querydata` — รัน SQL ผ่าน pool; ไม่มีคำ `SELECT`/`select` → executeUpdate; คีย์ตัวพิมพ์ใหญ่ ค่าเป็น String ทั้งหมด
- `closeStatement`, `closeConnection` — ปิด resource
- `getConnection` — JDBC hardcode (`[internal host]`, credential `[REDACTED]`)
- `_getPoolDBConnection` — `MyDB.getPoolDBConnection()`
- `getSumValue`, `checkDoTransactionStockByMaterialcode`, `F07_01_01_getModelMarketPrice`, `loadconditiondataMaster`, `generalProrate` — รวมไว้ในบล็อกหลักแล้ว
- `isInteger`, `loadSTX`, `loadOB`, `hashMap_Consigment` — ดู ภาคผนวก B
- `getfieldGroupBy_Array`, `getDocTypeByBD` — private helper ไม่มีผู้เรียก
- `checkDoccontrolRefdoc_status`, `F_67_02_CalculateDepreciation_StraightLine`, `getDateBetweenMonth`, `getDate_endofmonth`, `loadChartTypeGlaccount` — รวมในบล็อกผู้เรียก
- นอกขอบเขต: `F14_*` (5601–5767), `checkConfirmPricechange` (6108), `F16_*`/`F06_*` หลัง 6955
- `_executeUpdate(String ds, String sql)` — JDBC executeUpdate บน pool `ds` (SQLException → 0)
- `_executeQuery(String ds, String sql)` — JDBC query → Models (ชื่อคอลัมน์ UPPERCASE)
- `insertLogWFERROR(String javaclass, String function, String data, String error, String description)` — insert `wf_error_log`

**PromotionFunction / MacroactionFunction / ReportFunction / SystemCoreFunction / UtilFunction1-2 / ValueConverter / Customize_interface_function / general/ActionList**

- `querydata` (Promotion/Macroaction/Report/SystemCore/UtilFunction1) — SELECT → Models uppercase, ไม่งั้น executeUpdate
- `general.ActionList.querydata2` / `update_querydata` / `querydata(Statement,String)` — SQL helper
- `getPoolDBConnection` / `_getPoolDBConnection` / `closeStatement` / `closeConnection` / constructors — pool/log
- `getConnection` (Promotion/Report/SystemCore) — JDBC hardcode `[internal host]`, user/password `[REDACTED]`, ไม่มีผู้เรียก
- `PromotionFunction.F02_02_06_*`, `loadconditiondataMaster`, `getBranchCodeByOutletCode` — lookup ภายใน getConditiondataByCode
- `MacroactionFunction.getUserID` — `users.id` by user_name (ผลไม่ถูกใช้)
- `ReportFunction.getSQLReportPOS` — SQL ของ getReportPOS
- `Customize_interface_function.executeQueryCustomize(Models)` / `filterMasterAcive` — query helper / เงื่อนไข active
- `ValueConverter.convertStringToInt/Double/Boolean(value[,default])` — trim+parse, ผิด → default

**REDScriptCalculatePlugin / PluginControllerFacadeEJB / config components**

- `PluginControllerFacadeEJB` constructor, `getSVC` ×2, `makeKey`, `getREDFacade`, `createNewInstance`, `getPoolDBConnection` ×2 — boilerplate
- `updateStatePosting`, `PostingProcess.tabName/getModelFromReturn/getFieldList/getPostTxKey/getPostTxFinalKey/checkDOMonthEnd` — อธิบายใน doPostingProcess/monthEnd
- `getvaluebeanShell`, `getScriptPatternForExecute`, `toReplaceExpression`, `diffYear`, `endDate` — helper ของ หัวข้อ 7
- DAO/FacadeEJB ของ 6 config component — CRUD generate

<a id="dead"></a>
## ภาคผนวก B — ไม่พบผู้เรียก (อาจเป็น dead code)

ไม่พบการเรียกทั้งจาก workflow XML, Java และ JSP (ค้นด้วยชื่อเมธอด) — อาจถูกเรียกผ่าน expression ที่เก็บใน DB ซึ่งไม่ได้ตรวจ

**CoreFunction.java**

- `average` (CoreFunction.java:3221) — `fieldList="order,prev,remain,status"`; amount ≥ Σremain → `prev = remain` (ทับ ไม่บวก), remain 0, status 0; ไม่เช่นนั้น `share = remain/Σremain×amount`, `prev += share`, `remain −= share`, status 1
- `F22_01_getPromotionList` (CoreFunction.java:1995) — `promotionpromotion` LEFT JOIN `promotionpromotionconditionitem` ต่อมิติ `(b.x='' OR b.x=:v)`; คืนโปรมีวันหมดอายุที่ valid ก่อน ถ้าไม่มีเลยจึงคืนโปร `have_valid_to='N'` (ไม่รวมกัน)
- `createGrassetsMatItemByINBMatItem` (CoreFunction.java:3952) + `findMatgroupAsAssetByMaterialCode` (:3984) + `generateSerialNo` (:3991, stub คืน "") — แตก inbound item เป็นแถวสินทรัพย์ 1 ชิ้น/หน่วยจาก `matgroupasassetmatgroupasasset`/`assetsclassassetsclass`; `amount` = ยอดทั้งบรรทัด (ไม่หารต่อหน่วย), `remark` อ่านด้วย getDouble
- `generalProrate` (CoreFunction.java:3038) — alias ของ generalProrateFIFO
- `loadSTX` (:3881), `loadOB` (:3894) — อ่านตารางทดสอบ `test_stx` / `test_OB`
- `hashMap_Consigment` (:3907) — จัด map `materialcode → price → "txno|detailorderno" → {quantity, gp, price, txdate, …}`
- `isInteger` (:3872) — `Integer.parseInt` สำเร็จ = true
- `getConnection` (:2146) — JDBC hardcode
- `writeExcel` ×2 (4001, 4107) — dump ตารางเป็น .xls (path ฮาร์ดโค้ด `d:\template.xls`, `C:\myExcel<i>.xls`)
- `getDepreciationrun` / `dataAssets` / `get_depreciation` (4163–4337) — สูตรเก่า `(price_assets − salvage_value)/lifetime × sumdate/365` (lifetime ปี)
- `getCostUnitByFieldBak` (4561) — Σ(cost × src qty)/`dest.quantity` (ไม่แปลงหน่วย ไม่ FIFO)
- `updateTSOfromGRGI` / `updateTSO` (4717, 4765) — ปรับ `receive_quantity` ใบโอน ∓ qty (ไม่ UPDATE จริง); **บั๊ก** กรอง `a.txno='<materialCode>'`
- `sumGlaccount*` / `childGlaccount*` (4832–4960) — ยอดบัญชี + ลูกหลาน (`controlaccountcode`) จาก `postgltxpostgltxsummary` (+ GLTX `wait%`); recursion ไม่กันวน
- `getfieldGroupBy_Array` (5366); `getSTXModels` (5792); `sumPricechangeHeader` (6129); `load_BPName_Status_By_TxNO` (6268); `createModel` (6356, คืน `true` เสมอ); `getDocTypeByBD` (6370)
- `check_conition_for_ob` (5905) — เทียบ `flow_refdoctype` กับ TSR-04/05 (doc type vs movement code — น่าจะไม่เคยจริง)
- `check_ob5_to_confirm` (5979) — เทียบยอด OB กับ ref ใบกำกับ; **บั๊ก** iterator ไม่ reset → เทียบได้แค่ material แรก
- serial wrappers (6377–6432) — ส่งต่อ `SerialNumberFunction` (XML เรียกตรง); `createUpdateSerialnumber` เป็น **stub คืน `false` เสมอ** → `createUpdateSerialnumberIB.xml` (`… ? remark : "error"`) ได้ remark `"error"` ทุกครั้ง
- `getOutletSTKCR` (6434) — `outletoutlet.EXT_STR16` (ความหมายไม่ชัด)
- `check_GR_GI_*` (6455–6477) — quantity/cost = 0 → `false`; `checkPricechangeItem_costNotZero` (6115) แบบเดียวกัน (ใช้โดย `checkConfirmPricechange`)
- `stringListMovementGIGR_Adjust_SQL_In` (CoreFunction.java:7613) — คืนรายการ movement สำหรับ SQL IN (MMFunction มีสำเนาตัวเอง)
- `delete_reftaxitem_AP5fromIB5` (CoreFunction.java:7727) — คืน clone ReferenceTaxInvoiceItem ที่ `ref_orderkey` ตรงกับ MaterialItem (ชื่อ delete แต่คืนชุดที่เก็บ)
- `findDocByRefdocno` (CoreFunction.java:7872) — `select txno from <doctype><doctype> where status in ('activeP','active') and refdocno=? and txtype=?` → MaterialItem ของ AR (ArFacade) + `unpaid_amount = after_vat − pay_amount` + flow keys; JSP มีแค่บรรทัด comment
- `getModels_createAR7` (CoreFunction.java:9729) — AR7 ค่าธรรมเนียม 1 รายการ: Σ`selling_base_price`, material `NAPP_AR7_FEE_CODE`, สูตร VAT-3 ทางด้วย `OUTPUT_TAX_TYPE`
- `_executeUpdate` (CoreFunction.java:8129), `_executeQuery` (CoreFunction.java:8154), `insertLogWFERROR` (CoreFunction.java:9944) — helper JDBC/log

**PromotionFunction / MacroactionFunction / ReportFunction / SystemCoreFunction / UtilFunction1-2 / ValueConverter / Customize_interface_function / general/ActionList**

- `PromotionFunction.loadpromotionExtra` (:592), `calculatePromotionExtra` (:637) — JSP ใช้สำเนาของตัวเองใน `posinterfacereportjson.jsp:321/:450` (มี filter outlet/สมาชิก)
- `UtilFunction1.setSTX_for_OB5` (:166), `loadrefstx` (:231), `loadStx_for_ob5` (:451) — เวอร์ชันเก่าของ `CoreFunction.setSTX_for_OB5` (workflow เรียกตัว CoreFunction); ต่างตรง: ไม่มี param `vattype/outletCode` และไม่กรอง matgroup/matsubgroup; `loadrefstx` ไม่รับ movementtypecode
- `UtilFunction2.getSTXModel` (:36), `updateSTX` (:70) — stub: query `glaccountglaccount where profitcenter='Y'` แล้วทิ้ง
- `Customize_interface_function.*` (ยกเว้น `getTerminalID`, `executeQueryCustomize`) — JSP ใช้สำเนาใน `customize1/customize_interface_function.jsp`
- `general.ActionList.querydata2` (:91), `update_querydata` (:143), `querydata(Statement,String)` (:239)
- `ValueConverter.*` (:4–40)

**REDScriptCalculatePlugin / PluginControllerFacadeEJB / config components**

- `toPricingMethod` (REDScriptCalculatePlugin.java:226) — facade ที่ใช้ไม่มี
- `toPriceListDetail(Models, Date, Date)` (REDScriptCalculatePlugin.java:20) — XML ใช้แค่ overload 1 พารามิเตอร์
- `method` ×2 (REDScriptCalculatePlugin.java:120, :154) — private
- `runMRP1`, `runROP` (PluginControllerFacadeEJB.java:258, :267) — stub ว่าง
- `GEN_FI_Create_ITX_BY_PTX_delete_fromAP` (PluginControllerFacadeEJB.java:387) — WHERE ผิด
- `GEN_SD_UpdateSTX_Reserve_fromOB5` (PluginControllerFacadeEJB.java:541) — XML เรียก FIFunction ตรง
- `Update_Cost_OB_AR_STX_By_Gi` (PluginControllerFacadeEJB.java:798) — ต้นทุน OB/AR จาก GI
- `changeStateFlowrefOBAfterCreate`, `…AfterCreateUndo`, `changeStateFlowrefOBConfirm` (PluginControllerFacadeEJB.java:1246, :1261, :1276) — state SO ตาม OB
