# mapping GEN_GGW_P_CMG_Special_001_UpdateTraderPartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_P_CMG_Special_001_UpdateTraderPartner.xml`

- จาก `-` → `Traderpartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Traderpartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| creditlimit_buy | `$M.getString("currencyCode").equals("THB")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit_buy") + $M.getDouble("special_buy") + $M.getDouble("special_buy_965") + $M.getDouble("special_buy_999")):($P.getDouble("creditlimit_buy") - $M.getDouble("special_buy") - $M.getDouble("special_buy_965") - $M.getDouble("special_buy_999"))):($P.getDouble("creditlimit_buy"))` |  |  |
| creditlimit_sell | `$M.getString("currencyCode").equals("THB")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit_sell") + $M.getDouble("special_sell") + $M.getDouble("special_sell_965") + $M.getDouble("special_sell_999")):($P.getDouble("creditlimit_sell") - $M.getDouble("special_sell") - $M.getDouble("special_sell_965") - $M.getDouble("special_sell_999"))):($P.getDouble("creditlimit_sell"))` |  |  |
| creditlimit965_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit965_buy") + $M.getDouble("special_buy_965")):($P.getDouble("creditlimit965_buy") - $M.getDouble("special_buy_965"))):($P.getDouble("creditlimit965_buy"))` |  |  |
| creditlimit965_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit965_sell") + $M.getDouble("special_sell_965")):($P.getDouble("creditlimit965_sell") - $M.getDouble("special_sell_965"))):($P.getDouble("creditlimit965_sell"))` |  |  |
| creditlimit999_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit999_buy") + $M.getDouble("special_buy_999")):($P.getDouble("creditlimit999_buy") - $M.getDouble("special_buy_999"))):($P.getDouble("creditlimit999_buy"))` |  |  |
| creditlimit999_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit999_sell") + $M.getDouble("special_sell_999")):($P.getDouble("creditlimit999_sell") - $M.getDouble("special_sell_999"))):($P.getDouble("creditlimit999_sell"))` |  |  |
| creditlimit_buy_usd | `$M.getString("margintype").equals("cash")?($M.getString("currencyCode").equals("USD")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit_buy_usd") + $M.getDouble("special_buy")):($P.getDouble("creditlimit_buy_usd") - $M.getDouble("special_buy"))):($P.getDouble("creditlimit_buy_usd"))):($P.getDouble("creditlimit_buy_usd"))` |  |  |
| creditlimit_sell_usd | `$M.getString("margintype").equals("cash")?($M.getString("currencyCode").equals("USD")?($M.getString("movementtypeCode").equals("CMGS-01")?($P.getDouble("creditlimit_sell_usd") + $M.getDouble("special_sell")):($P.getDouble("creditlimit_sell_usd") - $M.getDouble("special_sell"))):($P.getDouble("creditlimit_sell_usd"))):($P.getDouble("creditlimit_sell_usd"))` |  |  |

- **ตารางลูก `GoldPaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GoldMarginItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GoldAvairableItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GoldAvairableItem** — refMasterField=TRADERPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**GoldMarginItem** — refMasterField=TRADERPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**GoldPaidItem** — refMasterField=TRADERPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
