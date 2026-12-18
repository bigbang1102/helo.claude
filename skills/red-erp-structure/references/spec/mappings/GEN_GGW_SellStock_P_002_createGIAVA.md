# mapping GEN_GGW_SellStock_P_002_createGIAVA

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_SellStock_P_002_createGIAVA.xml`

- จาก `-` → `Gi`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gi`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `GI` |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.{"refDocNo"}` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| distribute_cost | `"Y"` |  |  |
| init_type | `"N"` |  |  |
| internal_refdoctype | `$M.getString("internal_refdoctype")==null?"":$M.getString("internal_refdoctype")` |  |  |
| internal_refdocno | `$M.getString("internal_refdocno")==null?"":$M.getString("internal_refdocno")` |  |  |
| external_refdoctype | `$M.getString("external_refdoctype")==null?"":$M.getString("external_refdoctype")` |  |  |
| external_refdocno | `$M.getString("external_refdocno")==null?"":$M.getString("external_refdocno")` |  |  |
| businesspartner_taxid | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("taxid"):""` |  |  |
| businesspartner_vatbranch | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("branchno"):""` |  |  |
| businesspartner_address | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("address"):""` |  |  |
| businesspartner_city | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("city"):""` |  |  |
| businesspartner_zipcode | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("zipcode"):""` |  |  |
| businesspartner_country | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("country"):""` |  |  |
| businesspartner_tel | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("phone"):""` |  |  |
| vat_businesspartner_name | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("name"):""` |  |  |
| vat_businesspartner_taxid | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("taxid"):""` |  |  |
| vat_businesspartner_vatbranch | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("branchno"):""` |  |  |
| vat_businesspartner_address | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("address"):""` |  |  |
| vat_businesspartner_city | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("city"):""` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("zipcode"):""` |  |  |
| vat_businesspartner_country | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("country"):""` |  |  |
| vat_businesspartner_tel | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+(QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")+"'","").get(0)).getString("phone"):""` |  |  |
| vat_type |  | `0` |  |
| branchCode | `QUERYDATA("select a.code as code from branchbranch a where a.businessplaceCode='00000' " +TO_M_FILTER("a") + " ORDER BY a.code limit 1 ","").size()!=0?((Model)QUERYDATA("select a.code as code from branchbranch a where a.businessplaceCode='00000' " +TO_M_FILTER("a") + " ORDER BY a.code limit 1 ","").get(0)).getString("code"):""` |  |  |
| movementtypeCode | `"GI-48"` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| employeeCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| currencyCode | `$VG.getProperty("STANDARD_CURRENCY")` |  |  |
| businesspartnerCode | `QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000"` |  |  |
| vat_businesspartnerCode | `QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000"` |  |  |
| storagelocationCode | `$VG.getString("GOLDX_STORAGELOCATION_D")` |  |  |
| document_categoryCode | `"DT-GI-48-GTS"` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$M.getDouble("goldava_qty")` |  |  |
| handling_quantity | `$M.getDouble("goldava_qty")` |  |  |
| status |  | `1` |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| price_per_unit | `red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit")` |  |  |
| amount | `(red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit"))*$M.getDouble("goldava_qty")` |  |  |
| netamount_before_vat | `(red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit"))*$M.getDouble("goldava_qty")` |  |  |
| vat_amount |  | `0` |  |
| netamount_after_vat | `(red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit"))*$M.getDouble("goldava_qty")` |  |  |
| ma_cost_per_unit | `red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit")` |  |  |
| cost_per_unit | `red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit")` |  |  |
| cost_amount | `(red.plugin.core.TradexFunction.getGoldAvaCostByMaterialCode( $M.getString("po_materialCode"), (QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").size()!=0?((Model)QUERYDATA("SELECT A.businesspartnerid, A.businesspartnercode FROM traderpartnertraderpartner A WHERE A.ggwcustomerid='"+$M.getString("ggwcustomerid")+"' ","").get(0)).getString("businesspartnercode"):"000")).getDouble("cost_amount_perunit"))*$M.getDouble("goldava_qty")` |  |  |
| base_cost_quantity | `$M.getDouble("goldava_qty")` |  |  |
| materialCode | `$M.getString("po_materialCode")==null?"":$M.getString("po_materialCode")` |  |  |
| order_unitCode | `red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($M.getString("po_materialCode"));` |  |  |
| handling_unitCode | `red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($M.getString("po_materialCode"));` |  |  |
| storagelocationCode | `$VG.getString("GOLDX_STORAGELOCATION_D")` |  |  |
| stocktypeCode | `"Normal Stock Item"` |  |  |
| stockstatusCode | `"Good"` |  |  |
| itemcategoryCode | `"IC_001"` |  |  |
| base_cost_unitCode | `red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($M.getString("po_materialCode"));` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**DistributecostcenterItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**SerialNumberItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**DistributeprofitcenterItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
