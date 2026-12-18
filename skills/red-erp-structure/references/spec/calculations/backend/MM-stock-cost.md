# MM / Stock / Costing / Purchasing / Sales support — ตรรกะคำนวณฝั่ง server ของ red ERP เดิม

> **สถานะไฟล์**: ร่างโดย sub-agent จากโค้ด decompile แล้ว agent หยุดก่อนตรวจทานรอบสุดท้าย (โควตาเต็ม 2026-12-18) — ผู้รวบรวมประกอบชิ้นส่วนที่เขียนเสร็จแล้วเข้าด้วยกัน (ครบทุกหัวข้อ) แต่ยังไม่ได้ทวนทุกบล็อกกับซอร์ส; คำว่า "ไม่มีผู้เรียก" ให้เช็คซ้ำใน `../../pages/` (JSP) ก่อนตัดทิ้ง

> **แหล่งข้อมูล**: Java decompile (Fernflower) ของ `red-plugin-core` (`MMFunction`, `CoreFunction` ส่วน F02–F19 และสต็อก/ต้นทุน, `MSFunction`, `MSCalculateFunction`, `CalculateFunction`, `SerialNumberFunction`, `PCFunction`, `SDFunction`, `findSTXforOB5`, `mm/ActionList`, `sd/ActionList`, `MappingFunction`, `CheckFunction`, `PMSFunction`) + `red-plugin-mm-lib`, `red-plugin-pc-lib`, `red-plugin-pp-lib` และ workflow XML ของ UAT 233 (snapshot) — สำรวจ 2026-12-18 แบบอ่านอย่างเดียว ไม่ได้รันกับ DB จริง
> **วิธีอ่าน**: "เรียกจาก N ไฟล์" = จำนวนไฟล์ใน workflow XML (businessprocess / predefineaction / predefinemapping / lookupdocument / documentmapping / businessdocumentextend) ที่มีชื่อเมธอดตามด้วย `(` — นับรวมไฟล์สำรอง (`.bak`, `predefinestringlist`, ชื่อขึ้นต้น `_`); "JSP N จุด" = จำนวนครั้งที่พบใน JSP ของ red.war · ชื่อตัวแปรจาก decompile อาจไม่ตรงต้นฉบับ · จุดที่โค้ดไม่ชัดเขียนว่า "ไม่ชัดจากโค้ด" · ค่า URL/host/รหัสลับถูกแทนด้วย `[internal host]` / `[REDACTED]`
> **เอกสารที่เกี่ยวข้อง**: สูตรฝั่งหน้าจอ `../01-document-line-amounts.md`, การ map เอกสาร `../02b-documentmapping.md`

## สารบัญ
1. ภาพรวม: บัญชีคุมสต็อก (stock ledger), costing model และ system parameter
2. ค่าตั้ง movement type / item category / document category
3. แปลงหน่วย (F15)
4. แปลงหน่วยแบบเก่า (mm-lib)
5. ตรวจสต็อกคงเหลือ (F16) — ยอดพอ / batch / ยอด ณ วันที่
6. Serial number — กฎสถานะ / การ post / ยอดสรุปรายเดือน (Serial number control)
7. ลงบัญชีคุมสต็อก: post / unpost / ยกยอดไปเดือนถัดไป
8. ยืนยัน/ยกเลิก GR GI AJ PRC (EJB action)
9. ต้นทุนบรรทัดใบรับ GR/GD (`Update_Macost_from_GR`)
10. ต้นทุนบรรทัดใบจ่าย GI (`Update_Macost_from_GI`)
11. ต้นทุนถัวเฉลี่ย (moving average — F17)
12. ต้นทุนมาตรฐาน (standard cost — F18) และต้นทุนราย serial
13. สร้างใบปรับราคา/ต้นทุน PRC จาก IB/AP (landed cost / price change)
14. ส่งต้นทุนกลับเอกสารต้นทาง (IB/OB/TSO/AR/STX) และยอดใบโอน TSO
15. ผลิต / WIP (ต้นทุนสินค้าสำเร็จรูป GR-35)
16. ปิดงวดสต็อก (month end) และตรวจมูลค่าสต็อกกับ GL
17. ราคาจากเงื่อนไขราคา (pricing condition — F02)
18. tolerance การรับ/ส่ง/ชำระ (F03)
19. แหล่งราคาซื้อ: info record / source list / ราคาตลาด / สัญญา / ราคามาตรฐาน (F04–F07, F09, F10, F13)
20. เงื่อนไขอนุมัติ PO (Purchasing)
21. คำนวณยอดรายการฝั่ง server + ปรับเศษ VAT
22. prorate / FIFO / average
23. ยอดค้างส่ง/ค้างรับของใบสั่ง (outstanding vs SO/PO)
24. ยอดค้าง/ยอดจองสำหรับหน้าจอสต็อก (outstanding summary, POS)
25. รวมใบส่งของ/ใบแจ้งหนี้เป็นเอกสารปลายทาง (OB→AR, AR→STX)
26. ใบส่งคืน/ลดหนี้ OB5 อ้างอิงใบกำกับภาษีขาย (STX → OB5 credit-note split)
27. ตรวจเงื่อนไขยืนยัน OB5 / TSR / CN (OB5 confirm checks)
28. SD support — สถานะ import / แก้ไขหลังส่งอนุมัติ
29. แตกชุดสินค้า (package) ในใบสั่งขาย — ไม่ถูกเรียก
30. ต้นทุนวัตถุดิบร้านอาหาร (restaurant raw material costing)
31. ดอกเบี้ยค้างรับขายฝากทอง (consignment interest)
32. PMS (โครงการ)
33. O2O / คำสั่งซื้อออนไลน์ (MSCalculateFunction)
34. MS/O2O support (ระบบ NAP: NSO/NRV/NOB/NPV) — ไม่ถูกเรียกจาก workflow 233
35. MRP / BOM / low-level code (pp-lib) — ไม่ถูกเรียก
36. ฟังก์ชันที่ workflow อ้างถึงแต่ไม่มี implementation
37. ภาคผนวก: เมธอดที่ข้าม

## 1. ภาพรวม: บัญชีคุมสต็อก (stock ledger), costing model และ system parameter
ตารางและค่าตั้งที่ทุกฟังก์ชันสต็อก/ต้นทุนใช้

**ตารางบัญชีคุมสต็อก (เขียนด้วย Java `MMFunction.poststockAction`)**
| ตาราง | คีย์ | คอลัมน์สำคัญ |
|---|---|---|
| `poststockpoststockmovement` | id (auto) | material, storagelocation, stockstatus, batchnumber, processtime, txdate, txtype, txno, detailorderno, qty, qty2, amount, movementtypecode, moving_type, status (`P`=post, `U`=ถูกกลับรายการแล้ว, `C`=แถวกลับรายการ), ref_id (id ของแถวที่ถูกกลับ), balance_qty/qty2/amount |
| `poststockpoststocksummary` | (processyear, processmonth, material, storagelocation, stockstatus, batchnumber) — unique (ใช้กับ `ON DUPLICATE KEY`) | open_qty, open_qty2, open_amount (ยอดยกมาต้นเดือน), qty, qty2, amount (เคลื่อนไหวในเดือน), movement_id (แถว movement ล่าสุด), `process_yyyymm` (= ปี×100+เดือน; ใช้ใน WHERE — น่าจะเป็น generated column, ไม่ชัดจากโค้ด) |
| `poststockcompanypoststockcompanymovement` / `...summary` | เหมือนด้านบนแต่ไม่มี storagelocation | ยอดระดับบริษัท ลงเฉพาะ movement type ที่ `serialnumberconfigserialnumberconfig.company_post='Y'` |

- คงเหลือ = `open_qty + qty`, มูลค่า = `open_amount + amount` → **MA คำนวณจาก `amount` ในตาราง poststock นี้** ไม่ได้อ่าน `macost*`
- `macostmacost*` / `macostcompanymacostcompany*` / `stcoststcost*` (คอลัมน์ DR, CR, OPENDR, OPENCR) เขียนโดย XML รุ่นเก่า (`predefinemapping/F_17_04_01_CreateMCU_GR_GI.xml` ฯลฯ: GR/GD → `dr = cost_amount`, GI → `cr`) และอ่านโดยงานกระทบยอดปิดงวด FI
- **ทางลงสต็อก 2 แบบใน 233**: (ก) BP รุ่นใหม่ (`GEN_MM_001_GR_NEW.xml`, `GEN_MM_002_GI_NEW.xml`, `GEN_MM_003_AdjustStock(_NEW).xml`, `GEN_MM_004_PriceChange(_NEW).xml`) เรียก EJB `confirmGR/GI/Adjuststock/PRC` → Java ลง poststock; (ข) BP รุ่นเก่า (`GEN_MM_001_GR_Colleteral.xml`, `GEN_MM_002_GI_Colleteral.xml`, `TRADE_MM_001_GD.xml`) เรียก `predefineaction/FT_19_04_01_Stock(Company)ProcedurePost_GR_GI.xml` ที่ลงผ่าน XML mapping (`F_19_04_*`, `F_17_04_*`, `F_18_04_*`) — นอกขอบเขตเอกสารนี้

**costing model** (`materialtypematerialtype.costing_model`): `ST`, `MA`, `SERIAL`; บรรทัดที่ fallback ถูกเขียน `ST_COST` / `ORDER_COST`

**system parameter** (`MMFunction.getSystemParameterGobal` = `systemparametersystemparameter` code `GLOBAL` + paramitem `KEYNAME/keyvalue`, cache ต่อ namespace; `CoreFunction.getSystemParameter` แหล่งเดียวกัน)
| key | ค่า / ผล |
|---|---|
| `USE_CHECK_STOCK` | `N` = ปิดการตรวจสต็อกพอทั้งหมด; อื่น ๆ = ตรวจ |
| `CALCULATE_COST` | `COMPANY` (ค่าว่าง = COMPANY) → MA ระดับบริษัท; ค่าอื่น → MA ราย storagelocation |
| `CALCULATE_COST_BY_TXDATE` | `y` → MA ณ วันที่เอกสาร; อื่น ๆ → MA ณ ยอดปัจจุบัน |
| `CALCULATE_COST_BLOCK` | `y` → สถานะ Good/QI รวมกันคิด MA (Block แยก); อื่น ๆ → Good/QI/Block รวมกัน |
| `STOCK_POSTDATE_<movementtypecode>` / `STOCK_POSTDATE_DEFAUTL` (สะกดตามโค้ด) | `TXDATE` (default) / `POSTDATE_USER` / `POSTDATE_SYS` — วันที่ใช้ลงสต็อกของ GI |
| `STOCKTYPE_TRADING_NONSTOCK` | รายการ stocktype code ในรูป `[a,b]` ที่ถือว่า non-stock |
| `CHECKSTOCK_MICROSERVICE`, `COMPANYID_MICROSERVICE`, `HTTP_API_INVEN_STOCK` | ตรวจสต็อกกับ inventory microservice (URL = `[internal host]`) |
| `WIP_storagelocation_defect`, `GEN_MM_016_WIP_CALCULATE_COST_FG` | ต้นทุน GR-35 จากงานผลิต |
| `MOVEMENTTYPE_GI_SKUITEM`, `MOVEMENTTYPE_GR_SKUITEM` | รายการ movement ในรูป `(code)` ที่ส่งต้นทุนแบบ SKU |
| `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ` | movement ของใบปรับสต็อกที่สร้าง PRC อัตโนมัติ |
| `USE_TSO_ALLOCATE_INVEN_STOCK` | `N` = ไม่นับใบโอนจาก O2O เป็นยอดค้าง |
| `PERIODEND_CHECK_INVENTORY`, `PERIODEND_CHECK_INVENTORY_STOCKSTATUS`, `PERIODEND_CHECK_INVENTORY_GLACCOUNT` | ตรวจมูลค่าสต็อก vs GL ตอนปิดงวด |
- ค่าตั้งของ storagelocation: `IS_NEGATIVE='Y'` = ยอมให้ติดลบ (ข้ามการตรวจ), `IS_ONLINE='Y'` (คู่กับ material `IS_ONLINE`) = ตรวจกับ microservice

## 2. ค่าตั้ง movement type / item category / document category
กฎว่า movement + item category + stock type ใดต้องลงสต็อก/ต้นทุน และ movement/เอกสารปลายทางของการแปลงเอกสาร

### `CoreFunction.getItemCategoryConfig(movementtypeCode, itemcategoryCode, stocktypeCode)` + ตัวตรวจ F17_02 / F18_02 / F19_02
- **จุดประสงค์**: อ่านธง `do_stock`, `do_ma_cost`, `do_st_cost` ของ 1 บรรทัด
- **เรียกจาก**: `F19_02_CheckConfigStockUnitUpdate` 17 ไฟล์ (`predefinemapping/F_19_04_01_CreateSTU_GR_GI.xml` …), `…ByModels` 37 (`businessprocess/GEN_SD_002_Outbound.xml`, `GEN_PC_006.xml` …), `F17_02_CheckConfigMACostUnitUpdate` 22 (`lookupdocument/GR_Lookup_material.xml` …), `F18_02_CheckConfigSTCostUnitUpdate` 15 (`F_18_04_01_CreateSCU_GR_GI.xml` …), `F19_02_CheckConfigGIGRNonStock` 9 (`F_19_06_CreateGI_From_Outbound.xml` …), `F19_02_CheckConfigCreateGIGRNonStockByModels` 8 (`predefineaction/GEN_PC_CREATE_GI_Nonstock.xml` …)
- **SQL**:
  ```sql
  SELECT do_stock, do_ma_cost, do_st_cost
  FROM itemcategoryconfigitemcategoryconfig a, itemcategoryconfigitemcategoryconfigitemcategoryitem b
  WHERE a.id=b.itemcategoryconfigid AND b.stocktypecode=? AND b.itemcategorycode=? AND b.movementtypecode=?
  ```
  แถวแรก หรือ `null` ถ้าไม่มี (ไม่มี ORDER BY)
- **กฎ** (เทียบตัวพิมพ์เล็ก):
  - `F19_02_CheckConfigStockUnitUpdate` = `do_stock='y'` (ลงสต็อกจำนวน)
  - `F17_02_CheckConfigMACostUnitUpdate` = `do_ma_cost='y'`; `F18_02_CheckConfigSTCostUnitUpdate` = `do_st_cost='y'`
  - `F19_02_CheckConfigGIGRNonStock` = `do_stock='n'` AND (`do_ma_cost='y'` OR `do_st_cost='y'`) → สร้าง GI/GR สำหรับสินค้า non-stock ที่ยังต้องคิดต้นทุน (ถ้าแถว config มีค่า null → NullPointerException)
  - `F19_02_CheckConfigStockUnitUpdateByModels(mvt, items)` = true ถ้า **บรรทัดใดบรรทัดหนึ่ง** do_stock='y' **หรือ** วัสดุของบรรทัดนั้นมี `materialtypematerialtype.do_gigr='y'` (`checkDoTransactionStockByMaterialcode`, error → false) — ใช้ตัดสินว่า OB/IB/SO ต้องสร้าง GI/GR หรือไม่
  - `F19_02_CheckConfigCreateGIGRNonStockByModels` = true ถ้าบรรทัดใดเข้า `F19_02_CheckConfigGIGRNonStock`
- Java: `MMFunction.getConfigStockUnitUpdate` (cache F19_02) กรองบรรทัดใน `poststockAction`; สำเนา F17_02/F18_02/F19_02 ใน MMFunction ใช้ตอนคิดต้นทุน GI/AJ

### `CoreFunction.getMovementTypeTo(txTypeFrom, [collection_typeFrom,] txTypeTo, movementTypeFrom)` / `getDocumentCategoryTo(...)`
- **จุดประสงค์**: หา movement type / document category ของเอกสารปลายทางเมื่อแปลงเอกสาร (เช่น OB → GI)
- **เรียกจาก**: `getMovementTypeTo` 123 ไฟล์, `getDocumentCategoryTo` 99 ไฟล์ (`businessdocumentextend/ap/Ap.xml`, `ar/Ar.xml`, `businessdocumentloader/businessdocumentloader.xml` …)
- **SQL** (`getMovementTypeTo`):
  ```sql
  SELECT B.MOVEMENTTYPETOCODE
  FROM movementtyperulemovementtyperule A, movementtyperulemovementtyperulemovementtyperuleitem B
  WHERE A.ID=B.MOVEMENTTYPERULEID AND A.TXTYPEFROM=:from AND A.TXTYPETO=:to AND B.MOVEMENTTYPEFROMCODE=:mvtFrom
    [AND (B.COLLECTION_TYPEFROM=:collection OR B.COLLECTION_TYPEFROM='all')]   -- เมื่อ collection ไม่ว่าง
  ORDER BY B.COLLECTION_TYPEFROM DESC, B.DETAILORDERNO
  ```
  คืนแถวแรก; ไม่พบ/exception → `""`
- `getDocumentCategoryTo` เหมือนกันแต่ใช้ `...documentcategoryitem` คอลัมน์ `DOCUMENTCATEGORYFROMCODE` → `DOCUMENTCATEGORYTOCODE`
- **edge**: เรียง `COLLECTION_TYPEFROM DESC` แบบ string — ค่าที่น้อยกว่า `all` ตามตัวอักษรจะแพ้แถว `all`

### `CoreFunction.checkPostStockCompanyByMovementtype(movementtypeCode)` / `MMFunction.resolveMovingType`
- **checkPostStockCompany**: เรียกจาก 4 ไฟล์ (`predefineaction/FT_19_04_01_StockCompanyProcedurePost_GR_GI.xml`, `FT_19_05_01_StockCompanyProcedurePost_Undo_GR_GI.xml` + สำเนา stringlist) และจาก `poststockAction`
  ```sql
  select company_post from serialnumberconfigserialnumberconfig where movementtypecode=? and company_post='Y'
  ```
  มีแถว → ลงยอดระดับบริษัทด้วย
- **resolveMovingType** (ค่าคอลัมน์ `moving_type` ของ movement; cache ตาม movement|itemcategory):
  ```sql
  SELECT moving_type FROM serialnumberconfigserialnumberconfig
  WHERE movementtypecode=? AND TRIM(IFNULL(moving_type,''))<>''
  ORDER BY (itemcategorycode=?) DESC, (itemcategorycode='') DESC LIMIT 1
  ```
  ไม่พบ → `other`; ค่าที่พบในโค้ดอื่น: `receive`, `trans_in`, `trans_in_consign`, `trans_out`, `trans_out_consign`

### `CoreFunction.checkMovementGIGR_Adjust(txType, movementtypeCode)` / `listMovementGIGR_Adjust`
- **จุดประสงค์**: movement ที่เป็น "ปรับยอดใบโอน" (adjust) — hardcode: GR → `GR-22,GR-23,GR-24`; GI → `GI-22,GI-23,GI-24`; txType อื่น → ว่าง (false เสมอ)
- **เรียกจาก**: 16 ไฟล์ (`businessprocess/GEN_MM_001_GR_NEW.xml`, `GEN_MM_002_GI.xml` …); MMFunction มีสำเนา private

### `CoreFunction.getCostingModel(materialCode)` / `MMFunction.getMaterialInfoAction`
- `getCostingModel`: 15 ไฟล์ (`lookupdocument/GR_Lookup_material.xml`, `Gi_Lookup_material.xml`, `AJ_Lookup_material.xml` …) — `select c.costing_model from materialmaterial a, materialgroupmaterialgroup b, materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code=? [MF a,b,c]`; ไม่พบ → `""`
- `MMFunction.getMaterialInfoAction` (cache): join 3 ตารางเดียวกัน คืน baseunitcode, vat_rate, weight, strategy ต่าง ๆ, stocktypecode, costing_model ฯลฯ

## 3. แปลงหน่วย (F15)
แปลงจำนวนในหน่วยสั่ง (`order_unitCode`) เป็นหน่วยฐาน (`handling_quantity`) ก่อนลงสต็อก/คิดต้นทุนทุกครั้ง

### `CoreFunction.F15_01_convertUnit(materialCode, qty, inUnit, outUnit [, error_return_value=1])` (+ สำเนาใน `MMFunction.F15_01_convertUnit`)
- **เรียกจาก**: 43 ไฟล์ (`lookupdocument/AJ_Lookup_handling_quanttity.xml`, `GEN_SD_getPriceCondition_SO_price_per_unit.xml` …) + คีย์เวิร์ด `F15_01_CONVERTUNIT(` 23 ไฟล์ (`predefinemapping/F_09_01_Po_Update_Receive_unit.xml` …); JSP 32 จุด
- **ขั้นตอน**:
  1. `inUnit == outUnit` → คืน `qty`
  2. cache key `material|in|out` (MMFunction ใส่ namespace ด้วย; เก็บสูงสุด 100000 รายการ) → ถ้ามีใช้ค่า cache
  3. `baseMeasure = F15_01_01_convertMatUnitToBase(mat, inUnit)`, `outputMeasure = F15_01_02_convertMatBaseToUnit(mat, outUnit)` — อัตราเฉพาะวัสดุ
  4. ถ้าตัวใดตัวหนึ่ง = 0: ถ้า `unitofmeasureunitofmeasure.dimension` ของสองหน่วยเท่ากัน → ใช้อัตราทั่วไปของ dimension **ทั้งคู่** (`F15_01_03`, `F15_01_04`) ไม่งั้น `baseMeasure = outputMeasure = error_return_value`
  5. ผล = `qty × baseMeasure × outputMeasure` ถ้าทั้งคู่ ≠ 0 ไม่งั้น `qty × error_return_value` (ค่า default 1 → **แปลงไม่ได้ก็คืนจำนวนเดิมแบบเงียบ**)
- **อัตรา**:
  - F15_01_01 (หน่วย → ฐาน): หน่วยฐานของวัสดุ → 1; ไม่งั้น `select ratio1, ratio2 from materialmaterial a, materialmaterialunitconvertitem b, unitofmeasureunitofmeasure c where a.id=b.materialid and c.id=b.unitofmeasure1id and a.code=? and c.code=? [MF a,c]` → `ratio2/ratio1` (ตีความ: ratio1 หน่วยนี้ = ratio2 หน่วยฐาน); ไม่พบ → 0
  - F15_01_02 (ฐาน → หน่วย): SQL เดียวกัน → `ratio1/ratio2`
  - F15_01_03 / F15_01_04 (ทั่วไปตาม dimension): หน่วยฐานของ dimension (`F15_01_06` = `unitconvertunitconvert.base_unitid`) → 1; ไม่งั้น `select ratio_uom, ratio_base from unitconvertunitconvert a, unitconvertunitconvertunitofmeasureitem b, unitofmeasureunitofmeasure c where a.id=b.unitconvertid and a.dimension=c.dimension and b.uomid=c.id and c.code=?` → `ratio_base/ratio_uom` (เข้า) และ `ratio_uom/ratio_base` (ออก)
- **edge**: หน่วยเป็น null → NullPointerException; cache ไม่หมดอายุ (แก้อัตราใน master ต้อง restart); หาร 0 ผ่าน `MyMath.divide` (ผลไม่ชัดจากโค้ด)

### `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode(materialCode)` / `F15_02_convertPriceToPriceUnit`
- F15_01_05: 9 ไฟล์ (`predefinemapping/F_11_01_So_Update_Receive_unit.xml` …), JSP 48 จุด — code ของ `materialmaterial.baseunitid`
- F15_02 (0 ไฟล์): `input_price / F15_01_convertUnit(mat, qty, inUnit, outUnit)` — ราคาต่อหน่วยราคา

## 4. แปลงหน่วยแบบเก่า (mm-lib)

### `red.plugin.mm.stock.Stock.convertUnit(materialCode, uomFrom, uomTo, qty)`
- **จุดประสงค์**: แปลงจำนวนระหว่างหน่วย (คนละตัวกับ `CoreFunction.F15_01_convertUnit`) ใช้ตอนแปลงหน่วยสั่งเป็นหน่วยฐานในการ map เอกสาร
- **เรียกจาก**: 5 ไฟล์ — `predefinemapping/MM_Update_Gr_UnitConvert.xml`, `MM_Update_Gi_UnitConvert.xml`, `GEN_PC_P_INB_015_CONVERT_ORDER_UNIT_TO_BASEUNIT.xml`, `GEN_PC_P_VS_006_INITAL_BASE_COST_PRICE_FROM_TEMPPREPO.xml`, `SS_AutoCreate_Ingredientissue_By_Saleorder.xml` (ตัวหลังส่ง `round(order_quantity/base_quantity × use_quantity, 5)`)
- **ขั้นตอน**:
  1. หน่วยฐาน: `SELECT A.id materialid, A.materialgroupid, B.* FROM materialmaterial A, unitofmeasureunitofmeasure B WHERE A.baseunitid=B.id AND A.code=:mat`
  2. `uomFrom = uomTo` → คืน qty
  3. อัตราเฉพาะวัสดุ `materialmaterialunitconvertitem` (`B.materialid=A.id AND B.unitofmeasure1id=C.id`): `ratio1` หน่วย unit1 = `ratio2` หน่วยฐาน → to=ฐาน: `qty × ratio2/ratio1`; from=ฐาน: `qty × ratio1/ratio2`; ไม่ใช่ฐานทั้งคู่ (ต้องพบ 2 แถว): `qty × ratio2_from/ratio1_from × ratio1_to/ratio2_to`
  4. ไม่พบ → `getconvertUnitNotFindInMaterial`: `unitofmeasureunitofmeasure.conversion_quantity / conversion_base_quantity` (left join `…materialgroupitem`, `…materialitem`); ต้อง `dimension` เท่ากัน; `is_specific_to`: `GENERAL`/ว่าง = ใช้ได้, `MATERIAL_ONLY`/`MATERIAL_GROUP_ONLY` = id ต้องตรง, `MATERIAL_GROUP_AND_MATERIAL` = ไม่ได้ implement (ผล 0)
- **ตาราง**: อ่าน `materialmaterial`, `materialmaterialunitconvertitem`, `unitofmeasureunitofmeasure`, `unitofmeasureunitofmeasurematerialgroupitem`, `unitofmeasureunitofmeasurematerialitem`
- **edge case**: ผิดกฎ/มิติไม่ตรง → `-1`; exception → `-1`; จำนวนแถวไม่ตรงที่คาด (เช่น left join ได้หลายแถวเพราะผูกหลายวัสดุ/กลุ่ม) → `0` เงียบๆ; ไม่ปัดเศษ

`getInventoryStock`/`getInventoryStockAmount`/`getAvailableStock` (เรียกจาก pp-lib ที่ dead เท่านั้น): `openquantity|openamount` ของ summary เดือนนั้น + Σ movement วันที่ 1..todate จาก `poststockpoststock*` (available: `poststockreservepoststockreserve*`) — คอลัมน์ `openquantity/materialID` ไม่ชัดว่าตรง schema ปัจจุบัน

## 5. ตรวจสต็อกคงเหลือ (F16) — ยอดพอ / batch / ยอด ณ วันที่
ตรวจว่าการตัดสต็อกจะทำให้ยอดติดลบหรือไม่ และฟังก์ชันอ่านยอดคงเหลือ

### `MMFunction.isCheckStockTxType(txType, action)` / `isUseCheckStock` / `isCheckStockByStorageLocation` / `checkTradingNonStock`
- **isCheckStockTxType** — เมื่อไรต้องตรวจ: `GR`, `IB`, `OB5` + post → ไม่ตรวจ; `GI`, `IB5`, `OB` + unpost → ไม่ตรวจ; นอกนั้นตรวจ (เช่น GI/GD post, ยกเลิก GR, AJ ทั้งสองทาง)
- `isUseCheckStock` = `USE_CHECK_STOCK` ≠ `N`; `isCheckStockByStorageLocation(storage)` = `IS_NEGATIVE` ≠ `Y`
- `checkTradingNonStock(items)` (JSP 7 จุด): false เฉพาะเมื่อ **ทุก** บรรทัดมี stocktypeCode อยู่ในรายการ `STOCKTYPE_TRADING_NONSTOCK`

### `MMFunction.F16_01_CheckStockStausByModels(conn, txno, items, txDate, checkCurrent)` + `hasNegativeRunningBalance`
- **จุดประสงค์**: ตัวตรวจหลักตอน confirm GR/GI/GD และตอนยกเลิก — true = พอ
- **เรียกจาก**: confirm/cancel ของ GR/GI/AJ/PRC; ผ่าน `CoreFunction.F16_01_CheckStockStausByModels(ms, duedate[, checkCurrent])` 17 ไฟล์ (`businessprocess/API_SD_003_OUB2.xml`, `API_PC_002_INB5.xml` …), JSP 14 จุด
- **ขั้นตอน**:
  1. `USE_CHECK_STOCK='N'` → true
  2. ต่อบรรทัด: หา id ของ material/storagelocation/stockstatus จาก code; storagelocation `IS_NEGATIVE='Y'` → ข้าม; stocktype `Non stock Item` หรือ `Non stock (STD_Cost)` → ข้าม
  3. `qty_base = F15_01_convertUnit(qty, order_unitCode → baseunit)` (order_unitCode ว่าง = หน่วยฐาน)
  4. `hasNegativeRunningBalance(material, storage, status, txDate, qty_base)` → true = ไม่พอ → คืน false ทันที
  5. exception ใด ๆ → false
- **SQL running balance** (ตรวจว่าการแทรกรายการ −qty ณ txDate ทำให้ยอดสะสม **ณ จุดใดก็ได้ตั้งแต่ต้นเดือนเป็นต้นไป** ติดลบหรือไม่ รวมรายการที่ลงวันที่หลัง txDate ด้วย):
  ```sql
  WITH opening_balance AS (
    SELECT material, storagelocation, stockstatus, open_qty AS opening_qty
    FROM poststockpoststocksummary
    WHERE material=? AND storagelocation=? AND process_yyyymm=:txMonth AND stockstatus=?),
  movements AS (
    SELECT material, storagelocation, stockstatus, txdate AS movement_date, qty AS quantity, processtime
    FROM poststockpoststockmovement
    WHERE material=? AND storagelocation=? AND stockstatus=? AND txdate >= :firstDayOfTxMonth
    UNION ALL SELECT :mat, :storage, :status, :txDate, -:qty, CURRENT_TIMESTAMP)
  SELECT running_balance FROM (
    SELECT COALESCE(SUM(m.quantity) OVER (PARTITION BY m.material, m.storagelocation, m.stockstatus
                                          ORDER BY m.movement_date, m.processtime), 0)
           + COALESCE(ob.opening_qty, 0) AS running_balance
    FROM movements m LEFT JOIN opening_balance ob
      ON ob.material=m.material AND ob.storagelocation=m.storagelocation AND ob.stockstatus=m.stockstatus) t
  WHERE running_balance < 0 LIMIT 1
  ```
  มีแถว → ไม่พอ; SQL error → ถือว่าไม่พอ
- **edge**: ไม่กรอง batch; summary หลายแถว (หลาย batch) ทำให้ join ซ้ำ → ผลคลาดเคลื่อน (ไม่ชัดว่าตั้งใจ); ผู้เรียกต้อง group บรรทัดก่อน (`confirmGR/GI` group ตาม material/storage/status แล้ว)

### `MMFunction.checkStockdetail(md, item, action)` / `disPlayErrorStock` / `posDisPlayErrorStock`
- **จุดประสงค์**: ตรวจแล้วคืนรายการ error ไว้แสดงบนหน้าจอ · **เรียกจาก**: JSP 29 จุด (`util/wf-checkcondition-*.jsp`, `posinterface/*_save_process.jsp` …), `checkStockSerialAdjust_flow`; `disPlayErrorStock` (ตาราง HTML) JSP 39 จุด
- **ขั้นตอน**: ปิดด้วย `USE_CHECK_STOCK`, storage `IS_NEGATIVE`, `isCheckStockTxType`; วันที่ตรวจ = postdate ตามโหมด `STOCK_POSTDATE_*`; group บรรทัดตาม `materialCode, storagelocationCode, batchnumberCode` รวม quantity/handling_quantity; ข้าม stocktype non-stock; AJ + post → `quantity × -1` (บรรทัดลบของใบปรับคือการตัด); แปลงเป็นหน่วยฐาน → `hasNegativeRunningBalance` → ถ้าติดลบสร้างแถว error `{materialCode, storagelocationCode, stockstatusCode, quantity, quantity_mov, running_balance, inventory_quantity = running_balance − quantity, txDate}` ไม่ซ้ำต่อ material|storage|status

### `CoreFunction.F16_01_CheckStockStaus(...)` / `...Cost` / `...Company` / `...CostCurrent` / `F19_06_GetStockUnitBalance` / `MMFunction.getStockCurrentByMaterial`
- อ่านยอดคงเหลืออย่างเดียว — `F16_01_CheckStockStaus` JSP 45 จุด, XML 0 ไฟล์
- **F16_01_CheckStockStaus(txDate, mat, storage, batch, status, serial)**: `SUM(open_qty)` ของ `poststockpoststocksummary` เดือนของ txDate + `SUM(qty)` ของ movement `txdate` ตั้งแต่วันที่ 1 ถึง txDate (กรอง storage/batch เมื่อไม่ว่าง, status ตรงตัว) → `round(...,5)`; overload ไม่มีวันที่ → `SUM(open_qty+qty)` ของเดือนล่าสุดที่มีแถว (`GROUP BY … ORDER BY processyear DESC, processmonth DESC LIMIT 1`)
- **...Cost**: เหมือนกันแต่ขยาย status ตามกฎ `CALCULATE_COST_BLOCK` (ดูหัวข้อ MA) ไม่ปัดเศษ; **...Company/CompanyCost**: ตาราง company (synchronized)
- **...CostCurrent / CompanyCostCurrent**: ต่อ status ที่ขยายแล้ว อ่าน `open_qty, qty` ของ summary แถวเดียวที่ `ORDER BY processyear DESC, processmonth DESC LIMIT 1` แล้วรวม → ถ้าไม่ระบุ storage/batch จะได้แถวเดียว (ไม่ใช่ผลรวมทุก storage/batch)
- **F19_06_GetStockUnitBalance(txDate, mat, storage, batch)**: `open_qty` เดือนของ txDate + `qty` movement ต้นเดือนถึง txDate (ทุก status)
- **MMFunction.getStockCurrentByMaterial**: `SUM(open_qty)` (ไม่บวก qty) ของเดือนที่ระบุ กรอง status/storage/batch — ใช้ใน `Update_Macost_from_GR/GI` เพื่อดูว่ายอดยกมาติดลบหรือไม่

### ตรวจกับ inventory microservice (`MMFunction.checkStockMicroserviceDetail`, `API_CheckStockMicroservice`)
- ใช้เมื่อ `CHECKSTOCK_MICROSERVICE='y'` และเอกสารไม่มี `flow_refdoctype`; group ตาม material/storage/batch/serial; ตรวจเฉพาะ material และ storage ที่ `IS_ONLINE='Y'`; เรียก `HTTP_API_INVEN_STOCK` + `/checkstockavailablebyproductidcompanyid` (companyid = `COMPANYID_MICROSERVICE`) → qty > ยอด API = error
- ตัวเรียก `F16_01_CheckStockMicroserviceByModel(s)` ไม่มีผู้เรียกใน XML/JSP (ดูภาคผนวก)

## 6. Serial number — กฎสถานะ / การ post / ยอดสรุปรายเดือน (Serial number control)
คุมสินค้า `materialmaterial.do_serial='y'` ทีละชิ้น: ตรวจก่อนยืนยันเอกสาร, ผูก serial กับแถวสินค้า (`ref_orderkey`), อัปเดต master + ประวัติ, สะสมยอด 0/1 ต่อ serial ต่อเดือน
ตาราง: `serialnumberserialnumber` (master: `serialcode`, `serialstatus`, `current_storagelocation*`, `inbound_/outbound_refdocno`, `price`), `serialnumberserialnumbertrackingitem` (ประวัติ: `tracking_date`, `refdocno`, `serialnumber_status_before/afterupdate`, `storagelocation_from*/to*`, `actiontype` post/unpost), `serialnumberserialnumberpartneritem`, `serialnumberconfigserialnumberconfig` (PK `movementtypecode`+`itemcategorycode`: `serialstatus_validation`, `serialstatus_to`, `activity_type`, `update_type`, `process_sign`, `storage_post`, `company_post`), `serialprofileserialprofile` (`serialprofiletype` 1 = กรอกเลขเอง, 2 = ระบบรันจาก `materialmaterial.counter`)
`serialstatus` ที่โค้ดใช้ตรงตัว: `'0'` มี master แต่ยังไม่รับเข้า, `'1'` อยู่ในคลังพร้อมขาย, `'4'` อยู่ในคลังฝากขาย; ไม่มี config → default validation `'111'` / to `'888'` (รหัสอื่นมาจากข้อมูล config — ไม่ชัดจากโค้ด). SQL อ่าน master ต่อท้าย `REDScriptCalculate.toSQLMasterFilter(...)` เสมอ

### `SerialNumberFunction.checkSerial_post(Model md)`
- **จุดประสงค์**: ประตูตรวจ serial ก่อน post เอกสารเคลื่อนไหวสินค้า (`true` = ผ่าน)
- **เรียกจาก**: 13 ไฟล์ — `businessprocess/GEN_MM_001_GR_NEW.xml`, `businessprocess/GEN_MM_002_GI_NEW.xml`, `businessprocess/GEN_MM_002_GI_2LEVEL.xml`, `businessprocess/API_SD_003_OUB2_NEW.xml`, `businessprocess/GEN_SD_009_Memberpoint.xml` …
- **อินพุต**: `movementTypeCode`, `txType`, `txDate`, `storagelocationCode`, `MaterialItem`, `Serialnumberitem` (`materialCode`, `serialnumber`, `itemcategoryCode`)
- **ขั้นตอน**:
  1. `getSerialnumberConf`: `SELECT movementtypecode, serialstatus_validation, serialstatus_to, moving_type, activity_type, update_type, process_sign FROM serialnumberconfigserialnumberconfig WHERE movementtypecode=?` แถวแรก (ไม่กรอง itemcategory)
  2. ไม่มี config → `true` (movement ไม่คุม serial)
  3. `update_type`='create' → `checkCreateSerial`; อื่น → `checkMovementSerial(md,"post")`; ผ่านเมื่อ `ERROR`≠`Y`
- **edge case**: หลาย itemcategory ต่อ movement → ได้แถวไหนไม่แน่นอน; `checkSerial_post_h` = ตัวเดียวกันแต่คืน HashMap

### `SerialNumberFunction.checkMovementSerial(Model md, String actionType)`
- **จุดประสงค์**: ตรวจ serial ของเอกสารเคลื่อนไหว — ข้อมูลครบ, จำนวนตรง, สถานะ, คลัง
- **เรียกจาก**: Java — `checkSerial_post(_h)`, `CoreFunction.checkStockSerialAdjust_flow`
- **ขั้นตอน**:
  1. `checkSerialGeneral`: แถวต้องมี `materialCode`+`serialnumber` (`ERROR_RequireField`); ห้ามซ้ำ `mat#serial` (`ERROR_Dup_Field`); `listQuantityMatItemSerialItemNotEqual` — Σ`MaterialItem.quantity` ต่อสินค้า (ไม่ใช่ handling_quantity) ต้องเท่าจำนวนแถว serial, serial ของสินค้าที่ไม่คุม serial หรือไม่อยู่ใน MaterialItem = error (`ERROR_Quantity`)
  2. สถานะปัจจุบัน: `SELECT CURRENT_STORAGELOCATIONCODE, SERIALSTATUS FROM serialnumberserialnumber WHERE MATERIALCODE=? AND SERIALCODE=?`
  3. สถานะ ณ txDate:
     ```sql
     SELECT b.STORAGELOCATION_FROMCODE, b.STORAGELOCATION_TOCODE, b.SERIALNUMBER_STATUS_AFTERUPDATE, b.ACTIONTYPE
     FROM serialnumberserialnumber a JOIN serialnumberserialnumbertrackingitem b
       ON a.id=b.SERIALNUMBERID AND date(b.tracking_date)<=:txDate
     WHERE a.MATERIALCODE=? AND a.SERIALCODE=? ORDER BY detailorderno DESC LIMIT 1
     ```
     คลัง = TOCODE ถ้า post ไม่งั้น FROMCODE
  4. สถานะทั้งสองต้อง = config (movement + itemcategory ของแถว) `serialstatus_validation` (post) / `serialstatus_to` (unpost) → ไม่งั้น `ERROR_Serial_Status`
  5. ถ้า `MMFunction.isCheckStockTxType(txType, actionType)` (false เมื่อ GR/IB/OB5+post หรือ GI/IB5/OB+unpost = ฝั่งรับเข้า) → คลังทั้งสองต้อง = `storagelocationCode` ไม่งั้น `ERROR_Serial_Storage`
- **edge case**: serial ไม่มีประวัติถึง txDate → สถานะ null → ไม่ผ่าน (ย้อนวันก่อนรับไม่ได้)

### `SerialNumberFunction.checkCreateSerial(Model md)`
- **จุดประสงค์**: ตรวจ movement ที่ `update_type=create` (รับ serial ใหม่)
- **เรียกจาก**: Java — `checkSerial_post(_h)`
- **ขั้นตอน**: `checkSerialGeneral` + ต่อแถว `checkCreateSerialItem`: สินค้าต้อง `do_serial`=y; profile '1' → ต้องไม่มี serial ที่ `serialstatus<>'0'`; profile อื่น → ต้องมี serial อยู่แล้ว; ไม่ผ่าน → `ERROR_Not_Create`

### `CoreFunction.checkStockSerialAdjust_flow(Model ajModelx)`
- **จุดประสงค์**: ตรวจก่อนยืนยันใบปรับปรุงสต็อก (AJ)
- **เรียกจาก**: 2 ไฟล์ — `businessprocess/GEN_MM_003_AdjustStock.xml`, `businessprocess/GEN_MM_003_AdjustStock_NEW.xml` (`$VG GEN_MM_003_AdjustStock_CONFIRM_AJ`='Y' ข้าม)
- **ขั้นตอน**:
  1. `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ` มี `(movement)` → แถวใด `cost_per_unit`=0 → `false`
  2. แถว `quantity<0` groupBy `materialCode,storagelocationCode,batchnumberCode,serialnumberCode` (ยังติดลบ) → `MMFunction.checkStockdetail(...,"post")` มีขาด → `false`
  3. กลับเครื่องหมายแถวลด, `Serialnumberitem`=`SerialNumberDeleteItem` → `checkMovementSerial(post)`; ผ่านแล้วแถวเพิ่ม + `SerialNumberAddItem` → `checkSerial_post_h`
- **system parameter**: `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ` — movement รูป `(CODE)` ที่ต้องมีต้นทุนต่อหน่วย

### `SerialNumberFunction.Update_RefOrderKey_Serialnumber(txno, txtype, $F)`
- **จุดประสงค์**: ผูก serial เข้าแถวสินค้า + ตั้งราคาทุน serial ใหม่
- **เรียกจาก**: 21 ไฟล์ ผ่าน EJB `PluginControllerFacade` action `Update_RefOrderKey_Serialnumber` — `businessprocess/GEN_MM_001_GR_NEW.xml`, `businessprocess/API_SD_003_OUB2_NEW.xml`, `businessprocess/API_SD_003_OUB_Deposit_NEW.xml`, `businessprocess/API_SD_005_OUB_SELLIN.xml` …; Java `MMFunction.confirmGR/confirmGI`
- **ขั้นตอน**:
  1. ตารางเอกสารจาก `WFControllerFacade.getFacadeName(txtype)` → `<x><x>` / `<x><x>serialnumberitem`
  2. ต่อสินค้า: คิวแถว `detailorderNo | quantity | netamount_before_vat/quantity | serialprofiletype` ตามลำดับ
  3. ต่อ serial: แถวแรกที่คงเหลือ ≥1 → ลด 1, `ref_orderkey` = detailorderno; profile '1' และ serial ยังไม่มี → `price` = `netamount_before_vat/quantity`; GR/GD → itemcategory `IC_034`, GI → `IC_035`
     ```sql
     UPDATE <x><x> a JOIN <x><x>serialnumberitem b ON a.id=b.<x>id [JOIN itemcategoryitemcategory c ON c.code='IC_034']
     SET ref_orderkey=:detailorderno [,b.price=:p] [,b.itemcategoryid=c.id,b.itemcategorycode=c.code,b.itemcategoryname=c.name]
     WHERE a.txno=:txNo AND detailorderno=:serial_detailorderno
     ```
- **edge case**: serial เกินจำนวนในแถว → ไม่ถูกผูก

### `SerialNumberFunction.Update_AJRefOrderKey_Serialnumber(txno, txtype, $F)`
- **จุดประสงค์**: แบบเดียวกันสำหรับ AJ + ต้นทุนแถวลดของสินค้า costing SERIAL
- **เรียกจาก**: 2 ไฟล์ — `predefineaction/GEN_MM_FTM_002_Update_Handling_Quantity_AdjustStock.xml` (+stringlist); Java `MMFunction.confirmAdjuststock`
- **ขั้นตอน**:
  1. แถว qty>0 → คิวเพิ่ม (ราคา `cost_amount/quantity`); qty<0 → คิวลด (|qty|)
  2. `SerialNumberAddItem`: ผูก `ref_orderkey`, ตั้ง `price` ถ้า (profile 1 และ serial ยังไม่มี) หรือ (profile 2 และสถานะ '0'); `SerialNumberDeleteItem`: ผูก + `b.price = serialnumberserialnumber.price`
  3. `updateCostAdjuststokDecrease`:
     ```sql
     SELECT a.id, b.ref_orderkey, SUM(s.price) cost_amount
     FROM adjuststockadjuststock a JOIN adjuststockadjuststockserialnumberdeleteitem b ON a.id=b.ADJUSTSTOCKID
       JOIN materialmaterial c ON b.materialid=c.id JOIN materialgroupmaterialgroup d ON c.materialgroupid=d.id
       JOIN materialtypematerialtype e ON d.materialtypeid=e.id
       JOIN serialnumberserialnumber s ON b.materialid=s.materialid AND b.SERIALNUMBER=s.serialcode
     WHERE a.txno=? AND e.costing_model='SERIAL' GROUP BY a.txno, b.ref_orderkey;
     UPDATE adjuststockadjuststockmaterialitem a SET a.cost_amount=:c, a.cost_per_unit=:c/a.HANDLING_QUANTITY,
       a.st_cost_per_unit=:c/a.HANDLING_QUANTITY WHERE a.adjuststockid=:id AND a.detailorderno=:ref_orderkey
     ```
     ต้นทุนแถวลด = Σ ราคาทุนรายชิ้นของ serial ที่ตัด (เครื่องหมาย cost_per_unit ขึ้นกับ HANDLING_QUANTITY — ไม่ชัดจากโค้ด)
- **edge case**: ลูปแถวลดเช็ค `hmAdd` แต่ใช้คิว `hmDel` → serial ลดของสินค้าที่ไม่มีแถวเพิ่มไม่ถูกผูก (บั๊กเดิม)

### `SerialNumberFunction.updateSerialnumber / undoSerialnumber($F, Model)`
- **จุดประสงค์**: post/unpost serial ตามเอกสาร (lock `SerialNumberFunctionUpdate`) → `doUpdateSerialnumber(…,"post"|"unpost")`
- **เรียกจาก**: update 3 ไฟล์ — `predefinemapping/Update_Serialnumber_Serialstatus.xml`, `predefineaction/updateSerialMaster.xml` (EJB) +stringlist; undo 4 ไฟล์ — `predefinemapping/Undo_Update_Serialnumber_Serialstatus.xml`, `predefineaction/undoSerialMaster.xml` +stringlist 2; Java `MMFunction.confirmGR/confirmGI/confirmAdjuststock` (update), `cancelAdjuststock` (undo)
- **อินพุต**: `txType`, `txNo`, `movementtypeCode`, `txDate`, `businesspartnerCode`, `storagelocationCode/ID`; แถว `SerialNumberItem` (AJ = Add+Delete) มี `price`, `weight`, `itemcategoryCode`
- **ขั้นตอน**:
  1. config: post → to=`serialstatus_to`, check=`serialstatus_validation`; unpost สลับกัน; สถานะลงยอดสรุป: post → GI ใช้ validation อื่นใช้ to; unpost → GI ใช้ to อื่นใช้ validation (AJ อ่าน config ต่อแถวตาม itemcategory)
  2. post และ serial ยังไม่มี → `createSerialnumberByModel`
  3. serial มีอยู่แล้ว → แก้ master (ประวัติแถวใหม่ = max+100):
     - GR: status=to, คลังปัจจุบัน=คลังเอกสาร (unpost ว่าง), `businesspartnerCode`, `inbound_refdocno/type`, `purchasetime`
     - GI: status=to, คลังว่าง (unpost=คลังเอกสาร), `saledate`, `outbound_refdocno/type`
     - AJ: status=to; `process_sign`<1 (ลด) → post ล้างคลัง; ไม่งั้น (เพิ่ม) → unpost ล้างคลัง
     - SNU: เฉพาะเมื่อสถานะปัจจุบัน = check → clone ประวัติล่าสุด, status=to
     - txType อื่น: เพิ่มประวัติอย่างเดียว
     - `activity_type`='sale' → เพิ่ม PartnerItem (ลูกค้า)
  4. `updateSerialnumberPosting` ทุก serial (error ถูกกลืน)
- **edge case**: GI/OB post serial ที่ไม่มี master → throw (สร้างได้เฉพาะ GR/AJ/SNU); id คลังที่ส่งยอดสรุปถูกตั้ง 0 เมื่อ serial ออกจากคลังและไม่ reset ต่อแถว; `price` อ่านด้วย `getInt` → ทศนิยมหาย; cancelGR/cancelGI ใน MMFunction ไม่เรียก undo เอง

### `SerialNumberFunction.createSerialnumberByModel(...)` (private)
- **จุดประสงค์**: สร้าง master serial ตอนรับเข้า (txType ต้องเป็น GR/AJ/SNU)
- **ขั้นตอน**: status=`serialstatus_to` (default 888); เลข: profile 1 → code `<mat>-<serial>`, serialcode/barcode = serial ที่กรอก; profile 2 → `counter+1` รูป `%07d`: code `<mat>-NNNNNNN`, serialcode `<mat>NNNNNNN`, barcode `<material barcode>NNNNNNN`; ค่าเริ่ม `usagestatus`=release, `reservations_status`='0', คลัง, inbound ref, `purchasetime`, price/weight, manufacturer+BP จาก profile; ประวัติแถว 100 ('0'→to); แล้ว `UPDATE materialmaterial SET counter=:res_counter`
- **edge case**: profile 2 ไม่สนเลขที่ผู้ใช้กรอก; หา profile ไม่เจอ → UPDATE counter=0 (reset)

### `SerialNumberFunction.updateSerialnumberPosting(material, serial, movement, txDate, action, storageId, status, itemcategory)`
- **จุดประสงค์**: ลงยอดสรุป serial รายเดือน (0/1 ต่อชิ้น) ระดับคลัง/บริษัท
- **เรียกจาก**: Java — `doUpdateSerialnumber`
- **ขั้นตอน**:
  1. config `storage_post`, `company_post`, `process_sign` (unpost → ×-1); เดือน/ปีจาก txDate
  2. `storage_post`='Y' → `serialnumberserialnumbersummary` (มี storagelocation); `company_post`='Y' → `serialnumberserialnumbercompanysummary`
  3. `dr=1` ถ้า sign>0 ไม่งั้น `cr=1`; ตาราง `<table>_new` ลบแล้ว INSERT แถวเดียวต่อ serial+เดือน (= ความเคลื่อนไหวล่าสุดของเดือน)
  4. `monthEndSerialnumberByKeysNew`: ให้มีแถวเดือนนี้ในตารางหลัก แล้ววนเดือนถึงปัจจุบัน — เดือนถัดไปยังไม่มี → INSERT `opendr = _new.dr` ของเดือนนี้ (ถ้ามี) หรือยก opendr/opencr; มีแล้ว → ถ้าเดือนนี้มี `_new` ให้หยุด ไม่งั้นลบแล้วยก opendr ใหม่
  → ยอดยกมาของ serial = 1 ถ้าล่าสุดเป็นรับเข้า, 0 ถ้าจ่ายออก
- **edge case**: `process_sign`=0 นับเป็น cr; `listProcessMonthYear` ตั้งคีย์ `processyear` แต่อ่าน `processYear` — ไม่ชัดจากโค้ดว่า Model ไม่สนตัวพิมพ์

### `SerialNumberFunction.checkExistSerialByModels(Models items)`
- **จุดประสงค์**: คืนรายการ `mat#serial` ที่มี master แล้ว (`SELECT a.code FROM serialnumberserialnumber a WHERE a.serialcode=? AND a.MATERIALCODE=?`; SQL error ถือว่ามี)
- **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_MM_015_SerialUpdate.xml` (คู่ `$VG GEN_MM_015_SNU_CONFIRM_SNU`)

### CoreFunction serial wrappers / stubs
- `CoreFunction.createUpdateSerialnumber($F, md)` — **stub คืน `false` เสมอ** แต่ถูกเรียกจาก 1 ไฟล์ `predefinemapping/createUpdateSerialnumberIB.xml`
- `CoreFunction.generateSerialNo` คืน "" (ใช้ในงานสินทรัพย์ `createGrassetsMatItemByINBMatItem`), `CoreFunction.createSerialnumberByModel` ว่าง
- กฎใน `SerialNumberFunction.checkConfirmIB/OB/OB5_Serialnumber` (ผ่าน wrapper CoreFunction ที่ไม่มีผู้เรียก): IB profile 2 ต้องมี serial สถานะ '0', profile 1 ต้องยังไม่มี; OB ต้องอยู่คลังเอกสารสถานะ '1' (movement `OB-04` ฝากขาย = '4'); OB5 สถานะ '4'

## 7. ลงบัญชีคุมสต็อก: post / unpost / ยกยอดไปเดือนถัดไป
หัวใจของการเคลื่อนไหวสต็อกฝั่ง Java — ทุก confirm/cancel ของ GR/GI/GD/AJ/PRC จบที่สองฟังก์ชันนี้ภายใน transaction เดียวกับการคิดต้นทุน

### `MMFunction.poststock(conn, txno, txtype, movementtypeCode, txdate)` → `poststockAction`
- **เรียกจาก**: `confirmGR`, `confirmGI`, `confirmAdjuststock`, `confirmPRC` (ไม่ถูกเรียกตรงจาก XML)
- **อินพุต**: txtype `GR`/`GD`/`GI`/`AJ`/`PRC`; txdate = วันที่เอกสาร (GI ใช้ postdate ตาม `resolvePostDate`)
- **ขั้นตอน**:
  1. `sign = -1` เมื่อ txtype=`GI` ไม่งั้น `+1` (GR/GD/AJ/PRC บวก — AJ ใช้เครื่องหมายของจำนวนในบรรทัดเอง)
  2. `postCompany = checkPostStockCompanyByMovementtype(movementtype)`
  3. โหลดบรรทัด: PRC → `pricechangepricechangematerialitem` (`loadPRCMaterialItem`), AJ → `adjuststockadjuststockmaterialitem` (`loadADJMaterialItem`), อื่น ๆ → `<gi|gr|gd><…>materialitem` (`loadGIGRMaterialItem`) join material/group/type เพื่อเอา stocktype
  4. ต่อบรรทัดที่ `getConfigStockUnitUpdate(mvt, itemcategorycode, stocktypecode)` = true (do_stock='y'):
     - `qty = handling_quantity × sign`, `qty2 = quantity2 × sign`
     - `amount = 0` ถ้า AJ ไม่งั้น `cost_amount × sign`
     - PRC → `qty = qty2 = 0` (ปรับมูลค่าอย่างเดียว)
     - `moving_type = resolveMovingType(mvt, itemcategory)`
     - insert movement (status `P`, processtime = เวลาปัจจุบัน) → upsert summary ของ **เดือนของ txdate**:
       ```sql
       INSERT INTO poststockpoststocksummary (processyear, processmonth, material, storagelocation, stockstatus, batchnumber, qty, qty2, amount, movement_id)
       VALUES (...) ON DUPLICATE KEY UPDATE qty=qty+VALUES(qty), qty2=qty2+VALUES(qty2), amount=amount+VALUES(amount), movement_id=VALUES(movement_id)
       ```
       → `UPDATE movement a JOIN summary b ON a.id=b.movement_id SET a.balance_qty=b.open_qty+b.qty, a.balance_qty2=…, a.balance_amount=b.open_amount+b.amount WHERE a.id=:newId`
     - ถ้า postCompany ทำซ้ำกับตาราง company (storagelocation = 0/ไม่มี)
  5. ถ้าเดือนของ txdate < เดือนปัจจุบัน → `monthendBykey(year, month, เดือนที่ห่าง, sign, …)`: วนทุกเดือนถัดไปจนถึงเดือนปัจจุบัน
     ```sql
     INSERT INTO poststockpoststocksummary (processyear, processmonth, material, storagelocation, stockstatus, batchnumber, open_qty, open_qty2, open_amount)
     VALUES (:y, :m, ..., handling_quantity*sign, quantity2*sign, cost_amount*sign)
     ON DUPLICATE KEY UPDATE open_qty=open_qty+VALUES(open_qty), open_qty2=open_qty2+VALUES(open_qty2), open_amount=open_amount+VALUES(open_amount), movement_id=VALUES(movement_id)
     ```
     (company เหมือนกันไม่มี storagelocation และไม่แตะ movement_id)
- **ข้อสังเกต/ความไม่สอดคล้องในโค้ด**:
  - `monthendBykey` ใช้ค่าดิบจากบรรทัด ไม่ใช่ค่าที่ปรับแล้ว → ใบ PRC ย้อนเดือนจะบวก `open_qty` ของเดือนถัดไปด้วย handling_quantity (ทั้งที่เดือนเอกสารบวก qty=0) และใบ AJ ย้อนเดือนจะบวก `open_amount` ด้วย cost_amount (ทั้งที่เดือนเอกสารบวก amount=0)
  - `movement_id=VALUES(movement_id)` ใน statement ยกยอดไม่ได้ส่งคอลัมน์ movement_id → ค่าที่ได้คือ NULL (ผลจริงขึ้นกับ schema — ไม่ชัดจากโค้ด)
  - balance_* ของ movement คือยอด ณ เวลาที่ post (ไม่ถูกคำนวณใหม่เมื่อมีรายการย้อนวันที่)

### `MMFunction.unPoststock(conn, txno, txtype, txDate)` → `unPoststockAction`
- **เรียกจาก**: `cancelGR`, `cancelGI`, `cancelAdjuststock`, `cancelPRC`
- **ขั้นตอน**:
  1. `SELECT id, material, storagelocation, stockstatus, batchnumber, txdate, detailorderno, qty, qty2, amount, movementtypecode, moving_type FROM poststockpoststockmovement WHERE txno=? AND txtype=? AND status='P' AND ref_id IS NULL`
  2. ต่อแถว: `UPDATE … SET status='U' WHERE id=?`; insert แถวกลับรายการ qty/qty2/amount กลับเครื่องหมาย, status `C`, `ref_id` = id เดิม, txdate = txDate ที่ส่งเข้ามา (วันที่ของหัวเอกสาร ณ ตอนยกเลิก)
  3. `UPDATE poststockpoststocksummary SET qty=qty+?, qty2=qty2+?, amount=amount+?, movement_id=? WHERE processyear=:ปีของ txDate AND processmonth=:เดือน AND material=? AND storagelocation=? AND stockstatus=? AND batchnumber=?` (UPDATE ไม่ใช่ upsert — ถ้าไม่มีแถว summary จะไม่เกิดอะไร) → update balance
  4. ทำซ้ำกับ company movement ที่ status `P`
  5. เดือนย้อนหลัง → `monthendBykey(..., sign=-1)` กับค่าของแถวเดิม
- **edge**: ถ้า header txdate ถูกแก้หลัง post การกลับรายการจะลงเดือนใหม่ไม่ตรงเดือนเดิม

### `MMFunction.resolvePostDate(conn, txNo, movementtypeCode, txDate, postDate)` (GI เท่านั้น)
- โหมดจาก `STOCK_POSTDATE_<movementtypecode>` ถ้าว่างใช้ `STOCK_POSTDATE_DEFAUTL` ถ้าว่างใช้ `TXDATE`
- `TXDATE` → `UPDATE gigi SET postdate=txdate WHERE txno=?`, ใช้ txdate; `POSTDATE_USER` → ใช้ postdate ที่ผู้ใช้กรอก; `POSTDATE_SYS` → วันนี้ และ update postdate = วันนี้

## 8. ยืนยัน/ยกเลิก GR GI AJ PRC (EJB action)
action ฝั่ง Java ที่ workflow เรียกตอนยืนยัน (ลงสต็อก+คิดต้นทุน) และตอนยกเลิก — แต่ละตัวคืน `"success"`/`"error"` ผ่าน `PluginControllerFacadeEJB`

### `MMFunction.confirmGR($F, txNo, txType)` (EJB `confirmGR`) / `confirmGI` (EJB `confirmGI`)
- **เรียกจาก**: `confirmGR` 5 ไฟล์ (`businessprocess/GEN_MM_001_GR_NEW.xml`, `GEN_MM_001_GR_loadtest.xml`, `QUICK_PC_009_GR.xml`, `predefineaction/QGR_M_001_CostBackoffice.xml` + สำเนา); `confirmGI` 7 ไฟล์ (`GEN_MM_002_GI.xml`, `GEN_MM_002_GI_NEW.xml`, `GEN_MM_002_GI_2LEVEL.xml`, `GEN_MM_002_GI_loadtest.xml`, `TRADE_MM_001_GI.xml` …)
- **ขั้นตอน (GR/GD)** — ทั้งหมดใน transaction เดียว (`autoCommit=false`):
  1. ตาราง = `gd` ถ้า txType=GD ไม่งั้น `gr`; โหลดหัว (`flow_refdoctype`, `flow_refdocno`, `movementtypeCode`, `storagelocationCode`, `txdate`); ไม่พบ → false
  2. ถ้า `isCheckStockTxType(txType,"POST")` (GD ตรวจ, GR ไม่ตรวจ) → บรรทัดที่ group แล้ว → `F16_01_CheckStockStausByModels(conn, txNo, items, txDate, true)`; ไม่พอ → rollback, สถานะเอกสาร `wait`, false
  3. `SerialNumberFunction.Update_RefOrderKey_Serialnumber` + `updateSerialnumber` (ผ่าน `$F` — คนละ connection กับ transaction นี้ จึงน่าจะไม่ rollback ร่วม; ไม่ชัดจากโค้ด)
  4. `Update_Macost_from_GR(conn, …)` (คิดต้นทุนบรรทัด) → `poststock(conn, …, txDate)` → commit → true
  5. exception → rollback แล้วลองใหม่ (รอ 100–199 ms สุ่ม) สูงสุด 10 ครั้ง; ครบแล้วยังพัง → สถานะ `wait1`, false
- **GI ต่างจาก GR**: วันที่ลงสต็อก = `resolvePostDate`; ตรวจสต็อกด้วย postDate; ถ้า `flow_refdoctype='TSO'` และ movement เป็น adjust (`GI-22/23/24`) → เปลี่ยนสถานะ TSO เป็น `active0`; คิดต้นทุนด้วย `Update_Macost_from_GI(postDate)`; post ด้วย postDate

### `MMFunction.confirmAdjuststock` (EJB `confirmAdjuststock`) / `confirmPRC` (EJB `confirmPRC`)
- **เรียกจาก**: AJ 2 ไฟล์ (`GEN_MM_003_AdjustStock.xml`, `_NEW`); PRC 2 ไฟล์ (`GEN_MM_004_PriceChange.xml`, `_NEW`)
- **AJ**: lock หัว+บรรทัด+summary ตั้งแต่เดือน txdate (`FOR UPDATE`); เติม branch id/code/name จาก storagelocation; ถ้า `document_categorycode` ว่าง → `movementtypemovementtype a JOIN movementtypemovementtypedocumentcategoryitem b … ORDER BY b.DOCUMENTCATEGORYCODE LIMIT 1`; `Update_AdjuststockAction` (คิดต้นทุน) → commit; serial (`Update_AJRefOrderKey_Serialnumber`, `updateSerialnumber`); lock อีกรอบ → `poststock` → commit; exception → สถานะ `wait` — **ไม่มีการตรวจสต็อกพอใน confirmAdjuststock** (ตรวจล่วงหน้าที่ `checkStockSerialAdjust_flow`)
- **PRC**: lock หัว; `costOk = Update_PricechangeAction` → ถ้า ok `poststock` (qty=0, amount=±cost_amount) → commit; ไม่ ok → สถานะ `wait`

### `MMFunction.cancelGR` / `cancelGI` / `cancelAdjuststock` / `cancelPRC` (EJB `cancel*`)
- **เรียกจาก**: `cancelGI` 7 ไฟล์ (ชุดเดียวกับ confirmGI), `cancelGR` 4 ไฟล์ (`GEN_MM_001_GR_NEW.xml`, `GEN_MM_001_GR_loadtest.xml`, `predefineaction/QGR_M_003_CostBackofficeUndo.xml` ×2), `cancelPRC` 4 ไฟล์ (`GEN_MM_003_AdjustStock(_NEW).xml`, `GEN_MM_004_PriceChange(_NEW).xml`), `cancelAdjuststock` 2 ไฟล์
- **ขั้นตอนร่วม**: สถานะ → `wait_cancel`; โหลดหัวแบบ `INNER JOIN poststockpoststocksummary … FOR UPDATE` (GI ใช้ `postdate AS txdate`); ถ้า `isCheckStockTxType(txtype,"UNPOST")` (ยกเลิก GR/AJ ตรวจ, ยกเลิก GI ไม่ตรวจ) → ตรวจยอดพอสำหรับการกลับรายการ ไม่พอ → คืนสถานะเดิม (`success`/originalStatus) false; `unPoststock` → commit
- **เฉพาะ**: AJ → `SerialNumberFunction.undoSerialnumber` + สถานะ `cancel`; PRC → สถานะ `cancel`; GI ที่อ้าง TSO → `updateTSOReferencesOnCancelGI`; GR/GI ไม่ได้ตั้งสถานะ `cancel` ในโค้ดนี้ (น่าจะให้ workflow ตั้งต่อ — ไม่ชัดจากโค้ด) และ **ไม่ได้ undo serial** ของ GR/GI; exception → สถานะ `success` (ถือว่ายกเลิกไม่สำเร็จ)
- **ต้นทุนไม่ถูกคำนวณใหม่ตอนยกเลิก** — กลับรายการด้วย amount เดิมใน movement

### `MMFunction.updateTSOReferencesOnCancelGI` (private)
1. ```sql
   UPDATE transferstocktransferstock a JOIN transferstocktransferstockmaterialitem b ON a.id=b.transferstockid
     JOIN transferstockrequesttransferstockrequest c ON c.txno=a.flow_refdocno AND c.txno=b.flow_refdocno AND c.status<>'cancel'
     JOIN transferstockrequesttransferstockrequestmaterialitem d ON c.id=d.transferstockrequestid AND d.detailorderno=b.flow_refdetailorderno
   SET d.quantity_issue = d.quantity_issue - b.issue_quantity
   WHERE a.flow_refdocno = :flow_refdocno_ของGI AND a.status<>'cancel'
   ```
   (ค่าที่ผูกคือเลข TSO แต่เงื่อนไขเทียบกับ `a.flow_refdocno` ซึ่งเป็นเลขใบขอโอน → น่าจะไม่ตรงแถวใด — ไม่ชัดจากโค้ดว่าตั้งใจ)
2. ถ้า `!CoreFunction.checkMovementGIGR_Adjust(flow_refdoctype, mvt)` — ส่ง `"TSO"` เป็น txType จึงเป็น true เสมอ (บั๊ก: ใบ GI adjust ก็เข้าทางนี้):
   - TSO สถานะ `active2` และไม่มี `grgr` ที่ `flow_refdocno=TSO` สถานะ ≠ cancel → TSO กลับเป็น `wait`
   - `UPDATE gigi a JOIN gigimaterialitem b … JOIN transferstocktransferstock c ON c.txno=a.flow_refdocno … JOIN …materialitem d ON d.detailorderno=b.flow_refdetailorderno SET d.issue_quantity-=b.quantity, d.issue_quantity_gi-=b.quantity, d.issue_quantity2-=b.quantity2, d.issue_quantity_gi2-=b.quantity2 WHERE a.txno=:GI`

### ตัวตรวจก่อนยืนยัน: `CoreFunction.validateConfirmTransfer(md)` / `checkConfirmPricechange(md)`
- **validateConfirmTransfer** — 9 ไฟล์ (`GEN_MM_001_GR_NEW.xml`, `GEN_MM_002_GI.xml`, `GEN_MM_002_GI_2LEVEL.xml`, `GEN_MM_001_GR_Colleteral.xml`, `GEN_MM_001_GR_loadtest.xml` …): สถานะ `success2` → false; ไม่ได้อ้าง TSO → true; อ้าง TSO → false ถ้ามีเอกสาร (gigi/grgr ตาม txType) อื่นที่ `status='success'`, `flow_refdocno` เดียวกัน และ `movementtypecode` เดียวกัน (กันยืนยันซ้ำต่อ TSO+movement)
- **checkConfirmPricechange** — 6 ไฟล์ (`GEN_MM_004_PriceChange.xml`, `_NEW`, `predefineaction/FT_19_04_04_CostingProcedurePost_Pricechange.xml`, `FT_19_04_04_CostingCompanyProcedurePost_Pricechange.xml` …): false ถ้าบรรทัดใด `cost_per_unit == 0`

### `MMFunction.Update_PricechangeAction` / `Update_AdjuststockAction` (คิดต้นทุน PRC/AJ ก่อน post)
- **PRC**: `handling_quantity = convert(quantity, order_unit → base)`; เติม stocktype id/code/name จาก material type; `pricechangepricechange.cost_amount = Σ cost_amount` ของบรรทัด; คืน false ถ้าบรรทัดใด `cost_amount == 0` (→ ไม่ post, สถานะ wait)
- **AJ** (คืน true เสมอ):
  1. movement `AJ-07` → `stockstatuscode='Consign'`
  2. `handling_quantity = convert(quantity → base)`; `st_cost_per_unit = F18_07(txDate, mat, baseunit)`; `ma_cost_per_unit = F17_02 config ? lookupMovingAverageCost(...) : 0`
  3. ถ้า `cost_per_unit == 0`: costing ST และ `F18_02` config → `F18_07(txDate, mat, order_unitCode)`; MA → ma_cost_per_unit; อื่น ๆ → 0
  4. ถ้า `cost_amount == 0` → `cost_amount = ma_cost_per_unit × handling_quantity` (ไม่ดู costing model — บั๊กที่เป็นไปได้สำหรับ ST)
  5. `UPDATE adjuststockadjuststockmaterialitem SET handling_quantity, costing_model, st_cost_per_unit, ma_cost_per_unit, cost_per_unit, cost_amount, stocktype*, stockstatuscode` + stockstatusid/name
  - หมายเหตุ: poststock ของ AJ ลง amount = 0 เสมอ → มูลค่าใบปรับไม่เข้า poststock (มูลค่าจะมาจาก PRC อัตโนมัติ `F_17_06_AutoCreate_PRC_BY_AJ.xml` เมื่อ movement อยู่ใน `GEN_MM_MOVEMENTTYPECODE_AUTO_PRC_BY_AJ` — สรุปจากชื่อไฟล์ XML ไม่ได้ไล่ตรรกะ)

## 9. ต้นทุนบรรทัดใบรับ GR/GD (`Update_Macost_from_GR`)
คิดต้นทุนต่อหน่วยฐานของแต่ละบรรทัด GR/GD แล้วเขียนกลับบรรทัด+ยอดหัว ก่อนลง poststock

### `MMFunction.Update_Macost_from_GR(conn, txNo, txType, txDate, movementtypeCode, flow_refdoctype, flow_refdocno, storagelocationCode)` (+ EJB `Update_Macost_from_GR`)
- **เรียกจาก**: `confirmGR`; EJB action 11 ไฟล์ (`GEN_MM_001_GR_NEW.xml`, `GEN_MM_001_GR_Colleteral.xml`, `GEN_MM_001_GR_loadtest.xml`, `GEN_MM_017_ActualCountStock.xml`, `QUICK_PC_009_GR.xml` …)
- **ขั้นตอน** (ต่อบรรทัด; `CALCULATE_COST` ว่าง = `COMPANY`):
  1. movement `GR-33-3`/`GR-33-4` → ข้ามการคิดต้นทุนและการ UPDATE ทั้งหมด
  2. `handling_quantity = F15_01_convertUnit(qty, order_unit → baseunit)`
  3. costing `SERIAL` → `findCostSerial` (Σ ราคา serial) ตั้ง COST_AMOUNT / COST_PER_UNIT
  4. `stCost = F18_07(txDate, mat, baseunit)` (SERIAL: = cost_per_unit)
  5. `maCost`:
     - ไม่ได้อ้าง OB5: อ้าง TSO และ `netamount_before_vat == 0` → `lookupMovingAverageCost(...)` (ต้นทุนถัวเฉลี่ยปัจจุบัน); อื่น ๆ → `netamount_before_vat / handling_quantity` (= ราคาซื้อสุทธิก่อน VAT ต่อหน่วยฐาน)
     - อ้าง OB5 (รับคืนจากลูกค้า): `GR-11` และ `ma_cost_per_unit == 0` → lookup; อื่น ๆ → ma_cost_per_unit เดิมของบรรทัด
  6. `cost_per_unit`:
     - ไม่ได้อ้าง OB5: ST → stCost; MA → maCost ถ้า `maCost > 0` และ `getStockCurrentByMaterial(เดือนปัจจุบัน) >= 0` ไม่งั้น stCost (costing_model=`ST_COST`) ถ้า ≠ 0 ไม่งั้น `order_cost_per_unit` (costing_model=`ORDER_COST`); SERIAL → ค่าจากข้อ 3
     - อ้าง OB5: เฉพาะ `GR-11` ที่ cost_per_unit = 0 → ST: stCost, MA: maCost; นอกนั้นคงค่าเดิม (ต้นทุนรับคืน = ต้นทุนที่ส่งออกไป)
     - `GR-52` → `order_cost_per_unit` (`ORDER_COST`) ทับทุกกรณี
  7. `cost_amount = cost_per_unit × handling_quantity`; ตั้ง HANDLING_UNITCODE = BASE_COST_UNITCODE = baseunit, BASE_COST_PRICE/QUANTITY
  8. `GR-35` (รับสินค้าสำเร็จรูปจากงานผลิต): `cost_per_unit = findCostPerUnitGR35FromWIP(flow_refdocno, flow_refdoctype)` (ดูหัวข้อ WIP); ถ้า `WIP2` และ `GEN_MM_016_WIP_CALCULATE_COST_FG='ST'` → ใช้ stCost ต่อบรรทัด (costing `ST`); ถ้า storagelocation ของหัวอยู่ใน `WIP_storagelocation_defect` (รูป `(code)`) → cost/price/amount/net ทั้งหมด = 0 ไม่งั้น COST/PRICE/AMOUNT/NETAMOUNT_BEFORE_VAT/NETAMOUNT_AFTER_VAT = cost_per_unit × handling_quantity, MA_COST_PER_UNIT = cost_per_unit
  9. ```sql
     UPDATE <gr|gd><gr|gd>materialitem SET cost_amount, cost_per_unit, st_cost_per_unit, ma_cost_per_unit, amount, price_per_unit,
       netamount_after_vat, netamount_before_vat, status, base_cost_price, base_cost_quantity, costing_model, handling_quantity,
       handling_unitCode, base_cost_unitCode WHERE <gr>id=? AND detailorderno=?
     ```
     แล้วเติม HANDLING_UNITID/NAME และ BASE_COST_UNITID/NAME จาก `unitofmeasureunitofmeasure`; `…serialnumberitem.ITEMCATEGORYCODE='IC_034'`; itemcategory id/name
  10. หัวเอกสาร = `SUM(amount, discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, cost_amount)` ของบรรทัด
- **edge**: `getStockCurrentByMaterial` ดูแค่ `open_qty` ของเดือนปัจจุบัน (ไม่ใช่ยอด ณ txDate); ใบที่ไม่ใช่ GR-35 ไม่เขียนทับ amount/net (เขียนค่าเดิมกลับ)

## 10. ต้นทุนบรรทัดใบจ่าย GI (`Update_Macost_from_GI`)
คิดต้นทุนบรรทัด GI (ตัดสต็อก) ด้วยต้นทุนถัวเฉลี่ย/มาตรฐาน/ราคาเอกสาร ตาม movement

### `MMFunction.Update_Macost_from_GI(conn, txNo, txType, txDate=postDate, movementtypeCode, flow_refdoctype, …)` (+ EJB `Update_Macost_from_GI`)
- **เรียกจาก**: `confirmGI`; EJB 9 ไฟล์ (`GEN_MM_002_GI.xml`, `GEN_MM_002_GI_2LEVEL.xml`, `GEN_MM_002_GI_Colleteral.xml`, `GEN_MM_002_GI_loadtest.xml`, `GEN_MM_002_GI_NEW.xml` …)
- **กลุ่ม movement** (hardcode):
  - กลุ่ม 1 `GI-32, GI-34, GI-37, GI-38, GI-37-1, GI-38-1` → ทั้ง stCost และ maCost = `netamount_before_vat / handling_quantity` (ต้นทุนตามมูลค่าในเอกสาร)
  - กลุ่ม 2 `GI-05, GI-06, GI-07, GI-18, GI-41, GI-42, GI-44, GI-47, GI-48` → maCost = `ma_cost_per_unit` ของบรรทัด และ **คง cost_per_unit เดิม** (ต้นทุนถูกกำหนดมาจากเอกสารต้นทาง)
  - `GI-52` → cost_per_unit = `order_cost_per_unit` (`ORDER_COST`)
- **ขั้นตอน** (ต่อบรรทัด):
  1. handling_quantity แปลงเป็นหน่วยฐาน; SERIAL → `findCostSerial`
  2. stCost: ไม่ใช่ SERIAL → กลุ่ม 1: net/qty; `F19_02_CheckConfigGIGRNonStock` (non-stock ที่คิดต้นทุน) → `F18_07(txDate, mat, weight_unitcode)` ถ้า ≠ 0 คูณ `weight` ไม่งั้น `F18_07(txDate, mat, order_unitCode)`; อื่น ๆ → `F18_07(txDate, mat, baseunit)`; SERIAL → cost_per_unit ของบรรทัด
  3. maCost: กลุ่ม 1 net/qty; กลุ่ม 2 ma_cost_per_unit; อื่น ๆ → `lookupMovingAverageCost(CALCULATE_COST, txDate, mat, stockstatus, storage)`
  4. cost_per_unit (ไม่ใช่กลุ่ม 2 / GI-52 และมี materialCode):
     - ST → `F18_02 config ? stCost : 0`
     - MA → ถ้า `F17_02 config`: maCost ถ้า `maCost > 0` และ `getStockCurrentByMaterial(เดือนปัจจุบัน) >= 0` ไม่งั้น `F18_07(base)` (`ST_COST`) ถ้า ≠ 0 ไม่งั้น `order_cost_per_unit` (`ORDER_COST`); ไม่มี config → 0
     - SERIAL → 0 ถ้าไม่มี `F18_02` config ไม่งั้นคงค่าจาก serial; อื่น ๆ → 0
  5. `cost_amount = cost_per_unit × handling_quantity`
  6. อ้าง TSO → `AMOUNT = NETAMOUNT_AFTER_VAT = netamount_before_vat`; `GI-33` → `PRICE_PER_UNIT = cost_per_unit`, `AMOUNT = NETAMOUNT_BEFORE_VAT = NETAMOUNT_AFTER_VAT = cost_amount`
  7. `STATUS` ของบรรทัด (`determineGICostStatus`): GI-05/06/07 → `"1"` ถ้า cost_per_unit < 0; อื่น ๆ: ST + config ST + stCost < 0 → `"1"`; MA + config MA + maCost < 0 → `"1"`; ไม่งั้น `"0"`
  8. UPDATE `gigimaterialitem` ชุดคอลัมน์เดียวกับ GR + เติม unit/itemcategory; `gigiserialnumberitem.ITEMCATEGORYCODE='IC_035'`; ยอดหัว = SUM ของบรรทัด
- **edge**: GI ใช้ต้นทุนถัวเฉลี่ย ณ เวลาคำนวณ (ขึ้นกับ `CALCULATE_COST_BY_TXDATE`) ไม่มีการคำนวณใหม่ย้อนหลังเมื่อมีรายการรับย้อนวันที่

## 11. ต้นทุนถัวเฉลี่ย (moving average — F17)
ต้นทุนเฉลี่ยต่อหน่วย = มูลค่าคงเหลือ / จำนวนคงเหลือ จากตาราง poststock (ระดับบริษัทหรือ storagelocation)

### `MMFunction.F17_06_GetMovingAverageCostCompany(txDate, mat, status, batch)` / `F17_06_GetMovingAverageCostStoragelocation(txDate, mat, status, batch, storage)` (+ wrapper ใน CoreFunction)
- **เรียกจาก**: CoreFunction wrapper 11 ไฟล์ต่อตัว (`lookupdocument/GR_Lookup_material.xml`, `Gi_Lookup_material.xml`, `AJ_Lookup_material.xml`, `_Gi_Lookup_material.xml`, `_AJ_Lookup_material.xml` …), JSP 26/22 จุด; Java: `lookupMovingAverageCost` ใน GR/GI/AJ (`CALCULATE_COST='COMPANY'` → Company ไม่งั้น Storagelocation)
- **ใน lookup XML** (`Gi_Lookup_material.xml` ช่อง `price_per_unit`/`cost_per_unit`/`cost_amount`): ถ้า `getCostingModel='MA'` (และ `F17_02` config ผ่าน) → F17_06 ตาม `$VG.CALCULATE_COST` (null หรือ `COMPANY` → Company) ไม่งั้น `F18_07_GetMaterialStandardCostPrice(txDate, mat, baseunit)` — ค่าบนหน้าจอเป็นค่าเริ่มต้น ค่าจริงถูกคำนวณใหม่ตอน confirm
- **เลือกโหมด**: `CALCULATE_COST_BY_TXDATE='y'` → `*Txdate` ไม่งั้น `*Current`
- **สถานะที่นับรวม** (`resolveStockStatusCodes`): `CALCULATE_COST_BLOCK='y'` → status Good/QI → [Good, QI] / อื่น ๆ → [ตัวเอง]; ไม่ใช่ `y` → Good/QI/Block → [Good, QI, Block] / อื่น ๆ → [ตัวเอง]
- **Txdate** (storage / company):
  ```sql
  SELECT IFNULL(SUM(a.open_qty),0) openquantity, IFNULL(SUM(a.open_amount),0) openamount
  FROM poststockpoststocksummary a JOIN materialmaterial b … JOIN stockstatusstockstatus e … [JOIN storagelocation c] LEFT JOIN batchnumberbatchnumber d …
  WHERE b.code=? AND a.process_yyyymm=:เดือนของ txDate AND e.code IN (:statuses) [AND c.code=?] [AND d.code=?];

  SELECT IFNULL(SUM(a.qty),0) quantity, IFNULL(SUM(a.amount),0) amount
  FROM poststockpoststockmovement a … WHERE a.txdate >= :วันที่1ของเดือน AND a.txdate <= :txDate AND b.code=? AND e.code IN (…) [AND storage] [AND batch]
  ```
  `MA = round((openamount + amount) / (openquantity + quantity), 5)`; จำนวนรวม 0 → 0 (company ใช้ตาราง `poststockcompany…`)
- **Current**:
  - storage: เดือน = **เดือนปัจจุบันของเครื่อง** (ไม่สน txDate); ต่อ status: `SELECT open_qty, qty, open_amount, amount FROM poststockpoststocksummary … WHERE b.code=? AND process_yyyymm=? AND e.code=? [AND c.code=?] [AND d.code=?] ORDER BY process_yyyymm DESC LIMIT 1` แล้วรวมทุก status → `round((Σopen_amount+Σamount)/(Σopen_qty+Σqty),5)`
  - company: เดือน = `max(txdate, วันนี้)`; ตาราง company
- **concurrency**: ล็อกระดับ JVM ต่อคีย์ `material|status|batch` (`synchronized(getLock(key))`); CoreFunction wrapper ของ Company เป็น `synchronized` ทั้งเมธอด; พารามิเตอร์ `serialnumberCode` ของ wrapper ถูกทิ้ง
- **edge**:
  - โหมด Current + ไม่ระบุ storage/batch → `LIMIT 1` ได้แถวเดียวต่อ status (ไม่ใช่ผลรวมทุก storage/batch) → ค่าอาจเป็นของ storage/batch ใดก็ได้
  - ไม่มีการป้องกันยอดติดลบ: ถ้าจำนวนรวมติดลบ MA ก็ถูกคำนวณออกมา (ตัวเรียกใน GR/GI จึงตรวจ `maCost > 0` และ open_qty ≥ 0 เอง)
  - ต้นทุนในตารางมาจาก `cost_amount` ของบรรทัดที่ post (GR = ราคาซื้อ, GI = MA ณ เวลานั้น, PRC = ส่วนต่างมูลค่า, AJ = 0)

### `CoreFunction.F17_05_01_getMovingAveragePrice(...)`
- 0 ไฟล์ XML/JSP; `SUM(open_qty)` จาก `macostmacostsummary` + `SUM(qty)` จาก `macostmacostmovement` — แต่ตาม `MacostDAO` ตารางนี้มีคอลัมน์ `DR, CR, OPENDR, OPENCR` ไม่มี `open_qty/qty` → query น่าจะ error (ไม่ชัดจากโค้ดว่า schema จริงมีคอลัมน์เพิ่มหรือไม่); ไม่ใช่สูตรเฉลี่ย (คืนผลรวม) — ถือเป็น dead code

## 12. ต้นทุนมาตรฐาน (standard cost — F18) และต้นทุนราย serial
ต้นทุนต่อหน่วยจากตาราง standard cost ตามวันที่มีผล และต้นทุนจริงราย serial

### `CoreFunction.F18_07_GetMaterialStandardCostPrice(txDate, materialCode, uomCode)` (+ สำเนา `MMFunction.F18_07_GetMaterialStandardCostPriceAction`)
- **เรียกจาก**: 16 ไฟล์ (`lookupdocument/GR_Lookup_material.xml`, `Gi_Lookup_material.xml`, `AJ_Lookup_material.xml`, `_GR_Lookup_material.xml`, `_AJ_Lookup_material.xml` …), JSP 37 จุด, Java ใน GR/GI/AJ
- **SQL**: `select a.stand_cost, a.base_quantity, a.baseunitcode from standardcoststandardcost a where a.effectivedate <= :txDate and a.materialcode=? order by a.effectivedate desc limit 1`
- **สูตร**: `per_base = stand_cost / base_quantity` (base_quantity ≤ 0 → 0); ถ้า `uomCode == baseunitcode` คืน per_base; ไม่งั้น `uom_qty = F15_01_convertUnit(mat, 1, baseunitcode, uomCode, error=0)` → `per_base / uom_qty` (≤ 0 → 0)
- **edge**: ไม่พบแถว → baseunitcode ว่าง → พยายามแปลงจาก `""` → ได้ 0; MMFunction ใช้ `MMFunction.F15_01_convertUnit` และกลืน exception เป็น 0; ไม่ปัดเศษ

### `CoreFunction.F18_06_GetStandardCost(txDate, materialCode)` / `F18_05_01_getStandardPrice`
- F18_06: 2 ไฟล์ (`predefinemapping/GEN_MM_Create_GR_BY_TSO.xml`, `GEN_SD_UPDATE_OUTBOUNDDELIVERY.xml`) — `F18_05_01_getStandardPrice / F19_06_GetStockUnitBalance(txDate, mat, "", "")` (จำนวน 0 → 0)
- F18_05_01: `open_qty` ของ `stcoststcostsummary` เดือน txDate + `qty` ของ `stcoststcostmovement` ต้นเดือนถึง txDate — ตาม `StcostDAO` ตารางมีแค่ `DR, CR, OPENDR, OPENCR` → น่าจะ error (ไม่ชัดจากโค้ด); ถ้า error สองไฟล์ข้างบนจะได้ exception

### `MMFunction.findCostSerialAction(txno, txtype, detailorderno)`
- **เรียกจาก**: GR/GI cost เมื่อ costing = SERIAL; txtype ต้องเป็น gr/gd/gi/aj ไม่งั้น IllegalArgumentException
- **SQL**:
  ```sql
  SELECT a.txno, b.materialcode, m.HANDLING_QUANTITY qty, SUM(c.price) cost_amount
  FROM <t><t> a JOIN <t><t>materialitem m ON a.id=m.<t>id
    JOIN <t><t>serialnumberitem b ON a.id=b.<t>id AND m.DETAILORDERNO=b.REF_ORDERKEY
    JOIN serialnumberserialnumber c ON c.materialid=b.materialid AND c.serialcode=b.SERIALNUMBER
  WHERE a.txno=? AND m.detailorderno=? GROUP BY a.txno, m.DETAILORDERNO
  ```
  `cost_per_unit = cost_amount / qty`

## 13. สร้างใบปรับราคา/ต้นทุน PRC จาก IB/AP (landed cost / price change)
ค่าใช้จ่ายนำเข้า (ค่าขนส่ง ส่วนต่างอัตราแลกเปลี่ยน ปรับมือ) ที่บันทึกใน IB หรือ AP ถูก "กระจาย" ลงรายการสินค้าของ IB ต้นทาง แล้วสร้างใบ `Pricechange` (PRC) เพื่อปรับต้นทุนถัวเฉลี่ย ส่วนที่ปรับลดเกินมูลค่าสต็อกคงเหลือจะไม่ลง PRC แต่ไปลง GL ตรง (GLTX) แทน
ทุกเมธอดอยู่ใน `MappingFunction` และถูกเรียกเป็น `data-from-expression` ของ predefinemapping (ผลลัพธ์ = `Models` ของหัว PRC/GLTX ที่มี `PriceItem` หรือ `MaterialItem`) — ค่าที่ใช้ต่อคือฟิลด์ `resultLastSum` ต่อรายการ (มูลค่าปรับรวมของบรรทัด)

**การ map `resultLastSum` → รายการ PRC** (จาก `predefinemapping/GEN_FI_CREATE_PRC_BY_AP.xml`, `GEN_PC_Create_PRC_BY_IB.xml`):
```
quantity          = quantity ของบรรทัด IB
cost_amount       = resultLastSum
cost_per_unit     = resultLastSum / quantity
increase_per_unit = resultLastSum/quantity  ถ้า ≥ 0  ไม่งั้น 0
decrease_per_unit = -(resultLastSum/quantity) ถ้า < 0 ไม่งั้น 0
```

### `MappingFunction.mappingIB_LIST_TO_PRC($F, aMD=IB)`
- **จุดประสงค์**: กระจายยอดค่าใช้จ่าย (`ExpendItem`) ของใบรับสินค้า IB ลงรายการสินค้าเพื่อสร้าง PRC
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_PC_Create_PRC_BY_IB.xml` (ผ่าน predefineaction `GEN_PC_CREATE_PRC.xml` เงื่อนไข `ExpendItem.size()>0`)
- **อินพุต**: โมเดล IB (`ExpendItem`, `MaterialItem`)
- **ขั้นตอน**:
  1. `sumAmountExpend = Σ ExpendItem.amount`
  2. `sumAmountMater = Σ MaterialItem.amount` (ทุกบรรทัด ไม่กรอง stocktype)
  3. วนรายการสินค้าตามลำดับ: บรรทัดที่ไม่ใช่บรรทัดสุดท้าย `resultLastSum = netamount_before_vat / sumAmountMater × sumAmountExpend` แล้วหักออกจากยอดคงเหลือ; บรรทัดสุดท้าย = ยอดคงเหลือทั้งหมด (กันเศษปัด)
  4. คืน 1 โมเดล `{PriceItem: MaterialItem ทั้งชุด}`
- **ตาราง**: ไม่มี SQL (อ่านจากโมเดล)
- **edge case**: ตัวเศษใช้ `netamount_before_vat` แต่ตัวหารใช้ `amount` (ก่อนหักส่วนลด) — ถ้ามีส่วนลดสัดส่วนรวมไม่เท่ากับ 1 ส่วนต่างทั้งหมดไปตกที่บรรทัดสุดท้าย; ไม่ปัดเศษ; ไม่มีการตัดบรรทัดที่ได้ 0

### `MappingFunction.mappingAP_LIST_TO_PRC($F, aMD=AP)`
- **จุดประสงค์**: กระจายยอดปรับต้นทุนจากหัว AP (ตั้งหนี้ซื้อ) ลงสินค้าของ IB แต่ละใบที่ AP อ้างถึง แล้วสร้าง PRC แยกตาม IB
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_FI_CREATE_PRC_BY_AP.xml` (ผ่าน `predefineaction/GEN_FI_CREATE_PRC_BY_AP.xml` เมื่อ movementtype ≠ `AP-03` และมียอดปรับ > 0 และ `checkCreatePRCfromAP` ≠ `"gltx"`; จากนั้นเริ่ม BP `GEN_MM_004_PriceChange` ให้ PRC ที่สร้าง)
- **อินพุต**: หัว AP: `positive_adjust`, `negative_adjust`, `positive_adjust_from_exchangerate`, `negative_adjust_from_exchangerate`, `positive_adjust_from_other`, `negative_adjust_from_other`; `ReferenceItem` (บรรทัดอ้าง IB: `flow_refdocno`=IB, `materialCode`, `amount`, `stocktypeCode`, `adjust_manual_amount`)
- **ขั้นตอน**:
  1. `sumDivHeader = positive_adjust − negative_adjust + positive_adjust_from_exchangerate − negative_adjust_from_exchangerate + positive_adjust_from_other − negative_adjust_from_other`
  2. `apBeforevat = Σ ReferenceItem.amount` เฉพาะ `stocktypeCode='Normal Stock Item'`
  3. `ibmatHM[IB|material] = Σ adjust_manual_amount` (ทุก stocktype)
  4. จัดกลุ่ม ReferenceItem ตาม `flow_refdocno` (= IB) — ต่อ IB:
     - `sumBefore_IB = Σ amount` ของ ReferenceItem ใน IB นี้ (เฉพาะ Normal Stock Item)
     - `adjust_forIB = sumBefore_IB / apBeforevat × sumDivHeader` (สัดส่วนของ IB นี้)
     - โหลด IB (`InbounddeliveryFacade`), `sumAmountMat = Σ MaterialItem.amount` (Normal Stock Item), ตัดบรรทัด IB ที่ไม่ใช่ Normal Stock Item ทิ้ง
     - วนบรรทัด IB: ไม่ใช่บรรทัดสุดท้าย `resultLastSum = netamount_before_vat / sumAmountMat × adjust_forIB + manual(IB|mat)` และหักเฉพาะส่วน prorate ออกจากยอดคงเหลือ; บรรทัดสุดท้าย `resultLastSum = ยอดคงเหลือ + manual(IB|mat)`
     - **ตรวจมูลค่าสต็อกบริษัท ณ เดือนของ IB.txDate** (ไม่ใช่วันที่ AP):
       ```sql
       select c.id, c.code, a.stockstatus,
              ifnull(SUM(a.opendr-a.opencr+a.dr-a.cr),0) as qty, a.processyear, a.processmonth,
              ifnull(SUM(b.opendr-b.opencr+b.dr-b.cr)/SUM(a.opendr-a.opencr+a.dr-a.cr),0) as cost
       from poststockcompanypoststockcompanysummary a
       left join macostcompanymacostcompanysummary b on a.material=b.material and a.stockstatus=b.stockstatus
            and a.processmonth=b.processmonth and a.processyear=b.processyear
       inner join materialmaterial c on a.material=c.id
       where c.code=:materialCode and a.processyear=:y and a.processmonth=:m
       GROUP BY a.material, a.processyear, a.processmonth
       ```
       `cost_sql = cost × qty` (≈ มูลค่า MA คงเหลือทุก stockstatus); `c_last = |resultLastSum|` ถ้าติดลบ ไม่งั้น 0
       ครั้งแรกของวัสดุ: เก็บ `matCostHM[mat] = cost_sql − c_last`; ครั้งถัดไปของวัสดุเดียวกัน `cost_sql` = ค่าคงเหลือใน matCostHM (ตัดยอดสะสม)
       ถ้า `cost_sql < 0` หรือ `c_last > cost_sql` → `isdelete='Y'` ไม่งั้น `'N'`
  5. ลบบรรทัดที่ `isdelete='Y'` หรือ `resultLastSum == 0`; ถ้ายังเหลือ → คืนโมเดล `{parent_refdocno=IB, storagelocationCode=IB.storagelocationCode, PriceItem=บรรทัดที่เหลือ}`
- **ตาราง**: อ่าน `poststockcompanypoststockcompanysummary`, `macostcompanymacostcompanysummary`, `materialmaterial`
- **edge case**: `apBeforevat = 0` → หารศูนย์ (NaN/Infinity ไม่มีการป้องกัน); manual adjust ของ IB|mat บวกให้ทุกบรรทัดที่วัสดุซ้ำกันใน IB เดียว (ซ้ำซ้อนถ้า IB มีวัสดุเดียวกันหลายบรรทัด); ปรับลดที่เกินมูลค่าคงเหลือ → บรรทัดถูกตัดจาก PRC (ไปลง GLTX ใน `mappingAP_LIST_TO_PRC_GLTX`); ไม่มีการปัดเศษ

### `MappingFunction.mappingAP_EXPEND_LIST_TO_PRC($F, aMD=AP)`
- **จุดประสงค์**: เหมือน `mappingAP_LIST_TO_PRC` แต่สำหรับ AP ค่าใช้จ่าย (`AP-03`) ที่อ้าง IB ผ่าน `parent_refdocno`
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_FI_CREATE_PRC_BY_AP_EXPEND.xml` (ผ่าน `predefineaction/GEN_FI_CREATE_PRC_BY_AP.xml` เมื่อ movementtype = `AP-03`)
- **ขั้นตอน** (ต่างจากตัวบนเท่านั้น):
  1. `apBeforevat = Σ ReferenceItem.amount` **ทุก stocktype**
  2. จัดกลุ่มและรวม `sumBefore_IB` ด้วย `parent_refdocno` (ไม่ใช่ `flow_refdocno`)
  3. `sumAmountMat` รวม IB.MaterialItem ทุกบรรทัด และ **ไม่ตัด** บรรทัดที่ไม่ใช่ Normal Stock Item
  4. key ของ manual adjust ยังเป็น `flow_refdocno|materialCode` แต่ค้นด้วย `parent_refdocno|material` — ไม่ชัดจากโค้ดว่าตรงกันหรือไม่ (ถ้า AP-03 ใส่ flow_refdocno ไม่ใช่ IB ค่า manual จะไม่ถูกนำมาบวก)
  5. ตรวจสต็อก/ตัดบรรทัดเหมือนตัวบน
- **ตาราง**: เหมือน `mappingAP_LIST_TO_PRC`

### `MappingFunction.checkCreatePRCfromAP($F, aMD=AP)`
- **จุดประสงค์**: ตัดสินว่ายอดปรับของ AP ควรไป PRC, GLTX หรือทั้งสอง — คืน `"prc"` / `"gltx"` / `"prcandgltx"`
- **เรียกจาก**: 2 ไฟล์ — `predefineaction/GEN_FI_CREATE_PRC_BY_AP.xml`, `predefineaction/predefinestringlist/GEN_FI_CREATE_PRC_BY_AP.xml` (สร้าง PRC เมื่อผล ≠ `gltx`; สร้าง GLTX ผ่าน `F_48_06_24_CreateGltx_AP_PRC` เมื่อ `$VG POST_GLTX_ALL_DOC='Y'` และผล ≠ `prc`)
- **อินพุต**: หัว AP 6 ช่องปรับ + `adjust_manual_amount` (หัว), `movementtypeCode`, `ReferenceItem`
- **ขั้นตอน**:
  1. `sumDivHeader` เหมือนข้างบน; ถ้า `sumDivHeader + adjust_manual_amount(หัว) > 0` → คืน `"prc"` ทันที (ปรับเพิ่มไม่ต้องเช็คสต็อก)
  2. ไม่งั้นคำนวณ `resultLastSum` ต่อบรรทัด IB แบบเดียวกับ mapping (AP-03 ใช้ `parent_refdocno` และไม่กรอง stocktype; อื่นๆ ใช้ `flow_refdocno` + กรอง Normal Stock Item)
  3. รัน SQL มูลค่าสต็อกเดียวกัน แต่ใช้ `|resultLastSum|` เสมอ (บรรทัดบวกก็ถูกนับเป็นการลด) แล้วตัดยอดสะสมต่อวัสดุ
  4. ผ่าน (`cost_sql ≥ 0` และ `|resultLastSum| ≤ cost_sql`) → `P` ไม่ผ่าน → `G`
  5. มีทั้ง P และ G → `"prcandgltx"`; ไม่มี P เลย → `"gltx"`; ไม่งั้น `"prc"`
- **ตาราง**: อ่านเหมือน `mappingAP_LIST_TO_PRC`
- **system parameter**: (ใน XML) `$VG POST_GLTX_ALL_DOC`
- **edge case**: เกณฑ์ใน check ใช้ค่าสัมบูรณ์ทุกบรรทัด แต่ใน mapping ใช้เฉพาะบรรทัดติดลบ — ผลการตัดบรรทัดของ check กับ mapping อาจไม่ตรงกันเมื่อมีบรรทัดปรับบวกปนในยอดรวมติดลบ

### `MappingFunction.mappingAP_LIST_TO_PRC_GLTX($F, aMD=AP)`
- **จุดประสงค์**: สร้างใบ GLTX สำหรับส่วนปรับลดที่ PRC รับไม่ได้ (มูลค่าสต็อกไม่พอ)
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/F_48_06_24_CreateGltx_AP_PRC.xml` (ต่อด้วย `F_48_06_Update_Gltx_AfterCreate_AP_PRC` และ BP `GEN_AC_005`)
- **ขั้นตอน**:
  1. คำนวณ `resultLastSum` และตรวจมูลค่าสต็อกเหมือน `mappingAP_LIST_TO_PRC` (เลือก `flow_refdocno`/`parent_refdocno` ตาม AP-03 เหมือน check)
  2. **กลับด้านธง**: ผ่านเกณฑ์ (สต็อกพอ) → `isdelete='Y'` (ไปทาง PRC แล้ว); ไม่ผ่าน → `'N'` (ลง GL)
  3. เก็บบรรทัดที่ `isdelete≠'Y'` และ `resultLastSum≠0`; `sum_prc = Σ resultLastSum` ของบรรทัดที่เก็บ
  4. ต่อ IB ที่เหลือบรรทัด: สร้างโมเดล `{parent_refdocno=IB, parent_refdoctype=IB.txType}` แล้วเติม `MaterialItem` ด้วย `setGLitem`, `ProfitCenterItem` ด้วย `setGLProfitCenterItem`, `CostCenterItem` ด้วย `setGLCostCenterItem`
- **edge case**: บรรทัดปรับเพิ่ม (`c_last=0`) ผ่านเกณฑ์เสมอถ้า `cost_sql ≥ 0` → ไม่ลง GL

### `MappingFunction.setGLitem(aMD, retMD, setItem, items, cost_amount)` (helper)
- **จุดประสงค์**: หาบัญชี GL จาก "รูปแบบลงบัญชี" ของ PRC แล้วสร้างบรรทัด dr/cr
- **เรียกจาก**: Java เท่านั้น — `mappingAP_LIST_TO_PRC_GLTX`
- **ขั้นตอน**: ต่อบรรทัดสินค้า รัน UNION 2 ส่วน:
  1. ส่วนหัว (detailorderno=0): `businessdocumentattribute…(code='PRC')` → attributeitem `gl_formattype` → `glprocessformatglprocessformat` (movementtype `PRC-01`, ตัวล่าสุดที่ `effectivedate<=txDate`) → `…movementtypeitem` (`DT-PRC-01` หรือ `all_document_category='Y'`) → `glaccounttypeglaccounttype` → `glaccountglaccount`; `dr/cr = cost_amount(=sum_prc)` ถ้าช่อง dr/cr ของ format = `'cost_amount'`
  2. ส่วนรายการ: `materialmaterial` → `materialgroupmaterialgroup` → `gltypegltype` → `…gltypeitem` (gltype ตรง, `itemcategoryCode='IC_001'`, `DT-PRC-01`) → บัญชี; `dr/cr = resultLastSum`
  3. ภายนอก: `group by detailorderno, glaccountcode`, `dr = round(max(Σdr−Σcr,0),5)`, `cr = round(max(Σcr−Σdr,0),5)`, `having glaccountcode<>'' and abs(dr)>0 or abs(cr)>0`
  4. รวมทุกบรรทัด `groupBy("glaccountcode,itemcategory", sum "dr,cr")` ใส่ลง `retMD[setItem]`
- **ตาราง**: อ่าน `businessdocumentattribute*`, `glprocessformat*`, `glaccounttypeglaccounttype`, `glaccountglaccount`, `materialmaterial`, `materialgroupmaterialgroup`, `gltypegltype`
- **edge case**: ส่วนหัวถูกรันซ้ำทุกบรรทัดสินค้า (ยอด `cost_amount` รวมเข้ากลุ่มซ้ำ N ครั้งหลัง groupBy) — ไม่ชัดจากโค้ดว่าตั้งใจหรือไม่; subquery ส่วนรายการเทียบ `effectivedate<='txDate'` (ตัวอักษร) จึงเลือก format ไม่ตามวันที่จริง; HAVING ไม่มีวงเล็บ (`A and B or C`); ใช้ `itemcategoryCode='IC_001'` และ `DT-PRC-01` ตายตัว

### `MappingFunction.setGLProfitCenterItem` / `setGLCostCenterItem` (helper)
- **จุดประสงค์**: เติมศูนย์กำไร/ศูนย์ต้นทุนให้ GLTX ตาม branch/department ของ AP
- **เรียกจาก**: Java เท่านั้น — `mappingAP_LIST_TO_PRC_GLTX`
- **ขั้นตอน**: ทุก view ที่ release: `profitcenterviewprofitcenterview pv` → root `profitcenterhierarchyprofitcenterhierarchy` (`pv.profitcentergroup_rootid`) → `profitcenterkeyprofitcenterkey` → `profitcenterhierarchyindexmap` (`map_key` ตรง และ `map_value = branchID`) → node; คืน `(pv.code, ifnull(node,root).code, ifnull(node,root).profitcentercode)` — cost center ใช้ชุดตาราง `costcenter*` แบบเดียวกัน แต่ `map_value` = branchID **หรือ** departmentID; ไม่พบ node → ใช้ root
- **edge case**: alias ใน SQL เป็นตัวเล็ก (`profitcenterviewcode`) แต่อ่านด้วย `getString("profitcenterviewCode")` — ไม่ชัดจากโค้ดว่า Model ไม่สนตัวพิมพ์หรือไม่ (ถ้าสนจะได้ค่าว่าง)

## 14. ส่งต้นทุนกลับเอกสารต้นทาง (IB/OB/TSO/AR/STX) และยอดใบโอน TSO
หลัง GR/GI คิดต้นทุนแล้ว ระบบคัดลอกต้นทุนไปยังใบส่งของ/ใบรับของ/ใบโอนที่เป็นต้นทาง เพื่อให้เอกสารขาย/ซื้อมีต้นทุนจริง

### `MMFunction.update_cost_parent_GR_GI($F, md)` (EJB `update_cost_parentGR`) / `update_cost_parentGR` (non-EJB)
- **เรียกจาก**: EJB 2 ไฟล์ (`predefineaction/Update_Cost_From_GR_GI_NEW.xml` + สำเนา stringlist); ตัว non-EJB ไม่มีผู้เรียก (โค้ดเหมือนกันแต่ใช้ `CoreFunction.getSystemParameter`)
- **ขั้นตอน**: ถ้า `md.status ≠ "unsuccess"` ต่อบรรทัดของ GR/GI ตาม `flow_refdoctype` ของบรรทัด:
  - `OB` หรือ `"O5"` (สะกดตามโค้ด — บรรทัดที่อ้าง `OB5` จะไม่เข้าเงื่อนไขนี้) → `updateCostOB` หรือ `updateCostOBSKU` ถ้า movement อยู่ใน `MOVEMENTTYPE_GI_SKUITEM` (`(code)`)
  - `IB` / `IB5` → `updateCostIB` หรือ `updateCostIBSKU` ถ้า movement อยู่ใน `MOVEMENTTYPE_GR_SKUITEM`
  - `TSO` → `updateCostTSO`
- **updateCostOB / updateCostIB**:
  ```sql
  UPDATE outbounddeliveryoutbounddelivery a JOIN outbounddeliveryoutbounddeliverymaterialitem b
    ON a.id=b.outbounddeliveryid AND b.detailorderno=:flow_refdetailorderno
  SET b.handling_quantity=?, b.st_cost_per_unit=?, b.ma_cost_per_unit=?, b.cost_per_unit=?, b.cost_amount=?,
      b.base_cost_unitID/Code/Name=?, b.handling_unitID/Code/Name=?
  WHERE a.txno=:flow_refdocno
  ```
  (IB: `inbounddeliveryinbounddelivery…materialitem`; SKU: ตาราง `…skuitem` เฉพาะ handling_quantity, cost_per_unit, cost_amount, handling_unit*) — **บั๊ก**: ค่าที่ผูกให้ `cost_amount` คือ `cost_per_unit` (ไม่ใช่ cost_amount ของบรรทัด) ทั้ง 4 ตัว
- **updateCostTSO(item, mainMD)**:
  1. อ่านบรรทัด TSO (`transferstocktransferstockmaterialitem` ที่ `detailorderno = item.flow_refdetailorderno` ของ TSO `item.flow_refdocno`)
  2. `field = CoreFunction.fieldNameUpdateQTYTransfer(mainMD)` (ด้านล่าง); `qtyConv = F15_01_convertUnit(item.quantity, item.order_unitCode → TSO.order_unitCode)` (qty2 เช่นกันด้วย order_unit2Code)
  3. บวก qtyConv เข้าเฉพาะคอลัมน์ `field` (และคู่ `…2`)
  4. `cost_amount = item.cost_per_unit × (issue_quantity_gi + adj_issue_increase_quantity − adj_issue_decrease_quantity)` (ค่าหลังบวก)
  5. `UPDATE transferstocktransferstockmaterialitem SET costing_model, st/ma/cost_per_unit, cost_amount, base_cost_quantity, base_cost_price, handling_unit*, base_cost_unit*, adj_*_quantity(2), issue_quantity_gi(2), receive_quantity_gr(2)`
  6. ถ้าบรรทัด TSO อ้าง `OB`/`OB5` → โหลดบรรทัด TSO ใหม่แล้ว `updateCostOB` ต่อ (ส่งต้นทุนต่อไปถึงใบส่งของ)
- **edge**: แต่ละ UPDATE ใช้ connection แยกจาก pool (ไม่อยู่ใน transaction เดียวกัน); exception ถูกกลืน

### `CoreFunction.fieldNameUpdateQTYTransfer(md)`
- **เรียกจาก**: 1 ไฟล์ (`predefinemapping/Update_TSO_Cost_From_GR_GI.xml`) + `updateCostTSO`
- **กฎ** (เฉพาะ `flow_refdoctype='TSO'`; ไม่งั้นคืน `""`):
  - ไม่ใช่ movement adjust → GI: `issue_quantity_gi`; GR: `receive_quantity_gr`
  - adjust (`GI/GR-22,23,24`): อ่าน `storagelocation_fromcode`, `storagelocation_tocode` ของ TSO แล้วเทียบกับ storagelocation ของเอกสาร: ตรงคลังปลายทาง → GR: `adj_receive_increase_quantity`, GI: `adj_receive_decrease_quantity`; ตรงคลังต้นทาง → GI: `adj_issue_increase_quantity`, GR: `adj_issue_decrease_quantity`; ไม่ตรง → `""`

### `CoreFunction.getCostUnitByField(sourceMS, destMS, fieldQTY)`
- **เรียกจาก**: 2 ไฟล์ (`predefinemapping/GEN_PC_P_UpdateCost_IB5.xml`, `GEN_SD_P_UpdateCost_OB5.xml`) — ใส่ต้นทุนให้ใบรับคืน/ส่งคืน (IB5/OB5) จากเอกสารอ้างอิง
- **ขั้นตอน**: จัดกลุ่มบรรทัดต้นทางตาม materialCode (คงลำดับ); ต่อบรรทัดปลายทาง: `handling_quantity = convert(quantity, order_unit → base)`; ตัดจากบรรทัดต้นทางแบบ FIFO ตาม `fieldQTY` ที่ > 0 — แต่ละครั้งที่ตัด `take = min(remain, source_qty)`:
  `cost_x = (source_cost_x × take + dest_cost_x × tmp_handling_quantity) / (take + tmp_handling_quantity)` สำหรับ x ∈ {st_cost_per_unit, ma_cost_per_unit, cost_per_unit}; `tmp_handling_quantity += take`; ลด `fieldQTY` ของต้นทาง
- **edge**: exception → คืน destMS ตามที่เป็นอยู่; `getCostUnitByFieldBak` (เฉลี่ยรวมทั้งวัสดุ) ไม่มีผู้เรียก

### `MMFunction.Update_Cost_OB_AR_STX_By_GiAction(txNo)` (EJB `Update_Cost_OB_AR_STX_By_Gi`)
- **เรียกจาก**: EJB เท่านั้น 0 ไฟล์ XML (ไม่ถูกใช้ใน snapshot 233)
- **ขั้นตอน**: lock `gigi … FOR UPDATE`; คัดลอก `cost_amount, cost_per_unit, st_cost_per_unit, ma_cost_per_unit (= b.cost_per_unit)` จาก `gigimaterialitem` → บรรทัด TSO (`flow_refdetailorderno`) → บรรทัด `outbounddelivery…materialitem`; แล้ว OB → `ararreferenceitem`/`arar` และ OB→AR→`salestaxinvoicesalestaxinvoicematerialitem`

### `MMFunction.changeStateParentIB / GI / OB / OB5($F, txNo, status)` (EJB `changeStateParentIB/OB/OB5`)
- **เรียกจาก**: IB 2 ไฟล์ (`GEN_PC_005.xml`, `GEN_PC_006.xml`), OB 1 (`GEN_SD_002_Outbound.xml`), OB5 1 (`GEN_SD_006.xml`)
- **ขั้นตอน**: เมื่อ status = `active1`/`active2` (IB), `success` (GI), `active1` (OB), `active1CN` (OB5) → `SELECT a.txno, a.txtype FROM doccontroldoccontrol a WHERE a.parent_refdocno=:txNo AND a.status='new'` → เปลี่ยนเอกสารลูกเป็น `new1` (`changeStateWFDIList`)

### `CoreFunction.updateTSOfromGRGI` / `updateTSO`
- ไม่มีผู้เรียก; `updateTSO` ใช้ `a.txno = materialCode` (บั๊ก) และคืน receive_quantity ± quantity โดยไม่ได้ UPDATE จริง — dead code

## 15. ผลิต / WIP (ต้นทุนสินค้าสำเร็จรูป GR-35)
ต้นทุนรับสินค้าจากใบงานผลิต (WIP) = วัตถุดิบที่เบิก + overhead + ค่าใช้จ่าย + ค่าจ้างผลิตภายนอก ÷ จำนวนรับ

### `MMFunction.findCostPerUnitGR35FromWIP(wipTxno, wipType)`
- **เรียกจาก**: `Update_Macost_from_GR` เมื่อ movement `GR-35`
- **สูตร**: `cost_per_unit = (Σcost_amount ของรายการเบิก + Σoverhead_amount + Σexpense_amount + Σib_cost) / Σquantity ของรายการรับ`
  - รายการเบิก: `workinprocessworkinprocessissueitem` (WIP) หรือ `…actualissueitem` (WIP2), `status<>'cancel'`
  - quantity/overhead/expense: `workinprocessworkinprocessreceiveitem`
  - ib_cost (WIP2 เท่านั้น): Σcost ของ `…inboundoutsourceitem`
- **edge**: จำนวนรับ 0 → หารด้วย 0 (ไม่ชัดจากโค้ดว่ากันไว้หรือไม่); ต้นทุนเท่ากันทุกบรรทัด FG ของใบ (ไม่แบ่งตามสัดส่วน FG)

### `MMFunction.updateWIPActualReceiveItem(wipModel)`
- **เรียกจาก**: 2 ไฟล์ (`predefinemapping/updateWorkinprocessActualReceiveitem2.xml`, `…_standard.xml`)
- **สูตร**: ต่อใบรับ `overhead_per_unit = overhead / qty`, `expense_per_unit = expense / qty`; ต่อบรรทัด `overhead_amount = overhead_per_unit × quantity`, `expense_amount = expense_per_unit × quantity`, `cost_amount −= overhead_amount + expense_amount`, `cost_per_unit −= overhead_per_unit + expense_per_unit` (แยกต้นทุนวัตถุดิบออกจาก overhead/expense)

### `CoreFunction.getWIPModels_createGI34 / _createGR35 / _createIB / _createAP7` + `setWIP_GR35Item / setWIP_IBItem / setWIP_AP7Item`
- **เรียกจาก**: ไฟล์ละ 1 (`GEN_MM_CREATE_GI2_By_WIP_IBItem.xml`, `GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem.xml`, `GEN_MM_CreateIB_Outsource.xml`, `GEN_MM_CreateAP7_Outsource.xml`, `GEN_MM_UpdateWIP_FromGR2.xml`, `GEN_MM_UpdateWIP_IBItem.xml`, `GEN_MM_UpdateWIP_AP7Item.xml`)
- **getWIPModels_***: สร้างเอกสารลูกจากบรรทัด WIP ที่ยังไม่มี `flow_refdocno` (ตัดบรรทัดที่สร้างแล้วออก) group ตาม `storagelocationCode` (IB/AP7: `vendorCode, storagelocationCode`) รวม amount/net/vat — เฉพาะ txType ขึ้นต้น `WIP`; vendor ว่าง → `000`; GI34: `cost_amount = netamount_before_vat`, `cost_per_unit = round(netamount_before_vat / quantity, 5)`
- **setWIP_***: ดึงเอกสารที่สร้างแล้ว (`grgr` movement `GR-35` / `inbounddelivery…` / `apap` ที่ `flow_refdocno = WIP` และ `status<>'cancel'`) แล้วเขียนเลขเอกสาร + cost_amount/cost_per_unit (GR35: + st_cost_per_unit, `ST_COST = st_cost_per_unit × quantity`, costing_model) กลับบรรทัด WIP ที่ `detailOrderNo = flow_refdetailorderno`
- `MMFunction.setActual_for_WIP`, `findCostGR35FromReference` — ไม่มีผู้เรียก

## 16. ปิดงวดสต็อก (month end) และตรวจมูลค่าสต็อกกับ GL
ยกยอดคงเหลือไปเดือนถัดไป และตรวจว่ามูลค่าสต็อกตรงกับบัญชีแยกประเภท

### ยกยอดอัตโนมัติขณะ post (หลักที่ใช้จริงในเส้นทาง Java)
- `poststockAction` ลงยอดในเดือนของเอกสาร และถ้าเป็นเดือนย้อนหลังจะบวก `open_*` ของทุกเดือนถัดไปทันที (`monthendBykey`) → ไม่ต้องรอปิดงวดเพื่อให้ยอดยกมาถูก **แต่แถว summary ของเดือนใหม่จะเกิดก็ต่อเมื่อมีรายการ post หรือรันปิดงวด**

### `MMFunction.monthendStock(year, month)` → `monthendStockStorage` / `monthendStockCompany`
- **เรียกจาก**: ไม่มีผู้เรียก (มีสำเนาใน `MonthEndFunction.java` และ JSP `acewebservice/automonthend/monthend_process_mysql8.jsp` ซึ่งมีโค้ดของตัวเอง)
- **ขั้นตอน**: ตรวจ month 1–12, year 2000–2100; lock แถวเดือนถัดไป; temp table ของ `(open_qty+qty, open_qty2+qty2, open_amount+amount)` เดือนนี้ = ยอดยกมาเดือนถัดไป → UPDATE แถวเดือนถัดไปที่มีอยู่ให้ `open_* = ค่านั้น` → INSERT แถวที่ยังไม่มี → drop temp

### `MacostDAO` month end (ตาราง `macostmacostsummary`, รุ่นเก่า)
- สร้าง/ล้าง `macostmacostsummarymonthend`; ใส่ `(OPENDR+DR, OPENCR+CR)` ของเดือน (y,m) เป็น OPENDR/OPENCR ของเดือนถัดไป + ใส่ DR/CR ที่มีอยู่แล้วของเดือนถัดไป → ลบแถวเดือนถัดไปใน summary → INSERT กลับแบบ `SUM(...) GROUP BY` คีย์ทั้งหมด (EJB ภายในของ red-macost; ไม่ได้ไล่ว่า workflow ใดเรียก)

### `CoreFunction.F14_04_checkPeroidEnd_InventoryCost(fiscalyears, period)`
- 0 ไฟล์ XML (ตรรกะเดียวกันอยู่ใน `ACFunction.getPeriodEndReconcilationInfo` ฝั่ง FI)
- `PERIODEND_CHECK_INVENTORY ≠ 'Y'` → true; ไม่งั้นเทียบ `SUM(opendr-opencr+dr-cr)` ของ `postgltxpostgltxsummary` บัญชี `PERIODEND_CHECK_INVENTORY_GLACCOUNT` กับ `SUM(opendr-opencr+dr-cr)` ของ `macostcompanymacostcompanysummary` (`CALCULATE_COST='COMPANY'`) หรือ `macostmacostsummary` ที่ status IN `PERIODEND_CHECK_INVENTORY_STOCKSTATUS`
- **บั๊ก**: query คืน 1 แถวเสมอ (cross join ของ aggregate) และโค้ดตั้ง false เมื่อ `size() > 0` โดยไม่เทียบค่า → ถ้าเปิดใช้จะ false เสมอ; ค่า stockstatus ถูกต่อเข้า SQL ตรง ๆ

## 17. ราคาจากเงื่อนไขราคา (pricing condition — F02)
หาค่าช่องราคาในเอกสาร (`price_per_unit`, `tag_price`, `discount_value`, `reference_price`, `policy_price`, `cost_per_unit`) ผ่าน pricing procedure → condition group → access sequence → condition data (แนว SAP condition technique) โดยมีทางลัดตาม strategy ของกลุ่มสินค้า (ราคาทอง)
สัญลักษณ์: `[MF x]` = `AND x.removestatus<>'remove' AND x.usagestatus='release'` (`REDScriptCalculate.toSQLMasterFilter`) · สูตรฝั่งหน้าจอดู `calculations/01-document-line-amounts.md`

### `CoreFunction.F02_02_getPriceConditionData(txtype, txDate, movementtypeCode, vat_type, field_name, branchCode, outletCode, businesspartnerCode, storagelocationCode, materialCode, reference_price, tag_price, price_per_unit, policy_price, policy_discount, item_quantity, item_uom, item_amount, item_weight, amount, special_condition, updateTime, weightGold)`
- **จุดประสงค์**: คืนค่าของช่อง `field_name` ของสินค้า 1 แถวตาม movement type
- **เรียกจาก**: 18 ไฟล์ — `lookupdocument/GEN_SD_getPriceCondition_SO_price_per_unit.xml`, `lookupdocument/GEN_SD_getPriceCondition_OB_price_per_unit.xml`, `lookupdocument/GEN_PC_getPriceCondition_IB_price_per_unit.xml`, `lookupdocument/GEN_MM_getPriceCondition_WIP_GR_cost_per_unit.xml`, `predefinemapping/F_65_05_Update_discount_value_Outbound.xml` · ช่องที่ขอ: `tag_price` 47 ครั้ง, `price_per_unit` 33, `policy_price` 15, `discount_value` 13, `reference_price` 11
- **overload**: มี `doctype` นำหน้า → ถ้าผล `null` คืน `return_value=0, return_source=""` · ไม่ส่ง `updateTime` → ถ้า `txDate`≠วันนี้ใช้ `txDate 23:59:59` ไม่งั้นเวลาปัจจุบัน (ตัวหลักตั้ง `txDate=date(updateTime)`) · `weightGold` default `-1`, `storagelocationCode` default `""` · ตัวที่ลงท้าย `promotionCode` ไม่หาราคา (ดู ByPromotion)
- **ขั้นตอน**:
  1. `movementtypeCode`/`txtype`/`field_name` ว่าง → `null`
  2. ```sql
     select b.* from movementtypemovementtype a, movementtypemovementtypetxtypeitem b
     where a.id=b.movementtypeid and a.code=:mvt and b.txtype in (:txtype,…) [MF a] order by b.detailorderno
     ```
     ไม่มีแถว → `null`
  3. เตรียม key: material view list (`materialviewmaterialview`⋈`…materialitem`), materialgroup/type (`F02_02_getMaterialInfo`), BP view list (`businesspartnerviewbusinesspartnerview`⋈`…businesspartneritem`), `customergroupcode` (`businesspartnerbusinesspartner`)
  4. ต่อแถว txtype: `select b.* from pricingprocedurepricingprocedure a, pricingprocedurepricingprocedurecalculationtypeitem b where a.id=b.pricingprocedureid and a.code=:pricingprocedurecode and b.field_name in (:field_name) [MF a] order by b.detailorderno` — ไม่มีแถว → `return null` ทันที
  5. ต่อ calculation item ตาม `conditiongroupcode` (strategy อยู่ที่ `materialgroupmaterialgroup`):
     - `CG01` ใช้ `tagprice_strategy`, `CG07` ใช้ `purchaseprice_strategy`, `CG08` ใช้ `productioncost_strategy`, group อื่น (ไม่ใช่ CG04/05/09/010/011) ใช้ `sellprice_strategy`; ประเภทราคา = `sellprice` (CG01, อื่นๆ) / `purchaseprice` (CG07, CG08)
     - strategy → ผล: `companyprice`/`associationprice`/`companyprice_and_associatefeed` → `GoldFunction.getGoldAssociationPrice(ประเภท, strategy, mat, updateTime, weightGold)` (group อื่น+`companyprice_and_associatefeed` ส่ง `tagprice_strategy` แทน — พฤติกรรมเดิม) · `markupfeed_and_associatefeed` → `GoldFunction.getMarkUpAssociationFeedPrice` · `associatefeedprice` → `GoldFunction.getAssociationFeedPrice` · `standardprice` → `materialmaterial.standard_sale_price` (CG01/อื่น), `standard_purchase_price` (CG07), `F18_07_GetMaterialStandardCostPrice(txDate, mat, item_uom)` (CG08) · `manual` → 0 (`return_source="Manual"`) · strategy อื่น (เช่น `conditiondata`) → ไปข้อ 6
     - `CG04`, `CG05` → ไปข้อ 6 ตรงๆ
     - `CG09` (ราคารับซื้อคืน): ถ้า `special_materialtype` ∈ `goldornament`,`goldbar`,`goldandfee` ตาม `sellprice_strategy`: company/association → `getGoldAssociationPrice("purchaseprice","associationprice")`; feed ทั้ง 3 แบบ → `getAssociationFeedPrice(…,"purchaseprice")`; `standardprice`/`conditiondata` → feed price ถ้า >0 ไม่งั้น association price; `manual` → 0 · ไม่ใช่ทอง → 0 "Manual" (CG09 ไม่ไปข้อ 6)
     - `CG010`, `CG011` → `F02_02_06_loadRateValueAllMaterialByCondition`; ไม่พบ → ข้อ 6
     - (ราคาทอง `GoldFunction.*` อยู่นอกขอบเขตส่วนนี้)
  6. access sequence:
     ```sql
     SELECT d.materialview_check, d.material_check, d.businesspartnerview_check, d.businesspartner_check, d.branch_check,
            d.outlet_check, d.materialgroup_check, d.materialtype_check, d.customergroup_check, d.storagelocation_check,
            c.code as conditiontypecode, c.calculation_type, b.*
     FROM conditiongroupconditiongroup a, conditiongroupconditiongroupsequenceitem b, conditiontypeconditiontype c, conditionmasterconditionmaster d
     WHERE a.id=b.conditiongroupid AND a.conditiontypeid=c.id AND b.conditionmasterid=d.id AND a.code=:cg [MF a] [MF c]
     ORDER BY b.detailorderno
     ```
     ต่อ sequence: อ่าน `outletoutlet` (saleorganization/distributionchannel/saleorghierarchy) → `getConditiondata` → `F02_02_07_getStandardPriceByConditionData` → ผลแรกที่ไม่ `null` = คำตอบ
  7. ไม่พบ → `null`
- **ผลลัพธ์**: Model แถว condition + `return_value` (ตัวเลข หรือสตริง `"x%"`), `return_source` (`reference_code` หรือ `<code>.PriceItem[detailorderno=n]`/`.DiscountItem[...]`)
- **ตาราง**: อ่านอย่างเดียว — `movementtype*`, `pricingprocedure*`, `conditiongroup*`, `conditiontypeconditiontype`, `conditionmasterconditionmaster`, `conditiondata*`, `materialmaterial`, `materialgroupmaterialgroup`, `materialtypematerialtype`, `materialview*`, `businesspartnerview*`, `businesspartnerbusinesspartner`, `outletoutlet`
- **edge case**: `customergroupCode` อ่านด้วยชื่อตัวพิมพ์ต่างจากที่เช็ค (ไม่ชัดว่า Model สนตัวพิมพ์หรือไม่); ผล 0 ของ CG09/manual ไม่ fallback

### `CoreFunction.getConditiondata(txDate, cg, cm, …, calculationType, <10 flags>)`
- **จุดประสงค์**: SQL ดึง condition record ตาม key ของ access sequence · **เรียกจาก**: Java `F02_02_getPriceConditionData` เท่านั้น
- **ขั้นตอน**: item = `priceitem` (price/tagprice/อื่น) หรือ `discountitem` (discount)
  ```sql
  select distinct a.calculation_type, a.check_condition, a.vat_type, a.uomcode, a.fix_discount, a.code, '<item>' as itemname, b.*
  from conditiondataconditiondata a, conditiondataconditiondata<item> b
       [, conditiondataconditiondatabusinesspartneritem c] [, conditiondataconditiondataoutletitem e]
       [, conditiondataconditiondatastoragelocationitem f] [, conditiondataconditiondatabranchitem d]
  where a.id=b.conditiondataid [MF a] and a.conditiongroupcode=:cg and a.conditionmastercode=:cm
    -- เพิ่มเมื่อ flag='Y': b.materialviewcode in (:views) | b.materialcode=:mat | b.materialgroupcode=:mg | b.materialtypecode=:mt
    -- | c.businesspartnerviewcode in (:bpviews) | c.businesspartnercode=:bp | c.customergroupcode=:cgrp (ทุกตัว + a.id=c.conditiondataid)
    -- | d.branchcode=:branch | f.storagelocationcode=:sloc
    -- | e.outletcode=:outlet and (e.saleorganizationcode='' or =:so) and (e.saleorghierarchycode='' or =:soh) and (e.distributionchannelcode='' or =:dc)
    and a.valid_from<=:txDate and (a.have_valid_to='N' or (a.have_valid_to='Y' and a.valid_to>=:txDate))
  order by a.valid_from desc, a.id desc, b.detailorderno
  ```
- **edge case**: flag กลุ่ม BP เปิด >1 ตัว → join `c` ซ้ำ alias เดิม (SQL error — ไม่ชัดว่า config จริงเคยตั้ง); `vat_type`/`uom_type`/`item_uom` ไม่ถูกใช้; view list ว่าง → `in ('')`

### `CoreFunction.F02_02_07_getStandardPriceByConditionData` + `F02_02_07_01_checkStandardPriceConditionData` (private)
- **จุดประสงค์**: เลือก record แรก (ตามลำดับ SQL) ที่ผ่านเงื่อนไข แล้วคำนวณค่า
- **ขั้นตอน** (ต่อแถว):
  1. `check_condition`≠`N` → ตรวจ: `Q` (scale) ค่าตาม `scale_base_value` (`item_quantity`/`item_amount`/`item_weight`) ต้องอยู่ใน `[base_value_min, base_value_max]` · `P` ถ้า `special_conditioncode`≠'' และ = `special_condition` → ไม่ผ่าน; `i1,i2` = ค่าตาม `condition_initial1/2` (`price_per_unit`/`policy_price`/`reference_price`/`tag_price`/`amount`); `condition_function` `DP`=`(มาก−น้อย)×100/มาก` (ทั้งคู่ 0→0), `DF`=`i1−i2`, `ABSDF`=`|i1−i2|` ต้องอยู่ใน `[condition_value_min, condition_value_max]` · ค่าอื่นผ่าน
  2. `inc_vat_ratio`: condition `vat_type`=2 & เอกสาร=1 → `(100+vat_rate)/100`; condition=1 & เอกสาร=2/0 → `100/(100+vat_rate)` (`vat_rate` ของ materialgroup)
  3. `fix` + `priceitem`: `ratio=F15_01_convertUnit(mat,1,item_uom,uomcode)` ถ้า condition มีหน่วยต่างกัน; `return_value=round(fix_amount×inc_vat_ratio×ratio,5)` · `fix` + `discountitem`: `fix_discount='P'` → `"<fix_amount 2dp>%"`; `'F'` → `round(fix_amount×inc_vat_ratio,5)`
  4. `percent`: ไม่ปรับ VAT; `v=round(<initial_value field>×percent/100,5)`; priceitem → ตัวเลข; discount `P`→`"<v 2dp>%"`, `F`→สตริง 5 ตำแหน่ง
  5. calculation_type อื่น → แถวถัดไป; ไม่มีแถวผ่าน → `null`

### `CoreFunction.F02_02_06_loadRateValueAllMaterialByCondition(cg, txDate)` (private)
- SQL แบบ `getConditiondata` (priceitem) กับ `conditionmastercode='00AllMaterial'` ไม่มี key → วนทุกแถวแล้วคืน `fix_amount` ของ **แถวสุดท้าย** (record เก่าสุดตาม `valid_from desc`) — ไม่ชัดว่าตั้งใจ; ไม่มีแถว → `null`

### `CoreFunction.F02_02_getPriceConditionDataByPromotion(..., promotionCode)` + `getConditiondataByCode(...)`
- **จุดประสงค์**: ส่วนลดท้ายบิล/ส่วนลดรายการจากโปรโมชั่น · **เรียกจาก**: overload `F02_02_getPriceConditionData(doctype,…,promotionCode)` (promotionCode ว่าง → คืน `extra_discount_value=""`, `item_discount_value=""`)
- **ขั้นตอน**:
  1. `promotionpromotion a left join promotiontypepromotiontype b on a.promotiontypeid=b.id where a.code=:promo [MF a]` → flag: `extra_discount_rate_by_amount='Y'` → แถวแรกของ `promotionpromotiontotaldiscountratebyvalueitem` → `extra_discount_value=discount_rate+"%"`; `extra_discount_cash_by_amount='Y'` → แถวแรก `promotionpromotiontotaldiscountamountbyvalueitem.extra_discount_amount`; `item_discount_rate_by_qty='Y'` → แถวแรก `promotionpromotionitemdiscountratebyquantityitem.price_conditiondatacode` (ไม่เทียบ `sale_amount`)
  2. `extra_discount_value` คืนเมื่อ `getDouble("extra_discount_rate")>0` แต่ไม่มีโค้ดตั้งคีย์นี้ ⇒ **ส่วนลดท้ายบิลโปรโมชั่นได้ค่าว่างเสมอ** (บั๊กเดิม)
  3. มี conditiondatacode → `getConditiondataByCode`: flag จาก `conditiondataconditiondata`⟕`conditionmasterconditionmaster` → query `conditiondataconditiondatadiscountitem` ด้วย `a.code=:code` + เงื่อนไข flag (ไม่มี materialtype/customergroup/storagelocation, **ไม่กรองวันที่**) → `F02_02_07` → `item_discount_value`

### `CoreFunction.F02_01_getIdeaPriceAndUnit(mat[, type])` + `F02_01_01_getIdeapriceByMaterial(mat, uom, vat_type)`
- **เรียกจาก**: XML 0 · JSP `acewebservice/api/_ace_prcsale.jsp`, `_ace_prcsale_conditiondata.jsp` · Java `red-plugin/.../APIService.java`
- **ขั้นตอน**: `select a.standard_purchase_price as purchase_price, a.standard_sale_price as sale_price, a.standard_cost_price as cost_price, c.vat_rate, b.code as baseunitcode, concat('material-',a.code) as data_source from materialmaterial a, unitofmeasureunitofmeasure b, materialgroupmaterialgroup c where a.code=:mat and a.baseunitid=b.id and a.materialgroupid=c.id [MF a,b,c]` · ระบุหน่วย → ราคา × `F15_01_01_convertMatUnitToBase(mat,uom)` × (`vat_type="1"` ? `(100+vat_rate)/100` : 1) · `type`=`purchase`(default)/`sale`/`cost`, อื่น/ไม่พบ → 0

### `CoreFunction.F02_02_getMaterialInfo(materialCode)`
- **เรียกจาก**: 9 ไฟล์ — `lookupdocument/AJ_Lookup_material.xml`, `Gi_Lookup_material.xml`, `GR_Lookup_material.xml`, `GEN_SD_getPriceCondition_SO_price_per_unit.xml`, `_AJ_Lookup_material.xml` · JSP `WEB-INF/jsp/wfgui3/customizeinterface/util/plugincorefunction.jsp`
- **ขั้นตอน**: `select a.baseunitcode, b.code materialgroupcode, c.code materialtypecode, c.special_materialtype, c.stocktypecode, b.vat_rate, a.weight, a.weightunitcode, a.cal_price_weight, b.sellprice_strategy, b.purchaseprice_strategy, b.tagprice_strategy, b.productioncost_strategy, a.standard_sale_price, a.standard_purchase_price, a.order_unit2code, c.costing_model, a.acquisition_lotsize from materialmaterial a, materialgroupmaterialgroup b, materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code=:mat` (ไม่มี MF, ไม่ cache) → ไม่พบ `null`

### `F02_02_getStandardPriceAndUnit` — ไม่มีโค้ด
- 7 ไฟล์อ้างถึง (`lookupdocument/getIdeaPriceAndUnit_PO.xml`, `getIdeaPriceAndUnit_Saleorder.xml`, `getIdeaDiscountAndUnit_Saleorder.xml`, `_getIdeaPriceAndUnit_PO.xml`, `_getIdeaDiscountAndUnit_Saleorder.xml`) และ `REDScriptExecutor` map คีย์เวิร์ด `F02_02_GETSTANDARDPRICEANDUNIT(` มาที่ชื่อนี้ แต่ **ไม่มีเมธอดใน `CoreFunction.java`** — lookup เหล่านี้น่าจะ error/เลิกใช้; ระบบใหม่ใช้ `F02_02_getPriceConditionData` แทน

### `CoreFunction.getdiscount_value($F, currentdate, storagelocationCode, materialCode, order_unitCode, quantity)`
- **จุดประสงค์**: ส่วนลดของสินค้าในใบขอโอน (TSR) โดยจำลองราคาขายหน้าร้าน · **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_MM_TSR_AfterCreate_02_discountvalue.xml`
- **ขั้นตอน**: `outletoutlet where storagelocationcode=:sloc` → branchcode, outlet code, customercode → `F02_02_getPriceConditionData` txtype `"OB"`, movement `"OB-05"`, vat_type 2 (คงที่) 3 รอบ: `tag_price` → `price_per_unit` (ส่ง tag) → `discount_value` (ส่ง tag+price) → คืน `return_value` เป็นสตริง (อาจ `"x%"`), ไม่พบ `""`

### `CoreFunction.CheckPriceActualWithPolicyByModels(model, percent)` + `CheckPriceActualWithPolicy(mat, txno, percent)`
- **จุดประสงค์**: ราคาขายจริงใน SO ต่ำกว่าราคานโยบายไม่เกิน `percent` (เงื่อนไขสายอนุมัติ) · **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_SD_001.xml` (คู่กับช่วงยอด `$VG GEN_SD_001_SO_Approve_Amount1..3`)
- **ขั้นตอน**: `select b.price_per_unit actualprice, b.policy_price policyprice from saleordersaleorder a, saleordersaleordermaterialitem b where a.id=saleorderid and a.txno=:txno and b.materialcode=:mat` แถวแรก → ผ่านถ้า `percent>0` และ `actual ≥ policy×(1−percent/100)` · ByModels: ทุกแถว `MaterialItem` ต้องผ่าน
- **edge case**: `percent≤0` → ไม่ผ่านเสมอ; สินค้าซ้ำหลายแถวตรวจแค่แถวแรกใน DB

## 18. tolerance การรับ/ส่ง/ชำระ (F03)
tolerance group (`tolerancegrouptolerancegroup`) ผูกกับสินค้า (`materialmaterial.tolerancegroupid`) และคู่ค้า (`businesspartnerbusinesspartner.customer_tolerancegroupid`/`vendor_tolerancegroupid`) ถูกคัดลอกลงแถวเอกสาร (เช่น PO: `tolerance_quantity_loss_percent/_unit`, `tolerance_quantity_gain_percent/_unit`, `check_tolerance`) แล้วตรวจตอนรับ/ส่ง

### `CoreFunction.F03_01_getDeliveryToleranceCondition(mat)` / `F03_03_getVendorPaymentToleranceCondition(bp)` / `F03_02_getCustomerPaymentToleranceCondition(bp)`
- **เรียกจาก**: F03_01 18 ไฟล์ — `lookupdocument/IB_Lookup_By_MaterialCode.xml`, `AP_Lookup_By_MaterialCode.xml`, `AR_Lookup_By_MaterialCode.xml`, `getIdeaPriceAndUnit_Saleorder.xml`, (+ไฟล์ `.bak`) · F03_03 4 ไฟล์ — `predefinemapping/GEN_PC_P_AP_02_INIT_TOLERANCE.xml`, `GEN_PC_P_AR_02_INIT_TOLERANCE.xml`, `QAP_P_003_INIT_TOLERANCE.xml`, `QAR_P_002_InitialTolerance.xml` (ฝั่ง AR ก็ใช้ตัว vendor) · F03_02 ไม่มีผู้เรียก
- **ขั้นตอน**: `select b.* from materialmaterial a, tolerancegrouptolerancegroup b where a.tolerancegroupid=b.id and a.code=:mat [MF a,b]` (ฝั่งชำระใช้ `businesspartnerbusinesspartner a` + `a.<vendor|customer>_tolerancegroupid=b.id`) → แถวแรก + `CHECK_TOLERANCE='Y'`; ไม่พบ → Model ว่าง + `'N'`

### `CoreFunction.F03_05_checkToleranceByModels(ms[, option="between"])` + `F03_05_checkToleranceByCondition(open, receive, loss%, lossUnit, gain%, gainUnit)`
- **จุดประสงค์**: ยอดรับ/ส่งสะสมเทียบใบสั่งไม่เกิน tolerance — เงื่อนไขก่อนยืนยัน IB/OB ที่อ้าง PO/SO
- **เรียกจาก**: 6 ไฟล์ — `businessprocess/GEN_PC_005.xml`, `GEN_PC_005_Inbound.xml`, `GEN_SD_002.xml`, `GEN_SD_002_Outbound.xml`, `GEN_POS_002_Outbound.xml` · option ที่ใช้จริง `"max"` และ `"max2"` (อย่างละ 9 ครั้ง)
- **อินพุต**: Models จาก SQL ใน XML ต่อแถวมี `open`, `receive`, `delivery_unit`, `tolerance_*`, `check_tolerance`, `MATERIALCODE`, `unit_open`, `unit_receive` เช่น GEN_PC_005: `inbounddeliveryinbounddelivery a ⋈ …materialitem b ⋈ popo c ⋈ popomaterialitem d on b.flow_refdocno=c.txno and b.flow_refdetailorderno=d.detailorderno where a.txno=:txNo` ให้ `open=d.quantity`, `delivery_unit=d.delivery_unit`, `receive=b.quantity`
- **ขั้นตอน**:
  1. แปลงเป็นหน่วยฐาน: `open=convertUnit(open, unit_open→base)`; `receive = delivery_unit + convertUnit(receive, unit_receive→base)` (`delivery_unit` = ยอดรับสะสมของแถวใบสั่ง ไม่แปลงหน่วย)
  2. ```
     toleranceLoss = min(tolerance_loss_unit, tolerance_loss_percent × open / 100)
     toleranceGain = min(tolerance_gain_unit, tolerance_gain_percent × open / 100)
     receive < open − toleranceLoss → -1 ; receive > open + toleranceGain → 1 ; อื่น → 0
     ```
  3. option `min` → ไม่ผ่านถ้า -1; `max`/`max2` → ไม่ผ่านถ้า 1; `between`/อื่น → ไม่ผ่านถ้า ≠0 · ถ้า `check_tolerance='n'` เทียบตรงแทน (`open>receive` / `open<receive` / `open≠receive`) · แถวใดไม่ผ่าน → `false`
- **edge case**: ใช้ค่า **น้อยกว่า** ของหน่วย/เปอร์เซ็นต์ — ตั้งแค่เปอร์เซ็นต์ (unit=0) ได้ tolerance 0; ไม่ปัดเศษ
- private `F03_checkFIToleranceCondition`/`F03_checkDeliveryToleranceCondition` และลูก (ตรรกะเดียวกันกับฟิลด์ `tolerance_quantity_*`/`tolerance_value_*`, option `min`/`max`/`all`) ไม่มีผู้เรียก

## 19. แหล่งราคาซื้อ: info record / source list / ราคาตลาด / สัญญา / ราคามาตรฐาน (F04–F07, F09, F10, F13)
ใช้เติมผู้ขายและราคาในใบขอซื้อ/ใบสั่งซื้อ ทุกแหล่งคืน `data_source`, `TXDATE`, `creditterm`, `vendorcode`, `vendorname`, `order_unitcode`, `price_per_unit` (แปลงเป็นหน่วยที่ขอ), `discount_value` · แปลงราคา: `F15_02_convertPriceToPriceUnit = price / F15_01_convertUnit(mat, 1, fromUnit, toUnit)`

### `CoreFunction.F06_01_getVendorRecommend(txDate, mat, outputUnit, branch, bp[, vattype])`
- **เรียกจาก**: 8 ไฟล์ — `lookupdocument/F06_01_getVendorRecommend.xml`, `F06_01_getVendorRecommend_copy.xml`, `PO_getVendorReccommend.xml`, `_F06_01_getVendorRecommend.xml`, `_F06_01_getVendorRecommend_copy.xml`
- **ขั้นตอน**: ต่อรายการ contract (`F06_01_01_getContract`) + source list (`F05_01`) + market price (`F07_01`) + info record (`F04_01`) ตามลำดับนี้; แต่ละกลุ่มเรียงภายในตาม `PRICE_PER_UNIT` (`orderType=false`, ตีความว่าน้อย→มาก — ไม่ชัดจากโค้ด `Models.sort`) ไม่เรียงรวม

### แหล่งย่อย (เรียกผ่าน F06_01 เท่านั้น)
- **`F06_01_01_getContract`** (private):
  ```sql
  SELECT concat('Contract-',a.txno,'[',b.detailorderno,']') data_source, a.validfrom txdate, a.creditterm, b.order_unitcode,
         ifnull(a.vat_businesspartnercode,'') vendorcode, ifnull(a.vat_businesspartnername,'') vendorname, b.price_per_unit, b.discount_value
  FROM contractcontract a, contractcontractmaterialitem b
  WHERE a.id=b.contractid and b.materialcode=:mat and a.valid_from<=:d and valid_to>=:d [and b.branchcode=:br] [and a.vat_businesspartnercode=:bp] [and a.vat_type=:vt]
  ORDER BY b.materialcode, a.businesspartnercode, a.txdate desc
  ```
  เก็บแถวแรกต่อ vendor (ตัดเมื่อ vendor ซ้ำกับแถวก่อน) · ไม่กรองสถานะสัญญา; select `a.validfrom` แต่ WHERE ใช้ `a.valid_from` (ไม่ชัดว่าคอลัมน์ไหนมีจริง)
- **`F05_01_getSourceList`**: `sourcelistsourcelist a, …materialitem b, materialmaterial c, unitofmeasureunitofmeasure d, businesspartnerbusinesspartner e, branchbranch f` (`a.vendorid=e.id`, `a.branchid=f.id`) `where a.prohibit_status<>'Prohibit' and a.valid_from<=:d and a.have_valid_to='Y' and a.valid_to>=:d and c.code=:mat [and f.code=:br] [and e.code=:bp] [MF a,c,d,e,f] order by a.valid_from desc` · ไม่พบ → รอบสอง `have_valid_to='N'` (**ไม่กรอง bp**) · แปลงราคาเมื่อหน่วยต่าง, ไม่ตัด vendor ซ้ำ
- **`F07_01_getMarketPrice`**: `marketpricemarketprice a, marketpricemarketpricepricelistitem b (b.vendorid=e.id, b.price as price_per_unit), materialmaterial c, unitofmeasureunitofmeasure d, businesspartnerbusinesspartner e where a.effectivedate<=:d and c.code=:mat [and e.code=:bp] [MF a,c,d,e] order by a.effectivedate desc` · `branchCode` ไม่ถูกใช้; คืนทุก effectivedate ในอดีต (ไม่เลือกล่าสุด)
- **`F04_01_getInfoRecord`**:
  ```sql
  SELECT concat('Inforecord-',a.txno) data_source, a.txdate TXDATE, a.credit_term creditterm, c.code vendorcode, c.name vendorname,
         a.base_cost_price price_per_unit, d.code order_unitcode, 0 discount_value
  FROM inforecordinforecordmovement a left join materialmaterial b on a.material=b.id left join businesspartnerbusinesspartner c on a.vendor=c.id
       left join unitofmeasureunitofmeasure d on a.base_cost_unit=d.id left join branchbranch e on a.branch=e.id left join popo f on a.txno=f.txno
  WHERE a.txdate<=:d and b.code=:mat [and e.code=:br] [and a.vendor=:bp_id] [and f.vat_type=:vt] [MF b,c,d,e]
  ORDER BY material, vendor, txdate desc, a.processtime desc
  ```
  เก็บแถวล่าสุดต่อ vendor แปลงหน่วยเสมอ · bp = ค่าใน `BUSINESSPARTNER_UNKNOWN`/`BUSINESSPARTNER_MANY` → ไม่กรองผู้ขาย

### `CoreFunction.F06_04_getStandardPurchasePrice(txDate, mat, outputUnit, branch[, vat_type])`
- **เรียกจาก**: 9 ไฟล์ — `lookupdocument/F06_01_getVendorRecommend.xml`, `F06_01_getVendorRecommend_copy.xml`, `PO_getVendorReccommend_new.xml`, `_F06_01_getVendorRecommend.xml`, `_F06_01_getVendorRecommend_copy.xml`
- **ขั้นตอน**: `F02_01_01_getIdeapriceByMaterial(mat, outputUnit, vat_type)` → 1 แถว `price_per_unit = standard_purchase_price × ratio × VAT factor`, `data_source='material-<code>'`; ไม่พบ → 0

### `CoreFunction.F06_01_getVendorRecommend_Trigger(status, txdate, mat, orderUnit, branch, doctype, txtype, mvt, field_name, s_vat_type, bp, bpName, s_item_quantity)` / `_AutoFill(...)`
- **จุดประสงค์**: ราคาแนะนำตอนกรอก PR · **เรียกจาก**: Trigger 2 ไฟล์ — `lookupdocument/F06_01_getVendorRecommend_PR_Trigger.xml`, `_F06_01_getVendorRecommend_PR_Trigger.xml` · AutoFill 2 ไฟล์ — `lookupdocument/F06_01_getVendorRecommend_PR.xml`, `_F06_01_getVendorRecommend_PR.xml`
- **ขั้นตอน (Trigger)**: bp เป็นรหัส unknown/many → ล้าง; `status='wait1'` → `F02_02_getPriceConditionData(doctype, …, outlet="", ราคาอ้างอิง=0, item_quantity)` ถ้า `return_source`≠'' และ `return_value`≠0 → คืน 1 แถว (`price_per_unit=return_value`, `creditterm=0`, `discount_value=""`, vendor=bp) ไม่งั้นว่าง · status อื่น: ถ้า mvt อยู่ใน `PC_PR_MOVEMENTTYPE_GETPRICINGCONDITIONDATA` ลองแบบเดียวกันก่อน → ไม่ได้ `F06_04` (≠0) → ไม่ได้ แถวแรกของ `F06_01`
- **ขั้นตอน (AutoFill)**: `wait1` → `F06_01` ทั้งรายการ; อื่น → `F06_04` (vendor=bp)
- **system parameter**: `BUSINESSPARTNER_UNKNOWN`, `BUSINESSPARTNER_MANY`, `PC_PR_MOVEMENTTYPE_GETPRICINGCONDITIONDATA` (คั่น `,`) — อ่านจาก `systemparametersystemparameter`(code `GLOBAL`)⋈`…paramitem` (`KEYNAME`/`KEYVALUE`)

### `CoreFunction.F13_01_checkBlockVendor(bp)` และตัวที่ไม่มีผู้เรียก (`F05_04`, `F09_03`, `F10_03`)
- F13_01 (เรียกจาก JSP `plugincorefunction.jsp`): `select usagestatus from businesspartnerbusinesspartner a where code=:bp [MF a]` → `false` ถ้าพบและ ≠`block`; ไม่พบ → `true` · เพราะ MF บังคับ `usagestatus='release'` ผู้ขายสถานะอื่น (รวม block) = "ไม่พบ" = บล็อก
- F05_04_checkProhibitSourceList: source list ที่ valid ของผู้ขาย เรียง `valid_from desc` → เจอแถวไม่ prohibit ก่อน → `false`; เจอสินค้าตรง → `true`
- F09_03: `popo⋈popomaterialitem` → `remain_quantity = b.quantity − b.receive_unit` · F10_03: `contractcontract⋈…materialitem` → `remain_quantity = quantity − open_po_unit`, `remain_amount = netamount_before_vat − open_po_value`

## 20. เงื่อนไขอนุมัติ PO (Purchasing)

### `PCFunction.getPRMaterialItemStatus_0_By_POTxNo(txno)`
- **จุดประสงค์**: หาบรรทัด PR ต้นทางของ PO ที่ยังมี `status='0'` (ใช้เป็นเงื่อนไข "อนุมัติ PO ได้เมื่อไม่มีบรรทัด PR ค้าง")
- **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_PC_003.xml` (4 เงื่อนไขอนุมัติตามช่วงยอด `GEN_PC_003_PO_Approve_Amount1..3` + งบ `F11_03_checkBudgetUseBalanceByModel`; ต้อง `.size()==0`)
- **ขั้นตอน**:
  ```sql
  select c.txno, d.detailorderno, d.materialcode, d.quantity, d.status
  from popo a, popomaterialitem b, prpr c, prprmaterialitem d
  where a.id=b.poid and b.flow_refdocno<>'' and b.flow_refdocno=c.txno and b.flow_refdoctype=c.txtype
    and c.id=d.prid and d.detailorderno=b.flow_refdetailorderno and d.status='0' and a.txno=:txno
  ```
- **ตาราง**: อ่าน `popo`, `popomaterialitem`, `prpr`, `prprmaterialitem`
- **edge case**: ความหมายของ `prprmaterialitem.status='0'` ไม่ชัดจากโค้ด; PO ที่ไม่อ้าง PR ผ่านเสมอ

## 21. คำนวณยอดรายการฝั่ง server + ปรับเศษ VAT
ใช้ตอนสร้างเอกสารอัตโนมัติ (mapping, AP/AR, WIP) — สูตรซ้ำกับหน้าจอแต่มีจุดต่าง

### `CalculateFunction.calculateItemProcess(sourceMD, itemName="MaterialItem", useExtra_discount, useHeader_adjust=false)`
- **ทางเข้า**: `CoreFunction.calculateItem` (useExtra=false) 20 ไฟล์ — `predefinemapping/GEN_PC_INITIAL_PO.xml`, `GEN_PC_INITIAL_INBOUNDDELIVERY.xml`, `GEN_PC_INITIAL_GI.xml`, `GEN_FI_INITIAL_AP_CalMatItem.xml`, `GEN_FI_INITIAL_AR_CalMatItem.xml` (`data-from-expression="CoreFunction.calculateItem((Model)$M)" data-to="MaterialItem"`) · `calculateItemStandard` (useExtra=true) 2 ไฟล์ — `predefinemapping/GEN_PC_P_Recal_Po_Standard.xml`, `GEN_PC_P_Recal_Pr_Standard.xml` · `calculateReferenceItemProcess` (`ReferenceItem`, useHeader_adjust=true) 4 ไฟล์ — `predefinemapping/GEN_FI_AFTER_CREATE_CalRefItem.xml`, `…_AP.xml`, `predefineaction/predefinestringlist/GEN_FI_AFTER_CREATE_CalRefItem(_AP).xml`
- **อินพุต**: หัว `vat_type`, `txType`, `businesspartnerCode`, `init_type`, `extra_discount_amount`, `positive_adjust`/`negative_adjust`(+`_from_exchangerate`, `_from_other`); แถว `quantity`, `price_per_unit`, `discount_value`, `vat_value`, `previous_discount_value_per_unit`, `adjust_before_vat/_vat/_after_vat`, `extra_discount_*`, `vat_base`, `adjust_amount`
- **ขั้นตอน**:
  1. (useExtra) กระจาย `extra_discount_amount` ของหัว: ยกเว้นแถวที่ `CHECK_PRORATE_EXTRADISCOUNT`=`N` (materialtype อยู่ใน `EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT` **และ** txtype อยู่ใน `EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT`, รูปแบบ `(code)(code)`); `S_v`=Σ`vat_base` แถวที่ `vat_amount>0`, `S_n`=Σ`netamount_after_vat` แถวไม่มี VAT
     - `S_v ≥ extra` → แถวมี VAT ได้ `round(extra×vat_base/S_v,5)`; `S_v=0` → ตาม `after/S_n`; `0<S_v<extra` → แถวมี VAT ได้เท่า `vat_base` ตัวเอง แล้วแถวไม่มี VAT ได้ `after/S_n × extra` (ใช้ extra เต็ม) · แถวสุดท้ายได้ `extra − ที่แจกแล้ว`; `extra_discount_per_unit=round(ส่วนลด/quantity,5)`
     - "แถวสุดท้าย" = แถวสุดท้ายของเอกสารเสมอ — ถ้าถูกยกเว้น/ฐาน 0 เศษหาย
  2. (useHeader_adjust) `net_adjust = positive − negative ± exchangerate ± other`; =0 → ล้าง `adjust_amount`; ≠0 → กระจาย `adjust_amount` ตามสัดส่วน `netamount_after_vat` (round 5, แถวสุดท้ายรับเศษ)
  3. ต่อแถว (`check_vatbase` เริ่ม Y แล้วเป็น N ถาวรเมื่อพบแถว `round(net,2)≠round(vat_base,2)` → ใช้ `vat_base` เดิม):
     ```
     amount = quantity × price_per_unit
     discount_amount = (discount_value บาท | pct/100×amount) ; per_unit = /quantity  (init_type='Y' และเป็นบาท → per_unit เดิม)
     X = amount − discount_amount − extra_discount_amount − previous_discount_value_per_unit×quantity + adjust_amount
     vat_type=2: before=X, vat_base=X, vat = บาท | vat_base×r/100 ; after = before+vat
     vat_type=1: after=X,  vat_base=X, vat = บาท | vat_base×r/(100+r) ; before = after−vat
     vat_type=0: before=after=X, vat=0, vat_base=0 ;  vat=0 → vat_base=0
     เขียน: netamount_before_vat=before+adjust_before_vat, vat_amount=vat+adjust_vat, netamount_after_vat=after+adjust_after_vat,
            netamount_before_extra_discount=before+extra−adjust_amount, netamount_before_adjust=before−adjust_amount
     ```
     PR ที่ bp `000-1`/`000-2` ใช้ `vat_type` ของแถว
  4. `ReferenceItem` → `CALCULATE_ADJUST_VAT(tmp, "ReferenceItem", true)` ทันที
- **ต่างจากหน้าจอ**: ไม่ปัด 5 ตำแหน่ง; ข้อยกเว้น per_unit มีแค่ `init_type='Y'`; ไม่ใช้ `redemption_base_price`/กฎ OB5; มี `adjust_amount`; เขียน `prevoius_discount_amount` (สะกดตามต้นฉบับ); exception ถูกกลืน
- **system parameter**: `EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT`, `EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT`

### `CalculateFunction.calculateAndSetItemStandard(sourceMD)` + `calculateAndSetStandard(sourceMD)`
- **เรียกจาก**: Java `KYCCorporation` (4), `PCFunction` (1) (ผ่าน wrapper ใน CoreFunction)
- **ขั้นตอน**: `calculateItemProcess(sourceMD,true)` → คัดลอกผลลงแถว `MaterialItem` ตาม `detailOrderNo` (ไม่เขียน `vat_base` ถ้า PR) → หัว `amount`, `netamount_before_vat`, `vat_amount`, `netamount_after_vat`, `discount_amount` = Σ แถว (ไม่ปัด)

### `CoreFunction.CALCULATE_ADJUST_VAT(aMD, itemName[, check_cal_ref=false])` (+ `($F, sourceMD)`, `_By_Model`)
- **จุดประสงค์**: คำนวณ VAT ระดับหัวจาก Σฐานภาษี (ปัด 2) แล้วกระจายเศษลงแถว
- **เรียกจาก**: 9 ไฟล์ (รูป `$F,$M`) — `predefinemapping/F_65_08_Update_AdjustVat_IB.xml`, `_OB.xml`, `_PO.xml`, `_PR.xml`, `_STX.xml` (`.getDouble("new_net_before_vat")` ฯลฯ → ช่องหัว)
- **`$F` version**: เลือก facade ตาม txtype (`TSR*` → OB ที่ `flow_refdocno=txNo`; `AP*`,`AR*`,`OB*`,`IB*`,`SO`,`PR`,`PO`,`POSOB`,`POSIB`,`PTX`,`STX`) โหลด model จาก DB → `CALCULATE_ADJUST_VAT(aMD,"MaterialItem")`; อื่น (รวม `POSOB5`/`POSIB5`) → Model ว่าง
- **ขั้นตอน**:
  1. หัว `amount ≤ 0` → Model ว่าง
  2. Σ แถว (round 5 ต่อแถว) ของ before/vat/after; ฐาน `B` = Σ round5(`vat_base`) ของแถว `vat_amount≠0`; อัตรา `r` = `vat_rate` ของแถว (เฉพาะ `external_refdoctype='docbyO2O'`) ไม่งั้น `materialgroup.vat_rate` (อัตราเดียวทั้งเอกสาร; vat_type≠1 ดึงจาก material เฉพาะ vat_type=2)
  3. vat_type=1: `new_after=round(Σafter,2)`, `new_vat=round(B×r/(100+r),2)`, `new_before=new_after−new_vat` · อื่น: `new_before=round(Σbefore,2)`, `new_vat=round(B×r/100,2)`, `new_after=new_before+new_vat`
  4. txtype ไม่อยู่ใน `AR1–AR7, AP1–AP7, PTX, STX, POSOB, POSOB5, POSIB, POSIB5` → `new_*` = Σ เดิม (ไม่ปรับ) และรายการแถวว่าง
  5. `diff = round(new − Σเดิม,5)`; ≠0 → กระจายตามสัดส่วน `vat_base` (B>0) หรือ `netamount_before_vat` ให้แถวที่ฐาน>0 (round 5, แถวสุดท้ายที่มีฐานรับเศษ) → `<itemName>` = `{detailorderno, adjust_before_vat, adjust_vat, adjust_after_vat, netamount_* ใหม่}`; `check_cal_ref` เขียนลงแถวด้วย
- **ผลลัพธ์**: `new_net_before_vat`, `new_vat_amount`, `new_net_after_vat`, `vat_base_amount_include` (vat_type=1) / `vat_base_amount_exclude`
- **edge case**: การ cap ส่วนแบ่งเทียบ `div_bf` กับยอดคงเหลือ VAT/after (`if (div_bf > remainValue_vat) div_vat=…`) — บั๊กเดิม

### `CoreFunction.CALCULATE_ADJUST_VAT_FI($F, sourceMD)`
- **เรียกจาก**: 6 ไฟล์ — `predefinemapping/GEN_FI_P_Update_AdjustVat.xml`, `GEN_FI_P_Update_AdjustVat_AR.xml`, `GEN_FI_P_Update_AdjustVat_AP7_APU.xml`, `GEN_FI_P_Update_AdjustVat_AR7_APU.xml`, `GEN_FI_P_Update_AdjustVat_old.xml`
- **ขั้นตอน**: ผลของ MaterialItem → `arap_netamount_before_vat/arap_vat/arap_netamount_after_vat`; หักมัดจำ (`deposit_before_vat`, `deposit_vat`, `deposit_after_vat` round 2) → `new_netamount_before_vat`, `new_vat_amount`, `new_netamount_after_vat`; ถ้า `deposit_after = round(new_after,2)` ทั้งสามเป็น 0; ผลของ `ReferenceItem` คำนวณแยกเก็บใน `ReferenceItem`
- **edge case**: คีย์ `new_net_after_vat` ถูกตั้งเป็นค่า VAT (บั๊กเดิม) — ใช้ `arap_netamount_after_vat` แทน

## 22. prorate / FIFO / average
ตัวช่วยตัดยอด (ส่วนใหญ่ฝั่ง FI: ชำระ↔ใบกำกับ, AP/AR↔PTX/STX)

### `CoreFunction.generalProrateFIFO(sourceMS, "order,previous,status", amount, returnAll, fieldListNotZero[, revertFIFO])`
- **เรียกจาก**: 44 ไฟล์ — `predefinemapping/F_31_02_03_Update_settle_PTX_from_RV.xml`, `…_UNDO.xml`, `F_31_02_05_RV_Update_PayAmount_PTX.xml`, `…_UNDO.xml`, `F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX.xml` (`MSFunction` มีสำเนาของตัวเอง)
- **ขั้นตอน**: ชื่อฟิลด์ 3 ตัวไม่ครบ → ว่าง · ตัดแถว (clone) ที่ฟิลด์ใน `fieldListNotZero`=0 และ (ถ้า `returnAll=false`) `status='0'` · วนขณะ `amount>0`: `remain=order−previous`; ถ้า >0: พอ → `used_amount=remain×s`, `previous+=remain×s`, `remain_amount=0`, `status=0`, `amount−=remain`; ไม่พอ → `used_amount=amount×s`, `previous+=amount×s`, `status=1`, `amount=0` · `s=−1` เมื่อ `revertFIFO` (undo)
- **edge case**: แถวใช้บางส่วนไม่ตั้ง `remain_amount`; ไม่ปัด; ยอดเกินถูกทิ้ง

### `CoreFunction.generalProrateFIFOByKey(src, dest, fieldList, "srcKey,destKey,amountField", returnAll, notZero)` → `generalFIFOByKey`
- **เรียกจาก**: 5 ไฟล์ — `predefinemapping/F_31_01_01_Update_FIFO_AP5.xml`, `F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM.xml`, `F_36_01_05_Update_FIFO_Payment_to_RefSTX_STM.xml`, `GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV.xml`, `…_RV.xml`
- **ขั้นตอน**: group source ตาม srcKey → ต่อ key `amount=Σ amountField` → `generalProrateFIFO(แถว dest ที่ destKey=key, …)` → ต่อผลทุก key

### `CoreFunction.generalAveraeFIFO(sourceMS, fieldName, sumAmount)`
- **เรียกจาก**: 9 ไฟล์ — `predefinemapping/F_31_01_04_Average_AP7.xml`, `F_31_02_01_Average_InvoiceItem.xml`, `F_32_01_02_Average_InvoiceItem.xml`, `F_32_01_04_Average_AR7.xml`, `GEN_FI_P_Average_AP.xml`
- **ขั้นตอน**: `return_div_amount_i = round(field_i/Σfield × sumAmount, 5)`; แถวสุดท้าย = `sumAmount − Σ ที่แจกแล้ว` (แก้แถวต้นทางตรง; Σ=0 ไม่ป้องกันหารศูนย์)

### `CoreFunction.sumGroupByMainMaterial(groupByFields, sumFields, sourceMS)` + `getMainMaterialCode(mat)`
- **จุดประสงค์**: รวมแถวตาม "สินค้าหลัก" ตอนสร้าง AR/AP จาก OB/IB หลายใบ
- **เรียกจาก**: 8 ไฟล์ — `predefinemapping/F_32_01_08_Update_AR_Reference_to_Material.xml`, `F_32_02_15_Create_AR_By_OB_List.xml`, `F_32_02_15_Create_AR4_By_OB_List.xml`, `F_32_02_15_Create_AR5_By_OB5_List.xml`, `GEN_PC_P_AP_01_Reference_to_Material.xml`
- **ขั้นตอน**: ต่อแถว `st_cost=st_cost_per_unit×quantity`, `ma_cost=ma_cost_per_unit×quantity`, `cost=cost_per_unit×quantity`, `mainmaterialcode` → `groupBy(groupBy+",mainmaterialcode", sum+",st_cost,ma_cost,cost")`
  ```sql
  SELECT a.code, if(b.mainmaterialcode is null or b.mainmaterialcode='', a.code, b.mainmaterialcode) mainmaterialcode
  FROM materialmaterial a left join materialsubgroupmaterialsubgroup b on a.materialsubgroupid=b.id [MF b] WHERE a.code=:mat [MF a]
  -- CONSIGN_SETTLEMENT_BY <> 'materialsubGroup' → ใช้ materialgroupmaterialgroup (a.materialgroupid) แทน
  ```
- **system parameter**: `CONSIGN_SETTLEMENT_BY` (`CREATE_STX_BY_MATERIALITEM` อ่านแต่ไม่ใช้)

### `CoreFunction.orderItemByKeyFlowrefdocno(ms)`
- **เรียกจาก**: 7 ไฟล์ — `predefinemapping/GEN_FI_P_orderMaterialItem.xml`, `GEN_FI_P_RV_orderMaterialItem.xml`, `QPTX_P_006_orderMaterialItem.xml`, `QPV_P_006_Initial_PV_orderMaterialItem.xml`, `QPV_P_012_Initial_PV_orderMatItem_From_PTX.xml`
- **ขั้นตอน**: clone แล้วเรียง `FLOW_REFDOCTYPE`, `IS_VAT`

## 23. ยอดค้างส่ง/ค้างรับของใบสั่ง (outstanding vs SO/PO)

### `CoreFunction.F16_01_CheckOutstandingByModels(Models ms, txno, txtype)` (+ `F16_01_CheckOutstanding`)
- **จุดประสงค์**: กันรับ/ส่งเกินคงค้างของใบสั่งซื้อ/ขาย (ไม่มี tolerance)
- **เรียกจาก**: 2 ไฟล์ — `businessprocess/GEN_PC_005.xml`, `businessprocess/GEN_SD_002_Outbound.xml` (เปิดด้วย `$VG GEN_PC_005_Check_Outstanding`='Y'; XML ตรวจ `flow_refdoctype` ร่วม)
- **ขั้นตอน**:
  1. ต่อแถว: `qty_base = F15_01_convertUnit(quantity, order_unitCode → base)`
  2. ```sql
     SELECT b.quantity, b.order_unitCode, b.delivery_unit
     FROM saleordersaleorder a, saleordersaleordermaterialitem b   -- txtype='SO'; อื่น: popo a, popomaterialitem b (b.poid)
     WHERE a.id=b.saleorderid AND a.txno=:flow_refdocno AND b.materialcode=? AND b.detailorderno=:flow_refdetailorderno
     ```
     `outstanding = convertUnit(b.quantity → base) − b.delivery_unit`
  3. `qty_base > outstanding` → `false`
- **edge case**: ไม่พบแถวต้นทาง → 0 → ไม่ผ่าน; txtype ที่ไม่ใช่ SO = PO; เทียบ double ไม่ปัด

## 24. ยอดค้าง/ยอดจองสำหรับหน้าจอสต็อก (outstanding summary, POS)
ตารางสรุปยอดค้างรับ/ค้างส่ง/รอ post ราย material × storagelocation ที่หน้าจอใช้คำนวณยอดพร้อมขาย

### `MMFunction.getOutstandingConfig()` + `updateOutstanding_summary()` (synchronized)
- **เรียกจาก**: JSP 6 จุด (ไม่มีใน XML)
- **config**: ตาราง `outstandingconfig` (doctype `Saleorder`/`Po`/`Transferstock`, movementtypecode, status, side, `do_outstanding='Y'`) → map ต่อ doctype ของรายการ movement, status, side (+1/−1)
- **สูตร**:
  - SO: `(IF(handling_quantity=0, quantity, handling_quantity) − DELIVERY_UNIT) × side` จาก `saleordersaleorder` + materialitem, storagelocation ของ **บรรทัด**
  - PO: สูตรเดียวกันจาก `popo` + `popomaterialitem`, storagelocation ของ **หัว**
  - TSO: `IF(handling_quantity=0, quantity, handling_quantity) × side`, storagelocation = `from_storagelocationid` ถ้า side=1 ไม่งั้น `to_storagelocationid`; ถ้า `USE_TSO_ALLOCATE_INVEN_STOCK='N'` ตัดใบที่ `external_refdoctype='transferbyO2O'`
  - กรอง `movementtypecode IN (…)` และ `status IN (…)` ตาม config
- **ตารางที่เขียน**: `truncate` แล้ว `insert … SUM(qty) GROUP BY materialid, storagelocationid` ลง `outstanding_so_summary`, `outstanding_po_summary`, `outstanding_tso_summary`, และ `outstanding_summary` (รวมทุกชนิด)
- **edge**: TSO ไม่หักจำนวนที่ส่งแล้ว (ไม่มี `− DELIVERY_UNIT`)

### `MMFunction.updateBeforepost_pos_summary()` / `updatePOSOB_Stockstatus($F, obTxNo)`
- `updateBeforepost_pos_summary` (JSP 6 จุด): `truncate beforepost_pos_summary` → insert `SUM(b.QUANTITY)` ของ `posoutbounddeliveryposoutbounddelivery`/`…materialitem` ที่ `status NOT IN ('cancel','','dummyDraft') AND STATUS_STOCK<>'Y'` group by material, storagelocation (ยอดขาย POS ที่ยังไม่ตัดสต็อก)
- `updatePOSOB_Stockstatus` (EJB, 2 ไฟล์ `API_SD_003_OUB2.xml`, `_NEW`): ตั้ง `posoutbounddelivery…STATUS_STOCK='Y'` ให้ใบ POS ที่ OB → GI สำเร็จแล้ว (บรรทัด GI status `'3'`)

## 25. รวมใบส่งของ/ใบแจ้งหนี้เป็นเอกสารปลายทาง (OB→AR, AR→STX)
สร้างเอกสารปลายทางจาก "เอกสารรวมรายการ" ที่มี `DocumentItem` (แต่ละแถวอ้าง `flow_refdocno|flow_refdoctype|flow_refdetailorderno`) โดยรวมกลุ่มตามธงที่ผู้ใช้เลือกบนเอกสารรวมรายการ

### `MappingFunction.mappingOB_LIST_TO_AR($F, aMD)`
- **จุดประสงค์**: รวมรายการจาก OB/OB5 หลายใบเป็น AR หลายใบตาม key ที่เลือก
- **เรียกจาก**: 5 ไฟล์ — `predefinemapping/F_32_02_15_Create_AR_By_OB_List.xml`, `F_32_02_15_Create_AR4_By_OB_List.xml`, `F_32_02_15_Create_AR5_By_OB5_List.xml`, `F_32_02_16_Create_AR5_By_OB5_List.xml`, `predefineaction/Untitled4.txt`
- **อินพุต**: `aMD.flow_refdoctype` (`OB` หรือ `OB5`), ธง `extra_check1..6`, `extra_check_value`, `DocumentItem`
- **ขั้นตอน**:
  1. key กลุ่ม = ต่อกันตามธง: check1→`h_storagelocationCode`, check2→`materialGroupCode`, check3→`discount_value`, check4→`reference_price`, check5→`discount_reference`, check6→`h_txType`, **บังคับ** `h_txNo` เสมอ, + ชื่อฟิลด์ใน `extra_check_value`
  2. ต่อ OB ใน DocumentItem: ดึง **ทุกบรรทัด** `MaterialItem` (ไม่กรองตาม DocumentItem — `hmKey` ถูกสร้างแต่ไม่ใช้) และ `ReferenceTaxInvoiceItem`; เติม `materialGroupCode`, `h_txNo`, `h_txType`, `h_movementtypeCode`, `h_storagelocationCode` (= `storagelocationtoCode` ถ้า OB, = `storagelocationCode` ถ้า OB5)
  3. กลุ่มใหม่ = copy หัว OB (ตัด MaterialItem) + `ToarmaterialItem`, `ToarrefTaxInvoiceItem`
  4. ต่อกลุ่ม `setCalculateARModel`: `tax_netamount_before_vat = Σ netamount_before_vat`, `tax_vat_amount = Σ vat_amount`, `tax_netamount_after_vat = Σ netamount_after_vat` ของ `ToarmaterialItem`; `deposit_* = 0`; `netamount_* = tax_* − deposit_*` (ไม่ปัด)
  5. ถ้า txType = `OB5` เรียก `setCalculateOldARModel` (ว่างเปล่า — ไม่ทำอะไร)
- **edge case**: เพราะ `h_txNo` อยู่ใน key เสมอ จึงได้ AR อย่างน้อย 1 ใบต่อ OB; ReferenceTaxInvoiceItem ที่ key ไม่ตรงกลุ่มใดจะ NullPointerException; ลำดับกลุ่มขึ้นกับ HashMap (ไม่คงที่)

### `MappingFunction.mappingAR_LIST_TO_STX($F, aMD)`
- **จุดประสงค์**: รวมรายการอ้างอิงของ AR หลายใบเป็นใบกำกับภาษีขาย (STX)
- **เรียกจาก**: 2 ไฟล์ — `predefinemapping/F_32_02_13_Create_STX_By_AR_List.xml`, `predefineaction/Untitled4.txt`
- **อินพุต**: `external_refdoctype` (ชื่อฟิลด์หัว AR ที่ใช้เป็น outlet/storage), ธง `extra_check1..6`, `extra_check_value`, `DocumentItem`
- **ขั้นตอน**:
  1. key กลุ่ม: check1→`h_outlet_or_storageCode`, check2→`materialGroupCode`, check3→`discount_value`, check4→`reference_price`, check5→`discount_reference`, check6→`h_txType`, + `extra_check_value` (ไม่บังคับ `h_txNo` → AR หลายใบรวมเป็น STX เดียวได้)
  2. ต่อ AR: เอาเฉพาะ `ReferenceItem` ที่ `AR.txNo|txType|detailOrderNo` ตรงกับ DocumentItem
  3. กลุ่มใหม่ = copy หัว AR ตัวแรกของกลุ่ม (ตัด MaterialItem/ReferenceItem) + `TostxmaterialItem`
  4. `setCalculateSTXModel` = สูตรรวมยอดเดียวกับ `setCalculateARModel` บน `TostxmaterialItem`
  5. ถ้าหัวเป็น `AR5` → `setCalculateOldSTXModel`: วน AR ที่อยู่ในกลุ่ม → `ReferenceTaxInvoiceItem.flow_refdocno` (STX เดิม, นับครั้งเดียวต่อ STX) → `old_before_vat = Σ STX.netamount_before_vat`; `before_vat = old_before_vat − netamount_before_vat(ใหม่)` (ใช้เป็นมูลค่าก่อน/ผลต่างในใบลดหนี้)
- **ตาราง**: ไม่มี SQL ตรง (อ่านผ่าน Facade `ArFacade`, `MaterialFacade`, `SalestaxinvoiceFacade`)
- **edge case**: หัวที่ copy มาจาก AR ใบแรกที่เจอในกลุ่ม — ฟิลด์หัวอื่นของ AR ใบต่อไปหาย

## 26. ใบส่งคืน/ลดหนี้ OB5 อ้างอิงใบกำกับภาษีขาย (STX → OB5 credit-note split)
OB5 รับคืนสินค้า (movement `OB-06*` / `OB-07*`) ค้นใบกำกับภาษีขาย (STX) ที่ยังลดหนี้ได้ แล้ว **แตกแถวสินค้า OB5 ตามแถว STX** คำนวณราคา/ส่วนลด/VAT ตาม STX และสร้าง `ReferenceTaxInvoiceItem`
ตัวที่ใช้จริงคือ `CoreFunction.*`; `findSTXforOB5.*` เป็นสำเนาเก่าไม่มีผู้เรียก (ต่างแค่ไม่มีตัวกรอง outlet และ `vat_value` ต้องมี `%`)

### `CoreFunction.setSTX_for_OB5($F, txNo)`
- **จุดประสงค์**: คืน Model `obitem` (แถวสินค้าใหม่) + `obref` (อ้างอิง STX)
- **เรียกจาก**: 2 ไฟล์ — `predefinemapping/GEN_SD_006_Update_getCN_newSTX.xml`, `predefinemapping/UPDATE_OB5_FOR_TSR2.xml` (`obref`→`ReferenceTaxInvoiceItem`, `obitem`→`MaterialItem`)
- **ขั้นตอน**:
  1. OB: `vat_type`, `txdate`, `vat_businesspartnerCode`, `outletCode`, `movementtypeCode`; MaterialItem groupBy `materialCode,storagelocationCode,batchnumberCode,serialnumberCode` (รวม quantity)
  2. ต่อรหัสสินค้า → `loadStx_for_ob5` สะสมลง `h_stx`; พบ → `loadrefstx`
  3. `obref` ไม่ว่าง → `obitem` = แถวที่แตก; ว่าง → แถว groupBy (แถวเดิมถูกยุบรวม)

### `CoreFunction.loadStx_for_ob5($F, bp, movement, materialList, h_stx, txDate, vattype, outletCode)`
- **จุดประสงค์**: ค้นแถว STX ที่ยังลดหนี้ได้ (Java — `setSTX_for_OB5`)
- **ขั้นตอน**:
  1. txtype ตั้งหนี้: OB-06/OB-06-1 → `AR3`; OB-07/OB-07-1 → `AR4`. ถ้าอยู่ใน `CREATE_STX_BY_MATERIALITEM` → จับคู่ตามกลุ่ม (`CONSIGN_SETTLEMENT_BY`=`materialgroup`) / กลุ่มย่อย (`materialsubGroup`) ผ่าน `MAINMATERIALID`; ไม่งั้นตามรหัสสินค้า
  2. movement STX: OB-06/OB-06-1 → `STX-01,STX-09,STX-11`; อื่น → `STX-02,STX-10,STX-12`
  ```sql
  SELECT ROUND(b.tax_netamount_after_vat-(b.cn_amount+b.reserve_amount+b.check_used_amount),5) balance,
         CASE WHEN b.settle_unit=0 THEN 1 WHEN b.settle_unit>0 AND b.quantity-b.settle_unit>0 THEN 2 ELSE 3 END f_order,
         a.txtype, a.txno, a.taxinvoice_txno, b.detailorderno, b.quantity, b.order_unitCode, b.price_per_unit,
         b.discount_value, b.vat_value, b.vat_rate, b.tax_netamount_*, b.st_/ma_cost_per_unit, b.cost_amount,
         (b.PREVIOUS_DISCOUNT_VALUE_PER_UNIT+b.EXTRA_DISCOUNT_PER_UNIT) previous_discount, ...
  FROM salestaxinvoicesalestaxinvoice a LEFT JOIN salestaxinvoicesalestaxinvoicematerialitem b ON a.id=b.salestaxinvoiceid
  LEFT JOIN movementtypemovementtype c ON c.code=:ob_movement   -- ว่าง → 'OB-06'
  LEFT JOIN movementtypemovementtypesettleruleitem d ON c.id=d.movementtypeid
  [กลุ่ม: JOIN materialmaterial cc/s + materialgroupmaterialgroup dd/sd ... AND sd.MAINMATERIALID=dd.MAINMATERIALID AND s.code IN (:list)]
  WHERE a.movementtypeCode IN (...) [AND a.outletCode=:outlet] AND a.vat_type=:ob_vat_type AND a.txdate<=:ob_txdate
    AND (b.check_used_amount+b.cn_amount+b.reserve_amount) < b.tax_netamount_after_vat AND cn_status=1
    AND a.status NOT IN ('new','wait2','activeTS','activeS','cancel') [AND a.taxinvoice_customerCode=:vat_bp]
    AND a.txtype=d.txtype_settle AND a.movementtypecode=d.movementtype_settlecode [AND b.materialcode IN (:list)]
  ORDER BY f_order, a.txno, b.detailorderno, a.id
  ```
  → ใช้ใบที่ยังไม่เคยลดก่อน แล้วใบที่ลดไปบางส่วน
- **system parameter**: `CREATE_STX_BY_MATERIALITEM` (txtype คั่น `,`), `CONSIGN_SETTLEMENT_BY`, `LOAD_STX_FILTER_BY_OUTLET` (Y = กรอง outlet เดียวกับ OB)
- **edge case**: โหมดกลุ่มเก็บ key = รหัสสินค้าแถว STX แต่ `loadrefstx` ค้นด้วยรหัสสินค้าหลัก (`getMainMaterialCode`) → จับคู่ได้เฉพาะแถว STX ที่เป็นรหัสหลัก (ไม่ชัดจากโค้ดว่าตั้งใจ); การกันซ้ำ `key_hm` หลวม → แถว STX ซ้ำได้

### `CoreFunction.loadrefstx(obMS, h_stx, obMS_stx, movement)`
- **จุดประสงค์**: แตกแถว OB ตาม STX และคำนวณยอดใหม่ (Java — `setSTX_for_OB5`)
- **ขั้นตอน** ต่อแถว OB (คงเหลือ = quantity) วนแถว STX จนหมด:
  1. ```
     priceper = round5(tax_netamount_after_vat / quantitySTX)
     used_qty = (round5(after_vat − balance) = 0) ? 0 : ceil(round5(after_vat − balance) / priceper)
     check_for_cn_qty = quantitySTX − used_qty        -- ต้อง ≥1 และหน่วย OB = หน่วย STX
     qty = min(คงเหลือ OB, check_for_cn_qty)
     ```
  2. แถวใหม่ (clone, `detailorderno` 100, 200, … ทั้งเอกสาร):
     ```
     amount1  = price_per_unit(STX) × qty
     ส่วนลด    = บาท: ค่าบาท (qty<quantitySTX → ×qty/quantitySTX และแทน discount_value ด้วยบาทที่เฉลี่ย) | %: pct×0.01×qty×price
     prevdisc = previous_discount × quantitySTX (qty<quantitySTX → ×qty/quantitySTX)
     base = amount1 − ส่วนลด − prevdisc ; rate จาก vat_value (ว่าง → "<vat_rate>%")
     COMPANY_VAT_TYPE=1: before = vat บาท ? base−vatบาท : base×100/(100+rate) ; vat = vat บาท ? vatบาท : base×rate/(100+rate)
     COMPANY_VAT_TYPE=0: before = base ; vat = 0
     อื่น:                before = base ; vat = vat บาท ? vatบาท : base×rate×0.01
     after = before + vat   (ไม่ปัดเศษ)
     ```
     ตั้ง `price_per_unit`, `discount_value`, `quantity`, `amount`, `discount_amount`, `extra_discount_amount`=0, `prevoius_discount_amount` (สะกดตาม source)=prevdisc, `previous_discount_value_per_unit` = prevdisc **ก่อนเฉลี่ย**/qty, net/vat, `handling_quantity` = `F15_01_convertUnit(qty, หน่วย OB→base)`, batch/serial/ราคาอ้างอิงจาก STX, `ref_orderkey` = detailorderno ใหม่
  3. แถว `ReferenceTaxInvoiceItem`: `flow_refdoctype/no`=STX, `refdetailorderno`, `quantity`=quantitySTX, ยอดเต็มแถว STX, `cn_balance`=balance, ต้นทุน `st_/ma_cost_per_unit`/`cost_amount`, `settlement_status`=1, `ref_orderkey`; `cn_used_amount` = after≥balance ? balance (`cn_used_status` "0") : after ("1"); `cn_qty` = qty≥check_for_cn_qty ? check_for_cn_qty ("0") : qty ("1")
  4. จำนวน OB ที่ไม่มี STX รองรับ → แถว clone ด้วย quantity คงเหลือ (**ยอดเงินไม่คำนวณใหม่**)
  5. แทน MaterialItem ทั้งหมดด้วยแถวที่แตก
- **system parameter**: `COMPANY_VAT_TYPE` (0/1/อื่น), `CONSIGN_SETTLEMENT_BY`, `CREATE_STX_BY_MATERIALITEM`

### `CoreFunction.setCalculateOld_beforeSTXModel(String stxST, $F)`
- **จุดประสงค์**: รวม `netamount_before_vat` ของ STX เดิมที่ใบลด/เพิ่มหนี้ AR อ้าง
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_PC_Create_STX_BY_AR.xml`
- **ขั้นตอน**: แยก `stxST` ด้วย `|` เป็นเลข AR → `ReferenceTaxInvoiceItem.flow_refdocno` → Σ `netamount_before_vat` ของ STX ไม่ซ้ำ; mapping: `old_before_vat` = ผลนี้ (AR5/AR6), `before_vat` = AR5: old − (`arap_netamount_before_vat` − `deposit_before_vat`), AR6: old + (…)

## 27. ตรวจเงื่อนไขยืนยัน OB5 / TSR / CN (OB5 confirm checks)

### `CoreFunction.check_condition_for_ob5($F, txNo)` → `CheckFunction.checkSTXforOB5`
- **จุดประสงค์**: OB5 ยืนยันได้เมื่อแถวสินค้าถูกครอบด้วยใบกำกับอ้างอิงครบ (wrapper คืน "true" เมื่อผล = "")
- **เรียกจาก**: 3 ไฟล์ — `businessprocess/GEN_SD_006.xml`, `businessprocess/API_SD_006_OB5.xml`, `businessprocess/API_SD_006_OB5_NEW.xml`
- **ขั้นตอน**:
  1. ไม่มี `ReferenceTaxInvoiceItem` → `/*er-fi-ap-008*/`
  2. MaterialItem groupBy `ref_orderkey,materialCode,discount_value` (ไม่ระบุฟิลด์รวม — ไม่ชัดจากโค้ดว่ายอดรวมหรือแถวแรก)
  3. จับคู่แถวอ้างอิง `ref_orderkey` เดียวกัน; ส่วนลด `%`/บาท (ว่าง = 0); อ้างอิงเป็นบาทและ qty ต่างกัน → เฉลี่ย `/refQty×matQty`. ส่วนลดตรง → เหลือจำนวน = `quantity − cn_qty`, เหลือเงิน = `round5(netamount_after_vat) − round5(cn_balance)`; ไม่ตรง → flag ส่วนลด; ไม่มีคู่ → เหลือทั้งหมด
  4. error (แถวหลังทับแถวก่อน; ในแถว ส่วนลด > เงิน > จำนวน): `/*er-gen-sd-006-04*/` จำนวน, `-05` เงิน, `-11` ส่วนลด (+ `@@ERROR_INFO@@` ตาราง HTML)
  5. สินค้าที่ไม่มีในแถวอ้างอิงเลย → `/*er-fi-ap-015*/`
  6. `OB5_MOV_NOT_CN` มี `'<movement>'` → คืน "" (ข้ามทั้งหมด)
- **system parameter**: `OB5_MOV_NOT_CN` — movement (ครอบ `'..'`) ที่ไม่ต้องอ้างใบกำกับ

### `CoreFunction.checkCN_condition_OB5($F, obTxNo, txtype, checkReserve)`
- **จุดประสงค์**: กันลดหนี้เกินยอดคงเหลือ หรืออ้างใบที่ยกเลิก
- **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_SD_006.xml` (`"OB5","edit"`)
- **ขั้นตอน**: ต่อแถว `ReferenceTaxInvoiceItem`: `SELECT A.status, B.reserve_amount, B.check_used_amount, B.cn_amount, B.tax_netamount_after_vat FROM <d><d> A LEFT JOIN <d><d>materialitem B ON A.id=B.<d>id WHERE A.txno=:flow_refdocno AND B.detailorderno=:refdetailorderno` (`<d>` = `purchasetaxinvoice` ถ้า IB5/AP5 ไม่งั้น `salestaxinvoice`); `balance = after_vat − (check_used + cn + reserve)` ("new") หรือ `+ cn_used_amount` ของแถวนี้ (edit); `round2(balance) < round2(cn_used_amount)` หรือ status `cancel` → "false"

### `CheckFunction.checkTSRforOB5($F, txNo, checkDC)` (+ `checkTSRrelateOB5`)
- **จุดประสงค์**: OB5 จากใบขอโอน `TSR2` ต้องจำนวนตรงและหัวเอกสารสอดคล้อง
- **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_SD_006.xml` (`checkDC=false`, ต้องได้ "")
- **ขั้นตอน**: ไม่มี MaterialItem → `/*er-fi-ap-008*/`; เฉพาะ `flow_refdoctype`=TSR2: เทียบสองทางต่อสินค้า TSR.quantity vs OB (groupBy `materialCode`) ต่าง/หาย → `/*er-gen-sd-006-06*/` (checkDC=true → คืนรหัสสินค้าคั่น `,`); ผ่านแล้วตรวจหัว: `branchCode` `-09`, `outletCode` `-08`, คลังต้นทาง (`STORAGELOCATION_FROMCODE` vs `STORAGELOCATIONCODE`) `-07`, ปลายทาง `-07-1`, OB txdate < TSR txdate (เทียบ string) `-10` — ข้อหลังทับ

### `CoreFunction.check_discountvalue_for_ob($F, txNo)`
- **จุดประสงค์**: OB movement `OB-04`/`OB-05` ทุกแถวต้องมี `discount_value` (ว่าง → "false")
- **เรียกจาก**: 1 ไฟล์ — `businessprocess/GEN_SD_002_Outbound.xml` (flow TSR2 และ `$VG GEN_SD_002_OUTBOUND_AUTO_TSR`='N')

## 28. SD support — สถานะ import / แก้ไขหลังส่งอนุมัติ

### `SDFunction.updateImportstatusSaleOrderByOB` / `updateImportstatusPOSIBByPOSIB5(refdocno, status)`
- **จุดประสงค์**: undo ใบส่งของ/ใบคืน POS → รีเซ็ต `import_status` ของเอกสารต้นทาง (คืน true ถ้ามีแถวถูกแก้)
- **เรียกจาก**: `predefinemapping/undo_SaleOrder_importstatus.xml`, `predefinemapping/Undo_POSIB_importstatus.xml`
- **ขั้นตอน**: `UPDATE saleordersaleorder a JOIN outbounddeliveryoutbounddelivery b ON a.txno=b.flow_refdocno SET a.import_status=? WHERE b.txno=?` (POS: `posinbounddeliveryposinbounddelivery` join ตัวเอง)

### `sd.ActionList.changeStateToEditAfterSendApprove($F, docTxNo, docTxType)`
- **จุดประสงค์**: เอกสาร Quick ถูกแก้หลังส่งอนุมัติ → `UPDATE <t> SET user_define_status='n' WHERE txno=?`
- **เรียกจาก**: 2 ไฟล์ — `predefineaction/QUICK_M_001_UpdateAfterEditApprove.xml` (+stringlist)
- **ขั้นตอน**: QQT `quotationquickquotationquick`, QSO `saleordersaleorder`, QAR `arar`, QSTX `salestaxinvoicesalestaxinvoice`, QRV `rvrv`, QGI `gigi`, QPR `prpr`, QPO `popo`, QAP `apap`, QPTX `purchasetaxinvoicepurchasetaxinvoice`, QPV `pvpv`, QGR `grgr` (อื่น → ชื่อตารางว่าง SQL error)

### `sd.ActionList.changeStateFlowrefOB*` / `mm.ActionList`
- `changeStateFlowrefOBAfterCreate/AfterCreateUndo/Confirm` — ไม่พบใน workflow XML (มีแค่ wrapper ใน `PluginControllerFacadeEJB`): เปลี่ยนสถานะ SO ต้นทางตาม flow `getWFBPFlowValue("GEN_SD_001","confirmSO",…)` (`active1/2/4`), Σ`MaterialItem.status`, Σ`PaymentItem.arap_status`, Σ`delivery_unit` → สถานะเช่น `active2P`, `successAR2P`, `active4P`, `active1P`, `successAR1P`, `successOB`, `success` (SO ที่ `refDocNo` มี `LD:M00` → `success` ตอน confirm)
- `mm.ActionList` — คลาสว่าง ไม่มีตรรกะ

## 29. แตกชุดสินค้า (package) ในใบสั่งขาย — ไม่ถูกเรียก
`PCFunction.distributeSOMaterialPackageToMaterialItem` / `…2` / `…3` — ไม่พบผู้เรียกใน workflow 233 และ Java; สูตรอ้างอิง: ส่วนประกอบจาก `MaterialFacade.SOBomItem`, ราคาจาก `F02_02_getPriceConditionData` (`tag_price` แล้ว `price_per_unit`, ปัด 2); v1 = 1 บรรทัดต่อส่วนประกอบ `amount = price × qty` (VAT 0 เสมอเพราะไม่ตั้ง vat_rate); v2/v3 = `diff = Σ(qty × price) − ราคาชุด` (v2 ใช้ `netamount_after_vat` ของชุด ตัด diff<0 เป็น 0; v3 ใช้ `netamount_after_vat + extra_discount_amount`) แตก 1 บรรทัดต่อชิ้น ส่วนลดต่อชิ้น `diff × price / Σ` (v3 ปัด 2 ชิ้นสุดท้ายรับเศษ), VAT ตาม `VAT_RATE` ของกลุ่มวัสดุ; v3 ปิดท้าย `CalculateFunction.calculateAndSetItemStandard`

## 30. ต้นทุนวัตถุดิบร้านอาหาร (restaurant raw material costing)
คิดต้นทุนวัตถุดิบที่ใช้ไปต่อเดือนจากยอดยกมา+รับ−คงเหลือตรวจนับ แล้วกระจายไปยังเมนูที่ขาย

### `MMFunction.calculateCostRawMat(processyear, processmonth, storagelocationCode)`
- **เรียกจาก**: JSP `acewebservice/inventoryprocess/calculation_cost_resturant.jsp` (ไม่มีใน XML)
- **ขั้นตอน** (ตารางทำงาน `calculation_rawmat`, `calculation_rawmat_receive`, `calculation_rawmat_open`, `calculation_rawmat_count`, `rawmat_use_unit`):
  1. วัตถุดิบ = material type code `SMT02`
  2. ยกมา: `open_unit = open_qty`, `open_cost_per_unit = open_amount / open_qty` จาก `poststockcompanypoststockcompanysummary` ของเดือน
  3. รับ: จาก `grgr` สถานะ success ในเดือน — `quantity` บวกเมื่อ `moving_type` ∈ {receive, trans_in, trans_in_consign} ลบเมื่อ ∈ {trans_out, trans_out_consign}; ต้นทุนต่อหน่วยรับ = มูลค่า/จำนวน (ตามสูตร IF ใน SQL)
  4. `total_receive_unit = receive_unit + open_receive_unit`; `total_receive_cost_per_unit = (receive_unit×receive_cost + open_unit×open_cost) / total` (0 ถ้า total=0)
  5. คงเหลือ: ใบตรวจนับ `countstockdatacountstockdata` status `active`, `MOVEMENTTYPECODE='CST-02'` ล่าสุด → `balance_unit`
  6. `use_unit = total_receive_unit − balance_unit`; `use_cost_per_unit = balance_cost_per_unit = total_receive_cost_per_unit`

### `MMFunction.calculateFG_To_RawMat(...)`
- **เรียกจาก**: JSP เดียวกัน
- **ขั้นตอน**: เมนู (FG, material type `SMT03`) ที่ขายผ่าน OB movement `OB-03` สถานะ success (`ext_str2` = รหัส WIP/สูตร); สูตรจาก `workinprocesslistworkinprocesslistmateriallistitem` → ปริมาณตามแผน = `base_quantity × qty_ขาย × ratio`; จัดสรรการใช้จริง `actualUse = unit / ΣplanUse × ΣactualUse` (ตารางทำงาน `calculation_fg_sell`, `calculation_plan_sell_qty`, `calculation_actual_sell_qty`, `fg_use_amount`) — ไม่ได้ไล่ทุกขั้นของ SQL แบ่งสัดส่วนเศษ (ไม่ชัดจากโค้ดในส่วนปัดเศษ)

## 31. ดอกเบี้ยค้างรับขายฝากทอง (consignment interest)
คำนวณดอกเบี้ยค้างและค่าชดเชยเกินกำหนดของสัญญาขายฝาก (POS inbound) ณ วันนี้

### `MMFunction.calculateConsignOutStandingInterestByTxno(txno)` → `calculateConsignOutStandingInterest(...)`
- **เรียกจาก**: JSP 2 จุด (ไม่มีใน XML)
- **อินพุต**: `POSINBOUNDDELIVERYPOSINBOUNDDELIVERY` (txno): netamount_before_vat, interrest_rate, interest_discount, START/END_DEPOSIT_DATE, interest (ดอกเบี้ยทั้งสัญญา), c_month (จำนวนเดือนสัญญา), `pay_amount = interest_payamount + installment_discount + interest_discount_close`, `cal_fraction AS ib_cal_fraction`; วันคำนวณ = `CURDATE()`
- **config**: `consignmentgoldconfigconsignmentgoldconfig` แถว `EFFECTIVEDATE <= วันคำนวณ` ล่าสุด → CAL_FRACTION, interest_min, grace_period (ไม่พบ config → NullPointerException)
- **ขั้นตอน** (เส้นทางจาก ByTxno ส่ง `cal_fraction = 0`, `old_rate = rate` เสมอ; ค่า CAL_FRACTION ของ config ใช้เมื่อผู้เรียกส่ง −1):
  1. `interest = max(interest − interest_discount, interest_min)`
  2. `perMonth = interest / c_month`, `perDay = perMonth / 30`
  3. `months` = จำนวนเดือนเต็มจากวันเริ่มถึงวันคำนวณ (ลด 1 ถ้าวันที่ของเดือน < วันเริ่ม) จำกัดไม่เกินเดือนสัญญา
  4. ส่วนเดือนปัจจุบัน ตามจำนวนวันของเดือนวันคำนวณ: 28/29 วัน → ครบเดือนถ้า diffDays = 28/29 ไม่งั้น `perDay × diffDaysCal`; 31 วัน → ครบเดือนถ้า diffDays ∈ {30,31} ไม่งั้น `perDay × diffDaysCal`; **เดือน 30 วันไม่มีกิ่ง → outstanding_interest = 0** (บั๊ก); `outstanding = perMonth × months + ส่วนนั้น` (× rate/old_rate = 1)
  5. ค่าชดเชยเกินกำหนด (ถ้าวันคำนวณ > วันครบ): เดือนสัญญา < 1 → 0; `ib_cal_fraction = 0` → `interest × วันเกิน / วันทั้งสัญญา`; ไม่งั้น `เดือนเต็มที่เกิน × perMonth` + เศษเดือน (ถ้าเกินไม่ครบเดือน): 1 → ¼ เดือน, 2 → ½, 3 → ¾, 4 → 1 เดือน, 5 → ไม่บวก — ชุดนี้ถูกคำนวณซ้ำหลังทุกกิ่งด้วย "เดือนจากวันเริ่มถึงวันคำนวณ" และเขียนทับค่าแรก
  6. หักชำระ: `outstanding = max(outstanding − pay_amount, 0)`; ส่วนชำระที่เกินดอกเบี้ยหักจาก compensationLate (ไม่ต่ำกว่า 0)
  7. คืน `Math.round` ของทั้งสองค่า (+ ค่าไม่ปัด); ByTxno คืนผลรวม
- **วันต่าง ๆ**: `ms / 86400000 % 365` (ตัดรอบที่ 365 วัน — สัญญาเกิน 1 ปีคำนวณผิด); cal_fraction 1 ไม่ได้กำหนดค่าใด (ได้ 0); 2 → วนเดือนละ `interest/c_month` เดือนสุดท้าย × `diffDays/31`; 3 → `interest × วันผ่าน/วันทั้งสัญญา`
- getter config (`checkConsignAllConfig*`, `checkConsignCalFractionConfig*`, `checkConsignInterestMinConfig*`, `checkConsignGracePeriodConfig*`) อ่านตารางเดียวกัน

## 32. PMS (โครงการ)

### `PMSFunction.findEnddate(wf, startDate, manhour, holidayCode, employeeCode)`
- **จุดประสงค์**: หาวันเริ่ม/วันสิ้นสุดงานจากชั่วโมงงาน ข้ามเสาร์-อาทิตย์และวันหยุด
- **เรียกจาก**: 1 ไฟล์ (4 จุด) — `predefinemapping/GEN_PMS_008_adjustTestTask_afterFinish.xml`
- **ขั้นตอน**:
  1. วันหยุด: `select d.holidaydate from holidaygroupholidaygroup b, holidayyearholidayyear c, holidayyearholidayyearholidayitem d where b.id=c.holidaygroupid and c.id=d.holidayyearid and c.calendaryear=YEAR(startDate) and d.holidaydate>=:startDate and b.code=:holidayCode order by d.holidaydate`
  2. ระบุ holidayCode แต่ไม่พบวันหยุด → คืนโมเดลว่าง
  3. `วัน = ceil(manhour / 8)`; เริ่มนับจาก `startDate + 1`
  4. ถ้า วัน = 1 → start = end = startDate+1 (ไม่เช็ควันหยุด/สุดสัปดาห์)
  5. ไม่งั้นเดินทีละวัน ข้ามเสาร์/อาทิตย์ และข้ามวันที่ตรงกับ **วันหยุดแถวแรกของผลลัพธ์เท่านั้น** (โค้ด decompile เป็น `if (i < size)` ไม่ใช่ loop) จนนับครบ; `startDate` = วันทำงานแรก, `endDate` = วันทำงานสุดท้าย
- **edge case**: manhour = 0 → endDate = วันปัจจุบัน; `employeeCode` ไม่ถูกใช้; วันหยุดข้ามปีไม่ถูกโหลด

### `PMSFunction.updatePercentProgress(wf, projecttaskCode)`
- **จุดประสงค์**: รวม % ความคืบหน้าจาก task → task group → milestone → project
- **เรียกจาก**: 1 ไฟล์ — `predefinemapping/GEN_PMS_010_Update_PercentProgress.xml`
- **ขั้นตอน**: หา `ref_projectid` ของ task แล้วเฉลี่ยเลขคณิต `sum(percent_progress)/count(*)` (release เท่านั้น) ทีละชั้น: TASK_CATEGORY 2 → UPDATE task group (cat 3, id=`UNDER_TASKGROUPID`) → cat 3 → UPDATE milestone (cat 1, id=`UNDER_MILESTONEID`) → cat 1 → `UPDATE projectproject.percent_progress`
- **ตาราง**: อ่าน/เขียน `projecttaskprojecttask`, เขียน `projectproject`
- **edge case**: เฉลี่ยไม่ถ่วงน้ำหนัก; task ที่ไม่มี group (`UNDER_TASKGROUPID=0`) ไม่ถูกนับขึ้นไป; error ถูกกลืน

## 33. O2O / คำสั่งซื้อออนไลน์ (MSCalculateFunction)
txtype `NSO`/`NOB` ของฐาน O2O · **ไม่พบผู้เรียกใน workflow XML, Java หรือ JSP ของ red.war** จึงสรุปย่อ

### `MSCalculateFunction.calculateItemProcessO2O` / `…O2OMD` / `CALCULATE_ADJUST_VAT_O2O` / `calculateItemProcessO2O_penalty`
- ถือ vat_type=1, round 5; ต่อแถว `after = qty×price − discount − extra`, `vat_base = max(0, qty×price − discount − association_redemption_price)`, `vat = vat_base×r/(100+r)`, `before = after − vat`
- ส่วนลดแบ่ง `by_owner = ส่วนลด × promotion.ratio_expense/100`, `by_shop` = ที่เหลือ; ไม่ใช่ NSO → prorate ส่วนลดค่าส่งด้วย `Σafter แถว / after หัว`
- NSO: `service_fee` = ค่าธรรมเนียมช่องทางชำระจาก `receivemethod` (`fee_type 'f'` คงที่ ไม่งั้น %) ของ Payment/Wallet/Gold item (รหัสจาก `wfsystemparameter` กลุ่ม `NSO`); `commission_fee = Σafter × company.commission_fee_rate/100`; `transaction_fee = after × transaction_fee_rate/100` ต่อแถว
- `CALCULATE_ADJUST_VAT_O2O`: ปรับ after หัว = Σ(amount − discount) กระจายส่วนต่างลง `adjust_after_vat`; `…_penalty`: คืนค่าคอมมิชชั่น/ธรรมเนียมตามสัดส่วนยอดคืน + ค่าปรับจาก HTTP API (`MS.HTTP_API_PENALTY`, `[internal host]`) ส่ง `weight_deduct = Σ material.weight` (ไม่คูณจำนวน); ผู้ยกเลิก `Customer` → `penalty_fee_customer` ไม่งั้น `penalty_fee_shop`

## 34. MS/O2O support (ระบบ NAP: NSO/NRV/NOB/NPV) — ไม่ถูกเรียกจาก workflow 233
`MSFunction` ทำงานกับตาราง `nap*` (`napsaleorder`, `naprv`, `napoutbounddelivery`, `napsalestaxinvoice`, `saleorder_invoice`, `onlineallocation`) และ datasource อื่น — ไม่พบใน workflow 233 (น่าจะเป็นของ deployment ระบบ MS อีกชุด) สรุปเฉพาะสูตร:
- `setNRVItem(so)`: NRV จาก `PaymentItem` ของ NSO หรือ 1 บรรทัดจากมัดจำ `napsaleorder.netamount_after_vat − pay_amount`; `vat = after × r/(100+r)` ปัด 5 (r = `NRV.vat_rate`), วัสดุ `NRV.deposit_materialCode`, `is_vat='Y'` เฉพาะ NSO-02
- `postSaleOrderInvoice`/`unPostSaleOrderInvoice`/`findSaleOrderInvoice`: บัญชีย่อยมัดจำต่อ SO-STX ใน `saleorder_invoice` (post = inc, unpost = แถวสลับ); ตัดใช้ FIFO จาก `sum(inc_amt−dec_amt)>0` เรียงตาม stx_txno
- `checkCondition_NOB`: false ถ้า NOB บรรทัดใด > `quantity − delivery_qty` ของ NSO; `setNPVItem`: `unpaid = after − pay_amount`
- `getNOBModelsByAllocation`: แยก allocation ตาม is_mto, `after = qty×price − discount − extra_discount`, `vat = vat_base × r/(100+r)`; MTO → คลัง `NOB.MTO_STORAGELOCATION`; `updateOutstandingNOB_summary` → `beforepost_online_summary` = Σ `quantity × side`
- `calculateStar`: ดาว = index ช่วงใน `starconfigratestaritem` ที่ครอบ `round(success/all×100)` หาร 2 (ไม่อยู่ช่วง = −0.5)
- สำเนา NAP ของเมธอด CoreFunction (`getMovementTypeRule`, `getSTXModels_RV`, `sumGroupByMainMaterial`, `generalProrateFIFO*`, `setCalculateOld_beforeSTXModel`) — workflow 233 เรียกรุ่น CoreFunction
- บั๊ก: `setFeeItemtoMaterialItem` หารจำนวนเต็ม `vat_rate/(100+vat_rate)` → VAT 0 เสมอ; `insertTransferToTemp` (ส่งออก TSO-02/SO-01/PO-01 ระหว่างบริษัทลง `temp_api_export_*`) เงื่อนไข error เป็นเท็จเสมอ, `mat_cost_per_unit` = 0
- system parameter: `NRV.deposit_materialCode`, `NRV.vat_rate`, `NOB.MTO_STORAGELOCATION`, `MS.HTTP_API_*` (`[internal host]`), `MS.API_KEY_FLOW_CHECK_STOCK` (`[REDACTED]`)

## 35. MRP / BOM / low-level code (pp-lib) — ไม่ถูกเรียก
`red.plugin.pp.stock.Stock` ไม่มีผู้เรียกที่ทำงานจริง (`CALLLOWLEVELCODE(` ไม่พบใน workflow; EJB `runMRP1` เป็น stub) — สูตรอ้างอิงย่อ: low-level code = ความลึก BOM มากสุด (`ppmaterialppmaterial`, `bombom`, `bombomstandardcomponentitem`); ตารางเวลาถอยหลัง `order_finish = requirement_date − GR_PROCESSING`, `order_start = order_finish − ACQUISITION_LEADTIME − PR_PROCESSING` (ผลิต: `CEILING(1600/ACQUISITION_LOTSIZE) × ACQUISITION_LEADTIME`, 1600 ตายตัว); ล็อต `LOT_FOR_LOT` / `FILL_TO_MAX_STOCK` (= `CPS_MAXIMUM_STOCK − (available + inventory)`) / `FIX_LOT` (`ceil(req/lotsize)` บรรทัด); เผื่อ scrap `req × BASE_QUANTITY/(BASE_QUANTITY − BASE_SCRAP)`; ระเบิด BOM `shortage × NETQUANTITY / BASE_QUANTITY`; ขาด = `max(0, qty − (available + inventory + reserveMRP − cps_safety_stock))` → สร้าง `Ppreq`/`Pcp`

## 36. ฟังก์ชันที่ workflow อ้างถึงแต่ไม่มี implementation
ค้นใน `jsrc` ทั้งหมดแล้วไม่พบเมธอดชื่อเหล่านี้ (ตรวจด้วย grep ชื่อเมธอดทั้ง repo decompiled) — ถ้า expression ถูกประเมินจริงจะ error ตอนรัน หรือ XML นั้นไม่ได้ถูกใช้
| ชื่อ | ถูกอ้างจาก |
|---|---|
| `F17_01_findProductMovingAverageCost` | map ใน `REDScriptExecutor` (คีย์เวิร์ด `F17_01_FINDPRODUCTMOVINGAVERAGECOST`) แต่ไม่มีเมธอดใน CoreFunction; 0 ไฟล์ XML |
| `F18_01_findProductStandardCost` | map ใน `REDScriptExecutor` (`F18_01_FINDPRODUCTSTANDARDCOST`); ไม่มีเมธอด; 0 ไฟล์ XML |
| `F16_01_checkStockWithBatchNumber` | map ใน `REDScriptExecutor` (`F16_01_CHECKSTOCKWITHBATCHNUMBER`); ไม่มีเมธอด; 0 ไฟล์ XML |
| `F02_02_getStandardPriceAndUnit` | `REDScriptExecutor` (`F02_02_GETSTANDARDPRICEANDUNIT`, 0 ไฟล์) + เรียกชื่อเต็ม 7 ไฟล์ (`lookupdocument/getIdeaPriceAndUnit_PO.xml`, `getIdeaPriceAndUnit_Saleorder.xml`, `getIdeaDiscountAndUnit_Saleorder.xml`, `_getIdeaPriceAndUnit_PO.xml` …) |
| `F17_06_GetMovingAverageCost` | 3 ไฟล์ (`predefinemapping/GEN_MM_Create_GR_BY_TSO.xml`, `GEN_MM_UPDATE_GI_MATERIALITEM_PRICE.xml`, `GEN_SD_UPDATE_OUTBOUNDDELIVERY.xml`) — มีแต่ตัว `…Company` / `…Storagelocation` |
| `F17_06_GetMovingAverageCost_new` | 1 ไฟล์ (`predefinemapping/Not_Used_F_17_08_Update_Outbound_Cost_GI.xml`) |
| `F18_01_checkConfigForMovingAverageStockvalueUpdate` | 3 ไฟล์ (`documentmapping/GrModel2MacostMovementModels.xml`, `_Credit.xml`, `_Debit.xml`) |
| `F17_02_checkConfigForStockUnitUpdate` | 2 ไฟล์ (`documentmapping/GrModel2PoststockMovementModels_Credit.xml`, `_Debit.xml`) |
- สำหรับระบบใหม่: เจตนาของชื่อเทียบได้กับ F17_06 Company/Storagelocation (MA), F18_07 (ST), F19_02/F17_02 (config) ตามลำดับ — เป็นการอนุมานจากชื่อ ไม่ใช่จากโค้ด

## 37. ภาคผนวก: เมธอดที่ข้าม
เมธอดในขอบเขตที่ไม่ได้อธิบายละเอียด พร้อมเหตุผล (dead code = ไม่พบผู้เรียกใน workflow XML 233 / Java / JSP ของ red.war ที่ค้น)

### สต็อก / ต้นทุน (MMFunction, CoreFunction F14–F19)
- `MMFunction.monthendStock` / `monthendStockStorage` / `monthendStockCompany` — ไม่มีผู้เรียก (สรุปไว้ในหัวข้อปิดงวด)
- `MMFunction.setActual_for_WIP`, `findCostGR35FromReference` — ไม่มีผู้เรียก
- `MMFunction.Update_Cost_IB_OB_SKU_From_GR_GI`, `Update_Cost_IB_OB_MAT_From_GR_GI` — private ไม่มีผู้เรียก; `update_cost_parentGR` (non-EJB) — สำเนาของ `update_cost_parent_GR_GI` ไม่มีผู้เรียก
- `MMFunction.F16_01_CheckStockMicroserviceByModel(s)`, `checkStockdetailByNameSpace`, `getStockCurrentByMaterial` (public wrapper) — ไม่มีผู้เรียกภายนอก
- `MMFunction.marcro_change_state_TSO_GR` — deprecated คืน true เสมอ
- `MMFunction.listPropertyByMat` / `listPropertyByMatgroup` — ไม่มีผู้เรียก (อ่าน property จาก `materialsubgroupcondition` → `materialmaterial_property` ไม่ใช่การคำนวณ)
- `MMFunction.sqlLoadpoststockpoststocksummary_serial` — สร้าง SQL รายงานยอดคงเหลือ (serial/ไม่ serial, ตัด goldfee) ใช้ใน JSP 3 จุด ไม่ใช่ตรรกะคำนวณ
- `MMFunction.checkMaterialGoldfee` — lookup บรรทัด assemble `detailorderno=100` ที่ `special_materialtype='goldfee'` และ stocktype `Normal Stock Item` (JSP 12 จุด) ไม่มีสูตร
- `MMFunction.loadWfdocconstrainByMovementtypeCode` — ตัวโหลด config (JSP 1 จุด)
- `MMFunction` loader/lock ภายใน (`loadTransactionHeader`, `loadGIHeader`, `loadAJHeaderForUpdate`, `loadPRCHeaderForUpdate`, `loadGroupedMaterialItems`, `loadGIGroupedMaterialItems`, `lockAJForPostStock`, `updateAJHeader`, `lookupDefaultDocumentCategory`, `findIdByCode`, `getFailingStockDetail`) — สรุปรวมในขั้นตอน confirm/cancel
- `MMFunction` infra (`querydata`, `querydata2`, `_getPoolDBConnection`, `ResultSet2Models`, `safeRollback`, `changeState`, `safeChangeState`, `getLock`, `clearMovingTypeCache`, `getSystemParameterGobal`, cache helper) — โครงสร้างพื้นฐาน
- `CoreFunction.getCostUnitByFieldBak`, `updateTSOfromGRGI`, `updateTSO`, `sumPricechangeHeader` (Σ quantity × (increase_per_unit + decrease_per_unit)), `check_GR_GI_quantity`, `check_GR_GI_cost`, `check_GR_GI_quantity_cost` — ไม่มีผู้เรียกใน XML
- `CoreFunction.F17_05_01_getMovingAveragePrice`, `F18_05_01_getStandardPrice` — อ่านคอลัมน์ที่ไม่มีในตาราง macost/stcost ตาม DAO (สรุปไว้แล้ว)
- `CoreFunction.stringListMovementGIGR_Adjust_SQL_In`, `F15_01_06_getBaseUnitCodeByUnitofmeasureCode`, `F15_01_07_getUnitofmeasureDimension` — helper (สรุปในหัวข้อแปลงหน่วย)
- `ACFunction.getPeriodEndReconcilationInfo` — กระทบยอดปิดงวดฝั่ง FI (อ่าน `macost*summary`) นอกขอบเขต
- `red.macost.*`, `red.macostcompany.*`, `red.stcost.*` DAO/EJB — CRUD ของตาราง macost/stcost (มีเพียง month end ที่สรุปไว้)

### ราคา / tolerance / แหล่งราคาซื้อ / คำนวณยอด (CoreFunction F02–F13, CalculateFunction, MSCalculateFunction)
- `CoreFunction.F02_02_04_loadConditiondataByCondition` (คืน `""` เสมอ), `F02_02_04_loadConditiondataValueItem`, `F02_02_04_loadConditiondataValueItemByConditiongroupCodeAndConditionmasterCode`, `F02_02_04_01_conditionList`, `F02_02_04_01_getStringSQLLoadConditiondata`, `F02_02_05_loadConditiontypeByConditiontypeCode` — dead code
- `CoreFunction.F02_02_01_*`, `F02_02_02_*`, `F02_02_03_*`, `F02_02_06_load*` (ยกเว้น RateValue), `loadconditiondataMaster`, `loadconditiondataFromPromotion` — loader ย่อย (SQL สรุปในหัวข้อหลัก)
- `CoreFunction.F03_checkFIToleranceCondition`, `F03_checkDeliveryToleranceCondition`, `F03_checkToleranceDeliveryByQuantity`, `F03_checkToleranceDeliveryByValue`, `F03_checkToleranceFIByValue`, private `F03_checkToleranceByCondition`, `F03_checkMoreMinTolerance`, `F03_checkLessMaxTolerance` — dead code
- `CoreFunction.F03_02_getCustomerPaymentToleranceCondition`, `F05_04_checkProhibitSourceList` (+ overload `F05_04_01_checkProhibitSourceList(Models,Models)`), `F06_02_getProcessVendorRecommend`, `F06_03_getVendorRecommendPrice`, `F09_03_getRemainQuantityReceivePO`, `F10_03_getRemainQuantityOpenPO` — ไม่มีผู้เรียก (สรุปสั้นแล้ว) · คีย์เวิร์ดตัวพิมพ์ใหญ่ F02–F13 ใน `REDScriptExecutor` ไม่ถูกใช้ใน workflow XML
- `CoreFunction.average` — dead (กรณียอดพอ ตั้ง previous=remain แทน previous+remain); `generalProrate` — alias ไม่มีผู้เรียก
- `CoreFunction.proRate` — ใช้ใน `getPTXModels` (ฝั่ง FI นอกส่วนนี้)
- `CalculateFunction.querydata`/`_getPoolDBConnection`/`closeStatement`/`closeConnection`, `MSCalculateFunction.executeQueryProcess` — infra
- `MSCalculateFunction.*` — ไม่พบผู้เรียกใน snapshot (สรุปย่อไว้แล้ว)

### Serial / OB5 / SD (SerialNumberFunction, findSTXforOB5, SDFunction, CheckFunction)
- `findSTXforOB5.*` — สำเนาเก่าของ CoreFunction (OB5) ไม่มีผู้เรียก
- `CoreFunction.check_ob5_to_confirm`, `checkInvoiceforCN_IB5OB5_AP5AR5`, `F16_01_CheckDeliveryUnit`, `F16_01_CheckOutstandingByModels(Models)` — ไม่มีผู้เรียก
- `CoreFunction`/`SerialNumberFunction.getOutletSTKCR` — ไม่มีผู้เรียก
- `CoreFunction` serial wrappers (`loadSerialprofileByMaterialCode`, `checkConfirm*_Serialnumber`, `updateSerialnumber`, `checkExistSerial*`) — delegate ล้วน ไม่มีผู้เรียก
- `SerialNumberFunction.checkSerialNumberRule`, `checkSerialExist`, `checkSerialExistByStorage`, `checkSerial_unpost(_h)`, `checkMovementSerialTSO`, `checkSerialOB_GI_post`, `serial_Status`, `checkConfirmIB/OB/OB5_Serialnumber`, `createUpdateSerialnumber` (private) — ไม่มีผู้เรียกที่ใช้งานจริง
- `SerialNumberFunction.updateSerialMaster`, `insertSerialnumberTrackingItem`, `insertSerialnumberPartnerItem` — ไม่มีผู้เรียก (สะกด `businessparnterbusinessparnter` ผิด)
- `SerialNumberFunction.updatePostSerialnumberSummary`, `sqlUpdate/InsertPostSerialnumberSummary`, `monthEndSerialnumberByKeysProcess/ByKeys`, `doMonthEndSerialnumberByKeys`, `getFieldList` — การลงยอดรุ่นเก่า ไม่มีผู้เรียก
- `SerialNumberFunction.monthEndSerialnumberProcess(_,_bak)`, `monthEndSerialnumber(_new,_bak)`, `monthEndSerialnumberFunction` — rebuild ยอดสรุปจากประวัติ (ยอดยกมา = ประวัติล่าสุดก่อนต้นเดือน) ไม่พบผู้เรียกใน jsrc/workflow (อาจเรียกจาก JSP — ไม่ยืนยัน)
- `SerialNumberFunction.checkstockstatusByDateStorage_Serial`, `checkstockserialByDateStorage_Serial` — debug (`crate table` พิมพ์ผิด) ไม่มีผู้เรียก
- `SerialNumberFunction.Update_RefOrderKey_Serialnumber(Connection,…)` — overload ไม่มีผู้เรียก
- `SDFunction.updateCheckOrderOBSaleorder`, `updateImportstatusSaleOrder`, `getBusinessplaceByOutletCode`; `CheckFunction.checkMatItemsCount` — ไม่มีผู้เรียก
- querydata/connection helpers ใน SerialNumberFunction, SDFunction, CheckFunction, findSTXforOB5 — โครงสร้างพื้นฐาน
- `CoreFunction.getSTXModels_RV`, `getSTXModels_createDC` — สร้าง STX จาก RV/DC (งาน FI) นอก slice นี้

### PRC / mapping / PC / PP / PMS / MS (MappingFunction, PCFunction, mm-lib, pp-lib, pc-lib, PMSFunction, MSFunction)
- `MappingFunction.mappingMAT_LIST_TO_SERIAL` — ไม่มีผู้เรียก (XML/Java); สร้าง serial `SN:<mat>-%07d` จาก `materialmaterial.counter`
- `MappingFunction.mappingOB_LIST_TO_Pricechange` — ไม่มีผู้เรียก และคืน Models ว่าง
- `MappingFunction.setCalculateARModel2` — ไม่มีผู้เรียก (สูตรเดียวกับ setCalculateARModel บน ToarrefTaxInvoiceItem)
- `MappingFunction.setCalculateOldARModel` — เมธอดว่าง
- `PCFunction.distributeSOMaterialPackageToMaterialItem` / `…2` / `…3` — ไม่มีผู้เรียก (สรุปสูตรไว้ในหัวข้อแตกชุดสินค้า)
- `PCFunction.querydata`, `_getPoolDBConnection`, `closeStatement`, `closeConnection` — infra
- `PMSFunction.loadHoliday`, `getQueryData` — helper ภายใน (ครอบคลุมใน findEnddate)
- `red.plugin.pp.stock.Stock.*` (xcallLowLevelCode, callLowLevelCode, runMRP1, runMRP, createPCP, createRequirentment, bom, getShortage, getSafetyStock, getReserveStockMrp, findBasicSchedule, xxx, main ฯลฯ) — ไม่มีผู้เรียกที่ทำงานจริง (dead) สรุปสูตรไว้แล้ว
- `red.plugin.mm.stock.Stock.postStockReserveMRP` — ไม่มีผู้เรียก
- `red.plugin.mm.stock.Stock.getInventoryStock*` / `getAvailableStock` — เรียกจาก pp-lib ที่ dead เท่านั้น
- `red.plugin.pc.util.PcFunc.checkPriceList` / `updateLimitPr` / `checkLimitPr` / `listSubDepartment` — ไม่มีผู้เรียก (เช็คราคา PR > ราคา PO ล่าสุด, งบตามกลุ่มวัสดุ/แผนกจาก `budgetbudgetmatgroupitem.year_amount/tx_amount`)
- `red.plugin.pc.util.test`, `*/util/MyDB.java` — test/infra
- `MSFunction.*` ที่เหลือ (API_*, ลงทะเบียนร้าน `createShopOnlineRegister`/`createOSR*`, ผู้ใช้/รหัสผ่าน `genPasswordOrPin`/`findPasswordByUsername`, datasource/infra, `setNSOItemFromNRV` ที่คัดลอกอย่างเดียว) — ไม่ใช่ตรรกะคำนวณ; ทั้งคลาสไม่ถูกเรียกจาก workflow 233
