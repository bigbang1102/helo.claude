# รายงานกลุ่ม POSS

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## POSS/100/filter_pos_sfg.jsp — POSS100 รายงานกำไรขาดทุนตามบิล

- เมนู: POSS100 รายงานกำไรขาดทุนตามบิล
- ไฟล์ filter: `reportdefault/POSS/100/filter_pos_sfg.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSS/100/POSS100.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, txdatetime, status, remark, businesspartnercode, vat_businesspartner_name, salepersoncode, salepersonname, outletcode, outletname, materialcode, materialname, weight, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, stocktypecode, special_materialtype, netamount_after_vat, cost_gold, cost_fee, grossprofit_gold, grossprofit_fee
- variables (สูตรรวม/คำนวณ): `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `weight` Sum/Group = ``; `amount` Sum/Group = ``; `discount_amount` Sum/Group = ``; `extra_discount_amount` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `netamount_after_vat` Sum/Group = ``; `cost_gold` Sum/Group = ``; `cost_fee` Sum/Group = ``; `grossprofit_gold` Sum/Group = ``; `grossprofit_fee` Sum/Group = ``; `weight_1` Sum/Group = ``; `amount_1` Sum/Group = ``; `discount_amount_1` Sum/Group = ``; `extra_discount_amount_1` Sum/Group = ``; `netamount_before_vat_1` Sum/Group = ``; `vat_amount_1` Sum/Group = ``; `netamount_after_vat_1` Sum/Group = ``; `cost_gold_1` Sum/Group = ``; `cost_fee_1` Sum/Group = ``; `grossprofit_gold_1` Sum/Group = ``; `grossprofit_fee_1` Sum/Group = ``; `weight_1_1` Sum = ``; `amount_1_1` Sum = ``; `discount_amount_1_1` Sum = ``; `extra_discount_amount_1_1` Sum = ``; `netamount_before_vat_1_1` Sum = ``; `vat_amount_1_1` Sum = ``; `netamount_after_vat_1_1` Sum = ``; `cost_gold_1_1` Sum = ``; `cost_fee_1_1` Sum = ``; `grossprofit_gold_1_1` Sum = ``; `grossprofit_fee_1_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSS100)

- REPORTCODE: `POSS100`
- REPORTNAME: `POSS100`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,status,remark,vat_businesspartner_name,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cost_gold,cost_fee,grossprofit_gold,grossprofit_fee,redemption_base…`
- HEADERCAPTION: `วันที่เอกสาร, เลขที่เอกสาร, สถานะ, หมายเหตุ, ลูกค้า, รหัสพนักงาน, ชื่อพนักงาน, รหัสจุดขาย, ชื่อจุดขาย, รหัสสินค้า, ชื่อสินค้า, น้ำหนัก(กรัม), จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อน vat, vat, มูลค่าสุทธิ, ต้นทุนเนื้องทอง, ต้นทุนค่าแรง, กำไรขั้นต้นเนื้อทอง, กำไรขั้นต้นค่าแรง, มูลค่าทองรูปพรรณรับ…`
- backup_reportname
: ` `

```sql
select      a.txdate as txdate,      a.txno as txno,      a.txdatetime as txdatetime,      a.status as status,      a.remark as remark,      a.businesspartnercode as businesspartnercode,      a.vat_businesspartner_name as vat_businesspartner_name,      a.salepersoncode as salepersoncode,      a.salepersonname as salepersonname,      a.outletcode as outletcode,      a.outletname as outletname,      b.materialcode as materialcode,      b.materialname as materialname,        if(          ifnull(b.special_materialtype,'') not in ('goldfee'),          if(              b.stocktypecode = 'Non stock (STD_Cost)',              0.00,              if(b.special_materialtype is null, 0.00 ,b.weight)          ),          0.00      ) as weight,        if(          ifnull(b.special_materialtype,'') not in ('goldfee'),          if(              b.stocktypecode = 'Non stock (STD_Cost)',              0.00,              if(b.special_materialtype is null, 0.00 ,b.quantity)          ),          0.00      ) as quantity,        b.amount as amount,      b.discount_amount as discount_amount,      b.extra_discount_amount as extra_discount_amount,      round(b.netamount_before_vat, 2) as netamount_before_vat,      round(b.vat_amount, 2) as vat_amount,      b.stocktypecode as stocktypecode,      b.special_materialtype as special_materialtype,      round(b.netamount_after_vat, 2) as netamount_after_vat,        round(          if(              ifnull(b.special_materialtype,'') not in ('goldfee'),              if(                  b.stocktypecode = 'Non stock (STD_Cost)',                  0.00,                  if(                      b.special_materialtype is null,                      0.00,                      round(ifnull(ob.ma_cost_per_unit, 0.00),2)                  )              ),              0.00          ),      2) as cost_gold,        round(          if(              ifnull(b.special_materialtype,'') in ('goldfee'),              round(ifnull(ob.cost_amount, 0.00),2),              if(                  b.stocktypecode = 'Non stock (STD_Cost)',                  round(ifnull(ob.cost_amount, 0.00),2),                  if(                      (ifnull(b.special_materialtype,'') = '') &&                      (b.stocktypecode = 'Normal Stock Item'),                      round(ifnull(ob.cost_amount, 0.00),2),                      0.00                  )              )          ),      2) as cost_fee,        if(          b.special_materialtype not in ('goldbar','goldornament','goldfee'),          0.00,          round(              if(                  ifnull(b.special_materialtype,'') not in ('goldfee'),                  if(                      b.stocktypecode = 'Non stock (STD_Cost)',                      0.00,                      if(                          b.special_materialtype is null,                          0.00,                          round(b.netamount_after_vat, 2) -                          round(ifnull(ob.ma_cost_per_unit, 0.00),2)                      )                  ),                  0.00              ),          2)      ) as grossprofit_gold,        if(          b.special_materialtype not in ('goldbar','goldornament','goldfee'),          round(              if(                  ifnull(b.special_materialtype,'') not in ('goldfee'),                  if(                      b.stocktypecode = 'Non stock (STD_Cost)',                      0.00,                      if(                          b.special_materialtype is null,                          0.00,                          round(b.netamount_after_vat, 2) -                          round(ifnull(ob.ma_cost_per_unit, 0.00),2)                      )                  ),                  0.00              ),          2),          round(              if(                  ifnull(b.special_materialtype,'') in ('goldfee'),                  round(b.netamount_after_vat, 2) -                  round(ifnull(ob.cost_amount, 0.00),2),                  if(                      b.stocktypecode = 'Non stock (STD_Cost)',                      round(b.netamount_after_vat, 2) -                      round(ifnull(ob.cost_amount, 0.00),2),                      if(                          (ifnull(b.special_materialtype,'') = '') &&                          (b.stocktypecode = 'Normal Stock Item'),                          round(b.netamount_after_vat, 2) -                          round(ifnull(ob.cost_amount, 0.00),2),                          0.00                      )                  )              ),          2)      ) as grossprofit_fee,        b.redemption_base_price as redemption_base_price,        if(          ifnull(b.special_materialtype,'') in ('goldbar'),          price.association_sellprice,          ifnull(price.association_redemption_price, 0.00)      ) as value,        if(          ifnull(b.special_materialtype,'') not in ('goldfee'),          if(              b.stocktypecode = 'Non stock (STD_Cost)',              0.00,              b.reference_price          ),          0.00      ) as policy_price    from view_pos_ob_header a    left join view_pos_ob_material b      on b.posoutbounddeliveryid = a.id    left join (      select          a.txno as txno,          ob.txno as ob_txno,          b.detailorderno as detailorderno,          b.materialid as materialid,          b.materialcode as materialcode,          b.materialname as materialname,          b.ma_cost_per_unit as ma_cost_per_unit,          b.cost_amount as cost_amount      from view_pos_ob_header a      left join possalestaxinvoicepossalestaxinvoice sob          on sob.posob_txno = a.txno      left join view_sd_ob_header ob          on ob.flow_refdocno = a.txno          or ob.flow_refdocno = sob.txno      left join view_sd_ob_material b          on b.outbounddeliveryid = ob.id      where true          and ob.status not in ('', 'cancel')          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and a.txtype not in ('POSOBIVS','POSOBIV')      order by b.detailorderno  ) as ob      on ob.txno = a.txno      and ob.materialcode = b.materialcode      and ob.detailorderno = b.detailorderno    left join (      select          s.code as code,          s.name as name,          r.description as description,          if(r.special_materialtype = 'goldbar', 35, 2) as no_std,          s.valid_from as valid_from,          t.materialtypecode as materialtypecode,          t.materialtypename as materialtypename,            ifnull(              if(q.sellprice_strategy='companyprice',t.company_sellprice,t.association_sellprice),              ifnull(                  if(q.sellprice_strategy='companyprice',v.company_sellprice,v.association_sellprice),                  0              )          ) as company_sellprice,            ifnull(              if(q.sellprice_strategy='companyprice',t.company_redemption_price,t.association_redemption_price),              ifnull(                  if(q.sellprice_strategy='companyprice',v.company_redemption_price,v.association_redemption_price),                  0              )          ) as company_redemption,            ifnull(              if(q.sellprice_strategy='companyprice',t.association_sellprice,t.association_sellprice),              ifnull(                  if(q.sellprice_strategy='companyprice',v.association_sellprice,v.association_sellprice),                  0              )          ) as association_sellprice,            ifnull(              if(q.sellprice_strategy='companyprice',t.association_redemption_price,t.association_redemption_price),              ifnull(                  if(q.sellprice_strategy='companyprice',v.association_redemption_price,v.association_redemption_price),                  0              )          ) as association_redemption_price        from materialmaterial p      left join materialgroupmaterialgroup q          on p.materialgroupid=q.id      left join materialtypematerialtype r          on q.materialtypeid=r.id      left join companypricecompanyprice s          on s.usagestatus='release'          and s.removestatus<>'remove'      left join companypricecompanypricematerialtypepriceitem t          on s.price_type='materialtype'          and s.id=t.companypriceid          and t.materialtypeid=r.id      left join companypricecompanypricematerialgrouppriceitem v          on s.price_type='materialgroup'          and s.id=v.companypriceid          and v.materialgroupid=q.id      where (t.materialtypeid is not null or v.materialgroupid is not null)      group by s.code, t.materialtypecode      order by s.valid_from desc, s.id desc, t.detailorderno, v.detailorderno  ) as price      on price.valid_from <= a.createtime      and price.materialtypecode = b.materialtypecode    where true      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      and b.materialcode!=''      and a.txtype in ('POSOB', 'POSOBIV', 'POSOBIVS')      and a.movementtypecode not in ('POS-OB-GS')    group by a.id, b.detailorderno    order by      a.outletcode,      a.txdate,      a.txno,      b.detailorderno
```

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

## POSS/101/filter_pos_sfg.jsp — POSS101 รายงานกำไรขาดทุนตามบิล ขาย + ส่งมอบงานสั่งทำ

- เมนู: POSS101 รายงานกำไรขาดทุนตามบิล ขาย + ส่งมอบงานสั่งทำ
- ไฟล์ filter: `reportdefault/POSS/101/filter_pos_sfg.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSS/101/POSS101.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, status, remark, businesspartnercode, vat_businesspartner_name, salepersoncode, salepersonname, outletcode, outletname, materialcode, materialname, weight, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, stocktypecode, special_materialtype, netamount_after_vat, cost_gold, cost_fee, grossprofit_gold, grossprofit_fee
- variables (สูตรรวม/คำนวณ): `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `weight` Sum/Group = ``; `amount` Sum/Group = ``; `discount_amount` Sum/Group = ``; `extra_discount_amount` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `netamount_after_vat` Sum/Group = ``; `cost_gold` Sum/Group = ``; `cost_fee` Sum/Group = ``; `grossprofit_gold` Sum/Group = ``; `grossprofit_fee` Sum/Group = ``; `weight_1` Sum/Group = ``; `amount_1` Sum/Group = ``; `discount_amount_1` Sum/Group = ``; `extra_discount_amount_1` Sum/Group = ``; `netamount_before_vat_1` Sum/Group = ``; `vat_amount_1` Sum/Group = ``; `netamount_after_vat_1` Sum/Group = ``; `cost_gold_1` Sum/Group = ``; `cost_fee_1` Sum/Group = ``; `grossprofit_gold_1` Sum/Group = ``; `grossprofit_fee_1` Sum/Group = ``; `weight_1_1` Sum = ``; `amount_1_1` Sum = ``; `discount_amount_1_1` Sum = ``; `extra_discount_amount_1_1` Sum = ``; `netamount_before_vat_1_1` Sum = ``; `vat_amount_1_1` Sum = ``; `netamount_after_vat_1_1` Sum = ``; `cost_gold_1_1` Sum = ``; `cost_fee_1_1` Sum = ``; `grossprofit_gold_1_1` Sum = ``; `grossprofit_fee_1_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSS101)

- REPORTCODE: `POSS101`
- REPORTNAME: `POSS101`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,status,remark,vat_businesspartner_name,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cost_gold,cost_fee,grossprofit_gold,grossprofit_fee,redemption_base…`
- HEADERCAPTION: `วันที่เอกสาร, เลขที่เอกสาร, สถานะ, หมายเหตุ, ลูกค้า, รหัสพนักงาน, ชื่อพนักงาน, รหัสจุดขาย, ชื่อจุดขาย, รหัสสินค้า, ชื่อสินค้า, น้ำหนัก(กรัม), จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อน vat, vat, มูลค่าสุทธิ, ต้นทุนเนื้องทอง, ต้นทุนค่าแรง, กำไรขั้นต้นเนื้อทอง, กำไรขั้นต้นค่าแรง, มูลค่าทองรูปพรรณรับ…`
- backup_reportname
: ` `

```sql
select       txdate as txdate,      txno as txno,      status as status,      remark as remark,      businesspartnercode as businesspartnercode,      vat_businesspartner_name as vat_businesspartner_name,      salepersoncode as salepersoncode,      salepersonname as salepersonname,      outletcode as outletcode,      outletname as outletname,      materialcode as materialcode,      materialname as materialname,      weight as weight,      amount as amount,      discount_amount as discount_amount,      extra_discount_amount as extra_discount_amount,      netamount_before_vat as netamount_before_vat,      vat_amount as vat_amount,      stocktypecode as stocktypecode,      special_materialtype as special_materialtype,      netamount_after_vat as netamount_after_vat,      cost_gold as cost_gold,      cost_fee as cost_fee,      grossprofit_gold as grossprofit_gold,      grossprofit_fee as grossprofit_fee,      redemption_base_price as redemption_base_price,      value as value,      policy_price as policy_price  ###  FROM (      select           a.txdate as txdate,          a.txno as txno,          a.status as status,          a.remark as remark,          a.businesspartnercode as businesspartnercode,          a.vat_businesspartner_name as vat_businesspartner_name,          a.salepersoncode as salepersoncode,          a.salepersonname as salepersonname,          a.outletcode as outletcode,          a.outletname as outletname,          ob.detailorderno as detailorderno,          b.materialcode as materialcode,          b.materialname as materialname,            if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00, if(b.special_materialtype is null, 0.00, b.weight)), 0.00) as weight,            b.amount as amount,          b.discount_amount as discount_amount,          b.extra_discount_amount as extra_discount_amount,          round(b.netamount_before_vat, 2) as netamount_before_vat,          round(b.vat_amount, 2) as vat_amount,          b.stocktypecode as stocktypecode,          b.special_materialtype as special_materialtype,          round(b.netamount_after_vat, 2) as netamount_after_vat,            round(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(b.special_materialtype is null, 0.00, round(ifnull(ob.ma_cost_per_unit, 0.00),2))), 0.00),2) as cost_gold,            round(if(ifnull(b.special_materialtype,'') in ('goldfee'), round(ifnull(ob.cost_amount, 0.00),2),              if(b.stocktypecode = 'Non stock (STD_Cost)', round(ifnull(ob.cost_amount, 0.00),2),              if((ifnull(b.special_materialtype,'') = '') && (b.stocktypecode = 'Normal Stock Item'), round(ifnull(ob.cost_amount, 0.00),2), 0.00)              )),2) as cost_fee,            if(b.special_materialtype not in ('goldbar','goldornament','goldfee'),          0.00,          round(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(b.special_materialtype is null, 0.00, round(b.netamount_after_vat, 2) - round(ifnull(ob.ma_cost_per_unit, 0.00),2))), 0.00),2)) as grossprofit_gold,            if(b.special_materialtype not in ('goldbar','goldornament','goldfee'),          round(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(b.special_materialtype is null, 0.00, round(b.netamount_after_vat, 2) - round(ifnull(ob.ma_cost_per_unit, 0.00),2))), 0.00),2),          round(if(ifnull(b.special_materialtype,'') in ('goldfee'), round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2),              if(b.stocktypecode = 'Non stock (STD_Cost)', round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2),              if((ifnull(b.special_materialtype,'') = '') && (b.stocktypecode = 'Normal Stock Item'), round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2), 0.00)              )),2)) as grossprofit_fee,            b.redemption_base_price as redemption_base_price,          if(ifnull(b.special_materialtype,'') in ('goldbar'), price.association_sellprice, ifnull(price.association_redemption_price, 0.00)) as value,          if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00, b.reference_price), 0.00) as policy_price        from view_pos_ob_header a      left join view_pos_ob_material b on b.posoutbounddeliveryid = a.id        left join (          select               a.txno as txno,              ob.txno as ob_txno,              b.detailorderno as detailorderno,              b.materialid as materialid,              b.materialcode as materialcode,              b.materialname as materialname,              b.ma_cost_per_unit as ma_cost_per_unit,              b.cost_amount as cost_amount          from view_pos_ob_header a          left join possalestaxinvoicepossalestaxinvoice sob on sob.posob_txno = a.txno          left join view_sd_ob_header ob on ob.flow_refdocno = a.txno or ob.flow_refdocno = sob.txno          left join view_sd_ob_material b on b.outbounddeliveryid = ob.id          where true and ob.status not in ('', 'cancel') and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.txtype not in ('POSOBIVS','POSOBIV')          order by b.detailorderno      ) as ob on ob.txno = a.txno and ob.materialcode = b.materialcode and ob.detailorderno = b.detailorderno        left join (          select               s.code as code, s.name as name, r.description as description,              if(r.special_materialtype = 'goldbar', 35, 2) as no_std,              s.valid_from as valid_from, t.materialtypecode as materialtypecode, t.materialtypename as materialtypename,              ifnull(if(q.sellprice_strategy='companyprice',t.company_sellprice,t.association_sellprice),ifnull(if(q.sellprice_strategy='companyprice',v.company_sellprice,v.association_sellprice),0)) as company_sellprice,              ifnull(if(q.sellprice_strategy='companyprice',t.company_redemption_price,t.association_redemption_price),ifnull(if(q.sellprice_strategy='companyprice',v.company_redemption_price,v.association_redemption_price),0)) as company_redemption,              ifnull(if(q.sellprice_strategy='companyprice',t.association_sellprice,t.association_sellprice),ifnull(if(q.sellprice_strategy='companyprice',v.association_sellprice,v.association_sellprice),0)) as association_sellprice,              ifnull(if(q.sellprice_strategy='companyprice',t.association_redemption_price,t.association_redemption_price),ifnull(if(q.sellprice_strategy='companyprice',v.association_redemption_price,v.association_redemption_price),0)) as association_redemption_price          from materialmaterial p          left join materialgroupmaterialgroup q on p.materialgroupid=q.id          left join materialtypematerialtype r on q.materialtypeid=r.id          left join companypricecompanyprice s on s.usagestatus='release' and s.removestatus<>'remove'          left join companypricecompanypricematerialtypepriceitem t on s.price_type='materialtype' and s.id=t.companypriceid and t.materialtypeid=r.id          left join companypricecompanypricematerialgrouppriceitem v on s.price_type='materialgroup' and s.id=v.companypriceid and v.materialgroupid=q.id          where (t.materialtypeid is not null or v.materialgroupid is not null)          group by s.code, t.materialtypecode          order by s.valid_from desc, s.id desc, t.detailorderno, v.detailorderno      ) as price on price.valid_from <= a.createtime and price.materialtypecode = b.materialtypecode        where true and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and b.materialcode != '' and a.txtype in ('POSOB', 'POSOBIV', 'POSOBIVS') and a.movementtypecode not in ('POS-OB-GS')      group by a.id, b.detailorderno    ###  UNION ALL  ###        select           a.txdate as txdate,          a.txno as txno,          a.status as status,          a.remark as remark,          a.businesspartnercode as businesspartnercode,          a.vat_businesspartner_name as vat_businesspartner_name,          a.salepersoncode as salepersoncode,          a.salepersonname as salepersonname,          a.outletcode as outletcode,          a.outletname as outletname,          obmat.detailorderno as detailorderno,          obmat.materialcode as materialcode,          obmat.materialname as materialname,            if(ifnull(obmat.special_materialtype,'') not in ('goldfee'), if(obmat.stocktypecode = 'Non stock (STD_Cost)', 0.00, if(obmat.special_materialtype is null, 0.00, obmat.weight)), 0.00) as weight,            obmat.amount as amount,          obmat.discount_amount as discount_amount,          obmat.extra_discount_amount as extra_discount_amount,          round(obmat.netamount_before_vat, 2) as netamount_before_vat,          round(obmat.vat_amount, 2) as vat_amount,          obmat.stocktypecode as stocktypecode,          obmat.special_materialtype as special_materialtype,          round(obmat.netamount_after_vat, 2) as netamount_after_vat,            round(if(ifnull(obmat.special_materialtype,'') not in ('goldfee'), if(obmat.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(obmat.special_materialtype is null, 0.00, round(ifnull(obmat.ma_cost_per_unit, 0.00),2))), 0.00),2) as cost_gold,            round(if(ifnull(obmat.special_materialtype,'') in ('goldfee'), round(ifnull(obmat.cost_amount, 0.00),2),              if(obmat.stocktypecode = 'Non stock (STD_Cost)', round(ifnull(obmat.cost_amount, 0.00),2),              if((ifnull(obmat.special_materialtype,'') = '') && (obmat.stocktypecode = 'Normal Stock Item'), round(ifnull(obmat.cost_amount, 0.00),2), 0.00)              )),2) as cost_fee,            if(obmat.special_materialtype not in ('goldbar','goldornament','goldfee'),          0.00,          round(if(ifnull(obmat.special_materialtype,'') not in ('goldfee'), if(obmat.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(obmat.special_materialtype is null, 0.00, round(obmat.netamount_after_vat, 2) - round(ifnull(obmat.ma_cost_per_unit, 0.00),2))), 0.00),2)) as grossprofit_gold,            if(obmat.special_materialtype not in ('goldbar','goldornament','goldfee'),          round(if(ifnull(obmat.special_materialtype,'') not in ('goldfee'), if(obmat.stocktypecode = 'Non stock (STD_Cost)', 0.00,              if(obmat.special_materialtype is null, 0.00, round(obmat.netamount_after_vat, 2) - round(ifnull(obmat.ma_cost_per_unit, 0.00),2))), 0.00),2),          round(if(ifnull(obmat.special_materialtype,'') in ('goldfee'), round(obmat.netamount_after_vat, 2) - round(ifnull(obmat.cost_amount, 0.00),2),              if(obmat.stocktypecode = 'Non stock (STD_Cost)', round(obmat.netamount_after_vat, 2) - round(ifnull(obmat.cost_amount, 0.00),2),              if((ifnull(obmat.special_materialtype,'') = '') && (obmat.stocktypecode = 'Normal Stock Item'), round(obmat.netamount_after_vat, 2) - round(ifnull(obmat.cost_amount, 0.00),2), 0.00)              )),2)) as grossprofit_fee,            obmat.redemption_base_price as redemption_base_price,          if(ifnull(obmat.special_materialtype,'') in ('goldbar'), price.association_sellprice, ifnull(price.association_redemption_price, 0.00)) as value,          if(ifnull(obmat.special_materialtype,'') not in ('goldfee'), if(obmat.stocktypecode = 'Non stock (STD_Cost)', 0.00, obmat.reference_price), 0.00) as policy_price        from view_sd_ob_header as a      left join view_sd_ob_material as obmat on obmat.outbounddeliveryid = a.id      left join outbounddeliveryoutbounddeliverypaymentitem as obp on obp.outbounddeliveryid = a.id      left join receivemethodreceivemethod as rm on rm.id = obp.receivemethodid        left join (          select               s.code as code, s.name as name, r.description as description,              if(r.special_materialtype = 'goldbar', 35, 2) as no_std,              s.valid_from as valid_from, t.materialtypecode as materialtypecode, t.materialtypename as materialtypename,              ifnull(if(q.sellprice_strategy='companyprice',t.company_sellprice,t.association_sellprice),ifnull(if(q.sellprice_strategy='companyprice',v.company_sellprice,v.association_sellprice),0)) as company_sellprice,              ifnull(if(q.sellprice_strategy='companyprice',t.company_redemption_price,t.association_redemption_price),ifnull(if(q.sellprice_strategy='companyprice',v.company_redemption_price,v.association_redemption_price),0)) as company_redemption,              ifnull(if(q.sellprice_strategy='companyprice',t.association_sellprice,t.association_sellprice),ifnull(if(q.sellprice_strategy='companyprice',v.association_sellprice,v.association_sellprice),0)) as association_sellprice,              ifnull(if(q.sellprice_strategy='companyprice',t.association_redemption_price,t.association_redemption_price),ifnull(if(q.sellprice_strategy='companyprice',v.association_redemption_price,v.association_redemption_price),0)) as association_redemption_price          from materialmaterial p          left join materialgroupmaterialgroup q on p.materialgroupid=q.id          left join materialtypematerialtype r on q.materialtypeid=r.id          left join companypricecompanyprice s on s.usagestatus='release' and s.removestatus<>'remove'          left join companypricecompanypricematerialtypepriceitem t on s.price_type='materialtype' and s.id=t.companypriceid and t.materialtypeid=r.id          left join companypricecompanypricematerialgrouppriceitem v on s.price_type='materialgroup' and s.id=v.companypriceid and v.materialgroupid=q.id          where (t.materialtypeid is not null or v.materialgroupid is not null)          group by s.code, t.materialtypecode          order by s.valid_from desc, s.id desc, t.detailorderno, v.detailorderno      ) as price on price.valid_from <= a.createtime and price.materialtypecode = obmat.materialtypecode        where true and obmat.materialcode != '' and a.movementtypecode = 'OB-17' and a.txtype = 'OB' and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and obmat.stocktypecode = 'Normal Stock Item'      group by a.id, obmat.detailorderno    ) AS u  order by outletcode, txdate, txno, detailorderno, grossprofit_fee
```

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

## POSS/102/filter_pos_sfg.jsp — POSS102 สรุปกำไรขาดทุนตามบิล

- เมนู: POSS102 สรุปกำไรขาดทุนตามบิล
- ไฟล์ filter: `reportdefault/POSS/102/filter_pos_sfg.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSS/102/POSS102.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, txdatetime, status, remark, businesspartnercode, vat_businesspartner_name, salepersoncode, salepersonname, outletcode, outletname, materialcode, materialname, weight, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, stocktypecode, special_materialtype, netamount_after_vat, cost_gold, cost_fee, grossprofit_gold, grossprofit_fee
- variables (สูตรรวม/คำนวณ): `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `weight` Sum/Group = ``; `amount` Sum/Group = ``; `discount_amount` Sum/Group = ``; `extra_discount_amount` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `netamount_after_vat` Sum/Group = ``; `cost_gold` Sum/Group = ``; `cost_fee` Sum/Group = ``; `grossprofit_gold` Sum/Group = ``; `grossprofit_fee` Sum/Group = ``; `weight_1` Sum/Group = ``; `amount_1` Sum/Group = ``; `discount_amount_1` Sum/Group = ``; `extra_discount_amount_1` Sum/Group = ``; `netamount_before_vat_1` Sum/Group = ``; `vat_amount_1` Sum/Group = ``; `netamount_after_vat_1` Sum/Group = ``; `cost_gold_1` Sum/Group = ``; `cost_fee_1` Sum/Group = ``; `grossprofit_gold_1` Sum/Group = ``; `grossprofit_fee_1` Sum/Group = ``; `weight_1_1` Sum = ``; `amount_1_1` Sum = ``; `discount_amount_1_1` Sum = ``; `extra_discount_amount_1_1` Sum = ``; `netamount_before_vat_1_1` Sum = ``; `vat_amount_1_1` Sum = ``; `netamount_after_vat_1_1` Sum = ``; `cost_gold_1_1` Sum = ``; `cost_fee_1_1` Sum = ``; `grossprofit_gold_1_1` Sum = ``; `grossprofit_fee_1_1` Sum = ``; `quantity` Sum/Group = ``; `quantity_1` Sum/Group = ``; `quantity_1_1` Sum = ``; `doc_count_txno_1` DistinctCount/Group = ``; `doc_count_txno_1_1` DistinctCount = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSS102)

- REPORTCODE: `POSS102`
- REPORTNAME: `POSS102`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cost_gold,cost_fee,grossprofit_gold,grossprofit_fee`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล ,จำนวนชิ้น ,จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อน vat, vat, มูลค่าสุทธิ, ต้นทุนเนื้อทอง, ต้นทุนค่าแรง, กำไรขั้นต้นเนื้อทอง, กำไรขั้นต้นค่าแรง`
- backup_reportname
: ` `

```sql
select       a.txdate as txdate,      a.outletcode as outletcode,      a.outletname as outletname,      round(count(distinct(a.txno)),0) as bill,      sum(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00, if(b.special_materialtype is null, 0.00, b.weight)), 0.00)) as weight,      sum(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0, if(b.special_materialtype is null, 0, b.quantity)), 0)) as quantity,      sum(b.amount) as amount,      sum(b.discount_amount) as discount_amount,      sum(b.extra_discount_amount) as extra_discount_amount,      sum(round(b.netamount_before_vat, 2)) as netamount_before_vat,      sum(round(b.vat_amount, 2)) as vat_amount,      sum(round(b.netamount_after_vat, 2)) as netamount_after_vat,        sum(round(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00,          if(b.special_materialtype is null, 0.00, round(ifnull(ob.ma_cost_per_unit, 0.00),2))), 0.00),2)) as cost_gold,        sum(round(if(ifnull(b.special_materialtype,'') in ('goldfee'), round(ifnull(ob.cost_amount, 0.00),2),          if(b.stocktypecode = 'Non stock (STD_Cost)', round(ifnull(ob.cost_amount, 0.00),2),          if((ifnull(b.special_materialtype,'') = '') && (b.stocktypecode = 'Normal Stock Item'), round(ifnull(ob.cost_amount, 0.00),2), 0.00)          )),2)) as cost_fee,        sum(round(if(ifnull(b.special_materialtype,'') not in ('goldfee'), if(b.stocktypecode = 'Non stock (STD_Cost)', 0.00,          if(b.special_materialtype is null, 0.00, round(b.netamount_after_vat, 2) - round(ifnull(ob.ma_cost_per_unit, 0.00),2))), 0.00),2)) as grossprofit_gold,        sum(round(if(ifnull(b.special_materialtype,'') in ('goldfee'), round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2),          if(b.stocktypecode = 'Non stock (STD_Cost)', round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2),          if((ifnull(b.special_materialtype,'') = '') && (b.stocktypecode = 'Normal Stock Item'), round(b.netamount_after_vat, 2) - round(ifnull(ob.cost_amount, 0.00),2), 0.00)          )),2)) as grossprofit_fee    from view_pos_ob_header a    left join view_pos_ob_material b      on b.posoutbounddeliveryid = a.id    left join (      select           a.txno as txno,          ob.txno as ob_txno,          b.detailorderno as detailorderno,          b.materialid as materialid,          b.materialcode as materialcode,          b.materialname as materialname,          b.ma_cost_per_unit as ma_cost_per_unit,          b.cost_amount as cost_amount      from view_pos_ob_header a      left join possalestaxinvoicepossalestaxinvoice sob on sob.posob_txno = a.txno      left join view_sd_ob_header ob on ob.flow_refdocno = a.txno or ob.flow_refdocno = sob.txno      left join view_sd_ob_material b on b.outbounddeliveryid = ob.id      where true and ob.status not in ('', 'cancel') and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.txtype not in ('POSOBIVS','POSOBIV')      order by b.detailorderno  ) as ob      on ob.txno = a.txno and ob.materialcode = b.materialcode and ob.detailorderno = b.detailorderno    where true      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      and b.materialcode != ''      and a.txtype in ('POSOB', 'POSOBIV', 'POSOBIVS')      and a.movementtypecode not in ('POS-OB-GS')    group by outletcode    order by a.outletcode, a.txdate, a.txno, b.detailorderno
```

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

## POSS/103/filter_download_material.jsp — POSS103 Download ข้อมูลสินค้า

- เมนู: POSR50 Download ข้อมูลสินค้า
- ไฟล์ filter: `reportdefault/POSS/103/filter_download_material.jsp`
- ช่องกรอง (input name): `reportsqlCode`, `sort_order1`, `sort_order2`

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

## POSS/104/filter_barcode.jsp — POSS104 Print Barcode ป้ายสินค้า

- เมนู: POSS104 Print Barcode ป้ายสินค้า
- ไฟล์ filter: `reportdefault/POSS/104/filter_barcode.jsp`
- ช่องกรอง (input name): `browse`, `ddvFreshEntry`, `f_processmonth`, `f_processyear`, `filetype`, `filter_month`, `filter_year`, `importtimeCode2`, `namefile`, `reportsqlCode`, `usermenuid`
- เรียก jasper: `_05.jasper`, `_01.jasper`, `_02.jasper`, `_03.jasper`, `_05_qr.jasper`, `_05_qr_64x13mm.jasper`, `_05_qr_75x13mm.jasper`, `_05_qr_75x13mm_wp.jasper`, `_05_qr_75x13mm_gold.jasper`, `_05_qr_75x13mm_gold_tag.jasper`, `_05_qr_75x13mm_company.jasper`, `_05_qr_75x13mm_company_detail.jasper`, `_05_qr_75x13mm_company_orasa.jasper`

#### `reportdefault/POSS/104/report_barcode.jrxml`

- parameters: `ExternalWhereClause` String; `materialcode` String; `print_format` String; `BUSINESSENTITYID` String = `""`; `SUBREPORT_DIR` ; `Materialcode` ; `print_format` ; `ExternalWhereClause` 
- fields: materialcode, serialcode, materialdate, barcode, materialgroupcode, tag_price, detail, ean, print_format

#### `reportdefault/POSS/104/report_barcode_05.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate

#### `reportdefault/POSS/104/report_barcode_05_qr.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price

#### `reportdefault/POSS/104/report_barcode_05_qr_64x13mm.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price, divisioncode, divisionname, mat_weight

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_company.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price, divisionname

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_company_detail.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, ext_str3, weight, barcode, tag_price, description, print_format, month, year1, year2, txdate, materialname, weightunitname, mattype, std_price, divisionname

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_company_orasa.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, tag_price, description, print_format, mattype, std_price, divisionname, mat_purity, mat_name, mat_desc

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_gold.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_gold_tag.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price

#### `reportdefault/POSS/104/report_barcode_05_qr_75x13mm_wp.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, materialname, ext_str3, weight, weightunitname, barcode, size, tag_price, description, print_format, month, year1, year2, txdate, mattype, std_price

#### `reportdefault/POSS/104/report_barcode_1.jrxml`

- parameters: `Materialcode` String; `print_format` String; `BUSINESSENTITYID` String = `""`
- fields: materialcode, serialcode, month, year1, year2, materialdate, barcode, materialgroupcode, tag_price, detail, ean, print_format

#### `reportdefault/POSS/104/report_barcode_2.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, serialcode, materialdate, barcode, materialgroupcode, tag_price, detail, ean, print_format

#### `reportdefault/POSS/104/report_barcode_3.jrxml`

- parameters: `BUSINESSENTITYID` String = `""`
- fields: materialcode, serialcode, materialdate, barcode, materialgroupcode, tag_price, detail, ean, print_format

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

## POSS/105/filter_company_price.jsp — POSS105 ราคาทอง Company Price

- เมนู: POSS105 ราคาทอง Company Price
- ไฟล์ filter: `reportdefault/POSS/105/filter_company_price.jsp`
- ช่องกรอง (input name): `fromdate`, `reportsqlCode`, `todate`

#### drilldown config (`wfdrilldownreport` CODE=AR-B01-0 level1=)

- CODE: `AR-B01-0`
- level2: `AR-B01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `ประเภทรายการ,สถานะ,เลขที่เอกสาร,ลูกหนี้,วันที่ครบกำหนดชำระ,จำนวน,จำนวนเงินสุทธิ,ยอดปรับปรุง,ยอดก่อน Vat,Vat,ยอดหลังหักมัดจำและปรับปรุง`
- level1_KeyValues: `movcode,status,txno,customername,duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Level2_HeaderCaption: `รหัสสินค้า,รายการสินค้า,จำนวน,จำนวนเงิน,ส่วนลด,ยอดก่อนVat,Vat,ยอดเงินสุทธิ,ยอดหลังVat`
- level2_KeyValues: `materialcode,materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClause: `and ar1.txtype = 'AR1'`
- level1_filtersummary: `duedate,quantity,netamount_after_vat,adjust_amount,netamount_before_vat,vat_amount,netamount`
- Header_detail_level1: `สรุปตั้งหนี้รับล่วงหน้า`
- level2_filtersummary: `materialname,quantity,amount,discount_amount,netamount_before_vat,vat_amount,netamount,netamount_after_vat`
- level2_ExternalWhereClauseExtend: `and ar1.txno = '$P{txno}'`
- MODIFIEDTIMESTAMP
: `2026-08-26 17:48:19 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D01-1 level1=)

- CODE: `AR-D01-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_KeyValues: `glaccountcode,glaccountname,accountnature_sign,businesspartnercode,businesspartnername,salestaxinvoice,flow_refdocno,txdate,remain_amount,overdue,duedate,remark`
- level1_filtersummary: `txdate,remain_amount`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-10-14 14:22:37 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D02-1 level1=)

- CODE: `AR-D02-1`
- drilldowntype: `standard`
- Level1_HeaderCaption: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_KeyValues: `glaccountcode,glaccountname,customer_code,customer_name,balance_amount`
- level1_filtersummary: `txdate,remain_amount,overdue`
- Header_detail_level1: `รายงานรายละเอียดลูกหนี้คงค้าง (AR300)`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:32:59 `

#### drilldown config (`wfdrilldownreport` CODE=AR-D07-0 level1=)

- CODE: `AR-D07-0`
- drilldowntype: `standard`
- Level1_HeaderCaption: `เลขที่บัญชี,ชื่อหมายเลขบัญชี,รหัสลูกหนี้,ชื่อลูกหนี้,ประเภทเอกสารต้นทาง,เลขที่เอกสารต้นทาง,วันที่เอกสารต้นทาง,สถานะเอกสารต้นทาง,opendr,opencr,dr,cr`
- level1_KeyValues: `glaccountcode,glaccountname,businesspartnercode,businesspartnername,internal_refdoctype,internal_refdocno,internal_refdocdate,internal_status,opendr,opencr,dr,cr`
- level1_filtersummary: `opencr,dr,cr`
- Header_detail_level1: `ยอดเคลื่อนไหวลูกหนี้`
- MODIFIEDTIMESTAMP
: `2026-08-26 09:33:59 `

#### drilldown config (`wfdrilldownreport` CODE=D043 level1=)

- CODE: `D043`
- drilldowntype: `standard`
- MODIFIEDTIMESTAMP
: `0000-00-00 00:00:00 `

