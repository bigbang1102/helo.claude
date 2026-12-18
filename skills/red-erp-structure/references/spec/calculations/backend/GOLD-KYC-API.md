# ตรรกะคำนวณฝั่ง server — ทอง / ออมทอง / KYC / API ภายนอก / POS-สมาชิก (GOLD-KYC-API) ของ red ERP เดิม

> **สถานะไฟล์**: ร่างโดย sub-agent จากโค้ด decompile แล้ว agent หยุดก่อนตรวจทานรอบสุดท้าย (โควตาเต็ม 2026-12-18) — ผู้รวบรวมประกอบชิ้นส่วนที่เขียนเสร็จแล้วเข้าด้วยกัน (ครบทุกหัวข้อ) แต่ยังไม่ได้ทวนทุกบล็อกกับซอร์ส; คำว่า "ไม่มีผู้เรียก" ให้เช็คซ้ำใน `../../pages/` (JSP) ก่อนตัดทิ้ง

เอกสารนี้สรุปตรรกะธุรกิจที่อยู่ใน Java plugin ของระบบเดิม (decompile ด้วย Fernflower) ส่วนซื้อขายทอง (GoldX/Tradex), ออมทอง, สต็อกทอง, KYC นิติบุคคล, margin/wallet, netting และการเชื่อม API ภายนอก เพื่อให้ทีมสร้างพฤติกรรมเดียวกันใน ERP ใหม่ได้โดยไม่ต้องเปิดโค้ดเดิม

**ขอบเขต**: คลาสใน `red-plugin-core/red/plugin/core/` ตามตาราง §1.1 + `red-plugin-1.0.0/red/plugin/api/APIService`; jar `red-postgold*`/`red-gold*` ตรวจแล้วเป็นโค้ด generate (§4.1)

**ที่มาของผู้เรียก**: workflow XML ของ UAT 233 (ไม่นับสำเนาใน `predefineaction/predefinestringlist/`); ผู้เรียกจาก JSP ค้นใน red.war **สำเนาในเครื่อง** ไม่ใช่ไฟล์ที่ deploy บน 233

**ความมั่นใจ**: อ่านจากโค้ด decompile เท่านั้น ไม่ได้รันกับฐานข้อมูลจริง; จุด "บั๊ก"/"ไม่ชัดจากโค้ด" ควรยืนยันกับ BA ก่อนออกแบบ; รหัสผ่าน/token/key = `[REDACTED]`, host = `[internal host]`/`[external host]`

เอกสารที่เกี่ยวข้อง: `../02-posting-engine.md` (ledger `postgold*`, `postmemberpoint`), `../02b-documentmapping.md`, `../04-expression-language.md`, `CORE-pricing-promotion.md` (`CoreFunction.F02_02_getPriceConditionData`, pricing procedure), `MM-stock-cost.md`, `FI-AC.md` §4 (netting AR/AP ใน PV/RV ทั่วไป), `../../documents/GOLD/*.md`, `../../processes/GOLD/*.md`, `../../config-data/GOLD.md`

## สารบัญ
1. ภาพรวม — คลาส, วิธีถูกเรียกจาก workflow, datasource, system parameter
2. ราคาทอง: ราคาบริษัท / ราคาสมาคม / ราคา feed + markup / กลยุทธ์ราคาต่อสินค้า (`GoldFunction`, `CompanyPriceBeanModel`)
3. ออมทอง: ยอดคงเหลือ, ต้นทุนเฉลี่ย, ตรวจยอดก่อนตัด (`GoldSavingFunction`)
4. สต็อกทอง GAS/GDS/GPS: ทองคงเหลือ / ทองฝาก / ทองชำระแล้ว, ต้นทุนเฉลี่ย, สร้าง GPS จาก RV (`TradexFunction`, `red-postgold*`)
5. Goldtrade: ตรวจยกเลิก match order, สร้าง OB/IB จาก RV/PV, ต้นทุนจาก SKU, ยอดคงเหลือ GD (`GoldtradeFunction`)
6. สัญญาฝาก/ดอกเบี้ยรายวัน และ customer profile ฐานกลางทอง (`GoldAPIFunction` — ไม่ถูกเรียกแล้ว)
7. POS → ใบกำกับภาษี outlet และแต้มโปรโมชั่น (`GoldFunction.copyPOSToOutletVat`, `PromotionPointFunction`, `MemberFunction`)
8. KYC นิติบุคคล / ลงทะเบียน / O2O / บัญชี margin / เติม-ถอน wallet / คืน margin / webhook / แจ้งเตือน / ยกเลิก trade (`KYCCorporation` ส่วนที่ 1)
9. Netting ส่วนที่ 1 — NTG → SO/PO → AR/AP → RV/PV, FIFO, วันครบกำหนดตามวันทำการ, คืน margin ขาย (`KYCCorporation` ส่วนที่ 2)
10. Netting ส่วนที่ 2 — TSO อัตโนมัติ, ตรวจสต็อก TSO, money wallet, ตัดยอดส่งของ PO/SO, IB/OB, ดอกเบี้ยผิดนัด AR7, ขายสต็อกทอง GTS, ทองฝาก GDS, webhook ตาม config, margin CMGC/CMGG (`KYCCorporation` ส่วนที่ 3)
11. `KYCFunction` + `APIRegisterFunction` — ยืนยันผล KYC ลงทะเบียน / คำขอแก้ไขข้อมูล / ส่งข้อมูลลูกค้า-สินค้าไป KYC service (dead code)
12. HTTP connectors (ตารางเปรียบเทียบ auth/การคืนค่า/log), สัญญา API microservice (order tracking, transfer payment, penalty, check stock), หมายเหตุความปลอดภัย, `APIService`
13. สรุปเมธอดที่ข้าม/ไม่ถูกอ้าง และจุดผิดปกติที่ควรตัดสินใจก่อนสร้างใหม่

## ข้อตกลงที่ใช้ทั้งเอกสาร
- **ชื่อตาราง** ของระบบเดิมเป็น `<doc><doc>` (หัว) และ `<doc><doc><item>` (บรรทัด) เช่น `rvrv`/`rvrvmaterialitem`, `goldpaidstockgoldpaidstock`; master เช่น `materialmaterial`, `businesspartnerbusinesspartner`
- **Model/Models**: อ่าน property ไม่สนตัวพิมพ์; `getDouble` ของฟิลด์ที่ไม่มี = 0, `getString` = `null`; `Models.groupBy(keys, sums)` คืน list ใหม่
- `round(x, n)` = `MyMath.round(x, n)` = `Math.round(x·10ⁿ)/10ⁿ` (half-up บน double); `MyMath.divide(a, b)` = `b==0 ? 0 : a/b`
- master filter `REDScriptCalculate.toSQLMasterFilter("a")` = ต่อเงื่อนไข `usagestatus='release'`/`removestatus<>'remove'` ของ alias นั้น (ย่อเป็น `<masterfilter a>` ใน SQL)
- SQL ย่อรายการคอลัมน์ด้วย `…` แต่คงตาราง JOIN WHERE GROUP BY และสูตร; `:param` = ค่าที่โค้ดต่อสตริงเข้าไป (ทุกจุดต่อสตริงตรง ไม่ใช้ prepared statement)
- ledger ทอง (`post<x>post<x>summary`): ปริมาณ = `opendr-opencr+dr-cr` (น้ำหนัก/จำนวน), มูลค่า = `opendr2-opencr2+dr2-cr2` ต่อ `processyear`/`processmonth` — กลไกลงยอดอยู่ใน `../02-posting-engine.md`

## 1. ภาพรวม — คลาส วิธีเรียก datasource

### 1.1 แผนที่คลาส

| คลาส | เรื่อง | ถูกเรียกจาก | หัวข้อ |
|---|---|---|---|
| `GoldFunction` | ราคาทอง, คัดลอก POS → ใบกำกับ outlet | `CoreFunction.F02_02_getPriceConditionData` (Java), lookup 1, predefinemapping 1, JSP POS ~17 ไฟล์ | §2, §7.1 |
| `CompanyPriceBeanModel` | POJO ราคาบริษัทตามความบริสุทธิ์ | ไม่มีผู้ใช้ | §2.6 |
| `GoldSavingFunction` | ออมทอง | BP `GEN_GS_001_Goldsaving` 1, JSP POS 3 | §3 |
| `TradexFunction` | ทองฝาก/คงเหลือ, GPS จาก RV | predefinemapping 1, `PluginControllerFacade` action 1, JSP 2 | §4 |
| `GoldtradeFunction` | match order undo, OB/IB จาก RV/PV, ต้นทุน SKU, GD | BP 2, predefinemapping 2, `PluginControllerFacade` action 2, JSP 6 | §5 |
| `goldtrade/ActionList` | constructor ว่าง (log อย่างเดียว) | – | ข้าม |
| `GoldAPIFunction` | สัญญาฝาก/ดอกเบี้ย, customer profile (ฐาน `GOLDCENTERDS`) | ไม่มีผู้เรียก | §6 |
| `PromotionPointFunction` | แต้มจากยอดซื้อ | JSP 1 | §7.2 |
| `MemberFunction` | คลาสว่าง | – | ข้าม |
| `KYCCorporation` (6,696 บรรทัด) | KYC/margin/wallet/netting/TSO/webhook | workflow XML 94 ไฟล์ (58 เมธอด รวม `RVCreateGPS_Revert` ที่ไม่มีในโค้ด), JSP | §8–§10 |
| `KYCFunction`, `APIRegisterFunction` | ยืนยัน KYC / อัปเดตลูกค้าไป API | ไม่มีผู้เรียก (dead) | §11 |
| `APIRestfulConnector*`, `APIMS*`, `APIFunction`, `api/ActionList` | HTTP client กลาง | Java ภายใน + JSP | §12 |
| `red.plugin.api.APIService` | master data / extended data / PI helper | JSP ~292 ไฟล์ | §12.8 |

### 1.2 วิธีที่ workflow เรียกฟังก์ชันเหล่านี้
1. **สูตรใน XML** เรียก static method ตรง เช่น `red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"…")` (ภาษาสูตร `../04-expression-language.md`): `<condition>` ของ BP/predefineaction ต้องคืน boolean; `<data-from-expression>` ของ predefinemapping คืน `Models` = เอกสารปลายทางที่จะสร้าง; `process-expression` ของ attribute คืนค่าฟิลด์เดียว
2. **action ของ `PluginControllerFacade`** (`<action-handler-ejb facade="PluginControllerFacade" action="…">`) → `PluginControllerFacadeEJB` เรียก static method คืน `"success"`/`"error"`: `GEN_TRADEX_Create_GoldPaidStockByRv` (§4.3), `Update_Cost_OBMat_from_SkuItem`/`Update_Cost_IBMat_from_SkuItem` (§5.3)
3. **JSP** (POS, `customizeinterface/util/wf-checkcondition-*.jsp`, `acewebservice/…`) — ตรวจก่อนบันทึก/หน้าจอ POS

### 1.3 Datasource และ system parameter
- เกือบทุกคลาส: `querydata(sql)` ผ่าน pool หลัก `MyDB.getPoolDBConnection()` (ฐาน ERP); `GoldAPIFunction` ใช้ JNDI `java:/GOLDCENTERDS`; `KYCCorporation`/`KYCFunction`/`APIRestfulConnectorRF` บางส่วนอ่านชื่อ JNDI ฐานกลางจาก `systemparametersystemparameterparamitem` `SYSTEMPARAMETERID=1000001 AND KEYNAME='API_CENTER_DATABASE_JNDI'` (รายละเอียด §8.0, §11.1, §12.1)
- `getConnection()`/`xgetConnection()` ใน `GoldFunction`, `GoldtradeFunction`, `GoldAPIFunction`, `PromotionPointFunction` = JDBC ตรงไป MySQL `[internal host]` user/password hardcode `[REDACTED]` — ไม่มีผู้เรียก (ของค้าง dev)
- system parameter: `CoreFunction.getSystemParameter(KEY)` (และสำเนา `TradexFunction.getSystemParameter`) = `systemparametersystemparameter` `code='GLOBAL'` join `…paramitem` `KEYNAME=:key order by detailorderno limit 1`; `getSystemParameterAdmin(KEY)` = ชุด `code='ADMIN'`; ตัวแปร API อยู่ตาราง `redapivariable(variable_group, variable_name, variable_value)` (§8.0, §9.9); `$VG.getString("<KEY>")` ใน XML = system parameter ที่ engine โหลดไว้

## 2. ราคาทอง — ราคาบริษัท / สมาคม / feed + markup (`GoldFunction`)

### 2.0 แหล่งราคา (master)
| master | ตาราง | ใช้คอลัมน์ |
|---|---|---|
| ราคาบริษัท (Companyprice "ราคาทองแบบกำหนดเอง") | หัว `companypricecompanyprice` (`code`, `price_type` ∈ `materialtype`/`materialgroup`/`materialview`, `valid_from`, `usagestatus`, `removestatus`); บรรทัดตามชนิด `companypricecompanypricematerialtypepriceitem` (`materialtypecode`), `…materialgrouppriceitem` (`materialgroupcode`), `…materialviewpriceitem` (`materialviewcode`) | `association_sellprice`, `COMPANY_SELLPRICE`, `association_redemption_price`, `company_redemption_price`, `weight_unitcode` |
| ราคา feed สมาคม | `associatefeedpriceassociatefeedprice` (`code`, `productid`→`ggwproductggwproduct`, `productcode`, `updatetime`, `times`, `buy`, `sell`) | หน่วยราคา = `unitofmeasureunitofmeasure.code` ของ `ggwproduct.productunitid` |
| ผูกชนิดสินค้า → สินค้า feed | `configfeedpriceconfigfeedprice` (`materialtypeid` → `productid`) | – |
| markup ต่อสินค้า feed | `markupfeedpricemarkupfeedprice` (`effectivedate`) + `markupfeedpricemarkupfeedpriceggwproductitem` (`productid`, `buy`, `sell`) | บวกเพิ่มจาก feed |

ทุกฟังก์ชันราคาคืน `Model{return_value: double, return_source: String}`

**กฎแปลงวันที่ → เวลาอ้างอิง** (overload ที่รับ `Date txDate`): ถ้า `txDate` ≠ วันนี้ → ใช้ `txDate 23:59:59`; ถ้า = วันนี้ → ใช้เวลาปัจจุบัน (ราคาย้อนหลังใช้ราคาสุดท้ายของวันนั้น, วันนี้ใช้ราคาล่าสุด ณ ตอนเรียก) แล้วส่งต่อ overload ที่รับ `Timestamp updateTime`; ไม่ส่ง `weightGold` = `-1`

### 2.1 `getGoldAssociationPrice(price_type, price_strategy, materialCode, txDate|updateTime[, weightGold])`
- **จุดประสงค์**: ราคาทองจากตารางราคาบริษัท คูณน้ำหนักสินค้า → ราคาต่อชิ้น
- **เรียกจาก**: `CoreFunction.F02_02_getPriceConditionData` (ดู §2.4), lookup `GEN_SD_getPriceCondition_SO_price_per_unit.xml` (§2.5), JSP `buy-goldsaving.jsp`, `posinterfacereport*.jsp`, `posdocreportxml.jsp`, `pos_createposoutbound_save_process.jsp`, `cal_function_json.jsp`
- **input**: `price_type` = `sellprice` | `purchaseprice`; `price_strategy` = `associationprice` | `companyprice` | `companyprice_and_associatefeed` (ค่าอื่น → ราคา 0)
- **ขั้นตอน**:
  1. หา `matgroupcode`, `mattypecode` ของสินค้า (`materialmaterial.materialgroupid` → `materialgroupmaterialgroup.materialtypeid` → `materialtypematerialtype`)
  2. หาใบราคาบริษัทล่าสุดที่มีผลแล้ว (1 ใบ):
     ```sql
     select a.id, a.code companypricecode, a.price_type companypricekey,
       ifnull(b.association_sellprice, ifnull(c.association_sellprice, ifnull(d.association_sellprice,0))) association_sellprice,
       … (COMPANY_SELLPRICE, association_redemption_price, company_redemption_price, weight_unitcode แบบเดียวกัน b→c→d→0)
     from companypricecompanyprice a
     left join companypricecompanypricematerialtypepriceitem  b on a.id=b.COMPANYPRICEID and a.price_type='materialtype'  and b.materialtypecode=:mattypecode
     left join companypricecompanypricematerialgrouppriceitem c on a.id=c.COMPANYPRICEID and a.price_type='materialgroup' and c.materialgroupcode=:matgroupcode
     left join companypricecompanypricematerialviewpriceitem  d on a.id=d.COMPANYPRICEID and a.price_type='materialview'
          and d.materialviewcode in (select x.code from materialviewmaterialview x left join materialviewmaterialviewmaterialitem y on x.id=y.materialviewid
                                     where 1=1 <masterfilter x> and y.materialcode=:mat group by x.code)
     where a.valid_from<=:updateTime and a.usagestatus='release' and a.removestatus<>'remove'
       and ((a.price_type='materialtype'  and b.materialtypecode  is not null) or a.price_type<>'materialtype')
       and ((a.price_type='materialgroup' and c.materialgroupcode is not null) or a.price_type<>'materialgroup')
       and ((a.price_type='materialview'  and d.materialviewcode  is not null) or a.price_type<>'materialview')
     order by a.valid_from desc, a.id desc limit 1
     ```
     → ใบล่าสุดตาม `valid_from` ที่มีบรรทัดตรงกับสินค้า ไม่ว่าจะผูกระดับชนิด/กลุ่ม/view (ไม่มีลำดับความสำคัญระหว่างระดับ — ใบใหม่สุดชนะ)
  3. เลือกราคา: `sellprice`+`associationprice` → `association_sellprice`; `sellprice`+`companyprice`/`companyprice_and_associatefeed` → `company_sellprice`; `purchaseprice`+`associationprice` → `association_redemption_price`; `purchaseprice`+`companyprice*` → `company_redemption_price`; `price_uom` = `weight_unitcode`
  4. น้ำหนัก: `md_mat = CoreFunction.F02_02_getMaterialInfo(mat)`; ถ้า `cal_price_weight='n'` และส่ง `weightGold` (≠ -1) → `weight = weightGold` ไม่งั้น `weight = material.weight`
  5. ตัวคูณ: `weight>0` และหน่วยน้ำหนักสินค้า ≠ `price_uom` → `ratio = CoreFunction.F15_01_convertUnit(mat, weight, weightunitcode, price_uom)` (น้ำหนักแปลงเป็นหน่วยของราคา เช่น กรัม → บาททอง); หน่วยเท่ากัน → `ratio = weight`; `weight<=0` หรือไม่มีข้อมูลสินค้า → `ratio = 0`
  6. `return_value = round(gold_price × ratio, 5)`; `return_source = "<price_strategy>:<companypricecode>[<price_type ของใบราคา>]"`
- **edge cases**: ไม่พบใบราคา → ราคา 0 แต่ `return_source` ยังเป็น `"<strategy>:[]"`; สินค้ามี `weightunitcode=""` แต่ weight>0 → ratio คงเป็น 1 (ได้ราคาต่อหน่วยเปล่าๆ); ราคาไม่ปัดเป็นสตางค์ (5 ตำแหน่ง) — ปัดทีหลังในเอกสาร

### 2.2 รุ่นย่อยราคาบริษัท: `getGoldAssociationPriceByMattype(price_type, price_strategy, mattypecode, updateTime)`, `getGoldAssociationPriceGoldBar(price_type, price_strategy, updateTime)` (= ชนิด `SMT43` ทองแท่ง), `getGoldAssociationPriceGoldSMT36(…)` (= ชนิด `SMT36`)
- SQL เดียวกับ 2.1 แต่ `inner join` เฉพาะ `…materialtypepriceitem` ของ `mattypecode` และ `a.price_type='materialtype'`; ไม่คูณน้ำหนัก (`ratio=1`) → คืน **ราคาต่อหน่วยของใบราคา** (เช่น ต่อ 1 บาททอง)
- เรียกจาก JSP POS เท่านั้น (`pos_include.jsp`, `pos_frugal_gold_app*.jsp` ออมทอง, `pos_withdraw_gold.jsp`, `pos_special_*.jsp`, `createob_gold.jsp`, `posinterfacereportxml.jsp`) เช่น ราคาขาย/ราคารับซื้อทองแท่งหน้าจอ: `getGoldAssociationPriceGoldBar("sellprice","companyprice",now)` / `("purchaseprice","companyprice",now)`
- edge: เรียก `updateTime.setNanos(0)` แก้ object ของผู้เรียก

### 2.3 ราคา feed สมาคม (+ markup): `getMarkUpAssociationFeedPrice(materialCode, price_type, use_markup, updateTime, weightGold)`
- overload: `getAssociationFeedPrice(...)` = `use_markup=false`; `getMarkUpAssociationFeedPrice(...)` ไม่ระบุ = `true`; overload ที่ไม่มีเวลา = เวลาปัจจุบัน
- **ขั้นตอน**:
  1. ```sql
     select a.code, a.productcode, a.updatetime, a.times, a.buy, a.sell, c.code productunitcode
     from associatefeedpriceassociatefeedprice a
     left join ggwproductggwproduct b on a.productid=b.id
     left join unitofmeasureunitofmeasure c on b.productunitid=c.id
     where a.updatetime<=:updateTime <masterfilter a>
       and a.productcode=(select e.code from materialmaterial a
            inner join materialgroupmaterialgroup b on a.materialgroupid=b.id
            inner join materialtypematerialtype c on b.materialtypeid=c.id
            inner join configfeedpriceconfigfeedprice d on c.id=d.materialtypeid <masterfilter d>
            inner join ggwproductggwproduct e on d.productid=e.id
            where a.code=:mat order by a.id desc limit 1)
     order by a.id desc limit 1
     ```
     (เลือกแถว feed ที่ **id มากสุด** ที่ `updatetime<=` เวลาอ้างอิง — ไม่ได้เรียงตาม updatetime)
  2. ถ้า `use_markup`: `getMarkUpPrice(productcode, date(updateTime))` = `select b.buy markup_buy, b.sell markup_sell from markupfeedpricemarkupfeedprice a inner join markupfeedpricemarkupfeedpriceggwproductitem b on a.id=b.markupfeedpriceid inner join ggwproductggwproduct c on b.productid=c.id where a.effectivedate<=:date and c.code=:productcode <masterfilter a> order by a.effectivedate desc, a.id desc limit 1` (error ถูกกลืน → markup 0)
  3. `sellprice` → `gold_price = sell + markup_sell`; `purchaseprice` → `gold_price = buy + markup_buy`; `price_uom = productunitcode`
  4. น้ำหนัก/ตัวคูณเหมือน §2.1 ข้อ 4–5; `return_value = round(gold_price × ratio, 5)`, `return_source = "associationfeedprice:<feed code>"`

### 2.4 กลยุทธ์ราคาต่อสินค้า (ผู้ใช้หลักของ §2.1–2.3)
`CoreFunction.F02_02_getPriceConditionData` (สเปกเต็มใน `CORE-pricing-promotion.md`) เมื่อ pricing procedure ของประเภทรายการมี condition group ต่อไปนี้ จะเลือกฟังก์ชันราคาตามฟิลด์กลยุทธ์บน `materialmaterial`:

| condition group | ฟิลด์กลยุทธ์ | `companyprice` / `associationprice` / `companyprice_and_associatefeed` | `markupfeed_and_associatefeed` | `associatefeedprice` | `standardprice` | `manual` |
|---|---|---|---|---|---|---|
| CG01 ราคาป้าย | `tagprice_strategy` | §2.1 `sellprice` | §2.3 sell+markup | §2.3 sell | `standard_sale_price` | 0 |
| CG07 ราคาซื้อ | `purchaseprice_strategy` | §2.1 `purchaseprice` | §2.3 buy+markup | §2.3 buy | `standard_purchase_price` | 0 |
| CG08 ต้นทุนผลิต | `productioncost_strategy` | §2.1 `purchaseprice` | §2.3 buy+markup | §2.3 buy | `F18_07_GetMaterialStandardCostPrice` | 0 |
| CG09 ราคารับซื้อคืน (เฉพาะ `special_materialtype` ∈ `goldornament`/`goldbar`/`goldandfee`, อื่นๆ → 0 `"Manual"`) | `sellprice_strategy` | company/association → §2.1 (`purchaseprice`,`associationprice`); `companyprice_and_associatefeed` → §2.3 buy | §2.3 buy (ไม่บวก markup) | §2.3 buy | `standardprice`/`conditiondata` → feed buy **ณ เวลาปัจจุบัน** ถ้า >0 ไม่งั้น §2.1 association redemption | 0 |
| อื่น (ยกเว้น CG04/CG05/CG010/CG011) ราคาขาย | `sellprice_strategy` | §2.1 `sellprice` (*บั๊ก*: `companyprice_and_associatefeed` ส่ง `tagprice_strategy` เป็น strategy) | §2.3 sell+markup | §2.3 sell | `standard_sale_price` | 0 |

`return_source` ของกลยุทธ์ standard = `"standardprice"`, manual = `"Manual"`

### 2.5 ต้นทุนต่อหน่วยตอนสร้าง SO ขายทอง (lookup `GEN_SD_getPriceCondition_SO_price_per_unit`)
ฟิลด์ `so_cost_per_unit` เมื่อ `movementtypeCode = "SO-14"`:
`so_cost_per_unit = round( getGoldAssociationPrice("purchaseprice","associationprice", materialCode, txDate).return_value ÷ F15_01_convertUnit(materialCode, 1, material.weightunitcode, order_unitCode), 5)` (ประเภทอื่นคงค่าเดิม) — ต้นทุน = ราคารับซื้อคืนสมาคมของสินค้า แปลงเป็นต่อหน่วยสั่งซื้อ; ค่านี้ถูกใช้ต่อเป็น `cost_per_unit` ของ GPS (§4.3)

### 2.6 `CompanyPriceBeanModel`
POJO (getter/setter) ฟิลด์ `company_selling_gold_96_5/_99_9/_90/_80/_50/_40`, `company_purchase_gold_*`, `association_selling`, `association_purchase`, `materialtype_code`, `unit` … — ไม่มีผู้ใช้ใน Java/JSP/XML; บอกใบ้ว่าเคยเก็บราคาบริษัทตามเปอร์เซ็นต์ทอง (96.5/99.9/90/80/50/40) แต่ปัจจุบันใช้ตารางใบราคาตาม §2.0 แทน

## 3. ออมทอง (`GoldSavingFunction`)

ledger: `postgoldsavingpostgoldsavingsummary` / `…movement` (คีย์ `member`, `businesspartner`, `material`) และยอดรวมบริษัท `postgoldsavingcompanypostgoldsavingcompanysummary` (คีย์ `material` อย่างเดียว) — ลงยอดจากเอกสาร `Goldsavingupdate`/`Goldsavingcompanyupdate` ตาม `../02-posting-engine.md`; เอกสารธุรกิจ `goldsavinggoldsaving` + `goldsavinggoldsavinggoldsavingitem` (`../../documents/GOLD/Goldsaving.md`, BP `GEN_GS_001_Goldsaving`)

### 3.1 ต้นทุนเฉลี่ยทองออม: `calculateCostGoldsaving([processyear, processmonth,] businesspartnerCode, materialCode)`, `calculateCostGoldsavingCompany(processyear, processmonth, materialCode)`
- ```sql
  select (opendr-opencr+dr-cr) quantity, (opendr2-opencr2+dr2-cr2) amount
  from postgoldsavingpostgoldsavingsummary a
  inner join businesspartnerbusinesspartner b on a.businesspartner=b.id
  inner join materialmaterial c on a.material=c.id
  where processyear=:y and processmonth=:m and b.code=:bp and c.code=:mat
  ```
  (รุ่นบริษัทใช้ `postgoldsavingcompanypostgoldsavingcompanysummary` ไม่มีเงื่อนไข bp)
- `cost = round(divide(amount, quantity), 5)` จาก **แถวแรก** (ถ้า bp มีหลาย `member` จะเอาแถวแรกเท่านั้น); ไม่มีแถว → 0; ไม่ระบุปี/เดือน = เดือนปัจจุบันของเครื่อง app server
- เรียกจาก JSP `pos_createposoutbound_save_process.jsp` ตอนถอนทองออมที่ POS: ต้นทุนลูกค้า = `calculateCostGoldsaving(customerCode, material_goldwithdraw)`, ต้นทุนบริษัท = `calculateCostGoldsavingCompany(ปี/เดือนของ txDate, material_goldwithdraw)`

### 3.2 ยอดทองออมคงเหลือ: `F16_01_CheckGoldsavingStaus(materialCode, businesspartnerCode)` และ `(txDate, materialCode, businesspartnerCode)`
- แบบไม่มีวันที่: `select (a.opendr-a.opencr+a.dr-a.cr) balance_gold from postgoldsavingpostgoldsavingsummary … where a.processyear=<ปีนี้> and a.processmonth=<เดือนนี้> and b.code=:bp and c.code=:mat` → แถวแรก, ไม่มี → 0
- แบบมีวันที่ (ยอด ณ สิ้นวัน `txDate`): `openweight = sum(opendr-opencr)` จาก summary เดือนของ txDate + `weight = sum(dr-cr)` จาก `postgoldsavingpostgoldsavingmovement` ที่ `txdate` ตั้งแต่วันที่ 1 ถึง `txDate` (เงื่อนไข material+bp เดียวกัน) → `balance = round(openweight + weight, 5)` รวมทุก member
- เรียกจาก JSP `posinterfacereportxml.jsp` (ยอดออมแสดงที่ POS)

### 3.3 ตรวจยอดพอก่อนตัด: `checkStockGoldsavingPost(md)` → `F16_01_CheckStockGoldsavingByModels(items, duedate, current)`
- **เรียกจาก**: `businessprocess/GEN_GS_001_Goldsaving.xml` 2 เงื่อนไข: `(!$VG.getString("GEN_GS_001_Goldsaving_CONFIRM_DOC").equals("Y") && checkStockGoldsavingPost((Model)$P.getProperty("model")))` และ `(checkStockGoldsavingPost(model))`
- **ขั้นตอน**:
  1. `isCheckStockGoldsaving(movementtypeCode, "POST")`: ตรวจเฉพาะ `GS-02` ตอน POST (และ `GS-01` ตอน UnPOST ใน `checkStockGoldsavingUnPost`) → อนุมานว่า `GS-02` = รายการตัดยอดออม, `GS-01` = รายการเพิ่มยอด; ประเภทอื่นคืน true ทันที
  2. รวม `GoldsavingItem` ด้วย `groupBy("materialCode,businesspartnerCode,memberCode", "weight,amount")`
  3. ต่อกลุ่ม: `check = min(ยอดเดือนปัจจุบัน §3.2 แบบไม่มีวันที่, ยอด ณ txDate)` (current=true เสมอจาก 2 จุดนี้)
  4. ถ้า `weight > check` กลุ่มใด → false (ไม่ให้ผ่าน) ไม่งั้น true
- **edge**: group ด้วย member แต่ยอดคงเหลือไม่แยก member; `F16_01_CheckStockGoldsavingByModels` ถูกเรียกจาก `test_goldsaving.jsp` ด้วย (หน้าทดสอบ)

### 3.4 อื่นๆ
- `updateFlowRefdocno(gsTxNo, type, no)`: UPDATE `flow_refdoctype/flow_refdocno` ทั้งหัว `goldsavinggoldsaving` และบรรทัด `…goldsavingitem` ของ `txno` → true ถ้าแก้ >0 แถว; JSP POS ถอนทองใช้ผูกเอกสารออมกับเอกสารโอน
- `F16_01_GoldsavingSummary` (SQL ขาด comma → error ทุกครั้ง), `F16_01_GoldsavingMovement` (query เคลื่อนไหวรายเดือน) — ไม่มีผู้เรียก

## 4. สต็อกทอง GAS / GDS / GPS (`TradexFunction`, `red-postgold*`)

### 4.1 ledger และ jar ที่เกี่ยวข้อง
| ledger | เอกสาร update → movement → summary | ความหมาย (ตามชื่อเอกสาร) | BP |
|---|---|---|---|
| `postgoldavastockpostgoldavastock*` | `Goldavastockupdate` | Gold Available Stock (ทองคงเหลือ) | `GEN_GOLDX_001_GAS` |
| `postgolddepstockpostgolddepstock*` | `Golddepstockupdate` | Gold Deposit Stock (ทองฝาก) | `GEN_GOLDX_001_GDS` |
| `postgoldpaidstockpostgoldpaidstock*` | `Goldpaidstockupdate` | Gold Paid Stock (ทองที่ชำระเงินแล้ว) | `GEN_GOLDX_001_GPS` |
| `postgoldsavingpostgoldsaving*`, `postgoldsavingcompany…` | `Goldsavingupdate`, `Goldsavingcompanyupdate` | ออมทอง (§3) | `GEN_GS_001_Goldsaving` |

- jar `red-postgold*` และ `red-gold*`/`red-goldtraderprice`/`red-goldassociationprice`/`red-goldinstallmentconfig`/`red-consignmentgoldconfig` = โค้ด generate (CRUD + `Post*SummaryEJB` มาตรฐาน; diff แล้วต่างกันแค่ชื่อตาราง/คีย์) → ไม่มีตรรกะเฉพาะ ใช้กลไก `../02-posting-engine.md` + mapping `Gold*updateModel2Postgold*MovementModels` ใน `../02b-documentmapping.md`

### 4.2 ต้นทุนเฉลี่ยทองฝาก/คงเหลือ: `getDepositByBusinessCode(bp)`, `getDepositCostByMaterialCode(mat, bp)`, `getGoldAvaCostByMaterialCode(mat, bp)`
- ```sql
  SELECT C.id, C.code, C.name,
         ((A.opendr-A.opencr)+(A.dr-A.cr)) qty,
         ((A.opendr2-A.opencr2)+(A.dr2-A.cr2)) cost_amount,
         ROUND(((A.opendr2-A.opencr2)+(A.dr2-A.cr2)) / ((A.opendr-A.opencr)+(A.dr-A.cr)), 5) cost_amount_perunit,
         U.code order_unitcode
  FROM postgolddepstockpostgolddepstocksummary A          -- getGoldAvaCost…: postgoldavastockpostgoldavastocksummary
  INNER JOIN businesspartnerbusinesspartner B ON A.businesspartner=B.id
  INNER JOIN materialmaterial C ON A.material=C.id
  INNER JOIN unitofmeasureunitofmeasure U ON C.baseunitid=U.id
  WHERE A.processmonth=MONTH(NOW()) AND A.processyear=YEAR(NOW()) AND B.code=:bp AND C.code=:mat
  ```
  คืน `JSONObject{materialcode, quantity, cost_amount_perunit, order_unitcode}` จากแถวแรก; ไม่มีแถว/exception → `null`
- `getDepositByBusinessCode(bp)` = `SUM` ทุกสินค้าของ bp ในเดือนปัจจุบัน (`qty`, `cost_amount`, `cost_amount_perunit = ROUND(SUM amt / SUM qty, 5)`) คืน `Models`
- **เรียกจาก**: `predefinemapping/GEN_GGW_SellStock_P_002_createGIAVA.xml` (predefineaction `GEN_GGW_SellStock_M_002_createGIAVA`, ขายสต็อกทอง) — สร้าง GI ตัดทองคงเหลือ: `bp` = `traderpartnertraderpartner.businesspartnercode` ที่ `ggwcustomerid = $M.ggwcustomerid` (ไม่พบ → `"000"`), สินค้า = `$M.po_materialCode`:
  `price_per_unit = ma_cost_per_unit = cost_per_unit = cost_amount_perunit`; `amount = netamount_before_vat = netamount_after_vat = cost_amount = cost_amount_perunit × goldava_qty` (ไม่มี VAT)
  และ JSP `check_tradex_fnc.jsp`, `wf-checkcondition-register.jsp`
- **edge**: ใช้ `NOW()` ของ DB → ดูได้เฉพาะเดือนปัจจุบัน ถ้ายังไม่ยกยอดเดือนใหม่ (summary เดือนนี้ไม่มีแถว) จะได้ `null` → สูตรใน mapping เรียก `.getDouble` บน null จะ error; qty = 0 → MySQL หาร 0 ได้ NULL → `cost_amount_perunit` = 0

### 4.3 สร้าง GPS (ทองที่ชำระแล้ว) อัตโนมัติจาก RV: `GEN_TRADEX_Create_GoldPaidStockByRv(wfFnc, rvTxNo)`
- **เรียกจาก**: `PluginControllerFacade` action `GEN_TRADEX_Create_GoldPaidStockByRv` ใน `predefineaction/FT_19_09_01_CreateGoldpaidGPSByRv.xml` (BP `GEN_FI_006_RV`) เงื่อนไข `!movementTypeCode.equals("RV-30")`, param `rvTxNo = returnactionmain.txNo`
- **ขั้นตอน**:
  1. ```sql
     SELECT a.txno, c.refdocno, c.flow_refdocno so_txno, c.flow_refdoctype so_txtype, b.pay_amount
     FROM rvrv a INNER JOIN rvrvmaterialitem b ON a.id=b.rvid
     INNER JOIN arar c ON b.flow_refdocno=c.txno AND b.flow_refdoctype=c.txtype
     WHERE a.txno=:rvTxNo AND c.txtype='AR1' AND b.unpaid_amount=b.pay_amount
     ```
     (บรรทัด RV ที่จ่าย AR1 **เต็มยอดค้าง** เท่านั้น)
  2. ต่อแถว: โหลด SO (`ar.flow_refdocno`); ถ้ามี GPS อยู่แล้ว (`select … from goldpaidstockgoldpaidstock where FLOW_REFDOCNO=:so and MOVEMENTTYPECODE='GPS-01' and status<>'cancel'`) → ข้าม
  3. ต่อบรรทัด SO: `quantity = quantity − delivery_unit` (ส่วนที่ยังไม่ส่ง), `amount = quantity × price_per_unit`
  4. สร้าง `Goldpaidstock`: `txType=GPS`, `movementtypeCode=GPS-01`, `document_categoryCode=DT-GPS-01`, `flow_refdoctype/flow_refdocno` = SO, `refDocNo/refDocDate/remark` จาก SO, `user_owner=autoactionuser`, `init_type=Y`, `createbyCode` = รหัสพนักงานของ user `autoactionuser`
     บรรทัด `GoldpaidstockItem`: `detailOrderNo=(i+1)×100`, `weight=quantity`, `amount`, `flow_refdetailorderno` = บรรทัด SO, `price_per_unit`, `cost_per_unit = so_cost_per_unit` (§2.5), `cost_amount = so_cost_per_unit × quantity`, `businesspartnerCode` (SO), `materialCode`
  5. `WFControllerFacade.createDIPI(user_ID ของ autoactionuser, "GPS", txNo, "new", "GEN_GOLDX_001_GPS")` → เอกสารเข้าคิว BP GPS สถานะ `new`
- **edge**: exception ถูกกลืน → คืน `"success"` เสมอ; บรรทัด SO ที่ส่งครบแล้วยังถูกสร้างเป็นน้ำหนัก 0; GPS ไม่มี VAT

## 5. Goldtrade — match order / OB-IB จาก RV-PV / ต้นทุน SKU / GD (`GoldtradeFunction`)

### 5.1 ตรวจว่ายกเลิก match order ได้ไหม: `checkUndoMatching_byRefdocno($F, txNo)`
- **เรียกจาก**: `businessprocess/API_MatchOrder_PO_AP1_UNDO.xml`, `API_MatchOrder_SO_AR1_UNDO.xml` (เงื่อนไขคู่ true/false แยกทางทำต่อ/แจ้งไม่ได้), JSP `acewebservice/apiprocess/api_before_save_inc.jsp`
- **input**: `txNo` ของเอกสาร `Doccontrol` → ใช้ `refdocno`, `parent_refdoctype` (`PO` = ฝั่งซื้อ, อื่น = ฝั่งขาย)
- **ขั้นตอน** (ทุกข้อต้องผ่าน → true):
  0. หาเอกสารที่รอยกเลิก: `select txno from <apap|arar> where refdocno=:ref and (status like 'waitcancel_%' and status<>'cancel' and status<>'waitcancel_cancel') and status not like 'wait' and status not like 'new%'` และแบบเดียวกันจาก `popo` / `saleordersaleorder` → ได้ `txno` (AP/AR) และ `flow_refdocno` (PO/SO); ไม่พบตัวใดตัวหนึ่ง → false
  1. ไม่มี GL ที่ถูกยกเลิก/กลับรายการ: `select status from gltxgltx where flow_refdocno=:apOrArTxno and status in ('cancel','success_revert')` มีแถว → false
  2. ไม่มีเอกสารลูก: ฝั่ง PO → ไม่มี `pvpv`(+`pvpvmaterialitem.flow_refdocno=:AP`) และไม่มี `inbounddeliveryinbounddelivery`(+item `flow_refdocno=:PO`) ที่ `status not in ('cancel')`; ฝั่ง SO → `rvrv` (← AR) และ `outbounddeliveryoutbounddelivery` (← SO)
  3. ไม่ค้างในตะกร้าเลือก: `select * from wfmoreinfoselected where txno in (:AP/AR, :PO/SO)` ต้องว่าง
  4. ไม่ค้างรอยืนยัน: `select * from wfdi where txno in (…) and state='ActionWaitProcess'` ต้องว่าง

### 5.2 สร้าง OB จาก RV / IB จาก PV (netting ทองแบบ API): `getOBModels_byRV($F, rvMD)`, `getIBModels_byPV($F, pvMD)`
- **เรียกจาก**: `<data-from-expression>` ของ `predefinemapping/GoldTrade_API_P_Netting_createOB.xml` / `…createIB.xml` ผ่าน predefineaction `GoldTrade_API_M_Netting_Create_OB` (BP `GEN_FI_006_RV`, เงื่อนไข `parent_refdocno!=""` และ `movementTypeCode` ∈ `RV-22`, `RV-22-1`) / `…Create_IB` (BP `GEN_FI_002_PV`, `PV-22`, `PV-22-1` หรือ `PV-30xx` ที่ `unpaid_amount==pay_amount`)
- **ขั้นตอน** (OB; IB สลับ SO→PO):
  1. `qty_netting = Σ quantity` ของทุกบรรทัด RV
  2. โหลด SO จาก `rv.parent_refdocno`; หัว OB คัดลอกฟิลด์หัว SO (ลูกค้า/ภาษี/ที่อยู่/เครดิต/สกุลเงิน/สาขา) + `parent_refdoctype/no` = RV, `flow_refdoctype/no` = SO, `storagelocationtoCode = SO.storagelocationCode` (IB: `txDate = PO.txDate`, `departmentCode = PO.request_departmentCode`)
  3. **ทุกบรรทัด** ของ SO/PO ถูกตั้ง: `quantity = qty_netting`; `amount = qty_netting × price_per_unit`; `netamount_before_vat = SO.amount − extra_discount_amount` (ยอดของบรรทัดต้นทาง ไม่ใช่ยอดตาม qty ใหม่); `vat_amount = netamount_before_vat × 0.07` (VAT 7% hardcode); `netamount_after_vat = before + vat`; `prevoius_discount_amount += extra_discount_amount`; `previous_discount_value_per_unit += extra_discount_per_unit`; `receive_unit = delivery_unit`; `flow_refdetailorderno = detailOrderNo`; คัด `so_cost_per_unit` (IB: `po_cost_per_unit`, `stocktypeCode`, `storagelocationCode`)
  4. คืน OB 1 ใบ; ถ้าไม่พบ SO → คืน `MaterialItem` ของ SO (ว่าง) — ผลไม่ชัดจากโค้ด
- **edge**: ออกแบบสำหรับ SO/PO บรรทัดเดียว — ถ้ามีหลายบรรทัดทุกบรรทัดได้ qty รวมทั้งหมด

### 5.3 ต้นทุนบรรทัดสินค้าจากรายการ SKU: `Update_Cost_OBMat_from_SkuItem($F, md)`, `Update_Cost_IBMat_from_SkuItem($F, md)`
- **เรียกจาก**: `PluginControllerFacade` action ชื่อเดียวกันใน `predefineaction/Update_Cost_From_GR_GI.xml`, `Update_Cost_From_GR_GI_NEW.xml`, `Update_Cost_From_GR_GI_Trade.xml` (BP GR/GI เช่น `GEN_MM_001_GR_NEW`, `GEN_MM_002_GI_NEW`, `TRADE_MM_001_GI`, `CANCEL_GI`) เงื่อนไข `$VG.MOVEMENTTYPE_GI_SKUITEM` (OB) / `MOVEMENTTYPE_GR_SKUITEM` (IB) มี `"(<movementtypeCode>)"`
- **ขั้นตอน**: `md` = GI/GR; โหลด OB/IB จาก `md.flow_refdocno` (ว่าง → ไม่ทำ); `sum_q = Σ SkuItem.quantity`, `sum_c = Σ SkuItem.cost_amount`; ถ้า `MaterialItem` มี **1 บรรทัด**: `cost_per_unit = divide(sum_c, sum_q)`, `cost_amount = cost_per_unit × quantity` (ไม่ปัด) → update OB/IB; หลายบรรทัด → ไม่เปลี่ยน
- system parameter: อ่าน `MOVEMENTTYPE_OB_SKUITEM` แต่ไม่ได้ใช้ค่า

### 5.4 ตรวจ SKU ตรงกับบรรทัดสินค้า: `checkOBMaterialItem_SkuItem(md)` / `checkIBMaterialItem_SkuItem(md)` / `checkMaterialItem_SkuItem($F, txno, facade)`
- คืน `null` = ผ่าน หรือ `HashMap{"ERROR": <ฟิลด์>}`: ทุกบรรทัด `MaterialItem` ต้องกลุ่มสินค้า (`materialgroupcode`) เดียวกัน (`"MaterialItem.materialgroupCode"`); ทุก `SkuItem` ต้องกลุ่มเดียวกับบรรทัดแรก (`"SkuItem.materialgroupCode"`); `Σ handling_quantity` ของ SKU ต้องเท่ากับของ MaterialItem (`"SkuItem.quantity"`); exception → `null` (ผ่าน)
- เรียกจาก JSP `wf-checkcondition-ob_ob5.jsp`, `wf-checkcondition-ib_ib5.jsp`, `checkMatSkuItem.jsp`

### 5.5 ยอดคงเหลือเอกสาร GD: `checkBalanceGDDetail(txno, detailorderno)`, `checkBalanceGD(giModel)`, `checkOverOutstandingGD(giModel)`
- `select b.materialcode, b.detailorderno, b.quantity, b.order_unitCode, b.withdraw_unit, b.sell_unit, (b.quantity-(b.withdraw_unit+b.sell_unit)) balance from gdgd a inner join gdgdmaterialitem b on a.id=b.gdid where a.txno=:txno and b.detailorderno=:no`
- `checkBalanceGD` = list ยอดคงเหลือของบรรทัด GD ที่บรรทัด GI อ้าง (`flow_refdocno`, `flow_refdetailorderno`); `checkOverOutstandingGD` = false ถ้าบรรทัด GI ใด `quantity > balance` (ไม่มีผู้เรียก)
- เรียกจาก JSP `wf-checkcondition-mm.jsp`, `plugincorefunction.jsp`

## 6. สัญญาฝาก/ดอกเบี้ยรายวัน และ customer profile (`GoldAPIFunction`) — ไม่มีผู้เรียกแล้ว
ไม่มีผู้เรียกจาก XML/Java/JSP; ใช้ฐาน JNDI `java:/GOLDCENTERDS` ตาราง `customerprofile`, `contractmovement`, `contractduedate`, `contract_calculate_interest` — สรุปสูตรไว้เผื่อ BA ต้องการฟีเจอร์ดอกเบี้ยสัญญา
- `updateCustomerProfile(md)`: upsert `customerprofile` ตาม `code` (ชื่อ, taxid, ช่องทางติดต่อ, ที่อยู่, social, `taxid_expire_date`)
- `postContractMovementByModel(md)`: INSERT `contractmovement` 1 แถวต่อ index i (รวมบรรทัดที่ i ของ `MaterialItem`/`PaymentItem`/`ReceiveItem`; `loan = netamount_before_vat`) แล้วสร้างงวดแรก `postContractDueDate(..., startdate = start_deposit_date, duedate = start+30 วัน, period=1, loan=Σloan)`; อัตราดอกเบี้ย = condition `discount_value` ของ OB `OB-12` สินค้า `S17-1901` ÷ 100
- `postContractCalculate(d)` ดอกเบี้ยรายวันต่อสัญญา (`contractduedate status in ('A','U')`, ต้องเจองวดปัจจุบัน 1 แถวพอดี; งวดเก่ากว่าถูกตั้ง `S`):
  `balance_loan = (status='U' ? loan_amount : ยอดของวัน d−1)`; `compound = compound(d−1)` (+`interest_net(d−1)` ถ้า `d = duedate+1`; =0 ถ้างวดใหม่มี `interest_amount`); `interest_day = interest_rate/365 × (balance_loan + compound)`; `interest_net = interest_net(d−1) + interest_day + change_interest` → INSERT `contract_calculate_interest` (ทศนิยม 5, ไม่ปัด), งวด `U` → `A`; ถ้าวันก่อนไม่ได้รันยอดสะสมเริ่มจาก 0

## 7. POS → ใบกำกับภาษี outlet และแต้มโปรโมชั่น

### 7.1 `GoldFunction.copyPOSToOutletVat($F, facade_Name, list_txno, depstatus, full_invoice[, status="draft"])`
- **จุดประสงค์**: ออกเลขใบกำกับ (`internal_refdocno`) ให้เอกสาร POS และคัดลอกเป็นเอกสารใบกำกับของ outlet กลางที่ออก VAT
- **เรียกจาก**: `predefinemapping/CopyPOSOB_To_OutletVat.xml` (BP `GEN_POS_005_POSIV`) `copyPOSToOutletVat($F, "PosoutbounddeliveryFacade", $M.posob_txno, "01", "Y")` → เก็บผลใน `extra_field`; JSP `pos_update_internal_refdocno.jsp`
- **ขั้นตอน**:
  1. `outlet = getSystemParameterAdmin("OUTLET_DELIVER_VAT")` — ว่าง → ไม่ทำอะไร คืน `"SUCCESS"`
  2. `depstatus="01"`: `type = internal_refdoctype = "IV"` (`full_invoice="Y"` → `"IVS"`); โหลด Outlet → `branchCode`, `storagelocationCode`; อื่น → `type=""`, `internal_refdoctype="IN"`
  3. ตาราง = ชื่อ facade ตัด `Facade` ตัวเล็ก ซ้ำ 2 ครั้ง (เช่น `posoutbounddeliveryposoutbounddelivery`)
  4. ต่อ `txno` ใน `list_txno` (คั่น `|`): `key = "PI"` ถ้า `txType="POSIB"` ไม่งั้น `"PB"`; ถ้า depstatus=01 และเอกสารเป็น `depstatus='01'` อยู่แล้ว → ข้าม
  5. เลขที่: `x = "<key>-<type><yyyymm ของ txDate>-"` แล้ว `internal_refdocno = x + running 4 หลัก` (ตัวนับ `depstatus_<x>`) เช่น `PB-IVS202612-0001` (กลไก `$AUTOCOUNT` ดู `../03-numbering.md`)
  6. `UPDATE <table> set internal_refdocno, internal_refdoctype, depstatus where txno=:txno`
  7. ถ้า depstatus=01: clone เป็นเอกสารใหม่ `txType` = `POSOBIV`/`POSOBIVS` (POS OB, full invoice), `POSIBUIV` (`PosinbounddeliveryupdateFacade`), อื่น `POSIBIV` (+`typeposib = movementtypeCode`); ตั้ง `status=draft`, `internal_refdocno/type`, `depstatus`, `taxinvoice_txno = txNo ใหม่` (ถ้าไม่ใช่ full invoice), สาขา/outlet/คลัง = ของ outlet VAT ทั้งหัวและบรรทัด; แล้ว `import_status='Y'`
- **คืนค่า**: `"SUCCESS"`; exception → `"ERROR"` (เอกสารที่ทำไปแล้วก่อนหน้าไม่ถูกย้อน)

### 7.2 แต้มโปรโมชั่น: `PromotionPointFunction.getPromotionPoint(md)`, `getPromotionPointAllMaterial(md)`
- **เรียกจาก**: JSP `customize2/posinterface/posinterfacereportjson.jsp` เท่านั้น (ส่ง `doctype="OB"`, `txtype="OB"`, `movementtypecode` เช่น `"OB-03"`, `vattype="1"`)
- **input** (Model): `field_name`, `vattype`, `txdate`, `movementtypecode`, `doctype`, `txtype`, `barnchcode` (สะกดตามนี้), `suppliercode`, `outletcode`, `items[]{amount, materialcode, order_unitcode}` (แบบ AllMaterial ใช้ `amount` ระดับหัว และ material ว่าง)
- **ขั้นตอน**: ต่อบรรทัด `rate = F02_02_getPriceConditionData(doctype, txtype, txdate, movementtypecode, vattype, field_name, branch, outlet, supplier, material, …, order_unitcode, …).return_value` (= จำนวนบาทต่อ 1 แต้ม จาก condition ของ pricing procedure — `CORE-pricing-promotion.md`); `point = rate>0 ? amount / rate : 0`; รวมทุกบรรทัด; ถ้า `field_name="point"` → `floor(รวม)` (ปัดลงหลังรวม ไม่ใช่ต่อบรรทัด)
- edge: ไม่พบ condition (`md_price=null`) → NullPointerException ส่งต่อผู้เรียก; การลงยอดแต้มจริงอยู่ ledger `postmemberpoint` (`../02-posting-engine.md`) ไม่ใช่คลาสนี้
- `MemberFunction` เป็นคลาสว่าง (ไม่มีเมธอด)

## 8. KYC นิติบุคคล / ลงทะเบียน / O2O / margin / เติม-ถอน / webhook / แจ้งเตือน (`KYCCorporation` บรรทัด 1–2230)

ต้นทาง `red/plugin/core/KYCCorporation.java` (decompiled); Netting อยู่ §9/§10. เอกสาร: [Ggwkyccorporation](../../documents/GOLD/Ggwkyccorporation.md), [Ggwcustomermargin](../../documents/GOLD/Ggwcustomermargin.md), [Traderpartner](../../documents/GOLD/Traderpartner.md); process [GEN_GGW_KYCCorporaTion](../../processes/GOLD/GEN_GGW_KYCCorporaTion.md), [GEN_GGW_CUSTOMERMargin](../../processes/GOLD/GEN_GGW_CUSTOMERMargin.md) ([_Special](../../processes/GOLD/GEN_GGW_CUSTOMERMargin_Special.md), [_Temporally](../../processes/GOLD/GEN_GGW_CUSTOMERMargin_Temporally.md))

### 8.0 Datasource, config, connector

- `querydata(sql, datatype)`: default pool (`java:/REDDS`); ขึ้นต้น `select ` → `Models` (คอลัมน์ตัวพิมพ์ใหญ่) ไม่งั้น `executeUpdate`; exception throw ต่อ; autocommit ทีละคำสั่ง (ไม่มี transaction)
- `get_redapivariable(group, name)` (บรรทัด 4213): `SELECT variable_group, variable_name, variable_value, variable_data_type FROM redapivariable WHERE variable_group=:g AND variable_name=:n ORDER BY variable_name` → `variable_value` แถวแรก (error → `""`); §8 ไม่ใช้ — §9/§10 อ่าน `GOLDX_SO`.{salepersonCode, materialPayCode, receiveMethodCode}, `GOLDX_PO`.{purchasegroupCode, request_personCode, request_departmentCode, materialPayCode}, `GOLDX_RV`.{receiveMethodCode, receiveMethodCode_cashbalance}, `GOLDX_PV`.{paymentMethodCode, paymentMethodCode_cashbalance}
- `CoreFunction.getSystemParameter(KEY)`: `systemparametersystemparameter a JOIN systemparametersystemparameterparamitem b ON a.id=b.systemparameterid WHERE a.code='GLOBAL' AND b.KEYNAME=:KEY ORDER BY detailorderno LIMIT 1` (error → `""`)

| system parameter | ใช้ทำอะไร |
|---|---|
| `HTTP_API_RegisterCORPORATION_PROCESS` | base URL GoldX `[internal host]` — ย่อว่า `[base]` |
| `HTTP_API_O2O_Acewebservice` | base URL O2O acewebservice `[internal host]` |
| `GOLDX_REGISTER_PROMOCODE` | `promotionCode` ตอนลงทะเบียน + ต่อท้ายเลขอ้างอิง `<txNo>-<PROMOCODE>-<ggwcustomerid>` ของทุก API margin/wallet |
| `GOLDX_REGISTER_BRANCH_O2O_ID` / `…_DEPARTMENT_O2O_ID` | id สาขา/แผนก O2O ลูกค้าใหม่ (ว่าง → 0) |
| `GOLDX_CUSTOMERTYPE_CREATE_USERADMIN` | customertypeCode ที่ต้องสร้าง SA account |
| `GGW_GR_GoldAvailible_Goldtype965` / `…Goldtype999` | รายการ materialCode คั่นและครอบด้วยเครื่องหมาย pipe (ค้นด้วย `indexOf("\|"+code+"\|")`) |
| `AR2_SENDMAIL_AUTH_EMAIL` | auth_email แจ้งเตือน KYC |
| (XML/JSP) `ERP_SERVER_TRADER` (`$VG`), `GOLDX_GOLD_USED_MARGINTYPE`, `GOLDX_GOLD_GOLDMARGIN_GOLDTYPE` | สวิตช์ trader / margin แบบเงินหรือทอง (965/9999) |

**connector** (§12; `RF` = `APIRestfulConnectorRF`, ที่เหลือ = `APIRestfulConnector`) — timeout 20 s, JSON body, error ถูกกลืนเป็นสตริง (ไม่ throw)

| connector | verb | auth | คืนค่า |
|---|---|---|---|
| `RF.processAPICallout_Register` | POST | ไม่มี | 200→`""`, อื่น→`"<code>"`, exception→`"error"` |
| `RF.processAPICallout_KYC_ERP` | POST | Bearer `[REDACTED]` (token จาก `HTTP_API_GET_KYC_TOKEN`) | 200→body, อื่น→`"<code>"` |
| `RF.processAPICallout_fromERP_ByUserToken` | POST | Bearer admin (`GOLDX_HTTP_API_TRADEX`+`/security/login`) | 200→body, อื่น→`"<code>"` |
| `processAPICallout` | POST | static key `[REDACTED]` | body เสมอ |
| `processAPICallout_post` / `_post_ByUserToken` | POST | static key / Bearer admin | `"<code>"`/`"error"` |
| `processAPICallout_get` / `_get_ByUserToken` | GET | static key / Bearer admin | body |

**กติการ่วม**: ข้อความไทยบางฟิลด์ผ่าน `tis2UTF8.convert()` (ERP เก็บ TIS-620); `kyc_type="juristic"` → ใช้ `kyc_juristic_contact_tel/_email` แทน `mobile_no/email`, `juristic_name` แทนชื่อ, `juristic_tax_id` แทน `tax_id_no`, `AddressJuristicItem` แทน `AddressNormalItem`; username = เบอร์ (ถ้าไม่ว่าง) ไม่งั้นอีเมล; ggwcustomerid = id ลูกค้าฝั่ง GoldX; trader partner `code` = `businesspartnerCode`

---

### 8.1 ลงทะเบียน / KYC นิติบุคคล (Ggwkyccorporation)

bp `GEN_GGW_KYCCorporaTion`/`_2level` → predefineaction `GEN_GGW_KYCCorporaTion_M_Register` รัน mapping ไม่มีเงื่อนไข: `001_Register` (`API_RegisterCorporation`, username/password) → `002_KYC` (`ggwcustomerid = API_KYCCorporation`) → `003_addAccountMargin` (§8.3) → `004_setDataFromO2O` (`departmentname`, §8.2); แยก predefineaction `…_005_SendEmailandSMS` (`ERP_SERVER_TRADER="Y"`) → `KYCInsertSendNoti` (§8.7). ก่อนอนุมัติ JSP เช็ค `check_RegisterByKey` + `check_RegisterGgwgroup`

#### `API_RegisterCorporation(Model) : String`
- **เรียกจาก** `GEN_GGW_KYCCorporaTion_001_Register.xml` (`$M`=Ggwkyccorporation) — สร้างบัญชีลูกค้า GoldX
- **API**: `POST [base]/oauth/create-customer-account?lang=th` (`RF.processAPICallout_Register`) `{ phoneNumber, email, password, promotionCode:<GOLDX_REGISTER_PROMOCODE>, fcmToken:"[REDACTED]", os:"", deviceId:"[REDACTED]", createType:"ERP", customerInfoList:{…} }`
- **คืน** `""` เสมอ — ผล HTTP ถูกทิ้ง ล้มเหลวไม่หยุด workflow
- `customerInfoList` (`setJSONUpdateCustomer_regis`): `{ ms_branch_id:<GOLDX_REGISTER_BRANCH_O2O_ID|0>, ms_department_id:<…DEPARTMENT_O2O_ID|0>, ms_customer_group_id:<getcustomergroupbyid.id|0>, addressDTOList:[], expiration_date:idcard_expire_date, occupationid:occupationId, passport_number:"", id_card_photo:"", selfe_with_id_card:"", creditterm_buy, creditterm_sell, first_name, lastname, personal_id, phone_number, birth_date, language:"THAI", ms_prefix_id, email }`
  - บุคคล: `first_name_thai`, `last_name_thai`, `tax_id_no`, `mobile_no`, `birth_date`, `email`; `ms_prefix_id` = `prefix` "1"/"2"/"3" → 1/2/3 อื่น 1
  - นิติบุคคล: `juristic_name`, `""`, `juristic_tax_id`, contact tel, `birth_date = new java.sql.Date(1900,1,1)` (ปี+1900, เดือน 0-based ⇒ **3800-02-01**), prefix 1, contact email
  - วันที่เป็น object `java.sql.Date` ใน JSON — รูปแบบสตริงขึ้นกับ org.json (ไม่ชัดจากโค้ด); exception ถูกกลืน

#### `Update_After_RegisterCorporation(Model, String retStr) : String`
- เรียกจาก `…001_Register.xml` สองครั้ง: `"username"` → username (นิติบุคคลใช้ contact tel/email); `"password"` → `sourceMD.password`; อื่น → `""` (ไม่เรียก API)

#### `API_KYCCorporation(Model) : String`
- **เรียกจาก** `GEN_GGW_KYCCorporaTion_002_KYC.xml` → `ggwcustomerid` (Integer) — อนุมัติ KYC (APPROVE + กลุ่ม + สินค้า + ที่อยู่)
1. `POST [base]/security/customer/update-customer?lang=th` (`RF.processAPICallout_KYC_ERP`) JSON `setJSONUpdateCustomer` — ผลไม่ถูกตรวจ
2. sleep 5 s → `POST [base]/security/customer-address/update` JSON `setJSONUpdateCustomer_Address` → `new JSONObject(ผล)`: ไม่ใช่ JSON (`"500"`, `""`) **throw → mapping ล้ม**
3. คืน `"" + customerId` (stddata `getggwcustomerbykey`; ไม่พบ `"0"`)
4. `GOLDX_CUSTOMERTYPE_CREATE_USERADMIN.indexOf(customertypeCode) > 0` และ `sellingagent_branch ≠ ""` → sleep 5 s → `apiAdminCreateUser` (บั๊ก: `> 0` ⇒ รหัสที่อยู่ต้นสตริงไม่ถูกนับ)

#### `setJSONUpdateCustomer` / `setJSONUpdateCustomer_Address` (helper)
- stddata `getggwcustomerbykey` → `id`, `sv_auth_ms_customer_id` (แถวแรก); `retMD.ggwcustomerid = id`
- update-customer: `{ customerId:id, authCustomerId, customerStatus:"APPROVE", pin, branchId:<GOLDX_REGISTER_BRANCH_O2O_ID|0>, customerGroupId:<getcustomergroupbyid.id; เซ็ต sourceMD.ggwcustomergroupID>, addressDTOList:[{addressType, country:0, address1, address2:"", province, district, subDistrict, cityTownship:"", stateProvince:"", postCodeZipCode}], customerProductDTOList:[ทุกแถว getcustomerproductitem: {id:0, active, productId:ggwproductid, canTransfer:can_transfer, canTopUp:can_top_up, canBuy:can_buy, canSell:can_sell}], customerEditDTOList:[] }`
- address-update: `{ boCustomerId:id, authCustomerId, addressDTOList:[{id:0, …เหมือนบน แต่ country:1, sameAsIdCard:false}] }`
- exception ใน helper ถูกกลืน (JSON อาจไม่ครบ)

| แหล่ง | `address_type` | addressType | address1 | province/district/subDistrict/zip |
|---|---|---|---|---|
| `AddressNormalItem` | `regist` | `ADDRESS_AS_ID_CARD` | `addr_no + " " + addr_m + " " + addr_building + " " + addr_alley + " " + ddr_road` | `addr_provinceID`, `addr_districtID`, `addr_s_districtID`, `addr_zip_code` |
| `AddressNormalItem` | `current` | `CURRENT_ADDRESS` | เหมือนบน | เหมือนบน |
| `AddressJuristicItem` | `juristic` | `CURRENT_ADDRESS` | `juristic_addr_no/_m/_building/_alley/_road` | `juristic_addr_provinceID/_districtID/_s_districtID/_zip_code` |

- บั๊ก: ถนนบุคคลอ่าน `ddr_road` (สะกดผิด ไม่ใช่ `addr_road`) → มักว่าง; `address_type` อื่นถูกข้าม

#### `apiAdminCreateUser(sourceMD, user_name, phone, email, ggwCustomerId) : JSONObject` (จาก `API_KYCCorporation` เท่านั้น)
- `POST [base]/security/user/create-sa-account` (`processAPICallout_post_ByUserToken`) `{ boUserId:null, firstName:tis(first_name_thai|juristic_name), lastName:tis(last_name_thai|"-"), ggwCustomerId:<long>, ggwBranchId:<getbranchbyCodefromERP(sellingagent_branch).id|0>, phoneNumber, email }`
- บั๊ก: connector คืน `"200"` → `new JSONObject("200")` throw → คืน `null` เสมอ (ไม่มีผู้ใช้ค่า)

#### ตัวตรวจก่อนอนุมัติ (JSP เท่านั้น)

| เมธอด | ตรรกะ | ผู้เรียก / ข้อความ |
|---|---|---|
| `check_RegisterByKey(Model)` | `getggwcustomerbykey` ไม่พบ → `true`; ต้อง `txType="KYC"` ไม่งั้นค้น phone=0,email=0 | `wf-checkcondition-register.jsp` `GEN_GGW_KYCCorporaTion` flow 4 / `_2level` flow 4,6 → "กรุณาตรวจสอบข้อมูล Email/เบอร์โทรศัพท์นี้ มีการลงทะเบียนแล้ว" |
| `check_RegisterByKey(txType, mobile_no, email, kyc_type, contact_tel, contact_email)` | สร้าง Model แล้วทำเหมือนบน | `check_RegisterByKey.jsp` (AJAX, `ERP_SERVER_TRADER="Y"`; ซ้ำ → `"same"`) |
| `check_RegisterGgwgroup(Model)` | `getcustomergroupbyid` id=0 → `"NotMAP"`; เซ็ต `ms_customer_group_id`, `getcustomergroupproductbyid` ว่าง → `"NotHaveProduct"`; ผ่าน `""` | `wf-checkcondition-register.jsp` |
| `check_GGWBranchByERP(sellingagent_branch)` | `getbranchbyCodefromERP` → `{code, name}` แถวแรก (ไม่พบ → ว่าง) | `check_GGWBranchByERP.jsp` (AJAX) |

---

### 8.2 stddata จาก O2O และสร้าง Business Partner ใน O2O

#### `getStdDataFromO2O(String apiName, Model aMD) : Models`
- `GET [base]/stddata/<apiName>?<query>` (`processAPICallout_get`); ค่าต่อสตริงตรง ไม่ URL-encode; ใช้เกือบทุกเมธอดใน §8–§10

| apiName | query ← ฟิลด์ต้นทาง | ฟิลด์ผลที่ใช้ |
|---|---|---|
| `getggwcustomerbykey` | `phone=&email=` ← `txType="KYC"`: `mobile_no`/`email` (นิติบุคคล contact; ว่าง → `''`); อื่น → `0`/`0` | `id`, `sv_auth_ms_customer_id`, `ms_department_id` |
| `getbranchbyERPId` | `branchid` ← `branchID` | (§9/§10) |
| `getcustomergroupbyid` | `customergroupid` ← `vendorgroupID`; `iscustomer` → `customergroupID` | `id` |
| `getcustomerproductitem` | `customergroupid` ← `ggwcustomergroupID` | `active, ggwproductid, can_transfer, can_top_up, can_buy, can_sell` |
| `getDepartmentByCusID` | `customer_id` ← `ggwcustomerid` | `ms_department_name` |
| `getBusinesspartnerByCode` | `businesspartnercode` ← `businesspartnerCode` | (นับแถว) |
| `getggwcustomerdatabyid` | `customer_id` ← `ggwcustomerid` | `email`, `phone_number` |
| `getbranchbyCodefromERP` | `ggwbranchcode` ← `sellingagent_branch` | `id`, `code`, `name` |
| `getcustomergroupproductbyid` | `ms_customer_group_id` | (นับแถว) |
| `getwalletidbyggwcustomerid` | `ggwcustomerid` | (§10) |
| อื่นๆ | URL ลงท้าย `/stddata/` | |

- response `{ "result": [ {...} ] }` → 1 Model/object (`toString()`; JSON null → `"null"`); body ว่าง → Models ว่าง; ไม่ใช่ JSON/ไม่มี `result` → **throw**

#### `getStdDataFromO2O_byKey(sourceMD, apiName, fieldName) : String`
- `GEN_GGW_KYCCorporaTion_004_setDataFromO2O.xml` `("getDepartmentByCusID","ms_department_name")` → `departmentname`; ฟิลด์ของแถวแรก (ไม่มี → `""`)

#### `check_BusinesspartnerO2O(Model) : boolean`
- predefineaction `GEN_GGW_M_Margin_001_CreateCustomerTrader.xml` เงื่อนไข `isvendor && check_BusinesspartnerO2O(...)` ก่อน `GEN_GGW_Margin_007_CreateBusinesspartnerO2O`; `getBusinesspartnerByCode` ไม่มีแถว → `true`

#### `API_CreateBusinessPartnerO2O(WFFunctionImpl $F, Model marginMD) : String`
- **เรียกจาก** `GEN_GGW_Margin_007_CreateBusinesspartnerO2O.xml` (`$M`=Ggwcustomermargin) — สร้าง vendor ใน O2O ตาม BP ของ ERP
- **input**: `marginMD.flow_refdocno` → `$F.getModel("GgwkyccorporationFacade", …)` (`kyc_type, businesspartner_code, vendorgroupCode, ggwcustomerid, first_name_thai, tax_id_no, mobile_no, email, fax` +นิติบุคคล); `marginMD.creditterm_buy`, `txNo`
- **SQL** (`loadBusinesspartnerInfo`): `select a.id, a.code, a.customergroupcode, a.vendorgroupcode, a.name, a.taxid, a.address, a.city, a.zipcode, a.country, a.mobile from businesspartnerbusinesspartner a where a.code = :businesspartner_code`
- **ที่อยู่**: บุคคล — วนทุกแถว `AddressNormalItem` (ไม่ดู address_type) **แถวสุดท้ายชนะ**: `address = addr_no addr_m addr_building addr_alley addr_road`, `city = addr_provinceName`, `zipcode = addr_zip_code`; นิติบุคคล — แถว `juristic` ใช้ `juristic_addr_*`, `city = juristic_addr_provinceName`; `country = ""` เสมอ
- **API**: `POST [HTTP_API_O2O_Acewebservice]/red/acewebservice/apiadmin/apidata/createbusinesspartner.jsp` (`processAPICallout_post(url, json, txNo)`) `{ status:"", removestatus:"", createby:"", code:<businesspartner_code>, name:tis(firstname), usagestatus:"release", reportname:tis(firstname), taxid, phone, mobile:"", fax(นิติบุคคล ""), email, address, zipcode, city, country:"", branchno:"00000", branchname:"สำนักงานใหญ่", iscustomer:"N", isvendor:"Y", is_vatregistration:"Y", is_matchorder:"Y", customergroupcode:"", vendorgroupcode, registertype:"บุคคลธรรมดา"|"นิติบุคคล", duedate:"", creditterm:"<creditterm_buy>", businesspartner_erp:"<businesspartnerbusinesspartner.id|0>", ggwcustomerid:"<id>" }` (ข้อความไทยผ่าน tis; ส่งแค่ชื่อต้น ไม่มีนามสกุล; ตัวเลขเป็น string)
- **คืน** `""` เสมอ; exception ถูกกลืน

---

### 8.3 บัญชี margin (สร้าง / USD / เปิดใช้งาน)

`API_CreateAccMargin` / `API_CreateAccMarginUSD` / `API_ActiveAccMargin` `(Model) : String` — input `ggwcustomerid`, `txNo` (`ggwcustomerid = 0` → ไม่เรียก); POST `processAPICallout` JSON `{ customerId:<ggwcustomerid>, txNo:<txNo ต่อท้าย> }`

| เมธอด | path | txNo ที่ส่ง | เรียกจาก / เงื่อนไข |
|---|---|---|---|
| `API_CreateAccMargin` | `/cust/account/margin/req` | `<txNo>-<PROMOCODE>-<id>` | `GEN_GGW_KYCCorporaTion_003_addAccountMargin.xml` (หลัง 002) |
| `API_CreateAccMarginUSD` | `/cust/account/margin/requsd` | `<txNo>-USD-<PROMOCODE>-<id>` | `GEN_GGW_Margin_010_ActiveAccMarginUSD.xml` (`$M`=Ggwcustomermargin) จาก `GEN_GGW_M_Margin_001_CreateCustomerTrader`: (open และ `currencyCode="USD"`) หรือ (USD และ trader partner release/ไม่ remove มี `creditlimit_buy_usd+creditlimit_sell_usd+temporally_creditlimit_buy_usd+temporally_creditlimit_sell_usd = 0` และ `margin_amount_usd = 0`) |
| `API_ActiveAccMargin` | `/cust/account/margin/active` | `<txNo>-<PROMOCODE>-<id>` | `GEN_GGW_Margin_010_ActiveAccMargin.xml`, `margin_cust_type="open"` |

- ผลแปลงเป็น `"error"`/`"200"` (`indexOf("error") > 0`) แล้ว **ทิ้ง** — คืน `""` เสมอ ไม่หยุด workflow

---

### 8.4 ยอดทองใน Trader partner (GoldMarginItem / GoldAvairableItem)

ไม่แตะ DB/API: รับ child list ของ trader partner (`$P.getProperty("GoldMarginItem"|"GoldAvairableItem")`) + `$M` → คืน list ใหม่ (clone) ที่ mapping เขียนทับ `traderpartnertraderpartnergoldmarginitem` / `…goldavairableitem` (`lookup="clear"`). กุญแจ (`goldtype`, `materialCode`, `order_unitCode`): เจอ → `quantity += qty × sign`; ไม่เจอ → เพิ่มแถว `qty × sign` (Revert ไม่เพิ่มแถว)

#### `MarginUpdateGoldTraderPartner(Models, Model marginMD) : Models`
- `GEN_GGW_Margin_002_UpdateCustomerTrader.xml` (→ `GoldMarginItem`) จาก `GEN_GGW_M_Margin_001_CreateCustomerTrader` (มี trader partner แล้ว); item: `goldtype, materialCode, order_unitCode, gold_qty`

| iscustomer | isvendor | margin_cust_type | item | sign |
|---|---|---|---|---|
| true | ใดก็ได้ | `open`/`deposit` | `GrItem` | +1 |
| false | true | `open`/`deposit` | `GiItem` | +1 |
| true | ใดก็ได้ | `withdraw` | `GiItem` | −1 |
| false | true | `withdraw` | `GrItem` | −1 |
| อื่นๆ (เช่น `temporary`) | | | — | คืน list เดิม |

#### `GRAvailibleUpdateGoldTraderPartner` / `GIAvailibleUpdateGoldTraderPartner` (+`…Revert`) `(Models, Model docMD) : Models`
- `GEN_GGW_P_GR_UpdateCustomerTrader[_undo].xml` (predefineaction `GEN_GGW_M_GR_UpdateCustomerTrader[_undo]`: `ERP_SERVER_TRADER="Y" && GR-46`), `GEN_GGW_P_GI_UpdateCustomerTrader[_undo].xml` (`ERP_SERVER_TRADER="Y" && GI-48`) → `GoldAvairableItem`. `GEN_GGW_M_GI_UpdateCustomerTrader_undo.xml` ใช้การเรียก `GIAvailibleUpdateGoldTraderPartnerRevert(...)` เป็นเงื่อนไขขั้นแรก (คืน Models ไม่ใช่ boolean — ไม่ชัดจากโค้ด)
- `movementtypeCode` ≠ `GR-46`/`GI-48` → คืน list เดิม; ต่อแถว `MaterialItem` (qty = `quantity`): `goldtype` = `"965"` ถ้า `GGW_GR_GoldAvailible_Goldtype965` มี `"|"+materialCode+"|"`, `"9999"` ถ้า `…Goldtype999` มี, ไม่งั้น `"other"` (GI ใช้พารามิเตอร์ชื่อ GR)

| เมธอด | quantity | แถวไม่เจอ |
|---|---|---|
| `GRAvailibleUpdateGoldTraderPartner` | `+qty` | เพิ่ม `+qty` |
| `GRAvailibleUpdateGoldTraderPartnerRevert` | `−qty` | ข้าม |
| `GIAvailibleUpdateGoldTraderPartner` | `−qty` | เพิ่ม `−qty` |
| `GIAvailibleUpdateGoldTraderPartnerRevert` | `+qty` (`-= qty × −1`) | ข้าม |

---

### 8.5 เติม / ถอน margin wallet (BUY / SELL / USD)

#### `API_MTopupBuySell(Model sourceMD, String topupType) : String`

| mapping (`$M`=Ggwcustomermargin) | arg | predefineaction / เงื่อนไข |
|---|---|---|
| `GEN_GGW_Margin_008_TopupMarginBuy` / `…Sell` | `"BUY"`/`"SELL"` | `GEN_GGW_M_Margin_003_APIMargin`: `margin_cust_type` = `open`/`deposit` |
| `GEN_GGW_P_CMG_Special_002_TopupBUY` / `…SELL` | `"BUY"`/`"SELL"` | `GEN_GGW_M_CMG_Special_002_UpdateTraderPartner`: `CMGS-01` และ (`special_buy`>0 หรือ `special_buy_965`>0 หรือ `special_buy_999`>0) / sell เช่นกัน |
| `GEN_GGW_P_CMG_Temporally_002_TopupBUY` / `…SELL` | `"BUY"`/`"SELL"` | `GEN_GGW_M_CMG_Temporally_001_UpdateTraderPartner`: `CMGT-01`/`CMGT-02` |

1. `amount` (default `margin_amount`):

| txType | movementtypeCode | topupType | amount |
|---|---|---|---|
| `CMGT` | `CMGT-01` | ใดก็ได้ | `temporally_buy` |
| `CMGT` | `CMGT-02` | ใดก็ได้ | `temporally_sell` |
| `CMGS` | `CMGS-01` | BUY/SELL | `special_buy`/`special_sell` |
| `CMG` | `CMG-04` | BUY/SELL | `marketprice_buy`/`marketprice_sell` |
| อื่นๆ | | | `margin_amount` |

   (Java ไม่อ่าน `special_*_965/_999` ที่ XML ใช้เป็นเงื่อนไข)
2. path/remark: `/marginwalletbuy/mtopupauto` `TopupBUY`, `/marginwalletbuyusd/mtopupauto` `TopupBUYUSD`, `/marginwalletsell/mtopupauto` `TopupSELL`, `/marginwalletsellusd/mtopupauto` `TopupSELLUSD`
3. `txno = <txNo>-<PROMOCODE>-<id>`; USD ต่อท้ายอีก `-USD-<PROMOCODE>-<id>` (ซ้ำสองชุด ต่างจาก `API_CreateAccMarginUSD`)
4. เรียกเฉพาะ `margin_cust_type` ∈ {`open`,`deposit`,`temporary`}: `POST [base]<path>` (`RF.processAPICallout_fromERP_ByUserToken`) `{ customer_id:<ggwcustomerid>, account_id:<ggwcustomerid>, amount, fee:0, bankbookid:0, bank_customer:0, account_number_customer:"1234", receivemethodtypeid:0, remark, path_img:"", paydatetime:<Timestamp now>, transactionnumber:<txno>, transactiontype:"BUY"|"SELL" }`
5. คืน `""` (ผลทิ้ง) + `callWebhook("TopupWithdrawMargin")` (no-op)

#### `API_MWithdrawBuySell(Model, String topupType) : String`
- **เรียกจาก** `GEN_GGW_Margin_009_WithdrawMarginBuy`/`Sell` (`margin_cust_type="withdraw"`), `GEN_GGW_P_CMG_Special_002_WithdrawBUY`/`SELL` (`CMGS-02` และ special_*>0)
- ต่างจาก Topup: amount `CMGS-02` → `special_buy`/`special_sell`, `CMG-05` → `marketprice_buy`/`marketprice_sell`, อื่น `margin_amount`; path `/marginwalletbuy|buyusd|sell|sellusd/withdrawauto`, remark `WithdrawBUY`/`WithdrawBUYUSD`/`WithdrawSELL`/`WithdrawSELLUSD`; เรียกเฉพาะ `margin_cust_type="withdraw"`; JSON `{ customer_id, account_id, amount, fee:0, remark:"<remark>@<txno>@", bank_customer:0, account_number_customer:"1234" }` (ไม่มี `transactionnumber` — เลขอยู่ใน remark)

#### `sufficientwallet(int ggwcustomerid, double amount, String side) : Boolean`
- **เรียกจาก** `wf-checkcondition-register.jsp` (withdraw): `GEN_GGW_CUSTOMERMargin` flow 4 — `CMG-03` (`margin_amount`, แบบทอง `margingold_amount`) ทั้ง BUY/SELL, `CMG-05` (`marketprice_buy`/`_sell`, แบบทอง `_965`/`_999` ตาม `GOLDX_GOLD_GOLDMARGIN_GOLDTYPE`); `GEN_GGW_CUSTOMERMargin_Special` flow 4 — `CMGS-02` (`special_buy`/`_sell`). false → "ไม่สามารถลดวงเงินได้ เนื่องจากวงเงินไม่พอ"
- `GET [base]/marginwalletbuy|marginwalletsell/sufficientwallet/<ggwcustomerid>?amount=<amount>` (`processAPICallout_get_ByUserToken`) → `result.sufficent` (สะกดตามนี้) = `"true"` → true
- edge: body ไม่ใช่ JSON → throw ไป JSP; `Double.toString` → ≥ 10,000,000 เป็น `1.0E7`

---

### 8.6 คืน margin จาก RV/PV และตัดวงเงินชั่วคราว CMGT

#### `MTopupReturnMargin(Model sourceMD, String topupType, String f_amount_name, String f_businesspartnerName, boolean isWebhook) : String`
- **เรียกจาก** `GOLDX_TRADE_P_003_RV_ReturnMarginSell.xml` `($M=Rv,"BUY","pay_amount","payer_businesspartnerCode",true)` — `RV-29|RV-32` หรือ `document_categoryCode="DT-RV-31-2"` (bp `GEN_FI_006_RV`); `GOLDX_TRADE_P_005_PV_ReturnMarginBuy.xml` `($M=Pv,"SELL","pay_amount","payee_businesspartnerCode",true)` — `ERP_SERVER_TRADER="Y"` และ `PV-28|PV-29|PV-30` (bp `GEN_FI_002_PV`). (RV เติม wallet **BUY**, PV เติม **SELL**)
1. `getGgwcustomerID`: `select a.GGWCUSTOMERID as ggwcustomerid from traderpartnertraderpartner a where a.BUSINESSPARTNERCODE = :bpCode` (แถวแรก, ไม่พบ 0)
2. `set_txNo = txNo-PROMOCODE-ggwcustomerid`
3. `amount = sourceMD[f_amount_name]`; txType `PV`/`RV` → `amount = Σ MaterialItem.pay_amount` ที่ `flow_refdoctype` ∈ {`AP1`,`AR1`}
4. `amount = findReturnMaginFromTraderPartner(amount, bpCode, topupType, txNo)` — ทำเสมอแม้ ggwcustomerid=0
5. `ggwcustomerid ≠ 0` → POST `/marginwalletbuy/mtopupauto` (`TopupBUY`) / `/marginwalletsell/mtopupauto` (`TopupSELL`) JSON เหมือน `API_MTopupBuySell` (`transactionnumber=set_txNo`, ไม่มี USD); `isWebhook` → `callWebhook("TopupReturnMargin")` (no-op); คืน `""`

#### `findReturnMaginFromTraderPartner(double amount, String traderCode, String topupType, String txno) : double` (จาก MTopupReturnMargin เท่านั้น)
- SQL (`loadTraderPartnerInfo`): `select a.code, a.temporally_creditlimit_buy, a.temporally_creditlimit_sell, ggwcustomerid from traderpartnertraderpartner a where a.code = :traderCode`
1. `margin = temporally_creditlimit_buy` (BUY) / `_sell` (SELL); ไม่พบ → 0
2. `margin = 0` → คืน `amount` (ไม่ log)
3. `margin ≥ amount` → `return_amount = margin − amount`, `fifo = amount`; `margin < amount` → `return_amount = amount − margin`, `fifo = margin` (บั๊ก?: กรณีแรกคืน `margin − amount` ไม่ใช่ 0 — ยืนยันกับ BA)
4. `INSERT INTO log_rv_return_maginsell (rv_txno, topup_type, margin_amount, cmgt_txno, cmgt_amount) VALUES (:txno, :topupType, :return_amount, '', 0)`
5. `updateCMGTandTraderPartner(traderCode, fifo, topupType, txno)`; คืน `return_amount`

#### `updateCMGTandTraderPartner(String traderCode, double remainAmount, String topupType, String txno1)` (private)
- ชำระคืนวงเงินชั่วคราว CMGT แบบ FIFO ตามเลขเอกสาร (BUY ใช้คอลัมน์ `_buy`, SELL `_sell`)
```sql
select txno, temporally_buy, temporally_sell, outstanding_temporally_buy, outstanding_temporally_sell
from ggwcustomermarginggwcustomermargin
where txtype='CMGT' and businesspartnercode = :traderCode
  and movementtypecode = :movcode        -- 'CMGT-01' (BUY) / 'CMGT-02' (SELL)
  and status <> 'success'
order by txno
```
1. `amount_cmg = temporally_buy` (ยอดเต็ม — **ไม่หัก** outstanding เดิม)
2. `remain > 0` และ `remain ≥ amount_cmg`:
   ```sql
   UPDATE ggwcustomermarginggwcustomermargin SET outstanding_temporally_buy = outstanding_temporally_buy + :amount_cmg WHERE txno = :txno;
   UPDATE traderpartnertraderpartner SET temporally_creditlimit_buy = temporally_creditlimit_buy - :amount_cmg WHERE code = :traderCode;
   ```
   `remain −= amount_cmg`, ต่อ txno เข้า `concat_cmg` (คั่น `,`)
3. บั๊ก: `0 < remain < amount_cmg` สร้าง SQL `+remain`/`-remain` แต่ **ไม่ execute** (break) ⇒ ชำระบางส่วนไม่ถูกบันทึก; txno ยังต่อเข้า `concat_cmg`
4. บั๊ก BUY: UPDATE trader partner อยู่นอกเงื่อนไข `remain > 0` → remain เหลือ 0 แล้วยังมีแถวถัดไป = UPDATE เดิมซ้ำ (ลดวงเงินซ้ำ); แถวแรกเจอ `remain ≤ 0` = รัน SQL ว่าง → throw (SELL ไม่เป็น)
5. หลังลูป: `UPDATE log_rv_return_maginsell SET cmgt_txno = :concat_cmg, cmgt_amount = :remainAmount(ค่าเริ่มต้น) WHERE rv_txno = :txno1`
- ไม่เปลี่ยน `status` ของ CMGT (การตั้ง `success` ใน predefineaction ถูกปิดด้วยเงื่อนไข `false`)

#### `MWithdrawReturnMargin(...)` (signature เดียวกับ MTopupReturnMargin)
- **เรียกจาก** `GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo.xml` / `GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo.xml` (arg/เงื่อนไขเหมือนขาไป)
- ggwcustomerid/amount แบบเดียวกัน แต่ **ไม่** เรียก `findReturnMaginFromTraderPartner_undo` ⇒ ถอนยอดเต็ม (ไม่ใช่ `return_amount`) และไม่คืนวงเงิน CMGT/trader partner — ไม่สมมาตร; เฉพาะ ggwcustomerid ≠ 0: POST `/marginwalletbuy/withdrawauto` (`WithdrawBUY`) / `/marginwalletsell/withdrawauto` (`WithdrawSELL`) `{ customer_id, account_id, amount, fee:0, bank_customer:0, account_number_customer:"1234", remark:"<remark>@<txNo>-<PROMOCODE>-<id>@" }` (สตริง `-undo-` สร้างแต่ไม่ใช้); คืน `""`

---

### 8.7 Webhook / Freeze / แจ้งเตือน

#### `callWebhook(String, int)` / `callWebhook_byName(Model, String webhookName, String f_businesspartnerName) : String`
- `callWebhook` **ว่าง (no-op)** — ชื่อที่อ้าง `TopupWithdrawMargin`, `TopupReturnMargin`, `UpdatePortGoldAvailible`, `UpdatePortGoldPaid` ⇒ ระบบใหม่มีแค่ hook point
- `callWebhook_byName`: ggwcustomerid จาก `traderpartnertraderpartner.BUSINESSPARTNERCODE = sourceMD[f_businesspartnerName]`; ≠0 → `callWebhook`; คืน `""`. เรียกจาก `GEN_GGW_P_GI_Webhook_UpdatePortGoldAvailible.xml` (GI-48 และ undo), `GOLDX_TRADE_P_004_GI_Webhook_UpdatePortGoldPaid.xml` (`ERP_SERVER_TRADER="Y" && GI-47`), arg `($M, <ชื่อ>, "businesspartnerCode")`

#### `callAPIFreezeAccount(String businesspartnerCode, String get_ggwcustomerid) : String`
- **เรียกจาก** `updateStatustoO2O.jsp`: JSP หา ggwcustomerid จาก `traderpartnertraderpartner` ตาม businesspartnercode (`ORDER BY id LIMIT 1`), `UPDATE traderpartnertraderpartner SET usagestatus='block' WHERE ggwcustomerid=:id` แล้วเรียกเมธอดนี้
- stddata `getggwcustomerdatabyid` → `email`, `phone_number`; มีอย่างน้อยหนึ่ง → `POST [base]/standardupdate/managecustomer` (`RF.processAPICallout_KYC_ERP`) `{ data:{ chanel:"mobile", type:"freeze", cusID:"<ggwcustomerid>", phone_number, email, reason:"freeze from ERP blockBusinesspartner", txno:"" } }`; คืน `""` (ผลไม่ถูกตรวจ)

#### `KYCInsertSendNoti(Model) : String`
- **เรียกจาก** `GEN_GGW_KYCCorporaTion_005_SendEmailandSMS.xml` (`ERP_SERVER_TRADER="Y"`); เข้าคิว (ตัวส่งจริงคือ process อื่นที่อ่าน `send_status='N'`)
- config: `select a.KEYVALUE from wf_config_notification a where a.KEYNAME=:key` (error → `""`) คีย์ `GEN_GGW_KYCCorporaTion_Email_Subject_th|_eng`, `…_Email_Detail_th|_eng`, `…_SMS_Detail_th|_eng`, `…_Email_Detail_param`, `…_SMS_Detail_param`, `…_Email_CompanyContact`; + `AR2_SENDMAIL_AUTH_EMAIL`
1. ภาษา: `personalId` (tax_id_no / juristic_tax_id) ยาว 13 → `th`, อื่น `eng`
2. `email ≠ ""` → email อย่างเดียว; ไม่งั้น `phone ≠ ""` → sms (ตัด `-`, trim)
3. template: token จาก `*_param` (คั่น `,`) → `detail.replace("$"+p, value)`: `customername` → th `first_name_thai+" "+last_name_thai` / eng `first_name_eng+" "+last_name_eng` (นิติบุคคล `juristic_name`); `companycontect` (สะกดตามโค้ด) → CompanyContact; อื่น → `sourceMD.getString(p)`
4. ```sql
   INSERT INTO temp_api_goldx_export_noti_customer
     (txno, txtype, status, email, subject, detail, auth_email, phone, sendtype, send_status, modifiedtimestamp)
   VALUES (:txNo, :txType, :status, :email, :subject, :email_detail, :AR2_SENDMAIL_AUTH_EMAIL, '', 'email', 'N', now)
   -- sms: email='', subject='', detail=:sms_detail, auth_email='', phone=:phone, sendtype='sms'
   ```
5. คืน `""`; error INSERT throw ต่อ

---

### 8.8 ยกเลิกคำสั่งซื้อขายที่ยังไม่ match (SO-16 / PO-15)

#### `check_TcTradeStatus(Model) : Boolean`
- **เรียกจาก** `wf-checkcondition-undo.jsp`: `GEN_SD_001` `SO-16`, `GEN_PC_003` `PO-15` (+บล็อก PO ที่เช็ค `"SO-16"` — โค้ดคัดลอก)
- `GET [base]/managetrade/checkmatchordertrade?transNumber=<refDocNo>` (`processAPICallout_get_ByUserToken`) → `result{is_match, id, price, qty, amount, fee}`; `is_match="false"` → true; false → JSP "ไม่สามารถยกเลิกได้ … มีการ Match Order แล้ว"

#### `update_cancelTrade(Model, String side_cancel) : String`
- JSP เดียวกันหลัง check=true: SO → `"BUY"`, PO → `"SELL"`; `"error"` → "ไม่สามารถยกเลิกได้ … ไม่มี tc_confirm_order"
- GET endpoint เดิม → `result.id` ไม่ null: `POST [base]/backoffice-service/buy-sell-edit/rejectConfirmOrder?lang=th` (BUY/SELL path เดียวกัน; side อื่น → `""`) (`RF.processAPICallout_fromERP_ByUserToken`) `{ id:<long>, editPrice:price, editQty:qty, amount, editFee:fee, active:true, version:0 }` → คืน body/รหัส HTTP; `id == null` → `"error"`
- edge: org.json `get()` คีย์ไม่มีจะ throw และ JSON null ≠ Java null → สาขา `"error"` แทบไม่เกิด เป็น exception แทน (ความมั่นใจปานกลาง)

---

### 8.z เมธอดที่ข้าม / ไม่ถูกอ้าง

- `querydata`, `_getPoolDBConnection`, `closeStatement`(×2), `closeConnection`(×2): boilerplate DB (§8.0)
- `getPoolConnection`: `REDDS` → default pool, `BTNCCENTERDS` → `getCenterDBPoolConnection`, อื่น JNDI, ล้มเหลว `null`; ไม่ถูกเรียกที่ใด
- `getCenterDBPoolConnection`: JNDI จาก `SELECT KEYVALUE FROM systemparametersystemparameterparamitem WHERE SYSTEMPARAMETERID=1000001 AND KEYNAME='API_CENTER_DATABASE_JNDI'`; ใช้แค่ใน `getPoolConnection`
- `jsonToModels(JSONObject)`: ไม่ถูกอ้าง (JSON → Models 1 แถว)
- `findReturnMaginFromTraderPartner_undo`: ไม่ถูกอ้าง — `select margin_amount, cmgt_amount from log_rv_return_maginsell where rv_txno=:txno` → `updateCMGTandTraderPartner_undo`, คืน `margin_amount`
- `updateCMGTandTraderPartner_undo`: dead — กลับด้าน §8.6: ต่อแถว x = `outstanding_temporally_*` (ไม่กรอง status), `outstanding −= x`, `temporally_creditlimit_* += x`
- `loadBusinesspartnerInfo`, `loadTraderPartnerInfo`, `getGgwcustomerID`: helper SELECT (SQL อยู่ในผู้เรียก)
- `callWebhook`: no-op (§8.7)

## 9. Netting ส่วนที่ 1 — หักกลบซื้อ-ขายทอง: สร้าง SO/PO/RV/PV, สถานะ AP/AR, คืน margin (KYCCorporation บรรทัด 2231–4275)

เอกสารหลัก **Ggwnettingtrade (NTG)** — การ์ด `../../documents/GOLD/Ggwnettingtrade.md`, flow `../../processes/GOLD/GEN_GGW_NettingTrade.md`. ทุกเมธอดเป็น static ใน `red.plugin.core.KYCCorporation`; SQL ผ่าน `querydata(sql,"")` → `_getPoolDBConnection()` (default pool เหมือน §8); โหลดเอกสารด้วย `$F.getModel("ArFacade"|"ApFacade"|"RvFacade", txNo)`.

### 9.0 ภาพรวม: NTG → SO/PO → AR/AP → RV/PV

- `BuyTradeItem` = ลูกค้าซื้อ → SO → AR1 → **RV**; `SellTradeItem` = ลูกค้าขาย → PO → AP1 → **PV**; `InterestRateItem` = ดอกเบี้ยค้าง AR7 (สร้างใน §10)
- ฟิลด์ NTG: header `buy_amount`/`sell_amount` (Σ item.amount), `buy_unpaid_amount`/`sell_unpaid_amount` (Σamount − Σpay_amount ต่อฝั่ง, คำนวณบนหน้าจอ), `interest_rate_amount`, `interest_rate_buse` (ดอกเบี้ย netting). Item: `flow_refdocno` (SO/PO), `refdocno` (เลขรายการเทรด = `refDocNo` ของ AR/AP), `unpaid_amount`, `pay_amount`, `status` (`"1"` ค้าง/`"0"` ปิด, §9.6), `is_interest` (0/1/2 — ความหมายธุรกิจไม่ชัดจากโค้ด). InterestRateItem: `ar_txno`, `ar_pay_amount`, `ar_refdetailorderno`
- **lineage**:
  - SO/PO header: `flow_refdoctype="NTG"`, `flow_refdocno=NTG.txNo`, `refDocNo=item.refdocno`, `internal_refdocno=NTG.refDocNo`, `external_refdoctype=""+ggwcustomerid`; item: `flow_refdoctype="NTG"`, `flow_refdocno=NTG.txNo`, `flow_refdetailorderno=NTG item detailOrderNo`, `remark=item.refdocno`
  - AR/AP (สร้างโดย flow SO/PO ปกติ): `flow_refdocno=SO/PO txNo`, `refdocno=NTG item refdocno`
  - RV/PV header: `flow_refdoctype/flow_refdocno=AR/AP txType/txNo`, `parent_refdoctype/parent_refdocno=AR/AP.flow_refdoctype/flow_refdocno` (=SO/PO), `refDocNo=AR/AP.refDocNo`, `refDocDate=AR/AP.txDate`, **`internal_refdoctype=NTG.txNo`** (mapping XML `$M.{"txNo"}`; `_initial` ตั้งในโค้ด); item: `flow_ref*=AR/AP`, `flow_refdetailorderno=AR/AP item detailOrderNo`

**จุดเรียกใน BP `GEN_GGW_NettingTrade`** (flow 11 "Management อนุมัติ", NTG(wait2)):
1. `C = (sell_unpaid==0 && buy_unpaid+interest_rate_amount>0) || (sell_unpaid>0 && interest_rate_amount>sell_unpaid)`; `C && !sufficientMoneyWallet($F,txNo)` → `active2`; `C && sufficientMoneyWallet` → `success_rv`; `!C` → `success_pv` (+IB/OB §10). ทุกกิ่งรัน predefine `GEN_GGW_M_NETTING_015_CREATE_AR7_INTEREST` (§10), `GEN_GGW_M_NETTING_001_CREATEDOC`, `GEN_GGW_M_NETTING_004_DOC_CASHBALANCE`
2. `…_001_CREATEDOC`: create SO/PO **ปิดอยู่** (`false && …`); RV (`GEN_GGW_NETTING_004_CREATERV`) ถ้ามี buy item `flow_refdocno<>''`, PV (`…_005_CREATEPV`) ถ้ามี sell item เช่นเดียวกัน; แล้ว `createDIPIByDocList` RV/PV ที่ `internal_refdoctype=NTG.txNo` เข้า `GEN_FI_006_RV`/`GEN_FI_002_PV` state `new`
3. `…_004_DOC_CASHBALANCE`: `buy_unpaid_amount>0` และมี buy item `status<>'0'` → RV `…_CASHBALANCE`; ฝั่ง sell เช่นเดียวกัน → PV `…_CASHBALANCE`; เข้า flow เฉพาะเอกสาร `status==""`
4. RV "ยืนยันใบรับเงิน" (`GEN_FI_006_RV`) → `GEN_GGW_M_NETTING_002_RVUpdateNTG` (เฉพาะ `DT-RV-31-1`/`-3`) → `Netting_RVUpdateNTG`, NTG → `success_rv` ถ้า `GETSUMVALUE(BuyTradeItem.status)==0`; `DT-RV-31-1` + `GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE` (§10)
5. PV "อนุมัติใบสั่งจ่าย" (`GEN_FI_002_PV`) → `…_003_PVUpdateNTG` (เฉพาะ `$VG ERP_SERVER_TRADER=="Y"` และ `DT-PV-30-1`) → `Netting_PVUpdateNTG`, NTG → `success_pv` ถ้า Σ SellTradeItem.status==0, + `…_012_PV_TOPUP_CASHBALANCE` (§10)
6. flow 14 "คืนวงเงิน RV" NTG(success_rv)→`success`: `GEN_GGW_NETTING_011_RV_ReturnMarginSell` (§9.7) + IB/OB

### 9.1 สร้าง SO / PO

#### `KYCCorporation.NettingCreateSO(Model aMD) : Models`
- **จุดประสงค์**: SO 1 ใบต่อ BuyTradeItem ที่ยังไม่มี SO
- **เรียกจาก**: `GEN_GGW_NETTING_002_CREATESO.xml` (`NettingCreateSO($M)`, type Saleorder) ← `…_001_CREATEDOC` ที่ปิดด้วย `false &&` → **ไม่ถูกรันจริง**
- **input**: NTG `txNo`, `refDocNo`, `ggwcustomerid`, `createbyCode` (อ่านแต่ไม่ใช้), `BuyTradeItem`
- **ขั้นตอน**:
  1. ตัด item ที่ `flow_refdocno != ""` (มี SO แล้ว)
  2. lookup ครั้งเดียว: `loadData_byGgwcustomerID` → `bp=code` (ว่าง→`"000"`), `credit_term=creditterm_buy`; branch `loadMasterByKey("branch","businessplaceCode","00000","code")` (def `GGW-101`); outlet `loadMasterByKey("outlet","branchCode",branchCode,"code")` (def `WH-Gold`); `salepersonCode`/`materialPayCode` จาก redapivariable `GOLDX_SO` (materialPay def `"S27-0101"`); `storagelocationCode=getSystemParameter("GOLDX_STORAGELOCATION_B")`; BP `loadMasterByKey("businesspartner","code",bp,"code,name,isvendor,taxid,address,branchno,zipcode,country,city,phone,mobile")`; `SO-16`/`DT-SO-16-1`, `isvendor` `"true"`/`"Y"` → `SO-18`/`DT-SO-18-1`; taxid def `"0000000000000"`, `businesspartner_type="000"`, vatbranch=`branchno` ว่าง→`"00000"`, tel=phone ไม่ว่าง ไม่งั้น mobile
  3. ต่อ item: `txDate=item.flow_refdocdate`; `duedate=getDuedateByHolidayyears(txDate,credit_term,true,true,ปีของ txDate)` (§9.8)
  4. Header (นอก lineage): bp + `businesspartner_*`/`vat_businesspartner_*`, `collection_type="deposit"`, `salegroupCode=""`, `txType="SO"`, `vat_type=1`, `shippingpoint_name="-"`, `remark="GOLDX_CUSTOMER_BUY_netting:"+item.remark`, `init_type="N"`, `plan_delivery_date=วันนี้`, `currencyCode=getSystemParameter("STANDARD_CURRENCY")`, discount/adjust = 0
  5. `MaterialItem` 1 บรรทัด: `IC_001`, `status="1"`, `stockstatusCode="Good"`, qty/units/price จาก item, `vat_value=material.vat_rate+"%"` (`CoreFunction.F02_02_getMaterialInfo`; string ของ double เช่น `"7.0%"`), `stocktypeCode`, `so_cost_per_unit`, `selling_base_price`, **`amount=netamount_before_vat=netamount_after_vat=price_per_unit×quantity`**, ส่วนลด/vat/adjust=0, `vat_type=1`, `redemption_base_price=0`, `detailOrderNo=100`
  6. `CalculateFunction.calculateAndSetItemStandard(soMD)` (VAT มาตรฐาน ERP, นอกขอบเขต) → `calculateToHeaderAmount(soMD,"MaterialItem")` (§9.5)
  7. `PaymentItem`: `amount=Σ MaterialItem.amount` (หลังคำนวณ), `materialCode=materialPayCode`, `duedate`, `netamount_before_vat=amount`, `vat_rate=0`, `vat_amount=0`, `IC_012`, `is_settlement="Y"`
  8. `ReceiveItem`: `receivemethodCode=redapivariable(GOLDX_SO,receiveMethodCode)`, `paymedium_date=txDate`, `amount=item.pay_amount`, `receivableCode=bp`
- **ตาราง** (อ่าน): `traderpartnertraderpartner`, `branchbranch`, `outletoutlet`, `businesspartnerbusinesspartner`, `holidayyear*`, `redapivariable`, material master
- **edge cases**: อ่าน `isvendor` ก่อนเช็ค null → ไม่พบ BP (เช่น `"000"`) = NullPointerException

#### `KYCCorporation.NettingCreatePO(Model aMD) : Models` — ต่างจาก SO เท่านั้น
- **เรียกจาก**: `GEN_GGW_NETTING_003_CREATEPO.xml` (type Po) ← `…_001_CREATEDOC` (ปิด `false &&` เช่นกัน)
- อ่าน `SellTradeItem`; `credit_term` ใช้ **`creditterm_buy`** (ไม่ใช้ `creditterm_sell` ทั้งที่โหลดมา)
- `purchasegroupCode`, `request_personCode`, `request_departmentCode` = redapivariable `GOLDX_PO` (ทับ default เสมอ, ไม่พบ→`""`)
- `deliveryplacecode` def `"WH-GGW-Gold"`; ถ้าพบ branch:
  ```sql
  SELECT b.deliveryplacecode as deliveryplacecode FROM branchbranch a
    inner join branchbranchdeliveryplacetem b on a.id=b.branchid
   WHERE a.code=:branchCode ORDER BY b.detailorderno limit 1
  ```
- `PO-15`/`DT-PO-15-1`; vendor (`isvendor` true/Y) → `PO-16`/`DT-PO-16-1`
- header: `txType="PO"`, `remark="GOLDX_CUSTOMER_SELL_netting:"+item.remark`, `external_refdocdate=วันนี้`, ไม่มี outlet/salesperson/plan_delivery_date; **`internal_refdoctype=""+item.pay_amount`** (ยอดชำระเป็น string)
- item: `po_cost_per_unit`, `reference_price` แทน so_cost/selling_base_price; amount สูตรเดียวกัน; PaymentItem `materialPayCode=GOLDX_PO.materialPayCode` (def `"S26-0101"`); **ไม่มี ReceiveItem**

### 9.2 สร้าง RV ฝั่งลูกค้าซื้อ (รับเงิน)

#### `NettingCreateRV(Model aMD, WFFunctionImpl $F)` / `NettingCreateRV_addon(Model aMD, WFFunctionImpl $F, String type) : Models`
- **จุดประสงค์**: RV 1 ใบต่อ BuyTradeItem: ตัด AR ของ SO + หักดอกเบี้ย AR7 + หักกลบ AP (ARAPNettingItem) + ตัด money wallet
- **เรียกจาก**: `NettingCreateRV`=`_addon(aMD,$F,"")` ← `GEN_GGW_NETTING_004_CREATERV.xml`; `_addon(…,"cash_balance")` ← `GEN_GGW_NETTING_004_CREATERV_CASHBALANCE.xml`
- **ขั้นตอน**:
  1. `doc_cat`: `cash_balance` → `DT-RV-31-1`; ไม่งั้น `DT-RV-31`, ถ้า `sell_unpaid > buy_unpaid && interest_rate_amount <= sell_unpaid − buy_unpaid` → `DT-RV-31-2`; elif `buy_unpaid + interest_rate_amount == 0` → `DT-RV-31-2`
  2. กรอง BuyTradeItem: cash_balance ตัด `status=="0"`; ปกติตัด `flow_refdocno==""` หรือ `pay_amount<=0`
  3. `po_net=Σ sell.unpaid_amount`, `po_net_pay=Σ sell.pay_amount` เฉพาะ SellTradeItem `status=="0" && is_interest==2`
  4. ต่อ buy item: `f_artxno=findAPARByFlow_refdocno("arar", flow_refdocno, refdocno)`; **ไม่พบ AR → ข้าม (ไม่สร้าง RV)**; `rv_pay_net=0`
  5. header จาก AR: lineage §9.0, `txDate=วันนี้`, `document_categoryCode=doc_cat`, คัดลอก `remark, credit_term, duedate, vat_type, exchange_rate, external_refdoc*, branchCode, prepaid_amount, prepaid_remain_amount, currencyCode`; `payer_businesspartnerCode=AR.payer_businesspartnerCode` ว่าง→`AR.businesspartnerCode`
  6. MaterialItem ต่อ AR item: `unpaid_amount=ARitem.netamount_after_vat − ARitem.pay_amount`, `pay_amount=buyItem.pay_amount`; cash_balance: `pay_amount=buyItem.unpaid_amount − buyItem.pay_amount`, `unpaid_amount=findUnpaidNetting("rv", NTG.txNo, f_artxno)`; คัดลอกยอด/VAT/`itemcategoryCode`/`order_unitCode` + `vat_type`/`vat_businesspartner_*` …; `quantity=buyItem.quantity`, `businesspartnerCode=vat_businesspartnerCode=payer`
     - **`is_vat` (RV)**: `AR.movementtypeCode ∈ {AR-15, AR-22}` → `"D"`; elif (มี `salestaxinvoicesalestaxinvoice` status<>'cancel' และ `flow_refdocno=AR.txNo`) หรือ `AR.vat_type==0` หรือ `AR.movementtypeCode=="AR-34"` → `"Y"`; else `"N"`
  7. **บรรทัด AR7** เมื่อ `(buy_amount==sell_amount && is_interest==1) || (cash_balance && is_interest==1) || is_interest==2`: ต่อ InterestRateItem ที่ AR(`ar_txno`) เป็น `AR7` และ `ar_pay_amount>0` → item `detailOrderNo==ar_refdetailorderno` → บรรทัดแบบข้อ 6, **`pay_amount=ar_pay_amount`**, `quantity` 0→1
  8. **ARAPNettingItem**: `is_interest!=2` → ว่าง; `==2`: `rv_pay_net += buyItem.pay_amount`; วน **SellTradeItem ทุกรายการ**: `f_aptxno=findAPARByFlow_refdocno("apap",…)`; `fifo_pay=sell.unpaid_amount`, ถ้า `sell.pay_amount > interest_rate_amount` → `fifo_pay=sell.unpaid_amount − sell.pay_amount`; ถ้าพบ AP และ `sell.status=="0" && sell.is_interest==2` → วน AP item ขณะ `fifo_pay>0`: `ap_unpaid=after_vat − pay_amount`, `used=min(ap_unpaid,fifo_pay)`, `fifo_pay−=used`; บรรทัด `{flow_ref*=AP, refdetailorderno=APitem.detailOrderNo, materialCode, netamount_after_vat=used, remain_amount=ap_unpaid, itemcategoryCode="IC_039", remark="NETTING", businesspartnerCode=AP.businesspartnerCode, flow_refdocdate=AP.txDate, refdocno=AP.refDocNo}`
  9. **PaymentItem** (กิ่งแรกที่เข้า; ทุกบรรทัด `paymedium_date=วันนี้`, `payeeCode=payer`). `RM=GOLDX_RV.receiveMethodCode`, `RMcb=GOLDX_RV.receiveMethodCode_cashbalance`, `W(x)=sufficientMoneyWallet_rv(aMD,x)` (API wallet, §10); บรรทัด `{ยอด, วิธีรับ}`

     | กิ่ง | เงื่อนไข | บรรทัดชำระ | doc_cat |
     |---|---|---|---|
     | A | `type=="cash_balance"` | `m=buy.unpaid − buy.pay`; ถ้า `is_interest!=0 \|\| status!="1"` → `m+=interest_rate_amount`; W(m) → `{m,RMcb}` ไม่งั้น `{m,""}` | คง `-1`; ไม่พอ→`DT-RV-31-3` |
     | B | `buy_amount==sell_amount && is_interest==1` | `{buy.pay_amount,RM}` เสมอ; ถ้า `interest>0`: W(interest) → `{interest,RMcb}` ไม่งั้น `{interest,""}` | interest>0: พอ→`-1`, ไม่พอ→`-3` |
     | C | `status=="1" && is_interest==2` | `rv=rv_pay_net+interest−po_net`; ถ้า `po_net_pay>interest` → `rv=rv+interest−sell_unpaid_amount`; `net_pv=\|sell_unpaid_amount−interest_rate_buse\|`; ถ้า `rv!=net_pv` → `cash_pay=\|rv−net_pv\|`, `rv=net_pv`. W(rv) → `{rv,RMcb}` ไม่งั้น `{rv,""}`; + (cash_pay>0) `{cash_pay,RM}` | พอ→`-1`, ไม่พอ→`-3` |
     | D | อื่นๆ | `{buy.pay_amount,RM}` | คงเดิม |
  10. `calculateToHeaderAmount_PVRV(rv,"MaterialItem","RV")` (§9.5)
  11. **ปิด SO ทันที** ถ้า `(is_interest==2 || (buy_amount==sell_amount && is_interest==1) || (is_interest==0 && status=="1"))` และ doc_cat ∈ {`DT-RV-31-1`,`DT-RV-31-3`}: `rv.txNo="SO-"+NTG.txNo` (ใช้แค่ log) → `NettingUpdateSO_RV($F,rv)` (§10: บวก delivery qty SO item จากบรรทัด AR1, SO→`success` เมื่อครบ, log `log_netting_updateso`)
  12. `reserve_ARitem($F, rv)`
- **ตาราง**: อ่าน `arar`, `apap`, `salestaxinvoicesalestaxinvoice`, `rvrv/rvrvmaterialitem`, `redapivariable`; เขียนทางอ้อม `saleordersaleordermaterialitem`, `log_netting_updateso`, `ararmaterialitem`
- **edge cases**: AR หลาย item → ทุก item ได้ `pay_amount=buy.pay_amount` เต็มซ้ำ; AR7/ARAPNettingItem อยู่ใน loop buy item → หลาย buy item หักดอกเบี้ย/AP ซ้ำทุกใบ; `findUnpaidNetting` ไม่พบ → `unpaid_amount=0` (RV ไม่มี fallback); ปิด SO/reserve AR เกิด **ตอนสร้างโมเดล** ก่อนบันทึก RV (ไม่ rollback); exception จาก wallet API ไม่ถูกจับ

#### `KYCCorporation.reserve_ARitem(WFFunctionImpl $F, Model soMD) : void`
- **จุดประสงค์/เรียกจาก**: จอง AR เมื่อ RV เป็น `DT-RV-31-3` (wallet ไม่พอ); จาก `NettingCreateRV_addon` เท่านั้น
- **ขั้นตอน** (เฉพาะ `DT-RV-31-3`):
  1. MaterialItem ที่ `flow_refdoctype` ขึ้นต้น `"AR"`: `UPDATE ararmaterialitem SET status=2 WHERE arid=<AR.id> and detailorderno=<flow_refdetailorderno>`
  2. `groupBy("flow_refdocno","pay_amount")` → ต่อ AR ที่ `status ∈ {"active","active1"}`: `SELECT a.txno as refTxNo,a.txtype as refTxType FROM arar a WHERE a.status<>'cancel' and a.txno=:ar` → `FIFunction.changeStateWFDIList(ms, AR.status+"P", $F)` (→ `activeP`/`active1P`)
- **edge cases**: ความหมาย item status `2` ไม่ชัดจากโค้ด

### 9.3 สร้าง PV ฝั่งลูกค้าขาย (จ่ายเงิน) — ต่างจาก RV

#### `NettingCreatePV(Model aMD, WFFunctionImpl $F)` / `NettingCreatePV_addon(Model aMD, WFFunctionImpl $F, String type) : Models`
- **จุดประสงค์**: PV 1 ใบต่อ SellTradeItem ตัด AP ของ PO; ถ้าหักกลบดอกเบี้ยครบแล้ว → "ปิด PO + คืน margin" แทน
- **เรียกจาก**: `GEN_GGW_NETTING_005_CREATEPV.xml` (`type=""`), `GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE.xml` (`"cash_balance"`)
- **ขั้นตอน**:
  1. `doc_cat="DT-PV-30"`; cash_balance → `"DT-PV-30-1"`; กรอง SellTradeItem แบบ RV ข้อ 2
  2. ต่อ item: `f_aptxno=findAPARByFlow_refdocno("apap",…)`; `c_createPV=(item.pay_amount > interest_rate_amount)`
  3. **สร้าง PV** เมื่อ `f_aptxno!="" && (is_interest!=2 || status!="0" || c_createPV)`:
     - header เหมือน RV + `departmentCode`, ไม่มี prepaid_*; `payee_businesspartnerCode=AP.payee_businesspartnerCode` ว่าง→`AP.businesspartnerCode`
     - MaterialItem เหมือน RV (จาก vat_businesspartner_* เอาแค่ `vat_businesspartner_vatbranch`); cash_balance: `pay_amount=item.unpaid_amount − item.pay_amount`, `unpaid=findUnpaidNetting("pv", NTG.txNo, f_aptxno)`, ถ้า `<0` → กลับใช้ `after_vat − pay_amount` (ไม่พบได้ 0 → fallback ไม่ทำงาน ใช้ 0)
     - **`is_vat` (PV)**: `AP.movementtypeCode=="AP-15"` → `"D"`; elif (มี `purchasetaxinvoicepurchasetaxinvoice` status<>'cancel' และ `flow_refdocno=AP.txNo`) หรือ `AP.vat_type==0` หรือ (`AP.flow_refdoctype=="AP3"` และไม่มีใบกำกับซื้อ) → `"Y"`; else `"N"`
     - **ARAPNettingItem** เฉพาะ `is_interest==2 && status=="1" && cash_balance`: InterestRateItem ที่ AR เป็น `AR7` และ `ar_pay_amount>0` → item `detailOrderNo==ar_refdetailorderno` → บรรทัดรูปแบบ §9.2 ข้อ 8 อ้าง AR7: `netamount_after_vat=ar_pay_amount`, `remain_amount=after_vat−pay_amount`
     - PaymentItem 1 บรรทัด: ปกติ `medium=item.pay_amount`, `GOLDX_PV.paymentMethodCode`; cash_balance **`medium=item.unpaid_amount − item.pay_amount − interest_rate_amount`**, `GOLDX_PV.paymentMethodCode_cashbalance`
     - `calculateFIFO_PaytoMat_PVRV(pv)` (เขียนทับ MaterialItem.pay_amount) → `calculateToHeaderAmount_PVRV(pv,"MaterialItem","PV")`
     - **คืน margin ใบสุดท้าย**: ถ้า `is_interest==2 && status=="0" && c_createPV` → `diff_lastSE=item.unpaid_amount − item.pay_amount`; `tmp {txNo="PO-"+NTG.txNo, txType="PV", flow_ref*=AP, payee, MaterialItem=[{pay_amount=diff_lastSE, flow_ref*=AP}]}` → `MTopupReturnMargin(tmp,"SELL","pay_amount","payee_businesspartnerCode",true)` (§8; Σ pay_amount บรรทัด AP1/AR1 → POST `[internal host]/marginwalletsell/mtopupauto`)
  4. **"PVclose" (ไม่สร้าง PV)** — กิ่ง else (AP ไม่พบ หรือ `is_interest==2 && status=="0" && pay_amount<=interest_rate_amount`): `tmp` แบบข้อ 3 + `parent_ref*=PO`, `pay_amount=AP.netamount_after_vat`, MaterialItem `[{quantity, materialCode, netamount_before_vat=item.amount, pay_amount=AP.netamount_after_vat}]` → `NettingUpdatePO_PV($F,tmp)` (§10: บวก delivery qty PO item ที่ AP1, PO→`success`, log `log_netting_updatepo`) → `MTopupReturnMargin(tmp,"SELL",…)` (คืนเต็มยอด AP)
- **ตาราง**: อ่าน `apap`, `arar` (AR7), `purchasetaxinvoicepurchasetaxinvoice`, `pvpv/pvpvmaterialitem`, `redapivariable`; เขียนทางอ้อม `popomaterialitem`, `log_netting_updatepo`
- **edge cases**: PVclose เมื่อ `f_aptxno==""` เรียก `$F.getModel("ApFacade","")` — ผลไม่ชัดจากโค้ด; ผล `MTopupReturnMargin` ถูกทิ้ง; คืน margin/ปิด PO เกิดตอนสร้างโมเดล ไม่ผูกกับการอนุมัติ PV

### 9.4 รุ่น `_initial`

#### `NettingCreateRV_initial($F, Model aMD)` / `NettingCreatePV_initial($F, Model aMD) : Models`
- **จุดประสงค์**: RV/PV 1 ใบตัด AR/AP ตัวเดียวเต็มยอดค้าง (ไม่มีดอกเบี้ย/netting/wallet)
- **เรียกจาก**: `GEN_GGW_NETTING_007_INITIAL_RV.xml`, `GEN_GGW_NETTING_008_INITIAL_PV.xml` — **ไม่พบ predefineaction/BP เรียก** (มีแค่ใน `businessdocumentloader`)
- **input**: `aMD.flow_refdocno`=NTG; จาก `aMD.MaterialItem` **รายการสุดท้าย**: `txno=item.flow_refdocno`, `refdocno=item.flow_refdoctype` (ส่ง flow_refdoctype เป็น refdocno — ที่มาที่ตั้งใจไม่ชัดจากโค้ด), `pay_amount=item.unpaid_amount`, `qty=item.quantity`
- **ขั้นตอน**: `findAPARByFlow_refdocno` (ไม่พบ = ลิสต์ว่าง); header แบบ §9.2/9.3 + **`internal_refdoctype=NTG`**, ไม่ตั้ง document_categoryCode; MaterialItem `unpaid=after_vat−pay_amount`, `pay_amount`, `quantity=qty`, is_vat ตามกฎ; PaymentItem `{pay_amount, GOLDX_RV.receiveMethodCode | GOLDX_PV.paymentMethodCode}`; `calculateToHeaderAmount_PVRV` (PV ไม่เรียก FIFO)

### 9.5 ตัวคำนวณยอดหัว / FIFO

#### `calculateToHeaderAmount(Model aMD, String item_Name)` (SO/PO)
- header = Σ บรรทัด `amount`, `discount_amount`, `netamount_before_vat`, `vat_amount`, `netamount_after_vat`, `prevoius_discount_amount` (สะกดตามต้นฉบับ) + `cur_*` ค่าเดียวกัน (ไม่คูณอัตราแลกเปลี่ยน); ไม่ปัดเศษ

#### `calculateToHeaderAmount_PVRV(Model aMD, String item_Name, String doc)` (RV/PV)
- Σ MaterialItem: `amount` และ `[cur_][arap_]netamount_before_vat`=Σbefore; `vat_amount`/`arap_vat`/`cur_*`=Σvat; `[cur_][arap_]netamount_after_vat`=Σafter; `unpaid_amount`=Σunpaid
- `Σpay=Σ PaymentItem.medium_amount`; `method`=ต่อ string `receivemethodCode` (doc="RV") / `paymentmethodCode`; `Σnet=Σ ARAPNettingItem.netamount_after_vat`
- **`outstanding = Σunpaid − Σpay − Σnet`** (ก่อนปรับ Σpay); `method==""` (ทุกบรรทัดไม่มีวิธี = wallet ไม่พอ) → `Σpay=0`
- `payment_medium_amount=pay_amount=Σpay`; `arap_remain_amount=Σnet`; ไม่ปัดเศษ. edge: บรรทัดว่างปนบรรทัดมีวิธี (กิ่ง B/C) → Σpay รวมบรรทัดว่างด้วย

#### `calculateFIFO_PaytoMat_PVRV(Model aMD)` (`NettingCreatePV_addon` เท่านั้น)
- `S=Σ PaymentItem.medium_amount`, `I=Σ ARAPNettingItem.netamount_after_vat`, `M=Σ MaterialItem.unpaid_amount`; `remain=S+I`
- วน MaterialItem: `r2=round2(remain)`, `u2=round2(unpaid)` (`MyMath.round(x,2)`=`Math.round(x·100)/100`)
  - `r2−u2>=0` → `pay=unpaid` (ไม่ปัด), `remain=r2−u2`
  - `r2−u2<0` และ `round2(M)!=round2(S)` → `pay=remain`, `remain=0`
  - `r2−u2<0` และ `round2(M)==round2(S)` → `pay=unpaid`, `remain=0`
  - `item.pay_amount=pay` (หลังเงินหมดได้ 0)

### 9.6 สถานะรายการ AP/AR และ NTG

#### `KYCCorporation.NettingSetAPAR_STATUS5(Model aMD) : String`
- **เรียกจาก**: `GEN_GGW_NETTING_006_UPDATEAPAR_STATUS5.xml` (init Ggwnettingtrade, `remark=$M.remark+NettingSetAPAR_STATUS5($M)`) — **ไม่พบ predefineaction/BP เรียก**
- **SQL**: ต่อ BuyTradeItem `status=="1"` และ `flow_refdocno<>""` (Sell: `apapmaterialitem`/`apid`/`apap`); คืน `""`
  ```sql
  UPDATE ararmaterialitem SET status='5'
   WHERE arid=(select id from arar where refdocno='<item.refdocno>' and flow_refdocno='<item.flow_refdocno>' and status<>'cancel')
  ```
- **edge cases**: ต่อ string ไม่ escape; AR/AP ไม่ cancel >1 ใบ → subquery หลายแถว → SQL error (throws); ความหมาย `'5'` ไม่ชัดจากโค้ด

#### `Netting_RVUpdateNTG(Model aMD) : String` / `Netting_PVUpdateNTG(Model aMD) : String`
- **จุดประสงค์**: RV ยืนยัน / PV อนุมัติ → บวกยอดจ่ายจริงเข้า NTG item และปิดสถานะ
- **เรียกจาก**: `GEN_GGW_NETTING_009_RV_UPDATE_NTG.xml` (init Rv, `remark=$M.remark+Netting_RVUpdateNTG($M)`), `GEN_GGW_NETTING_010_PV_UPDATE_NTG.xml` (init Pv); ลำดับดู §9.0 ข้อ 4–5
- **input** (RV/PV): `internal_refdoctype` (=NTG.txNo), `refDocNo` (=NTG item refdocno), `pay_amount` (header)
- **SQL** (RV; PV ใช้ `ggwnettingtradeggwnettingtradeselltradeitem`):
  ```sql
  select b.id, c.detailorderno, c.pay_amount
    from ggwnettingtradeggwnettingtrade b
    inner join ggwnettingtradeggwnettingtradebuytradeitem c on b.id=c.GGWNETTINGTRADEID
   where c.status<>'0' and b.txno=:internal_refdoctype and c.refdocno=:refDocNo   -- ใช้แถวแรก
  UPDATE ggwnettingtradeggwnettingtradebuytradeitem
     SET pay_amount=:new_pay, status=:new_status
   WHERE GGWNETTINGTRADEID=:id AND detailorderno=:detailorderno
  ```
- **สูตร**: `new_pay=c.pay_amount+RV.pay_amount`; `new_status=(new_pay>=c.pay_amount)?'0':'1'` → **เป็น `'0'` เสมอเมื่อ RV.pay_amount ≥ 0** (เทียบยอดเดิมของตัวเอง ไม่ใช่ unpaid_amount)
- **edge cases**: exception ถูกจับ/print (คืน `""`); ต้นฉบับต่อ `'<status>'WHERE` ไม่มีช่องว่าง; ไม่พบแถว → ไม่ทำอะไร

### 9.7 คืน margin หลังรับเงินครบ

#### `KYCCorporation.NTGReturnMarginSell(WFFunctionImpl $F, Model aMD) : String`
- **จุดประสงค์**: หลัง `success_rv` คืนวงเงิน margin ฝั่ง BUY ตาม RV มัดจำ (`RV-30`) ที่ผูกกับ SO
- **เรียกจาก**: `GEN_GGW_NETTING_011_RV_ReturnMarginSell.xml` (init Ggwnettingtrade, `remark=$P.remark+""+NTGReturnMarginSell($F,$M)`) ← BP flow 14 "คืนวงเงิน RV"
- **ขั้นตอน**: ต่อ BuyTradeItem (`so_txno=flow_refdocno`):
  ```sql
  select c.txno as rv_txno from saleordersaleorder a
    left join arar b on a.txno=b.flow_refdocno
    left join rvrv c on c.flow_refdocno=b.txno or c.parent_refdocno=b.txno
   where c.movementtypecode='RV-30' and a.txno=:so_txno
  ```
  ทุกแถว → โหลด RV → `MTopupReturnMargin(rv,"BUY","pay_amount","payer_businesspartnerCode",true)` (§8: Σ pay_amount RV item AP1/AR1 → `findReturnMaginFromTraderPartner` → POST `[internal host]/marginwalletbuy/mtopupauto`, `transactionnumber=RV.txNo-<GOLDX_REGISTER_PROMOCODE>-<ggwcustomerid>`, webhook `TopupReturnMargin`)
- **edge cases**: คืน `""` เสมอ; exception ต่อรายการถูกจับ/print; ชื่อ "Sell" แต่ส่ง `"BUY"`; ไม่มีกันเรียกซ้ำในโค้ด (พึ่ง state BP)

### 9.8 Helper: วันครบกำหนด, lookup

#### `getDuedateByHolidayyears(beginDate, credit_term, isStopSaturday, isStopSunday, codeHolidayyear) : Date` (private)
- **SQL**: `select b.* from holidayyearholidayyear a inner join holidayyearholidayyearholidayitem b on a.id=b.holidayyearid where code=:codeHolidayyear` (ปี ค.ศ. 4 หลักของ txDate)
- มีแถว → `getWorkingDate(rows,"holidaydate",beginDate,…,credit_term)`; **ไม่มีแถวของปีนั้น → คืน `beginDate` (ไม่บวก credit_term เลย)**; exception → beginDate

#### `getWorkingDate(mds, fieldname, inputDate, isStopSaturday, isStopSunday, double t_date) : Date` / `isHoliday(…) : boolean` (public)
- (1) ขณะ `inputDate` เป็นวันหยุด → +1 วัน; (2) ทำซ้ำ `t_date` ครั้ง: +1 วันแล้วข้ามวันหยุดต่อเนื่อง → วันทำการที่ N (credit_term=0 → วันเริ่ม/วันทำการถัดไป)
- `isHoliday`: เสาร์ (`getDay()==6`)/อาทิตย์ (`getDay()==0`) — `getWorkingDate` **ส่ง `true,true` ตายตัว** (ไม่ใช้พารามิเตอร์); หรือ `inputDate.compareTo(holidaydate)==0` (มิลลิวินาทีตรงตัว)
- `MyDate.dateAdd(d,1)` = `d + 86,400,000 ms`
- **edge**: ใช้วันหยุดของปี txDate เท่านั้น (ข้ามปีนับแค่เสาร์-อาทิตย์); txDate มีเวลาปน → ไม่ match วันหยุด

#### lookup helpers (private)

| เมธอด | SQL | ไม่พบ/exception |
|---|---|---|
| `loadData_byGgwcustomerID(cusID)` | `select businesspartnercode as code, creditterm_buy, creditterm_sell from traderpartnertraderpartner where ggwcustomerid=:cusID` | Model ว่าง |
| `loadMasterByKey(t, key, val, cols)` | `select <cols> from <t><t> where <key>=:val and usagestatus='release' and removestatus<>'remove' order by id desc limit 1` | `null` |
| `findAPARByFlow_refdocno(tbl, txno, refdocno)` | `SELECT txno FROM <arar\|apap> WHERE flow_refdocno=:txno and refdocno=:refdocno and status<>'cancel' ORDER BY id ASC limit 1` (ใบเก่าสุด) | `""` |
| `findUnpaidNetting(side, ntg, aparTxno)` | `SELECT b.unpaid_amount-b.pay_amount as unpaid FROM pvpv a inner join pvpvmaterialitem b on a.id=b.pvid WHERE a.internal_refdoctype=:ntg and a.status<>'cancel' and b.flow_refdocno=:aparTxno ORDER BY a.id desc limit 1` (side≠"pv" → `rvrv`/`rvrvmaterialitem`/`b.rvid`) | `0` |
| `get_redapivariable(g, n)` | `SELECT variable_group, variable_name, variable_value, variable_data_type FROM redapivariable WHERE variable_group=:g and variable_name=:n ORDER BY variable_name ASC` → `variable_value` แถวแรก | `""` |

### 9.9 คอนฟิกที่ใช้

- redapivariable: `GOLDX_SO`{`salepersonCode`, `materialPayCode`, `receiveMethodCode`}, `GOLDX_PO`{`purchasegroupCode`, `request_personCode`, `request_departmentCode`, `materialPayCode`}, `GOLDX_RV`{`receiveMethodCode`, `receiveMethodCode_cashbalance`}, `GOLDX_PV`{`paymentMethodCode`, `paymentMethodCode_cashbalance`}
- system parameter: `GOLDX_STORAGELOCATION_B`, `STANDARD_CURRENCY`; ทางอ้อม `HTTP_API_RegisterCORPORATION_PROCESS`, `GOLDX_REGISTER_PROMOCODE` (§8/§10); `$VG ERP_SERVER_TRADER`
- itemcategory `IC_001` สินค้า / `IC_012` ชำระ / `IC_039` netting

### 9.z เมธอดที่ข้าม / ไม่ถูกอ้าง
- `loadMasterByKeyItem` — private ไม่มีผู้เรียก (dead code)
- `NettingCreateRV`, `NettingCreatePV` — wrapper ส่ง `type=""` (รวมใน `_addon`)
- `NettingCreateSO`, `NettingCreatePO` — action ปิดด้วย `false &&` ไม่ถูกรัน (บันทึกตรรกะไว้)
- `NettingCreateRV_initial`, `NettingCreatePV_initial`, `NettingSetAPAR_STATUS5` — mapping 006/007/008 ไม่มี predefineaction/BP เรียก
- นอกช่วง: `sufficientMoneyWallet_rv`, `NettingUpdateSO_RV`, `NettingUpdatePO_PV` (§10), `MTopupReturnMargin` (§8), `calculateAndSetItemStandard`, `F02_02_getMaterialInfo`, `changeStateWFDIList` (มาตรฐาน ERP)
- boilerplate: `querydata`/connection helpers, `System.out.println`

## 10. Netting ส่วนที่ 2 / TSO (โอนสต็อก) / ขายสต็อกทอง / Money wallet / ดอกเบี้ย AR7 / IB-OB / webhook config

ขอบเขต: `red.plugin.core.KYCCorporation` บรรทัด 4276–6696

**ข้อตกลงร่วม**
- DB: `querydata(sql,"")` → `MyDB.getPoolDBConnection()` (pool หลัก, §8) เปิด/ปิดต่อคำสั่ง ไม่มี commit/rollback ในเมธอด; exception โยนต่อ
- HTTP (§12): `processAPICallout_get`/`_get_ByUserToken` = GET; `processAPICallout_post`, `processAPICallout_fromERP_ByUserToken`, `processAPICallout_KYC_ERP` = POST; header `Authorization` (`[REDACTED]`), `Content-Type`
- helper (§8/§9): wallet id = GET `[HTTP_API_RegisterCORPORATION_PROCESS]/stddata/getwalletidbyggwcustomerid?ggwcustomerid=<id>` → `result[0].id` (ไม่เจอ=0); `loadTraderPartnerInfo(code)` → `traderpartnertraderpartner.ggwcustomerid`; **`callWebhook(name,id)` ตัวเมธอดว่าง (no-op)**
- action เกือบทั้งหมด gate `$VG ERP_SERVER_TRADER="Y"`; เอกสารที่ netting สร้างเก็บเลข netting ใน `internal_refdoctype`; คลังอัตโนมัติ = sysparam `GOLDX_STORAGELOCATION_H`/`_G`/`_B`, branch = `Storagelocation(code).branchCode`

### 10.1 TSO อัตโนมัติจาก RV / PV / OB / IB

mapping `GOLDX_TRADE_P_006_CreateTSO_From_{RV,PV,OB,IB}` (action `GOLDX_TRADE_M_006_…`) ตั้ง `txType=TSO`, `init_type=Y`, `user_owner=$CURRENTUSERNAME`, item `status=1`

| เมธอด | BP | เงื่อนไข XML | movement | คลัง from→to | branch→branch_to |
|---|---|---|---|---|---|
| `RVCreateTSO` | GEN_FI_006_RV | `RV-29` | `TSO-10`/`DT-TSO-10` | SO→H | SO→br(H) |
| `PVCreateTSO` | GEN_FI_002_PV | `PV-29` | `TSO-02`/`DT-TSO-02` | PO→G | PO→br(G) |
| `OBCreateTSO` | GEN_SD_002_Outbound | `$VG MOVEMENTTYPE_OB_TRADEX_CREATETSO` มี `(<mov>)` | `TSO-10` | H→B | br(H)→br(B) |
| `IBCreateTSO` | GEN_PC_005 | `$VG MOVEMENTTYPE_IB_TRADEX_CREATETSO` มี `(<mov>)` | `TSO-02` | G→B | br(G)→br(B) |

#### `KYCCorporation.RVCreateTSO(WFFunctionImpl $F, Model aMD)`
1. วนบรรทัด RV ที่ `flow_refdoctype='AR1'`, `flow_refdocno<>''`, `unpaid_amount <= pay_amount` → `AR = ArFacade(flow_refdocno)` → `SO = SaleorderFacade(AR.flow_refdocno)`; **TSO 1 ใบต่อบรรทัด**
2. หัว: `refDocNo/refDocDate/remark/internal_*/external_*` จาก SO; `flow_ref*`=RV; `parent_ref*`=SO
3. item = **ทุกบรรทัด SO** (ไม่ตัดตามยอดจ่าย): `quantity, quantity2, materialCode, order_unitCode, st_/ma_/wa_/fifo_/lifo_cost_per_unit, cost_per_unit, cost_amount, stocktypeCode…` = src; `handling_quantity = base_cost_quantity = F15_01_convertUnit(mat, qty, order_unit → Material.baseunitCode)`; `handling_unitCode`=base; `flow_ref*`=RV, `flow_refdetailorderno`=src.detailOrderNo; `costing_model = getCostingModel(mat)`; `base_cost_price = ma_cost_per_unit`; `order_cost_per_unit = so_cost_per_unit`; `from_/to_batchnumberCode`, `from_/to_serialnumberCode` = src; `itemcategoryCode` null→`IC_001`
- edge: 2 บรรทัด RV อ้าง SO เดียวกัน → TSO ซ้ำ

ต่างจาก RV — **`PVCreateTSO`**: `AP1` → `ApFacade` → `PoFacade`, `order_cost_per_unit = po_cost_per_unit`. **`OBCreateTSO`/`IBCreateTSO`**: หัว 1 ใบจาก OB/IB เอง, `flow_ref*`=OB/IB, `parent_ref*`=OB/IB.flow_ref* (SO/PO), item = ทุกบรรทัด OB/IB (`so_`/`po_cost_per_unit`)

### 10.2 ตรวจสต็อก TSO

#### `KYCCorporation.F16_01_CheckStockStausByModels_TSO(Models msSource, Date duedate, boolean checkCurrent, String storagelocation_fromCode)` → boolean
- เรียกจาก BP `GEN_GOLDX_002_TransferStock` (true→TSO `active2`, false→`wait`), `GEN_MM_006_TransferStock_SKU` (true→`active1`, false→`wait`); args `(MaterialItem, txDate, true, storagelocation_fromCode)`
1. global `USE_CHECK_STOCK='N'` → true; คลังต้นทาง `IS_NEGATIVE='Y'` → true (exception ขั้นนี้กลืน)
2. groupBy `materialCode, from_storagelocationCode, from_stockstatuscode, from_batchnumberCode, from_serialnumberCode` (sum quantity, handling_quantity); copy `from_*` → `storagelocation*/batchnumber*/stockstatus*`
3. `CoreFunction.F16_01_CheckStockStausByModels(ms, duedate, true)` (**`checkCurrent` ถูกทิ้ง**) → ต่อแถว: ข้ามถ้าคลัง IS_NEGATIVE=Y หรือ `stocktypecode` ∈ {`Non stock Item`,`Non stock (STD_Cost)`}; `qtyBase = convertUnit(quantity → base)`; `hasNegativeRunningBalance` → **false**; exception → false
- สูตร: ใส่รายการจำลอง `-qtyBase` ณ `txDate` แล้วดูว่ายอดสะสมติดลบ ณ movement ใด
```sql
WITH ob AS (SELECT open_qty FROM poststockpoststocksummary              -- ยอดยกมาต้นเดือนของ txDate
            WHERE material=:mat AND storagelocation=:sl AND stockstatus=:ss AND process_yyyymm=:yyyymm),
 mv AS (SELECT txdate d, qty q, processtime p FROM poststockpoststockmovement
        WHERE material=:mat AND storagelocation=:sl AND stockstatus=:ss AND txdate >= :first_day_of_month
        UNION ALL SELECT :txDate, -:qtyBase, CURRENT_TIMESTAMP)              -- รายการจำลอง
SELECT 1 FROM (SELECT SUM(q) OVER (ORDER BY d, p) + COALESCE((SELECT open_qty FROM ob),0) rb FROM mv) t
WHERE rb < 0 LIMIT 1   -- มีแถว = ไม่พอ (ย่อจาก SQL จริงที่ PARTITION BY material,storagelocation,stockstatus)
```
- edge: batch/serial ถูก group แต่ไม่ใช้ใน query

#### `KYCCorporation.checkStockdetail_TSO(Model md, String itemName, String actionType)` → Models
- เรียกจาก JSP `wf-checkcondition-register.jsp` (`GEN_GOLDX_002_TransferStock`, TSO, `bpFlowID=6`, args `(tso,"MaterialItem","post")`)
- ตั้ง `storagelocationCode` = คลังต้นทาง, `batchnumber*/stockstatus*` = `from_*` → `MMFunction.checkStockdetail(...)`; JSP ถ้า size>0 → `/*er-mm-gi-001*/@@ERROR_INFO@@` + ตาราง (material, storage, stockstatus, txDate, quantity, inventory_quantity) แล้วหยุด
- edge: exception กลืน → list ว่าง = **ผ่าน**

### 10.3 Money wallet และวงเงิน margin

#### `KYCCorporation.sufficientMoneyWallet(WFFunctionImpl $F, String txNo)` → Boolean
- เรียกจาก BP `GEN_GGW_NettingTrade`: `((sell_unpaid_amount==0 && buy_unpaid_amount+interest_rate_amount>0) || (sell_unpaid_amount>0 && interest_rate_amount>sell_unpaid_amount)) && [!]sufficientMoneyWallet($F,txNo)` → ไม่พอ NTG `active2`; พอ NTG `success_rv`
1. จาก `GgwnettingtradeFacade(txNo)`: `buy==sell` → `amount=interest`; `buy>sell` → `buy+interest` (**ไม่หัก sell**); `buy<sell` → `interest−sell`; `round(amount,2)`
2. GET `[HTTP_API_RegisterCORPORATION_PROCESS]/mwallet/sufficientwallet/<walletid>?amount=<amount>` → `result.sufficent == "true"` (สะกดตาม API)
- edge: ไม่มี try/catch; walletid=0 ก็ยิง

#### `KYCCorporation.sufficientMoneyWallet_rv(Model aMD, double amount)` → Boolean
- endpoint เดียวกัน, `round(amount,2)`, wallet จาก `aMD.ggwcustomerid`; เรียกจาก `checkRVPVMoneywallet` และ §9 (บรรทัด 3147/3166/3219)

#### `KYCCorporation.checkRVPVMoneywallet(Model sourceMD, String action)` → boolean
- เรียกจาก action `GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD` (`"process"`)/`_UNDO` (`"undo"`) ← GEN_FI_002_PV, GEN_FI_006_RV; เงื่อนไข RV `<>DT-RV-31-1 && <>RV-34 && check`, PV `<>DT-PV-30-1 && <>PV-34 && check`
1. PV: ต่อ `"(pm1),(pm2)…"` จาก `PaymentItem.paymentmethodCode`; split sysparam `GOLDX_RECEIVEMETHOD_INCREASE_CASH_BALANCE` ด้วย `,`; token ใดเป็น substring → true (ไม่เช็คยอด)
2. RV: เหมือนกันด้วย `receivemethodCode` กับ `GOLDX_PAYMENTMETHOD_REDUCE_CASH_BALANCE`; match และ `process` → `medium = Σ medium_amount` ที่ VG มี `(receivemethodCode)`; ggwcustomerid จาก `payer_businesspartnerCode` (**เขียนกลับ `sourceMD`**) → `sufficientMoneyWallet_rv(sourceMD, medium)`
- VG รูปแบบ `(CODE1),(CODE2)`; exception → false

#### `KYCCorporation.API_MoneyTopupBuySell(Model sourceMD, String topupType)` → `""`
- 8 mapping (ต่อใน remark PV/RV):

| mapping | type | trigger | amount | ลูกค้า | remark prefix |
|---|---|---|---|---|---|
| GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE | topup | `DT-PV-30-1` | (N-PV) | (A) | `@TOPUPNETTINGERP@` |
| GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE | withdraw | `DT-RV-31-1` | (N-RV) | (A) | `@WITHDRAWNETTINGERP@` |
| GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD | topup | RVPV_WALLET | (O-PV) | payee | `@TOPUPBYPAYMETHOD@` |
| …PV_TU_BY_PAYMENTMETHOD_UNDO | withdraw | …_UNDO | (O-PV) | payee | `@WITHDRAWBYPAYMETHOD@` |
| GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD | withdraw | RVPV_WALLET (เงินพอ) | (O-RV) | payer | `@WITHDRAWBYPAYMETHOD@` |
| …RV_WD_BY_RECEIVEMETHOD_UNDO | topup | …_UNDO | (O-RV) | payer | `@TOPUPBYPAYMETHOD@` |
| GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE | withdraw | `PV-34` | หัว `pay_amount` | payee | `@WITHDRAWPVERP@` |
| GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE | topup | `RV-34` | หัว `pay_amount` | payer | `@TOPUPRVERP@` |

  amount = Σ `PaymentItem.medium_amount` ที่: (N-PV) `paymentmethodCode = redapivariable(GOLDX_PV, paymentMethodCode_cashbalance)`; (N-RV) `receivemethodCode = redapivariable(GOLDX_RV, receiveMethodCode_cashbalance)`; (O-PV) `(paymentmethodCode)` อยู่ใน `GOLDX_RECEIVEMETHOD_INCREASE_CASH_BALANCE`; (O-RV) `(receivemethodCode)` อยู่ใน `GOLDX_PAYMENTMETHOD_REDUCE_CASH_BALANCE`. (A) `SELECT ggwcustomerid FROM ggwnettingtradeggwnettingtrade WHERE txno=:internal_refdoctype` (error กลืน→0); payee/payer → `loadTraderPartnerInfo`
1. สาขา "other" = `document_categoryCode ∉ {DT-RV-31-1, DT-PV-30-1}` และ `movementtypeCode ∉ {RV-34, PV-34}`
2. `key = txNo-<GOLDX_REGISTER_PROMOCODE>-<ggwcustomerid>`; remark = prefix + key
3. POST `[HTTP_API_RegisterCORPORATION_PROCESS]/moneywallet/topupauto` (topup) | `/moneywallet/withdrawauto`; ถ้า `ggwcustomerid<>0`: `account_id`=wallet id, `amount=round(amount,2)`; body topup `{customer_id, account_id, amount, fee:0, bankbookid:0, bank_customer:0, account_number_customer:"1234", receivemethodtypeid:0, remark, path_img:"", paydatetime:now}`; withdraw `{customer_id, account_id, amount, fee:0, remark, bank_customer:0, account_number_customer:"1234"}`; ส่งด้วย `processAPICallout_fromERP_ByUserToken(url, body, key)`; **ไม่ตรวจ response**
- edge: ggwcustomerid=0 → ไม่ยิง (เงียบ)

#### `KYCCorporation.sufficientMargin(Model aMD, String margin_type, double amount)` → Boolean
- เรียกจาก JSP `wf-checkcondition-undo.jsp` ตอนยกเลิก: `RV-29` → `"BUY"` ("…วงเงินขายไม่พอ"); `PV-28` → `"SELL"` ("…วงเงินซื้อไม่พอ"); amount=`pay_amount`
- GET `[HTTP_API_RegisterCORPORATION_PROCESS]/marginwalletbuy|marginwalletsell/sufficientwallet/<aMD.external_refdoctype>?amount=<amount>` (`_get_ByUserToken`, ไม่ round) → `result.sufficent=="true"`

### 10.4 Netting: ตัดยอดส่ง PO/SO, สร้าง IB/OB, ปลดล็อก

#### `KYCCorporation.NettingUpdatePO_PV(WFFunctionImpl $F, Model sourceMD)` → `""`
- เรียกจาก `GoldTrade_API_P_Netting_UpdatePO` (action `GoldTrade_API_M_Netting_Create_IB` ← GEN_FI_002_PV: `parent_refdocno<>"" && PV-30 && DT-PV-30`); Java §9 บรรทัด 3822
1. `PO = PoFacade(parent_refdocno)`; sort items ตาม `DETAILORDERNO` (ทิศทางไม่ชัดจากโค้ด)
2. ต่อบรรทัด PV (`qty`, `netamount_before_vat`) ที่ `flow_refdoctype='AP1'` × ต่อบรรทัด PO ที่ `quantity > delivery_document_unit`: `ddu' = ddu + qty`; `du' = delivery_unit + convertUnit(qty → base)`; `delivery_value`, `delivery_unit_amount` += `netamount_before_vat`; `status = ddu' >= quantity ? '0':'1'`; `return_status = ddu' > 0 ? '1':'0'`; status '0' → PO (`status<>'cancel'`) state `success`
```sql
UPDATE popomaterialitem SET status=:st, delivery_unit=:du, delivery_document_unit=:ddu, delivery_value=:dv,
       return_status=:rs, delivery_unit_amount=:dua WHERE poid=:po_id AND detailorderno=:detail;
INSERT INTO log_netting_updatepo (pv_txno, pv_document_categorycode, quantity, status, delivery_unit,
  delivery_document_unit, delivery_value, return_status, delivery_unit_amount, MODIFIEDTIMESTAMP) VALUES (…);
```
- edge (ตามโค้ด): **ไม่เทียบ materialCode/บรรทัด** — บรรทัด PV เดียวบวกให้ทุกบรรทัด PO ที่ค้าง; ค่าฐานโหลดครั้งเดียว → PV หลายบรรทัด บรรทัดหลังทับ

**`NettingUpdateSO_RV`**: เหมือนกัน — `SaleorderFacade`, `saleordersaleordermaterialitem` (`saleorderid`), `log_netting_updateso` (`rv_txno, rv_document_categorycode…`), `AR1`; เรียกจาก `GoldTrade_API_P_Netting_UpdateSO` (← GEN_FI_006_RV: `RV-30 && (DT-RV-31 || DT-RV-31-2)`), Java §9 บรรทัด 3273

#### `KYCCorporation.NettingCreateIB(WFFunctionImpl $F, Model aMD)` → Models (1 หัว)
- เรียกจาก `GEN_GGW_NETTING_017_CREATE_IB` (action `GEN_GGW_M_NETTING_016_CREATE_IB_OB` ← GEN_GGW_NettingTrade) เมื่อ `sell_amount>0` และยังไม่มี IB `IB-27` ที่ `parent_refdocno=<netting>` status ∉ (cancel,new); ต่อด้วย `GoldTrade_API_Netting_IB_Sumvalue` + GEN_PC_005. mapping: `IB-27`/`DT-IB-27`, status `new`, `txDate=netting.txDate`, `araptype=after`, item status `0`
1. ต่อ `SellTradeItem`: `PO = flow_refdocno`, `po_qty = quantity`
2. หัวจาก **PO ตัวแรก** (ref, vat, คู่ค้า, branch…); `parent_ref*`=netting, `flow_ref*`=PO; `departmentCode=request_departmentCode`
3. item = **ทุกบรรทัด PO**: `quantity=po_qty`; `amount = po_qty × price_per_unit`; `netamount_before_vat = PO.amount − extra_discount_amount/po_qty×po_qty` (amount เดิมของ PO); `vat_amount = net × 0.07` (hard-code); `netamount_after_vat = net + vat`; `prevoius_discount_amount += extra_discount_amount` (สะกดตามโค้ด); `previous_discount_value_per_unit += extra_discount_per_unit`; `receive_unit = delivery_unit`; `flow_ref*`=PO+detailOrderNo; `po_cost_per_unit`
- edge: PO หลายบรรทัด → ทุกบรรทัดได้ qty เท่ากัน; amount ≠ netamount ถ้า po_qty ≠ qty เดิม

**`NettingCreateOB`**: เหมือนกันจาก `BuyTradeItem` → SO; mapping `GEN_GGW_NETTING_018_CREATE_OB` (`buy_amount>0` และยังไม่มี `OB-27`; ต่อ `…_OB_Sumvalue` + GEN_SD_002_Outbound): `OB-27`/`DT-OB-27`, item status `1`, `storagelocationCode` คำนวณใน XML (netting `RV-30` → ของ SO); หัวเพิ่ม `shippingpoint_*, salepersonCode, outletCode…`, `storagelocationtoCode=SO.storagelocationCode`; item `so_cost_per_unit`

#### `KYCCorporation.netting_unlock(Model sourceMD)` → `""`
- เรียกจาก `GEN_GGW_NETTING_P_007_UNLOCK` (← GEN_GGW_NettingTrade, ไม่มีเงื่อนไข, ช่วง NTG → active1)
- `materialCode` = `BuyTradeItem` แถวแรกที่ไม่ว่าง ไม่งั้น `SellTradeItem`; ว่าง → จบ; POST `[GOLDX_HTTP_API_TRADEX]/backoffice-service/lock/clear-lock` body `{"entityName":"product","code":<mat>}` (`processAPICallout_KYC_ERP`); `responseCode=="COMPLETE"` → รอ 500 ms แล้ว POST `{}` ไป `[GOLDX_URL_WEBHOOK_NETTING]/feedsummary?update=bid-<PROMOCODE|B000>,cid-<ggwcustomerid>,daily-trans,pdcode:<mat>` (ref `txNo-WEBHOOK`)
- edge: ปลดแค่สินค้าตัวแรก; URL webhook ว่างก็ยังยิง

### 10.5 ดอกเบี้ยผิดนัด → AR7

> **ช่วงโค้ดนี้ไม่คำนวณดอกเบี้ย** — ยอด = `amount` ของบรรทัด `Ggwoverdueorder` (VOR) ที่มีอยู่แล้ว ([Ggwoverdueorder](../../documents/GOLD/Ggwoverdueorder.md), [Ggwinterestratecalculation](../../documents/GOLD/Ggwinterestratecalculation.md)); netting อ้างผ่าน `InterestRateItem` (`vor_txno, vor_refdetailorderno, ar_txno, ar_refdetailorderno, ar_pay_amount`) — [Ggwnettingtrade](../../documents/GOLD/Ggwnettingtrade.md); การจองอยู่ §9

action `GEN_GGW_M_NETTING_015_CREATE_AR7_INTEREST`: (1) `GEN_GGW_NETTING_015_CREATE_AR7_INTEREST` เมื่อ `InterestRateItem.size()>0` และมีแถว `ar_refdetailorderno=0`; (2) `GEN_FI_P_SumValue_AR`, `GEN_FI_P_Update_AdjustVat_AR7_APU` ปิด (`false && …`); (3) `GEN_FI_005_AR7` เงื่อนไขเดียวกับ (1); (4) `GEN_GGW_NETTING_016_UPDATE_AR7_TXNO` เมื่อ `size()>0`

#### `KYCCorporation.NettingCreateAR7_interestRate(WFFunctionImpl $F, Model aMD)` → Models (1 หัว)
1. แถว `InterestRateItem` ที่ `ar_refdetailorderno==0` → `VOR = GgwoverdueorderFacade(vor_txno)`
2. หัวจาก VOR **ตัวแรก**: `txType=AR7`, `refDocNo, txDate, refDocDate, credit_term, duedate`; `flow_ref*`=VOR; `parent_ref*`=VOR.flow_ref*; `movementtypeCode = getMovementTypeTo(VOR.txType,"AR7",VOR.movementtypeCode)`; `businesspartnerCode = payer_ = vat_businesspartnerCode = VOR.businesspartnerCode`
3. item = บรรทัด VOR ที่ `detailOrderNo==vor_refdetailorderno`: `materialCode, quantity`, **`price_per_unit = amount`**, `amount`, `handling_quantity=quantity`, `flow_ref*`=VOR+detail, `remark = item.txdate`
- mapping: `document_categoryCode="DT-"+movementtypeCode`, `vat_type=0`, `paymenttype=after`, `init_type=Y`, `internal_refdoctype = netting.txNo`, `currencyCode=STANDARD_CURRENCY`, item status `1`
- edge: หลาย VOR รวมหัวเดียว (ยึด VOR แรก); quantity≠1 → amount สุดท้ายขึ้นกับ item-standard ของ AR (ไม่ชัดจากโค้ด)

#### `KYCCorporation.NettingUpdateAR7_interestRate_txno(WFFunctionImpl $F, Model aMD)` → Models
- ผลไป update `InterestRateItem` (match `detailOrderNo`): `ar_txno`, `ar_refdetailorderno`
1. แถวที่มี `ar_txno` และ AR.status มี `wait` → อนุมัติอัตโนมัติ `TradexFunction.actionConfirm_model({bp_Name:"GEN_FI_005_AR7", pi_ID:getPIIDByTxNo(ar), bp_FlowID: wait→4/wait1→9/wait2→13/อื่น→0, user_Name:"autoactionuser", txType:"AR7", …})`; ตัดแถวออกจากผลลัพธ์
2. AR7 ใหม่ = `select txno from arar where internal_refdoctype=:netting and status<>'cancel'` (แถวแรก)
3. แถวที่เหลือ: จับคู่บรรทัด AR7 ที่ `flow_refdocno=vor_txno` และ `flow_refdetailorderno=vor_refdetailorderno` → ตั้ง `ar_txno`, `ar_refdetailorderno`; และ **ทุกบรรทัด AR7** ส่งเลข AR7 ให้ netting อื่นที่จองบรรทัด VOR เดียวกันและยังเปิด
4. ทุกแถวเดิม: ปิดบรรทัด VOR `status='0'` (ไม่มี vor_refdetailorderno → หา VOR จาก `ararmaterialitem.flow_refdocno/flow_refdetailorderno`)
5. groupBy `vor_txno`: Σ `status` ทุกบรรทัด VOR = 0 → VOR state `success`
```sql
select * from wfpiwfdilink where wfditxno=:ar_txno;   -- getPIIDByTxNo → wfpiid (0 ถ้าไม่เจอ)
select a.id, b.detailorderno from ggwnettingtradeggwnettingtrade a
  join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid
 where b.vor_txno=:ar_item.flow_refdocno and b.vor_refdetailorderno=:ar_item.flow_refdetailorderno
   and a.txno<>:netting and b.ar_txno=''
   and a.status not in ('cancel','active2','success','unapprove2','unapprove1','unapprove','success_pv','success_rv');
UPDATE ggwnettingtradeggwnettingtradeinterestrateitem SET ar_txno=:ar7, ar_refdetailorderno=:ar7_detail
 WHERE ggwnettingtradeid=:id AND detailorderno=:d;
update ggwoverdueorderggwoverdueordermaterialitem SET status='0' WHERE ggwoverdueorderid=:vor_id AND detailorderno=:d;
```
- edge: แถว `vor_txno` ว่าง → `getModel("")` (ไม่ชัดจากโค้ด)

#### `KYCCorporation.Unreserve_Interest_Netting(WFFunctionImpl $F, Model aMD)` → `""`
- เรียกจาก `GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE` (← GEN_GGW_NettingTrade ช่วง → unapprove/unapprove1/unapprove2) เมื่อ `interest_rate_amount>0`
- ต่อแถว: `ar_refdetailorderno<>0` และ `ar_txno<>''` → เปิดบรรทัด AR; ไม่งั้น `vor_refdetailorderno<>0` และ `vor_txno<>''` → คืน reserve VOR
```sql
update ararmaterialitem SET status='1' WHERE arid=:ar_id AND detailorderno=:ar_refdetailorderno;
update ggwoverdueorderggwoverdueordermaterialitem SET reserve_amount=reserve_amount-:ar_pay_amount, status='1'
 WHERE ggwoverdueorderid=:vor_id AND detailorderno=:vor_refdetailorderno;
```
- edge (ตามโค้ด): execute ท้ายทุกรอบ loop แม้รอบนั้นไม่ตั้งคำสั่งใหม่ → รันคำสั่งแถวก่อนซ้ำ (หัก reserve ซ้ำ); แถวแรกไม่เข้าเงื่อนไข → execute "" → exception

### 10.6 ขายสต็อกทองที่ชำระแล้ว (Ggwsellstock "GTS")

BP `GEN_GGW_SellStock` ([Ggwsellstock](../../documents/GOLD/Ggwsellstock.md)) M_001 → M_003 → M_004; ฟิลด์ `ggwcustomerid, po_txno, po_quantity, po_materialCode, GoldpaidItem[]` (`flow_refdocno`=SO, `quantity`, `refDocNo`). คู่ค้า = `select businesspartnerid, businesspartnercode from traderpartnertraderpartner where ggwcustomerid=:id` (แถวแรก) → `loadBusinesspartnerInfo` → `businesspartner_*`, `vat_businesspartner_*`

#### `KYCCorporation.updateStateAP1GoldpaidSellStock(WFFunctionImpl $F, Model aMD)` → `"successAP1"`/`"errorAP1"` (ต่อท้าย remark)
- เรียกจาก `GEN_GGW_SellStock_P_001_updateAP1` (`po_txno<>""`)
- `popomaterialitem` ของ PO ยังมีแถว `DELIVERY_UNIT + :po_quantity < QUANTITY` → `wait_sellstock` ไม่งั้น `active1_sellstock`; AP แรก (`apap` ที่ `flow_refdocno=:po and status='active1' ORDER BY id LIMIT 1`) → `changeStateWFDIList(→ค่านั้น)` = successAP1; ไม่เจอ = errorAP1

#### `KYCCorporation.createOBGoldpaidSellStock(Model aMD, WFFunctionImpl $F)` → Models (OB 1 ใบต่อ GoldpaidItem)
- เรียกจาก `GEN_GGW_SellStock_P_003_createOBGoldpaid` (`GoldpaidItem.size()>0`); ต่อด้วย GEN_SD_002_Outbound
- หัว: `OB-25`/`DT-OB-25-GTS`, `flow_ref*`=SO, parent=sellstock/`"GTS"`, `user_owner=autoactionuser` (XML ทับ `$CURRENTUSERNAME`), `vat_type=1`, `init_type=Y`, `distribute_profit=auto`, `exchange_rate=1`, `araptype=after`, คลัง B, `external_refdocno=GoldpaidItem.refDocNo`; อื่นจาก SO…
- item 1 บรรทัดจาก **บรรทัดแรก SO**: `quantity = base_cost_quantity = GoldpaidItem.quantity`; ราคา/ยอด/vat/handling จาก soItem; `materialCode = po_materialCode`; `quantity2` → `Material.order_unit2code`; `detailOrderNo=(i+1)*100`; `Good`/`Normal Stock Item`/`IC_001`; `order_unitCode`=base → `CalculateFunction.calculateAndSetItemStandard`; SkuItem 1:1 แต่ `cost_per_unit=0`, `cost_amount=0`, discount/adjust=0

**`createIBGoldpaidSellStock`** (IB 1 ใบ; `GEN_GGW_SellStock_P_004_createIBGoldpaid`, `po_txno<>""`, ต่อ GEN_PC_005) ต่างจาก OB: `IB-22`/`DT-IB-22-GTS`, `flow_ref*`=PO, `departmentCode=PO.request_departmentCode`, `currencyCode=STANDARD_CURRENCY`, `distribute_cost=auto`; item จาก **บรรทัดแรก PO**: `quantity = base_cost_quantity = receive_unit = po_quantity`, `detailOrderNo=100`, `check_tolerance=N`, `return_status=1`, `order_unit2Code = poItem.order_unit2Code`, `po_cost_per_unit`

#### `KYCCorporation.initialOB_SKUitem(Models aSourceMS, String ob_movementtypecode)` / `initialIB_SKUitem(...)`
- ผูก predefine-mapping ตอน init (`businessdocumentextend`): Outbounddelivery จาก SO = `GEN_SD_INITIAL_OUTBOUNDDELIVERY` + `GOLDX_TRADE_OB_INIT_SKUITEM`; Inbounddelivery จาก PO = `GEN_PC_INITIAL_INBOUNDDELIVERY` + `GOLDX_TRADE_IB_INIT_SKUITEM`; args `($P.MaterialItem, $P.movementtypeCode)`
- movement ∉ {`OB-25`,`OB-26`} (IB ∉ {`IB-22`,`IB-23`}) → Models ว่าง; ไม่งั้น clone + `withdraw_materialcode` = สินค้าจริง (ไม่เจอ ""); mapping: `SkuItem.materialCode = withdraw_materialcode`, `cost_per_unit = price_per_unit`, `cost_amount = amount`, `ref_orderkey = detailOrderNo`
```sql
-- F02_02_getRealMaterialByTradeMaterial(tradeCode)
select a.code as real_materialcode from materialmaterial a join materialmaterialwithdrawproductitem b on a.id=b.materialid
 where b.withdraw_materialcode=:tradeCode order by b.detailorderno desc limit 1
```
- edge: exception กลืน

### 10.7 แปลงสินค้าเป็นทองฝาก GDS

#### `KYCCorporation.GX_CREATE_GOLDSTOCK(String type, Model sourceMD, String businesspartnerCode)` → Models
- เรียกจาก `F_19_12_01_GX_CREATE_GDS` `("GDS_GR", $M, $M.businesspartnerCode)` (GR `GR-44`) และ `F_19_12_01_GX_CREATE_GDS_GI` `("GDS_GI", …)` (GI `GI-44`) → `GolddepstockItem`; `GAS_GI`/`GAS_GR` รองรับแต่ไม่มีผู้เรียก
1. clone `MaterialItem`; ไม่มีบรรทัด `materialtypecode ∈ {SMT43, SMT71}` → คืน clone เดิม
2. มี → **ทุกบรรทัด**: `weight = handling_quantity` (`GAS_*`: `quantity`); `wp = F02_02_getMaterialWithdrawProduct(mat)`; `weight = weight × wp.quantity / Material.weight`; `amount = cost_amount = weight × price_per_unit`; `cost_per_unit = price_per_unit` (`GDS_GI` = `TradexFunction.getDepositCostByMaterialCode(wp.withdraw_materialcode, bp).cost_amount_perunit`, §4); `materialCode = wp.withdraw_materialcode`
```sql
select b.withdraw_materialcode, b.quantity, b.order_unitcode from materialmaterial a
  join materialmaterialwithdrawproductitem b on a.id=b.materialid where a.code=:mat order by b.detailorderno desc limit 1
```
- edge: ไม่มี withdraw product → qty 0, materialCode ""; `Material.weight=0` → หารศูนย์ (NaN); GDS_GI `cost_amount` = ยอดขาย

### 10.8 Webhook ตาม config

#### `KYCCorporation.callWebhook_byConfig(Model sourceMD)` → `""`
- 12 mapping `GEN_GGW_WEBHOOK_{APU,ARU,CUSTOMERMARGIN,GAS,GDS,GI,GPS,GR,IB,OB,PV,RV}` ใน `GEN_GGW_WEBHOOK_DOCUMENT` (`txType` ตรง; CUSTOMERMARGIN=`startsWith("CMG")`) ← 21 BP
1. businesspartnerCode: CMG/CMGS/CMGT/GI/GR/IB/OB → หัว; PV → `payee_`; RV → `payer_`; GAS/GPS/GDS → แถวแรกที่ไม่ว่างของ `Goldavastock/Goldpaidstock/GolddepstockItem`; APU/ARU → `GLAccountItem.vat_businesspartnerCode`; อื่น (CMGC/CMGG) → "" ⇒ id 0 → `ggwcustomerid` จาก `loadTraderPartnerInfo`
2. `select type, ducumenttype, movementtypecode, parameter from webhook_config where ducumenttype=:txType and movementtypecode like CONCAT('%(<movementtypeCode>)%')` (เก็บ `(MOV1),(MOV2)`)
3. ต่อแถว: `parameter` แทน `$BRANCH$`→`GOLDX_REGISTER_BRANCH_O2O_ID`, `$CUSTOMERID$`→ggwcustomerid; `roomid = "room-<branchid>-<ggwcustomerid>"`; ข้าม (parameter="") ถ้า `selling` และ (`GOLDX_REGISTER_PROMOCODE="B000"` หรือ `GOLDX_URL_WEBHOOK_SELLING` ว่าง) / `company` และ `GOLDX_URL_WEBHOOK_COMPANY` ว่าง / `customer` และ `GOLDX_URL_WEBHOOK_CUSTOMER` ว่าง
4. parameter ไม่ว่าง →
```sql
INSERT INTO temp_api_export_webhook_goldx (txno, txtype, status, valueupdate, reponsecode, createtime,
  modifiedtimestamp, send_status, ggwcustomerid, calltype, branchid, roomid)
VALUES (:txNo, :txType, :doc_status, :parameter, '', now, now, 'N', :ggwcustomerid, :type, :branchid, :roomid)
```
- ไม่ยิง HTTP เอง; ตัวส่ง (อ่าน `send_status='N'`) ไม่พบใน jsrc/lib — ไม่ชัดจากโค้ด; item `businesspartnerCode` null → NPE

### 10.9 Margin ลูกค้า (CMGC/CMGG, unapprove)

#### `KYCCorporation.checkCMGIstatus(Model sourceMD, String action)` → String
- เรียกจาก `GEN_GGW_M_CUSTOMERMargin_GOLD_Approve`/`_unApprove`, `_MONEY_Approve`/`_unApprove`; XML: `checkCMGIstatus(...,"approve"|"unapprove").equals("X")` → `WFControllerFacade.changeStateWFDIList(0, [flow_refdoctype/no], "X")` = state ของเอกสารแม่
- SQL: `select (status) from ggwcustomermarginggwcustomermargin where FLOW_REFDOCNO=:flow_refdocno and txtype=:คู่` (CMGC↔CMGG, แถวแรก)

| action | เอกสารคู่ | ผล |
|---|---|---|
| unapprove | ไม่พบ / status มี `unapprove` | `cancel1` |
| unapprove | status มี `active` | `active` |
| approve | ไม่พบ / มี `unapprove` / มี `active` | `active` |
| ใดๆ | status อื่น หรือ txType ไม่ใช่ CMGC/CMGG | `active3` (default) |

- เช็ค `unapprove` ก่อน `active` (substring); exception กลืน → ค่าปัจจุบัน

#### `KYCCorporation.API_MTopupWithdrawBuySell_UnApprove(WFFunctionImpl $F, Model sourceMD, String topupType)` → `""`
- เรียกจาก `GEN_GGW_Margin_011_UnApprove_PV` (`PV-26`), `_012_UnApprove_GI` (`GI-44`) ใน `GEN_GGW_M_Margin_004_UnApprove_PV_GI` ← GEN_FI_002_PV, GEN_MM_002_GI_2LEVEL; ทั้งคู่ `"BUYSELL"`
1. `CMG = GgwcustomermarginFacade(flow_refdocno)` ([Ggwcustomermargin](../../documents/GOLD/Ggwcustomermargin.md)); `amount = Σ CMG.PvItem.margin_amount` (PV) / `Σ CMG.GiItem.margin_amount` (GI) — ทุกแถว CMG; ไม่ round
2. `key = txNo-<PROMOCODE>-<id>`; USD → ต่อ `-USD-<PROMOCODE>-<id>` อีกชุด
3. id≠0: POST `[HTTP_API_RegisterCORPORATION_PROCESS]/marginwalletbuy/mtopupauto` (`remark=TopupBUY`, `transactiontype=BUY`) แล้ว `/marginwalletsell/mtopupauto` (`TopupSELL`, `SELL`); USD → `marginwalletbuyusd`/`marginwalletsellusd`, `TopupBUYUSD`/`TopupSELLUSD`; body = body topup 10.3 + `account_id=id` (ไม่ใช่ wallet id), `transactionnumber=key`, `transactiontype`
4. response **ครั้ง SELL** มี `"200"` →
```sql
UPDATE traderpartnertraderpartnergoldmarginitem SET quantity=quantity+:qty            -- GI ต่อบรรทัด
 WHERE TRADERPARTNERID IN (SELECT ID FROM traderpartnertraderpartner WHERE CODE=:businesspartnerCode)
   AND materialCode=:mat;
UPDATE traderpartnertraderpartner SET creditlimit_buy=creditlimit_buy+:amount, creditlimit_sell=creditlimit_sell+:amount
       [, margin_amount=margin_amount+:Σ MaterialItem.pay_amount]                      -- PV เท่านั้น
 WHERE ggwcustomerid=:id;
```
5. topupType อื่น (`BUY`/อื่น=SELL) ยิงครั้งเดียว ไม่อัปเดต DB (ไม่พบใน XML)
- edge: อัปเดต DB แม้ BUY ล้มเหลว (ดูแค่ SELL และแค่มี "200" ในข้อความ); id=0 → ไม่ทำอะไร

### 10.10 `RVCreateGPS_Revert` — XML เรียกเมธอดที่ไม่มีในโค้ด
- `predefinemapping/F_19_12_01_GX_RV_CREATE_GPS_Revert.xml` (→ `Goldpaidstock`) เรียก `RVCreateGPS_Revert($F,$M)` จาก `FT_19_09_01_CreateGoldpaidGPSByRv_undo` ← GEN_FI_006_RV เมื่อ `ERP_SERVER_TRADER=Y && movementTypeCode<>RV-30` และมี GPS `GPS-01` status `success` ที่ `internal_refdocno=<RV>`
- **grep ทั้ง jsrc ไม่พบเมธอดนี้** → กับ jar ชุดนี้จะ error ตอน runtime ถ้าเงื่อนไขจริง (ยังไม่ยืนยันกับ server; อาจมีใน jar อื่น)

### 10.z เมธอดที่ข้าม / ไม่ถูกอ้าง
- `checkInventoryStockCarry_tso` — dead code (ไม่มีผู้เรียก)
- `getInventoryStockCarry_tso` — stub คืน `0.0`; ใช้แค่โดยเมธอดบน
- `getPIIDByTxNo` — helper ภายใน (10.5)
- `F02_02_getMaterialWithdrawProduct` — helper ภายใน (10.7)
- `F02_02_getRealMaterialByTradeMaterial` — helper ภายใน (10.6)
- `sufficientMoneyWallet_rv` — เรียกจาก Java เท่านั้น (10.3)
- `checkStockdetail_TSO` — JSP เท่านั้น (10.2)
- `sufficientMargin` — JSP เท่านั้น (10.3)

## 11. KYCFunction + APIRegisterFunction (ยืนยันรายการลงทะเบียน / อัปเดตข้อมูลลูกค้า-สินค้าลูกค้าไปยังระบบภายนอก)

### 11.1 ภาพรวม การถูกเรียก และ datasource

**การถูกอ้าง: ไม่พบผู้เรียก (dead code ทั้งสองคลาส)** — ไม่พบในทุกจุดที่ค้น: workflow XML, `gold_refs.tsv`, Java คลาสอื่น (มีแค่ 2 คลาสนี้เรียกกันเอง) และ red.war `*.jsp` (ไฟล์ชนิดอื่นใน red.war ค้นไม่จบเพราะ timeout) ฟิลด์ input (`idcard_photo_result` …) ก็ไม่มีในเอกสาร workflow ใด log อ้างชื่อ `GGWRegisterForm` จึงน่าจะคัดลอกมาจากระบบหลังบ้านอื่น (ไม่ชัดจากโค้ด) ที่บันทึกไว้เพราะเป็น contract กับ KYC service เส้นทางที่ใช้จริงคือ `KYCCorporation` → `/security/customer/update-customer?lang=th` (§8) โดย connector อยู่ใน §12 ส่วน `MSFunction.updateCustomerInfo` (`<HTTP_API_KYC_PROCESS>/update-customer-standard`, `{boCustomerId, authCustomerId, customerStatus:"RELEASE"}`) ก็ไม่มีผู้เรียกเช่นกัน

**Datasource**
- `querydata` → `MyDB.getPoolDBConnection()` (pool ตั้งต้น = `java:/REDDS`) ใช้กับ SQL ทุกคำสั่ง แยก connection ทีละ statement ไม่มี transaction
- `findMaxItemID` → `getPoolConnection(JNDI)`: `java:/REDDS_AUTHORIZATION` (`ms_customer_edit`), `java:/REDDS_GWBO` (`ggwcustomerrequestedit`, `ggwcustomerproduct`); `java:/BTNCCENTERDS` ถูกแทนด้วย KEYVALUE `API_CENTER_DATABASE_JNDI` (`systemparametersystemparameterparamitem`, `SYSTEMPARAMETERID=1000001`); `java:/REDDS` = pool ตั้งต้น; ล้มคืน `null` — INSERT `ggwcustomerrequestedit` ไปทาง pool ตั้งต้น แต่หา max(id) ทาง REDDS_GWBO (ไม่ชัดจากโค้ดว่าเป็น DB เดียวกันหรือไม่)
- config: `MSFunction.getSystemparameterBykey(g,n)` = `SELECT variable_value FROM wfsystemparameter WHERE variable_group=:g AND variable_name=:n LIMIT 1` (ไม่พบคืน "")
- `Model` อ่าน key ได้โดยไม่สนตัวพิมพ์ (querydata เก็บตัวใหญ่ โค้ดอ่านตัวเล็ก) — อนุมานจากวิธีใช้

### 11.2 ยืนยันผล KYC ลงทะเบียน

#### `KYCFunction.API_VerifyTransactionRegister(Model sourceMD, String status) throws Exception`
- **จุดประสงค์**: บันทึกผล KYC (อนุมัติ/ไม่อนุมัติ/ส่งกลับแก้) ลง `ggwcustomer` แล้วแจ้ง KYC service พร้อมสินค้าที่ใช้ได้ หรือรายการช่องที่ต้องแก้
- **input**: `status` (เทียบตัวพิมพ์ตรงตัว); `sourceMD`: `customerid`, `customergroupid/code/name`, `nationalityCode`, ผลตรวจรายช่อง `<p>_result/_edittypeid/_edittypeCode/_edittypeName` (11.3)
- **ขั้นตอน**:
  1. `approve`→`APPROVE`, `release`→`REJECT` (release = ไม่อนุมัติ), ค่าอื่น→`WAIT`
  2. UPDATE กลุ่มลูกค้า (ทุกสถานะ) ถ้า exception → **return `"error"` ทันที**
  3. UPDATE `kyc_status` แล้ว SELECT ggwcustomer → `setGgwcustomer()` — exception ในขั้นนี้**โยนออกจากเมธอด**
  4. `approve` → `setProductItem()` ไม่งั้น `Product=[]`; `wait` → DELETE แถวขอแก้ของลูกค้าแล้ว `setRequestEditItem()` ไม่งั้น `RequestEdit=[]`
  5. `updateCustomerAPI("requestedit", md, set_status)` (exception ถูกกลืน) → คืน `""`=สำเร็จ / `"error"`
```sql
UPDATE ggwcustomer SET ms_customer_group_id=:customergroupid, ms_customer_group_code=:customergroupcode,
       ms_customer_group_name=:customergroupname WHERE id=:customerid;
UPDATE ggwcustomer SET kyc_status=:set_status WHERE id=:customerid;      -- APPROVE|REJECT|WAIT
SELECT * FROM ggwcustomer WHERE id=:customerid;
DELETE FROM ggwcustomerrequestedit WHERE ggwcustomerid=:customerid;      -- เฉพาะ wait
```
- **edge cases**: commit DB ก่อนยิง API และไม่มี rollback (API ล้ม = kyc_status เปลี่ยนแล้วแต่ปลายทางไม่รู้); ตัวแปร `update_usage` ไม่ได้ใช้

| `status` | `kyc_status` | `Product` | `RequestEdit` | `ggwcustomerrequestedit` | API |
|---|---|---|---|---|---|
| `approve` | APPROVE | ตามกลุ่ม | [] | ไม่แตะ | `update-customer` (มี product) → `update-customer-product` |
| `release` | REJECT | [] | [] | ไม่แตะ | `update-customer` |
| `wait` | WAIT | [] | ช่องที่ผล=`E` | DELETE แล้ว INSERT | `update-customer` |
| อื่นๆ | WAIT | [] | [] | ไม่แตะ | `update-customer` |

#### `KYCFunction.setGgwcustomer(...)` (private)
- property ของ payload: `customerId` (=arg), `sv_auth_ms_customer_id`, `kyc_status` (ตัวใหญ่), `ms_branch_ID`, `ms_department_ID`, `ms_customer_group_ID` (ค่าหลัง UPDATE), `thaiCitizen` (`nationalityCode` แปลงตัวเล็กแล้วมี `"th"`; ไม่ถูกส่ง API); `language/expiration_date/birth_date` อ่านมาแต่ไม่ใช้; exception ถูกกลืน

#### `KYCFunction.setProductItem(Model md, long customerid, long customergroupid)` (private)
- **ขั้นตอน**: (1) ดึงสินค้าของกลุ่ม ถ้าได้ 1 แถวที่ `ggwproductid=0` (กลุ่มไม่มีสินค้า) → list ว่าง (2) ต่อสินค้า: เริ่มที่ `active=can_transfer=can_top_up=can_buy=can_sell=true` ถ้าพบใน `ggwproduct` ให้ flag = (`คอลัมน์=='Y'`) (3) ใส่ `{active, productId(String), can_*}` ลง `md.Product` (4) `findMaxItemID(ggwcustomerproduct)` แล้ว `++` แต่**ไม่ได้ใช้**
```sql
SELECT b.ms_product_id AS ggwproductid, b.ms_product_code, b.ms_product_name
  FROM ggwcustomergroup a LEFT JOIN ggwcustomergroupproduct b ON a.id=b.ggwcustomergroupid
 WHERE a.id=:customergroupid AND usagestatus='release' AND removestatus<>'remove';
SELECT can_buy, can_sell, can_transfer, can_top_up, active FROM ggwproduct
 WHERE id=:ggwproductid AND usagestatus='release' AND removestatus<>'remove' LIMIT 1;
```
- **edge cases**: **ไม่พบสินค้า/ถูกลบใน `ggwproduct` → สิทธิ์ทุกตัว = true**; `usagestatus/removestatus` ใน SQL แรกไม่มี alias — ไม่ชัดจากโค้ดว่าเป็นของ a หรือ b (ถ้า error ambiguous จะถูกกลืน → ไม่มี `Product` → callout คืน `"error"`)

### 11.3 รายการขอแก้ไขข้อมูล (`setRequestEditItem`) และการสร้าง ID

#### `KYCFunction.setRequestEditItem(Model sourceMD, Model md)` (private, ~1,030 บรรทัด)
- **อัลกอริทึม**: (1) `max_id` = ตามกฎ ID ด้านล่าง (2) วน 28 ช่อง: `requestEdit = (<p>_result=="E")`, `comment = <p>_edittypeName` (ถ้า requestEdit และไม่ null ไม่งั้น `""`) (3) ใส่ `{id:0, tabName(API), fieldName, requestEdit(Boolean), comment, detailOrderNo}` ลง list **ทุกช่อง** (4) ถ้า requestEdit: `max_id+=1` แล้ว INSERT (5) จบลูป `setRequestEditItemID()` เติม id แล้วตั้ง `md.RequestEdit` (6) กิ่ง "มีแถวแล้ว→UPDATE" ในทุกช่อง**ไม่เคยรัน** (`getByOrderNo` คืน false เสมอ + แถวถูก DELETE ไปก่อนแล้ว)
```sql
INSERT INTO ggwcustomerrequestedit (id, field_name, tab_name, ggwcustomerid, detailorderno, active, version,
       create_by, create_date, modify_by, modify_date, request_edit_typeid, request_edit_typecode, request_edit_typename)
VALUES (:max_id, :field_name, :tab_name_db, :customerid, :detailOrderNo, '', 1, 0, CURRENT_DATE, 0, CURRENT_DATE,
        :<p>_edittypeid, :<p>_edittypeCode, :<p>_edittypeName);
```
**Mapping ช่อง** `detailOrderNo:<p>` — `field_name` (ใช้ทั้ง DB และ API) = UPPER(`<p>`) ยกเว้นที่เขียน `→`

| tab_name DB → tabName API | ช่อง |
|---|---|
| NATIONALITY → NATIONALITY | 100:`nationality` |
| Verify_IDCard → ID_PASSPORT_IMAGE | 200:`idcard_photo`→ID_PASSPORT_IMAGE |
| SELFIE_IMAGE → SELFIE_IMAGE | 300:`selfe_with_card`→SELFIE_IMAGE |
| PERSONAL_INFO → PERSONAL_INFORMATION | 400:`prefix`(*1), 500:`first_name`, 600:`last_name`, 700:`personal_id` (ถ้า `sourceMD.nationalityCode` มี `"THAI"`) ไม่งั้น `passport_number` →PERSONAL_ID_OR_PASSPORT, 800:`birth_date`→DATE_OF_BIRTH, 900:`expiration_date`→ID_OR_PASSPORT_EXPIRE_DATE, 2200:`occupation` |
| ADDRESS_INFO → ADDRESS_INFORMATION | คู่ "ทะเบียน `<a>` / ปัจจุบัน `current_<a>`" (field ปัจจุบัน = `CURRENT_`+field): country 1000/1600; address1→ADDRESS_LINE_1 1100/1700; address2→ADDRESS_LINE_2 1200/1800; province 1300/1900; district 1400/2000; subdistrict→SUB_DISTRICT 1500/2100; city 2600→CITY_TOWNSHIP / 2300→CURRENT_CITY; state 2700→STATE_PROVINCE / 2400→CURRENT_STATE; post_code_zip_code 2800 / 2500→CURRENT_POSTCODE_ZIPCODE |

ลำดับที่วนจริง (id เรียงตามนี้): 100–900, 2200, 1000–2100, 2300, 2600, 2400, 2700, 2500, 2800 ค่าคงที่ของแถว: `active=''`, `version=1`, `create_by=modify_by=0`, วันที่เป็น `CURRENT_DATE`
(*1) PREFIX เช็คชื่อผิด (`prefix_result_edittypeName != null`) ทำให้ `comment` ใน API เป็น `""` เสมอ (ใน DB ยังได้ typename ปกติ)
- **edge cases**: `sourceMD.nationalityCode`=null → NPE ที่ช่อง 700 (ถูกกลืน): แถว 100–600 ถูก insert ไปแล้ว ช่องที่เหลือหาย และ `RequestEdit` ไม่ถูกตั้ง → callout คืน `"error"` ไม่ยิง API; เกณฑ์ "คนไทย" มี 2 แบบ (ที่นี่ `"THAI"` case-sensitive บน sourceMD, `setGgwcustomer` ใช้ `"th"` บน ggwcustomer)

#### กฎสร้าง ID — `findMaxItemID` / `getByOrderNo` / `getIDByOrderNo` / `setRequestEditItemID` (private)
- `findMaxItemID(main, table, customerid, dbDS)` = `SELECT max(id) AS id FROM <table>` ผ่าน JNDI `dbDS` (arg อื่นไม่ใช้); ล้มหรือว่างคืน 0
- **id = max(max(ms_customer_edit.id)@REDDS_AUTHORIZATION, max(ggwcustomerrequestedit.id)@REDDS_GWBO) + n** (n = ลำดับแถวที่ insert ในรอบ) น่าจะเพื่อกันชนกับ `ms_customer_edit` ปลายทาง (ไม่ชัดจากโค้ด); ไม่มี lock/sequence → เรียกพร้อมกันได้ id ซ้ำ; DELETE ก่อนหา max → id ที่เพิ่งลบถูกใช้ซ้ำได้
- `getByOrderNo`: query แล้ว **return false เสมอ** (บั๊ก) ⇒ `getIDByOrderNo` (`select id … where detailorderno, ggwcustomerid`) ไม่เคยถูกเรียกจริง
- `setRequestEditItemID`: `SELECT * FROM ggwcustomerrequestedit WHERE ggwcustomerid=:customerid` จับคู่ `detailorderno` กับ Model ตัวแรก ถ้า Model id=0 ให้ใช้ id จาก DB ⇒ `customerEditDTOList[].id = ggwcustomerrequestedit.id`

### 11.4 ส่งข้อมูลไป KYC service ภายนอก

#### `KYCFunction.updateCustomerAPI(String actionName, Model md, String status)`
- `base` = `wfsystemparameter` MS/`HTTP_API_KYC_PROCESS` → `ret = updateCustomerAPICallOut(base+"/update-customer")`; ถ้า `APPROVE` → `ret = updateCustomerProductAPICallOut(base+"/update-customer-product")` ซึ่ง**เขียนทับผล call แรก** (call แรกล้มแต่ call สองผ่านก็ยังคืน `""`); `actionName`/`rtObj` ไม่ได้ใช้; exception → `"error"`

#### `APIRegisterFunction.updateCustomerAPICallOut(apiURL, actionName, md_cus, dataList, status)`
- **request**: `customerId` (ggwcustomer.id), `authCustomerId` (`sv_auth_ms_customer_id`), `customerStatus` (APPROVE|REJECT|WAIT), `branchId` / `departmentId` (ใส่เฉพาะเมื่อ >0), `customerGroupId` (ใส่เสมอ), `customerProductDTOList[]` = `{id:0, active, productId, canTransfer, canTopUp, canBuy, canSell}` (จาก `Product`), `customerEditDTOList[]` = `{id, tabName, fieldName, requestEdit:"true" (สตริง), comment}` เฉพาะช่องที่ `detailOrderNo`∈{100…2800} และ `requestEdit=="true"`
- **response**: ผ่าน `APIRestfulConnectorRF.processAPICallout_KYC` แล้วแค่ `new JSONObject(body)` **ไม่อ่านฟิลด์ใดเลย**: parse ได้ → `""`, parse ไม่ได้ → `"error"`; ถ้า `Product`/`RequestEdit` เป็น null → NPE → `"error"` ไม่ยิง API

#### `APIRegisterFunction.updateCustomerProductAPICallOut(apiURL, actionName, md_cus, dataList)`
- **request**: `customerId, authCustomerId, branchId(>0), customerGroupId, customerProductDTOList[]` (สินค้า**ไม่มี `id`**); ใช้ `processAPICallout_KYC_updateProduct`; ตัดสินผลเหมือนตัวบน

#### HTTP (`APIRestfulConnectorRF`, §12)

| call | Method | URL | Header | log |
|---|---|---|---|---|
| ขอ token (ทุก call ไม่ cache) | POST | URL เต็มจาก MS/`HTTP_API_GET_KYC_TOKEN`; body `{username,password}`=[REDACTED] จาก MS/`API_USERNAME_KYC_TOKEN`, `API_PASSWORD_KYC_TOKEN` | `Content-Type` | – |
| update-customer | POST | `<HTTP_API_KYC_PROCESS>/update-customer` | `Authorization: Bearer [REDACTED]`, `Content-Type: application/json` | `log_api_send` `'update-customer'` |
| update-customer-product | POST | `<HTTP_API_KYC_PROCESS>/update-customer-product` | เหมือนบน | ไม่มี |

- token มาจาก **response header `Authorization`** (`[Bearer xxx]` → ตัดส่วนหลังช่องว่างแรกถึง `]`); timeout 20 วินาที; response UTF-8 → `tis2UTF8.convertBack`; 200 → คืน body; non-200 → exception → `""` (callout → `"error"`)
- `log_api_send`: ก่อนยิง INSERT `(ID=max(id) ของ api_name+1 หรือ 10001, API_NAME, TYPE=0, MODIFIEDTIME, STATUS='Y', DATA=<request>, RESPONSE='')`; หลังยิง INSERT ID เดิม `TYPE=1, STATUS='Y'(200)/'E', RESPONSE=<body>`; ถ้าเกิด exception (รวม non-200) **ไม่มีแถว TYPE=1** (เช็ค `APIlogID != null` ซึ่งเป็น null เสมอ)

### 11.z เมธอดที่ข้าม / ไม่ถูกอ้าง
- ทั้งสองคลาส — ไม่มีผู้เรียกจาก workflow/JSP/Java อื่น (11.1)
- `querydata`, `_getPoolDBConnection`, `closeStatement`×2, `closeConnection`×2 — boilerplate
- `getPoolConnection`, `getCenterDBPoolConnection` — DB helper (11.1)
- `updateMS_execute` — ไม่มีผู้เรียก (MSFunction/TradexFunction ใช้สำเนาของตัวเอง)
- `setAddressItem` — private ไม่มีผู้เรียก (อ่าน `ggwcustomeraddress`; `postCodeZipCode` = `post_code_zip_code` ไม่งั้น `post_code`)
- `getByOrderNo` / `getIDByOrderNo` — ไม่มีผลจริง (11.3)
- ไม่ชัดจากโค้ด: pool ตั้งต้นกับ REDDS_GWBO เป็น DB เดียวกันหรือไม่; alias ของ `usagestatus/removestatus`; เหตุที่หา max id ข้ามไป `ms_customer_edit`; `Model.getString()` ของค่า Boolean ได้ `"true"` หรือไม่ (callout พึ่งพฤติกรรมนี้)

## 12. HTTP connectors + red.plugin.api.APIService

### 12.1 ภาพรวม / datasource / pattern ร่วม
- **คลาส**: `red.plugin.core.{APIRestfulConnector (ARC), APIRestfulConnectorRF (RF), APIMSRestfulConnector, APIMSOrderFunction, APIFunction, api.ActionList}` + `red.plugin.api.APIService`
- **ผู้อ้าง**: ไม่มี workflow XML (233: 0 ไฟล์) — Java (`KYCCorporation`, `MSFunction`, `MSCalculateFunction`, `MMFunction`, `APIRegisterFunction`) + JSP (12.5)
- **Datasource**: `RF.querydata()` = `java:/REDDS_LOG` (`log_api_send`); `RF.querydata_erp()` = `java:/REDDS` (`MyDB.getPoolDBConnection()`, `log_register_o2o`); connection null → log หายเงียบ. **Config**: GLOBAL = `CoreFunction.getSystemParameter(KEY)` (`systemparametersystemparameter` code=`'GLOBAL'` → `…paramitem.KEYNAME/KEYVALUE`); MS = `MSFunction.getSystemparameterBykey("MS",KEY)` (`wfsystemparameter` `variable_group='MS'`)
- **Pattern ร่วม** (`HttpURLConnection`): timeout 20000 ms, ไม่มี retry/idempotency (`txno` ใช้แค่ log); body = `json.toString()` UTF-8; response UTF-8 → `tis2UTF8.convertBack()` = no-op (`_notConvertUTF=true`); **HTTP ≥400 → `getInputStream()` throw → catch, body error หาย** (ยกเว้น #7 อ่าน `getErrorStream`)
- **Auth** (header `Authorization` เว้นแต่ระบุ):

| รหัส | รูปแบบ | ที่มา (key) |
|---|---|---|
| S | `<static key>` ไม่มี scheme | hardcode ใน bytecode `[REDACTED]` — ค่าเดียวกัน 7 จุด |
| G | `Bearer` | login `GLOBAL GOLDX_HTTP_API_TRADEX`+`/security/login`, user/pass `GLOBAL API_USERNAME_ADMIN_GOLDX`/`API_PASSWORD_ADMIN_GOLDX` |
| KG / KM / AM | `Bearer` | login URL เต็ม `HTTP_API_GET_KYC_TOKEN` + user/pass `API_USERNAME_KYC_TOKEN`/`API_PASSWORD_KYC_TOKEN` — KG อ่านจาก GLOBAL, KM จาก MS; AM = MS แต่ user/pass `API_USERNAME_ADMIN_TOKEN`/`API_PASSWORD_ADMIN_TOKEN` |
| H | header `apikey` = param | caller |
| C | `<apiKey>` ดิบ | caller (`MS API_KEY_FLOW_CHECK_STOCK`) |

Bearer **ไม่ cache** — login ใหม่ทุก call (worst case 2×(20+20) s)

### 12.2 ตารางเปรียบเทียบ connector
พารามิเตอร์ = `(apiURL, json)` เว้นแต่ระบุ; timeout 20 s/20 s ทุกแถว. Content-Type `application/json`: ทุก POST, #7 เฉพาะ POST/PUT/DELETE, #17/#18 แม้ GET, #3/#4 ไม่ตั้ง. LAS = pre (TYPE 0) ก่อน connect + post (TYPE 1) เมื่อได้ code; O2O (12.4)

| # | เมธอด | HTTP/Auth | Body ส่ง | HTTP 200 คืน | 2xx อื่น | ≥400 / exception | Log |
|---|---|---|---|---|---|---|---|
| 1 | `ARC.processAPICallout` | POST/S | json | body | body | `""` | – |
| 2 | `ARC.processAPICallout_post(…, txno)` | POST/S | json | `"200"` (ไม่คืน body) | `"<code>"` | `"error"` | O2O `Margin` |
| 3 | `ARC.processAPICallout_get` | GET/S | – (`json` ทิ้ง) | body | body | `""` | – |
| 4 | `ARC.processAPICallout_get_ByUserToken` | GET/G | – | body | body | `""` | – |
| 5 | `ARC.processAPICallout_post_ByUserToken(…, txno)` | POST/G | json | `"200"` | `"<code>"` | `"error"` | O2O 200→`Margin`, อื่น/exception→`SAaccount` |
| 6 | `ARC.processAPICallout_KYC` | POST/S | json | body | body | `""` | – (= #1) |
| 7 | `ARC.processAPICalloutMS(apiURL, httpMethod, apikey, json)` | param/H | json เสมอ (GET+body → JDK เปลี่ยนเป็น POST) | body | body | body จาก error stream (null→`""`) | – |
| 8 | `RF.getCustomerBearerToken(apiURL, username, password)` | POST/– | `{"username","password"}` | token จาก header | = | `""` | – |
| 9 | `RF.processAPICallout_KYC` | POST/KM | json | body | body | `""` | LAS `update-customer` (exception → มีแต่แถว pre) |
| 10 | `RF.processAPICallout_KYC_updateProduct` | POST/KM | json | body | body | `""` | – |
| 11 | `RF.updateCustomerStandardAPICallOut` | POST/AM | json | body | body | `""` | LAS `update-customer-standard` |
| 12 | `RF.processAPICallout_Register(…, txno)` | POST/– | json | **`""` = สำเร็จ** | `"<code>"` | `"error"` | O2O `register` |
| 13 | `RF.processAPICallout_KYC_ERP(…, txno)` | POST/KG | json | body | `"<code>"` | `""` | O2O `kyc` (รวม exception) |
| 14 | `RF.processAPICallout_fromERP_ByUserToken(…, txno)` | POST/G | json | body | `"<code>"` | `""` | O2O `MTopup` (exception ไม่ log) |
| 15 | `APIMSRestfulConnector.processAPIMSCallout` | POST/S | json | body | body | `""` | – |
| 16 | `APIMSRestfulConnector.processAPIMSCallout_ERP` | POST/S | json | body | body | `""` | – (= #15) |
| 17 | `APIMSOrderFunction.calculatePenalty(apiURL, dataList)` | GET/S | – (`dataList` ไม่ใช้) | body (charset default JVM) | `""` | `""` | – |
| 18 | `APIMSOrderFunction.checkStockByProductandCompany(apiURL, dataList, apiKey)` | GET/C | – | body ถ้า code 200 หรือ 1 (1 ไร้ความหมาย) | `""` | `""` | – |

### 12.3 `RF.getCustomerBearerToken(apiURL, username, password)`
POST `{"username","password"}` → อ่าน **response header** `Authorization` (case-sensitive) รูป `[Bearer xxx]` ตัดหลังช่องว่างแรกถึงก่อน `]`; body ไม่ใช้. ผู้ใช้: #4,#5,#9–#11,#13,#14 + `sendtradex_callout_process.jsp`. edge: ไม่มี header → `""` → ส่ง `Bearer ` เปล่า; exception กลืน; `"error"` เฉพาะสร้าง JSON ไม่ได้

### 12.4 การ log
```sql
-- genAPILogID(apiName) [REDDS_LOG]: newid = max(id)+1, ถ้า null/0 → 10001
SELECT max(id) AS id FROM log_api_send WHERE api_name = :apiName;
-- writePreApiSendLog(apiName, data) → คืน logID
INSERT INTO log_api_send (ID, API_NAME, TYPE, MODIFIEDTIME, STATUS, DATA, RESPONSE)
VALUES (:logID, :apiName, 0, :now, 'Y', :requestJson, '');
-- writePostApiSendLog(logID, apiName, httpCode, response)
INSERT INTO log_api_send (...) VALUES (:logID, :apiName, 1, :now, <'Y' ถ้า httpCode=200 ไม่งั้น 'E'>, '', :responseBody);
-- writePostApiSendLog_ToO2O(apiName, httpCode, response, txno, json) [REDDS = DB หลัก]
INSERT INTO log_register_o2o (API_NAME, txno, MODIFIEDTIME, DATA, RESPONSE)
VALUES (:apiName, :txno, :now, :requestJson, :responseBody);
```
LAS: 2 แถว ID เดียวกัน (TYPE 0/1), ID max+1 ต่อ `api_name` ไม่ atomic; O2O **ไม่เก็บ HTTP status** (รับ param แต่ไม่ใช้); ทั้งคู่เก็บ request/response ดิบ (PII)

### 12.5 ผู้เรียก (used by; ชื่อไม่มี class = `KYCCorporation`; URL ดู §8–§11)
- #1: `API_CreateAccMargin(USD)`, `API_ActiveAccMargin`, `APIFunction.checkStockAvailableMicroservice`, 3 JSP
- #2: `API_CreateBusinessPartnerO2O`, `netting_unlock` (webhook `GOLDX_URL_WEBHOOK_NETTING`), 1 JSP
- #3: `getStdDataFromO2O`, `sufficientMoneyWallet`, `sufficientMoneyWallet_rv`
- #4: `sufficientwallet`, `sufficientMargin`, `check_TcTradeStatus`, `update_cancelTrade`
- #5: `apiAdminCreateUser`
- #9 / #10: `APIRegisterFunction.updateCustomerAPICallOut` / `updateCustomerProductAPICallOut` (§11: ไม่มีผู้เรียกต่อ)
- #11: `MSFunction.updateCustomerInfo` → `MS HTTP_API_KYC_PROCESS`+`/update-customer-standard`, body `{"boCustomerId","authCustomerId","customerStatus":"RELEASE"}`
- #12: `API_RegisterCorporation`
- #13: `API_KYCCorporation` (2 จุด), `callAPIFreezeAccount`, `netting_unlock` (`GOLDX_HTTP_API_TRADEX`+`/backoffice-service/lock/clear-lock`)
- #14: `API_MTopupBuySell`, `API_MWithdrawBuySell`, `MTopupReturnMargin`, `MWithdrawReturnMargin`, `update_cancelTrade`, `API_MoneyTopupBuySell`, `API_MTopupWithdrawBuySell_UnApprove`
- #15 / #16: `APIMSOrderFunction.updateMSOrderAndTracking`, `updateTransferPayment` / `MSFunction.API_AllocationTransfer`
- #17 / #18: `MSCalculateFunction.API_CalculatePenalty` / `MSFunction.checkStockAvailableByProductandCompany`
- #6, #7: ไม่มีผู้เรียก (#7 มีใน JSP แต่ถูก comment); `KYCFunction` ไม่เรียก connector

### 12.6 สัญญา API กับ microservice (APIMSOrderFunction / APIFunction)

#### `APIMSOrderFunction.updateMSOrderAndTracking(apiURL, refdocno, actionName, bpname, dataList)` / `updateTransferPayment(apiURL, transactionid, actionName, dataList)`
- **API** (POST #15):
  - tracking: `MS HTTP_API_SO_PROCESS`+`/processaction`, body `{"refdocno","bpname","actionname","param":{…}}`
  - payment: `MS HTTP_API_MTR_PROCESS`+`/postmssorvpaymentcallback`, body `{"transactionidsendbank":transactionid,"status":actionName}` (`dataList` ไม่ใช้)
- **คืน**: `""` ถ้า response เป็น JSON (ไม่อ่านฟิลด์), ไม่ใช่ → `"error"`
- **ผู้เรียก tracking** `MSFunction.API_UpdateMSShop(sourceMD, status)`: `bpname="mssoshop"`, `param={}`; map (นอกตาราง/`refdocno` ว่าง → ไม่เรียก):

| txType | status | movementtypeCode | actionname |
|---|---|---|---|
| NOB | wait1 / wait2 | * | `active3` / `wait_contact` |
| NOB | active | NOB-05/06 / NOB-07/08 | `success_ob` / `success_ob1` |
| NOB | cancel1 | NOB-05/06 / NOB-07/08 | `unsuccess_ob` / `unsuccess_ob1` |
| NPV | success | NPV-03 | `unsuccess2` |

- **ผู้เรียก payment** `MSFunction.API_UpdateTransferPayment`: `MTR` → `sourceMD.transactionid`; อื่น → `SELECT transactionid FROM transferpayment WHERE txno=:flow_refdocno` (แถวสุดท้าย); ว่าง → ไม่เรียก

#### `APIMSOrderFunction.calculatePenalty(apiURL, dataList)` — สัญญาค่าปรับ
- **API**: GET `MS HTTP_API_PENALTY`+`/fee/penalty?weight_deduct=<double>&payamount=<double>` (auth S); ต่อด้วย `Double.toString` → ค่า ≥ 10,000,000 กลายเป็น `1.0E7`
- **response**: `{"result":{"penalty_amount":n,"penalty_weight":n}}` — ใช้แค่ `penalty_amount`
- **ผู้เรียก** `MSCalculateFunction.calculateItemProcessO2O_penalty` → `API_CalculatePenalty`: `weight_deduct = Σ material.weight` ต่อแถว item (**ไม่คูณ quantity**), `payamount = Σ item.netamount_after_vat`; `penalty_fee_policy = penalty_fee = penalty_amount` ลงฝั่ง `_customer` ถ้า `voidpersonCode=="Customer"` ไม่งั้นฝั่ง `_shop` (อีกฝั่ง = 0, `penalty_from`="customer"/"shop")
- **edge**: API ล้ม → parse throw → `retMD` ไม่มีฟิลด์ penalty (fee อื่นยังอยู่)

#### Check stock: `APIMSOrderFunction.checkStockByProductandCompany(apiURL, dataList, apiKey)` / `APIFunction.checkStockAvailableMicroservice(apiURL, companyID, productID, storageID)`
- **MS flow** (#18): GET `MS HTTP_API_FLOW_CHECK_STOCK`+`?productID=<material.id>&companyID=<id>&storageID=<partner_storagelocation_id>` → `{"quantity":n}`. `MSFunction.checkStockAvailableByProductandCompany`: storage จาก outlet (`NSO`) หรือ `storagelocationCode` ของ item; ผ่านเมื่อ `quantity > 0` **ทุก item** (ไม่เทียบจำนวนสั่ง); error → false
- **Inventory** (#1): POST `GLOBAL HTTP_API_INVEN_STOCK`+`/checkstockavailablebyproductidcompanyid`, body `{"data":{"companyID","productID","storageID"}}` → `quantity` (error → `0.0`). `MMFunction.API_CheckStockMicroservice`: id material/storagelocation จาก code, companyID = `GLOBAL COMPANYID_MICROSERVICE`; ไม่พอเมื่อ `quantity (หรือ handling_quantity ถ้า≠0) > quantity_API`

#### `MSFunction.API_AllocationTransfer` → #16
- URL/field จาก `wfrestapiexportmsconf` (`java:/REDDS_MSCENTER`) `http_api`, `fieldlist`; data `SELECT <fieldlist> FROM <table_export> WHERE h_refdocno=:r AND h_external_refdocno=:e`
- body `{"data":[{…}]}` object เดียว (`iterator()` รีเซ็ตทุก field → น่าจะส่งแค่แถวแรก); type: `date`→Date, `quantity|price_per_unit|cost_per_unit`→double, `detailorderno|storagelocationid`→int, อื่น→string
- path: `temp_api_export_transfer`→`/posttransfer`; `temp_api_export_intercompany_from_company`→`/postintercompanysaleorder`; อื่น→`/postintercompanypurchaseorder` (caller ส่ง `temp_api_export_from_intercompany`/`_to_intercompany` → purchaseorder ทั้งคู่); คืน response ดิบ / `"error"`

### 12.7 หมายเหตุความปลอดภัย — ต้องแก้ใน ERP ใหม่
1. **Trust-all SSL ทั้ง JVM** — `APIFunction.trustAllCertsHostnameVerifier()` (+สำเนา `api.ActionList`): ไม่ตรวจ cert + hostname ผ่าน `HttpsURLConnection.setDefault*` → มีผล**ทุก HTTPS ใน WildFly JVM** จน restart; flag true แม้ init ล้ม. ผู้เรียก: `MSFunction.getuserDetailByToken` (GET `GLOBAL HTTP_API_AUTHEN`+`/getuserdetailbytoken`; Java เรียกแค่ `test.java`) + 3 JSP (`_ace_api_import_export_controller`, `goldxGetStandardData`, `monitoringGetData`) → เปิด MITM; ERP ใหม่ต้อง verify cert (CA ภายในใส่ truststore)
2. **Static key ฝังโค้ด** (S) 7 จุดค่าเดียว ส่งไปทุก URL → secret store ต่อปลายทาง + rotate
3. **Secret/PII หลุด log**: `getCustomerBearerToken` พิมพ์ username/password; #5,#11,#13,#14 พิมพ์ bearer; #7 พิมพ์ apikey; request/response ลง stdout + LAS/O2O
4. **ความน่าเชื่อถือ**: ค่าคืนไม่สม่ำเสมอ (`""` สำเร็จใน #12 แต่ล้มใน #1/#13) → ใช้ HTTP client กลางคืน `{status, body, error}` + `txno` เป็น idempotency key

### 12.8 `red.plugin.api.APIService`
- **ภาพรวม**: helper ให้ JSP เท่านั้น (`_ace_*.jsp`, `apiprocess/*`, `customize1/*`; ไม่มี XML/Java) — master data, ตาราง `btnc*`, คุม PI; SQL ดิบผ่าน `MyDB.getPoolDBConnection()`, เอกสารผ่าน `wfFunction.getFacade().exec(<Facade>, action, params, map)`

#### `getModelByKey(wf, facadeName, keyCondition)` + ref-check error log
`wf.getModel(facade, key)` (key ว่าง→ไม่ query); `null` → อาจเพิ่ม key ลง `errLogHM["ERROR_REF_NOTFOUND_KEY"][facade]` ตาม `addReferenceCheckType`: ไม่ตั้ง = เสมอ; `REFCHECK_NOTCHECK` = ไม่; `REFCHECK_CHECK_REQUIRED` = เฉพาะ key ว่าง (**key มีค่าแต่ไม่เจอ = ไม่บันทึก** ตามโค้ด); `REFCHECK_CHECK_NOTREQUIRED` = เฉพาะ key มีค่า. `getHasError()` = มี key นี้; lookup "ยังไม่มี" ใน `createMaterialMaster` ก็นับเป็น error ถ้าไม่ตั้ง type

#### `createMaterialMaster(wf, aMD, mHM, uHM, cHM, option)` / `doCreateMaterialMaster`
- **เรียกจาก** `_ace_itemcode_receive.jsp`, `upload_importmaterial*.jsp`; `mHM` = default material (`baseunitCode, materialgroupCode, do_stock:Y, do_gr:Y, do_batch:N, procure_method:EX_PR`…), `uHM={unitofmeasureCode, unit_type:ALL}`, `cHM={characteristicclassCode}`
  1. มี Material `barcode=<PRD_CODE>` แล้ว → จบ (ไม่อัปเดต)
  2. code `SKU.trim()` ซ้ำ → `SKU-1`,`SKU-2`,… ตัวแรกที่ว่าง (เขียนกลับ `aMD.SKU`)
  3. Characteristic `<SKU>-A` (ถ้ายังไม่มี) `+cHM`; `PropertyItem` ต่อ property ใน `btncpropertyfieldmap A JOIN propertyproperty B ON A.PROPERTYID=B.ID` (value=`aMD[fieldname]`, description=`aMD[fieldname_desc_value]`)
  4. `updatePropertyvalueItem`: ค่าที่ยังไม่มีใน `propertypropertypropertyitem.VALUE` → เพิ่ม + `PropertyFacade.update`
  5. `MaterialFacade.create`: code/sku_number=`SKU`, name=`PRD_NAME`(ว่าง→SKU), usagestatus=release, barcode/upc/ext_str2=`PRD_CODE`, short_name=`NAMECODE`, standard_purchase_price=`PRD_COST`, standard_sale_price=`PRD_PRICE`, validfrom=วันนี้, report_code/name=`CODECALL`/`NAMECALL`, ean=`EAN`, model_number/special_search=`STYLE`, ext_str1=`SNO`, ext_int1=`INCLUDEVAT`, ext_double1..4=`PRICE_RM`,`PRICE_VNDV`,`VATRATE`,`PSALE2`; ทับด้วย `mHM`; item: `UnitofmeasureItem` (`uHM`), `CharacteristicItem` (`<SKU>-A`)
  6. `StandardcostFacade.create {code,name=material, effectivedate=2017-01-01 (hardcode), usagestatus=release, materialCode, baseunitCode, remark="CREATE_MATERIAL", stand_cost=standard_purchase_price, base_quantity=1}`
  7. `ConditiondataFacade.create`: `calculation_type=fix, check_condition=N, vat_type=INCLUDEVAT, fix_discount=F, have_valid_to=N, uomCode=mHM.baseunitCode, valid_from=วันนี้, conditionmasterCode="02 Material"`; `PriceItem {initial_value/condition_initial1/2=price_per_unit, scale_base_value=item_quantity, condition_function=DP, fix_amount}`; code=`<SKU>-<d/M/yyyy>-<sfx>`, name=`<name>-<sfx>`:

| option key | sfx | conditiontype / group | fix_amount |
|---|---|---|---|
| `CREATE_TagPrice` | TagPrice | CT03 / CG01 | PRD_PRICE |
| `CREATE_SellPrice` | SellPrice | CT01 / CG02 | PRD_PRICE |
| `CREATE_PurchasePrice` | PurchasePrice | CT04 / CG07 | **PRD_COST** |

- **edge**: คืน true เสมอ; exception ทุกขั้นถูก print แล้วไปต่อ → อาจได้ Material ไม่มีราคา/Standardcost เงียบๆ

#### Extended data (`btnc*`)
- **`getExtendedDataModels(wf, dataType, aFieldList, aOption)`**: `SELECT <aFieldList|*> FROM <table> <aOption>` เฉพาะ whitelist 14 ตาราง (`btnc*`, material, member, outlet, saleperson, employee, BP, IB/OB delivery, salestaxinvoice, `arar`) + `materialmaterial_in_materialtype` (join materialgroup/materialtype); อื่น → `null`; `aOption` = SQL ดิบ (เสี่ยง injection)
- **`createRowKeyExtendedData(wf, dataName, hmKey)`**: insert แถว key — `btncpricelistbtncpricelist (ID=generateID('btncpricelist'), CODE=NAME=MATERIAL_BARCODE=PRD_BARCODE)`, `btnctmpdiscbtnctmpdisc (ID=generateID('btnctmpdisc'), CODE=NAME=DISC_ID)`, `btncmember (MEMBERID)`; dataName อื่น → SQL ว่าง → throw
- **`updateExtendedData(wf, dataName, id, md)`** (คืน `"success"` เสมอ):
  ```sql
  UPDATE btncpricelistbtncpricelist SET NAME=:NAME, MATERIAL_BARCODE=:PRD_BARCODE, VALID_FROM_DATE=:VALID_FROM_DATE, PSALE2=:PSALE2(2dp)
    [, MATERIALID, MATERIALCODE, MATERIALNAME = จาก MaterialFacade key 'BARCODE=<barcode>' ถ้าพบ]
    , CODE=:PRD_BARCODE||:VALID_FROM_DATE, STATUS='', REMOVESTATUS='', USAGESTATUS='release', INCLUDEVAT='0'
  WHERE MATERIAL_BARCODE=:PRD_BARCODE;   -- id ไม่ใช้
  ```
  (`VALID_FROM_DATE` ถูก cast `(String)` — ถ้าเป็น Date → ClassCastException → ไม่อัปเดต). `btnctmpdisc`: SET 15 คอลัมน์ส่วนลด + `USAGESTATUS='release' WHERE ID=:id`. `btncmember`: SET ~70 คอลัมน์ + FK ที่หาเจอ (`OUTLETID/OLD_OUTLETID/USE_OUTLETID/BURN_OUTLETID` ← `STK_POS/STK_POSOLD/USEPOS/POSBURN`, `SALEPERSONID←PID`, `REFER_MEMBERID←REFTRENDNO`) `WHERE MEMBERID=:id`
- **`generateID(name)`** (ไม่ atomic): `SELECT LASTCOUNT FROM syscounter WHERE CODE=:name` → มี: `UPDATE … LASTCOUNT=last+1` (id=last+1); ไม่มี: `INSERT (CODE, LASTCOUNT) VALUES (:name, 1)` (id=1)

#### `loadInventoryView(int period, int fiscalYear)` / `loadAllInventoryView()` (ผู้เรียก `_ace_inventoryview.jsp`, `download_stock_file.jsp` ฯลฯ)
```sql
SELECT B.barcode AS PRD_CODE, B.code AS SKU, A.STORAGELOCATION, A.BATCHNUMBER, A.STOCKSTATUS,
       (A.opendr - A.opencr) + (A.dr - A.cr) AS QTY_ONH, 0 AS VAL_ONH, A.dr AS QTY_INCOMMING, A.cr AS QTY_OUTGOING
FROM poststockpoststocksummary A, materialmaterial B
WHERE A.material = B.id [AND A.processmonth = :period /*>-1*/] [AND A.processyear = :fiscalYear /*>-1*/];
-- ต่อแถว (N+1): SELECT CODE FROM storagelocationstoragelocation|batchnumberbatchnumber|stockstatusstockstatus WHERE ID=:id (ไม่พบ→'')
```
`UDATE=now`, `VAL_ONH`=0 เสมอ; `loadAllInventoryView()` = `(-1,-1)` → **ทุกงวดแยกแถว ไม่รวมยอด**

#### `loadSalePriceList()` (ผู้เรียก `_ace_prcsale.jsp`) / `getSumValue`
```sql
SELECT C.barcode AS PRD_CODE
FROM inbounddeliveryinbounddelivery A, inbounddeliveryinbounddeliverymaterialitem B, materialmaterial C
WHERE A.id = B.inbounddeliveryid AND B.materialid = C.id GROUP BY C.barcode;
```
ต่อแถว: `PSALE2 = CoreFunction.F02_01_getIdeaPriceAndUnit(PRD_CODE,"sale")` = `materialmaterial.standard_sale_price WHERE code=:PRD_CODE` — **ส่ง barcode ไปค้นด้วย code** (barcode≠code → 0); `EFFECTIVE_DATE=now`; `STK_POSS="1A1,1A2"` (hardcode). `getSumValue(mds, field)` = `Σ Double.parseDouble(String.valueOf(md[field]))` (parse ไม่ได้=0)

#### wrappers (กลืน exception)
`WFControllerFacade`: `createNewPI` (สร้าง PI → `[ACTIVE]`, คืน `pi_ID`), `createDIPI`, `changeState(_NoPI)`, `actionConfirm` (`doPerform`), `updateWorkList`; `<facade>`: `createModel` (คืน `WFDIReferenceUpdateList[0].refTxNo`), `createDataMaster`/`updateDataMaster`/`updateModel` (คืน true เสมอ), `getModelsByKey`

### 12.z เมธอดที่ข้าม / ไม่ถูกอ้าง
B = boilerplate DB, H = helper/trivial, N = ไม่มีผู้เรียก (Java/JSP/XML)
- `RF.querydata`, `RF.querydata_erp` — B
- `RF.closeStatement`, `RF.closeConnection` — B
- `RF._getPoolDBConnection`, `RF.getPoolConnection` — B
- `APIService.getPoolDBConnection` — B
- `APIService.myExecuteQuery`, `myExecuteUpdate`, `getValueBySQL` — B
- `APIService.toDateString`, `getCurrentDate` — H
- `APIService.printDebug`, `setEnableLog` — H
- `APIService.resetErrorLog`, `getErrorLog`, `getHasError`, `addReferenceCheckType` — H (สรุปใน getModelByKey)
- `APIService.loadPropertyvalueByMaterialCode` — H
- `ARC.processAPICallout_KYC` — N (= #1)
- `ARC.processAPICalloutMS` — N (มีแต่ JSP ที่ comment)
- `api.ActionList.trustAllCertsHostnameVerifier` — N (สำเนา, 12.7)
- `APIService.OLD_createRowKeyExtendedData` — N (เวอร์ชันเก่า)
- `APIService.OLD_updateExtendedData` — N (เวอร์ชันเก่า)
- `APIService.loadAllMaterialView` — N (`materialmaterial LEFT JOIN btncpricelistbtncpricelist`)
- `APIService.getSumValue` — N


## 13. สรุปเมธอดที่ข้าม/ไม่ถูกอ้าง และจุดที่ต้องตัดสินใจก่อนสร้างใหม่

### 13.1 เมธอดที่ข้ามใน §1–§7
| คลาส | เมธอด | เหตุผล |
|---|---|---|
| ทุกคลาส | `querydata`, `closeStatement`, `closeConnection`, `_getPoolDBConnection`, `getPoolDBConnection`, `getPoolConnection`, `getCenterDBPoolConnection`, constructor | boilerplate DB/log (datasource สรุปใน §1.3) |
| `GoldFunction`, `GoldtradeFunction`, `GoldAPIFunction`, `PromotionPointFunction` | `getConnection` / `xgetConnection` | JDBC hardcode ไม่มีผู้เรียก |
| `GoldFunction`, `GoldtradeFunction` | `updateModel`, `createModel`, `setNameSpace` | wrapper `REDFacade.exec(facade,"update"/"create")` |
| `TradexFunction` | `createNewPI`, `changeStateWFDIList`, `changeState`, `actionConfirm`, `actionConfirm_model`, `updateWorkList`, `updateMS_execute` | wrapper `WFControllerFacade` (`newProcessInstance`, `changeStateWFDI*`, `doPerform`, `updateWorkListByPIID`) ไม่มีผู้เรียก; `createModel`/`createDIPI`/`getModelByKey` ใช้ภายใน §4.3 |
| `GoldFunction` | `getMarkUpPrice` | ใช้ภายใน §2.3 เท่านั้น |
| `GoldSavingFunction` | `checkStockGoldsavingUnPost`, `F16_01_GoldsavingSummary` (SQL พัง), `F16_01_GoldsavingMovement` | ไม่มีผู้เรียก |
| `GoldtradeFunction` | `checkOverOutstandingGD`, `checkMaterialItem_SkuItem($F, txno, facade)` | ไม่มีผู้เรียก (สูตรอยู่ §5.4–5.5) |
| `GoldAPIFunction` | ทั้งคลาส | ไม่มีผู้เรียก (สรุปสูตรไว้ §6) |
| `CompanyPriceBeanModel`, `MemberFunction`, `goldtrade/ActionList` | ทั้งคลาส | POJO/คลาสว่าง ไม่มีตรรกะ |

รายการข้ามของ §8–§12 อยู่ท้ายแต่ละหัวข้อ: §8.z, §9.z, §10.z, §11.z, §12.z

### 13.2 จุดผิดปกติที่ควรตัดสินใจก่อนสร้างใหม่ (รวมจากทุกหัวข้อ)
| # | จุด | หัวข้อ |
|---|---|---|
| 1 | webhook: `callWebhook(...)` ตัวเมธอดว่าง → `callWebhook_byName` ไม่ทำอะไร; `callWebhook_byConfig` แค่เขียนคิว `temp_api_export_webhook_goldx` ไม่พบตัวส่งใน jar | §8.7, §10.8 |
| 2 | XML `F_19_12_01_GX_RV_CREATE_GPS_Revert.xml` เรียก `KYCCorporation.RVCreateGPS_Revert` ที่ไม่มีในโค้ด (undo RV จะ error) | §10.10 |
| 3 | VAT 7% hardcode ตอนสร้าง OB/IB จาก netting | §5.2, §10.4 |
| 4 | การตัดยอด/สร้าง OB-IB ให้ qty รวมกับ **ทุกบรรทัด** ของ SO/PO (ออกแบบไว้สำหรับบรรทัดเดียว) | §5.2, §10.4 |
| 5 | สูตรคืน margin (`margin − amount`), SQL ชำระ CMGT บางส่วนไม่ถูกรัน, ตัดวงเงินซ้ำฝั่ง BUY, undo ไม่สมมาตร | §8.6 |
| 6 | สถานะบรรทัด AP/AR ใน NTG ปิดเสมอ; วันครบกำหนดไม่บวก credit term ถ้าปีนั้นไม่มีวันหยุดในตาราง | §9.6, §9.8 |
| 7 | ดอกเบี้ยผิดนัด AR7 ไม่ได้คำนวณในโค้ด (ใช้ `amount` จาก `Ggwoverdueorder`); ปลดจองดอกเบี้ยรัน UPDATE ซ้ำ | §10.5 |
| 8 | ตรวจ money wallet ฝั่ง buy>sell ไม่หักยอดขาย; unapprove อัปเดต DB เมื่อ response ฝั่ง SELL มีคำว่า "200"; เลขที่ USD ต่อท้ายซ้ำ | §8.5, §10.3, §10.9 |
| 9 | ราคา feed เลือกแถว id มากสุดแทน updatetime ล่าสุด; กลยุทธ์ราคาขาย `companyprice_and_associatefeed` ส่ง `tagprice_strategy`; CG09 standardprice ใช้เวลาปัจจุบัน | §2.3, §2.4 |
| 10 | ต้นทุนทองฝาก/คงเหลือดูได้เฉพาะเดือน `NOW()` — ก่อนยกยอดเดือนใหม่จะได้ null | §4.2 |
| 11 | กลืน exception แล้วคืนผ่าน/สำเร็จ (`GEN_TRADEX_*`, `checkMaterialItem_SkuItem`, `checkStockdetail_TSO`, connector หลายตัว) | §4.3, §5.4, §10.2, §12.2 |
| 12 | ความปลอดภัย: trust-all SSL ทั้ง process, API key hardcode ใน bytecode, พิมพ์ secret ลง log, SQL ต่อสตริง (บางจุดไม่ escape เช่น `getTxno_fromRefdocno`) | §12.7, §5.1 |
| 13 | `KYCFunction`/`APIRegisterFunction` เป็น dead code ทั้งคลาส (`"release"` → `kyc_status='REJECT'`) — ใช้ตรรกะใน §8 แทน | §11 |
| 14 | `GX_CREATE_GOLDSTOCK` หารด้วย `Material.weight` (= 0 → error) | §10.7 |

