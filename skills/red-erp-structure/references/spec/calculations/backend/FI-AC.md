# ตรรกะคำนวณฝั่ง server — การเงิน/บัญชี (FI-AC) ของ red ERP เดิม

เอกสารนี้สรุปตรรกะทางบัญชีที่อยู่ใน Java plugin ของระบบเดิม (decompile ด้วย Fernflower) เพื่อใช้สร้างพฤติกรรมเดียวกันใน ERP ใหม่โดยไม่ต้องเปิดโค้ดเก่า

**ขอบเขต**: `red-plugin-core/red/plugin/core/` — `FIFunction`, `fi/ActionList`, `fi/ConditionList`, `ACFunction`, `MonthEndFunction`, `ProfitCenterFunction`, `CenterFunction`, `CenterUtilFunction`, `BudgetFunction`, `AAFunction`, `CoreFunction` (เฉพาะ `F11_*`, `F14_*` และ helper ที่ถูกอ้าง) และ `red-kernel-lib-1.0.0/red/util/script/REDScriptCalculate` (เมธอดค่าเสื่อม/สินทรัพย์)

**ที่มาของผู้เรียก**: ค้นจาก workflow XML (`predefineaction/`, `predefinemapping/`, `businessprocess/`, `documentmapping/`, `lookupdocument/`, `businessdocumentextend/`) ไม่นับสำเนาใน `predefinestringlist/`; ผู้รวบรวมตรวจ JSP/JS ของ red.war เพิ่มภายหลัง (6.2, 7.1, 10.9, 12.4) — ฟังก์ชันที่เขียนว่า "ไม่พบผู้เรียก" ให้เช็ค `../../pages/` อีกชั้น

**ระดับความมั่นใจ**: อ่านจากโค้ด decompile เท่านั้น ไม่ได้รันกับฐานข้อมูลจริง จุดที่ระบุว่า "บั๊ก"/"ไม่ชัดจากโค้ด" ควรยืนยันกับข้อมูลจริงก่อนตัดสินใจลอกหรือแก้

เอกสารที่เกี่ยวข้อง: `../02-posting-engine.md` (ชั้น posting/summary), `../02b-documentmapping.md`, `../04-expression-language.md` (keyword `F14_02_GETPOSTINGPEROID(` ฯลฯ), `../../config-data/AC.md`, `../../config-data/FI.md`

## สารบัญ
1. สร้าง GL อัตโนมัติจากเอกสารต้นทาง — เงื่อนไขสร้าง GL, `createGltxAll` (GR/GI/AP/PV/AR/RV/CAP/CAR/PRC/CLR/GD/WIP/GS), special ledger, ศูนย์ต้นทุน/กำไรใน GL, QP/QR, ภาษี ITX/OTX/PTX/STX, MTR, ค่าเสื่อม ASD
2. ภาษีซื้อ/ภาษีขาย ITX/OTX — STX→OTX, PTX→ITX, ATX
3. กันยอดใบกำกับ / CN-DN / ตัดมัดจำ / WHT — OB5 reserve, CN/DN, AR1 deposit, ตรวจภาษีซื้อใน PV, เลขที่หนังสือหัก ณ ที่จ่าย, RV ขายฝาก
4. หักกลบหนี้ AR/AP ใน PV/RV (netting)
5. AP/AR subledger update (APU/APSU/ARU/ARSU) — รวมการล้างหนี้ (clearing)
6. งวดบัญชีและการล็อกงวด
7. ตรวจก่อนปิดงวด / ปิดสิ้นเดือน / ยกยอด
8. งบประมาณ
9. ศูนย์ต้นทุน / ศูนย์กำไร
10. สินทรัพย์และค่าเสื่อมราคา
11. เปลี่ยนสถานะเอกสารแม่/ลูก
12. ภาคผนวก: system parameter, รหัสพิเศษ, จุดผิดปกติ, dead code, เมธอดที่ข้าม

## ข้อตกลงที่ใช้ทั้งเอกสาร
- **ชื่อตาราง** ของระบบเดิมเป็น `<doc><doc>` (หัว) และ `<doc><doc><item>` (บรรทัด) เช่น `apap`/`apapmaterialitem`, `gltxgltx`/`gltxgltxmaterialitem`; คีย์เชื่อมบรรทัด = `<doc>id` (`apid`, `gltxid`)
- **Model/Models** (`REDObjectImpl`): อ่าน property แบบไม่สนตัวพิมพ์; `getDouble` ของฟิลด์ที่ไม่มี = 0, `getString` = `null`; `Models.groupBy(keys, sums)` **คืน list ใหม่** (ไม่แก้ list เดิม) — ฟิลด์ที่ไม่อยู่ใน key/sum ได้ค่าแถวแรก ลำดับผลไม่รับประกัน
- **dr/cr**: ยอดสกุลเงินที่ใช้ลงบัญชี; **doc_dramount/doc_cramount**: ยอดคูณ `exchange_rate` (ไม่ชัดจากโค้ดว่าฝั่งใดคือสกุลท้องถิ่น — ดู 1.9)
- **status ของบรรทัด** ทั่วระบบ: `'1'` = ยังค้าง, `'0'` = ครบแล้ว (`pay_status`, `settlement_status`, `cn_status`)
- `round(x, 2)` ในเอกสารนี้ = `MyMath.round(x, n)` = `Math.round(x × 10^n) / 10^n` (ปัดครึ่งไปทาง +∞ บน double: ค่าอย่าง 2.345 อาจได้ 2.34 หรือ 2.35 ตามความคลาดของ double; −0.5 ปัดเป็น 0) — ระบบใหม่ควรใช้ decimal แบบ HALF_UP ให้ชัด
- master filter `REDScriptCalculate.toSQLMasterFilter("a,b")` = ต่อท้ายเงื่อนไข `usagestatus='release'`/`removestatus` ของตาราง master ตาม alias (ย่อไว้ใน SQL ด้านล่าง)
- SQL ในเอกสารย่อรายการคอลัมน์ แต่คงตาราง, JOIN, WHERE, GROUP BY และสูตรไว้; `:param` = ค่าที่โค้ดต่อสตริงเข้าไป

## 1. สร้างใบสำคัญบัญชีแยกประเภท (GL) อัตโนมัติจากเอกสารต้นทาง — `red.plugin.core.fi.ActionList`

### 1.0 ภาพรวม

เอกสารธุรกิจ (GR, GI, AP*, AR*, PV, RV, CAP, CAR, PRC, CLR, GD, WIP, GS, QP, QR, ITX, OTX, PTX, STX, MTR, ASD) สร้างเอกสาร GL (`txType=GL`, ตาราง `gltxgltx`) ผ่าน 2 ชั้นใน workflow:

1. **predefineaction** `FT_48_06_xx_CreateGltx_<DOC>_wildfly.xml` — เงื่อนไข `red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)` ต้องเป็นจริง → เรียก `Model2ModelUtil.setpredefineModel("F_48_06_xx_CreateGltx_<DOC>_wildfly","GltxFacade",...)` → `GltxFacade.create`
2. **predefinemapping** `F_48_06_xx_CreateGltx_<DOC>_wildfly.xml` — `<data-from-expression>red.plugin.core.fi.ActionList.createGltxAll($M,$F)</data-from-expression>` (หรือ `createGltx_QPQR` / `createGltx_TAX` / `createGltx_MTR` / `createGltx_ASD`) คืน `Models` ที่มี GL 1 ใบ แล้ว mapping คัดลอกเป็นตาราง

ตารางที่ mapping เขียน (จาก `F_48_06_03_CreateGltx_AP_wildfly.xml`): `gltxgltx`, `gltxgltxmaterialitem` (= บรรทัด Dr/Cr ละเอียด, key `MaterialItem`), `gltxgltxglaccountitem` (`GLAccountItem` สรุปต่อบัญชี), `gltxgltxcostcenteritem`, `gltxgltxprofitcenteritem`, `gltxgltxcostcenterglitem`, `gltxgltxprofitcenterglitem`, `gltxgltxspecialledgeritem`, `gltxgltxsubledgeritem` (+ ตารางอื่นที่ฟังก์ชันนี้ไม่ได้เติม: adjustglitem, attachitem, invoiceitem, paymentitem, salestaxinvoiceitem, specialsubledgeritem, statusitem, witholdingtaxitem)

ขั้นถัดไป (ไม่อยู่ในไฟล์นี้): GL ที่สร้างถูกส่งเข้า posting engine (`postgltx*`, `postglcenter*`, `postspecialledger*` ฯลฯ) — ดู `../02-posting-engine.md`

| ฟังก์ชัน | เอกสารที่ใช้ (ไฟล์ predefinemapping) |
|---|---|
| `createGltxAll` | 13 ไฟล์: `F_48_06_01_CreateGltx_GR_wildfly`, `_02_GI`, `_03_AP`, `_04_PV`, `_05_AR`, `_06_RV`, `_07_ClearingAP` (CAP), `_07_ClearingAR` (CAR), `_15_PRC`, `_16_CLR`, `_17_GD`, `_18_WIP`, `_20_GS` |
| `createGltx_QPQR` | 2 ไฟล์: `F_48_06_09_CreateGltx_QP_wildfly`, `F_48_06_10_CreateGltx_QR_wildfly` |
| `createGltx_TAX` | 4 ไฟล์: `F_48_06_11_CreateGltx_ITX_wildfly`, `_12_OTX`, `_13_PTX`, `_14_STX` |
| `createGltx_MTR` | 1 ไฟล์: `F_48_06_19_CreateGltx_MTR_wildfly` |
| `createGltx_ASD` | 1 ไฟล์: `F_48_06_21_CreateGltx_ASD_wildfly` |
| `ConditionList.checkCreateGLTX_new` | 21 ไฟล์ (นับไม่รวมสำเนาใน `predefinestringlist/`): `FT_48_06_01..21_CreateGltx_*_wildfly.xml` + `F_48_06_09_CreateGltx_QP_wildfly.xml` |

---

### 1.1 เงื่อนไขว่าจะสร้าง GL หรือไม่ — `ConditionList.checkCreateGLTX_new(Model sourceMD)`

อ่านจากเอกสารต้นทาง: `txNo`, `txType`, `txDate`, `movementtypeCode`, `document_categoryCode`, `status`, `flow_refdoctype` (เฉพาะ PTX/STX)

system parameter (`red.plugin.core.general.ActionList.getSystemParameter`, ตาราง `systemparametersystemparameter` code=`GLOBAL`):
- `POST_GLTX_ALL_DOC` — ต้อง = `Y`
- `GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE` — สตริงรายการประเภทการเคลื่อนไหวที่ห้ามสร้าง GL รูปแบบ `(MOV1)(MOV2)...`; ถ้ามี `"(" + movementtypeCode + ")"` อยู่ในสตริง → ไม่สร้าง
- `GEN_FI_CREATE_ALL_GLTX` — อ่านมาแต่ในเวอร์ชัน `_new` **ไม่มีผลต่อผลลัพธ์** (ทุกกิ่งคืน true เหมือนกัน)

ขั้นตอน:
1. `ch_child`:
   - ถ้า txType เป็น `QP`,`QR`,`ITX`,`OTX` → `true`
   - อื่น ๆ → `red.plugin.core.general.ActionList.checkNotCreateChild(sourceMD,"gltx")` (เช็คว่ายังไม่เคยสร้าง GL ลูก — ฟังก์ชันอยู่นอกขอบเขตไฟล์นี้)
2. `ch_format = checkConfigGlprocessformat(movementtypeCode, txType, txDate, document_categoryCode)`:
   ```sql
   SELECT code FROM glprocessformatglprocessformat
   WHERE movementtypecode = :movementtypeCode AND name = :txType
     AND effectivedate <= :txDate
     AND usagestatus='release' AND removestatus<>'remove'
     AND ((all_document_category<>'Y' AND documentcategorycode=:document_categoryCode) OR all_document_category='Y')
   ORDER BY documentcategoryid DESC, effectivedate DESC LIMIT 1
   ```
   → true ถ้ามีแถว
3. ผลลัพธ์:
   - `QP/QR/ITX/OTX`: `POST_GLTX_ALL_DOC=='Y' && movement ไม่อยู่ในรายการห้าม && status!='unsuccess' && ch_child` (**ไม่เช็ค ch_format**)
   - `PTX/STX`: เหมือนบน + `flow_refdoctype != 'GL'` (ไม่เช็ค ch_format)
   - อื่น ๆ: `POST_GLTX_ALL_DOC=='Y' && movement ไม่อยู่ในรายการห้าม && status!='unsuccess' && ch_child && ch_format`

ข้อสังเกต: `status`/`flow_refdoctype` เป็น `null` ได้ถ้าโมเดลไม่มีฟิลด์ → `.equals` จะ NullPointerException (โค้ดไม่ได้กัน)

---

### 1.2 `createGltxAll(Model aMD, WFFunctionImpl $F)` — ตัวหลัก

**inputs** (`aMD` = เอกสารต้นทาง `$M`):
- หัวเอกสาร: `txDate`, `txType`, `txNo`, `movementtypeCode`, `document_categoryCode`, `exchange_rate`, `departmentCode`, `branchCode`, `outletCode`, `vat_businesspartnerCode`, `projectno`, `internalorder`, `payee_businesspartnerCode` (PV), `payer_businesspartnerCode` (RV), `distribute_cost`, `post_remark`, `refDocNo`, `refDocDate`, `external_refdoctype/no`, `internal_refdoctype/no`, `currencyCode`, `vat_businesspartner_name`
- ชื่อฟิลด์ยอดเงินใด ๆ ที่ config `glprocessformat` อ้างถึง (อ่านแบบ dynamic `aMD.getDouble(<ชื่อฟิลด์>)`)
- รายการย่อย: `MaterialItem` (ยกเว้น CAP/CAR), `APItem` (CAP) / `ARItem` (CAR), `PaymentItem`, `WitholdingTaxItem`, `CreditNoteItem`, `PrepaidItem`, `InvoiceItem`, `ARAPNettingItem` (เฉพาะ PV/RV), `DepositItem` (AP*/AR*), `DistributecostcenterItem` (AP*/GR/GI/PV เมื่อไม่ใช่ userdefine)
- system parameter: `GEN_FI_CREATE_ALL_GLTX`

**ค่าตั้งค่า (master) ที่ใช้**
- `glprocessformatglprocessformat` (+ item `MovementTypeItem` = ตาราง `glprocessformatglprocessformatmovementtypeitem` ฟิลด์ `debit`,`credit`,`glaccounttypeCode`; item `GLTypeItem` = `glprocessformatglprocessformatgltypeitem` ฟิลด์ `materialtypeCode`,`materialgroupCode`,`itemcategoryCode`,`departmenttype`,`previous_movementtypeCode`,`debit`,`credit`,`glaccounttypeCode`)
  - ค่า `debit` / `credit` คือ **ชื่อฟิลด์ของเอกสาร** ที่จะเอาค่ามาลง (เช่น `netamount_before_vat`, `vat_amount`, `cost_amount`) — แถวหนึ่งใช้ฝั่งใดฝั่งหนึ่ง (ถ้า `debit` ไม่ว่าง → ลง Dr, ไม่งั้นลง Cr)
- `glaccounttypeglaccounttype` → บัญชี: `select glaccountcode from glaccounttypeglaccounttype where code=:glaccounttypeCode` (ไม่มี → `""`)
- `materialmaterial` + `materialgroupmaterialgroup`: `select b.code as mgcode, b.materialtypecode as mtcode from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupid=b.id where a.code=:materialCode`
- `materialgroupmaterialgroup.mainmaterialcode`, `departmentdepartment.departmenttype`
- `PaymentmethodFacade`/`ReceivemethodFacade` → `glaccountCode`; `TaxformFacade` → `glaccountCode`; `WitholdingtaxformatFacade`; `BusinesspartnerFacade` → `businesspartnertypeCode`; `ApFacade`/`ArFacade` (โหลดเอกสาร AP/AR อ้างอิง)

#### ขั้น 0 — งวดบัญชี
`fiscalyears`,`period` = `CoreFunction.F14_02_getPostingPeroid(txDate)` (ดูหัวข้อ 6.1); ถ้าไม่พบงวด → ใช้ปี ค.ศ. และเดือนปฏิทินของ txDate

#### ขั้น 1 — เลือกรูปแบบการลงบัญชี (GL process format)
SQL เดียวกับ `checkConfigGlprocessformat` (หัวข้อ 1.1) → `glformatcode`; โหลดด้วย `$F.getModel("GlprocessformatFacade", glformatcode)`
- ถ้าไม่พบ format → ไม่สร้างบรรทัดใดเลย (ข้ามขั้น 2–4); ผลสุดท้ายดูขั้น 9

#### ขั้น 2 — บรรทัดระดับหัวเอกสาร (`MovementTypeItem`)
ทุกแถวของ `MovementTypeItem` (ตามลำดับ config):
- บัญชี = `getGLByGlaccounttype(glaccounttypeCode)`
- แปลงชื่อฟิลด์ก่อนอ่านค่า:
  - `CAP`: `clearing_amount` → `ap_clearing_amount`
  - `CAR`: `clearing_amount` → `ar_clearing_amount`
  - `PRC`: `positive_adjust`→`extra_cost_amount1`, `negative_adjust`→`extra_cost_amount2`, `positive_adjust_from_exchangerate`→`extra_cost_amount3`, `negative_adjust_from_exchangerate`→`extra_cost_amount4`, `positive_adjust_from_other`→`extra_cost_amount5`, `negative_adjust_from_other`→`extra_cost_amount6` (`cost_amount` คงเดิม)
- `debit` ไม่ว่าง → `dr = aMD.getDouble(debit)`, `cr=0`; ไม่งั้น `cr = aMD.getDouble(credit)` (ฟิลด์ไม่มี → 0)
- `doc_dramount = dr`, `doc_cramount = cr` (**ไม่คูณอัตราแลกเปลี่ยน** ต่างจากบรรทัดรายการ)
- มิติ: branch/outlet/department/vat_businesspartner จากหัวเอกสาร, `internal_refdoctype/no` = เอกสารต้นทาง, `materialcode=""`, `itemcategory=""`, `detailorderno=0`, `gl_orderno` เริ่ม 100 เพิ่มทีละ 1
- **ไม่กรองยอด 0 / บัญชีว่างในขั้นนี้** (ยอด 0 ถูกตัดภายหลังในขั้น 4; บรรทัดที่ยอด≠0 แต่บัญชีว่างจะหลุดไปถึง GL ได้)

#### ขั้น 3 — บรรทัดระดับรายการ (`GLTypeItem`)
เตรียมชุดกฎ:
- `default_gltypeItems` = กฎที่ `materialtypeCode='SMT00'` **และ** `materialgroupCode='SMG00'` (กฎ fallback)
- `c_gltypeItems` = กฎที่ `itemcategoryCode = IC_001` (CAP ใช้ `IC_026`, CAR ใช้ `IC_025`) และกำหนด `orderno`: type≠SMT00 & group≠SMG00 → 100; type≠SMT00 & group=SMG00 → 200; SMT00 & SMG00 → 300; อื่น → 400. **เรียงตาม orderno เฉพาะ PV/RV** (เอกสารอื่นใช้ลำดับตาม config)

กติกาจับคู่มาตรฐาน (ใช้ซ้ำในทุกกลุ่มรายการด้านล่าง; `ic`=item category ของบรรทัด, `mt`/`mg`=ประเภท/กลุ่มวัสดุของบรรทัด):
1. **ตรงทุกตัว**: `rule.ic==ic && rule.mt==mt && rule.mg==mg` → ใช้กฎ, ตั้ง `c_con1=true`
2. **ตรงระดับประเภท**: `!c_con1 && rule.ic==ic && rule.mt==mt && rule.mg=='SMG00'` → ใช้กฎ
3. ค่า: `debit` ไม่ว่าง → Dr = ค่าฟิลด์ `debit` ของ**บรรทัดรายการ**; ไม่งั้น Cr = ค่าฟิลด์ `credit`; `doc_* = ค่า × exchange_rate` (`exchange_rate` null/0 → 1)
4. เพิ่มบรรทัดเมื่อบัญชีไม่ว่างและยอด≠0 → นับ `c_notdefault++`
5. ถ้าไม่มีกฎใดถูกใช้เลย (`c_notdefault==0`) → วนกฎ `default_gltypeItems` ที่ `itemcategoryCode` = รหัส default ของกลุ่มนั้น (ดูตาราง) แล้วเพิ่มบรรทัดเมื่อบัญชีไม่ว่างและยอด≠0
- หมายเหตุ: `c_con1` กันข้อ 2 **เฉพาะหลังจากข้อ 1 เคยเกิดแล้ว** — ถ้ากฎระดับประเภทอยู่ก่อนกฎตรงทุกตัวใน config จะได้ทั้งสองบรรทัด (ขึ้นกับลำดับ config); กฎที่ตรงหลายแถว (เช่นแถว Dr และแถว Cr) ได้หลายบรรทัดตามปกติ
- ทุกบรรทัดเก็บ `materialcode`, `materialgroupcode`, `departmenttype` (ของกฎ), `mainmaterialcode` (จาก `materialgroupmaterialgroup.mainmaterialcode`)

| กลุ่มรายการ (เอกสาร) | รายการต้นทาง | item category ของกฎ / default | มิติที่ใช้ / เงื่อนไขเพิ่ม |
|---|---|---|---|
| วัสดุ (ทุกเอกสารยกเว้น CAP/CAR) | `MaterialItem` | `IC_001` / default `IC_000` | ดูข้อ 3.1 |
| ล้างหนี้ (CAP / CAR) | `APItem` / `ARItem` | `IC_026` / `IC_025`; default `IC_000` | มิติจากเอกสาร AP/AR ที่ `flow_refdocno` ชี้ (branch ถ้า null ใช้ของ CAP/CAR; department/vat bp/outlet ถ้า null → `""`); `internal_refdoctype/no` = AP/AR นั้น; ชื่อฟิลด์ `clearing_amount`→`ap_/ar_clearing_amount` |
| CN ใน PV/RV | `CreditNoteItem` | `IC_021` / default `IC_021`+SMT00+SMG00 | โหลด AP (PV) / AR (RV) จาก `parent_refdocno`; **ต้องตรง `rule.previous_movementtypeCode == movementtype ของ AP/AR`** ทั้งกฎปกติและ default; มิติจาก AP/AR (fallback หัว PV/RV); vat bp เริ่มจาก payee/payer แล้วทับด้วยของ AP/AR |
| จ่ายล่วงหน้า (PV/RV) | `PrepaidItem` | PV `IC_029`, RV `IC_030` / default ตัวเดียวกัน | โหลด AP/AR จาก `flow_refdocno`; PV: department จาก AP, outlet ว่าง; RV: outlet จาก AR, department ว่าง (ในกิ่ง default ใช้ department ของ AP/AR และ outlet ของหัว PV/RV) |
| ใบกำกับ (PV/RV) | `InvoiceItem` | `IC_017` / default `IC_017` | **ไม่จับคู่วัสดุ**; เงื่อนไข: `rule.ic==ic && ((rule.previous_movementtypeCode!='AP-15' && taxinvoice_type=='service') || (rule.previous_movementtypeCode=='AP-15' && taxinvoice_type=='deposit'))`; มิติจากหัวเอกสาร |
| หักกลบ AR/AP (PV/RV) | `ARAPNettingItem` | ตั้งใจใช้ `IC_039` แต่ **โค้ดวนกฎชุด prepaid (IC_029/IC_030) แทน** (บั๊ก) / default `IC_039` | PV โหลด AR, RV โหลด AP จาก `flow_refdocno` เพื่อเอามิติ; ผลจริง: บรรทัด netting จะได้บัญชีจากกฎ default IC_039 เกือบเสมอ เว้นแต่ item category ของบรรทัดเป็น IC_029/IC_030 |
| มัดจำ (AP*/AR*) | `DepositItem` | AP `IC_015`, AR `IC_016` / default ตัวเดียวกัน | มิติจากหัวเอกสาร; `internal_refdoctype/no` = `flow_refdoctype/no` ของบรรทัด |

##### 3.1 รายละเอียดกลุ่มวัสดุ (`MaterialItem`)
- มิติเริ่มต้น = หัวเอกสาร; PV: vat bp = `payee_businesspartnerCode`, RV: = `payer_businesspartnerCode`
- ถ้าบรรทัดมี `flow_refdoctype` ขึ้นต้น `AP`/`AR` และ `flow_refdocno` ไม่ว่าง (เช่นบรรทัดจ่ายชำระ AP ใน PV): โหลด AP/AR นั้น → `flow_moveCode` = movementtype ของ AP/AR; branch/department/vat bp/outlet ใช้ของ AP/AR (ถ้า null ใช้ค่าเดิม); `internal_refdoctype/no` = AP/AR นั้น
- **PV/RV ที่บรรทัดมีเอกสารอ้างอิง**: ทั้งข้อ 1 และ 2 ต้องตรง `flow_moveCode == rule.previous_movementtypeCode` ด้วย; และเมื่อเพิ่มบรรทัดที่ 2 เป็นต้นไปที่ชุด `materialtypecode+materialgroupcode+itemcategory+previous_movementtypecode` ต่างจากบรรทัดแรก → หยุดวนกฎทันที (`c_ishave_pvrv`); default ต้องตรง `previous_movementtypeCode` ด้วย
- **กรองตามประเภทแผนก**: หลังจบแต่ละบรรทัด ถ้ามีกฎที่ใช้มี `departmenttype` ไม่ว่าง → ลบ**ทุกบรรทัดใน list ที่สะสมมา** ที่ `itemcategory=='IC_001'` และ `departmenttype` ของแผนกหัวเอกสาร (`departmentdepartment.departmenttype`) **ไม่ contains** `departmenttype` ของบรรทัด (บรรทัดที่ departmenttype ว่างผ่านเสมอ; ถ้าหัวเอกสารไม่มีแผนก บรรทัดที่กำหนด departmenttype จะถูกลบ)

##### 3.2 รายการรับ/จ่ายและภาษีหัก ณ ที่จ่ายใน PV/RV
| รายการ | Dr/Cr | บัญชี | ยอด |
|---|---|---|---|
| PV `PaymentItem` (มี `paymentmethodCode`) | Cr | `PaymentmethodFacade(paymentmethodCode).glaccountCode` | `medium_amount` |
| RV `PaymentItem` (มี `receivemethodCode`) | Dr | `ReceivemethodFacade(receivemethodCode).glaccountCode` | `medium_amount` |
| PV `WitholdingTaxItem` | Cr | `TaxformFacade(taxform).glaccountCode` | `witholdingtax_amount` |
| RV `WitholdingTaxItem` | Dr | จาก witholding tax format ที่มีผล (ดูด้านล่าง) | `witholdingtax_amount` |

- เพิ่มเมื่อบัญชีไม่ว่างและยอด≠0; `doc_* = ยอด × exchange_rate`
- PV payment: vat bp = payee; WHT ของ PV: vat bp = `witholdingtax_vendorCode` (ว่าง → payee), มิติ branch/department/outlet ว่าง
- RV WHT: vat bp = `witholdingtax_customerCode` (ว่าง → payer); outlet จากหัว RV; บัญชี:
  ```sql
  -- getWHTForm(txDate)
  select a.code from witholdingtaxformatwitholdingtaxformat a
  where a.effectivedate <= :txDate and a.usagestatus='release' AND a.removestatus<>'remove'
  order by a.effectivedate desc limit 1
  ```
  แล้ววน `WitholdingtaxformattaxformatItem` ของ format นั้น: ถ้า `witholdingtaxCode == บรรทัด.witholdingtaxCode` และ `businesspartnertypeCode == ประเภทคู่ค้า (BusinesspartnerFacade(vat bp).businesspartnertypeCode)` → ใช้ `glaccountCode` (ถ้าตรงหลายแถว ใช้แถว**สุดท้าย**)
- `paymentmethodcode`/`receivemethodcode` ของบรรทัด GL ใน `createGltxAll` ถูกตั้งเป็น `""` เสมอ (จึงไม่กระตุ้น special ledger view paymentmethod/receivemethod/bankbook)

#### ขั้น 4 — รวมและหักกลบบรรทัด → `MaterialItem`
```
groupBy("materialcode,itemcategory,glaccountcode,branchcode,outletcode,departmentcode,
         vat_businesspartnercode,internal_refdoctype,internal_refdocno",
        sum "dr,cr,doc_dramount,doc_cramount")
ต่อกลุ่ม: ถ้า dr > cr → dr = dr-cr, cr = 0, doc_dr = doc_dr-doc_cr, doc_cr = 0
          ไม่งั้น      → dr = 0, cr = cr-dr, doc_dr = 0, doc_cr = doc_cr-doc_dr
ลบกลุ่มที่ dr+cr == 0
```
- ไม่มีการปัดเศษในขั้นนี้; ฟิลด์ที่ไม่ใช่ key/ไม่อยู่ใน sum ใช้ค่าของแถวแรกในกลุ่ม (`ModelsImpl.groupBy`); ลำดับบรรทัดหลัง groupBy ไม่รับประกัน (HashMap)
- `glitem_size` = จำนวนบรรทัดหลังขั้นนี้

#### ขั้น 5 — หัว GL
`txno="_new"`, `txType="GL"`, `txDate`=ของต้นทาง, `movementtypeCode="GL-01"`, `document_categoryCode="DT-GL-01"`, `init_type="Y"`, `flow_refdoctype/no` = txType/txNo ต้นทาง, `flow_movementtypeCode`/`flow_document_categoryCode` = ของต้นทาง, `remark`=`post_remark`, `exchange_rate`, `branchCode`, `currencyCode`, `vat_businesspartnerCode`, `refDocNo/Date`, `external_/internal_refdoctype/no`, `fiscalyears`, `period`

#### ขั้น 6 — ศูนย์ต้นทุน / ศูนย์กำไรต้นทาง (`CostCenterItem` / `ProfitCenterItem`)
| txType | ProfitCenterItem | CostCenterItem |
|---|---|---|
| `AP*`, `GR`, `GI` | — | ถ้า `distribute_cost != 'userdefine'`: `convertToGltxCostcenterItem_new` (ด้านล่าง) |
| `AR*`, `GD*` | `CenterUtilFunction.convertToGltxProfitcenterItem(aMD)` (หัวข้อ 9.4) — เก็บ `refdetailorderno`,`profitcenterviewCode`,`hierarchyCode`,`profitcenterCode` | — |
| `PV` | `getProfitCenterRV` (กิ่ง PV) | — |
| `RV` | `getProfitCenterRV` (กิ่ง RV) | `getCostCenterRV` |
| `PRC` | `getProfitCenterPRC` | `getCostCenterPRC` |
| อื่น (CAP, CAR, CLR, WIP, GS …) | — | — |

`convertToGltxCostcenterItem_new(aMD, glMD)`:
1. `DistributecostcenterItem` ของต้นทาง groupBy `costcenterhierarchy1Code`
2. บัญชีที่ต้องลงศูนย์ต้นทุน = บัญชี distinct ใน `MaterialItem` ที่ `glaccountglaccount.costcenter='Y'`
3. ต่อ hierarchy: 
   ```sql
   SELECT A.code AS hierarchyCode, E.code AS costcenterviewCode, F.code AS costcenterCode
   FROM costcenterhierarchycostcenterhierarchy A, costcenterviewcostcenterview E, costcentercostcenter F
   WHERE A.costcenterviewid=E.id AND A.costcenterid=F.id AND A.code=:hierarchyCode  [+ master filter]
   ```
   → 1 แถว `CostCenterItem` ต่อ (hierarchy × บัญชี) โดย `distribute_ratio = 1.0`

SQL หา view/ศูนย์จากสาขา (รูปแบบเดียวกันทุกตัว — ต่าง table ต้นทาง):
```sql
-- getProfitCenterRV กิ่ง PV / getProfitCenterQP / getProfitCenterPRC (pricechangepricechange) / getProfitCenterMTR (transferpaymenttransferpayment)
select pv.code as profitcenterviewcode,
       ifnull(ph.code, phroot.code) as profitcenterhierarchy1code,
       ifnull(ph.profitcentercode, phroot.profitcentercode) as profitcentercode
from <doc table> a
left join profitcenterviewprofitcenterview pv on pv.usagestatus='release' and pv.removestatus<>'remove'
left join profitcenterhierarchyprofitcenterhierarchy phroot on pv.profitcentergroup_rootid=phroot.id
left join profitcenterkeyprofitcenterkey pk on phroot.profitcenterkeyid=pk.id
left join profitcenterhierarchyindexmap phidx on pk.id=phidx.profitcenterkeyid
      and phroot.id=phidx.profitcenterhierarchyrootid
      and (pk.map_key=phidx.map_key and a.branchid=phidx.map_value)
left join profitcenterhierarchyprofitcenterhierarchy ph on phidx.profitcenterhierarchyid=ph.id
      and ph.usagestatus='release' and ph.removestatus<>'remove'
where a.txno=:txNo
```
- ได้ 1 แถวต่อ profit center view ที่ใช้งาน; ถ้าสาขาไม่ถูก map → ใช้ root ของ view
- `getProfitCenterRV` กิ่ง **RV** ต่างออกไป: join `businesspartnerbusinesspartner` (payer) → `customergroupcustomergroup` → `customertypecustomertype`, `outletoutlet` → `saleorganizationsaleorganization`, `distributionchanneldistributionchannel`, `divisiondivision` และ map ตาม `pk.map_key`: `branch`→`rv.branchid`, `outlet`→`rv.outletid`, `distributionchannel`→`dch.id`, `saleorganization`→`sz.id`, `vat_businesspartner`→`bu.id` (payer), `customergroup`→`cg.id`
- cost center (`getCostCenterRV` = `rvrv`, `getCostCenterQP` = `qpqp`/`qrqr`, `getCostCenterPRC` = `pricechangepricechange`, `getCostCenterASD` = `depreciationrundepreciationrun`): โครงเดียวกันกับ `costcenterviewcostcenterview`/`costcenterhierarchycostcenterhierarchy`/`costcenterkeycostcenterkey`/`costcenterhierarchyindexmap` map ด้วย branchid; แถวที่ได้ใส่ `distribute_ratio=0`, `glaccountCode=""`

#### ขั้น 7 — `CreateGLAfterCreate_sum0` (สรุปยอดและ `GLAccountItem`)
1. `totaldr = Σ MaterialItem.dr`, `totalcr = Σ MaterialItem.cr` (ไม่ปัด)
2. `postingtype = 'A'` ถ้า `init_type=='Y'` และ Σ`auto_confirm`==0 (createGltx* ตั้ง auto_confirm=0 เสมอ → 'A'); ไม่งั้น 'M'
3. `GLAccountItem`: groupBy `glaccountCode` sum `dr,cr` → `dramount = round(dr-cr,2)` ถ้า dr>cr, `cramount = round(cr-dr,2)` ถ้า cr>dr; เก็บเฉพาะที่ยอด>0; `doc_dramount = dramount × exchange_rate` (`doc_cramount` เช่นเดียวกัน)
4. ถ้าไม่มีแถวใดเลย (ทุกบัญชีหักกลบเป็น 0) → fallback: ถ้า dr==cr ใส่ทั้งสองฝั่งตามจริง; dr>cr → Dr round(dr-cr,2); cr>dr → Cr round(cr-dr,2)

#### ขั้น 8 — เติม special ledger / ศูนย์ต้นทุน-กำไรระดับบัญชี (ตาม txType)
| txType | เงื่อนไข | เรียก |
|---|---|---|
| `AP*`, `GR`, `PV` | `distribute_cost=='userdefine'` และ `glitem_size>0` | `setSpecialLedgerItem_new` → `setProfitCenterGLItem_new` → `setCostCenterGLItem_new_userdefine` |
|  | `distribute_cost!='userdefine'` และ `glitem_size>0` | `setCostCenterItem_new` (สร้าง `CostCenterItem` ใหม่ด้วย `convertToGltxCostcenterItem_new`) → `undefine1` → ถ้า `CostCenterGLItem` ว่าง: `default` |
| `RV`, `CAP`, `CAR`, `PRC`, `CLR` | — | `undefine1` |
| `AR*`, `GI`, `WIP`, `WIP2`, `GS` | — | `undefine1` → `default` |
| `GD*` | `distribute_cost!='userdefine'` และ `glitem_size>0` | `undefine1` → ถ้า `CostCenterGLItem` ว่าง: `default` |
| อื่น | — | ไม่เรียกเพิ่ม |

`undefine1` = `setSubLedgerItem` (ตั้ง `SubLedgerItem` เป็น list ว่างเสมอ) → `setSpecialLedgerItem_new` → `setProfitCenterGLItem_new` → `setCostCenterGLItem_new`
`default` = `setProfitCenterGLItem_default` ถ้า ProfitCenterGLItem ว่าง และ `setCostCenterGLItem_default` ถ้า CostCenterGLItem ว่าง

หมายเหตุ: `distribute_cost` เป็น null (เอกสารไม่มีฟิลด์) จะ NullPointerException ในกิ่ง AP/GR/GI/PV/GD

#### ขั้น 9 — ผลลัพธ์
คืน `[glMD]`; **ยกเว้น** `GEN_FI_CREATE_ALL_GLTX != 'Y'` และ `MaterialItem` ว่าง → คืน `null` (ไม่สร้าง GL). ถ้า param = `Y` จะสร้าง GL แม้ไม่มีบรรทัด

---

### 1.3 Special ledger — `setSpecialLedgerItem_new`

ต่อบรรทัด `MaterialItem` (หลังหักกลบ):
1. หา config special ledger ของบัญชีที่มีผล ณ งวด:
   ```sql
   SELECT x.code FROM glspecialledgerglspecialledger x, fiscalyearsfiscalyears y
   where x.valid_from_fiscalyearsid=y.id and x.glaccountcode=:glaccountcode
     and (y.yearvalue < :fiscalyears or (y.yearvalue = :fiscalyears and x.valid_from_period <= :period))
     and x.usagestatus='release' and x.removestatus<>'remove'
     and y.usagestatus='release' and y.removestatus<>'remove'
   order by y.yearvalue desc, x.valid_from_period desc limit 1
   ```
   ไม่พบ → ไม่มี special ledger สำหรับบรรทัดนี้
2. คำนวณมิติของบรรทัดจาก master:
   - `receivemethodreceivemethod.bankbookCode` (จาก `receivemethodcode` ของบรรทัด)
   - `departmentdepartment.departmenttype`
   - `outletoutlet.distributionchannelCode, saleorghierarchyCode, saleorganizationCode`
   - `businesspartnerbusinesspartner.customergroupCode` → `customergroupcustomergroup.customertypeCode`; `.vendorgroupCode` → `vendorgroupvendorgroup.vendortypeCode`
   - `materialmaterial.materialgroupCode, divisionCode` → `materialgroupmaterialgroup.materialtypeCode`
3. ตามลำดับ view: `customertype`, `customergroup`, `vendortype`, `vendorgroup`, `businesspartner`, `departmenttype`, `department`, `branch`, `outlet`, `materialtype`, `materialgroup`, `material`, `division`, `distributionchannel`, `saleorghierarchy`, `saleorganization`, `paymentmethod`, `receivemethod`, `bankbook`
   - ถ้าค่ามิติของบรรทัดไม่ว่าง และ config มี item ของ view นั้น (`CustomertypeItem`, `CustomergroupItem`, `VendortypeItem`, `VendorgroupItem`, `BusinesspartnerItem`, `DepartmenttypeItem`, `DepartmentItem`, `BranchItem`, `OutletItem`, `MaterialtypeItem`, `MaterialgroupItem`, `MaterialItem`, `DivisionItem`, `DistributionchannelItem`, `SaleorghierarchyItem`, `SaleorganizationItem`, `PaymentmethodItem`, `ReceivemethodItem`, `BankbookItem`):
     - หาแถวแรกที่รหัสตรงและ `specialledgerCode` ไม่ว่าง → เพิ่ม 1 แถว
     - ไม่พบ → ใช้แถวแรกที่รหัสว่าง (แถว default) และ `specialledgerCode` ไม่ว่าง
   - แถวที่เพิ่ม: `dr`,`cr`,`doc_dr`,`doc_cr` = ยอดเต็มของบรรทัด GL, `glaccountcode`, `specialledgerview`=ชื่อ view, `specialledgercode`, `refdetailorderno` = `gl_orderno` ของบรรทัด
4. บรรทัด GL หนึ่งบรรทัดจึงได้ special ledger ได้หลายแถว (สูงสุด 1 แถวต่อ view) — ยอดไม่ถูกแบ่ง

---

### 1.4 ศูนย์กำไร / ศูนย์ต้นทุนระดับบัญชี (`ProfitCenterGLItem` / `CostCenterGLItem`)

`setProfitCenterGLItem_new` (และ `setCostCenterGLItem_new` โครงเดียวกัน):
1. `ProfitCenterItem` (หรือ `CostCenterItem`) groupBy `hierarchyCode, profitcenterviewCode, profitcenterCode` (ไม่ sum)
2. ต่อบรรทัด `MaterialItem` ที่บัญชีมี `glaccountglaccount.profitcenter='Y'` (cost: `costcenter='Y'`) และมีศูนย์อย่างน้อย 1:
   - ต่อศูนย์ที่ hierarchy/view/center โหลดได้ทั้งสามตัว (`ProfitcenterhierarchyFacade`,`ProfitcenterviewFacade`,`ProfitcenterFacade`): เพิ่มแถว `dramount`=dr เต็ม, `cramount`=cr เต็ม, `glaccountCode`, `profitcenterviewCode`, `profitcenterhierarchy1Code`, `profitcenterCode`
   - **ไม่แบ่งยอดตาม `distribute_ratio`** — ถ้ามีหลายศูนย์ แต่ละศูนย์ได้ยอดเต็ม
3. เรียก `groupBy("glaccountCode,profitcenterhierarchy1Code","dramount,cramount")` แต่**ไม่ได้รับค่าที่คืน** → ไม่มีการรวมจริง
4. ลบแถวที่ dramount≤0 และ cramount≤0; ที่เหลือหักกลบ: `accountside = dr>cr ? 'dr' : 'cr'`, ยอดฝั่งเดียว = ส่วนต่าง

`setProfitCenterGLItem_default` / `setCostCenterGLItem_default`: ถูกเรียกเฉพาะเมื่อ list ว่าง แต่ภายในวนเฉพาะเมื่อ list ไม่ว่าง (`clone_*glMS.size()>0`) → **ตามโค้ดที่ decompile ไม่มีผล** (เจตนาเดิมดูเหมือนให้ใช้ root ของ view ผ่าน `findProfitCenter`/`findCostCenter`:
```sql
select d.code as profitcenterviewcode, d.profitcentergroup_rootcode as profitcenterhierarchy1code, f.profitcentercode
from profitcenterviewprofitcenterview d inner join profitcenterhierarchyprofitcenterhierarchy f on d.profitcentergroup_rootid=f.id
where d.usagestatus='release' and d.code=:viewCode
```
)

`setCostCenterGLItem_new_userdefine` (เฉพาะ `AP*` ที่ `distribute_cost='userdefine'`; อ่าน `aMD.getString("txTYpe")` — key ไม่สนตัวพิมพ์จึงได้ txType):
1. ```sql
   select b.materialid, b.materialcode, b.distribute_amount, b.costcenterviewcode, b.costcenterhierarchy1code, c.costcentercode, ...
   from apap a, apapdistributecostcenteritem b, costcenterhierarchycostcenterhierarchy c
   where a.id=b.apid and b.costcenterhierarchy1id=c.id and a.txno=:apTxNo
   ```
2. จาก `MaterialItem` ของ GL: รวมตาม `mainmaterialcode` (โค้ดเรียก groupBy แต่ไม่ได้ใช้ค่าคืน) เก็บเฉพาะบัญชี `glaccountglaccount.charttype='5'` → list บัญชี + ยอด และ `sum` ต่อ material
3. ต่อแถวการกระจาย: ถ้ามี material ตรง (`apapdistributecostcenteritem.materialcode == mainmaterialcode`) → ต่อบัญชี: `ratio = ยอดบัญชี / sum` (sum=0 → 0); `dramount = distribute_amount × ratio`, `cramount=0`
4. **ข้อควรระวัง**: โค้ดอ่าน `dramount` จากบรรทัด `MaterialItem` ซึ่งใน `createGltxAll` เก็บชื่อ `dr` ไม่ใช่ `dramount` → ตามโค้ดที่ decompile ยอดจะเป็น 0 และ ratio=0 ทั้งหมด (ควรตรวจกับข้อมูลจริงก่อนลอกพฤติกรรม)

---

### 1.5 `createGltx_QPQR` (เอกสาร QP / QR)

inputs: หัวเอกสาร (`txDate`,`txType`,`movementtypeCode`,`document_categoryCode`,`exchange_rate`,`bankbookCode`,`amount`,`branchCode`,`outletCode`), `AdjustGLItem`, `WithdrawItem` (QP), `DepositItem` (QR)

- **ถ้ามี `AdjustGLItem`** (size>0): ใช้เฉพาะบรรทัดปรับปรุง: บัญชี `glaccountCode`, Dr=`dramount`, Cr=`cramount`, `doc_* = × exchange_rate` (เพิ่มเมื่อบัญชีไม่ว่างและ dr+cr≠0); branch จากหัว
- **ไม่งั้น**:
  1. บรรทัดหัวจาก `MovementTypeItem` ของ glprocessformat (เหมือน 1.2 ขั้น 2 ไม่มีการแปลงชื่อฟิลด์)
  2. บรรทัดสมุดบัญชีธนาคาร: บัญชี = `BankbookFacade(bankbookCode).glaccountCode`, ยอด `amount`; **QP → Cr, QR → Dr** (ถ้า `bankbookCode` ว่างข้าม)
  3. QP `WithdrawItem`: Dr `PaymentmethodFacade(paymentmethodCode).glaccountCode` = `netamount_after_vat` (เก็บ `paymentmethodcode`)
  4. QR `DepositItem`: Cr `ReceivemethodFacade(receivemethodCode).glaccountCode` = `netamount_after_vat` (เก็บ `receivemethodcode`); branch/outlet: จาก QR ที่ `flow_refdocno` ชี้ (ถ้า `flow_refdoctype='QR'`) → ไม่ได้ใช้ branch ของ RV (`parent_refdocno`, `parent_refdoctype='RV'`) และ outlet ของ AR ที่ RV อ้าง → ไม่ได้ใช้หัว QR เอง
- รวม: groupBy **`glaccountcode` อย่างเดียว** sum dr/cr/doc → หักกลบ → ลบยอด 0
- ProfitCenterItem = `getProfitCenterQP` (`qpqp`/`qrqr` map ด้วย branchid), CostCenterItem = `getCostCenterQP`
- `sum0` → `undefine1`; คืน `null` ถ้าไม่มีบรรทัด (ไม่ดู `GEN_FI_CREATE_ALL_GLTX`)

### 1.6 `createGltx_TAX` (ITX / OTX / PTX / STX)
- บรรทัดหัวจาก `MovementTypeItem` เท่านั้น
- PTX: แปลงชื่อฟิลด์ `netamount_before_vat`→`tax_netamount_before_vat`, `netamount_after_vat`→`tax_netamount_after_vat`
- vat bp ของบรรทัด: ค่าเริ่ม `vat_businesspartnerCode`; PTX → `taxinvoice_customerCode`; STX → `taxinvoice_vendorCode` (ตามโค้ดจริง — ชื่อฟิลด์ดูสลับกับความหมายแต่โค้ดเป็นเช่นนี้)
- groupBy `glaccountcode` → หักกลบ → ลบ 0; ไม่มีศูนย์ต้นทุน/กำไร; `sum0` → `undefine1`; ไม่มีบรรทัด → `null`

### 1.7 `createGltx_MTR` (โอนเงิน, ตาราง `transferpaymenttransferpayment`)
- บรรทัดหัวจาก `MovementTypeItem`
- `PaymentItem`: Cr `paymentmethod.glaccountCode` = `medium_amount` (vat bp = `payee_businesspartnerCode`)
- `ReceiveItem`: Dr `receivemethod.glaccountCode` = `medium_amount` (vat bp = `payer_businesspartnerCode`)
- groupBy 9 key เหมือน 1.2 ขั้น 4 → หักกลบ → ลบ 0
- ProfitCenterItem = `getProfitCenterMTR`; `sum0` → `undefine1` → `default`; ไม่มีบรรทัด → `null`

### 1.8 `createGltx_ASD` (ค่าเสื่อมราคา, ตาราง `depreciationrundepreciationrun`)
- บรรทัดหัวจาก `MovementTypeItem` (+ `departmentcode` จากหัว)
- ต่อ `AssetItem` ที่มี `assetsclassCode`:
  - **Dr** `AssetsclassFacade(assetsclassCode).glaccountCode` = `depreciation_amount`
  - **Cr** `AssetsclassFacade(assetsclassCode).glaccount_accumulateCode` = `depreciation_amount`
  - `doc_* = × exchange_rate`; ข้ามถ้าบัญชีว่างหรือยอด 0
- groupBy `glaccountcode` (sum ทุกฟิลด์ Double) → หักกลบ → ลบ 0
- CostCenterItem = `getCostCenterASD`; `sum0` → `undefine1` → `default`; ไม่มีบรรทัด → `null`

### 1.9 ข้อควรระวังสำหรับระบบใหม่ (สรุปจากพฤติกรรมเดิม)
- ความหมาย `dr/cr` vs `doc_dramount/doc_cramount`: บรรทัดรายการ `doc = ยอด × exchange_rate` แต่บรรทัดหัว `doc = ยอด` (ไม่คูณ) และ `GLAccountItem.doc = ยอดปัด 2 ตำแหน่ง × rate` — ไม่ชัดจากโค้ดว่าฝั่งไหนคือสกุลเงินท้องถิ่น
- ไม่มีการตรวจ Dr = Cr ในฟังก์ชันเหล่านี้ (totaldr/totalcr แค่บันทึก)
- การปัดเศษเกิดเฉพาะใน `GLAccountItem` (2 ตำแหน่ง); `MaterialItem` ไม่ปัด

## 2. ภาษีซื้อ/ภาษีขาย — รายงานภาษี ITX / OTX (`red.plugin.core.FIFunction`)

ทุกฟังก์ชันในหัวข้อนี้ถูกเรียกผ่าน EJB `PluginControllerFacade` (`<action-handler-ejb facade="PluginControllerFacade" action="<ชื่อฟังก์ชัน>" .../>`) และ**เขียน DB ตรงด้วย SQL** (ไม่ผ่าน facade, ไม่มี transaction ของตัวเองนอกจากของ container)

ตาราง:
- ภาษีขาย: `outputtaxoutputtax` (หัว OTX: `vat_year`, `vat_month`, `vat_branchcode`, `posidCode`, `status`, `VAT_AMOUNT`, `NETAMOUNT_BEFORE_VAT`), `outputtaxoutputtaxoutputtaxitem` (รายการ)
- ภาษีซื้อ: `inputtaxinputtax` (หัว ITX + `CLAIM_VAT`, `UNCLAIM_VAT`, `PROHIBIT_VAT`), `inputtaxinputtaxinputtaxitem`
- ต้นทาง: `salestaxinvoicesalestaxinvoice` (STX ใบกำกับขาย), `purchasetaxinvoicepurchasetaxinvoice` (PTX ใบกำกับซื้อ), `adjusttaxadjusttax` (ATX ปรับปรุงภาษี) + `adjusttaxadjusttaxinputtaxitem` / `adjusttaxadjusttaxoutputtaxitem`

กติการ่วม "หา OTX/ITX ที่เปิดอยู่":
```sql
select otx.id, MAX(otx_item.detailorderno) as detailorderno
from outputtaxoutputtax otx left join outputtaxoutputtaxoutputtaxitem otx_item on otx.id=otx_item.outputtaxid
where otx.vat_year=:yyyy and otx.vat_month=:m and otx.vat_branchcode=:vat_branchCode
  and <เงื่อนไข posidCode>
  and otx.status not in ('success','active','cancel')
order by otx.txno
```
- รายการใหม่ใช้ `detailorderno = MAX + 100`
- **ข้อควรระวัง**: query เป็น aggregate ไม่มี `GROUP BY` → คืน 1 แถวเสมอ; ถ้ามี OTX เปิดหลายใบในเดือน/สาขาเดียวกัน MySQL จะเลือก `otx.id` ใบใดใบหนึ่ง (ไม่กำหนด) และ MAX ข้ามทุกใบ; ถ้า**ไม่มี** OTX เปิดเลย ได้แถวที่ `id = NULL` → ค่า `getInt` ของ null ไม่ชัดจากโค้ด (อาจเป็น 0 ทำให้ INSERT รายการลอยที่ `outputtaxid=0`) — ระบบใหม่ควรบังคับให้มีหัวรายงานภาษีของงวดก่อน

### 2.1 STX → OTX — `F14_GEN_FI_Create_OTX_BY_STX_add(aSTXTxNo)` (action `GEN_FI_Create_OTX_BY_STX_add`)
เรียกจาก `predefineaction/GEN_FI_AUTO_OTX_BY_STX.xml`

1. อ่าน STX: `txno, taxinvoice_txno, taxinvoice_txdate, netamount_before_vat, vat_amount, remark, document_categoryName, txtype, businesspartner_taxid, IF(customer_vatbranch='','00000',customer_vatbranch), taxinvoice_customerid/code/name, movementtypeid/code/name, txdate, vat_branchCode, posidCode`
2. **เครื่องหมาย**: `movementtypecode` = `STX-04` หรือ `STX-06` → `netamount_before_vat` และ `vat_amount` × (-1) (ลดหนี้)
3. งวดภาษี = ปี/เดือนของ `txdate` (STX)
4. แยก OTX ของ POS:
   ```sql
   select stx.txno from salestaxinvoicesalestaxinvoice stx
   left join businessplacebusinessplace vatbranch on stx.VAT_BRANCHCODE=vatbranch.CODE
   left join posterminalposterminal posterm on stx.POSIDCODE=posterm.code
   where vatbranch.IS_VAT='Y' and posterm.IS_VAT='Y' and stx.txno=:stx
   ```
   - พบ → หา OTX ที่ `posidCode = stx.posidCode` (OTX แยกต่อเครื่อง POS)
   - ไม่พบ → หา OTX ที่ `posidCode = ''`
5. INSERT `outputtaxoutputtaxoutputtaxitem` (outputtaxid, detailorderno, taxinvoice_txdate/txno, netamount_before_vat, vat_amount, `remark = remark + "(" + document_categoryName + ")"`, flow_refdoctype/no = STX, customer_taxid, vat_branch, customerid/code/name, flow_movementtypeid/code/name)

### 2.2 รวมยอดหัว OTX — `F14_GEN_FI_Create_OTX_BY_STX_add_SUMheader(aSTXTxNo)` (action `GEN_FI_Create_OTX_BY_STX_add_SUMheader`)
เรียกจาก `GEN_FI_AUTO_OTX_BY_STX.xml` และ `GEN_FI_AUTO_OTX_BY_STX_UNDO.xml`
- หา OTX แบบเดียวกับ 2.1 (POS/ไม่ POS) แต่ select `SUM(VAT_AMOUNT), SUM(NETAMOUNT_BEFORE_VAT)` ของรายการ → `UPDATE outputtaxoutputtax SET VAT_AMOUNT=…, NETAMOUNT_BEFORE_VAT=… WHERE id=…`
- (รวมทุกรายการ ไม่ปัดเศษ)

### 2.3 ยกเลิก STX
- `GEN_FI_Create_OTX_BY_STX_delete(aSTXTxNo)`: `DELETE FROM outputtaxoutputtaxoutputtaxitem where flow_refdocno=:stx` (จาก `GEN_FI_AUTO_OTX_BY_STX_UNDO.xml`)
- `GEN_FI_Create_OTX_BY_STX_clear_amount(aSTXTxNo)`: `UPDATE outputtaxoutputtaxoutputtaxitem set netamount_before_vat=0, vat_amount=0 where flow_refdocno=:stx` (เก็บแถวไว้แต่ยอดเป็น 0 — จาก `GEN_FI_AUTO_OTX_BY_STX_UNDO.xml`; เงื่อนไขเลือก delete vs clear อยู่ใน XML)
- หลังจากนั้นเรียก `_add_SUMheader` เพื่อรวมหัวใหม่

### 2.4 PTX → ITX — `GEN_FI_Create_ITX_BY_PTX_add*`
| ฟังก์ชัน (action) | งวดภาษีที่ใช้ | ผู้เรียก |
|---|---|---|
| `GEN_FI_Create_ITX_BY_PTX_add` | ปี/เดือนของ **`createtime`** ของ PTX (วันที่บันทึก) | `GEN_FI_AUTO_ITX_BY_PTX_new.xml` |
| `GEN_FI_Create_ITX_BY_PTX_add_nextMonth` | เดือน**ถัดไป**ของ `createtime` (ธ.ค. → ม.ค. ปีถัดไป) | `GEN_FI_AUTO_ITX_BY_PTX_new.xml` |
| `GEN_FI_Create_ITX_BY_PTX_add_taxinvoicedate` | ปี/เดือนของ `txdate` ของ PTX | `GEN_FI_AUTO_ITX_BY_PTX.xml` |

(เงื่อนไขว่าใช้เดือนปัจจุบันหรือเดือนถัดไปอยู่ใน XML ไม่ใช่ในฟังก์ชัน)

ขั้นตอน:
1. อ่าน PTX: `taxinvoice_txno, taxinvoice_txdate, tax_netamount_before_vat, tax_vat_amount, remark, document_categoryName, txtype, IF(vat_businesspartner_taxid='','00000',vat_businesspartner_taxid), taxinvoice_vendorid/Code/Name, movementtypecode, claim_vat, unclaim_vat, prohibit_vat, vat_branch, taxinvoice_customer_vatbranchCode, txdate, createtime`
2. `movementtypecode` = `PTX-04` หรือ `PTX-06` → กลับเครื่องหมาย `tax_netamount_before_vat`, `tax_vat_amount`, `claim_vat`, `unclaim_vat`, `prohibit_vat`
3. หา ITX ที่เปิดอยู่ของงวดและ `vat_branchcode = taxinvoice_customer_vatbranchCode` (ไม่มีการแยก POS)
4. INSERT `inputtaxinputtaxinputtaxitem` (… `netamount_before_vat = tax_netamount_before_vat`, `vat_amount = tax_vat_amount`, claim/unclaim/prohibit, `vendor_taxid`, `vat_branch`, vendorID/Code/Name, `remark = remark + " (" + document_categoryName + ")"`, flow_refdoctype/no = PTX)

รวมหัว ITX: `GEN_FI_Create_ITX_BY_PTX_add_SUMheader` (createtime), `_add_SUMheader_nextMonth`, `_add_SUMheader_taxinvoicedate` (txdate) → `UPDATE inputtaxinputtax SET VAT_AMOUNT, NETAMOUNT_BEFORE_VAT, CLAIM_VAT, UNCLAIM_VAT, PROHIBIT_VAT = SUM(รายการ)`

ลบ:
- `GEN_FI_Create_ITX_BY_PTX_delete(ptxTxNo)` (`GEN_FI_AUTO_ITX_BY_PTX_UNDO.xml`): จำ txno ของ ITX ที่มีรายการนี้ → `DELETE FROM inputtaxinputtaxinputtaxitem where flow_refdocno=:ptx` → `GEN_FI_Create_ITX_BY_PTX_delete_SUMheader(itx)` ทุกใบ = รวมใหม่จากรายการที่เหลือ (`UPDATE inputtaxinputtax … WHERE txno=:itx`)
- `GEN_FI_Create_ITX_BY_PTX_delete_fromAP(apTxNo)`: ไม่มี workflow เรียก (ดูหัวข้อ dead code); ตามโค้ดลบรายการด้วย `flow_refdocno in (<รายการเลขที่ ITX>)` ซึ่งไม่ใช่เลข PTX → น่าจะลบไม่เจอ (บั๊ก)

### 2.5 ATX (ปรับปรุงภาษี) → ITX/OTX
`GEN_FI_M_Update_ITX_from_ATX(atxTxNo)` (ผู้เรียก `GEN_FI_M_Update_ITX_from_ATX.xml`, `GEN_FI_M_Update_OTX_from_ATX.xml`):
1. `select movementtypeCode, id, inputtax_txno, outputtax_txno from adjusttaxadjusttax where txno=:atx`
2. `ATX-01` → เป้าหมาย = ITX `inputtax_txno`, อ่าน `adjusttaxadjusttaxinputtaxitem`; อื่น → OTX `outputtax_txno`, อ่าน `adjusttaxadjusttaxoutputtaxitem`
3. ต่อรายการ: หา ITX/OTX **ตามเลขที่** (`where itx.txno=:add_txno and status not in ('success','active','cancel')`) → INSERT รายการ (ค่า netamount/vat/claim/unclaim/prohibit ตามที่บันทึกใน ATX — **ไม่กลับเครื่องหมาย**; ATX ต้องเก็บค่าติดลบเองถ้าต้องการลด)
4. ฟังก์ชันนี้**ไม่ปรับยอดหัว** ITX/OTX (ไม่ชัดจากโค้ดว่า XML เรียก SUMheader ต่อหรือไม่)

`GEN_FI_Create_ITX_BY_ATX_delete(atxTxNo)`: อ่านรายการ ATX แล้ว `DELETE … where flow_refdocno = รายการ.flow_refdocno` — **ใช้ `ATX-02` เป็นตัวแยก input** (ไม่ตรงกับ add ที่ใช้ `ATX-01`) → ATX-01 จะไปลบในตาราง OTX แทน ITX (น่าจะเป็นบั๊ก ระบบใหม่ต้องตรวจกับข้อมูลจริง); และลบด้วย `flow_refdocno` ของเอกสารต้นทาง จึงลบรายการที่มาจาก PTX/STX ต้นทางเดียวกันทั้งหมดด้วย

---

## 3. กันยอดใบกำกับภาษี / ลดหนี้-เพิ่มหนี้ (CN/DN) / ตัดมัดจำ

### 3.1 จองยอดใบกำกับเพื่อลดหนี้ — `GEN_SD_UpdateSTX_Reserve_fromOB5($F, obTxNo)`
เรียกตรงเป็น condition ใน `predefineaction/GEN_FI_OB5_CHECK_AND_UPDATE_RESERVE.xml` (และ `GEN_SD_UpdateSTX_Reserve_fromOB5.xml`) — `synchronized` ด้วย lock ชื่อ `FIFunction.GEN_SD_UpdateSTX_Reserve_fromOB5` (lock เดียวกันกับ 3.2–3.4)

1. โหลด OutboundDelivery (OB5 = รับคืน/ลดหนี้) และ `ReferenceTaxInvoiceItem`
2. ตารางเป้าหมาย: txtype `IB5`/`AP5` → `purchasetaxinvoicepurchasetaxinvoicematerialitem`; อื่น → `salestaxinvoicesalestaxinvoicematerialitem`
3. reset `outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem.check_reserve = 0` ทุกบรรทัด
4. ต่อบรรทัดอ้างอิง (`flow_refdocno` = STX/PTX, `refdetailorderno`, `cn_used_amount`):
   ```
   balance = tax_netamount_after_vat - (check_used_amount + cn_amount + reserve_amount)
   ถ้า round(balance,2) < round(cn_used_amount,2) หรือ STX.status='cancel'
        → check_reserve = 1 บนบรรทัด OB, check_pass = true (มีปัญหา)
   ```
5. ถ้า**ไม่มี**บรรทัดใดมีปัญหา → ทุกบรรทัด: `RESERVE_AMOUNT += cn_used_amount`, `RESERVE_QTY += cn_qty`
6. คืน `check_pass` (true = ยอดไม่พอ/ใบกำกับถูกยกเลิก → ไม่จอง) — ไฟล์ XML ใช้ผลนี้เป็น condition

`GEN_SD_UpdateSTX_unReserve_fromOB5_undo(obTxNo)`: ต่อบรรทัดอ้างอิงของ OB — ถ้า txtype ∈ {`AR5`,`OB5`,`TSR2`} → `RESERVE_AMOUNT -= cn_used_amount`, `RESERVE_QTY -= cn_qty`

### 3.2 ใช้ยอดที่จอง — `GEN_FI_OB5_Update_UsedAmount_STX(txNo)` / `_undo`
- ถ้าเลขเอกสารมีคำว่า `OB5` → อ่านอ้างอิงจาก OB; ไม่งั้นอ่านจาก AR (`arar` + `ararreferencetaxinvoiceitem`)
- OB5: `check_used_amount += cn_used_amount`, `check_used_qty += cn_qty`, `RESERVE_AMOUNT -= cn_used_amount`, `RESERVE_QTY -= cn_qty` (โอนจากจองเป็นใช้จริง)
- อื่น (AR): `check_used_amount += …`, `check_used_qty += …`
- undo: เฉพาะ txtype `AR5`/`OB5` → `check_used_amount -= …`, `check_used_qty -= …` (**ไม่คืน reserve**)

### 3.3 ยอด CN/DN บนใบกำกับขาย — `F_32_02_03_Update_CN_DN_amount(arTxNo)` / `_UNDO`
ผู้เรียก: `predefineaction/F_32_02_03_Update_CN_DN_amount.xml` / `_UNDO.xml`
อ่าน `arar` + `ararreferencetaxinvoiceitem` (`flow_refdocno`=STX, `refdetailorderno`, `cn_used_amount`, `cn_qty`, AR `movementtypecode`):
- `AR5` (ลดหนี้): `settlement_amount += cn_used_amount`, `cn_amount += cn_used_amount`; ถ้า movement ∈ {`AR-13`,`AR-14`,`AR-21`} (ลดหนี้แบบมีจำนวน/คืนสินค้า) → `cn_qty += cn_qty`
- `AR6` (เพิ่มหนี้): `dn_amount += cn_used_amount`
- จากนั้น (เฉพาะ AR5) อ่านบรรทัดใหม่: 
  - `settlement_status = 1` ถ้า round(tax_netamount_after_vat,2) > round(settlement_amount,2) ไม่งั้น `0`
  - `cn_status = 1` ถ้า round(tax_netamount_after_vat,2) > round(cn_amount,2) ไม่งั้น `0`
- UNDO: เหมือนกันแต่ลบ (−) แล้วคำนวณสถานะใหม่ด้วยกติกาเดียวกัน
- (status 1 = ยังเหลือ, 0 = ครบ — ใช้ทั่วทั้งระบบ)

### 3.4 ตัดมัดจำ AR1 — `UpdateAR1_deposit_settlementAmount($F, arTxNo)` / `_undo`
ผู้เรียก: `GEN_FI_M_AR3_UPDATE_STX.xml`, `GEN_FI_M_AR7_UPDATE_STX.xml` (undo: `…_UNDO.xml`) — พารามิเตอร์คือเลข AR3/AR7 ที่มี `DepositItem`

เส้นทางหา AR1 (ใบแจ้งหนี้มัดจำ) ที่ถูกตัด:
```sql
select x.id, e1.flow_refdocno, e1.flow_refdetailorderno, b.netamount_after_vat,
       x1.netamount_after_vat as ar_after, x1.settlement_amount as settle
from arar a
join arardeposititem b on a.id=b.arid
left join salestaxinvoicesalestaxinvoice c on c.txno=b.FLOW_REFDOCNO                       -- ใบกำกับมัดจำ
left join salestaxinvoicesalestaxinvoicematerialitem d on c.id=d.SALESTAXINVOICEID and b.REFDETAILORDERNO=d.DETAILORDERNO
left join rvrv e on e.txno=d.FLOW_REFDOCNO                                                -- ใบรับเงินมัดจำ
left join rvrvmaterialitem e1 on e.id=e1.rvid and e1.DETAILORDERNO=d.FLOW_REFDETAILORDERNO
left join arar x on x.txno=e1.FLOW_REFDOCNO                                               -- AR1
left join ararmaterialitem x1 on x.id=x1.ARID and x1.DETAILORDERNO=e1.FLOW_REFDETAILORDERNO
where e1.FLOW_REFDOCNO is not null and a.txno=:arTxNo
```
- ต่อแถว: `status = '0'` ถ้า `deposit_after + settle >= ar_after` ไม่งั้น `'1'` → `UPDATE ararmaterialitem SET settlement_amount = settlement_amount + deposit_after, settlement_status = status`
- ต่อ AR1 ที่ถูกแตะ: ถ้า `SUM(settlement_status)=0` และ AR1.status=`success` → เปลี่ยนสถานะ workflow เป็น `settle_success` (`WFControllerFacade.changeStateWFDI` ผ่าน `wfpiwfdilink.wfpiid`)
- undo: `settlement_amount -= …`, `settlement_status='1'` เสมอ; ถ้า SUM≠0 และ status=`settle_success` → กลับเป็น `success`

### 3.5 ตรวจภาษีซื้อใน PV — `validateCheckPTXPV(Model pv, double sum_vat_inv)`
ใช้ใน condition ของ `businessprocess/GEN_FI_002_PV.xml` (4 จุด) ร่วมกับ `GETSUMVALUE(InvoiceItem,"vat_amount")`
```
ถ้า PV ไม่มี MaterialItem → false
check_vat = Σ (vat_amount × pay_amount / netamount_after_vat)  เฉพาะบรรทัด is_vat ∈ {'N','D'}
check_vat += positive_adjust_vat − negative_adjust_vat
คืน round(check_vat,2) >= round(sum_vat_inv,2)
```
(VAT ตามสัดส่วนที่จ่ายจริงต้องไม่น้อยกว่า VAT ของใบกำกับที่แนบ; `netamount_after_vat`=0 → หารศูนย์ได้ NaN/Infinity — โค้ดไม่กัน)

### 3.6 เลขที่หนังสือรับรองหัก ณ ที่จ่าย — `getWHT_Bookno(bookno)`
ผู้เรียก: `predefinemapping/GEN_FI_P_Pv_Initial_Witholdingtax.xml`, `QPV_P_002_Initial_PV_Witholdingtax.xml`
```sql
select a.WITHOLDINGTAX_NO from pvpvwitholdingtaxitem a, pvpv b
 where b.id=a.PVID and b.status<>'cancel' and a.WITHOLDINGTAX_BOOK_NO like ':bookno%'
union
select SUBSTRING(WITHOLDINGTAX_BOOK_NO, LOCATE('-',WITHOLDINGTAX_BOOK_NO)+1) from taxtxtaxtx
 where FLOW_REFDOCTYPE='' and status<>'cancel' and WITHOLDINGTAX_BOOK_NO like ':bookno%'
ORDER BY WITHOLDINGTAX_NO*1 desc
```
แถวแรก → `เลขถัดไป = int(WITHOLDINGTAX_NO) + 1`; ไม่มีแถว หรือ parse ไม่ได้ → `"1"` (เลขรันต่อเล่ม ใช้ร่วมระหว่าง PV และเอกสารภาษี `taxtx` ที่ไม่ได้มาจาก flow)

### 3.7 RV ขายฝากทอง (consignment) ลดยอด — `UpdateRV_AP5_Consign_Decrease($F, rvModel, dcTxno)`
ผู้เรียก: `Create_RV_AP5_API_DECREASE.xml` (action EJB)
1. หา AP ที่ต้องหักกลบ: `doccontroldoccontrol (txno=dcTxno)` → `inbounddeliveryinbounddelivery` (parent_refdocno, status≠cancel) → `posinbounddeliveryposinbounddelivery` (flow_refdocno) → `apap` (`internal_refdocno` = POS IB, `status='activeP'`) + `apapmaterialitem`
2. `sumMediumAmount = Σ RV.PaymentItem.medium_amount`
3. ต่อบรรทัด AP: เพิ่มบรรทัดใน RV `MaterialItem`: `netamount_before_vat = AP.netamount_before_vat − AP.pay_amount`, `netamount_after_vat = pay_amount = unpaid_amount = AP.netamount_after_vat − AP.pay_amount`, `itemcategoryCode='IC_001'`, `is_vat='Y'`, `status='1'`, `flow_ref*` = AP; สะสม `sumMatAmount += after_vat − pay_amount`
4. ถ้า `sumMediumAmount > sumMatAmount` → เพิ่มบรรทัดรายได้ส่วนเกิน: ยอด = ส่วนต่าง, `materialCode = getSystemParameter("CONSIGNMENTGOLD_MATERIAL_REVENUE")`, `vat_type='0'`, `order_unitCode='SA4-62'`, quantity 1
5. `ReferenceTaxInvoiceItem` ของ RV ← `apapinvoiceitem` ของ AP ใบสุดท้าย (unpaid = after_vat − pay_amount, `pay_status='1'`)
6. หัว RV: `flow_refdoctype/no` = AP, `payer_businesspartnerCode = AP.payee_businesspartnerCode` → `RvFacade.update`

---

## 4. หักกลบหนี้ AR/AP ใน PV/RV (netting) — `UpdateARNettingAll` / `UpdateAPNettingAll`

ชื่อฟังก์ชันสลับกับเอกสาร: **PV หักกลบลูกหนี้ (AR)**, **RV หักกลบเจ้าหนี้ (AP)**

| ฟังก์ชัน | เอกสาร | ผู้เรียก |
|---|---|---|
| `UpdateARNettingAll($F, pvTxNo)` / `UpdateARNettingAllUndo` | PV + `pvpvarapnettingitem` → AR | `businessprocess/GEN_FI_002_PV.xml` |
| `UpdateAPNettingAll($F, rvTxNo)` / `UpdateAPNettingAllUndo` | RV + `rvrvarapnettingitem` → AP | `businessprocess/GEN_FI_006_RV.xml` |

### 4.1 `UpdateARNettingAll` (PV ตัด AR)
1. รายการ netting: `pvpv a join pvpvarapnettingitem b … left join arar c on c.txno=b.flow_refdocno left join salestaxinvoicesalestaxinvoice stx on stx.flow_refdocno=c.txno where a.txno=:pv and c.status<>'cancel'`
2. ต่อรายการ (ยอด `b.netamount_after_vat`):
   - `ararmaterialitem` (detail = `refdetailorderno`): `pay_amount = pay_amount + ยอด`; `status = '0'` ถ้า `pay_amount >= netamount_after_vat` ไม่งั้น `'1'`
   - ถ้า `SUM(status)` ของ AR ทั้งใบ = 0 → เปลี่ยนสถานะ AR เป็น `success`
   - ถ้า AR มี STX: `ararinvoiceitem` — วนทุกบรรทัดแต่ **อัปเดตเฉพาะบรรทัดสุดท้าย** (`pay_amount = pay_amount_บรรทัดสุดท้าย + ยอด`, `pay_status='0'` ถ้าครบ ไม่งั้นค่าเดิม); `salestaxinvoicesalestaxinvoice.pay_amount += ยอด`
3. ต่อ STX (GROUP BY stx.txno, ยอดรวม): กระจายยอดลงบรรทัด STX ด้วย `CoreFunction.generalProrateFIFO(stx items, "netamount_after_vat,pay_amount,pay_status", amount, false, "", false)`:
   - FIFO ตามลำดับบรรทัด เฉพาะบรรทัดที่ `pay_status != '0'`; `remain = netamount_after_vat − pay_amount`; ใช้ `min(remain, ยอดคงเหลือ)` เป็น `used_amount`
   - `UPDATE …materialitem SET pay_amount = pay_amount + used_amount, pay_status = '0' ถ้า pay_amount >= tax_netamount_after_vat ไม่งั้น '1'`
4. หัว STX: ถ้า `netamount_after_vat <= pay_amount`: สถานะ `activeTS→successTS`, `activeT→successT`, `activeS→successS`, `active→success`
- **Undo**: ย้อนเครื่องหมาย (`pay_amount − ยอด`, status เป็น `'1'` เสมอ); สถานะ AR ถ้า SUM(status)≠0: AR2/AR3/AR6/AR7 → `activeP` (ถ้ายังมีจ่ายบางส่วน) / `active`; AR1/AR4 → `active1P` / `active1`; บรรทัด STX ใช้ `generalProrateFIFO(…,"pay_amount,\"\",pay_status", amount, true, "", true)` (ถอยจากบรรทัดแรกตามลำดับ); หัว STX `success*` → `active*` เมื่อ `netamount_after_vat > pay_amount`

### 4.2 `UpdateAPNettingAll` (RV ตัด AP)
1. รายการ: `rvrv a join rvrvarapnettingitem b … left join apap c on c.txno=b.flow_refdocno` (+ `c.vat_type, claim_vat, unclaim_vat, prohibit_vat, movementtypecode`)
2. ต่อรายการ: `apapmaterialitem.pay_amount += ยอด`, `status` เหมือน 4.1; ถ้าทั้งใบครบ → `success`; **ยกเว้น** AP3 ที่ movement ≠ `AP-03`, `claim+unclaim+prohibit = 0` และ `vat_type ≠ 0` → `successT` (ยังรอใบกำกับภาษี)
3. สร้างตารางจำลอง `simulate_pvpvreferencetaxinvoiceitem_arapnetting` จาก `apapinvoiceitem` ของ AP ที่เกี่ยวข้อง (`unpaid_amount = netamount_after_vat − pay_amount`, `pay_amount=0`, `pay_status=1`, `rv_txno`) แล้วกระจายยอดรายการ netting ลงใบกำกับด้วย `CoreFunction.generalProrateFIFOByKey(netting items, reftax, "unpaid_amount,pay_amount,pay_status", "flow_refdocno,flow_refdocno,pay_amount", …)` (FIFO แยกตาม AP) → update ตารางจำลอง `pay_amount = used`, `pay_status = unpaid <= used ? 0 : 1`
4. ต่อใบกำกับ: `apapinvoiceitem.pay_amount += used` (`pay_status=0` ถ้าครบ); PTX หัว `pay_amount += used`, `settlement_amount += used`, `settlement_status=0` ถ้า `settlement_amount >= tax_netamount_after_vat`; บรรทัด PTX กระจาย FIFO `generalProrateFIFO(…,"tax_netamount_after_vat,pay_amount,pay_status",…)`; หัว PTX `active*`→`success*` เหมือน 4.1
- **Undo**: อ่านยอดจาก `simulate_pvpvreferencetaxinvoiceitem_arapnetting` (where `rv_txno`) แล้วย้อนทุกขั้น; สถานะ AP เมื่อไม่ครบ: เงื่อนไข VAT ข้างต้น → `activeT`; AP2/3/6/7 → `activeP`/`active`; AP1/AP4 → `active1P`/`active1`

---

## 5. สร้างรายการปรับปรุงบัญชีย่อย (AP/AR subledger update) — `CreateAPU_ByFIDocument` / `CreateARU_ByFIDocument`

จุดประสงค์: จากเอกสาร FI/MM แต่ละใบ สร้างเอกสาร **APU** (`apsubledgerupdateapsubledgerupdate` + `…glaccountitem`), **APSU** (`apspecialsubledgerupdate…`), **ARU**, **ARSU** ที่บอกว่าบัญชีคุมยอดเจ้าหนี้/ลูกหนี้ใดถูก Dr/Cr เท่าไรต่อคู่ค้า → posting engine เอาไปลง `postapsubledger*`/`postarsubledger*`

ผู้เรียก (predefinemapping, `<data-from-expression>…CreateAPU_ByFIDocument($M,"<doctype>","<N|S>")`):
- APU (`"N"`): `F_41_04_02_CreateAPU_AP/AR/CAP/CAR/PV/RV/GL_new` — APSU (`"S"`): `F_41_04_02_CreateAPSU_AP/AR/CAP/CAR/GI/GL/GR/PV/RV` (รวม 16 ไฟล์)
- ARU/ARSU: `F_41_04_01_CreateARU_*` / `F_41_04_01_CreateARSU_*` (16 ไฟล์)
- เงื่อนไขเรียกอยู่ใน predefineaction ของการสร้าง GL เช่น `FT_48_06_03_CreateGltx_AP_wildfly.xml`: `$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && <query พรีวิวมีแถว>`

พารามิเตอร์: `doctype` ∈ AP, AR, PV, RV, CAP, CAR, GR, GI, GL; `apu_type` = `N` (subledger ปกติ, `glaccountglaccount.subledgertype='N'`) หรือ `S` (special subledger, `subledgertype='S'`)

ผลลัพธ์: list แถว `{glaccountcode, glaccountname, dramount, cramount, vat_businesspartnercode, internal_refdoctype, internal_refdocno, material_list}` (`material_list` = `'|MAT1|MAT2|'` ใช้จับคู่ตอนล้างหนี้)

### 5.1 config บัญชีคุม (`apsubledgerapsubledger` / `arsubledgerarsubledger`)
เลือก config ที่มีผล ณ วันที่เอกสาร (ใช้ซ้ำทุก query):
```sql
g.code = (select code from apsubledgerapsubledger x
          where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type
            and (x.valid_from_fiscalyearscode < YEAR(a.txDate)
                 or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate)))
          order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1)
```
(ใช้ปีปฏิทิน/เดือนปฏิทินเทียบกับรหัสปีบัญชี — ไม่ได้แปลงผ่าน F14_02)

บรรทัด config `apsubledgerapsubledgerglaccountitem h` (`glaccountid`, `side`='dr'/'cr', `itemcategoryCode`, `materialgroupid`, `materialtypecode`, `materialgroupcode`, `detailorderno`) — เลือกบรรทัดสำหรับรายการวัสดุ:
```sql
h.itemcategoryCode=b.itemcategoryCode and h.detailorderno = (
  select z.detailorderno from apsubledgerapsubledgerglaccountitem z
  where g.id=z.apsubledgerid and z.ITEMCATEGORYID=b.ITEMCATEGORYID
    and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger='Y' and z1.subledgertype=:apu_type)
    and ( z.materialgroupid = f.id                                            -- ตรงกลุ่มวัสดุ
       or ((z.materialtypecode<>'SMT00' and z.materialgroupcode='SMG00'
            and f.id not in (select q.materialgroupid from … q where g.id=q.apsubledgerid and q.materialgroupid<>''))
           and z.materialtypeid=j.id)                                          -- ตรงประเภท (เมื่อกลุ่มนี้ไม่มีบรรทัดเฉพาะ)
       or (z.materialtypecode='SMT00' and z.materialgroupcode='SMG00') )       -- default
  order by z.MATERIALTYPECODE desc limit 1)
```
(เลือก 1 บรรทัดต่อรายการ: เรียง `MATERIALTYPECODE desc` → บรรทัดที่ระบุประเภทมาก่อน `SMT00`; ถ้ามีทั้งบรรทัดกลุ่มและบรรทัดประเภทในประเภทเดียวกัน ลำดับขึ้นกับ order by นี้ — ไม่ชัดว่าบรรทัดกลุ่มชนะเสมอ)

### 5.2 กติกาตาม doctype

| doctype | ยอด | ที่มา / กติกา |
|---|---|---|
| **AP / AR** (ใบตั้งหนี้) | `netamount_after_vat` | UNION 3 ส่วน: `…materialitem`, `…deposititem`, `…prepaiditem` แต่ละส่วน: บรรทัด → config (5.1) → `dramount` ถ้า `h.side='dr'`, `cramount` ถ้า `'cr'`; group `glaccountcode, side, a.vat_businesspartnercode` → ชั้นนอก group `glaccountcode, vat_businesspartnercode` แล้ว**หักกลบ**: `dramount = SUM(dr)−SUM(cr)` ถ้ามากกว่า, ไม่งั้น `cramount`; `internal_ref` = ตัวเอกสารเอง |
| AP + `S` + txType `AP7` + `flow_refdoctype='RV'` (ARU: `AR7` + `PV`) | `netamount_after_vat` ของ RV | เพิ่ม `sql1`: บรรทัด RV → APSU ของ RV (`flow_refdocno = RV`) ที่ `material_list` มีวัสดุนั้น และ `d.cr>0`; Dr ถ้า Σd.dr=0 / Cr ถ้า Σd.cr=0 |
| **PV / RV** (`init_type='Y'` = สร้างจากระบบ) `N` | `pay_amount` (MaterialItem), `netamount_after_vat` (CreditNoteItem, ARAPNetting) | **ล้างจาก APU เดิม**: join `apsubledgerupdate…` ที่ `FLOW_REFDOCNO` = เอกสารที่จ่าย (`b.flow_refdocno`; CN ใช้ `b.parent_refdocno`) และ `d.material_list like '%|<material>|%'` → ฝั่งตรงข้ามของบรรทัดเดิม: `dramount = SUM(pay)` ถ้า `SUM(d.dr)=0`, `cramount = SUM(pay)` ถ้า `SUM(d.cr)=0`; group `GLACCOUNTCODE, INTERNAL_REFDOCNO, VAT_BUSINESSPARTNERCODE`; APU: RV มีส่วน `rvrvarapnettingitem` เพิ่ม (ARU: PV `pvpvarapnettingitem`) โดย join APU ที่ `status not in ('cancel','success_revert')` |
| PV / RV `init_type='Y'` `S` | เหมือนบน | ใช้ APSU และ `d.cr>0` (ARSU: `d.dr>0`) — ยกเว้น PV ที่ `flow_refdoctype` ขึ้นต้น `AR` หรือ RV ที่ขึ้นต้น `AP` (ไม่กรองฝั่ง); `internal_ref` ว่าง; group ไม่รวม internal_refdocno |
| PV / RV `init_type≠'Y'` (บันทึกมือ) | `netamount_after_vat` | ใช้ config 5.1 กับ `MaterialItem` (group ด้วย **`b.vat_businesspartnercode`** ของบรรทัดใน APU; ARU ใช้ `a.` หัวเอกสาร) |
| PV / RV — `sql1` ทุกกรณี | `MEDIUM_AMOUNT` | `PaymentItem` → `paymentmethodpaymentmethod` (PV) / `receivemethodreceivemethod` (RV) → config บรรทัดที่ `h.itemcategoryCode=b.itemcategoryCode and h.glaccountid = rec.glaccountid` และบัญชี `is_subledger='Y' and subledgertype = N/S`; `vat_businesspartnercode = b.PAYEECODE` |
| **CAP / CAR** (ใบล้างหนี้) | `ap_clearing_amount` / `ar_clearing_amount` | ต่อบรรทัด `APItem`/`ARItem` ที่มี `flow_refdocno`: ล้างจาก APU/APSU เดิมของ AP/AR ต้นทาง (เหมือน PV/RV `init_type=Y`); `N` เก็บ internal_ref, `S` (และ ARU `N`) internal_ref ว่าง; SQL สร้างทีละบรรทัดแต่**ใช้เฉพาะ SQL ของบรรทัดสุดท้าย** (query ครอบทั้งเอกสารอยู่แล้วจึงได้ผลเหมือนกัน) |
| **GL** | `DRAMOUNT`/`CRAMOUNT` ของ `gltxgltxglaccountitem` | config 5.1 ที่ `b.GLACCOUNTID=h.GLACCOUNTID`; บัญชีต้อง `gl.SUBLEDGERTYPE = apu_type` (เป็น left join จึงไม่กรองจริง — ไม่ชัดจากโค้ดว่าตั้งใจ); Dr ถ้า `h.side='dr'`; group `h.glaccountcode, h.side, a.vat_businesspartnercode` |
| **GR / GI** | APU: `netamount_after_vat`; **ARU: `cost_amount`** | config 5.1 กับ `MaterialItem` + หักกลบต่อบัญชี/คู่ค้า |

- ทุก query ตัดแถวที่ `dramount+cramount <= 0` หรือบัญชี null
- ARU ใช้ตาราง `arsubledger…`/`arspecialsubledger…` แทน และ txtype `'ARU'`

## 6. งวดบัญชีและการล็อกงวด — `CoreFunction.F14_01/F14_02` (+ สำเนาใน `ACFunction`)

ตาราง: `fiscalyearsfiscalyears` (ปีบัญชี: `yearvalue`, `effectivedate`) + `fiscalyearsfiscalyearsperioditem` (งวด: `year`, `month` = ปี/เดือนปฏิทิน, `periodno`, `closing_status`), `periodendconfigperiodendconfig` (+ `…doctypeitem`)

### 6.1 แปลงวันที่เป็นงวดบัญชี — `F14_02_getPostingPeroid(Date txDate)`
keyword ใน expression: `F14_02_GETPOSTINGPEROID(` → `red.plugin.core.CoreFunction.F14_02_getPostingPeroid(`
ผู้เรียก: 64 ไฟล์ workflow (เช่น `predefinemapping/F_41_04_01_CreateARSU_*.xml`, `F_41_04_02_CreateAPU_*.xml`, `F_41_04_02_CreateAPSU_*.xml` …) และใช้ภายใน `fi/ActionList` ทุก `createGltx*` (20 จุด)
```sql
select a.yearvalue, b.* from fiscalyearsfiscalyears a, fiscalyearsfiscalyearsperioditem b
where a.id=b.fiscalyearsid and b.year=:ปีปฏิทินของ txDate and b.month=:เดือนปฏิทิน [+ master filter a]
order by a.effectivedate
```
→ แถวแรก (`effectivedate` **เก่าสุด** ถ้ามีหลายนิยามปีบัญชีครอบเดือนเดียวกัน) → คืน `{PERIODNO = b.periodno, FISCALYEARS = a.yearvalue}`; ไม่พบ → `null` (ผู้เรียกใน `createGltx*` fallback เป็นปี/เดือนปฏิทิน)

### 6.2 ตรวจว่างวดถูกล็อก — `F14_01_checkLockPostingPeroid(Date txDate, String docType)`
keyword `F14_01_CHECKLOCKPOSTINGPEROID(` — ไม่พบผู้เรียกใน workflow XML และ Java แต่ **ถูกเรียกจาก JSP 31 จุด** (ตรวจเพิ่มโดยผู้รวบรวม): API บันทึกเอกสาร `acewebservice/apiprocess/api_before_save_inc*.jsp`, `api_process_interface.jsp`, `api_process_change_interface.jsp`, `acewebservice/api/*`, หน้าอัปโหลดรายการ `customizeinterface/customize1/uploadtransaction*`, POS interface `customize2|3/posinterface`, `customizeinterface/util` — ดู `../../pages/` → การล็อกงวด**ใช้จริงกับเอกสารที่เข้าทาง API/อัปโหลด/POS**
1. งวด = `F14_02_getPostingPeroid(txDate)`; ไม่พบ → **คืน false (ไม่ล็อก)** (เวอร์ชัน `ACFunction` คืน true)
2. `F14_01_01_checkLockPeroid(fy, period, docType)` — ตั้งใจให้เป็น "doc type นี้ได้รับยกเว้นหรือไม่":
   ```sql
   select * from (select a.id from periodendconfigperiodendconfig a
                  left join fiscalyearsfiscalyears b on a.valid_from_fiscalyearsid=b.id
                  where ((b.yearvalue=:fy and a.valid_from_period<=:period) or b.yearvalue<:fy)
                  order by b.yearvalue desc, a.valid_from_period desc limit 1) c
   left join periodendconfigperiodendconfigdoctypeitem d on c.id=d.periodendconfigid
   where d.doctype=:docType
   ```
   - `CoreFunction`: คืน **true เสมอ** (ทั้งพบและไม่พบ) → ไม่มีการยกเว้นจริง
   - `ACFunction`: พบ → false (ยกเว้น ไม่ล็อก), ไม่พบ → true
3. ล็อกถ้ามีงวด**ตั้งแต่งวดนี้ขึ้นไป**ที่ปิดแล้ว:
   ```sql
   select b.* from fiscalyearsfiscalyears a, fiscalyearsfiscalyearsperiodItem b
   where a.id=b.fiscalyearsid and (a.yearvalue>:fy or (a.yearvalue=:fy and b.periodno>=:period)) and closing_status=1
   ```
   มีแถว → true (ห้ามลงรายการ)

### 6.3 system parameter — `getSystemParameter(KEY)`
(`CoreFunction` / `general.ActionList` / `ACFunction` มีสำเนา)
```sql
select b.KEYNAME, b.KEYVALUE from systemparametersystemparameter a
  [inner join | left join] systemparametersystemparameterparamitem b on a.id=b.systemparameterid
where a.code='GLOBAL' and b.KEYNAME=:key order by detailorderno limit 1
```
ไม่พบ → `""` (ผู้เรียกส่วนใหญ่เทียบกับ `"Y"`)

---

## 7. ตรวจความถูกต้องก่อนปิดงวด (period-end reconciliation)

### 7.1 `CoreFunction.F14_03` … `F14_09` (ตรวจทีละเรื่อง คืน true = ผ่าน)
ไม่พบผู้เรียกใน workflow XML และ Java แต่ **ใช้จริงจากหน้าจอปิดงวด** (ตรวจเพิ่มโดยผู้รวบรวม): `WEB-INF/jsp/wfgui3/customizeinterface/periodend.jsp` เรียก AJAX `customizeinterface/util/plugincorefunction.jsp?functionName=checkPeriodEnd_AssetDepreciation|InventoryCost|ARSubledger|APSubledger|SpecialLedger|CostCenter|ProfitCenter` ซึ่งเรียก `CoreFunction.F14_03…F14_09` ตามลำดับ (gateway เดียวกันยังเปิด `getSystemParameter`, `checkLockPostingPeriod`, `checkProhibitSourceList`, `checkBlockVendor`, `checkSerialNumber*`, `checkcheckOutStandingGD`, `getMaterialInfo` ให้ JS เรียก) → ข้อผิดปกติด้านล่าง (เช่น F14_04 ไม่ผ่านเสมอเมื่อเปิด param) **กระทบผู้ใช้จริง**; ทุกตัวถ้า param ≠ `Y` → true; exception → true (กลืน error)

`postgl` ในทุกข้อ = `select glaccount, dr as gl_dr, cr as gl_cr from postgltxpostgltxsummary where fiscalyears=:fy and period=:period` (ยอดเคลื่อนไหวของงวด ไม่รวมยอดยกมา)

| ฟังก์ชัน | param เปิด | เทียบ | เงื่อนไขไม่ผ่าน |
|---|---|---|---|
| `F14_03_checkPeroidEnd_AssetDepreciation` | `PERIODEND_CHECK_ASSET` | (1) ต่อบัญชีสินทรัพย์ `assetsclassassetsclass.asset_glaccountid`: `SUM(assetsclassassetsclassassetvalueitem.total_price_assets)` (processyear=fy, processmonth=period) vs postgl; (2) ต่อบัญชีค่าเสื่อม `assetsclassassetsclass.glaccountid`: `SUM(total_depreciation)` | (1) `round(total_price_asset - gl_dr + gl_cr,0) <> 0`; (2) `round(total_depreciation - gl_dr + gl_cr,0) <> 0` — **บั๊ก**: เช็คข้อ 2 ด้วย `ms.size()` ของข้อ 1 → ผลข้อ 2 ไม่มีผล |
| `F14_04_checkPeroidEnd_InventoryCost` | `PERIODEND_CHECK_INVENTORY` (+ `PERIODEND_CHECK_INVENTORY_STOCKSTATUS` = รายการรหัสสถานะสต็อกในรูป SQL list, `PERIODEND_CHECK_INVENTORY_GLACCOUNT`, `CALCULATE_COST`) | `gl_stkcost = SUM(opendr-opencr+dr-cr)` ของบัญชีสินค้า vs `stock_value = SUM(opendr-opencr+dr-cr)` จาก `macostmacostsummary` (หรือ `macostcompanymacostcompanysummary` ถ้า `CALCULATE_COST='COMPANY'`) ที่ `stockstatusstockstatus.code in (...)` | SQL เป็น cross join 2 subquery **ไม่มีเงื่อนไขเทียบ** → ได้ 1 แถวเสมอ → **ไม่ผ่านทุกครั้งที่เปิด param** (เจตนาน่าจะเป็น `round(gl_stkcost - stock_value) <> 0`) |
| `F14_05_checkPeroidEnd_ARSubledger` | `PERIODEND_CHECK_ARSUBLEDGER` | บัญชีใน config `arsubledgerarsubledger` ล่าสุดที่มีผล (`…glaccountitem`) vs `SUM(dr/cr) postarsubledgerpostarsubledgersummary` group by glaccount | `round((gl_dr-gl_cr)-(ar_dr-ar_cr),0) <> 0` |
| `F14_06_checkPeroidEnd_APSubledger` | `PERIODEND_CHECK_APSUBLEDGER` | เหมือนบนกับ `apsubledger…` / `postapsubledgerpostapsubledgersummary` | `round((gl_dr-gl_cr)-(ap_dr-ap_cr),0) <> 0` |
| `F14_07_checkPeroidEnd_SpecialLedger` | `PERIODEND_CHECK_SPECIALLEDGER` | บัญชีจาก `glspecialledgerglspecialledger` **ทุก config ที่เริ่มมีผลแล้ว** (ไม่มี limit) vs `postspecialledgerpostspecialledgersummary` group by glaccount, specialledgerview | `round((gl_dr-gl_cr)-(spl_dr-spl_cr),0) <> 0` (ต่อ view — หลาย view ต่อบัญชีจึงเทียบแยกกัน) |
| `F14_08_checkPeroidEnd_CostCenter` | `PERIODEND_CHECK_COSTCENTER` | ทุกบัญชีใน postgl vs `postgltxcostcenterpostgltxcostcentersummary` group by glaccount, costcenterview | `round((gl_dr-gl_cr)-(glc_dr-glc_cr),0)<>0 and (glc_dr<>0 or glc_cr<>0)` (บัญชีที่ไม่มียอดศูนย์ต้นทุนเลยไม่ถูกตรวจ) |
| `F14_09_checkPeroidEnd_ProfitCenter` | `PERIODEND_CHECK_PROFITCENTER` | `postgltxprofitcenterpostgltxprofitcentersummary` group by glaccount, profitcenterview (select ชื่อ `costcenterview` แต่ group ด้วย `profitcenterview` — MySQL ยอมถ้าไม่เปิด ONLY_FULL_GROUP_BY) | เหมือน F14_08 |

ปัดเศษ: `round(…,0)` = ยอมให้ต่างไม่เกิน 0.5 บาท

### 7.2 `ACFunction.getPeriodEndReconcilationInfo(fy, period)` — รายงานกระทบยอดรวม
**ไม่มีผู้เรียก** (เหมือนเป็นเวอร์ชันใหม่ที่ยังไม่ได้ต่อสาย) — แต่เป็นสเปกที่ละเอียดกว่า 7.1:
- flag อ่านจาก**คอลัมน์ของ `periodendconfigperiodendconfig`** ที่มีผล ณ งวด (`getPeriodendConfigParameter(fy, period, key)` = อ่านคอลัมน์ชื่อ key จากแถว config ล่าสุดที่ `valid_from` ≤ งวด): `CHECK_ASSETS`, `CHECK_INVENTORY`, `CHECK_ARSUBLEDGER`, `CHECK_APSUBLEDGER`, `CHECK_SPECIALLEDGER`, `CHECK_COSTCENTER`, `CHECK_PROFITCENTER` (= `'Y'`)
- แต่ละเรื่องให้แถว `{check_type, check_key, key_code, key_value, glaccountcode, sign, total_dr, total_cr, gl_dr, gl_cr}`:
  - assets: Dr = `SUM(total_price_assets)` ต่อ `asset_glaccountid`, Cr = `SUM(total_depreciation)` ต่อ `glaccountid` (จาก `assetsclassassetsclassassetvalueitem` ที่ processyear/processmonth = ปี/เดือน**ปฏิทิน**ของงวด ผ่าน `fiscalyearsfiscalyearsperioditem`) vs postgl
  - inventory: ต่อ `materialtype.reconcilation_glaccountid`: `SUM(opendr+dr)` / `SUM(opencr+cr)` จาก `macostmacostsummary` (หรือ company ถ้า `CALCULATE_COST='COMPANY'`), stockstatus ∈ `PERIODEND_CHECK_INVENTORY_STOCKSTATUS`
  - AR/AP subledger: บัญชีใน `arsubledgerarsubledgerglaccountitem` / `ap…` vs summary group by glaccount
  - special ledger: `glspecialledgerglspecialledger` inner join postgl vs `postspecialledger…` group by glaccount, specialledgerview
  - cost/profit center: postgl ของบัญชีที่ `glaccountglaccount.costcenter='Y'` / `profitcenter='Y'` vs summary ศูนย์ group by glaccount, view
- ฝั่งปกติของบัญชี (`sign`): `glaccountglaccount.accountnature` ถ้าไม่ว่าง; ไม่งั้น `charttype` > 1 และ < 5 → `'cr'` (หนี้สิน/ทุน/รายได้) อื่น → `'dr'`
- ส่วนต่าง: `diff_dr = round(total_dr - gl_dr, 2)`, `diff_cr = round(total_cr - gl_cr, 2)`; `diff_all` (sign dr) `= round((total_dr - total_cr) - (gl_dr - gl_cr), 2)`; (sign cr) `= round((total_cr - total_dr) - (gl_cr - gl_dr), 2)`
- คืน `{checkperiodend_pass (Boolean), reconcilelog (ทุกแถว), errorlog (แถวที่ diff_all ≠ 0)}`
- **บั๊ก**: ทุก section ใส่ errorlog ด้วยเงื่อนไข `check_assets && diff_all≠0` (ใช้ flag ของ assets แทน flag ของตัวเอง) → ถ้าปิดตรวจสินทรัพย์ เรื่องอื่นจะไม่เคยฟ้อง error

### 7.3 ประมวลผลสิ้นเดือน — `CoreFunction.monthEndProcess(processYear, processMonth, fiscalYears, period, facadeList, $F)`
ผู้เรียก: `predefinemapping/F_53_02_PeriodEnd_RunMonthEnd.xml` (`monthEndProcess($M.processyear, $M.processmonth, FiscalyearsFacade(fiscalyearsCode).yearvalue, $M.period, "PostgltxFacade", $F)`) — ถูกใช้จาก `FT_53_06_01_Confirm_PeriodEnd.xml`, `businessprocess/GEN_MM_009_PeriodEnd.xml`
- วน facade ในรายการ (คั่น `,`) → `exec(<facade>, "monthEnd", "aProcessYear|aProcessMonth|aFiscalYears|aPeriod")`; คืนสตริง `"Y"`/`"N"` ต่อ facade (exception ตัวแรกหยุดทั้งหมดและต่อท้าย `N`)
- ตรรกะยกยอดจริงอยู่ใน `PostgltxFacade.monthEnd` (EJB นอกขอบเขตไฟล์นี้ — ดู `../02-posting-engine.md`)

### 7.4 `MonthEndFunction` — ยกยอดคงเหลือไปเดือนถัดไป (carry-forward)
**ไม่พบผู้เรียกใน workflow และ Java** (MMFunction มีสำเนา `monthendStock` ของตัวเอง) — บันทึกไว้เป็นอัลกอริทึมอ้างอิง
- `findNextProcess(y, m)`: เดือนถัดไป (13 → 1 ของปีถัดไป); validate `1 ≤ m ≤ 12` และ `2000 ≤ y ≤ 2100` ไม่งั้นคืน ERROR
- รูปแบบเดียวกันทุกตาราง (ทำใน transaction เดียว, `SELECT … FOR UPDATE` แถวเดือนถัดไปก่อน):
  1. `CREATE TEMPORARY TABLE tmp_me_x AS SELECT <เดือนถัดไป>, <key…>, <ยอดยกไป> FROM <summary> WHERE processyear=:y AND processmonth=:m`
  2. `UPDATE <summary> s JOIN tmp t ON key… SET s.open… = t.…` (แถวเดือนถัดไปที่มีอยู่แล้ว)
  3. `INSERT INTO <summary> … SELECT … FROM tmp t LEFT JOIN <summary> s … WHERE s.<key> IS NULL` (แถวที่ยังไม่มี)
- สูตรยกยอด:

| ฟังก์ชัน | ตาราง | key | ยอดยกไป |
|---|---|---|---|
| `monthendStockStorage` | `poststockpoststocksummary` | material, storagelocation, stockstatus, batchnumber | `open_qty = open_qty+qty`, `open_qty2 = open_qty2+qty2`, `open_amount = open_amount+amount` |
| `monthendStockCompany` | `poststockcompanypoststockcompanysummary` | material, stockstatus, batchnumber | เหมือนบน |
| `monthendGoldpaid` | `postgoldpaidstockpostgoldpaidstocksummary` | material, businesspartner | `opendr = opendr+dr-opencr-cr`, `opencr = 0`; `opendr2`/`opencr2` เช่นเดียวกัน |
| `monthendGoldAvailable` | `postgoldavastockpostgoldavastocksummary` | material, businesspartner | เหมือน Goldpaid |
| `monthendGoldDeposit` | `postgolddepstockpostgolddepstocksummary` | material, businesspartner | เหมือน Goldpaid |
| `monthendFiscalyearsPeriodFormat(y, m, table, keys)` | ตารางใดก็ได้ที่มี `processyear, processmonth, fiscalyears, period, opendr, opencr, dr, cr` | `keys` ที่ส่งมา | `opendr = opendr+dr-opencr-cr`, `opencr=0`; ตั้ง `fiscalyears = processyear`, `period = processmonth` ของเดือนถัดไป (สมมติปีบัญชี = ปีปฏิทิน) |

- `monthendTotal(y,m)` = Stock → Goldpaid → GoldAvailable → GoldDeposit แล้วคืนสตริงเวลา
- ยอดยกไปเก็บเป็น**สุทธิฝั่ง Dr** (`opencr` = 0, ค่าติดลบได้) — ระบบใหม่ต้องตกลงรูปแบบนี้ให้ตรงกับรายงานที่อ่าน `opendr-opencr`

---

## 8. งบประมาณ — `CoreFunction.F11_*` → `BudgetFunction`

ตาราง: `budgetmasterbudgetmaster` (หัว: `fiscalyearsid`, `departmentcode`) + `budgetmasterbudgetmasterbudgetItem` (บรรทัด: `materialgroupcode`, `glaccountcode`/`glaccountid`, `year_amount`, `m1_amount` … `m12_amount`); การใช้งบ: `postbudgetpostbudgetsummary` (`budgetyear`, `budgetmonth`, `opendr`, `opencr`, `dr`, `cr`, `doctype`, department/materialgroup) และ `postbudgetpostbudgetmovement` (`txdate`)

มี 2 มิติคู่ขนาน: **MG** (แผนก × กลุ่มวัสดุ) และ **GL** (แผนก × บัญชี ที่ได้จาก `materialgroupmaterialgroup.glaccountid`)

### 8.1 วงเงิน — `F11_01_getBudgetLimit(year, month, mg, dep)`
```sql
SELECT b.year_amount, b.m<month>_amount
FROM budgetmasterbudgetmaster a, budgetmasterbudgetmasterbudgetItem b, fiscalyearsfiscalyears c
WHERE a.id=b.budgetmasterid AND a.fiscalyearsid=c.id AND c.yearvalue=:year
  AND a.departmentcode=:dep AND b.materialgroupcode=:mg            -- MG
  -- GL: AND b.glaccountcode = (glaccount ของ materialgroup)
```
→ `{budget_year = year_amount, budget_month = m<month>_amount}` (ไม่พบ → 0); `year` = ปีบัญชี `yearvalue` แต่ผู้เรียกส่ง**ปีปฏิทินของ txdate**
- ตัวรวมเลือกผล GL ถ้า `budget_year` ของ GL ไม่ null — เนื่องจากตั้งค่า 0 ไว้เสมอ → **ใช้ GL เสมอ**

### 8.2 ยอดใช้ — `F11_02_getBudgetUse(year, month, mg, dep [, doctype])`
- ยอดยกมาจาก summary: `postbudgetpostbudgetsummary a, departmentdepartment b, materialgroupmaterialgroup c [, glaccountglaccount d]` where `budgetmonth=:month and budgetyear=:year and b.code=:dep and c.code=:mg` (GL: `d.code=:gl`) [+ `a.doctype=:doctype`] → **sum เฉพาะ `opendr`** (`opencr` ไม่เคยถูก sum → ใช้ 0 — บั๊ก)
- เคลื่อนไหวเดือนนี้จาก `postbudgetpostbudgetmovement` ที่ `txdate >= วันที่ 1 ของเดือน and txdate < วันที่ 1 ของเดือนถัดไป` → `dr`, `cr`
- `budget_year = opendr + dr − (opencr + cr)`, `budget_month = dr − cr`
- เลือก GL เสมอเช่นเดียวกับ 8.1

### 8.3 ตรวจพอ — `F11_03_checkBudgetBalance(year, month, mg, dep, request)`
ผ่านเมื่อทั้ง MG และ GL ผ่าน; แต่ละตัว: `(limit_month − use_month >= request) && (limit_year − use_year >= request)` (ไม่มีผู้เรียกใน workflow)

### 8.4 ตรวจทั้งเอกสาร — `F11_03_checkBudgetUseBalanceByModel(md, itemName, fieldMaterial, fieldAmount, fieldDepartment, amountCheckBudget [, level="month"])`
ผู้เรียก: `businessprocess/GEN_PC_002_1.xml` … `GEN_PC_002_5.xml`, `GEN_PC_003.xml` (25 จุด) เช่น
`F11_03_checkBudgetUseBalanceByModel((Model)$P.model,"MaterialItem","materialCode","-","request_departmentCode",$VG.getDouble("GEN_PC_002_PrItem_CHECK_BUDGET")) < 1` / `== -1` / `== 1`

อัลกอริทึม (ต่อรุ่น MG และ GL):
1. ปี/เดือน = ปีปฏิทิน/เดือนของ `md.txdate`
2. รวมยอดรายการ (`fieldAmount`) ตามคีย์ `department|materialgroup` (GL: `department|glaccount` ผ่าน material→materialgroup→glaccount; วัสดุที่ไม่มีกลุ่มถูกข้าม)
3. ต่อคีย์: `diffMonth = use.budget_month + amount − limit.budget_month`, `diffYear = use.budget_year + amount − limit.budget_year`
4. รหัสผล: `-1` = ไม่มีงบ/ไม่ตรวจ, `0` = เกินแต่ไม่เกินค่ายอมให้ (`0 < diff <= amountCheckBudget`), `1` = เกินเกินค่ายอมให้ (`diff > amountCheckBudget`); เมื่อได้ 1 คืนทันที
5. รวม MG/GL: ทั้งคู่ 0 → 0; MG = −1 → ใช้ผล GL; GL = −1 → ใช้ผล MG; อื่น → −1

**ข้อสังเกตสำคัญ (ตามโค้ดที่ decompile — ระดับความมั่นใจสูงแต่ควรยืนยันกับระบบจริง)**:
- workflow ส่ง `fieldAmount = "-"` → ไม่มีฟิลด์ชื่อนี้ → amount = 0 ทุกบรรทัด
- เงื่อนไขเปลี่ยนจาก −1 ต้องการ `limit.getProperty("budget_year") == null` **และ** `limit.getDouble("budget_year") > 0` พร้อมกัน ซึ่งเป็นไปไม่ได้ → ทั้งสองรุ่นคืน −1 เสมอ → ผลรวม −1 → **การตรวจงบใน PR/PO ไม่ได้บังคับจริง**
- ระบบใหม่ควรออกแบบใหม่จากเจตนา: เทียบ (ใช้แล้ว + ขอใหม่) กับวงเงินเดือน/ปี และมี tolerance `amountCheckBudget`

### 8.5 มีงบตั้งไว้หรือไม่ — `F11_06_check_Post_Budget(year, dep, mg)`
keyword `F11_06_CHECK_POST_BUDGET(`; ผู้เรียก: `predefinemapping/GEN_CO_FTP_002_POST_DR.xml`, `GEN_CO_FTP_002_POST_DR_AP.xml`, `…_AP_notRef.xml`, `…_PR.xml`, `GEN_CO_FTP_005_POST_CN.xml`, `GEN_CO_FTP_005_POST_DN.xml`, `documentmapping/PrModel2PostbudgetMovementModels_revert.xml` (ส่ง `txDate.getYear()+1900`, `request_departmentCode`, กลุ่มวัสดุของบรรทัด)
- true ถ้ามีบรรทัดงบในปีนั้น (`c.yearvalue=:year`, + `a.departmentcode` ถ้าส่งมา, + `b.materialgroupcode` (MG) หรือ `b.glaccountid=d.id and d.code=<gl ของกลุ่ม>` (GL)) อย่างใดอย่างหนึ่ง
- ใช้ตัดสินว่าจะลง movement งบประมาณ (`postbudget…`) หรือไม่

## 9. ศูนย์ต้นทุน / ศูนย์กำไร (cost center / profit center)

### 9.0 โครงสร้างข้อมูล
- **view** (`costcenterviewcostcenterview` / `profitcenterviewprofitcenterview`): มุมมองการแบ่ง 1 ชุด มี root hierarchy (`costcentergroup_rootid` / `profitcentergroup_rootid`)
- **hierarchy node** (`costcenterhierarchycostcenterhierarchy` / `profitcenterhierarchyprofitcenterhierarchy`): ต้นไม้ (`costcenterhierarchy_parentid`/`_parentcode`), ผูกกับศูนย์ (`costcentercostcenter` / `profitcenterprofitcenter`), มี key การแยก (`costcenterkeyid` → `costcenterkeycostcenterkey.map_key`, `map_field`), ค่าที่ใช้แยก (`branchCode`, `departmentCode`, `vendorCode`, `vendorgroupCode`, `document_categoryCode`, `propertyCode`+`property_value`, `materialgroupid` …), `assign_allocation`
- **index map** (`costcenterhierarchyindexmap` / `profitcenterhierarchyindexmap`): ตารางค้นเร็ว `{view, root, hierarchy, map_key, map_value/map_index, *_level}` — `map_index` รูปแบบ `"<map_key>id=<id>"` เช่น `branchid=12`
- บรรทัดสัดส่วนบัญชี (`…hierarchyhierarchyitem`: `centerhierarchyid`, `glaccountid`, `distribute_ratio`)
- บัญชีที่ต้องลงศูนย์: `glaccountglaccount.costcenter='Y'` / `profitcenter='Y'`

ใน GL แต่ละใบ: `CostCenterItem`/`ProfitCenterItem` (ศูนย์ที่เอกสารต้นทางระบุ) → `CostCenterGLItem`/`ProfitCenterGLItem` (ยอดต่อบัญชีต่อศูนย์ — ดูหัวข้อ 1.4)

### 9.1 หาโหนดจากค่ามิติ (ใช้ซ้ำหลายที่)
```sql
-- CenterFunction.mapCostcenterHierarchy(view, root, md)
select D.code centerviewcode, B.code costcenterhierarchycode, ifnull(C.code,'') costcentercode
from costcenterhierarchyindexmap A
left join costcenterhierarchycostcenterhierarchy B on A.costcenterhierarchyid=B.id
left join costcentercostcenter C on B.costcenterid=C.id
left join costcenterviewcostcenterview D on A.costcenterviewid=D.id
left join costcenterhierarchycostcenterhierarchy E on A.costcenterhierarchyrootid=E.id
where D.code=:view and E.code=:root
  and A.map_index = concat(A.map_key,'id=', if(A.map_key='department',:departmentid, if(A.map_key='branch',:branchid, if(A.map_key='businesspartner',:bpid,0))))
order by A.costcenterhierarchy_level, B.code limit 1
```
- เลือกโหนด**ระดับตื้นสุด** (`*_level` น้อยสุด) ที่ตรงกับค่ามิติ
- ศูนย์กำไร (`ProfitCenterFunction.mapProfitcenterHierarchy`): `map_key` ∈ `outlet`, `branch`, `saleorganization`, `saleorghierarchy`, `distributionchannel`, `businessplace`; แบบรายวัสดุ (`mapProfitcenterHierarchy_MaterialItem`): `materialgroup`, `division`

### 9.2 กระจายศูนย์ต้นทุนให้เอกสาร AP — `convertToDistributecostcenterItem(md)`
ผู้เรียก: `predefinemapping/F_58_06_02_AssignDistributecostcenterAP.xml`, `F_58_06_04_AssignDistributeprofitcenterGR.xml`, `F_58_06_05_AssignDistributeprofitcenterPV.xml` (ผ่าน `CenterUtilFunction`)
- ต่อ view ทุกตัว (`costcenterviewcostcenterview` join root, เรียงตาม code): หาโหนดด้วย 9.1 จาก `departmentid/departmentCode`, `branchid/branchCode`, `businesspartnerid` ของหัวเอกสาร
  - พบ → แถว `DistributecostcenterItem {costcenterhierarchy1Code=โหนด, costcenterCode, costcenterviewCode, cost_ratio=100}`
  - ไม่พบ → ใช้ root ของ view (`costcenterCode` ของ root อ่านจากฟิลด์ที่ query ไม่ได้ select → เป็น null ตามโค้ด)
- `detailOrderNo` = 100, 200, …

### 9.3 กระจายศูนย์กำไรให้ AR/GI/GR/RV — `convertToDistributeprofitcenterItem(md)`
ผู้เรียก: `F_58_06_02_AssignDistributeprofitcenterAR.xml`, `F_58_06_03_AssignDistributeprofitcenterGI.xml`, `F_58_06_04_AssignDistributeprofitcenterGR.xml`
1. รายการที่วน: AR1–AR7 → `ReferenceItem`; GI/GR/RV → `MaterialItem`
2. มิติ: outlet ของหัว (`OutletCode`) → `outletoutlet` → saleorganization / saleorghierarchy / distributionchannel; branch; GI/GR: `loadProfitMapDataByGIGR` (อ่าน outlet/branch/businessplace/division/materialgroup ของบรรทัดจาก GI/GR และเอกสารต้นทาง) ถ้าหัวไม่มี outlet; RV: ใช้ `branchid` ของบรรทัดถ้ามี; ต่อบรรทัด: `materialgroupid`, `divisionid` จาก `materialmaterial`
3. ต่อ view (`loadProfitcenterviewList` ให้ `map_key` ของ root key):
   - root key ≠ `materialgroup`: หาโหนด 9.1; พบ → แถว `{profitcenterhierarchy1Code, profitcenterCode, profitcenterviewCode, cost_ratio=1, refdetailorderno=0}` ไม่ซ้ำต่อโหนด (RV: ไม่ซ้ำต่อโหนด+`refdetailorderno`); ไม่พบ → root (`cost_ratio=100`, `profit_ratio=100`)
   - root key = `materialgroup`: หาโหนดตามกลุ่มวัสดุ/division → แถวต่อบรรทัดวัสดุ `{…, refdetailorderno = detailOrderNo ของบรรทัด, materialCode, materialgroupCode}`; ไม่พบ → root ต่อบรรทัด

### 9.4 แปลงเป็นรายการใน GL
- `convertToGltxProfitcenterItem(md)` (ผู้เรียก: `F_48_06_01_CreateGltx_GR.xml`, `_02_GI`, `_05_AR`, `_17_GD`, `_21_INC` และ `createGltxAll` สำหรับ AR*/GD*): `DistributeprofitcenterItem` groupBy `profitcenterhierarchy1Code, refitemdetailorderno` → `ProfitCenterItem {refdetailorderno, hierarchyCode, profitcenterviewCode, profitcenterCode}` (**ไม่มีสัดส่วน** — ยอดเต็มต่อศูนย์ตามหัวข้อ 1.4)
- `convertToGltxCostcenterItem(md)` (`CenterFunction`; ผู้เรียก: `F_48_06_03_CreateGltx_AP.xml`, `F_48_06_03_CreateGltx_AP_ReferenceItem.xml`, `F_48_06_Update_Gltx_AfterCreate_CostCenter.xml`, `…_CostCenter_PV.xml`, `QGL_P_001_CreateGL.xml`): `DistributecostcenterItem` groupBy `costcenterhierarchy1Code` × บัญชี distinct ของ GL ที่สร้างแล้วจากเอกสารนี้:
  ```sql
  select distinct F.code from gltxgltx D left join gltxgltxmaterialitem E on D.id=E.gltxid
  inner join glaccountglaccount F on E.glaccountid=F.id
  where D.flow_refdocno=:txNo and F.costcenter='Y' and D.status not in ('success_revert','cancel')
  ```
  → `{hierarchyCode, distribute_ratio = 1.0, costcenterviewCode, costcenterCode, glaccountCode}` (เวอร์ชัน `_new` ใน `fi/ActionList` อ่านบัญชีจาก GL ที่กำลังสร้างแทน DB)
- `convertToGltxProfitcenterItem_ByMaterialGroup(gltxMD)` (ผู้เรียก: `F_48_06_Update_Gltx_AfterCreate_ProfitCenter_By_MaterialGroup.xml`): ต่อ view ที่ GL ยังไม่มีศูนย์ของ view นั้น (`checkExistsProfitView`), ต่อบรรทัด `gltxgltxmaterialitem` ที่บัญชี `profitcenter='Y'`:
  ```sql
  SELECT b.detailorderno, c.code materialcode, d.code materialgroupcode, e.code glaccountcode, b.dramount, b.cramount
  FROM gltxgltx a join gltxgltxmaterialitem b on a.id=b.gltxid join materialmaterial c on b.materialid=c.id
  join materialgroupmaterialgroup d on c.materialgroupid=d.id join glaccountglaccount e on b.glaccountid=e.id and e.profitcenter='Y'
  WHERE a.txno=:gl ORDER BY b.detailorderno
  ```
  → ค้นต้นไม้จาก root ลงไป (`loadProfitcenterhierarchyItemByRoot` → `loadProfitcenterhierarchyItemByParent` ทีละชั้น) หาโหนดที่ `hierarchyValue` (= รหัสกลุ่มวัสดุของโหนดเมื่อ `map_key='materialgroup'`) ตรงกับ `materialgroupCode` ของบรรทัด → แถว `{profitcenterhierarchy1Code, profitcenterCode, profitcenterviewCode, glaccountCode, dramount, cramount}` (ยอดเต็มของบรรทัด); ไม่พบ → root
- `convertToDistributeprofitcenterItem_ByMaterialGroup(arMD, profitView, detailOrderNo)`: เหมือนบนแต่ทำเฉพาะบรรทัด `detailOrderNo` และ view ที่ระบุ (**ไม่มีผู้เรียก**)

### 9.5 คีย์ค่ามิติ (สำหรับหน้าจอ/ตรวจ)
- `convertToCostcenterkeyValue(md)` (ผู้เรียก `F_58_06_01_AssignCostcenterkeyValueAP.xml`):
  ```sql
  select ap.txno, ap.document_categorycode, apref.detailorderno, ap.branchcode, ap.departmentcode, ap.vat_businesspartnercode vendorcode,
         ifnull(vg.code,'') vendorgroupcode, ifnull(mg.code,'') materialgroupcode
  from apap ap join apapmaterialitem apref on ap.id=apref.apid
  left join businesspartnerbusinesspartner bu on ap.vat_businesspartnerid=bu.id left join vendorgroupvendorgroup vg on bu.vendorgroupid=vg.id
  left join departmentdepartment dep on ap.departmentid=dep.id
  left join materialmaterial mat on apref.materialid=mat.id left join materialgroupmaterialgroup mg on mat.materialgroupid=mg.id
  where ap.txno=:txNo
  ```
  → ต่อบรรทัด `{document_categorycode, detailorderno, branchcode, vendorcode, vendorgroupcode, departmentcode, materialgroupcode}` (หัวเอกสารใช้ค่าจาก model ไม่ใช่ DB)
- `convertToProfitcenterkeyValue(md)` (ผู้เรียก `F_58_06_01_AssignProfitcenterkeyValueAR.xml`): จาก `arar` + `ararreferenceitem` + businesspartner/customergroup/outlet/distributionchannel/saleorganization/saleorghierarchy/division/materialgroup → `{document_categorycode, detailorderno, branchcode, salepersoncode, vat_businesspartnercode, customergroupcode, outletcode, distributionchannelcode, saleorganizationcode, saleorghierarchycode, divisioncode, materialgroup}`

### 9.6 เส้นทางโหนด (leaves path) สำหรับรายงานแบบลำดับชั้น
`convertToLeavesPath(md)` (cost; ผู้เรียก `F_58_06_UpdatePathGltxcostcenter.xml`) / `convertToProfitCenterLeavesPath(md)` (profit; `F_58_06_UpdatePathGltxprofitcenter.xml`):
- ต่อบรรทัด `GLAccountItem` ของ GL: เริ่มจาก `costcenterhierarchy1Code` (profit: `profitcenterhierarchy1Code`) ไล่หา parent ด้วย
  ```sql
  SELECT A.code hierarchyCode, A.costcenterhierarchy_parentcode parentCode, E.code costcenterviewCode, F.code costcenterCode
  FROM costcenterhierarchycostcenterhierarchy A, costcenterviewcostcenterview E, costcentercostcenter F
  WHERE A.costcenterviewid=E.id AND A.costcenterid=F.id AND A.code=:code
  ```
  สูงสุด 15 ชั้น
- ผล: `costcenterhierarchy1Code` = โหนดเริ่มต้น, `…2Code` = parent, … ไปจนถึง root (ช่องที่เหลือ = `""`), + `detailOrderNo`
- ข้อควรระวัง: ถ้าหาโหนดไม่พบ `parentCode` จะเป็น null แล้ว `.equals("")` จะ NullPointerException (ไม่ชัดจากโค้ดว่าข้อมูลจริง root มี parentcode เป็น `''` หรือ null)

### 9.7 ศูนย์จากสาขาของเอกสาร (ใช้ใน `fi/ActionList`)
ดูหัวข้อ 1.2 ขั้น 6 (`getProfitCenterRV/QP/PRC/MTR`, `getCostCenterRV/QP/PRC/ASD`) — ทุกตัว: 1 แถวต่อ view ที่ใช้งาน, โหนดที่ map กับ `branchid` (RV-profit map ได้หลายมิติ), ไม่พบ → root

---

## 10. สินทรัพย์และค่าเสื่อมราคา

### 10.1 ตรวจว่าวัสดุเป็นสินทรัพย์ — `checkIsAsset`
```sql
SELECT a.code, d.id assetsclassid, d.code assetsclasscode, ifnull(d.assetnumrange,'') assetnumrange, d.depreciationkeycode
FROM materialmaterial a, materialgroupmaterialgroup b, matgroupasassetmatgroupasasset c, assetsclassassetsclass d
WHERE a.materialgroupid=b.id and b.id=c.materialgroupid and c.assetsclassid=d.id and a.id=:materialID [+ master filter c,d]
```
→ เป็นสินทรัพย์ถ้า `assetsclassid > 0` (กลุ่มวัสดุผูกกับประเภทสินทรัพย์ผ่าน `matgroupasassetmatgroupasasset`)
- `AAFunction.checkIsAsset` (คืน boolean, กรอง `c/d.usagestatus='release' and removestatus=''`); `REDScriptCalculate.checkIsAsset` (คืน Model `{isAsset, assetsclassCode, assetnumrange, depreciationkeyCode}`)

### 10.2 ติดธงสินทรัพย์ในใบรับ/ใบส่ง — `REDScriptCalculate.findAsset_from_inbound($F, MaterialItem)`
keyword `FIND_ASSETFROMINBOUND(`; ผู้เรียก: `predefinemapping/AA_P_006_Update_Inbounddelivery_Is_Asset.xml`, `AA_P_006_Update_Outbounddelivery_Is_Asset.xml`, `F_66_01_02_Update_Inbounddelivery_Is_Asset.xml`
- ต่อบรรทัด: สินทรัพย์ → `is_asset='Y'`, `status_asset=1`; ไม่ใช่ → `is_asset='N'`, `status_asset=0` (คืนทุกบรรทัด; exception → list ว่าง)

### 10.3 สร้างทะเบียนสินทรัพย์จากใบรับ — `AAFunction.createASGbyItem($F, items, genCode)`
ผู้เรียก: `predefinemapping/F_52_01_Create_AssetsGroup_By_Grassets.xml`
- เฉพาะบรรทัดที่เป็นสินทรัพย์ (10.1): clone บรรทัด + `serialno = getAutoGenerateCode($F, genCode, วันนี้)`, `as_name = materialCode`, `is_asset='Y'`, `status_asset=1`, `quantity` เดิม (ไม่แตกตามจำนวน)
- (มี `REDScriptCalculate.splitItem` ที่แตก 1 ชิ้น/บรรทัด แบ่ง `amount`/`netamount_*` ÷ qty และใช้เลข `assetnumrange` — อยู่นอกรายการเมธอดที่กำหนด ไม่ได้ลงรายละเอียด)

### 10.4 ห้ามยกเลิกใบรับสินทรัพย์ที่คิดค่าเสื่อมแล้ว — `AAFunction.checkUndoASP(sourceMD)`
ผู้เรียก: `predefineaction/FT_66_01_01_Create_Grassets_From_IB_Undo.xml`
- ต่อบรรทัด `MaterialItem` (`serialno` = รหัสสินทรัพย์): `select count(b.ASSETSID) from assetsassets a left join assetsassetsdepreciationitem b on a.id=b.assetsid where a.code=:serialno` → ถ้า > 0 คืน false (มีประวัติค่าเสื่อมแล้ว ห้าม undo); ไม่งั้น true (exception → คืนค่าที่สะสมอยู่)

### 10.5 วันสิ้นสุดการคิดค่าเสื่อม — `findEndDateCal(startcalDate, lifeYears)`
keyword `FIND_ENDDATE_DEPRECIATION(` → `REDScriptCalculate.findEndDateCal`; ผู้เรียก: `predefinemapping/AA_P_001_Update_Assets_Lifttime.xml`, `F_52_02_Update_Assets_Lifetime.xml` (`FIND_ENDDATE_DEPRECIATION($P.startcal_date, DepreciationareaFacade(depreciationareaCode).life_time)` → `endcal_date`)
- `endcal_date = startcal_date + life_time ปี − 1 วัน` (เช่น 2024-03-15 + 5 ปี → 2029-03-14)
- `AAFunction.findEndDateCal` ทำแบบเดียวกันด้วย `java.sql.Date` deprecated API + `MyDate.dateDel(…,1)`

### 10.6 จำนวนวันในเดือน — `dayOfmonth(month, year)`
- 31 วัน: 1,3,5,7,8,10,12; 30 วัน: 4,6,9,11; ก.พ.: 29 เมื่อ `year%4==0 && year%400==0 && year%100!=0` ซึ่ง**เป็นไปไม่ได้** → ก.พ. = 28 วันเสมอ (บั๊ก; ระบบใหม่ใช้ปฏิทินมาตรฐาน)

### 10.7 คำนวณค่าเสื่อมรายเดือนตามตาราง — `REDScriptCalculate.calculateDepreciation($F, year, month, price_assets, salvage_value, depreciationCode, startcalDate, assetsdepreciationItem)`
keyword `CAL_DEPRECIATION(` → `calculateDepreciation($F, …)`; **ไม่พบการเรียกใช้จริงใน workflow** (คำว่า CAL_DEPRECIATION อยู่แค่ใน `<description>` ของ `predefinemapping/AA_P_001_Update_Assets_DepreciationItem.xml` ซึ่ง mapping จริงคัดลอก `DepreciationAssetItem` ที่คำนวณมาแล้ว) — ตรวจเพิ่มแล้ว: EJB `DepreciationrunFacadeEJB` เป็น CRUD ล้วน ไม่คำนวณ ดู 10.9

อัลกอริทึม (เป็นสเปกอ้างอิง):
1. ตาราง % ต่องวด: `DepreciationareaFacade(depreciationCode).spreadsheetsItem` — แถวที่ i = งวดที่ i มี `formula` และ `formula2` (สตริงนิพจน์ BeanShell ประเมินแบบไม่มีตัวแปร) → สัดส่วนงวด = `formula / formula2`; `last_terms` = จำนวนแถว
2. `month_terms = (year×12+month) − (startYear×12+startMonth) + 1` (งวดที่เท่าไรนับจากเดือนเริ่ม)
3. คำนวณเมื่อ `จำนวนแถวค่าเสื่อมที่มีอยู่ <= last_terms` และยังไม่มีแถวของ (year, month) (`checkIscalculateDepreciation`) และ `price_assets > 1`
4. งวดแรก (`month_terms==1`): `(price − salvage) × formula/formula2 × datebuy / วันในเดือนเริ่ม` โดย `datebuy = วันสุดท้ายของเดือน − วันที่เริ่ม` (ถ้า 0 → 1) — **ไม่นับวันเริ่ม** (เริ่ม 1 มี.ค. ได้ 30/31)
5. งวดกลาง (`1 < month_terms < last_terms`): `(price − salvage) × formula/formula2`
6. งวดสุดท้าย (`month_terms == last_terms`): ค่าเท่างวดกลาง **และ** เพิ่มอีก 1 แถวของเดือนถัดไป = `price − salvage − (Σ depreciation เดิม + งวดนี้)` (เก็บเศษ/ส่วนที่ขาดจากงวดแรกที่คิดไม่เต็มเดือน)
7. งวดเกิน `last_terms` → ไม่คืนอะไร
- คืน list `{month, year, depreciation_value}`; `sumDepreciationItem` = Σ ฟิลด์ `depreciation` ของแถวเดิม
- ไม่มีการปัดเศษในฟังก์ชัน

### 10.8 ค่าเสื่อมเส้นตรงตามวัน (ตัดจำหน่าย) — `AAFunction.GI_Assets_DepreciationRun(txNo, issue_date)` + `F_67_02_CalculateDepreciation_StraightLine`
ไม่มีผู้เรียกภายนอก และ **SQL มี syntax error** (`… as end_depre_date , from giassetsgiassets …` มีจุลภาคก่อน `from`) → exception ถูกกลืน → คืน list ว่างเสมอ; อีกทั้งอ่านคอลัมน์ที่ไม่ได้ select (`code`, `lifetime_depreciation`, `price_depreciation`, `cal_fromdate` …) → ถือเป็นโค้ดค้าง
เจตนาที่อ่านได้:
- สินทรัพย์ในใบตัดจำหน่าย `giassetsgiassets` → `giassetsgiassetsassetitem` → `assetsassets` ที่ `book_value > salvage_value`, `assets_status='inuse'`, `depreciation_status<>'N'`
- คิดจากวันถัดจากงวดค่าเสื่อมล่าสุด (`DATE_ADD(<ปี-เดือนล่าสุดใน assetsassetsdepreciationitem>-01, INTERVAL 1 MONTH)` หรือ `startcal_date` ถ้าไม่เคยคิด) ถึง `issue_date − 1 วัน` (หรือ `endcal_date` ถ้าเลยอายุ)
- สูตรเส้นตรงตามวัน: `amount = price_depreciation × วัน / lifetime` (หน่วยของ `lifetime` ไม่ชัดจากโค้ด — สูตรสอดคล้องเมื่อเป็นจำนวนวัน); ถ้า `price − acc < amount` หรือ `price − acc − amount < 1` → `amount = price − acc` (เก็บเศษให้หมด); `book_value = book_value − amount`

### 10.9 ใบคำนวณค่าเสื่อม ASD (`Depreciationrun`) — ยอดมาจากไหนจริง (ตรวจเพิ่มโดยผู้รวบรวม)
- BP `GEN_AS_009_depreciationrun` (ตัวที่ใช้): ขั้น 1 สร้าง และขั้นแก้ไข 4/6/8 รัน action `FT_67_Update_Asset` → mapping `F_67_01_01_Update_AssetsItem` **คำนวณ `DepreciationAssetItem` ใหม่ทั้งตาราง** ด้วย `CoreFunction.F_67_01_DepreciationRun(txNo, from_fiscalyears, from_period)` (หัวเอกสารเลือกปี/งวด + บัญชี GL ใน `DrepreciationGLItem`) แล้ว `F_68_Update_Asset`; ส่วนหัว `depreciation_amount`/`book_value` = ผลรวมแถว (JS บนหน้าจอ)
- BP `GEN_AS_009` (รุ่นเก่า): `newFrom` ผ่าน `GEN_AS_INITIAL_DEPRECIATIONRUN` ซึ่งคัดลอกแถวจากหน้าจอเฉยๆ ไม่คำนวณ
- ขั้นยืนยัน 3/5/7/9: `FT_67_01_01_Update_Asset_Depreciation` จัดกลุ่มแถวตาม `assetsCode` (เฉพาะ `depreciation_amount > 0`) → อัปเดตทะเบียนสินทรัพย์ผ่าน `F_67_01_02_Update_AssetDepreciation` (แถวค่าเสื่อมรายงวด) และ `F_67_01_03_Update_AssetDepreciation_Summary` (ยอดสะสม/มูลค่าตามบัญชี) + สร้าง GL `FT_48_06_21_CreateGltx_ASD`
- UAT มีใบ ASD 1 ใบ และ `DepreciationAssetItem` 0 แถว จึงยืนยันผลจากข้อมูลไม่ได้ (อ่านจากโค้ดเท่านั้น)
- อัลกอริทึม `F_67_01_DepreciationRun` (รายละเอียดซ้ำกับ `CORE-pricing-promotion.md` หัวข้อ 12):
  - งวด = เดือน `processmonth` ปี `processyear`: `period_from` = วันที่ 1 ของเดือน, `period_to` = วันสุดท้ายของเดือน (คำนวณผ่าน `setDateAsset` + `getDate_endofmonth`; ส่ง `processmonth − 1` เข้าไปเพราะ `Date(year−1900, month, 1)` นับเดือนจาก 0)
  - สินทรัพย์ที่คิด: จาก `DepreciationrunDepreciationrun` (txNo นี้) → `…drepreciationglitem.glaccountcode` → `assetsclassassetsclass.glaccountcode` → `assetsassets` ของกลุ่มนั้น ที่ `depreciation_status='Y'`, ยังไม่มีแถว `assetsassetsdepreciationitem` ของ (ปี, เดือน) นี้ และช่วงคิดค่าเสื่อม `[startcal_date, endcal_date]` ซ้อนกับงวด
  - `cal_from = max(startcal_date, period_from)`, `cal_to = min(endcal_date, period_to)`, `วัน = DATEDIFF(cal_to, cal_from) + 1` (นับวันแรกด้วย)
  - `amount = F_67_02_CalculateDepreciation_StraightLine(price_depreciation, acc_depreciation, lifetime_depreciation, วัน)` (สูตรเดียวกับ 10.8), `book_value = book_value − amount`
  - คืนแถว `{from_date, to_date, depreciation_amount, book_value, status='1', assetsCode/Name, assetsclassCode/Name, flow_refdoctype, flow_refodcno(สะกดผิดในโค้ด)=txNo}`; error ถูกกลืน → คืนว่าง
- ข้อเสนอสำหรับระบบใหม่: ให้ระบบคำนวณยอดในใบ ASD เอง (ตามวิธีของกลุ่มสินทรัพย์ `assetsclass.depreciationmethodcode` — 10.7 ตารางสัดส่วน หรือ 10.9 เส้นตรงตามวัน) แล้วให้ผู้ใช้แก้ได้ก่อนยืนยัน และกำหนดหน่วยของ `lifetime_depreciation` ให้ชัด (วัน/เดือน/ปี)

## 11. เปลี่ยนสถานะเอกสารแม่/ลูกตามผลทางบัญชี (`FIFunction.changeStateParent*` ฯลฯ)

ไม่ใช่การคำนวณเงิน แต่เป็นกฎธุรกิจที่ต้องมีในระบบใหม่ — ทุกตัวเรียก `WFControllerFacade.changeStateWFDIList` (เปลี่ยน state ของเอกสารใน workflow) และ `synchronized` ระดับ class

| ฟังก์ชัน (ผู้เรียก) | เงื่อนไข | เอกสารที่ถูกเปลี่ยน → state ใหม่ |
|---|---|---|
| `changeStateParentAP1` (`GEN_FI_001_AP1.xml`) | AP1 status = `active1` | `doccontroldoccontrol` ที่ `flow_refdocno` = AP (ไม่ cancel) → `active1` |
| `changeStateParentAP3` / `AP7` (`GEN_FI_001_AP3/AP7.xml`) | AP status = `active` | doccontrol → `active1` |
| `changeStateParentAP5` (`GEN_FI_001_AP5.xml`) | AP5 status = `active1` | doccontrol → `active1` |
| `changeStateParentAR1` (`GEN_FI_FTM_003_AR_CREATE_STX_byAR1.xml`) | AR1 = `active1` | doccontrol ของ AR → `active1` |
| `changeStateParentAR3` (`GEN_FI_005_AR3.xml`) | AR3 = `active` **และ `vat_type=0`** | doccontrol → `active1` |
| `changeStateParentAR5` (`GEN_FI_005_AR5.xml`) | status = `active` | doccontrol ที่ผูกกับ **`apap`** เลขเดียวกัน (โค้ด query ตาราง AP — น่าจะผิดตาราง) → `active1` |
| `changeStateParentAR7` (`GEN_FI_005_AR7.xml`) | status = `active` | ถ้า `internal_refdoctype` ขึ้นต้น `NTG:` → `ggwnettingtradeggwnettingtrade` (status `wait_ar`, txno = internal_refdoctype) → `success_ar`; ไม่งั้น doccontrol → `active1` |
| `changeStateParentSO` (`GEN_SD_001.xml`, `API_SD_002_UpdateDC.xml`) | SO status ∈ `active1..active5` | doccontrol ที่ `PARENT_REFDOCNO` = SO → `wait3` ถ้า `SO.refdocno` ขึ้นต้น `LD:` ไม่งั้น `new1` |
| `changeStateParentPO` (`GEN_PC_003.xml`) | PO status ∈ `active1..active5` | doccontrol ที่ `PARENT_REFDOCNO` = PO → `new1` |
| `changeStateParentSTX` (`GEN_FI_008_Sales_TaxInvoice.xml`) | STX ∈ `active`,`activeS`,`success` | doccontrol ของ AR ที่ STX อ้าง → `active1` |
| `changeStateParentGI` (`TRADE_MM_001_GI.xml`, `changestate_for_GI_success.xml`) | `wait`: doccontrol `active2` ที่ parent เดียวกัน → `active3`; `success` + `GI-33`: WIP `active1` (flow_refdocno) → `success_gi1`; `success` + `GI-34`: WIP `activeA` (parent_refdocno) → `success_gi2`, WIP `activeMGIGR` (flow_refdocno) → `success_gi3`; `wait_gi`: `ggwsellstockggwsellstock` `wait_gi` → `active`; `wait_OB`: sellstock ผ่าน OB `wait_OB` → `active1` | |
| `changeStateParentGR` (`changestate_for_GR_success.xml`) | `success` + `GR-33`: WIP `active2` → `success_gr1`; `GR-35`: doccontrol `success` (flow_refdocno เดียวกัน) → `active2`, WIP `active3` → `success_gr2`; `wait_IB`: sellstock (ผ่าน IB parent) → `success_IB` | |
| `finishUpdateAR_Flow_AR5($F, arTxNo)` (`GEN_FI_005_AR5.xml`) | หา STX ที่ `flow_refdocno` = AR (ไม่ cancel) | มี → STX ทั้งหมด → `new`; ไม่มี → `finishUpdateCheckStatusAR` |
| `finishUpdateAR5_Flow_STX` (`GEN_FI_STX_ChangeState_AR5.xml`) → `finishUpdateCheckStatusAR(txno)` | — | `update arar set check_status=1 where txno=…` |
| `checkStatusAR_1(txno)` (condition ใน `businessprocess/API_SD_006_OB5.xml`) | — | true ถ้า `arar.check_status='1'` (AR5 ที่ผูกกับ OB5 ประมวลผลเสร็จแล้ว) |

---

## 12. ภาคผนวก

### 12.1 system parameter (`systemparametersystemparameter`, code `GLOBAL`) ที่โค้ดในไฟล์นี้อ่าน
| KEY | ใช้ที่ | ความหมาย |
|---|---|---|
| `POST_GLTX_ALL_DOC` | 1.1 | `Y` = เปิดสร้าง GL อัตโนมัติ |
| `GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE` | 1.1 | รายการ movement ที่ไม่สร้าง GL รูปแบบ `(MOV)(MOV)…` |
| `GEN_FI_CREATE_ALL_GLTX` | 1.2 ขั้น 9 | `Y` = สร้าง GL แม้ไม่มีบรรทัด |
| `POST_APSUBLEDGER_ALL_DOC` (อ่านใน XML ผ่าน `$VG`) | 5 | `Y` = สร้าง APU/APSU |
| `CONSIGNMENTGOLD_MATERIAL_REVENUE` | 3.7 | รหัสวัสดุรายได้ส่วนเกินขายฝากทอง |
| `PERIODEND_CHECK_ASSET`, `PERIODEND_CHECK_INVENTORY`, `PERIODEND_CHECK_INVENTORY_STOCKSTATUS`, `PERIODEND_CHECK_INVENTORY_GLACCOUNT`, `PERIODEND_CHECK_ARSUBLEDGER`, `PERIODEND_CHECK_APSUBLEDGER`, `PERIODEND_CHECK_SPECIALLEDGER`, `PERIODEND_CHECK_COSTCENTER`, `PERIODEND_CHECK_PROFITCENTER` | 7.1 | เปิดการตรวจก่อนปิดงวด |
| `CALCULATE_COST` | 7.1, 7.2 | `COMPANY` = ต้นทุนระดับบริษัท (`macostcompany…`) ไม่งั้นระดับคลัง (`macost…`) |
| `GEN_PC_002_PrItem_CHECK_BUDGET`, `GEN_PC_002_PrItem_Amount1_A`, `…Amount2_A` (อ่านใน XML) | 8.4 | tolerance ตรวจงบ / เกณฑ์ยอดอนุมัติ PR |

### 12.2 รหัส item category / ค่าพิเศษที่ฝังในโค้ด
| ค่า | ความหมายตามการใช้ |
|---|---|
| `IC_000` | กฎ default ของวัสดุ/ล้างหนี้ |
| `IC_001` | รายการวัสดุ/บริการทั่วไป |
| `IC_015` / `IC_016` | มัดจำใน AP / AR |
| `IC_017` | ใบกำกับภาษีใน PV/RV (`taxinvoice_type` = `service` / `deposit`) |
| `IC_021` | ใบลดหนี้ใน PV/RV |
| `IC_025` / `IC_026` | ล้างหนี้ AR (CAR) / AP (CAP) |
| `IC_029` / `IC_030` | จ่าย/รับล่วงหน้าใน PV / RV |
| `IC_039` | หักกลบ AR/AP (netting) |
| `SMT00` / `SMG00` | ประเภท/กลุ่มวัสดุ "ทุกตัว" (wildcard ใน config) |
| `AP-15` | movement AP มัดจำ (ใช้กับ InvoiceItem `deposit`) |
| `AP-03` | movement AP ที่ไม่ต้องรอใบกำกับ (4.2) |
| `AR-13`,`AR-14`,`AR-21` | ลดหนี้ที่มีการคืนจำนวน (3.3) |
| `STX-04`,`STX-06` / `PTX-04`,`PTX-06` | ใบกำกับประเภทลดหนี้ → กลับเครื่องหมายในรายงานภาษี |
| `ATX-01` | ATX ปรับปรุงภาษีซื้อ (อื่น = ภาษีขาย) |
| `GL-01` / `DT-GL-01` | movement / document category ของ GL อัตโนมัติ |
| `SA4-62` | หน่วยนับของบรรทัดรายได้ขายฝาก |

### 12.3 สรุปจุดที่โค้ดเดิมดูผิด/ไม่สอดคล้อง (ควรตัดสินใจใหม่ ไม่ควรลอก)
1. `createGltxAll`: บรรทัดหัวเอกสาร `doc_*` ไม่คูณอัตราแลกเปลี่ยน แต่บรรทัดรายการคูณ (1.2)
2. `createGltxAll`: กฎ ARAPNetting วนชุดกฎ prepaid (1.2 ตาราง)
3. `setProfitCenterGLItem_new`/`setCostCenterGLItem_new`: ไม่แบ่งยอดตามสัดส่วน, groupBy ไม่มีผล (1.4)
4. `setXxxCenterGLItem_default`: ไม่ทำงาน (1.4)
5. `setCostCenterGLItem_new_userdefine`: อ่านฟิลด์ `dramount` ที่ไม่มี → ยอด 0 (1.4)
6. OTX/ITX: query หาหัวรายงานไม่มี GROUP BY (2.0); `GEN_FI_Create_ITX_BY_ATX_delete` ใช้ ATX-02 แทน ATX-01 (2.5); `_delete_fromAP` ลบด้วยเลขผิด (2.4)
7. `UpdateARNettingAll`: อัปเดต `ararinvoiceitem` เฉพาะบรรทัดสุดท้าย (4.1)
8. `changeStateParentAR5` query ตาราง `apap` (11)
9. `F14_01_01_checkLockPeroid` (Core) คืน true เสมอ; Core/AC ให้ผลต่างกันเมื่อไม่พบงวด (6.2)
10. `F14_03` ข้อค่าเสื่อมไม่มีผล; `F14_04` ไม่ผ่านเสมอ (7.1); `getPeriodEndReconcilationInfo` ใช้ flag assets กับทุกเรื่อง (7.2)
11. งบประมาณ: `opencr` ไม่ถูก sum; by-model คืน −1 เสมอ และ workflow ส่ง amount field `"-"` (8.2, 8.4)
12. `dayOfmonth` ก.พ. 28 วันเสมอ (10.6); `GI_Assets_DepreciationRun` SQL พัง (10.8)

### 12.4 เมธอดที่ไม่มีผู้เรียก / dead code (ในขอบเขตไฟล์ที่กำหนด)
ตรวจด้วยการค้นชื่อเมธอด/keyword ใน workflow XML ทั้งหมด (ไม่นับ `predefinestringlist/`) และใน Java ที่ decompile — **ไม่ได้ตรวจ JSP หรือ expression ที่เก็บในฐานข้อมูล** จึงอาจมีผู้เรียกจากที่อื่น
- `fi/ConditionList.checkCreateGLTX` (รุ่นเก่าของ 1.1 มี preview SQL จาก `grgr`/`gigi` และกิ่ง AP query `gigi` ผิดตาราง)
- `ACFunction`: ทั้ง class (`F14_01_checkLockPostingPeroid`, `F14_01_01_checkLockPeroid`, `F14_02_getPostingPeroid`, `getSystemParameter`, `getPeriodendConfig`, `getPeriodendConfigParameter`, `getPeriodEndReconcilationInfo`) — มีสำเนาที่ใช้จริงใน `CoreFunction` ยกเว้น reconciliation
- ~~`CoreFunction.F14_03` … `F14_09`~~ และ ~~`F14_01_checkLockPostingPeroid`~~ — **ไม่ใช่โค้ดตาย** (ตรวจเพิ่ม: เรียกจาก JSP หน้าปิดงวด/API/อัปโหลด/POS ดู 6.2, 7.1)
- `CoreFunction.F11_01_getBudgetLimit`, `F11_02_getBudgetUse`, `F11_03_checkBudgetBalance` (มีแค่ผ่าน by-model)
- `FIFunction.GEN_FI_Create_ITX_BY_PTX_delete_fromAP`
- `MonthEndFunction` ทั้ง class
- `CenterFunction`: `createCostCenterGLDefault`, `createProfitCenterGLDefault`, `loadglaccountCostcenter`, `loadglaccountProfitcenter`, `getGLAccountListByCostcenterhierarchy`, `convertToHierarchyGlaccountRatioItem` (+ `splitToHierarchyGlaccountItem`, `loadHierarchyDetailItem`, `loadLeavesPath`, `keepLeavesPath` — คำนวณสัดส่วนสะสมตามเส้นทาง `ratio = Π(distribute_ratio/100)`), `setCostcenterkeyValue`, `setCostcenterValue` (+ `loadChildList`, `keepChild`), `loadAllLeaves`/`keepAllLeaves`, `loadCenterDetailRatio`
- `ProfitCenterFunction`: `__convertToHierarchyGlaccountRatioItem` (+ `__splitToHierarchyGlaccountItem`, `__loadHierarchyDetailItem`), `setProfitcenterkeyValue`, `convertToDistributeprofitcenterItem_ByMaterialGroup`, `loadAllLeaves`
- `AAFunction.GI_Assets_DepreciationRun`, `F_67_02_CalculateDepreciation_StraightLine` (เรียกจากกันเองเท่านั้น)
- `REDScriptCalculate.calculateDepreciation` (+ `sumDepreciationItem`, `checkIscalculateDepreciation`) — keyword `CAL_DEPRECIATION` ไม่ถูกใช้จริง
- `fi/ActionList.setSubLedgerItem` (คืน list ว่าง), `setProfitCenterGLItem_default`, `setCostCenterGLItem_default` (ไม่ทำงาน), `checkCreateGLTX` preview

### 12.5 เมธอดในขอบเขตที่ข้าม (ไม่ใช่ตรรกะธุรกิจ)
- `querydata`, `_getPoolDBConnection`, `closeStatement`, `closeConnection`, `getPoolDBConnection` (ทุก class) — โครง JDBC
- `FIFunction.updateModel`, `changeState`, `changeStateWFDIList` — wrapper เรียก facade
- `CenterUtilFunction.*` — wrapper สร้าง `CenterFunction`/`ProfitCenterFunction` แล้วส่งต่อ (อธิบายรวมในหัวข้อ 9)
- `CenterFunction`/`ProfitCenterFunction`: `findParent*Hierarchy`, `getHierarchyValue`, `getDepartmentID`, `getBranchID`, `loadRootHierarchyBy*View`, `load*viewList`, `loadOutletInfo`, `loadBranchInfo`, `getMaterialInfo`, `loadProfitMapDataByGIGR`, `loadProfitcenterhierarchyItemByRoot/ByParent`, `checkExistsProfitView`, `loadGltxMaterialItemWithProfit` — lookup ช่วย (สรุป SQL สำคัญไว้ใน 9)
- `AAFunction` ส่วนทั่วไป (`getKeyList`, `getModelListByModel`, `getFlowCount`, `getCurrentFlowCount`, `getAvg`, `getAvg2`, `getLookup`, `getAutoIncrement`, `toReferenceKey(S)`, `parse`, `getJavaIF`, `getcurrent*`, `getAutoGenerateCode`, `gen*Code`, `getEmptyItem`, `changeStringListToArrayList`, `getSum`, `getValueListByModels`, `stringToModels`, `getQueryData`, `concat_by_separate`, `isCanAccess`) — สำเนา utility ของ `REDScriptCalculate` ไม่ใช่ FI
- `MonthEndFunction` ส่วนจับเวลา/log
- `CoreFunction` นอก `F11_*`/`F14_*` (นอกขอบเขต ยกเว้นที่อ้างถึง: `getSystemParameter`, `generalProrateFIFO`, `monthEndProcess`)
