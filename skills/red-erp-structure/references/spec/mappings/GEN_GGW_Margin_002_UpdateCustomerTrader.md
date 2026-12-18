# mapping GEN_GGW_Margin_002_UpdateCustomerTrader

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_Margin_002_UpdateCustomerTrader.xml`

- จาก `-` → `Traderpartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Traderpartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| creditlimit_buy | `$M.getString("currencyCode").equals("THB")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit_buy")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit_buy")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit_buy")))):($P.getDouble("creditlimit_buy"))` |  |  |
| creditlimit_sell | `$M.getString("currencyCode").equals("THB")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit_sell")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit_sell")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit_sell")))):($P.getDouble("creditlimit_sell"))` |  |  |
| creditlimit965_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit965_buy")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit965_buy")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit965_buy")))):($P.getDouble("creditlimit965_buy"))` |  |  |
| creditlimit965_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("965")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit965_sell")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit965_sell")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit965_sell")))):($P.getDouble("creditlimit965_sell"))` |  |  |
| creditlimit999_buy | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit999_buy")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit999_buy")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit999_buy")))):($P.getDouble("creditlimit999_buy"))` |  |  |
| creditlimit999_sell | `$M.getString("margintype").equals("gold") && $M.getString("goldtype").equals("9999")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit999_sell")+$M.getDouble("margin_amount")+$M.getDouble("margingold_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit999_sell")-$M.getDouble("margin_amount")-$M.getDouble("margingold_amount")):($P.getDouble("creditlimit999_sell")))):($P.getDouble("creditlimit999_sell"))` |  |  |
| creditterm_buy | `$M.getString("margin_cust_type").equals("open")?$M.getInt("creditterm_buy"):$P.getInt("creditterm_buy")` |  |  |
| creditterm_sell | `$M.getString("margin_cust_type").equals("open")?$M.getInt("creditterm_sell"):$P.getInt("creditterm_sell")` |  |  |
| default_interest_rate | `$P.getInt("default_interest_rate")>0?($P.getInt("default_interest_rate")):($M.getString("margin_cust_type").equals("open")?$M.getInt("default_interest_rate"):$P.getInt("default_interest_rate"))` |  |  |
| margin_amount | `$M.getString("currencyCode").equals("THB") \|\| ($M.getString("currencyCode").equals("USD") && (QUERYDATA("select a.txno from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermarginrvitem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' group by b.amount_currencyCode having b.amount_currencyCode='THB' union select a.txno from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermarginpvitem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' group by b.amount_currencyCode having b.amount_currencyCode='THB' ","").size()!=0)) ?($M.getBoolean("iscustomer")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("margin_amount")+$M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("margin_amount")-$M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($P.getDouble("margin_amount")))):(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("margin_amount")+$M.getDouble("margin_withdraw_amount")-$M.getDouble("margin_deposit_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("margin_amount")-$M.getDouble("margin_deposit_amount")+$M.getDouble("margin_withdraw_amount")):($P.getDouble("margin_amount"))))):($P.getDouble("margin_amount"))` |  |  |
| margin_amount_usd | `($M.getString("currencyCode").equals("USD") && (QUERYDATA("select a.txno from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermarginrvitem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' group by b.amount_currencyCode having b.amount_currencyCode='THB' union select a.txno from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermarginpvitem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' group by b.amount_currencyCode having b.amount_currencyCode='THB' ","").size()==0)) ?($M.getBoolean("iscustomer")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("margin_amount_usd")+$M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("margin_amount_usd")-$M.getDouble("margin_deposit_amount")-$M.getDouble("margin_withdraw_amount")):($P.getDouble("margin_amount_usd")))):(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("margin_amount_usd")+$M.getDouble("margin_withdraw_amount")-$M.getDouble("margin_deposit_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("margin_amount_usd")-$M.getDouble("margin_deposit_amount")+$M.getDouble("margin_withdraw_amount")):($P.getDouble("margin_amount_usd"))))):($P.getDouble("margin_amount_usd"))` |  |  |
| creditlimit_buy_usd | `$M.getString("currencyCode").equals("USD")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit_buy_usd")+$M.getDouble("margin_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit_buy_usd")-$M.getDouble("margin_amount")):($P.getDouble("creditlimit_buy_usd")))):($P.getDouble("creditlimit_buy_usd"))` |  |  |
| creditlimit_sell_usd | `$M.getString("currencyCode").equals("USD")?(($M.getString("margin_cust_type").equals("open") \|\| $M.getString("margin_cust_type").equals("deposit"))?($P.getDouble("creditlimit_sell_usd")+$M.getDouble("margin_amount")):($M.getString("margin_cust_type").equals("withdraw")?($P.getDouble("creditlimit_sell_usd")-$M.getDouble("margin_amount")):($P.getDouble("creditlimit_sell_usd")))):($P.getDouble("creditlimit_sell_usd"))` |  |  |

- **ตารางลูก `GoldPaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GoldMarginItem`** ← แถวต้นทาง = `red.plugin.core.KYCCorporation.MarginUpdateGoldTraderPartner( $P.getProperty("GoldMarginItem"), $M )` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| goldtype | `$ITEM.getString("goldtype")` |  |  |
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |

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
