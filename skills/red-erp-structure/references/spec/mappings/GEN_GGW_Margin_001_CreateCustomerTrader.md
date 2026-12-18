# mapping GEN_GGW_Margin_001_CreateCustomerTrader

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_Margin_001_CreateCustomerTrader.xml`

- จาก `-` → `Traderpartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Traderpartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getString("businesspartnerCode")` |  |  |
| name | `$M.getString("businesspartnerName")` |  |  |
| usagestatus | `"release"` |  |  |
| ggwcustomerid | `$M.getInt("ggwcustomerid")` |  |  |
| creditlimit_buy | `$M.getString("currencyCode").equals("THB")?($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_buy"):$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($P.getDouble("creditlimit_buy"))` |  |  |
| creditlimit_sell | `$M.getString("currencyCode").equals("THB")?($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_sell"):$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($P.getDouble("creditlimit_sell"))` |  |  |
| creditlimit965_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?(($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_buy_965"):$M.getDouble("margingold_amount"))):($P.getDouble("creditlimit965_buy"))` |  |  |
| creditlimit965_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?(($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_sell_965"):$M.getDouble("margingold_amount"))):($P.getDouble("creditlimit965_sell"))` |  |  |
| creditlimit999_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?(($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_buy_999"):$M.getDouble("margingold_amount"))):($P.getDouble("creditlimit999_buy"))` |  |  |
| creditlimit999_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?(($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_sell_999"):$M.getDouble("margingold_amount"))):($P.getDouble("creditlimit999_sell"))` |  |  |
| creditterm_buy | `$M.getInt("creditterm_buy")` |  |  |
| creditterm_sell | `$M.getInt("creditterm_sell")` |  |  |
| default_interest_rate | `$M.getDouble("default_interest_rate")` |  |  |
| margin_amount | `$M.getString("currencyCode").equals("THB")?($M.getBoolean("iscustomer")?($M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($M.getDouble("margin_withdraw_amount")+$M.getDouble("margin_deposit_amount"))):($P.getDouble("margin_amount"))` |  |  |
| margin_amount_usd | `$M.getString("currencyCode").equals("USD")?($M.getBoolean("iscustomer")?($M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($M.getDouble("margin_withdraw_amount")+$M.getDouble("margin_deposit_amount"))):($P.getDouble("margin_amount_usd"))` |  |  |
| creditlimit_buy_usd | `$M.getString("currencyCode").equals("USD")?($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_buy"):$M.getDouble("margin_amount")):($P.getDouble("creditlimit_buy_usd"))` |  |  |
| creditlimit_sell_usd | `$M.getString("currencyCode").equals("USD")?($M.getString("movementtypeCode").equals("CMG-04")?$M.getDouble("marketprice_sell"):$M.getDouble("margin_amount")):($P.getDouble("creditlimit_sell_usd"))` |  |  |
| collateral_per_baht | `$M.getDouble("collateral_per_baht")` |  |  |
| margintype | `$M.getString("margintype")` |  |  |
| goldtype | `$M.getString("goldtype")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |

- **ตารางลูก `GoldPaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GoldMarginItem`** ← แถวต้นทาง = `$M.{"GrItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| goldtype | `$ITEM.{"goldtype"}` |  |  |
| quantity | `$ITEM.{"gold_qty"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |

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
