# รายงานกลุ่ม POSG

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## POSG/100/filter_pos_listing_outlet.jsp — POSG100 รายการขาย - ตามจุดขาย

- เมนู: POSG100 รายการขาย - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/100/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/100/POSG100.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, createtime, txno, refdocno, status, remark, outletcode, outletname, materialcode, materialname, weight, quantity, code, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, vat_businesspartner_name
- variables (สูตรรวม/คำนวณ): `SUM_weight` Sum/Group = ``; `SUM_weight_1` Sum = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `SUM_weight_outlet` Sum/Group = ``; `SUM_amount_outlet` Sum/Group = ``; `SUM_discount_amount_outlet` Sum/Group = ``; `SUM_extra_discount_amount_outlet` Sum/Group = ``; `SUM_netamount_before_vat_outlet` Sum/Group = ``; `SUM_vat_amount_outlet` Sum/Group = ``; `SUM_netamount_after_vat_outlet` Sum/Group = ``; `sum_cash_outlet` Sum/Group = ``; `sum_credit_outlet` Sum/Group = ``; `sum_transfer_outlet` Sum/Group = ``; `sum_voucher_outlet` Sum/Group = ``; `sum_other_outlet` Sum/Group = ``; `sum_thirdparty_oulet` Sum/Group = ``; `sum_sumgl_outlet` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG100)

- REPORTCODE: `POSG100`
- REPORTNAME: `POSG100`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,status,remark,VAT_BUSINESSPARTNER_NAME,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,price,asso,associa…`
- HEADERCAPTION: `  วันที่เอกสาร, เลขที่เอกสาร, สถานะ, หมายเหตุ, ลูกค้า, รหัสพนักงานขาย, ชื่อพนักงานขาย, รหัสจุดขาย, ชื่อจุดขาย, รหัสสินค้า, ชื่อสินค้า, น้ำหนัก(กรัม), จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อนvat, vat, ราคาสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื่นๆ, หักรับคืน, มูลค่าทองรูปพรรณรับซื้อคืน, ราคาทองรูป…`
- backup_reportname
: ` `

```sql
SELECT      ob.txtype AS txtype,      ob.txdate AS txdate,      ob.createtime AS createtime,        ob.txno AS txno,      ob.refdocno AS refdocno,      ob.status AS status,      ob.remark AS remark,      ob.outletcode AS outletcode,      ob.outletname AS outletname,        obmat.materialcode AS materialcode,      obmat.materialname AS materialname,      obmat.weight AS weight,        IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) AS quantity,        obmat.materialtypecode AS code,        ROUND(obmat.redemption_base_price, 2) AS price,      ROUND(obmat.amount + IFNULL(mat.amount, 0.00), 2) AS amount,      ROUND(obmat.discount_amount + IFNULL(mat.discount_amount, 0.00), 2) AS discount_amount,      ROUND(obmat.vat_amount + IFNULL(mat.vat_amount, 0.00), 2) AS vat_amount,      ROUND(obmat.netamount_before_vat + IFNULL(mat.netamount_before_vat, 0.00), 2) AS netamount_before_vat,      ROUND(obmat.netamount_after_vat + IFNULL(mat.netamount_after_vat, 0.00), 2) AS netamount_after_vat,        ROUND(IFNULL(obpay.sumcash, 0.00), 2) AS sumcash,      ROUND(IFNULL(obpay.sumcreditcard, 0.00), 2) AS sumcreditcard,      ROUND(IFNULL(obpay.sumvoucher, 0.00), 2) AS sumvoucher,      ROUND(IFNULL(obpay.sumtransfer, 0.00), 2) AS sumtransfer,      ROUND(IFNULL(obpay.sumgl, 0.00), 2) AS sumgl,      ROUND(IFNULL(obpay.sumthirdparty, 0.00), 2) AS sumthirdparty,      ROUND(IFNULL(obpay.sumother, 0.00), 2) AS sumother,        obmat.stocktypecode AS stocktypecode,        ob.salepersoncode AS salepersoncode,      ob.salepersonname AS salepersonname,        ROUND(ob.extra_discount_amount, 2) AS extra_discount_amount,        ob.vat_businesspartner_name AS vat_businesspartner_name,        ROUND(ob.company_sellprice, 2) AS company_sellprice,      ROUND(ob.company_sellprice / 15.2439, 2) AS sellprice,        ROUND(ob.company_buyprice, 2) AS asso,      ROUND(ob.company_buyprice / 15.16, 2) AS association_redemption_price  FROM view_pos_ob_header AS ob  INNER JOIN view_pos_ob_material AS obmat      ON ob.id = obmat.posoutbounddeliveryid  LEFT JOIN pos_obpay_report AS obpay      ON ob.txno = obpay.txno  LEFT JOIN temp_report_posob_material AS mat      ON mat.id = ob.id      AND mat.detailorderno = obmat.detailorderno  LEFT JOIN temp_report_association_redemption price      ON price.valid_from <= ob.txdatetime      AND price.materialtypecode = obmat.materialtypecode      AND DATE_ADD(DATE(price.valid_from), INTERVAL 5 DAY) >= ob.txdatetime  LEFT JOIN temp_report_company_sellprice_valid AS gb      ON gb.valid_from <= ob.txdatetime      AND DATE_ADD(DATE(gb.valid_from), INTERVAL 5 DAY) >= ob.txdatetime  WHERE      TRUE      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND obmat.materialcode <> ''      AND ob.txtype IN ('POSOB', 'POSOBIV', 'POSOBIVS')      AND IFNULL(obmat.special_materialtype, '') NOT IN ('goldfee')      AND obmat.materialtypecode NOT IN ('SMT40')  GROUP BY      ob.txno,      obmat.detailorderno  ORDER BY      ob.outletcode,      ob.txdate,      ob.txno,      obmat.detailorderno;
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

## POSG/101/filter_pos_listing_date.jsp — POSG101 รายการขาย - ตามวันที่

- เมนู: POSG101 รายการขาย - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/101/filter_pos_listing_date.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/101/POSG101.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, createtime, txno, refdocno, status, remark, outletcode, outletname, materialcode, materialname, weight, quantity, code, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, vat_businesspartner_name
- variables (สูตรรวม/คำนวณ): `SUM_weight` Sum/Group = ``; `SUM_weight_1` Sum = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `SUM_weight_outlet` Sum/Group = ``; `SUM_amount_outlet` Sum/Group = ``; `SUM_discount_amount_outlet` Sum/Group = ``; `SUM_extra_discount_amount_outlet` Sum/Group = ``; `SUM_netamount_before_vat_outlet` Sum/Group = ``; `SUM_vat_amount_outlet` Sum/Group = ``; `SUM_netamount_after_vat_outlet` Sum/Group = ``; `sum_cash_outlet` Sum/Group = ``; `sum_credit_outlet` Sum/Group = ``; `sum_transfer_outlet` Sum/Group = ``; `sum_voucher_outlet` Sum/Group = ``; `sum_other_outlet` Sum/Group = ``; `sum_thirdparty_oulet` Sum/Group = ``; `sum_sumgl_outlet` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG101)

- REPORTCODE: `POSG101`
- REPORTNAME: `POSG101`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,status,remark,VAT_BUSINESSPARTNER_NAME,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,price,asso,company…`
- HEADERCAPTION: `วันที่เอกสาร, เลขที่เอกสาร, สถานะ, หมายเหตุ, ลูกค้า, รหัสพนักงานขาย, ชื่อพนักงานขาย, รหัสจุดขาย, ชื่อจุดขาย, รหัสสินค้า, ชื่อสินค้า, น้ำหนัก(กรัม), จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อนvat, vat, ราคาสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื่นๆ, หักรับคืน, มูลค่าทองรุปพรรณรับซื้อคืน, ราคาทองรูปพร…`
- backup_reportcode: `select ob.txtype, ob.txdate,  ob.createtime,  ob.txno as txno, ob.refdocno, ob.status, ob.remark,ob.`
- backup_reportname
: ` `

```sql
SELECT      ob.txtype AS txtype,      ob.txdate AS txdate,      ob.createtime AS createtime,        ob.txno AS txno,      ob.refdocno AS refdocno,      ob.status AS status,      ob.remark AS remark,      ob.outletcode AS outletcode,      ob.outletname AS outletname,        obmat.materialcode AS materialcode,      obmat.materialname AS materialname,      obmat.weight AS weight,        IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) AS quantity,        obmat.materialtypecode AS code,        ROUND(obmat.redemption_base_price, 2) AS price,      ROUND(ob.company_buyprice, 2) AS asso,        ROUND(obmat.amount + IFNULL(mat.amount, 0.00), 2) AS amount,      ROUND(obmat.discount_amount + IFNULL(mat.discount_amount, 0.00), 2) AS discount_amount,      ROUND(obmat.vat_amount + IFNULL(mat.vat_amount, 0.00), 2) AS vat_amount,      ROUND(obmat.netamount_before_vat + IFNULL(mat.netamount_before_vat, 0.00), 2) AS netamount_before_vat,      ROUND(obmat.netamount_after_vat + IFNULL(mat.netamount_after_vat, 0.00), 2) AS netamount_after_vat,        ROUND(IFNULL(obpay.sumcash, 0.00), 2) AS sumcash,      ROUND(IFNULL(obpay.sumcreditcard, 0.00), 2) AS sumcreditcard,      ROUND(IFNULL(obpay.sumvoucher, 0.00), 2) AS sumvoucher,      ROUND(IFNULL(obpay.sumtransfer, 0.00), 2) AS sumtransfer,      ROUND(IFNULL(obpay.sumgl, 0.00), 2) AS sumgl,      ROUND(IFNULL(obpay.sumthirdparty, 0.00), 2) AS sumthirdparty,      ROUND(IFNULL(obpay.sumother, 0.00), 2) AS sumother,        obmat.stocktypecode AS stocktypecode,        ob.salepersoncode AS salepersoncode,      ob.salepersonname AS salepersonname,        ROUND(obmat.extra_discount_amount + IFNULL(mat.extra_discount_amount, 0.00), 2) AS extra_discount_amount,        ob.vat_businesspartner_name AS vat_businesspartner_name,        ROUND(ob.company_sellprice, 2) AS company_sellprice  FROM view_pos_ob_header AS ob  INNER JOIN view_pos_ob_material AS obmat      ON ob.id = obmat.posoutbounddeliveryid  LEFT JOIN pos_obpay_report AS obpay      ON ob.txno = obpay.txno  LEFT JOIN temp_report_posob_material AS mat      ON mat.id = ob.id      AND mat.detailorderno = obmat.detailorderno  -- left join temp_report_association_redemption price  --     on price.valid_from <= ob.txdatetime  --     and price.materialtypecode = obmat.materialtypecode  --     and date_add(date(price.valid_from), interval 5 day) >= ob.txdatetime  -- left join temp_report_company_sellprice_valid as gb  --     on gb.valid_from <= ob.txdatetime  --     and date_add(date(gb.valid_from), interval 5 day) >= ob.txdatetime  WHERE      TRUE      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND obmat.materialcode <> ''      AND ob.txtype IN ('POSOB', 'POSOBIV', 'POSOBIVS')      AND IFNULL(obmat.special_materialtype, '') NOT IN ('goldfee')      AND obmat.materialtypecode NOT IN ('SMT40')  GROUP BY      ob.txno,      obmat.detailorderno  ORDER BY      ob.txdate,      ob.outletcode,      ob.txno,      obmat.detailorderno;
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

## POSG/102/filter_dayend_1.jsp — POSG102 รายการขายบัตรเครดิต - ตามจุดขาย

- เมนู: POSG102 รายการขายบัตรเครดิต - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/102/filter_dayend_1.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_fromdate_1`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_1`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `param_property`, `receivemethod_1`, `receivemethodcode`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/102/POSG102.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate_1` String; `filter_todate_1` String; `filter_saleoutlet_1` String; `detailorderno` String; `report_code` String; `sum_ob` String; `receivemethod_1` String; `report_by` String; `filter_receivemethod_credit` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\dayend\\"`; `total_ob` String; `fromdate` String; `todate` String; `receivemethodcode` String; `externalSQLWhereOutletCode` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_receivemethod_credit` String = `""`; `report_by` ; `report_by` 
- fields: txno, customer_name, outletcode, outletname, receivemethodcode, receivemethodname, paymentcardcode, paymentcardname, creditcardno, creditcardtypename, salepersoncode, salepersonname, credit_amount
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount_outlet` Sum/Group = ``; `sum_amount_report` Sum = ``; `sum_amount_receive` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG102)

- REPORTCODE: `POSG102`
- REPORTNAME: `POSG102`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,txno,customer_name,paymentcardname,creditcardtypename,receivemethodname,creditcardno,salepersonname,credit_amount`
- HEADERCAPTION: `รหัสจุดขาย,จุดขาย,เลขที่เอกสาร,ลูกค้า,ประเภทบัตร,ชนิดบัตร,เครื่องรูดบัตร,เลขที่บัตร,พนักงานขาย,จำนวนเงิน`
- backup_reportname
: ` `

```sql
SELECT    IF(ob.depstatus = 01, ob.internal_refdocno, ob.txno) AS txno,    ob.vat_businesspartner_name AS customer_name,    ob.outletcode,    ob.outletname,    obpay.receivemethodcode,    obpay.receivemethodname,    obpay.paymentcardcode,    obpay.paymentcardname,    obpay.creditcardno,    obpay.creditcardtypename,    ob.salepersoncode,    ob.salepersonname,    round(obpay.amount, 2) AS credit_amount  FROM    view_pos_ob_header AS ob    INNER JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid    LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id  WHERE    TRUE    AND ob.txtype IN ('POSOB')    AND ob.STATUS NOT IN ('cancel', '')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND (rm.is_creditcard != 'N' AND rm.is_thirdparty != 'Y')  GROUP BY    ob.txno  ORDER BY    ob.outletcode,    obpay.receivemethodcode,    ob.txno;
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

## POSG/103/filter_dayend_1.jsp — POSG103 รายการขายบัตรเครดิต - ตามวันที่

- เมนู: POSG103 รายการขายบัตรเครดิต - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/103/filter_dayend_1.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_fromdate_1`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_1`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `param_property`, `receivemethod_1`, `receivemethodcode`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/103/POSG103.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate_1` String; `filter_todate_1` String; `filter_saleoutlet_1` String; `detailorderno` String; `report_code` String; `sum_ob` String; `receivemethod_1` String; `report_by` String; `filter_receivemethod_credit` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\dayend\\"`; `total_ob` String; `fromdate` String; `todate` String; `receivemethodcode` String; `externalSQLWhereOutletCode` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_receivemethod_credit` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, customer_name, outletcode, outletname, receivemethodcode, receivemethodname, paymentcardcode, paymentcardname, creditcardno, creditcardtypename, salepersoncode, salepersonname, credit_amount
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount_receive` Sum/Group = ``; `sum_amount_txdate` Sum/Group = ``; `sum_amount_report` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG103)

- REPORTCODE: `POSG103`
- REPORTNAME: `POSG103`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outletcode,outletname,txno,customer_name,paymentcardname,creditcardtypename,receivemethodname,creditcardno,salepersonname,credit_amount`
- HEADERCAPTION: `วันที่,รหัสจุดขาย,จุดขาย,เลขที่เอกสาร,ลูกค้า,ประเภทบัตร,ชนิดบัตร,เครื่องรูดบัตร,เลขที่บัตร,พนักงานขาย,จำนวนเงิน`
- backup_reportname
: ` `

```sql
select  if(ob.depstatus = 01, ob.internal_refdocno, ob.txno) as txno  ,ob.txdate  ,ob.vat_businesspartner_name as customer_name  ,ob.outletcode,ob.outletname  ,obpay.receivemethodcode,obpay.receivemethodname  ,obpay.paymentcardcode,obpay.paymentcardname  ,obpay.creditcardno  ,obpay.creditcardtypename  ,ob.salepersoncode,ob.salepersonname  ,round(obpay.amount,2) as credit_amount    from view_pos_ob_header as ob  inner join view_pos_ob_paymentitem as obpay on ob.id=obpay.posoutbounddeliveryid  left join receivemethodreceivemethod as rm on obpay.receivemethodid=rm.id  where true  and ob.txtype in('POSOB')  and ob.status not in ('cancel','')  and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  and (rm.is_creditcard!='N' and rm.is_thirdparty !='Y')  group by ob.txno  ORDER BY  ob.txdate,obpay.receivemethodcode,ob.txno;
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

## POSG/104/filter_pos_listing.jsp — POSG104 รายการขายตามโปรโมชั่น

- เมนู: POSG104 รายการขายตามโปรโมชั่น
- ไฟล์ filter: `reportdefault/POSG/104/filter_pos_listing.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `method`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/104/POSG104.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2026"`; `filter_todate` String = `"31-12-2026"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"outletcode"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2, referencename, promotionname, promotion_mat
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `pay_amount`  = ``; `pay_amount_1`  = ``; `Diff_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_pay_amount_sort1` Sum/Group = ``; `SUM_pay_amount_sort2` Sum/Group = ``; `SUM_diff_sort1` Sum/Group = ``; `SUM_diff_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG104)

- REPORTCODE: `POSG104`
- REPORTNAME: `POSG104`
- PARAMETERFIELDNAME: `ExternalWhereClause,sort_order1,sort_order2,BUSINESSENTITYID`
- KEYVALUES: `txdate,txno,documentcategoryname,movname,outletname,salepersonname,status,remark,referencename,promotionname,materialcode,materialname,unitname,quantity,price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,promotion_mat`
- HEADERCAPTION: `วันที่เอกสาร,เลขที่เอกสาร,ประเภทรายการ,ประเภทเอกสาร,จุดขาย,ชื่อผู้ขาย,สถานะเอกสาร,หมายเหตุ,ผู้แนะนำ,โปรโมชั่นท้ายบิล,รหัสสินค้า,รายการสินค้า,หน่วย,จำนวน,ราคา,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,ยอดก่อน vat,vat,ยอดเงินสุทธิ,โปรโมชั่นรายการ`
- backup_reportname
: ` `

```sql
SELECT    ob.txtype AS txtype,    ob.txdate AS txdate,    ob.txno AS txno,    ob.refdocno AS refdocno,    ob.status AS status,    ob.remark AS remark,    ob.movementtypecode AS movcode,    ob.movementtypename AS movname,    ob.document_categorycode AS documentcategorycode,    ob.document_categoryname AS documentcategoryname,    ob.branchcode AS branchcode,    ob.branchname AS branchname,    ob.outletcode AS outletcode,    ob.outletname AS outletname,    ob.storagelocationcode AS storagelocationcode,    ob.storagelocationname AS storagelocationname,    obmat.materialcode AS materialcode,    obmat.materialname AS materialname,    obmat.order_unitcode AS unitcode,    obmat.order_unitname AS unitname,    IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) AS quantity,    obmat.price_per_unit AS price,    obmat.amount AS amount,    obmat.discount_amount AS discount_amount,    obmat.extra_discount_amount AS extra_discount_amount,    obmat.vat_amount AS vat_amount,    obmat.netamount_before_vat,    obmat.netamount_after_vat,    obpay.sumcash,    obpay.sumcreditcard,    obpay.sumvoucher,    obpay.sumtransfer,    obpay.sumgl,    obpay.sumthirdparty,    obpay.sumother,    obmat.stocktypecode,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    IF(      $P{sort_order1}= 'status',      ob.status,      IF(        $P{sort_order1}= 'txdate',        DATE_FORMAT(ob.txdate, '%Y-%m-%d'),        IF(          ($P{sort_order1}= 'outletcode' OR $P{sort_order1}= 'outlet'),          ob.outletcode,          IF(($P{sort_order1}= 'salepersonname' OR $P{sort_order1}= 'salepersoncode'), ob.salepersonname, '')        )      )    ) AS sort_field1,    IF(      $P{sort_order2}= 'status',      ob.status,      IF(        $P{sort_order2}= 'txdate',        DATE_FORMAT(ob.txdate, '%Y-%m-%d'),        IF(          ($P{sort_order2}= 'outletcode' OR $P{sort_order2}= 'outlet'),          ob.outletcode,          IF(($P{sort_order2}= 'salepersonname' OR $P{sort_order2}= 'salepersoncode'), ob.salepersonname, '')        )      )    ) AS sort_field2,    ob.referencename,    concat(ob.promotioncode, ' ', ob.promotionname) AS promotionname,    concat(obmat.promotioncode, ' ', obmat.promotionname) AS promotion_mat  FROM    view_pos_ob_header AS ob    LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid    LEFT JOIN temp_report_posoutbounddelivery AS obpay ON ob.txno = obpay.txno  WHERE    TRUE    AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND materialcode != ''    AND ob.txtype = 'POSOB'  ORDER BY    $P!{sort_order1},    $P!{sort_order2},    ob.txno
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

## POSG/105/filter_input_tax.jsp — POSG105 รายงานคะแนนสะสม

- เมนู: POSG105 รายงานคะแนนสะสม
- ไฟล์ filter: `reportdefault/POSG/105/filter_input_tax.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `filter_month`, `filter_year`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/105/POSG105.jrxml`

- parameters: `ExternalWhereClause` String = `"and true"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_year` String; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: id, code, name, membertype, point, phone, birthdate, address, city, zipcode, country, email, facebook, instagram, twitter, lineid, processyear, processmonth
- variables (สูตรรวม/คำนวณ): `No` Count = ``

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

## POSG/106/filter_pos_listing_outlet.jsp — POSG106 รายงานเปลี่ยนคืนสินค้า OB5

- เมนู: POSG106 รายงานเปลี่ยนคืนสินค้า OB5
- ไฟล์ filter: `reportdefault/POSG/106/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/106/POSG106.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, flow_refdocno, outletcode, outletname, salepersoncode, salepersonname, vat_businesspartnername, status, movementtypeCode, materialcode, materialname, quantity, price_per_unit, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, cash, transfer, other, gl
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `Diff` /Group = ``; `SUM_quantity_outlet` Sum/Group = ``; `SUM_amount_outlet` Sum/Group = ``; `SUM_discount_amount_outlet` Sum/Group = ``; `SUM_extra_discount_amount_outlet` Sum/Group = ``; `SUM_netamount_before_vat_outlet` Sum/Group = ``; `SUM_vat_amount_outlet` Sum/Group = ``; `SUM_netamount_after_vat_outlet` Sum/Group = ``; `sum_cash_outlet` Sum/Group = ``; `sum_transfer_outlet` Sum/Group = ``; `sum_other_outlet` Sum/Group = ``; `sum_sumgl_outlet` Sum/Group = ``; `cash` Sum/Group = ``; `transfer` Sum/Group = ``; `other` Sum/Group = ``; `gl` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG106)

- REPORTCODE: `POSG106`
- REPORTNAME: `POSG106`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,flow_refdocno,txdate,outletname,salepersonname,vat_businesspartnername,status,materialcode,materialname,quantity,price_per_unit,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,transfer,other,gl`
- HEADERCAPTION: `เลขที่เอกสาร, เลขที่เอกสารต้นทาง, วันที่เอกสาร, ชื่อจุดขาย, พนักงานขาย, ลูกค้า, สถานะ, รหัสสินค้า, ชื่อสินค้า, จำนวน, ราคาต่อหน่วย, มูลค่า, ส่วนลด, ส่วนลดเพิ่มเติม, มูลค่าก่อนvat, vat, มูลค่ารวม, เงินสด, เงินโอน, อื่นๆ, หักรับคืน`
- backup_reportname
: ` `

```sql
SELECT    a.txno AS txno,    a.txdate AS txdate,    a.flow_refdocno,    a.outletcode AS outletcode,    a.outletname AS outletname,    a.salepersoncode,    a.salepersonname,    a.vat_businesspartnername,    a.status AS status,    b.materialcode,    b.materialname,    IF(b.stocktypecode = 'Normal Stock Item', b.quantity, 0) AS quantity,    b.price_per_unit,    b.amount,    b.discount_amount,    b.extra_discount_amount,    b.netamount_before_vat,    b.vat_amount,    b.netamount_after_vat,    ifnull(c.cash, 0.00) AS cash,    ifnull(c.transfer, 0.00) AS transfer,    ifnull(c.other, 0.00) AS other,    ifnull(c.gl, 0.00) AS gl  FROM    view_pos_ob_header a    LEFT JOIN view_pos_ob_material b ON b.posoutbounddeliveryid = a.id    LEFT JOIN (      SELECT        id,        100 AS detail,        paymentmethodcode,        paymentmethodname,        sum(cash) AS cash,        sum(transfer) AS transfer,        sum(other) AS other,        sum(gl) AS gl      FROM        (          SELECT            a.id,            a.txno,            c.paymentmethodcode,            c.paymentmethodname,            IF(d.is_cash = 'Y', c.medium_amount, 0.00) AS cash,            IF(d.is_transfer = 'Y', c.medium_amount, 0.00) AS transfer,            IF(d.is_check = 'Y', c.medium_amount, 0.00) +            IF(d.is_thirdparty = 'Y', c.medium_amount, 0.00) +            IF(d.is_creditcard = 'Y', c.medium_amount, 0.00) AS other,            IF(d.is_gl = 'Y', c.medium_amount, 0.00) AS gl          FROM            view_pos_ob_header a            LEFT JOIN posoutbounddeliveryposoutbounddeliveryreturnpaymentitem c ON c.posoutbounddeliveryid = a.id            LEFT JOIN paymentmethodpaymentmethod d ON d.id = c.paymentmethodid          WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND            a.movementtypecode = 'POS-OB-07'          GROUP BY            a.txno,            c.detailorderno        ) AS pay      GROUP BY        id    ) AS c ON c.id = a.id    AND c.detail = b.detailorderno  WHERE    TRUE    AND a.movementtypecode = 'POS-OB-07'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    a.txdate,    a.txno,    b.detailorderno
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

## POSG/107/filter_pos_listing_outlet.jsp — POSG107 รายงานสรุปการรับบัตรเครดิต

- เมนู: POSG107 รายงานสรุปการรับบัตรเครดิต
- ไฟล์ filter: `reportdefault/POSG/107/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/107/POSG107.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_saleperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_saleperson` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, vat_businesspartner_name, detailorderno, receivemethodcode, receivemethodname, paymentcardcode, paymentcardname, creditcardtypecode, creditcardtypename, salepersonname, amount, creditcardno
- variables (สูตรรวม/คำนวณ): `No` Count/Group = ``; `amount` Sum/Group = ``; `amount_sum` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG107)

- REPORTCODE: `POSG107`
- REPORTNAME: `POSG107`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,txdate,txno,vat_businesspartner_name,receivemethodcode,receivemethodname,paymentcardcode,paymentcardname,creditcardtypecode,creditcardtypename,creditcardno,salepersonname,amount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,เลขที่เอกสาร,ลูกค้า,รหัสวิธีรับชำระ,ชื่อวิธีรับชำระ,รหัสชนิดบัตร,ชื่อชนิดบัตร,รหัสประเภทบัตรเครดิต,ชื่อประเภทบัตรเครดิต,เลขที่บัตร,พนักงานขาย,จำนวนเงิน`
- backup_reportname
: ` `

```sql
SELECT    a.txno AS txno,    a.txdate AS txdate,    a.outletcode AS outletcode,    a.outletname AS outletname,    a.vat_businesspartner_name,    b.detailorderno,    b.receivemethodcode,    b.receivemethodname,    b.paymentcardcode,    b.paymentcardname,    b.creditcardtypecode,    b.creditcardtypename,    a.salepersonname  AS salepersonname,    sum(b.amount) AS amount,    b.creditcardno  FROM    view_pos_ob_header a    INNER JOIN view_pos_ob_paymentitem b ON b.POSOUTBOUNDDELIVERYID = a.id    LEFT JOIN receivemethodreceivemethod c ON c.id = b.receivemethodid  WHERE    TRUE    AND c.is_creditcard = 'Y'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    txno,    paymentcardid,    creditcardtypeid         UNION  SELECT    a.txno,    a.txdate,    a.outletcode,    a.outletname,    a.vat_businesspartner_name,    b.detailorderno,    b.receivemethodcode,    b.receivemethodname,    b.paymentcardcode,    b.paymentcardname,    b.creditcardtypecode,    b.creditcardtypename,    a.salepersonname,    sum(b.amount) AS amount,    '' AS creditcardno  FROM    view_sd_so_header a    INNER JOIN view_sd_so_receiveitem b ON b.saleorderid = a.saleorderid    LEFT JOIN receivemethodreceivemethod c ON c.id = b.receivemethodid  WHERE    TRUE    AND c.is_creditcard = 'Y'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    txno,    paymentcardid,    creditcardtypeid  ORDER BY    outletcode,    txdate,    txno,    detailorderno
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

## POSG/108/filter_pos_listing_outlet.jsp — POSG108 รายงานสรุปการโอนเงิน

- เมนู: POSG108 รายงานสรุปการโอนเงิน
- ไฟล์ filter: `reportdefault/POSG/108/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/108/POSG108.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_saleperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_saleperson` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, vat_businesspartner_name, detailorderno, receivemethodcode, receivemethodname, bankcode, bankname, bankbookcode, bankbookname, salepersonname, amount
- variables (สูตรรวม/คำนวณ): `No` Count/Group = ``; `amount` Sum/Group = ``; `amount_sum` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG108)

- REPORTCODE: `POSG108`
- REPORTNAME: `POSG108`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,txdate,txno,vat_businesspartner_name,receivemethodcode,receivemethodname,bankcode,bankname,bankbookcode,bankbookname,salepersonname,amount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,เลขที่เอกสาร,ลูกค้า,รหัสวิธีรับชำระ,ชื่อวิธีรับชำระ,รหัสธนาคาร,ชื่อธนาคาร,เลขที่บัญชี,ชื่อบัญชี,ลูกค้า,จำนวนเงิน`
- backup_reportname
: ` `

```sql
SELECT    a.txno AS txno,    a.txdate AS txdate,    a.outletcode AS outletcode,    a.outletname AS outletname,    a.vat_businesspartner_name AS vat_businesspartner_name,    b.detailorderno,    b.receivemethodcode,    b.receivemethodname,    d.bankcode,    d.bankname,    d.CODE AS bankbookcode,    d.NAME AS bankbookname,    a.salepersonname AS salepersonname,    sum(b.amount) AS amount  FROM    view_pos_ob_header a    INNER JOIN view_pos_ob_paymentitem b ON b.POSOUTBOUNDDELIVERYID = a.id    LEFT JOIN receivemethodreceivemethod c ON c.id = b.receivemethodid    LEFT JOIN bankbookbankbook d ON d.id = c.bankbookid  WHERE    TRUE    AND c.is_transfer = 'Y'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    a.txno,    b.receivemethodcode UNION  SELECT    a.txno,    a.txdate,    a.outletcode,    a.outletname,    a.vat_businesspartner_name,    b.detailorderno,    b.receivemethodcode,    b.receivemethodname,    d.bankcode,    d.bankname,    d.CODE AS bankbookcode,    d.NAME AS bankbookname,    a.salepersonname AS salepersonname,    sum(b.amount) AS amount  FROM    view_sd_so_header a    INNER JOIN view_sd_so_receiveitem b ON b.saleorderid = a.saleorderid    LEFT JOIN receivemethodreceivemethod c ON c.id = b.receivemethodid    LEFT JOIN bankbookbankbook d ON d.id = c.bankbookid  WHERE    TRUE    AND c.is_transfer = 'Y'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    a.txno,    b.receivemethodcode  ORDER BY    outletcode,    txdate,    txno,    detailorderno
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

## POSG/109/filter_outbound5_summary_mat.jsp — POSG109 รายงานสรุปยอดขายตามประเภทสินค้า

- เมนู: POSG109 รายงานสรุปยอดขายตามประเภทสินค้า
- ไฟล์ filter: `reportdefault/POSG/109/filter_outbound5_summary_mat.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `jrQueryClassName`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/109/POSG109.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_todate` String = `"31-12-2013"`; `filter_fromdate` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_department` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `filter_supplier` String = `"%"`; `filter_matcode` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_movement_type` String; `filter_document_date` String; `filter_document_status` String; `filter_customer_group` String; `filter_customer` String; `filter_sales_group` String; `filter_salesperson` String; `filter_outlet` String; `filter_branch` String; `filter_storage_location` String; `filter_property` String; `filter_storagelocation_from` String; `filter_movementtype` String; `filter_documentcategory` String; `filter_saleoutlet` String; `filter_deliveryplace_branch` String; `filter_saleperson` String; `filter_refdocno` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_documentcategory` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_movementtype` String = `""`; `_badges_filter_saleperson` String = `""`; `_badges_filter_refdocno` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, txtype, movementtypecode, movementtypename, materialtypecode, materialtypename, materialcode, materialname, redemption_base_price, quantity, price_per_unit, weight, amount, discount_amount, netamount_before_vat, vat_amount, netamount_after_vat
- variables (สูตรรวม/คำนวณ): `quantity` Sum/Group = ``; `amount` Sum/Group = ``; `discount_amount` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `netamount_after_vat` Sum/Group = ``; `quantity_1` Sum = ``; `amount_1` Sum = ``; `discount_amount_1` Sum = ``; `netamount_before_vat_1` Sum = ``; `vat_amount_1` Sum = ``; `netamount_after_vat_1` Sum = ``; `weight` Sum/Group = ``; `weight_1` Sum = ``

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

## POSG/110/filter_outbound5_summary_mat.jsp — POSG110 รายงานสรุปสินค้าขายตามกลุ่มสินค้า

- เมนู: POSG110 รายงานสรุปสินค้าขายตามกลุ่มสินค้า
- ไฟล์ filter: `reportdefault/POSG/110/filter_outbound5_summary_mat.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/110/POSG110.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_todate` String = `"31-12-2013"`; `filter_fromdate` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_department` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `filter_supplier` String = `"%"`; `filter_matcode` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_movement_type` String; `filter_document_date` String; `filter_document_status` String; `filter_customer_group` String; `filter_customer` String; `filter_sales_group` String; `filter_salesperson` String; `filter_outlet` String; `filter_branch` String; `filter_storage_location` String; `filter_property` String; `filter_storagelocation_from` String; `filter_movementtype` String; `filter_documentcategory` String; `filter_saleoutlet` String; `filter_deliveryplace_branch` String; `filter_saleperson` String; `filter_refdocno` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_todate` String = `""`; `report_by` 
- fields: MATERIAL_CODE, MATERIAL_NAME, WEIGHT, UNIT, GROUP_CODE_NAME, GROUP_CODE, GROUP_NAME, OUTLET, QUANTITY, PRICE, SUM_AMOUNT
- variables (สูตรรวม/คำนวณ): `SUM_QUANTITY` Sum/Group = ``; `SUM_WEIGHT` Sum/Group = ``; `SUM_PRICE` Sum/Group = ``; `SUM_GROUP_AMOUNT` Sum/Group = ``; `TOTAL_QUANTITY` Sum = ``; `TOTAL_WEIGHT` Sum = ``; `TOTAL_PRICE` Sum = ``; `TOTAL_AMOUNT` Sum = ``; `COUNT_MATERIAL` Count = ``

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

## POSG/111/filter_posob_sel100.jsp — POSG111 รายงานภาษีขาย

- เมนู: POSG111 รายงานภาษีขาย
- ไฟล์ filter: `reportdefault/POSG/111/filter_posob_sel100.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `externalSQLWhere`, `filter_month`, `filter_year`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/111/tax_address.jrxml`

- parameters: `ExternalWhereClause` String; `yearSelect` Integer; `monthSelect` Integer; `report_by` String; `reportCode` String; `BUSINESSENTITYID` String = `red.report.security.ReportEntityContext.entityId()`
- fields: company_name_th, company_taxid, company_address_th1

#### `reportdefault/POSG/111/tax_posob.jrxml`

- parameters: `ExternalWhereClause` String; `yearSelect` Integer = `2026`; `monthSelect` Integer = `02`; `report_by` String; `reportCode` String; `filter_saleoutlet` String; `report_code` String; `report_name` String; `path_logo` String; `report_company` String; `reportName` String; `sort_order1` String; `sort_order2` String; `sort_order3` String; `reportType` String; `txtype` String; `txno` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` ; `report_by` ; `report_by` 
- fields: txdate, txno, vat_businesspartner_name, company_sellprice, materialcode, materialname, weight, material_categorycode, amount, netamount_before_vat, vat_base, vat_amount, netamount_after_vat, vat_month, vat_year, price
- variables (สูตรรวม/คำนวณ): `weight` Sum = ``; `amount` Sum = ``; `netamount_before_vat` Sum = ``; `vat_base` Sum = ``; `vat_amount` Sum = ``; `netamount_after_vat` Sum = ``; `sum_gold_price` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG111)

- REPORTCODE: `POSG111`
- REPORTNAME: `POSG111`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,vat_businesspartner_name,company_sellprice,weight,amount,netamount_before_vat,price,vat_base,vat_amount,netamount_after_vat`
- HEADERCAPTION: `วันที่เอกสาร,เล่มที่/เลขที่,ชื่อผู้ซื้อสินค้า/ผู้รับบริการ,ราคาทองบาทละ,น้ำหนัก,มูลค่าสินค้าหรือบริการ,ฐานภาษีไม่รวมคำนวณ,ทองรูปพรรณรับซื้อคืน,มูลค่าฐานภาษี,ภาษีมูลค่าเพิ่ม,รวมเงินรับสุทธิ`
- backup_reportname
: ` `

```sql
SELECT    a.txdate AS txdate,    a.txno AS txno,    a.vat_businesspartner_name AS vat_businesspartner_name,    a.company_sellprice AS company_sellprice,    sum(IF(b.material_categorycode = 'P', b.weight, 0)) AS weight,    a.amount,    a.netamount_before_vat AS netamount_before_vat,    IF(      a.vat_type = 1,      a.vat_base_amount_include - a.vat_amount,      IF(a.vat_type = 2, a.vat_base_amount_exclude, IF(a.vat_type = 0, a.vat_base_amount_include, ''))    ) AS vat_base,    a.vat_amount AS vat_amount,    a.netamount_after_vat AS netamount_after_vat,    round(sum(b.redemption_base_price), 2) AS price  FROM    view_pos_ob_header a    LEFT JOIN view_pos_ob_material b ON b.posoutbounddeliveryid = a.id  WHERE    a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')    AND a.STATUS NOT IN ('cancel')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    a.txno    UNION ALL  SELECT    '' AS txdate,    '' AS txno,    '' AS vat_businesspartner_name,    'รวมทั้งหมด' AS company_sellprice,    round(sum(IF(b.material_categorycode = 'P', b.weight, 0)), 2) AS weight,    (      SELECT        sum(a.amount)      FROM        view_pos_ob_header a      WHERE        a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')        AND a.STATUS NOT IN ('cancel')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    ) AS amount,    (      SELECT        sum(a.netamount_before_vat)      FROM        view_pos_ob_header a      WHERE        a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')        AND a.STATUS NOT IN ('cancel')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    ) AS netamount_after_vat,    (      SELECT        sum(          IF(            vat_type = 1,            a.vat_base_amount_include - a.vat_amount,            IF(a.vat_type = 2, a.vat_base_amount_exclude, IF(a.vat_type = 0, a.vat_base_amount_include, ''))          )        )      FROM        view_pos_ob_header a      WHERE        a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')        AND a.STATUS NOT IN ('cancel')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    ) AS vat_base,    (      SELECT        sum(a.vat_amount)      FROM        view_pos_ob_header a      WHERE        a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')        AND a.STATUS NOT IN ('cancel')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    ) AS vat_amount,    (      SELECT        sum(a.netamount_after_vat)      FROM        view_pos_ob_header a      WHERE        a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')        AND a.STATUS NOT IN ('cancel')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    ) AS netamount_after_vat,    round(sum(b.redemption_base_price), 2) AS price  FROM    view_pos_ob_header a    LEFT JOIN view_pos_ob_material b ON b.posoutbounddeliveryid = a.id    LEFT JOIN (SELECT a.id, a.txno FROM view_pos_ob_header a) AS amt ON amt.id = a.id  WHERE    a.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')    AND a.STATUS NOT IN ('cancel')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    txno;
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

## POSG/112-1/filter_output_tax_detail.jsp — POSG112-1 รายงานภาษีขายประจำเดือน (สำนักงานใหญ่)

- เมนู: POSG112-1 รายงานภาษีขายประจำเดือน (สำนักงานใหญ่)
- ไฟล์ filter: `reportdefault/POSG/112-1/filter_output_tax_detail.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `externalSQLWhere`, `filter_month`, `filter_year`, `outlet`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/112-1/POSG112-1.jrxml`

- parameters: `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `formname` String; `status` String; `ExternalWhereClause` String = `"1=1"`; `filter_year` String; `filter_month` String; `report_by` String; `monthSelect` Integer; `yearSelect` Integer; `report_code` String; `report_name` String; `outlet` String; `BUSINESSENTITYID` String
- fields: branchid, branchcode, branchname, businessplacecode, businessplacename, address, taxid, outletcode, companyname_th, txdate, txno, vat_businesspartner_name, vat_businesspartner_taxid, vat_businesspartner_vatbranch, materialcode, materialname, netamount_after_vat, netamount_before_vat, vat_base_amount_include, vat_amount, remark
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``; `status`  = ``; `name_th_main`  = ``; `fromcode`  = ``; `TotalTxno` Count/Group = ``; `netamount_after_vat` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `vat_base_amount_include` Sum/Group = ``

#### `reportdefault/POSG/112-1/POSG112-1_detail.jrxml`

- parameters: `ExternalWhereClause` String; `todate` String = `"2010-07-01"`; `fromdate` String = `"2010-01-01"`; `filter_year` String; `filter_month` String; `BUSINESSENTITYID` String = `""`
- fields: txdate, txno, vat_businesspartner_name, vat_businesspartner_taxid, vat_businesspartner_vatbranch, materialcode, materialname, netamount_after_vat, netamount_before_vat, vat_base_amount_include, vat_amount, remark
- variables (สูตรรวม/คำนวณ): `TotalTxno` Count = ``; `netamount_after_vat` Sum = ``; `netamount_before_vat` Sum = ``; `vat_amount` Sum = ``; `vat_base_amount_include` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG112-1)

- REPORTCODE: `POSG112-1`
- REPORTNAME: `POSG112-1`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,txno,vat_businesspartner_name,vat_businesspartner_taxid,vat_businesspartner_vatbranch,materialcode,materialname,weight,netamount_after_vat,netamount_before_vat,vat_base_amount_include,vat_amount,remark`
- HEADERCAPTION: `วันที่เอกสาร,เลขที่/เล่มที่,ชื่อผู้ซื้อสินค้า/ผู้รับบริการ,เลขประจำตัวผู้เสียภาษีของผู้ซื้อสินค้า/ผู้รับบริการ,สถานประกอบการ,รหัสสินค้า,รายการสินค้า,น้ำหนัก(กรัม),ราคาขายทองรูปพรรณ,มูลค่าของฐานภาษีที่ไม่ต้องนำมารวมคำนวณ,มูลค่าของฐานภาษีที่ต้องเสียภาษี,ภาษีมูลค่าเพิ่ม,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT      h.txdate,      h.txno,      h.vat_businesspartner_name,      h.vat_businesspartner_taxid,      h.vat_businesspartner_vatbranch,      i.materialcode,      i.materialname,      SUM(IF(i.material_categorycode = 'P', i.weight, 0.00)) AS weight,      h.netamount_after_vat,      h.netamount_before_vat,      IF(h.vat_type = 1, h.vat_base_amount_include - h.vat_amount,         IF(h.vat_type = 2, h.vat_base_amount_exclude,            IF(h.vat_type = 0, h.vat_base_amount_include, ''))) AS vat_base_amount_include,      h.vat_amount,      h.remark  FROM view_pos_ob_header AS h  INNER JOIN view_pos_ob_item AS i ON i.posoutbounddeliveryid = h.id  WHERE TRUE      AND h.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')      AND h.status NOT IN ('cancel')      AND $P!{ExternalWhereClause} and h.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY h.txno  ORDER BY h.txno, i.detailorderno;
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

## POSG/112/filter_output_tax_detail.jsp — POSG112 รายงานภาษีขายประจำเดือน

- เมนู: POSG112 รายงานภาษีขายประจำเดือน
- ไฟล์ filter: `reportdefault/POSG/112/filter_output_tax_detail.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `externalSQLWhere`, `filter_month`, `filter_year`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/112/POSG112.jrxml`

- parameters: `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `formname` String; `status` String; `ExternalWhereClause` String = `"1=1"`; `filter_year` String; `filter_month` String; `report_by` String; `monthSelect` Integer; `yearSelect` Integer; `report_code` String; `report_name` String; `outlet` String; `BUSINESSENTITYID` String
- fields: branchid, branchcode, branchname, businessplacecode, businessplacename, address, taxid, outletcode, companyname_th, txdate, txno, vat_businesspartner_name, vat_businesspartner_taxid, vat_businesspartner_vatbranch, materialcode, materialname, netamount_after_vat, netamount_before_vat, vat_base_amount_include, vat_amount, remark
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``; `status`  = ``; `name_th_main`  = ``; `fromcode`  = ``; `TotalTxno` Count/Group = ``; `netamount_after_vat` Sum/Group = ``; `netamount_before_vat` Sum/Group = ``; `vat_amount` Sum/Group = ``; `vat_base_amount_include` Sum/Group = ``

#### `reportdefault/POSG/112/POSG112_detail.jrxml`

- parameters: `ExternalWhereClause` String; `todate` String = `"2010-07-01"`; `fromdate` String = `"2010-01-01"`; `filter_year` String; `filter_month` String; `BUSINESSENTITYID` String = `""`
- fields: txdate, txno, vat_businesspartner_name, vat_businesspartner_taxid, vat_businesspartner_vatbranch, materialcode, materialname, netamount_after_vat, netamount_before_vat, vat_base_amount_include, vat_amount, remark
- variables (สูตรรวม/คำนวณ): `TotalTxno` Count = ``; `netamount_after_vat` Sum = ``; `netamount_before_vat` Sum = ``; `vat_amount` Sum = ``; `vat_base_amount_include` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG112)

- REPORTCODE: `POSG112`
- REPORTNAME: `POSG112`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,txno,vat_businesspartner_name,vat_businesspartner_taxid,vat_businesspartner_vatbranch,materialcode,materialname,weight,netamount_after_vat,netamount_before_vat,vat_base_amount_include,vat_amount,remark`
- HEADERCAPTION: `วันที่เอกสาร,เลขที่/เล่มที่,ชื่อผู้ซื้อสินค้า/ผู้รับบริการ,เลขประจำตัวผู้เสียภาษีของผู้ซื้อสินค้า/ผู้รับบริการ,สถานประกอบการ,รหัสสินค้า,รายการสินค้า,น้ำหนัก(กรัม),ราคาขายทองรูปพรรณ,มูลค่าของฐานภาษีที่ไม่ต้องนำมารวมคำนวณ,มูลค่าของฐานภาษีที่ต้องเสียภาษี,ภาษีมูลค่าเพิ่ม,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT      h.txdate,      h.txno,      h.vat_businesspartner_name,      h.vat_businesspartner_taxid,      h.vat_businesspartner_vatbranch,      i.materialcode,      i.materialname,      SUM(IF(i.material_categorycode = 'P', i.weight, 0.00)) AS weight,      h.netamount_after_vat,      h.netamount_before_vat,      IF(h.vat_type = 1, h.vat_base_amount_include - h.vat_amount,         IF(h.vat_type = 2, h.vat_base_amount_exclude,            IF(h.vat_type = 0, h.vat_base_amount_include, ''))) AS vat_base_amount_include,      h.vat_amount,      h.remark  FROM view_pos_ob_header AS h  INNER JOIN view_pos_ob_item AS i ON i.posoutbounddeliveryid = h.id  WHERE TRUE      AND h.movementtypecode IN ('POS-OB-01G', 'POS-OB-01GN')      AND h.status NOT IN ('cancel')      AND $P!{ExternalWhereClause} and h.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY h.txno  ORDER BY h.txno, i.detailorderno;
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

## POSG/113/filter_pos_listing_outlet.jsp — POSG113 ยกเลิกรายการขาย

- เมนู: POSG113 ยกเลิกรายการขาย
- ไฟล์ filter: `reportdefault/POSG/113/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/113/POSG113.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, materialcode, materialname, quantity, price, amount, discount_amount, vat_amount, sumother, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, netamount_after_vat, stocktypecode, sumgl, salepersoncode, salepersonname, sumthirdparty, extra_discount_amount, outletcode, outletname, VAT_BUSINESSPARTNER_NAME, weight
- variables (สูตรรวม/คำนวณ): `SUM_weight` Sum/Group = ``; `SUM_weight_1` Sum = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `SUM_weight_outlet` Sum/Group = ``; `SUM_amount_outlet` Sum/Group = ``; `SUM_discount_amount_outlet` Sum/Group = ``; `SUM_extra_discount_amount_outlet` Sum/Group = ``; `SUM_netamount_before_vat_outlet` Sum/Group = ``; `SUM_vat_amount_outlet` Sum/Group = ``; `SUM_netamount_after_vat_outlet` Sum/Group = ``; `sum_cash_outlet` Sum/Group = ``; `sum_credit_outlet` Sum/Group = ``; `sum_transfer_outlet` Sum/Group = ``; `sum_voucher_outlet` Sum/Group = ``; `sum_other_outlet` Sum/Group = ``; `sum_thirdparty_oulet` Sum/Group = ``; `sum_sumgl_outlet` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG113)

- REPORTCODE: `POSG113`
- REPORTNAME: `POSG113`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,status,remark,VAT_BUSINESSPARTNER_NAME,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,price,asso,company…`
- HEADERCAPTION: `วันที่เอกสาร, เลขที่เอกสาร, สถานะ, หมายเหตุ, ลูกค้า, รหัสพนักงานขาย, ชื่อพนักงานขาย, รหัสจุดขาย, ชื่อจุดขาย, รหัสสินค้า, ชื่อสินค้า, น้ำหนัก(กรัม), จำนวนเงิน, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อนvat, vat, ราคาสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื่นๆ, หักรับคืน, มูลค่าทองรูปพรรณรับซื้อคืน, ราคาทองรูปพร…`
- backup_reportname
: ` `

```sql
select       ob.txtype, ob.txdate,      ob.createtime,      ob.txno as txno, ob.refdocno, ob.status, ob.remark, ob.outletcode, ob.outletname,      obmat.materialcode as materialcode,      obmat.materialname as materialname,      obmat.weight,      if(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) as quantity,      obmat.materialtypecode as code,      round(obmat.redemption_base_price, 2) as price,      round(ob.company_buyprice, 2) as asso,      round(obmat.amount + ifnull(mat.amount, 0.00), 2) as amount,      round(obmat.discount_amount + ifnull(mat.discount_amount, 0.00), 2) as discount_amount,      round(obmat.vat_amount + ifnull(mat.vat_amount, 0.00), 2) as vat_amount,      round(obmat.netamount_before_vat + ifnull(mat.netamount_before_vat, 0.00), 2) as netamount_before_vat,      round(obmat.netamount_after_vat + ifnull(mat.netamount_after_vat, 0.00), 2) as netamount_after_vat,      round(ifnull(obpay.sumcash, 0.00), 2) as sumcash,      round(ifnull(obpay.sumcreditcard, 0.00), 2) as sumcreditcard,      round(ifnull(obpay.sumvoucher, 0.00), 2) as sumvoucher,      round(ifnull(obpay.sumtransfer, 0.00), 2) as sumtransfer,      round(ifnull(obpay.sumgl, 0.00), 2) as sumgl,      round(ifnull(obpay.sumthirdparty, 0.00), 2) as sumthirdparty,      round(ifnull(obpay.sumother, 0.00), 2) as sumother,      obmat.stocktypecode,      ob.salepersoncode,      ob.salepersonname,      ob.movementtypecode,      ob.storagelocationcode,      ob.deliveryplacecode,      ob.branchcode,      ob.distributionchannelcode,      round(obmat.extra_discount_amount + ifnull(mat.extra_discount_amount, 0.00), 2) as extra_discount_amount,      ob.VAT_BUSINESSPARTNER_NAME,      round(ob.company_sellprice, 2) as company_sellprice  from view_pos_ob_header as ob  inner join view_pos_ob_item as obmat on ob.id = obmat.posoutbounddeliveryid  left join pos_obpay_report as obpay on ob.txno = obpay.txno  left join temp_report_posob_material as mat       on mat.id = ob.id       and mat.detailorderno = obmat.detailorderno  left join temp_report_association_redemption as price       on price.valid_from <= ob.txdatetime       and price.materialtypecode = obmat.materialtypecode      and DATE_ADD(date(price.valid_from), INTERVAL 5 DAY) >= ob.txdatetime  left join temp_report_company_sellprice_valid as gb       on gb.valid_from <= ob.txdatetime      and DATE_ADD(date(gb.valid_from), INTERVAL 5 DAY) >= ob.txdatetime  where TRUE  and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  and obmat.materialcode != ''  and ob.txtype in ('POSOB', 'POSOBIV', 'POSOBIVS')  and ifnull(obmat.special_materialtype, '') not in ('goldfee')  and obmat.materialtypecode not in ('SMT40')  and ob.status in ('cancel')  group by ob.txno, obmat.detailorderno  order by ob.outletcode, ob.txdate, ob.txno, obmat.detailorderno;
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

## POSG/114/filter_pos_summary_outlet.jsp — POSG114 สรุปยอดขาย - ตามจุดขาย

- เมนู: POSG114 สรุปยอดขาย - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/114/filter_pos_summary_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/114/POSG114.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, bill, sum_quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, extra_discount_amount, sumgl, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG114)

- REPORTCODE: `POSG114`
- REPORTNAME: `POSG114`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,sum_quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `รหัสจุดขาย, ชื่อจุดขาย, จำนวนบิล, จำนวนชิ้น, มูลค่า, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อนvat, vat, ราคาสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื่นๆ, หักรับคืน`
- backup_reportname
: ` `

```sql
SELECT txno, txdate, outletcode, outletname      ,COUNT(DISTINCT txno) AS bill      ,quantity AS sum_quantity      ,SUM(price) AS price      ,SUM(asso) AS asso      ,SUM(amount) AS amount      ,SUM(discount_amount) AS discount_amount      ,SUM(extra_discount_amount) AS extra_discount_amount      ,SUM(vat_amount) AS vat_amount      ,SUM(netamount_after_vat) AS netamount      ,SUM(netamount_before_vat) AS netamount_before_vat      ,SUM(sumcash) AS sumcash      ,SUM(sumcreditcard) AS sumcreditcard      ,SUM(sumvoucher) AS sumvoucher      ,SUM(sumthirdparty) AS sumthirdparty      ,SUM(sumtransfer) AS sumtransfer      ,SUM(sumgl) AS sumgl      ,SUM(sumother) AS sumother  FROM (      SELECT txno, txdate, outletcode, outletname          ,COUNT(DISTINCT txno) AS bill          ,quantity          ,SUM(price) AS price          ,SUM(asso) AS asso          ,SUM(amount) AS amount          ,SUM(discount_amount) AS discount_amount          ,SUM(extra_discount_amount) AS extra_discount_amount          ,SUM(vat_amount) AS vat_amount          ,SUM(netamount_after_vat) AS netamount_after_vat          ,SUM(netamount_before_vat) AS netamount_before_vat          ,sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, sumgl, sumother      FROM (          SELECT              ob.txtype,              ob.txdate,              ob.createtime,              ob.txno,              ob.refdocno,              ob.status,              ob.remark,              ob.outletcode,              ob.outletname,              ob.movementtypecode,              ob.storagelocationcode,              ob.deliveryplacecode,              ob.branchcode,              ob.distributionchannelcode,              obmat.materialcode,              obmat.materialname,              obmat.weight,              obmat.materialtypecode AS code,              ROUND(obmat.redemption_base_price, 2) AS price,              ROUND(price.association_redemption_price, 2) AS asso,              ROUND(obmat.amount + IFNULL(mat.amount, 0.00), 2) AS amount,              ROUND(obmat.discount_amount + IFNULL(mat.discount_amount, 0.00), 2) AS discount_amount,              ROUND(obmat.vat_amount + IFNULL(mat.vat_amount,0.00),2) as vat_amount,              ROUND(obmat.netamount_before_vat + IFNULL(mat.netamount_before_vat, 0.00), 2) AS netamount_before_vat,              ROUND(obmat.netamount_after_vat + IFNULL(mat.netamount_after_vat, 0.00), 2) AS netamount_after_vat,              ROUND(IFNULL(obpay.sumcash, 0.00), 2) AS sumcash,              ROUND(IFNULL(obpay.sumcreditcard, 0.00), 2) AS sumcreditcard,              ROUND(IFNULL(obpay.sumvoucher, 0.00), 2) AS sumvoucher,              ROUND(IFNULL(obpay.sumtransfer, 0.00), 2) AS sumtransfer,              ROUND(IFNULL(obpay.sumgl, 0.00), 2) AS sumgl,              ROUND(IFNULL(obpay.sumthirdparty, 0.00), 2) AS sumthirdparty,              ROUND(IFNULL(obpay.sumother, 0.00), 2) AS sumother,              obmat.stocktypecode,              ob.salepersoncode,              ob.salepersonname,              ROUND(obmat.extra_discount_amount + IFNULL(mat.extra_discount_amount, 0.00), 2) AS extra_discount_amount,              ob.vat_businesspartner_name,              (                  SELECT COUNT(m.quantity)                  FROM view_pos_ob_header h                  INNER JOIN view_pos_ob_item m ON m.posoutbounddeliveryid = h.id                  WHERE TRUE                      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and h.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                      AND m.material_categorycode = 'P'              ) AS quantity          FROM view_pos_ob_header AS ob          INNER JOIN view_pos_ob_item AS obmat              ON obmat.posoutbounddeliveryid = ob.id          LEFT JOIN pos_obpay_report AS obpay              ON obpay.txno = ob.txno          LEFT JOIN temp_report_posob_material AS mat              ON mat.id = ob.id              AND mat.detailorderno = obmat.detailorderno          LEFT JOIN temp_report_association_redemption AS price              ON price.valid_from <= ob.txdatetime              AND price.valid_from >= DATE_SUB(ob.txdatetime, INTERVAL 7 DAY)              AND price.materialtypecode = obmat.materialtypecode          WHERE TRUE              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              AND obmat.materialcode != ''              AND ob.txtype IN ('POSOB', 'POSOBIV', 'POSOBIVS')              AND IFNULL(obmat.special_materialtype, '') NOT IN ('goldfee')              AND obmat.materialtypecode NOT IN ('SMT40')          GROUP BY ob.txno, obmat.detailorderno          ORDER BY ob.outletcode, ob.txdate, ob.txno, obmat.detailorderno      ) AS a      GROUP BY txno  ) AS a  GROUP BY outletcode;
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

## POSG/115/filter_pos_summary_date.jsp — POSG115 สรุปยอดขาย - ตามวันที่

- เมนู: POSG115 สรุปยอดขาย - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/115/filter_pos_summary_date.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/115/POSG115.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, bill, sum_quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, extra_discount_amount, sumgl, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG115)

- REPORTCODE: `POSG115`
- REPORTNAME: `POSG115`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,bill,sum_quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `วันที่เอกสาร, จำนวนบิล, จำนวนชิ้น, มูลค่า, ส่วนลด, ส่วนลดเพิ่มเติม, ราคาก่อนvat, vat, ราคาสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื่นๆ, หักรับคืน`
- backup_reportname
: ` `

```sql
SELECT txno, txdate, outletcode, outletname      ,COUNT(DISTINCT txno) AS bill      ,quantity AS sum_quantity      ,SUM(price) AS price      ,SUM(asso) AS asso      ,SUM(amount) AS amount      ,SUM(discount_amount) AS discount_amount      ,SUM(extra_discount_amount) AS extra_discount_amount      ,SUM(vat_amount) AS vat_amount      ,SUM(netamount_after_vat) AS netamount      ,SUM(netamount_before_vat) AS netamount_before_vat      ,SUM(sumcash) AS sumcash      ,SUM(sumcreditcard) AS sumcreditcard      ,SUM(sumvoucher) AS sumvoucher      ,SUM(sumthirdparty) AS sumthirdparty      ,SUM(sumtransfer) AS sumtransfer      ,SUM(sumgl) AS sumgl      ,SUM(sumother) AS sumother  FROM (      SELECT txno, txdate, outletcode, outletname          ,COUNT(DISTINCT txno) AS bill          ,quantity          ,SUM(price) AS price          ,SUM(asso) AS asso          ,SUM(amount) AS amount          ,SUM(discount_amount) AS discount_amount          ,SUM(extra_discount_amount) AS extra_discount_amount          ,SUM(vat_amount) AS vat_amount          ,SUM(netamount_after_vat) AS netamount_after_vat          ,SUM(netamount_before_vat) AS netamount_before_vat          ,sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, sumgl, sumother      FROM (          SELECT              ob.txtype,              ob.txdate,              ob.createtime,              ob.txno,              ob.refdocno,              ob.status,              ob.remark,              ob.outletcode,              ob.outletname,              ob.movementtypecode,              ob.storagelocationcode,              ob.deliveryplacecode,              ob.branchcode,              ob.distributionchannelcode,              obmat.materialcode,              obmat.materialname,              obmat.weight,              obmat.materialtypecode AS code,              ROUND(obmat.redemption_base_price, 2) AS price,              ROUND(price.association_redemption_price, 2) AS asso,              ROUND(obmat.amount + IFNULL(mat.amount, 0.00), 2) AS amount,              ROUND(obmat.discount_amount + IFNULL(mat.discount_amount, 0.00), 2) AS discount_amount,              ROUND(obmat.vat_amount + IFNULL(mat.vat_amount,0.00),2) as vat_amount,              ROUND(obmat.netamount_before_vat + IFNULL(mat.netamount_before_vat, 0.00), 2) AS netamount_before_vat,              ROUND(obmat.netamount_after_vat + IFNULL(mat.netamount_after_vat, 0.00), 2) AS netamount_after_vat,              ROUND(IFNULL(obpay.sumcash, 0.00), 2) AS sumcash,              ROUND(IFNULL(obpay.sumcreditcard, 0.00), 2) AS sumcreditcard,              ROUND(IFNULL(obpay.sumvoucher, 0.00), 2) AS sumvoucher,              ROUND(IFNULL(obpay.sumtransfer, 0.00), 2) AS sumtransfer,              ROUND(IFNULL(obpay.sumgl, 0.00), 2) AS sumgl,              ROUND(IFNULL(obpay.sumthirdparty, 0.00), 2) AS sumthirdparty,              ROUND(IFNULL(obpay.sumother, 0.00), 2) AS sumother,              obmat.stocktypecode,              ob.salepersoncode,              ob.salepersonname,              ROUND(obmat.extra_discount_amount + IFNULL(mat.extra_discount_amount, 0.00), 2) AS extra_discount_amount,              ob.vat_businesspartner_name,              (                  SELECT COUNT(m.quantity)                  FROM view_pos_ob_header h                  INNER JOIN view_pos_ob_item m ON m.posoutbounddeliveryid = h.id                  WHERE TRUE                      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and h.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                      AND m.material_categorycode = 'P'              ) AS quantity          FROM view_pos_ob_header AS ob          INNER JOIN view_pos_ob_item AS obmat              ON obmat.posoutbounddeliveryid = ob.id          LEFT JOIN pos_obpay_report AS obpay              ON obpay.txno = ob.txno          LEFT JOIN temp_report_posob_material AS mat              ON mat.id = ob.id              AND mat.detailorderno = obmat.detailorderno          LEFT JOIN temp_report_association_redemption AS price              ON price.valid_from <= ob.txdatetime              AND price.valid_from >= DATE_SUB(ob.txdatetime, INTERVAL 7 DAY)              AND price.materialtypecode = obmat.materialtypecode          WHERE TRUE              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              AND obmat.materialcode != ''              AND ob.txtype IN ('POSOB', 'POSOBIV', 'POSOBIVS')              AND IFNULL(obmat.special_materialtype, '') NOT IN ('goldfee')              AND obmat.materialtypecode NOT IN ('SMT40')          GROUP BY ob.txno, obmat.detailorderno          ORDER BY ob.txdate, ob.outletcode, ob.txno, obmat.detailorderno      ) AS a      GROUP BY txno  ) AS a  GROUP BY txdate;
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

## POSG/116/filter_dayend_1.jsp — POSG116 สรุปยอดขายบัตรเครดิต - ตามจุดขาย

- เมนู: POSG116 สรุปยอดขายบัตรเครดิต - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/116/filter_dayend_1.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_fromdate_1`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_1`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `param_property`, `receivemethod_1`, `receivemethodcode`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/116/POSG116.jrxml`

- parameters: `ExternalWhereClause` String; `filter_fromdate_1` String; `filter_todate_1` String; `filter_saleoutlet` String; `detailorderno` String; `report_code` String; `sum_ob` String; `receivemethod_1` String; `report_by` String; `filter_receivemethod` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\dayend\\"`; `total_ob` String; `fromdate` String; `todate` String; `receivemethodcode` String; `externalSQLWhereOutletCode` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, outletcode, outletname, netamount_after_vat, visa_card, master_card, jcb_card, other_card
- variables (สูตรรวม/คำนวณ): `sum_visa` Sum = ``; `sum_master` Sum = ``; `sum_jcb` Sum = ``; `sum_other`  = ``; `sum_mat_amount` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG116)

- REPORTCODE: `POSG116`
- REPORTNAME: `POSG116`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `outletcode,outletname,netamount_after_vat,visa_card,master_card,jcb_card,other_card,sum_credit_amount`
- HEADERCAPTION: `รหัสจุดขาย,จุดขาย,ยอดขายบัตรเครดิตจากบิลขาย,visa,master,jcb,other,ยอดรวม`
- backup_reportname
: ` `

```sql
SELECT txno      , txdate      , outletcode      , outletname      , depstatus      , SUM(netamount_after_vat) AS netamount_after_vat      , SUM(visa_card) AS visa_card      , SUM(master_card) AS master_card      , SUM(jcb_card) AS jcb_card      , SUM(other_card) AS other_card      , (SUM(visa_card) + SUM(master_card) + SUM(jcb_card) + SUM(other_card)) AS sum_credit_amount  FROM (      SELECT          ob.id,          ob.txno,          ob.txdate,          ob.outletcode,          ob.outletname,          ob.depstatus,          SUM(obmat.netamount_after_vat) AS netamount_after_vat,          IF(obpay.paymentcardcode = 'visa', obpay.amount, 0) AS visa_card,          IF(obpay.paymentcardcode = 'Master', obpay.amount, 0) AS master_card,          IF(obpay.paymentcardcode = 'jcb', obpay.amount, 0) AS jcb_card,          IF(obpay.paymentcardcode <> 'visa'              AND obpay.paymentcardcode <> 'master'              AND obpay.paymentcardcode <> 'jcb', obpay.amount, 0) AS other_card      FROM view_pos_ob_header AS ob      INNER JOIN view_pos_ob_item AS obmat          ON obmat.posoutbounddeliveryid = ob.id      INNER JOIN view_pos_ob_paymentitem AS obpay          ON obpay.posoutbounddeliveryid = ob.id      INNER JOIN receivemethodreceivemethod AS rm          ON rm.id = obpay.receivemethodid      WHERE TRUE          AND ob.txtype IN ('POSOB')          AND ob.status NOT IN ('cancel', '')          AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND rm.is_creditcard != 'N'          AND rm.is_thirdparty != 'Y'      GROUP BY ob.txno  ) AS a  GROUP BY outletcode  ORDER BY outletcode;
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

## POSG/117/filter_dayend_1.jsp — POSG117 สรุปยอดขายบัตรเครดิต - ตามวันที่

- เมนู: POSG117 สรุปยอดขายบัตรเครดิต - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/117/filter_dayend_1.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_fromdate_1`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_1`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `param_property`, `receivemethod_1`, `receivemethodcode`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/117/POSG117.jrxml`

- parameters: `ExternalWhereClause` String; `filter_fromdate_1` String; `filter_todate_1` String; `filter_saleoutlet_1` String; `detailorderno` String; `report_code` String; `sum_ob` String; `receivemethod_1` String; `report_by` String; `filter_receivemethod` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\dayend\\"`; `total_ob` String; `fromdate` String; `todate` String; `receivemethodcode` String; `externalSQLWhereOutletCode` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, depstatus, netamount_after_vat, visa_card, master_card, jcb_card, other_card
- variables (สูตรรวม/คำนวณ): `sum_mat_amount` Sum = ``; `sum_visa` Sum = ``; `sum_master` Sum = ``; `sum_jcb` Sum = ``; `sum_other` Sum = ``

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

## POSG/200/filter_pos_listing_outlet.jsp — POSG200 รายการรับสั่งทำ - ตามจุดขาย

- เมนู: POSG200 รายการรับสั่งทำ - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/200/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`
- เรียก jasper: `POSG200.jrxml`

#### `reportdefault/POSG/200/POSG200.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `report_by` ; `report_by` 
- fields: txno, txtype, txdate, remark, status, branchcode, outletcode, outletname, partner, movementtypecode, storagelocationcode, deliveryplacecode, materialcode, materialname, weight, price, discount_amount, extra_discount_amount, netamount_after_vat, netamount_before_vat, vat_amount, amount, paydate, sumcash, sumcreditcard, sumtransfer, sumother, payamount, salepersoncode, salepersonname
- variables (สูตรรวม/คำนวณ): `SUM_weight` Sum/Group = ``; `SUM_weight_1` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum/Group = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum/Group = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum/Group = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum/Group = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum/Group = ``; `SUM_cash_1` Sum/Group = ``; `SUM_sumcreditcard_1` Sum/Group = ``; `SUM_sumtransfer_1` Sum/Group = ``; `SUM_other_1` Sum/Group = ``; `Diff` /Group = ``; `SUM_weight_outlet` Sum = ``; `SUM_amount_outlet` Sum = ``; `SUM_discount_amount_outlet` Sum = ``; `SUM_extra_discount_amount_outlet` Sum = ``; `SUM_netamount_before_vat_outlet` Sum = ``; `SUM_vat_amount_outlet` Sum = ``; `SUM_netamount_after_vat_outlet` Sum = ``; `sum_cash_outlet` Sum = ``; `sum_credit_outlet` Sum = ``; `sum_transfer_outlet` Sum = ``; `sum_other_outlet` Sum = ``; `sum_payamount` Sum/Group = ``; `sum_payamount1` Sum/Group = ``; `sum_payamount_outlet` Sum = ``; `sum_cash` Sum/Group = ``; `sum_credit` Sum/Group = ``; `sum_transfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `payamount` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG200)

- REPORTCODE: `POSG200`
- REPORTNAME: `POSG200`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,paydate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,materialcode,materialname,weight,price,association_redemption_price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,payamount,sumcash,sumcreditcard,sumother,…`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่ส่งมอบ,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานรับสั่งทำ,ชื่อพนักงานรับสั่งทำ,ชื่อลูกค้า,หมายเหตุ,สถานะเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,ยอดบิล,รับมัดจำ,เงินสด,บัตรเครดิต,อื่นๆ,เง…`
- backup_reportname
: ` `

```sql
SELECT so.TXNO AS txno  ,so.TXTYPE AS txtype  ,so.TXDATE AS txdate  ,so.REMARK AS remark  ,price.association_redemption_price AS association_redemption_price  ,so.STATUS AS status  ,so.OUTLETCODE AS outletcode  ,so.OUTLETNAME AS outletname  ,sm.MATERIALTYPECODE AS code  ,so.VAT_BUSINESSPARTNER_NAME AS partner  ,sm.MATERIALCODE AS materialcode  ,sm.MATERIALNAME AS materialname  ,sm.WEIGHT AS weight  ,sm.REDEMPTION_BASE_PRICE AS price  ,sm.DISCOUNT_AMOUNT AS discount_amount  ,sm.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount  ,sm.NETAMOUNT_AFTER_VAT AS netamount_after_vat  ,sm.NETAMOUNT_BEFORE_VAT AS netamount_before_vat  ,sm.VAT_AMOUNT AS vat_amount  ,sm.AMOUNT AS amount  ,so.PLAN_DELIVERY_DATE AS paydate  ,IFNULL(pay.sumcash,0) AS sumcash  ,IFNULL(pay.sumcreditcard,0) AS sumcreditcard  ,IFNULL(pay.sumtransfer,0) AS sumtransfer  ,IFNULL(pay.sumother,0) AS sumother  ,IFNULL(pay.payamount,0) AS payamount  ,so.SALEPERSONCODE AS salepersoncode  ,so.SALEPERSONNAME AS salepersonname  ,so.BRANCHCODE AS branchcode  ,so.MOVEMENTTYPECODE AS movementtypecode  ,so.STORAGELOCATIONCODE AS storagelocationcode  ,so.DISTRIBUTIONCHANNELCODE AS distributionchannelcode  ,ob.DELIVERYPLACECODE AS deliveryplacecode  FROM view_sd_so_header AS so  LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID  LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO  LEFT JOIN (      SELECT           so.TXNO          ,so.OUTLETCODE          ,sm.DETAILORDERNO          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CASH='y', sr.amount, 0),2),0))) AS sumcash          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_TRANSFER='y', sr.amount, 0),2),0))) AS sumtransfer          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CREDITCARD='y', sr.amount, 0),2),0))) AS sumcreditcard          ,SUM(              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_GL='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CHECK='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_THIRDPARTY='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_VOUCHER='y', sr.amount, 0),2),0))          ) AS sumother          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, ROUND(IF(sp.materialcode = 'S27-0101', sp.amount, 0),2))) AS payamount      FROM view_sd_so_header AS so      LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID      LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO      LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.SALEORDERID      LEFT JOIN saleordersaleorderpaymentitem AS sp          ON sp.saleorderid = so.SALEORDERID          AND sp.detailorderno = sr.detailorderno      LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = sr.receivemethodid      WHERE TRUE          AND sm.MATERIALCODE != ''          AND so.TXTYPE = 'SO'          AND so.MOVEMENTTYPECODE = 'SO-10'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY so.TXNO, so.OUTLETCODE, sm.DETAILORDERNO  ) pay ON pay.txno = so.TXNO AND pay.detailorderno = sm.DETAILORDERNO  LEFT JOIN (      SELECT * FROM (          SELECT c.txno          ,r.description          ,t.materialtypecode          ,t.materialtypename          ,IFNULL(IF(q.sellprice_strategy='companyprice', t.association_redemption_price, t.association_redemption_price),                  IFNULL(IF(q.sellprice_strategy='companyprice', v.association_redemption_price, v.association_redemption_price), 0)          ) AS association_redemption_price          FROM saleordersaleorder c          LEFT JOIN saleordersaleordermaterialitem d ON d.saleorderid = c.id          LEFT JOIN materialmaterial p ON p.id = d.materialid          LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id          LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id          LEFT JOIN companypricecompanyprice s              ON s.usagestatus = 'release'              AND s.removestatus <> 'remove'          LEFT JOIN companypricecompanypricematerialtypepriceitem t              ON s.price_type = 'materialtype'              AND s.id = t.companypriceid              AND t.materialtypeid = r.id          LEFT JOIN companypricecompanypricematerialgrouppriceitem v              ON s.price_type = 'materialgroup'              AND s.id = v.companypriceid              AND v.materialgroupid = q.id          RIGHT JOIN (              SELECT so.TXNO AS txno              ,sm.MATERIALCODE AS materialcode              ,so.CREATETIME AS createtime              FROM view_sd_so_header AS so              LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID              LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO              WHERE TRUE                  AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                  AND sm.MATERIALCODE != ''                  AND so.TXTYPE IN ('SO')                  AND so.MOVEMENTTYPECODE = 'SO-10'                  AND sm.STOCKTYPECODE = 'Normal Stock Item'          ) so ON so.txno = c.txno AND so.materialcode = p.code          WHERE (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)              AND c.txno = so.txno              AND s.valid_from < so.createtime              AND c.txtype IN ('SO')              AND c.movementtypecode = 'SO-10'          ORDER BY s.id DESC, s.valid_from DESC, t.detailorderno, v.detailorderno      ) AS mat      WHERE materialtypecode IS NOT NULL      GROUP BY txno, materialtypecode  ) price ON price.txno = so.TXNO AND price.materialtypecode = sm.MATERIALTYPECODE  WHERE TRUE      AND sm.MATERIALCODE != ''      AND so.TXTYPE = 'SO'      AND so.MOVEMENTTYPECODE = 'SO-10'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY so.TXNO, sm.MATERIALCODE, sm.PRICE_PER_UNIT, so.OUTLETCODE, sm.DETAILORDERNO  ORDER BY so.TXNO DESC;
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

## POSG/201/filter_pos_listing_date.jsp — POSG201 รายการรับสั่งทำ - ตามวันที่

- เมนู: POSG201 รายการรับสั่งทำ - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/201/filter_pos_listing_date.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`
- เรียก jasper: `POSG201.jrxml`

#### `reportdefault/POSG/201/POSG201.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `report_by` ; `report_by` 
- fields: txno, txtype, txdate, remark, status, outletcode, outletname, partner, paydate, salepersoncode, salepersonname, materialcode, materialname, weight, price, discount_amount, extra_discount_amount, netamount_after_vat, netamount_before_vat, vat_amount, amount, sumcash, sumcreditcard, sumtransfer, sumother, payamount
- variables (สูตรรวม/คำนวณ): `SUM_weight` Sum/Group = ``; `SUM_weight_1` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum/Group = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum/Group = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum/Group = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum/Group = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum/Group = ``; `SUM_cash_1` Sum/Group = ``; `SUM_sumcreditcard_1` Sum/Group = ``; `SUM_sumtransfer_1` Sum/Group = ``; `SUM_other_1` Sum/Group = ``; `Diff` /Group = ``; `SUM_weight_outlet` Sum = ``; `SUM_amount_outlet` Sum = ``; `SUM_discount_amount_outlet` Sum = ``; `SUM_extra_discount_amount_outlet` Sum = ``; `SUM_netamount_before_vat_outlet` Sum = ``; `SUM_vat_amount_outlet` Sum = ``; `SUM_netamount_after_vat_outlet` Sum = ``; `sum_cash_outlet` Sum = ``; `sum_credit_outlet` Sum = ``; `sum_transfer_outlet` Sum = ``; `sum_other_outlet` Sum = ``; `sum_payamount` Sum/Group = ``; `sum_payamount1` Sum/Group = ``; `sum_payamount_outlet` Sum = ``; `sum_cash` Sum/Group = ``; `sum_credit` Sum/Group = ``; `sum_transfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `payamount` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG201)

- REPORTCODE: `POSG201`
- REPORTNAME: `POSG201`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,outletcode,outletname,txdate,paydate,salepersoncode,salepersonname,partner,remark,status,materialcode,materialname,weight,price,association_redemption_price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,payamount,sumcash,sumcreditcard,sumother,…`
- HEADERCAPTION: `เลขที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,วันที่ส่งมอบ,รหัสพนักงานรับสั่งทำ,ชื่อพนักงานรับสั่งทำ,ชื่อลูกค้า,หมายเหตุ,สถานะเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,ยอดบิล,รับมัดจำ,เงินสด,บัตรเครดิต,อื่นๆ,เง…`
- backup_reportname
: ` `

```sql
SELECT so.TXNO AS txno  ,so.TXTYPE AS txtype  ,so.TXDATE AS txdate  ,so.REMARK AS remark  ,so.STATUS AS status  ,so.OUTLETCODE AS outletcode  ,so.OUTLETNAME AS outletname  ,so.VAT_BUSINESSPARTNER_NAME AS partner  ,sm.MATERIALCODE AS materialcode  ,sm.MATERIALNAME AS materialname  ,sm.WEIGHT AS weight  ,sm.REDEMPTION_BASE_PRICE AS price  ,price.association_redemption_price AS association_redemption_price  ,sm.DISCOUNT_AMOUNT AS discount_amount  ,sm.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount  ,sm.NETAMOUNT_AFTER_VAT AS netamount_after_vat  ,sm.NETAMOUNT_BEFORE_VAT AS netamount_before_vat  ,sm.VAT_AMOUNT AS vat_amount  ,sm.AMOUNT AS amount  ,so.PLAN_DELIVERY_DATE AS paydate  ,IFNULL(pay.sumcash,0) AS sumcash  ,IFNULL(pay.sumcreditcard,0) AS sumcreditcard  ,IFNULL(pay.sumtransfer,0) AS sumtransfer  ,IFNULL(pay.sumother,0) AS sumother  ,IFNULL(pay.payamount,0) AS payamount  ,so.SALEPERSONCODE AS salepersoncode  ,so.SALEPERSONNAME AS salepersonname  ,so.BRANCHCODE AS branchcode  ,so.MOVEMENTTYPECODE AS movementtypecode  ,so.STORAGELOCATIONCODE AS storagelocationcode  ,so.DISTRIBUTIONCHANNELCODE AS distributionchannelcode  ,ob.DELIVERYPLACECODE AS deliveryplacecode  FROM view_sd_so_header AS so  LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID  LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO  LEFT JOIN (      SELECT           so.TXNO          ,sm.DETAILORDERNO          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CASH='y', sr.amount, 0),2),0))) AS sumcash          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_TRANSFER='y', sr.amount, 0),2),0))) AS sumtransfer          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CREDITCARD='y', sr.amount, 0),2),0))) AS sumcreditcard          ,SUM(              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_GL='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_CHECK='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_THIRDPARTY='y', sr.amount, 0),2),0)) +              IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, IFNULL(ROUND(IF(rm.IS_VOUCHER='y', sr.amount, 0),2),0))          ) AS sumother          ,SUM(IF(sm.STOCKTYPECODE = 'Non stock (STD_Cost)', 0, ROUND(IF(sp.materialcode = 'S27-0101', sp.amount, 0),2))) AS payamount      FROM view_sd_so_header AS so      LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID      LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO      LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.SALEORDERID      LEFT JOIN saleordersaleorderpaymentitem AS sp          ON sp.saleorderid = so.SALEORDERID          AND sp.detailorderno = sr.detailorderno      LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = sr.receivemethodid      WHERE TRUE          AND sm.MATERIALCODE != ''          AND so.TXTYPE = 'SO'          AND so.MOVEMENTTYPECODE = 'SO-10'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY so.TXNO, sm.DETAILORDERNO  ) pay ON pay.txno = so.TXNO AND pay.detailorderno = sm.DETAILORDERNO  LEFT JOIN (      SELECT * FROM (          SELECT c.txno          ,r.description          ,t.materialtypecode          ,t.materialtypename          ,IFNULL(IF(q.sellprice_strategy='companyprice', t.association_redemption_price, t.association_redemption_price),                  IFNULL(IF(q.sellprice_strategy='companyprice', v.association_redemption_price, v.association_redemption_price), 0)          ) AS association_redemption_price          FROM saleordersaleorder c          LEFT JOIN saleordersaleordermaterialitem d ON d.saleorderid = c.id          LEFT JOIN materialmaterial p ON p.id = d.materialid          LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id          LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id          LEFT JOIN companypricecompanyprice s              ON s.usagestatus = 'release'              AND s.removestatus <> 'remove'          LEFT JOIN companypricecompanypricematerialtypepriceitem t              ON s.price_type = 'materialtype'              AND s.id = t.companypriceid              AND t.materialtypeid = r.id          LEFT JOIN companypricecompanypricematerialgrouppriceitem v              ON s.price_type = 'materialgroup'              AND s.id = v.companypriceid              AND v.materialgroupid = q.id          RIGHT JOIN (              SELECT so.TXNO AS txno              ,sm.MATERIALCODE AS materialcode              ,so.CREATETIME AS createtime              FROM view_sd_so_header AS so              LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO              LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID              WHERE TRUE                  AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                  AND sm.MATERIALCODE != ''                  AND so.TXTYPE IN ('SO')                  AND so.MOVEMENTTYPECODE = 'SO-10'                  AND sm.STOCKTYPECODE = 'Normal Stock Item'          ) so ON so.txno = c.txno AND so.materialcode = p.code          WHERE (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)              AND c.txno = so.txno              AND s.valid_from < so.createtime              AND c.txtype IN ('SO')              AND c.movementtypecode = 'SO-10'          ORDER BY s.id DESC, s.valid_from DESC, t.detailorderno, v.detailorderno      ) AS mat      WHERE materialtypecode IS NOT NULL      GROUP BY txno, materialtypecode  ) price ON price.txno = so.TXNO AND price.materialtypecode = sm.MATERIALTYPECODE  WHERE TRUE      AND sm.MATERIALCODE != ''      AND so.TXTYPE = 'SO'      AND so.MOVEMENTTYPECODE = 'SO-10'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY so.TXNO, sm.MATERIALCODE, sm.PRICE_PER_UNIT, so.TXDATE, sm.DETAILORDERNO  ORDER BY so.TXNO DESC;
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

## POSG/202/filter_pos_listing_outlet.jsp — POSG202 รายการรับสินค้าสั่งทำ - ตามจุดขาย

- เมนู: POSG202 รายการรับสินค้าสั่งทำ - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/202/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSG/202/POSG202.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `report_by` ; `report_by` 
- fields: txtype, obd_txno, paydate, remark, status, vat_businesspartner_name, ob_amount, ob_netamount_aftervat, ob_materialcode, ob_materialname, ob_quantity, txno, txdate, outletcode, outletname, weight, price, amount, discount_amount, extra_discount_amount, netamount_before_Vat, vat_amount, netamount_after_vat, salepersoncode, salepersonname, sm_materialcode, sm_materialname, suboutlet
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight_1` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_amount_1` Sum/Group = ``; `sum_dis` Sum/Group = ``; `sum_dis_1` Sum/Group = ``; `sum_extra` Sum/Group = ``; `sum_extra_1` Sum/Group = ``; `sum_before_vat` Sum/Group = ``; `sum_before_vat_1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat_1` Sum/Group = ``; `sum_after_vat` Sum/Group = ``; `sum_after_vat_1` Sum/Group = ``; `sumall_weight` Sum = ``; `sumall_amount` Sum = ``; `sumall_dis` Sum = ``; `sumall_extra` Sum = ``; `sumall_beforevat` Sum = ``; `sumall_vat` Sum = ``; `sumall_aftervat` Sum = ``; `sum_ob_quantity` Sum/Group = ``; `sum_ob_quantity1` Sum/Group = ``; `sum_ob_after` Sum/Group = ``; `sum_ob_after1` Sum/Group = ``; `sumall_ob_quantity` Sum = ``; `sumall_ob_after` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG202)

- REPORTCODE: `POSG202`
- REPORTNAME: `POSG202`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,outletcode,outletname,txdate,paydate,salepersoncode,salepersonname,vat_businesspartner_name,remark,status,sm_materialcode,sm_materialname,weight,price,association_redemption_price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,obd_txno,ob_materialcode,ob_materialna…`
- HEADERCAPTION: `เลขที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,วันที่ส่งมอบ,พนักงานรับสินค้า,ชื่อพนักงานรับสั่งทำ,ลูกค้า,หมายเหตุ,สถานะเอกสาร,รหัสสินค้าสั่งทำ,ชื่อสินค้าสั่งทำ,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,เลขที่เอกสารรับเข้า,รหัสสินค้ารับเข้า,…`
- backup_reportname
: ` `

```sql
SELECT ob.TXTYPE AS txtype  ,ob.TXNO AS obd_txno  ,ob.REFDOCDATE AS txdate  ,ob.REMARK AS remark  ,ob.STATUS AS status  ,ob.VAT_BUSINESSPARTNERNAME AS vat_businesspartner_name  ,obmat.DETAILORDERNO AS detailorderno  ,mat.ob_amount AS ob_amount  ,mat.ob_netamount_after_vat AS ob_netamount_aftervat  ,mat.materialcode AS ob_materialcode  ,mat.materialname AS ob_materialname  ,mat.ob_quantity AS ob_quantity  ,so.TXNO AS txno  ,so.PLAN_DELIVERY_DATE AS paydate  ,so.OUTLETCODE AS outletcode  ,so.OUTLETNAME AS outletname  ,CONCAT(so.OUTLETCODE, ob.REFDOCDATE, so.TXNO) AS suboutlet  ,sod.weight AS weight  ,sod.redemption_base_price AS price  ,price.association_redemption_price AS association_redemption_price  ,sod.amount AS amount  ,sod.discount_amount AS discount_amount  ,sod.extra_discount_amount AS extra_discount_amount  ,sod.netamount_before_vat AS netamount_before_vat  ,sod.vat_amount AS vat_amount  ,sod.netamount_after_vat AS netamount_after_vat  ,sm.MATERIALCODE AS sm_materialcode  ,sm.MATERIALNAME AS sm_materialname  ,ob.SALEPERSONCODE AS salepersoncode  ,ob.SALEPERSONNAME AS salepersonname  ,ob.BRANCHCODE AS branchcode  ,ob.MOVEMENTTYPECODE AS movementtypecode  ,ob.STORAGELOCATIONCODE AS storagelocationcode  ,so.DISTRIBUTIONCHANNELCODE AS distributionchannelcode  ,ob.DELIVERYPLACECODE AS deliveryplacecode  FROM view_sd_ob_header AS ob  LEFT JOIN view_sd_ob_material AS obmat ON obmat.OUTBOUNDDELIVERYID = ob.ID  LEFT JOIN view_sd_so_header AS so ON ob.FLOW_REFDOCNO = so.TXNO  LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID  LEFT JOIN (      SELECT ob.TXNO AS txno      ,obmat.DETAILORDERNO AS detailorderno      ,obmat.MATERIALCODE AS materialcode      ,obmat.MATERIALNAME AS materialname      ,ob.NETAMOUNT_AFTER_VAT AS ob_amount      ,ob.NETAMOUNT_AFTER_VAT AS ob_netamount_after_vat      ,IF(obmat.STOCKTYPECODE = 'normal stock item', obmat.QUANTITY, 0) +       IF(obmat.STOCKTYPECODE = 'Non stock (STD_Cost)', obmat.QUANTITY, 0) AS ob_quantity      FROM view_sd_ob_header AS ob      LEFT JOIN view_sd_ob_material AS obmat ON obmat.OUTBOUNDDELIVERYID = ob.ID      LEFT JOIN view_sd_so_header AS so ON ob.FLOW_REFDOCNO = so.TXNO      WHERE TRUE          AND obmat.MATERIALCODE != ''          AND ob.MOVEMENTTYPECODE = 'OB-17'          AND ob.TXTYPE = 'OB'          AND obmat.DETAILORDERNO != '200'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ob.TXNO, obmat.DETAILORDERNO      ORDER BY ob.TXNO  ) AS mat ON mat.txno = ob.TXNO AND mat.detailorderno = obmat.DETAILORDERNO  INNER JOIN (      SELECT ob.TXNO AS txno      ,sm.PRICE_PER_UNIT AS price_per_unit      ,sm.AMOUNT AS amount      ,sm.DISCOUNT_AMOUNT AS discount_amount      ,sm.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount      ,sm.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,sm.VAT_AMOUNT AS vat_amount      ,sm.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,sm.REDEMPTION_BASE_PRICE AS redemption_base_price      ,sm.WEIGHT AS weight      FROM view_sd_so_header AS so      LEFT JOIN view_sd_ob_header AS ob ON ob.FLOW_REFDOCNO = so.TXNO      LEFT JOIN view_sd_so_materail AS sm ON sm.SALEORDERID = so.SALEORDERID      LEFT JOIN view_sd_ob_material AS obmat          ON obmat.OUTBOUNDDELIVERYID = ob.ID          AND obmat.FLOW_REFDETAILORDERNO = sm.DETAILORDERNO      WHERE TRUE          AND ob.MOVEMENTTYPECODE = 'OB-17'          AND ob.TXTYPE = 'OB'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND obmat.STOCKTYPECODE = 'Normal Stock Item'      GROUP BY ob.TXNO, sm.DETAILORDERNO  ) AS sod ON sod.txno = ob.TXNO  LEFT JOIN (      SELECT * FROM (          SELECT c.TXNO AS txno          ,r.description          ,t.materialtypecode          ,t.materialtypename          ,IFNULL(IF(q.sellprice_strategy='companyprice', t.association_redemption_price, t.association_redemption_price),                  IFNULL(IF(q.sellprice_strategy='companyprice', v.association_redemption_price, v.association_redemption_price), 0)          ) AS association_redemption_price          FROM outbounddeliveryoutbounddelivery c          LEFT JOIN outbounddeliveryoutbounddeliverymaterialitem d ON d.outbounddeliveryid = c.id          LEFT JOIN materialmaterial p ON p.id = d.materialid          LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id          LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id          LEFT JOIN companypricecompanyprice s              ON s.usagestatus = 'release'              AND s.removestatus <> 'remove'          LEFT JOIN companypricecompanypricematerialtypepriceitem t              ON s.price_type = 'materialtype'              AND s.id = t.companypriceid              AND t.materialtypeid = r.id          LEFT JOIN companypricecompanypricematerialgrouppriceitem v              ON s.price_type = 'materialgroup'              AND s.id = v.companypriceid              AND v.materialgroupid = q.id          RIGHT JOIN (              SELECT ob.TXNO AS txno              ,obmat.MATERIALCODE AS materialcode              ,ob.CREATETIME AS createtime              FROM view_sd_ob_header AS ob              LEFT JOIN view_sd_ob_material AS obmat ON ob.ID = obmat.OUTBOUNDDELIVERYID              LEFT JOIN view_sd_so_header AS so ON ob.FLOW_REFDOCNO = so.TXNO              WHERE TRUE                  AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                  AND obmat.MATERIALCODE != ''                  AND ob.TXTYPE IN ('OB')                  AND ob.MOVEMENTTYPECODE = 'OB-17'                  AND obmat.STOCKTYPECODE = 'Normal Stock Item'          ) ob ON ob.txno = c.txno AND ob.materialcode = p.code          WHERE c.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)              AND c.txno = ob.txno              AND s.valid_from < ob.createtime          ORDER BY s.id DESC, s.valid_from DESC, t.detailorderno, v.detailorderno      ) AS mat      WHERE materialtypecode IS NOT NULL      GROUP BY txno, materialtypecode  ) price ON price.txno = ob.TXNO AND price.materialtypecode = obmat.MATERIALTYPECODE  WHERE TRUE      AND obmat.MATERIALCODE != ''      AND ob.MOVEMENTTYPECODE = 'OB-17'      AND ob.TXTYPE = 'OB'      AND obmat.DETAILORDERNO != '200'      AND ob.STATUS NOT IN ('', 'cancel')      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ob.TXNO, ob.TXDATE, obmat.DETAILORDERNO  ORDER BY so.OUTLETCODE, so.TXNO;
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

## POSG/203/filter_pos_listing_date.jsp — POSG203 รายการรับสินค้าสั่งทำ - ตามวันที่

- เมนู: POSG203 รายการรับสินค้าสั่งทำ - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/203/filter_pos_listing_date.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`
- เรียก jasper: `POSG203.jrxml`

#### `reportdefault/POSG/203/POSG203.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2026"`; `filter_todate` String = `"31-12-2026"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, obd_txno, txdate, remark, status, vat_businesspartner_name, detailorderno, ob_amount, ob_netamount_aftervat, ob_materialcode, ob_materialname, ob_quantity, txno, paydate, outletcode, outletname, weight, price, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, sm_materialcode, sm_materialname, salepersoncode, salepersonname, storagelocationcode, branchcode, deliveryplacecode, code
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight_1` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_amount_1` Sum/Group = ``; `sum_dis` Sum/Group = ``; `sum_dis_1` Sum/Group = ``; `sum_extra` Sum/Group = ``; `sum_extra_1` Sum/Group = ``; `sum_before_vat` Sum/Group = ``; `sum_before_vat_1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat_1` Sum/Group = ``; `sum_after_vat` Sum/Group = ``; `sum_after_vat_1` Sum/Group = ``; `sumall_weight` Sum = ``; `sumall_amount` Sum = ``; `sumall_dis` Sum = ``; `sumall_extra` Sum = ``; `sumall_beforevat` Sum = ``; `sumall_vat` Sum = ``; `sumall_aftervat` Sum = ``; `sum_ob_quantity` Sum/Group = ``; `sum_ob_quantity1` Sum/Group = ``; `sum_ob_after` Sum/Group = ``; `sum_ob_after1` Sum/Group = ``; `sumall_ob_quantity` Sum = ``; `sumall_ob_after` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG203)

- REPORTCODE: `POSG203`
- REPORTNAME: `POSG203`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,outletcode,outletname,txdate,paydate,salepersoncode,salepersonname,vat_businesspartner_name,remark,status,sm_materialcode,sm_materialname,weight,price,association_redemption_price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,obd_txno,ob_materialcode,ob_materialna…`
- HEADERCAPTION: `เลขที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,วันที่ส่งมอบ,พนักงานรับสินค้า,ชื่อพนักงานรับสั่งทำ,ลูกค้า,หมายเหตุ,สถานะเอกสาร,รหัสสินค้าสั่งทำ,ชื่อสินค้าสั่งทำ,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,เลขที่เอกสารรับเข้า,รหัสสินค้ารับเข้า,…`
- backup_reportname
: ` `

```sql
SELECT    ob.txtype AS txtype,    ob.txno AS obd_txno,    ob.refdocdate AS txdate,    ob.remark AS remark,    ob.status AS status,    ob.vat_businesspartner_name AS vat_businesspartner_name,    obmat.detailorderno AS detailorderno,    mat.ob_amount AS ob_amount,    mat.ob_netamount_after_vat AS ob_netamount_aftervat,    mat.materialcode AS ob_materialcode,    mat.materialname AS ob_materialname,    mat.ob_quantity AS ob_quantity,    so.txno AS txno,    so.plan_delivery_date AS paydate,    so.outletcode AS outletcode,    so.outletname AS outletname,    sod.weight AS weight,    sod.redemption_base_price AS price,    price.association_redemption_price AS association_redemption_price,    sod.amount,    sod.discount_amount,    sod.extra_discount_amount,    sod.netamount_before_vat,    sod.vat_amount,    sod.netamount_after_vat,    sm.materialcode AS sm_materialcode,    sm.materialname AS sm_materialname,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    channel.code  FROM    view_sd_ob_header AS ob    LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        ob.txno,        obmat.detailorderno,        obmat.materialcode,        obmat.materialname,         channel.code,        ob.amount AS ob_amount,        ob.netamount_after_vat AS ob_netamount_after_vat,        IF(obmat.stocktypecode = 'normal stock item', obmat.quantity, 0) +        IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity, 0) AS ob_quantity      FROM        view_sd_ob_header AS ob        LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id        LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid        LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      WHERE        TRUE        AND obmat.materialcode != ''        AND ob.movementtypecode = 'OB-17'        AND ob.TXTYPE = 'OB'        AND obmat.detailorderno != '200'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        ob.txno,        obmat.detailorderno      ORDER BY        ob.txno    ) AS mat ON mat.txno = ob.txno    AND mat.detailorderno = obmat.detailorderno    INNER JOIN (      SELECT        ob.txno,        b.price_per_unit,        b.amount,        b.discount_amount,        b.extra_discount_amount,        b.netamount_before_vat,        b.vat_amount,        b.netamount_after_vat,        b.redemption_base_price,        b.weight,          channel.code      FROM        view_sd_so_header a        LEFT JOIN view_sd_ob_header ob ON ob.flow_refdocno = a.txno        LEFT JOIN view_sd_so_materail b ON b.saleorderid = a.saleorderid        LEFT JOIN view_sd_ob_material c ON c.outbounddeliveryid = ob.id        AND c.flow_refdetailorderno = b.detailorderno        LEFT JOIN distributionchanneldistributionchannel channel ON a.outletid = channel.id      WHERE        TRUE        AND ob.movementtypecode = 'OB-17'        AND ob.TXTYPE = 'OB'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND c.stocktypecode = 'Normal Stock Item'      GROUP BY        ob.txno,        b.detailorderno    ) AS sod ON sod.txno = ob.txno    LEFT JOIN (      SELECT        *      FROM        (          SELECT            c.txno,            r.description,            t.materialtypecode,            t.materialtypename,            ifnull(              IF(q.sellprice_strategy = 'companyprice', t.association_redemption_price, t.association_redemption_price),              ifnull(IF(q.sellprice_strategy = 'companyprice', v.association_redemption_price, v.association_redemption_price), 0)            ) AS association_redemption_price          FROM            view_sd_ob_header c            LEFT JOIN view_sd_ob_material d ON d.outbounddeliveryid = c.id            LEFT JOIN materialmaterial p ON p.id = d.materialid            LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id            LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id            LEFT JOIN companypricecompanyprice s ON s.usagestatus = 'release'            AND s.removestatus <> 'remove'            LEFT JOIN companypricecompanypricematerialtypepriceitem t ON s.price_type = 'materialtype'            AND s.id = t.companypriceid            AND t.materialtypeid = r.id            LEFT JOIN companypricecompanypricematerialgrouppriceitem v ON s.price_type = 'materialgroup'            AND s.id = v.companypriceid            AND v.materialgroupid = q.id            RIGHT JOIN (              SELECT                ob.txno,                obmat.materialcode,                ob.createtime,                channel.code              FROM                view_sd_ob_header AS ob                LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id                LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid                LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id              WHERE                TRUE                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                AND materialcode != ''                AND ob.txtype IN ('OB')                AND ob.movementtypecode = 'OB-17'                AND obmat.stocktypecode = 'Normal Stock Item'            ) ob ON ob.txno = c.txno            AND ob.materialcode = p.CODE          WHERE c.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND            (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)            AND c.txno = ob.txno            AND s.valid_from < ob.createtime          ORDER BY            s.id DESC,            s.valid_from DESC,            t.detailorderno,            v.detailorderno        ) AS mat      WHERE        materialtypecode IS NOT NULL      GROUP BY        txno,        materialtypecode    ) price ON price.txno = ob.txno    AND price.materialtypecode = obmat.materialtypecode  WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.TXTYPE = 'OB'    AND obmat.detailorderno != '200'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    ob.txno,    ob.txdate,    obmat.detailorderno  ORDER BY    so.txno,    so.txdate;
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

## POSG/204/filter_pos_listing_outlet.jsp — POSG204 รายการส่งมอบสินค้างานสั่งทำ - ตามจุดขาย

- เมนู: POSG204 รายการส่งมอบสินค้างานสั่งทำ - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/204/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`
- เรียก jasper: `POSG204.jrxml`

#### `reportdefault/POSG/204/POSG204.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txno, txdate, remark, status, outletcode, outletname, partner, materialcode, materialname, order_unitname, weight, base_price, discount_amount, netamount_before_vat, netamount_after_vat, vat_amount, amount, sumcash, sumcreditcard, sumtransfer, sumother, settle, deposit, so_txno, settle_remain, salepersoncode, salepersonname, storagelocationcode, deliveryplacecode, branchcode, code
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight_1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount_1` Sum/Group = ``; `sum_beforevat` Sum/Group = ``; `sum_beforevat_1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat_1` Sum/Group = ``; `sum_aftervat` Sum/Group = ``; `sum_aftervat_1` Sum/Group = ``; `sum_deposit` Sum/Group = ``; `sum_deposit_1` Sum/Group = ``; `sum_settle` Sum/Group = ``; `sum_settle_1` Sum/Group = ``; `sum_cash_1` Sum/Group = ``; `sum_credit_1` Sum/Group = ``; `sum_transfer_1` Sum/Group = ``; `sum_other_1` Sum/Group = ``; `sumall_weight` Sum = ``; `sumall_discount` Sum = ``; `sumall_beforevat` Sum = ``; `sumalll_vat` Sum = ``; `sumall_aftervat` Sum = ``; `sumall_deposit` Sum = ``; `sumall_cash` Sum = ``; `sumall_credit` Sum = ``; `sumall_other` Sum = ``; `sumall_settle` Sum = ``; `sumall_transfer` Sum = ``; `sum_cash` Sum/Group = ``; `sum_credit` Sum/Group = ``; `sum_transfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `settle` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG204)

- REPORTCODE: `POSG204`
- REPORTNAME: `POSG204`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txtype,txno,txdate,remark,status,so_txno,salepersoncode,salepersonname,outletcode,outletname,partner,materialcode,materialname,weight,base_price,association_redemption_price,discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,settle,settle_remain,sumcash,sumcreditcard,sumtransfer,sum…`
- HEADERCAPTION: `ประเภทเอกสาร,เลขที่เอกสาร,วันที่,หมายเหตุ,สถานะ,เลขที่อ้างอิงSO,รหัสพนักงานขาย,ชื่อพนักงานขาย,รหัสจุดขาย,ชื่อจุดขาย,ลูกค้า,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,ส่วนลด,ราคาก่อนvat,vat,ราคาสุทธิ,ใช้มัดจำ,มัดจำคงเหลือ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT    ob.txtype AS txtype,    ob.txno AS txno,    ob.txdate AS txdate,    ob.remark AS remark,    ob.status AS status,    ob.outletcode AS outletcode,    ob.outletname AS outletname,    ob.vat_businesspartner_name AS partner,    obmat.materialcode AS materialcode,    obmat.materialname AS materialname,    obmat.order_unitname AS order_unitname,    obmat.weight AS weight,    obmat.redemption_base_price AS base_price,    ob.discount_amount,    ob.netamount_before_vat AS netamount_before_vat,    ob.netamount_after_vat AS netamount_after_vat,    ob.vat_amount AS vat_amount,    ob.amount,    round(ifnull(amount.sumcash, 0), 2) AS sumcash,    round(ifnull(amount.sumcreditcard, 0), 2) AS sumcreditcard,    round(ifnull(amount.sumtransfer, 0), 2) AS sumtransfer,    round(ifnull(amount.sumother, 0), 2) AS sumother,    round(ifnull(amount.settle, 0), 2) AS settle,    remain.amount AS deposit,    so.txno AS so_txno,    remain.settle_remain,    price.association_redemption_price,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,     channel.code  FROM    view_sd_ob_header AS ob    LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        txno,        detailorderno,        sum(settle) AS settle,        sum(sumcash) AS sumcash,        code,        sum(sumcreditcard) AS sumcreditcard,        sum(sumtransfer) AS sumtransfer,        sum(sumother) AS sumother      FROM        (          SELECT            ob.txno,            obp.detailorderno,            obp.receivemethodcode,            obp.receivemethodname,            obp.amount AS settle,             channel.code,            0.00 AS sumcash,            0.00 AS sumcreditcard,            0.00 AS sumtransfer,            0.00 AS sumother          FROM    view_sd_ob_header AS ob            LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id              LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND ob.movementtypecode = 'OB-17'            AND ob.txtype = 'OB'            AND obp.receivemethodcode = '001'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obp.receivemethodcode               UNION            SELECT            ob.txno,            obp.detailorderno,            obp.receivemethodcode,            obp.receivemethodname,            0 AS settle,            channel.code,            ifnull(round(IF(rm.is_cash = 'Y', obp.amount, 0), 2), 0) AS sumcash,            ifnull(round(IF(rm.is_creditcard = 'Y', obp.amount, 0), 2), 0) AS sumcreditcard,            ifnull(round(IF(rm.is_transfer = 'Y', obp.amount, 0), 2), 0) AS sumtransfer,            ifnull(round(IF(rm.is_gl = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_voucher = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_check = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'Y', obp.amount, 0), 2), 0) AS sumother          FROM            view_sd_ob_header AS ob            LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id            LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id            LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = obp.receivemethodid            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND obmat.materialcode != ''            AND ob.movementtypecode = 'OB-17'            AND ob.txtype = 'OB'            AND obp.receivemethodcode != '001'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obp.detailorderno        ) AS you      GROUP BY        txno    ) AS amount ON amount.txno = ob.txno    LEFT JOIN (      SELECT        a.txno,        a.netamount_after_vat,        b.materialcode,        b.materialname,        channel.code,        b.amount - c.amount AS settle_remain,        sum(b.amount) AS amount      FROM        view_sd_so_header a        LEFT JOIN saleordersaleorderpaymentitem b ON b.saleorderid = a.saleorderid        LEFT JOIN distributionchanneldistributionchannel channel ON a.outletid = channel.id        INNER JOIN (          SELECT            ob.txno,            ob.txdate,            ob.flow_refdocno,            b.receivemethodname,            b.receivemethodcode,            b.remark,            channel.code,            sum(b.amount) AS amount          FROM            view_sd_ob_header ob            LEFT JOIN view_ob_ob_paymentitem b ON b.outbounddeliveryid = ob.id            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            b.remark = 'Y'            AND b.receivemethodcode = 001            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            flow_refdocno        ) c ON c.flow_refdocno = a.txno      GROUP BY        a.txno    ) remain ON remain.txno = so.txno    LEFT JOIN (      SELECT        *      FROM        (          SELECT            c.txno,            r.description,            t.materialtypecode,            t.materialtypename,            ifnull(              IF(q.sellprice_strategy = 'companyprice', t.association_redemption_price, t.association_redemption_price),              ifnull(IF(q.sellprice_strategy = 'companyprice', v.association_redemption_price, v.association_redemption_price), 0)            ) AS association_redemption_price          FROM            view_sd_ob_header c            LEFT JOIN view_sd_ob_material d ON d.outbounddeliveryid = c.id            LEFT JOIN materialmaterial p ON p.id = d.materialid            LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id            LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id            LEFT JOIN companypricecompanyprice s ON s.usagestatus = 'release'            AND s.removestatus <> 'remove'            LEFT JOIN companypricecompanypricematerialtypepriceitem t ON s.price_type = 'materialtype'            AND s.id = t.companypriceid            AND t.materialtypeid = r.id            LEFT JOIN companypricecompanypricematerialgrouppriceitem v ON s.price_type = 'materialgroup'            AND s.id = v.companypriceid            AND v.materialgroupid = q.id            RIGHT JOIN (              SELECT                ob.txno,                obmat.materialcode,                channel.code,                ob.createtime              FROM                view_sd_ob_header AS ob                LEFT JOIN view_sd_ob_material AS obmat ON ob.id = obmat.outbounddeliveryid                LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid                LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id              WHERE                TRUE                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                AND materialcode != ''                AND ob.txtype IN ('OB')                AND ob.movementtypecode = 'OB-17'                AND obmat.stocktypecode = 'Normal Stock Item'            ) ob ON ob.txno = c.txno            AND ob.materialcode = p.CODE          WHERE c.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND            (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)            AND c.txno = ob.txno            AND s.valid_from < ob.createtime          ORDER BY            s.id DESC,            s.valid_from DESC,            t.detailorderno,            v.detailorderno        ) AS mat      WHERE        materialtypecode IS NOT NULL      GROUP BY        txno,        materialtypecode    ) price ON price.txno = ob.txno    AND price.materialtypecode = obmat.materialtypecode  WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.txtype = 'OB'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND obmat.stocktypecode = 'Normal Stock Item'    AND ifnull(obmat.special_materialtype, '') NOT IN ('goldfee')    AND ifnull(obmat.materialtypecode, '') NOT IN ('SMT40')  GROUP BY    ob.txno,    ob.outletid,    obmat.detailorderno,    obmat.materialcode  ORDER BY    ob.outletid,    ob.txno;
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

## POSG/205/filter_pos_listing_date.jsp — POSG205 รายการส่งมอบสินค้างานสั่งทำ - ตามวันที่

- เมนู: POSG205 รายการส่งมอบสินค้างานสั่งทำ - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/205/filter_pos_listing_date.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`
- เรียก jasper: `POSG205.jrxml`

#### `reportdefault/POSG/205/POSG205.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txno, txdate, remark, status, outletcode, outletname, partner, materialcode, materialname, order_unitname, weight, base_price, discount_amount, netamount_before_vat, netamount_after_vat, vat_amount, amount, sumcash, sumcreditcard, sumtransfer, sumother, settle, deposit, so_txno, settle_remain, salepersoncode, salepersonname, code, association_redemption_price, storagelocationcode, storagelocationname, DELIVERYPLACECODE
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight_1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount_1` Sum/Group = ``; `sum_beforevat` Sum/Group = ``; `sum_beforevat_1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat_1` Sum/Group = ``; `sum_aftervat` Sum/Group = ``; `sum_aftervat_1` Sum/Group = ``; `sum_deposit` Sum/Group = ``; `sum_deposit_1` Sum/Group = ``; `sum_settle` Sum/Group = ``; `sum_settle_1` Sum/Group = ``; `sum_cash_1` Sum/Group = ``; `sum_credit_1` Sum/Group = ``; `sum_transfer_1` Sum/Group = ``; `sum_other_1` Sum/Group = ``; `sumall_weight` Sum = ``; `sumall_discount` Sum = ``; `sumall_beforevat` Sum = ``; `sumalll_vat` Sum = ``; `sumall_aftervat` Sum = ``; `sumall_deposit` Sum = ``; `sumall_cash` Sum = ``; `sumall_credit` Sum = ``; `sumall_other` Sum = ``; `sumall_settle` Sum = ``; `sumall_transfer` Sum = ``; `sum_cash` Sum/Group = ``; `sum_credit` Sum/Group = ``; `sum_transfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `settle` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG205)

- REPORTCODE: `POSG205`
- REPORTNAME: `POSG205`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txtype,txno,txdate,remark,status,so_txno,salepersoncode,salepersonname,outletcode,outletname,partner,materialcode,materialname,weight,base_price,association_redemption_price,discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,settle,settle_remain,sumcash,sumcreditcard,sumtransfer,sum…`
- HEADERCAPTION: `ประเภทเอกสาร,เลขที่เอกสาร,วันที่,หมายเหตุ,สถานะ,เลขที่อ้างอิงSO,รหัสพนักงานขาย,ชื่อพนักงานขาย,รหัสจุดขาย,ชื่อจุดขาย,ลูกค้า,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าฐานภาษี,ราคาทองรูปพรรณรับซื้อคืน,ส่วนลด,ราคาก่อนvat,vat,ราคาสุทธิ,ใช้มัดจำ,มัดจำคงเหลือ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT    ob.txtype AS txtype,    ob.txno AS txno,    ob.txdate AS txdate,    ob.remark AS remark,    ob.status AS status,    ob.outletcode AS outletcode,    ob.outletname AS outletname,    ob.vat_businesspartner_name AS partner,    obmat.materialcode AS materialcode,    obmat.materialname AS materialname,    obmat.order_unitname AS order_unitname,    obmat.weight AS weight,    obmat.redemption_base_price AS base_price,    ob.discount_amount,    ob.netamount_before_vat AS netamount_before_vat,    ob.netamount_after_vat AS netamount_after_vat,    ob.vat_amount AS vat_amount,    ob.amount,    round(ifnull(amount.sumcash, 0), 2) AS sumcash,    round(ifnull(amount.sumcreditcard, 0), 2) AS sumcreditcard,    round(ifnull(amount.sumtransfer, 0), 2) AS sumtransfer,    round(ifnull(amount.sumother, 0), 2) AS sumother,    round(ifnull(amount.settle, 0), 2) AS settle,    remain.amount AS deposit,    so.txno AS so_txno,    remain.settle_remain,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    channel.code,    price.association_redemption_price,    ob.storagelocationcode AS storagelocationcode,    ob.storagelocationname AS storagelocationname,    ob.deliveryplacecode  FROM    view_sd_ob_header AS ob    LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        txno,        detailorderno,        sum(settle) AS settle,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumtransfer) AS sumtransfer,        sum(sumother) AS sumother      FROM        (          SELECT            ob.txno,            channel.code,            obp.detailorderno,            obp.receivemethodcode,            obp.receivemethodname,            obp.amount AS settle,            0.00 AS sumcash,            0.00 AS sumcreditcard,            0.00 AS sumtransfer,            0.00 AS sumother          FROM            view_sd_ob_header AS ob            LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND ob.movementtypecode = 'OB-17'            AND ob.txtype = 'OB'            AND obp.receivemethodcode = '001'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obp.receivemethodcode                         UNION            SELECT            ob.txno,            obp.detailorderno,            obp.receivemethodcode,            obp.receivemethodname,            channel.code,            0 AS settle,            ifnull(round(IF(rm.is_cash = 'Y', obp.amount, 0), 2), 0) AS sumcash,            ifnull(round(IF(rm.is_creditcard = 'Y', obp.amount, 0), 2), 0) AS sumcreditcard,            ifnull(round(IF(rm.is_transfer = 'Y', obp.amount, 0), 2), 0) AS sumtransfer,            ifnull(round(IF(rm.is_gl = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_voucher = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_check = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'Y', obp.amount, 0), 2), 0) AS sumother          FROM            view_sd_ob_header AS ob            LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id            LEFT JOIN view_ob_ob_paymentitem AS obp ON obp.outbounddeliveryid = ob.id            LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = obp.receivemethodid            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND obmat.materialcode != ''            AND ob.movementtypecode = 'OB-17'            AND ob.txtype = 'OB'            AND obp.receivemethodcode != '001'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obp.detailorderno        ) AS you      GROUP BY        txno    ) AS amount ON amount.txno = ob.txno    LEFT JOIN (      SELECT        a.txno,        a.netamount_after_vat,        b.materialcode,        b.materialname,        b.amount - c.amount AS settle_remain,        sum(b.amount) AS amount      FROM        view_sd_so_header a        LEFT JOIN saleordersaleorderpaymentitem b ON b.saleorderid = a.saleorderid        INNER JOIN (          SELECT            ob.txno,            ob.txdate,            channel.code,            ob.flow_refdocno,            b.receivemethodname,            b.receivemethodcode,            b.remark,            sum(b.amount) AS amount          FROM            view_sd_ob_header ob            LEFT JOIN view_ob_ob_paymentitem b ON b.outbounddeliveryid = ob.id            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            b.remark = 'Y'            AND b.receivemethodcode = 001            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            flow_refdocno        ) c ON c.flow_refdocno = a.txno      GROUP BY        a.txno    ) remain ON remain.txno = so.txno    LEFT JOIN (      SELECT        *      FROM        (          SELECT            c.txno,            r.description,            t.materialtypecode,            t.materialtypename,            ifnull(              IF(q.sellprice_strategy = 'companyprice', t.association_redemption_price, t.association_redemption_price),              ifnull(IF(q.sellprice_strategy = 'companyprice', v.association_redemption_price, v.association_redemption_price), 0)            ) AS association_redemption_price          FROM            view_sd_ob_header c            LEFT JOIN view_sd_ob_material d ON d.outbounddeliveryid = c.id            LEFT JOIN materialmaterial p ON p.id = d.materialid            LEFT JOIN materialgroupmaterialgroup q ON p.materialgroupid = q.id            LEFT JOIN materialtypematerialtype r ON q.materialtypeid = r.id            LEFT JOIN companypricecompanyprice s ON s.usagestatus = 'release'            AND s.removestatus <> 'remove'            LEFT JOIN companypricecompanypricematerialtypepriceitem t ON s.price_type = 'materialtype'            AND s.id = t.companypriceid            AND t.materialtypeid = r.id            LEFT JOIN companypricecompanypricematerialgrouppriceitem v ON s.price_type = 'materialgroup'            AND s.id = v.companypriceid            AND v.materialgroupid = q.id            RIGHT JOIN (              SELECT                ob.txno,                obmat.materialcode,                ob.createtime,                channel.code              FROM                view_sd_ob_header AS ob                LEFT JOIN view_sd_ob_material AS obmat ON ob.id = obmat.outbounddeliveryid                LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid                LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id              WHERE                TRUE                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)                AND materialcode != ''                AND ob.txtype IN ('OB')                AND ob.movementtypecode = 'OB-17'                AND obmat.stocktypecode = 'Normal Stock Item'            ) ob ON ob.txno = c.txno            AND ob.materialcode = p.CODE          WHERE c.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND            (t.materialtypeid IS NOT NULL OR v.materialgroupid IS NOT NULL)            AND c.txno = ob.txno            AND s.valid_from < ob.createtime          ORDER BY            s.id DESC,            s.valid_from DESC,            t.detailorderno,            v.detailorderno        ) AS mat      WHERE        materialtypecode IS NOT NULL      GROUP BY        txno,        materialtypecode    ) price ON price.txno = ob.txno    AND price.materialtypecode = obmat.materialtypecode  WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.txtype = 'OB'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND obmat.stocktypecode = 'Normal Stock Item'    AND ifnull(obmat.special_materialtype, '') NOT IN ('goldfee')    AND ifnull(obmat.materialtypecode, '') NOT IN ('SMT40')  GROUP BY    ob.txno,    ob.txdate,    obmat.detailorderno,    obmat.materialcode  ORDER BY    ob.txdate,    ob.txno;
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

## POSG/206/filter_pos_listing_outlet.jsp — POSG206 รายการรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย

- เมนู: POSG206 รายการรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/206/filter_pos_listing_outlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/206/POSG206.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txt, txtype, txno, flow_ref, status, txdate, remark, outletcode, outletname, materialcode, materialname, plan_delivery_date, order_unitname, stocktypecode, quantity, amount, delivery_unit, sendback, valueback, salepersoncode, salepersonname, detailorderno
- variables (สูตรรวม/คำนวณ): `No` Count/Group = ``; `sum_quantity` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_deliveryunit` Sum/Group = ``; `sum_sendback` Sum/Group = ``; `sum_valueback` Sum/Group = ``; `sum_quantity_1` Sum = ``; `sum_amount_1` Sum = ``; `sum_deliveryunit_1` Sum = ``; `sum_sendback_1` Sum = ``; `sum_valueback_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG206)

- REPORTCODE: `POSG206`
- REPORTNAME: `POSG206`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txtype,txno,flow_ref,status,txdate,remark,outletcode,outletname,salepersoncode,salepersonname,materialcode,materialname,plan_delivery_date,quantity,amount,delivery_unit,sendback,valueback`
- HEADERCAPTION: `ประเภทเอกสาร,เลขที่เอกสาร,เลขที่เอกสารต้นทาง,สถานะ,วันที่เอกสาร,หมายเหตุ,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานขาย,ชื่อพนักงานขาย,รหัสสินค้า,ชื่อสินค้า,วันที่ส่งมอบ,จำนวน,มูลค่าสินค้า,จำนวนที่ส่งแล้ว,จำนวนค้างส่ง,มูลค่าค้างส่ง`
- backup_reportname
: ` `

```sql
SELECT    concat(so.txtype, '', so.outletcode) AS txt,    so.txtype AS txtype,    so.txno AS txno,    ob.txno AS flow_ref,    so.status AS status,    so.txdate AS txdate,    so.remark AS remark,    so.outletcode AS outletcode,    so.outletname AS outletname,    sm.materialcode AS materialcode,    sm.materialname AS materialname,    so.plan_delivery_date AS plan_delivery_date,    sm.order_unitname AS order_unitname,    sm.stocktypecode AS stocktypecode,    ifnull(      round(        IF(sm.stocktypecode = 'Normal Stock Item', sm.quantity, IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity, 1)),        2      ),      0    ) AS quantity,    ifnull(sm.amount, 0) AS amount,    ifnull(round(sm.delivery_unit, 2), 0) AS delivery_unit,    ifnull(      IF(        sm.stocktypecode = 'Normal Stock Item',        sm.quantity - sm.delivery_unit,        IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity - sm.delivery_unit, 1)      ),      0    ) AS sendback,    ifnull(IF(sm.delivery_unit != 0, 0.00, sm.amount), 0) AS valueback,    so.salepersoncode AS salepersoncode,    so.salepersonname AS salepersonname,    sm.detailorderno AS detailorderno  FROM    view_sd_so_header AS so    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN view_sd_ob_header AS ob ON ob.flow_refdocno = so.txno    WHERE    TRUE    AND sm.materialcode != ''    AND so.movementtypecode = 'SO-10'    AND so.TXTYPE = 'SO'    AND so.STATUS IN ('active1', 'successAR1')    AND ob.txno IS NULL    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND sm.stocktypecode = 'Normal Stock Item'  GROUP BY    so.txno,    so.outletcode,    sm.detailorderno         UNION    SELECT    concat(ob.txtype, '', ob.outletcode) AS txt,    ob.txtype,    ob.txno,    so.txno AS flow_ref,    ob.status,    ob.txdate,    ob.remark,    ob.outletcode,    ob.outletname,    obmat.materialcode,    obmat.materialname,    ob.plan_delivery_date,    obmat.order_unitname,    obmat.stocktypecode,    ifnull(      round(        IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity, 1)),        2      ),      0    ) AS quantity,    ifnull(sum(DISTINCT (obmat.amount)), 0) AS ob_amount,    ifnull(round(obmat.receive_unit, 2), 0) AS receive_unit,    ifnull(      IF(        obmat.stocktypecode = 'Normal Stock Item',        obmat.quantity - obmat.receive_unit,        IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity - obmat.receive_unit, 1)      ),      0    ) AS sendback,    ifnull(IF(obmat.receive_unit != 0, 0.00, sum(DISTINCT (obmat.amount))), 0) AS valueback,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    obmat.detailorderno  FROM    view_sd_ob_header AS ob    INNER JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno    WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.txtype = 'OB'    AND ob.STATUS IN ('wait_receive')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND obmat.stocktypecode = 'Normal Stock Item'    GROUP BY    ob.txno,    ob.outletcode,    obmat.detailorderno  ORDER BY    outletcode,    txno,    detailorderno;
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

## POSG/207/filter_pos_listing_date.jsp — POSG207 รายการรับสินค้าและส่งมอบค้างส่ง - ตามวันที่

- เมนู: POSG207 รายการรับสินค้าและส่งมอบค้างส่ง - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/207/filter_pos_listing_date.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/207/POSG207.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txt, txtype, txno, flow_ref, status, txdate, remark, outletcode, outletname, movementtypecode, materialcode, materialname, plan_delivery_date, order_unitname, stocktypecode, quantity, amount, delivery_unit, sendback, valueback, salepersoncode, salepersonname, detailorderno
- variables (สูตรรวม/คำนวณ): `No` Count/Group = ``; `sum_quantity` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_deliveryunit` Sum/Group = ``; `sum_sendback` Sum/Group = ``; `sum_valueback` Sum/Group = ``; `sum_quantity_1` Sum = ``; `sum_amount_1` Sum = ``; `sum_deliveryunit_1` Sum = ``; `sum_sendback_1` Sum = ``; `sum_valueback_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG207)

- REPORTCODE: `POSG207`
- REPORTNAME: `POSG207`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txtype,txno,flow_ref,status,txdate,remark,outletcode,outletname,salepersoncode,salepersonname,materialcode,materialname,plan_delivery_date,quantity,amount,delivery_unit,sendback,valueback`
- HEADERCAPTION: `ประเภทเอกสาร,เลขที่เอกสาร,เลขที่เอกสารต้นทาง,สถานะ,วันที่,หมายเหตุ,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานขาย,ชื่อพนักงาน,รหัสสินค้า,ชื่อสินค้า,วันที่ส่งมอบ,จำนวน,มูลค้าสินค้า,จำนวนที่ส่งแล้ว,จำนวนค้างส่ง,มูลค่าค้างส่ง`
- backup_reportname
: ` `

```sql
SELECT    concat(so.txtype, '', so.outletcode) AS txt,    so.txtype AS txtype,    so.txno AS txno,    ob.txno AS flow_ref,    so.status AS status,    so.txdate AS txdate,    so.remark AS remark,    so.outletcode AS outletcode,    so.outletname AS outletname,    sm.materialcode AS materialcode,    sm.materialname AS materialname,    so.plan_delivery_date AS plan_delivery_date,    sm.order_unitname AS order_unitname,    sm.stocktypecode AS stocktypecode,    ifnull(      round(        IF(sm.stocktypecode = 'Normal Stock Item', sm.quantity, IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity, 1)),        2      ),      0    ) AS quantity,    ifnull(sm.amount, 0) AS amount,    ifnull(round(sm.delivery_unit, 2), 0) AS delivery_unit,    ifnull(      IF(        sm.stocktypecode = 'Normal Stock Item',        sm.quantity - sm.delivery_unit,        IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity - sm.delivery_unit, 1)      ),      0    ) AS sendback,    ifnull(IF(sm.delivery_unit != 0, 0.00, sm.amount), 0) AS valueback,    so.salepersoncode AS salepersoncode,    so.salepersonname AS salepersonname,    sm.detailorderno AS detailorderno  FROM    view_sd_so_header AS so    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN view_sd_ob_header AS ob ON ob.flow_refdocno = so.txno    WHERE    TRUE    AND sm.materialcode != ''    AND so.movementtypecode = 'SO-10'    AND so.TXTYPE = 'SO'    AND so.STATUS IN ('active1', 'successAR1')    AND ob.txno IS NULL    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND sm.stocktypecode = 'Normal Stock Item'  GROUP BY    so.txno,    so.txdate,    sm.detailorderno         UNION    SELECT    concat(ob.txtype, '', ob.outletcode) AS txt,    ob.txtype,    ob.txno,    so.txno AS flow_ref,    ob.status,    ob.txdate,    ob.remark,    ob.outletcode,    ob.outletname,    obmat.materialcode,    obmat.materialname,    ob.plan_delivery_date,    obmat.order_unitname,    obmat.stocktypecode,    ifnull(      round(        IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity, 1)),        2      ),      0    ) AS quantity,    ifnull(sum(DISTINCT (obmat.amount)), 0) AS ob_amount,    ifnull(round(obmat.receive_unit, 2), 0) AS receive_unit,    ifnull(      IF(        obmat.stocktypecode = 'Normal Stock Item',        obmat.quantity - obmat.receive_unit,        IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity - obmat.receive_unit, 1)      ),      0    ) AS sendback,    ifnull(IF(obmat.receive_unit != 0, 0.00, sum(DISTINCT (obmat.amount))), 0) AS valueback,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    obmat.detailorderno  FROM    view_sd_ob_header AS ob    INNER JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_sd_ob_header AS so ON ob.flow_refdocno = so.txno    WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.txtype = 'OB'    AND ob.STATUS IN ('wait_receive')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND obmat.stocktypecode = 'Normal Stock Item'    GROUP BY    ob.txno,    ob.txdate,    obmat.detailorderno  ORDER BY    txdate,    txno,    detailorderno;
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

## POSG/208/filter_pos_summary_outlet.jsp — POSG208 สรุปยอดรับสั่งทำสินค้า - ตามจุดขาย

- เมนู: POSG208 สรุปยอดรับสั่งทำสินค้า - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/208/filter_pos_summary_outlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/208/POSG208.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, payamount, code
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``; `total_payamount` Sum = ``; `countdetail` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG208)

- REPORTCODE: `POSG208`
- REPORTNAME: `POSG208`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,discount_amount,vat_amount,netamount_after_vat,payamount,sumcash,sumcreditcard,sumother,sumtransfer`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,vat,มูลค่าสุทธิ,มัดจำ,เงินสด,บัตรเครดิต,อื่นๆ,เงินโอน`
- backup_reportname
: ` `

```sql
SELECT    so.txdate AS txdate,    so.txno AS txno,    so.outletcode AS outletcode,    so.outletname AS outletname,    count(DISTINCT so.txno) AS bill,    somat.quantity,    mat.amount,    mat.discount_amount,    mat.extra_discount_amount,    mat.vat_amount,    mat.netamount_before_vat,    mat.netamount_after_vat,    sopay.sumcash,    sopay.sumcreditcard,    sopay.sumother,    sopay.sumtransfer,    sopay.sumgl,    sopay.payamount,    channel.code  FROM    view_sd_so_header AS so    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN (      SELECT        txdate,        outletcode,        outletname,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumother) AS sumother,        sum(sumgl) AS sumgl,        sum(sumtransfer) AS sumtransfer,        sum(payamount) AS payamount      FROM        (          SELECT            so.saleorderid,            so.txno,            so.txdate,            sr.detailorderno,            so.outletcode,            so.outletname,            channel.code,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_cash = 'y', sr.amount, 0), 2), 0)            ) AS sumcash,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_transfer = 'y', sr.amount, 0), 2), 0)            ) AS sumtransfer,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_creditcard = 'y', sr.amount, 0), 2), 0)            ) AS sumcreditcard,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_gl = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_check = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_thirdparty = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_voucher = 'y', sr.amount, 0), 2), 0)            ) AS sumother,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_gl = 'y', sr.amount, 0), 2), 0)            ) AS sumgl,            IF(sm.stocktypecode = 'Non stock (STD_Cost)', 0, round(sp.AMOUNT, 2)) AS payamount          FROM            view_sd_so_header AS so            LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid            LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.saleorderid            LEFT JOIN saleordersaleorderpaymentitem AS sp ON sp.saleorderid = so.saleorderid            AND sp.detailorderno = sr.detailorderno            LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = sr.receivemethodid            LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND sm.materialcode != ''            AND so.txtype = 'SO'            AND so.movementtypecode = 'SO-10'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            sr.detailorderno,            so.txno          ORDER BY            so.txno DESC        ) AS sumall      GROUP BY        sumall.outletcode    ) AS sopay ON sopay.outletcode = so.outletcode    LEFT JOIN (      SELECT        so.txdate,        so.outletcode,        channel.code,        sum(          IF(sm.stocktypecode = 'Normal Stock Item', sm.quantity, 0) +          IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity, 0)        ) AS quantity      FROM        view_sd_so_header AS so        LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      WHERE        so.txtype = 'SO'        AND so.movementtypecode = 'SO-10'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        so.outletcode    ) AS somat ON somat.outletcode = so.outletcode    LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        txdate,        outletcode,        outletname,        sum(amount) AS amount,        sum(discount_amount) AS discount_amount,        sum(extra_discount_amount) AS extra_discount_amount,        sum(vat_amount) AS vat_amount,        sum(netamount_before_vat) AS netamount_before_vat,        sum(netamount_after_vat) AS netamount_after_vat      FROM        (          SELECT            so.txdate,            so.outletcode,            so.outletname,            so.txno,            channel.code,            IF(sm.stocktypecode = 'Non stock (STD_Cost)', 0, round(sp.AMOUNT, 2)) AS payamount,            so.amount AS amount,            so.discount_amount AS discount_amount,            so.extra_discount_amount AS extra_discount_amount,            so.vat_amount AS vat_amount,            so.netamount_before_vat AS netamount_before_vat,            so.netamount_after_vat AS netamount_after_vat          FROM            view_sd_so_header AS so            LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid            LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.saleorderid            LEFT JOIN saleordersaleorderpaymentitem AS sp ON sp.saleorderid = so.saleorderid            AND sp.detailorderno = sr.detailorderno            LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id            WHERE            so.txtype = 'SO'            AND so.movementtypecode = 'SO-10'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            so.txno        ) AS sumall      GROUP BY        sumall.outletcode    ) AS mat ON mat.outletcode = so.outletcode  WHERE    TRUE    AND sm.materialcode != ''    AND so.txtype = 'SO'    AND so.movementtypecode = 'SO-10'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY   so.outletcode  ORDER BY   so.outletcode DESC;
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

## POSG/209/filter_pos_summary_date.jsp — POSG209 สรุปยอดรับสั่งทำสินค้า - ตามวันที่

- เมนู: POSG209 สรุปยอดรับสั่งทำสินค้า - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/209/filter_pos_summary_date.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/209/POSG209.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, payamount
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``; `total_payamount` Sum = ``; `countdetail` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG209)

- REPORTCODE: `POSG209`
- REPORTNAME: `POSG209`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,bill,quantity,amount,discount_amount,vat_amount,netamount_after_vat,payamount,sumcash,sumcreditcard,sumother,sumtransfer`
- HEADERCAPTION: `วันที่เอกสาร,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,vat,มูลค่าสุทธิ,มัดจำ,เงินสด,บัตรเครดิต,อื่นๆ,เงินโอน`
- backup_reportname
: ` `

```sql
SELECT    so.txdate,    so.txno,    so.outletcode,    so.outletname,    count(DISTINCT so.txno) AS bill,    somat.quantity,    mat.amount,    mat.discount_amount,    mat.extra_discount_amount,    mat.vat_amount,    mat.netamount_before_vat,    mat.netamount_after_vat,    sopay.sumcash,    sopay.sumcreditcard,    sopay.sumother,    sopay.sumtransfer,    sopay.sumgl,    round(sopay.payamount, 2) AS payamount  FROM    view_sd_so_header AS so    LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN (      SELECT        txdate,        outletcode,        outletname,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumother) AS sumother,        sum(sumgl) AS sumgl,        sum(sumtransfer) AS sumtransfer,        sum(payamount) AS payamount      FROM        (          SELECT            so.saleorderid,            so.txno,            so.txdate,            sr.detailorderno,            so.outletcode,            so.outletname,            channel.code,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_cash = 'y', sr.amount, 0), 2), 0)            ) AS sumcash,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_transfer = 'y', sr.amount, 0), 2), 0)            ) AS sumtransfer,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_creditcard = 'y', sr.amount, 0), 2), 0)            ) AS sumcreditcard,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_gl = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_check = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_thirdparty = 'y', sr.amount, 0), 2), 0)            ) +            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_voucher = 'y', sr.amount, 0), 2), 0)            ) AS sumother,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              ifnull(round(IF(rm.is_gl = 'y', sr.amount, 0), 2), 0)            ) AS sumgl,                      IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              round(IF(sp.MATERIALCODE = 'S27-0101', sp.AMOUNT, 0), 2)            ) AS payamount          FROM            view_sd_so_header AS so            LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid            LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.saleorderid            LEFT JOIN saleordersaleorderpaymentitem AS sp ON sp.saleorderid = so.saleorderid            AND sp.detailorderno = sr.detailorderno            LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = sr.receivemethodid            LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND sm.materialcode != ''            AND so.txtype = 'SO'            AND so.movementtypecode = 'SO-10'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            sr.detailorderno,            so.txno          ORDER BY            so.txno DESC        ) AS sumall      GROUP BY        sumall.txdate    ) AS sopay ON sopay.txdate = so.txdate    LEFT JOIN (      SELECT        so.txdate,        so.outletcode,        channel.code,        sum(          IF(sm.stocktypecode = 'Normal Stock Item', sm.quantity, 0) +          IF(sm.stocktypecode = 'Non stock (STD_Cost)', sm.quantity, 0)        ) AS quantity      FROM        view_sd_so_header AS so        LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid    LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      WHERE        so.txtype = 'SO'        AND so.movementtypecode = 'SO-10'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        so.txdate    ) AS somat ON somat.txdate = so.txdate      LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      LEFT JOIN (      SELECT        txdate,        outletcode,        outletname,        sum(amount) AS amount,        sum(discount_amount) AS discount_amount,        sum(extra_discount_amount) AS extra_discount_amount,        sum(vat_amount) AS vat_amount,        sum(netamount_before_vat) AS netamount_before_vat,        sum(netamount_after_vat) AS netamount_after_vat      FROM        (          SELECT            so.txdate,            so.outletcode,            so.outletname,            so.txno,            channel.code,            IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              round(IF(sp.MATERIALCODE = 'S27-0101', sp.AMOUNT, 0), 2)            ) AS payamount,            so.amount AS amount,            so.discount_amount AS discount_amount,            so.extra_discount_amount AS extra_discount_amount,            so.vat_amount AS vat_amount,            so.netamount_before_vat AS netamount_before_vat,            so.netamount_after_vat AS netamount_after_vat          FROM            view_sd_so_header AS so            LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid            LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.saleorderid            LEFT JOIN saleordersaleorderpaymentitem AS sp ON sp.saleorderid = so.saleorderid            AND sp.detailorderno = sr.detailorderno            LEFT JOIN outbounddeliveryoutbounddelivery AS ob ON ob.flow_refdocno = so.txno            LEFT JOIN outletoutlet AS outlet ON outlet.id = so.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            so.txtype = 'SO'            AND so.movementtypecode = 'SO-10'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            so.txno        ) AS sumall      GROUP BY        sumall.txdate    ) AS mat ON mat.txdate = so.txdate  WHERE    TRUE    AND sm.materialcode != ''    AND so.txtype = 'SO'    AND so.movementtypecode = 'SO-10'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (so.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    so.txdate  ORDER BY    so.txdate DESC;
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

## POSG/210/filter_pos_summary_outlet.jsp — POSG210 สรุปยอดรับสินค้าสั่งทำ - ตามจุดขาย

- เมนู: POSG210 สรุปยอดรับสินค้าสั่งทำ - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/210/filter_pos_summary_outlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/210/POSG210.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txno, movementtypecode, txdate, outletcode, outletname, bill, quantity, amount, discount_amount, vat_amount, netamount_after_vat, payamount, code
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `total_payamount` Sum = ``; `countdetail` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG210)

- REPORTCODE: `POSG210`
- REPORTNAME: `POSG210`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,discount_amount,vat_amount,netamount_after_vat`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,vat,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT    so.txno AS txno,    ob.movementtypecode AS movementtypecode,    so.txdate AS txdate,    ob.outletcode AS outletcode,    ob.outletname AS outletname,    count(DISTINCT so.txno) AS bill,    obquan.quantity AS quantity,    obquan.amount,    obquan.discount_amount,    obquan.vat_amount,    round(obquan.netamount_after_vat, 2) AS netamount_after_vat,    pay.payamount,    channel.code  FROM    view_sd_ob_header AS ob    LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        txno,        outletcode,        sum(payamount) AS payamount      FROM        (          SELECT            ob.outletcode,            ob.txno,            ob.txdate,            channel.code,               IF(              sm.stocktypecode = 'Non stock (STD_Cost)',              0,              round(IF(sp.MATERIALCODE = 'S25-0301', sp.AMOUNT, 0), 2)            ) AS payamount          FROM            view_sd_ob_header AS ob            LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id            LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno            LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid             LEFT JOIN view_sd_so_receiveitem AS sr ON sr.saleorderid = so.saleorderid             LEFT JOIN saleordersaleorderpaymentitem AS sp ON sp.saleorderid = so.saleorderid             AND sp.detailorderno = sr.detailorderno            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id            WHERE            TRUE            AND obmat.materialcode != ''            AND ob.movementtypecode = 'OB-17'            AND ob.TXTYPE = 'OB'            AND obmat.detailorderno != '200'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            sr.detailorderno,            ob.txno          ORDER BY            ob.txno DESC        ) AS top      GROUP BY        outletcode    ) pay ON pay.outletcode = ob.outletcode    LEFT JOIN (      SELECT        sum(quantity) AS quantity,        outletcode,        txdate,        sum(amount) AS amount,        sum(discount_amount) AS discount_amount,        sum(vat_amount) AS vat_amount,        sum(netamount_after_vat) AS netamount_after_vat      FROM        (          SELECT            ob.txno,            obmat.detailorderno,            ob.outletcode,            ob.txdate,            obmat.materialcode,            obmat.materialname,            so.amount,            so.discount_amount,            so.vat_amount,            channel.code,            so.netamount_after_vat,            IF(obmat.stocktypecode = 'normal stock item', obmat.quantity, 0) +            IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity, 0) AS quantity          FROM            view_sd_ob_header AS ob            LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id          LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno            LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          WHERE            TRUE            AND obmat.materialcode != ''            AND ob.movementtypecode = 'OB-17'            AND ob.TXTYPE = 'OB'            AND obmat.detailorderno != '200'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno          ORDER BY            ob.txno        ) AS dd      GROUP BY        outletcode    ) AS obquan ON obquan.outletcode = ob.outletcode  WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.TXTYPE = 'OB'    AND obmat.detailorderno != '200'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    ob.outletcode  ORDER BY    ob.outletcode;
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

## POSG/211/filter_pos_summary_date.jsp — POSG211 สรุปยอดรับสินค้าสั่งทำ - ตามวันที่

- เมนู: POSG211 สรุปยอดรับสินค้าสั่งทำ - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/211/filter_pos_summary_date.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/211/POSG211.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, bill, outletcode, outletname, quantity, amount, discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, code
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `countdetail` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG211)

- REPORTCODE: `POSG211`
- REPORTNAME: `POSG211`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outletcode,outletname,bill,quantity,amount,discount_amount,vat_amount,netamount_after_vat`
- HEADERCAPTION: `วันที่เอกสาร,จุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,vat,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT    so.txno,    ob.txdate,    count(DISTINCT so.txno) AS bill,    ob.outletcode AS outletcode,    ob.outletname AS outletname,    sum(      IF(obmat.stocktypecode = 'normal stock item', obmat.quantity, 0) +      IF(obmat.stocktypecode = 'Non stock (STD_Cost)', obmat.quantity, 0)    ) AS quantity,    sum(ob.amount) AS amount,    sum(ob.discount_amount) AS discount_amount,    sum(ob.netamount_before_vat) AS netamount_before_vat,    sum(ob.vat_amount) AS vat_amount,    sum(ob.netamount_after_vat) AS netamount_after_vat,    channel.code  FROM    view_sd_ob_header AS ob    LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id    LEFT JOIN view_sd_so_header AS so ON so.txno = obmat.flow_refdocno    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    WHERE    TRUE    AND obmat.materialcode != ''    AND ob.movementtypecode = 'OB-17'    AND ob.TXTYPE = 'OB'    AND obmat.special_materialtype NOT IN ('goldfee')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    ob.txdate  ORDER BY    ob.txdate;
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

## POSG/212/filter_pos_summary_outlet.jsp — POSG212 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามจุดขาย

- เมนู: POSG212 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/212/filter_pos_summary_outlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/212/POSG212.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_after_vat, netamount_before_vat, sumcash, sumcreditcard, sumtransfer, sumother, settle, payamount, code
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_diff` Sum = ``; `total_payamount` Sum = ``; `countdetail` Count = ``; `total_settle` Sum = ``; `total_extra_dis` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG212)

- REPORTCODE: `POSG212`
- REPORTNAME: `POSG212`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,payamount,settle,sumcash,sumcreditcard,sumother,sumtransfer`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,มูลค่าสุทธิ,มัดจำ,ใช้มัดจำ,เงินสด,บัครเครดิต,อื่นๆ,เงินโอน`
- backup_reportname
: ` `

```sql
SELECT    txdate AS txdate,    txno AS txno,    outletcode AS outletcode,    outletname AS outletname,    count(DISTINCT (txno)) AS bill,    sum(quantity) AS quantity,    sum(amount) AS amount,    sum(discount_amount) AS discount_amount,    sum(extra_discount_amount) AS extra_discount_amount,    sum(vat_amount) AS vat_amount,    sum(netamount_after_vat) AS netamount_after_vat,    sum(netamount_before_vat) AS netamount_before_vat,    sum(sumcash) AS sumcash,    sum(sumcreditcard) AS sumcreditcard,    sum(sumtransfer) AS sumtransfer,    sum(sumother) AS sumother,    sum(settle) AS settle,    deposit AS payamount,    code AS code  FROM    (      SELECT        ob.txtype,        ob.txno,        ob.txdate,        ob.remark,        ob.STATUS,        ob.outletcode,        ob.outletname,        ob.vat_businesspartner_name AS partner,        obmat.materialcode,        obmat.materialname,        obmat.order_unitname,        obmat.weight AS weight,        obmat.quantity,        obmat.redemption_base_price AS base_price,        ob.discount_amount,        ob.extra_discount_amount,        ob.netamount_before_vat,        ob.netamount_after_vat,        ob.vat_amount,        ob.amount,        round(ifnull(amount.sumcash, 0), 2) AS sumcash,        round(ifnull(amount.sumcreditcard, 0), 2) AS sumcreditcard,        round(ifnull(amount.sumtransfer, 0), 2) AS sumtransfer,        round(ifnull(amount.sumother, 0), 2) AS sumother,        round(ifnull(amount.settle, 0), 2) AS settle,        remain.amount AS deposit,        so.txno AS so_txno,        ob.salepersoncode AS salepersoncode,        ob.salepersonname AS salepersonname,        channel.code      FROM        view_sd_ob_header AS ob        LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id        LEFT JOIN view_sd_so_header AS so ON ob.flow_refdocno = so.txno        LEFT JOIN view_sd_so_materail AS sm ON sm.saleorderid = so.saleorderid         LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid        LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id          LEFT JOIN (          SELECT            txno,            detailorderno,            sum(settle) AS settle,            sum(sumcash) AS sumcash,            sum(sumcreditcard) AS sumcreditcard,            sum(sumtransfer) AS sumtransfer,            sum(sumother) AS sumother          FROM            (              SELECT                ob.txno,                obp.detailorderno,                obp.receivemethodcode,                obp.receivemethodname,                obp.amount AS settle,                0.00 AS sumcash,                0.00 AS sumcreditcard,                0.00 AS sumtransfer,                0.00 AS sumother              FROM                view_sd_ob_header AS ob                LEFT JOIN outbounddeliveryoutbounddeliverypaymentitem AS obp ON obp.outbounddeliveryid = ob.id                WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND                TRUE                AND ob.movementtypecode = 'OB-17'                AND ob.txtype = 'OB'                AND obp.receivemethodcode = '001'              GROUP BY                ob.txno,                obp.receivemethodcode                                 UNION                SELECT                ob.txno,                obp.detailorderno,                obp.receivemethodcode,                obp.receivemethodname,                0 AS settle,                ifnull(round(IF(rm.is_cash = 'Y', obp.amount, 0), 2), 0) AS sumcash,                ifnull(round(IF(rm.is_creditcard = 'Y', obp.amount, 0), 2), 0) AS sumcreditcard,                ifnull(round(IF(rm.is_transfer = 'Y', obp.amount, 0), 2), 0) AS sumtransfer,                ifnull(round(IF(rm.is_gl = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_voucher = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_check = 'Y', obp.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'Y', obp.amount, 0), 2), 0) AS sumother              FROM                view_sd_ob_header AS ob                LEFT JOIN view_sd_ob_material AS obmat ON obmat.outbounddeliveryid = ob.id                LEFT JOIN outbounddeliveryoutbounddeliverypaymentitem AS obp ON obp.outbounddeliveryid = ob.id                LEFT JOIN receivemethodreceivemethod AS rm ON rm.id = obp.receivemethodid                WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND                TRUE                AND obmat.materialcode != ''                AND ob.movementtypecode = 'OB-17'                AND ob.txtype = 'OB'                AND obp.receivemethodcode != '001'              GROUP BY                ob.txno,                obp.detailorderno            ) AS you          GROUP BY            txno        ) AS amount ON amount.txno = ob.txno        LEFT JOIN (          SELECT            a.txno,            a.netamount_after_vat,            b.materialcode,            b.materialname,            b.amount - c.amount AS settle_remain,            sum(b.amount) AS amount          FROM            view_sd_so_header a            LEFT JOIN saleordersaleorderpaymentitem b ON b.saleorderid = a.saleorderid            INNER JOIN (              SELECT                ob.txno,                ob.txdate,                ob.flow_refdocno,                b.receivemethodname,                b.receivemethodcode,                b.remark,                sum(b.amount) AS amount,                channel.code              FROM                view_sd_ob_header ob                LEFT JOIN outbounddeliveryoutbounddeliverypaymentitem b ON b.outbounddeliveryid = ob.id                LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid               LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id              WHERE                b.remark = 'Y'                AND b.receivemethodcode = 001                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              GROUP BY                flow_refdocno            ) c ON c.flow_refdocno = a.txno           WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY            a.outletcode        ) remain ON remain.txno = so.txno      WHERE        TRUE        AND obmat.materialcode != ''        AND ob.movementtypecode = 'OB-17'        AND ob.txtype = 'OB'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND obmat.stocktypecode = 'Normal Stock Item'        AND ifnull(obmat.special_materialtype, '') NOT IN ('goldfee')        AND ifnull(obmat.materialtypecode, '') NOT IN ('SMT40')      GROUP BY        ob.txno,        ob.outletid,        obmat.detailorderno,        obmat.materialcode      ORDER BY        ob.outletid,        ob.txno,        obmat.detailorderno    ) AS a  GROUP BY    outletcode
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

## POSG/213/filter_pos_summary_date.jsp — POSG213 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามวันที่

- เมนู: POSG213 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/213/filter_pos_summary_date.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `2.jasper`

#### `reportdefault/POSG/213/POSG213.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_after_vat, netamount_before_vat, sumcash, sumcreditcard, sumtransfer, sumother, settle, payamount
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `total_netamount` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``; `total_payamount` Sum = ``; `countdetail` Count = ``; `total_settle` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG213)

- REPORTCODE: `POSG213`
- REPORTNAME: `POSG213`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,payamount,settle,sumcash,sumcreditcard,sumother,sumtransfer`
- HEADERCAPTION: `วันที่เอกสาร,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,vat,มูลค่าสุทธิ,เงินมัดจำ,ใช้มัดจำ,เงินสด,บัตรเครดิต,อื่นๆ,เงินโอน`
- backup_reportname
: ` `

```sql
select      txdate,      txno,      outletcode,      outletname,      count(distinct(txno)) as bill,      sum(quantity) as quantity,      sum(amount) as amount,      sum(discount_amount) as discount_amount,      sum(extra_discount_amount) as extra_discount_amount,      sum(vat_amount) as vat_amount,      sum(netamount_after_vat) as netamount_after_vat,      sum(netamount_before_vat) as netamount_before_vat,      sum(sumcash) as sumcash,      sum(sumcreditcard) as sumcreditcard,      sum(sumtransfer) as sumtransfer,      sum(sumother) as sumother,      sum(settle) as settle,      deposit as payamount  from  (      select          ob.txtype          ,ob.txno          ,ob.txdate          ,ob.remark          ,ob.status          ,ob.outletcode          ,ob.outletname          ,ob.vat_businesspartner_name as partner          ,obmat.materialcode          ,obmat.materialname          ,obmat.order_unitname          ,obmat.quantity as quantity          ,obmat.weight as weight          ,obmat.redemption_base_price as base_price          ,ob.discount_amount          ,ob.extra_discount_amount          ,ob.netamount_before_vat          ,ob.netamount_after_vat          ,ob.vat_amount          ,ob.amount            ,round(ifnull(amount.sumcash,0),2) as sumcash          ,round(ifnull(amount.sumcreditcard,0),2) as sumcreditcard          ,round(ifnull(amount.sumtransfer,0),2) as sumtransfer          ,round(ifnull(amount.sumother,0),2) as sumother          ,round(ifnull(amount.settle,0),2) as settle            #,round(ifnull(amount.settle,0),2) as deposit          ,so.txno as so_txno          ,remain.amount as deposit            ,ob.salepersoncode as salepersoncode          ,ob.salepersonname as salepersonname      from view_sd_ob_header as ob        left join view_sd_ob_material as obmat          on obmat.outbounddeliveryid = ob.id        left join outbounddeliveryoutbounddeliverypaymentitem as obp          on obp.outbounddeliveryid = ob.id        left join view_sd_so_header as so          on ob.flow_refdocno = so.txno        left join view_sd_so_materail as sm          on sm.saleorderid = so.saleorderid        left join receivemethodreceivemethod as rm          on rm.id = obp.receivemethodid        left join outletoutlet as outlet          on outlet.id = ob.outletid        left join distributionchanneldistributionchannel channel          on outlet.distributionchannelid = channel.id        left join      (          select              txno              ,detailorderno              ,sum(settle) as settle              ,sum(sumcash) as sumcash              ,sum(sumcreditcard) as sumcreditcard              ,sum(sumtransfer) as sumtransfer              ,sum(sumother) as sumother          from          (              select                  ob.txno                  ,obp.detailorderno                  ,obp.receivemethodcode                  ,obp.receivemethodname                  ,obp.amount as settle                  ,0.00 as sumcash                  ,0.00 as sumcreditcard                  ,0.00 as sumtransfer                  ,0.00 as sumother              from view_sd_ob_header as ob              left join outbounddeliveryoutbounddeliverypaymentitem as obp                  on obp.outbounddeliveryid = ob.id              left join receivemethodreceivemethod as rm                  on rm.id = obp.receivemethodid              where true                  and ob.movementtypecode='OB-17'                  and ob.txtype = 'OB'                  and obp.receivemethodcode = '001'                  and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              group by ob.txno, obp.receivemethodcode                union                select                  ob.txno                  ,obp.detailorderno                  ,obp.receivemethodcode                  ,obp.receivemethodname                  ,0 as settle                  ,ifnull(round(if(rm.is_cash='Y',obp.amount,0),2),0) as sumcash                  ,ifnull(round(if(rm.is_creditcard='Y',obp.amount,0),2),0) as sumcreditcard                  ,ifnull(round(if(rm.is_transfer='Y',obp.amount,0),2),0) as sumtransfer                  ,ifnull(round(if(rm.is_gl='Y',obp.amount,0),2),0)                  +ifnull(round(if(rm.is_voucher='Y',obp.amount,0),2),0)                  +ifnull(round(if(rm.is_check='Y',obp.amount,0),2),0)                  +ifnull(round(if(rm.is_thirdparty='Y',obp.amount,0),2),0) as sumother              from view_sd_ob_header as ob              left join view_sd_ob_material as obmat                  on obmat.outbounddeliveryid = ob.id              left join outbounddeliveryoutbounddeliverypaymentitem as obp                  on obp.outbounddeliveryid = ob.id              left join receivemethodreceivemethod as rm                  on rm.id = obp.receivemethodid              where true                  and obmat.materialcode!=''                  and ob.movementtypecode='OB-17'                  and ob.txtype = 'OB'                  and obp.receivemethodcode != '001'                  and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              group by ob.txno, obp.detailorderno          ) as you  group by txno      ) as amount          on amount.txno = ob.txno        left join      (          select              a.txno, a.netamount_after_vat, b.materialcode, b.materialname,              b.amount - c.amount as settle_remain, sum(b.amount) as amount, a.txdate          from view_sd_so_header a          left join saleordersaleorderpaymentitem b              on b.saleorderid = a.saleorderid          inner join          (              select                  ob.txno, ob.txdate, ob.flow_refdocno,                  b.receivemethodname, b.receivemethodcode, b.remark,                  sum(b.amount) as amount              from view_sd_ob_header ob              left join outbounddeliveryoutbounddeliverypaymentitem b                  on b.outbounddeliveryid = ob.id              where b.remark = 'Y'                  and b.receivemethodcode = 001                  and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              group by flow_refdocno          ) c              on c.flow_refdocno = a.txno           WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  group by a.txdate      ) remain          on remain.txdate = so.txdate        where true          and obmat.materialcode!=''          and ob.movementtypecode='OB-17'          and ob.txtype = 'OB'          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and obmat.stocktypecode = 'Normal Stock Item'          and ifnull(obmat.special_materialtype,'') not in ('goldfee')          and ifnull(obmat.materialtypecode,'') not in ('SMT40')      group by ob.txno, ob.txdate, obmat.detailorderno, obmat.materialcode      order by ob.txdate, ob.txno  ) as a  group by txdate;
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

## POSG/214/filter_pos_summary_outlet.jsp — POSG214 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย

- เมนู: POSG214 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/214/filter_pos_summary_outlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/214/POSG214.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, receive_unit, rec_sendback, delivery_unit, deli_sendback, valueback
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `countdetail` Count = ``; `total_amount` Sum = ``; `total_recunit` Sum = ``; `total_recsb` Sum = ``; `total_deliunit` Sum = ``; `total_delisb` Sum = ``; `total_valueback` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG214)

- REPORTCODE: `POSG214`
- REPORTNAME: `POSG214`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,receive_unit,rec_sendback,delivery_unit,deli_sendback,valueback`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่าสินค้า,จำนวนรับสินค้าแล้ว,จำนวนสินค้าค้างส่ง,จำนวนสินค้าส่งมอบแล้ว,จำนวนสินค้าค้างส่งมอบ,มูลค่าค้างส่ง`
- backup_reportname
: ` `

```sql
select      test.txdate      ,test.txno      ,test.outletcode      ,test.outletname      ,test.bill as bill      ,test.quantity as quantity      ,ifnull(round(test.amount,2),0) as amount      ,ifnull(round(testt3.receive_unit,2),0) as receive_unit      ,ifnull(round(testt3.sendback,2),0) as rec_sendback      ,ifnull(round(testt2.delivery_unit,2),0) as delivery_unit      ,ifnull(round(testt2.sendback,2),0) as deli_sendback      ,ifnull(round(test.valueback,2),0) as valueback  from  (      select          outletcode, outletname, txdate, sum(quantity) as quantity, txno          ,count(bill) as bill          ,sum(amount) as amount          ,sum(valueback) as valueback      from      (          select              so.txno              ,so.txdate              ,so.outletcode              ,so.outletname              ,count(distinct so.txno) as bill              ,ob.txno as flow_ref              ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity, 1))) as quantity              ,sum(sm.amount) as amount              ,sum(if(sm.delivery_unit != 0, 0.00, sm.amount)) as valueback  -- ? แก้          from view_sd_so_header as so          left join view_sd_so_materail as sm on sm.saleorderid = so.saleorderid          left join view_sd_ob_header as ob on ob.flow_refdocno = so.txno          left join outletoutlet as outlet on outlet.id = so.outletid          left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id          where true              and sm.materialcode!=''              and so.movementtypecode='SO-10'              and so.txtype = 'SO'              and so.status in('active1','successAR1')              and ob.flow_refdocno is null              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              and IFNULL(sm.special_materialtype,'') NOT IN ('goldfee')              and IFNULL(sm.materialtypecode,'') NOT IN ('SMT40')          group by so.outletcode, so.txno            union            select              ob.txno              ,ob.txdate              ,ob.outletcode              ,ob.outletname              ,count(distinct ob.txno) as bill              ,so.txno as flow_ref              ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity, 1))) as quantity              ,sum(obmat.amount) as amount              ,sum(if(obmat.receive_unit != 0, 0.00, obmat.amount)) as valueback  -- ? แก้          from view_sd_ob_header as ob          inner join view_sd_ob_material as obmat on obmat.outbounddeliveryid = ob.id          left join view_sd_so_header as so on ob.flow_refdocno = so.txno          -- ลบ obp ออก          left join outletoutlet as outlet on outlet.id = ob.outletid          left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id          where true              and obmat.materialcode!=''              and ob.movementtypecode='OB-17'              and ob.txtype = 'OB'              and ob.status in('wait_receive')              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              and IFNULL(obmat.special_materialtype,'') NOT IN ('goldfee')              and IFNULL(obmat.materialtypecode,'') NOT IN ('SMT40')          group by ob.outletcode, ob.txno      ) as fff      group by outletcode  ) as test    left join outletoutlet as outlet on outlet.code = test.outletcode    left join  (      select          so.txno as txno_so          ,so.txdate as txdate_so          ,so.outletcode as outletcode_so          ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity, 1))) as quantity          ,sum(sm.delivery_unit) as delivery_unit          ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity - sm.delivery_unit, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity - sm.delivery_unit, 1))) as sendback      from view_sd_so_header as so      left join view_sd_so_materail as sm on sm.saleorderid = so.saleorderid      left join view_sd_ob_header as ob on ob.flow_refdocno = so.txno      -- ลบ obmat ออก      left join outletoutlet as outlet on outlet.id = so.outletid      left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id      where true          and sm.materialcode!=''          and so.movementtypecode='SO-10'          and so.txtype = 'SO'          and so.status in('active1','successAR1')          and ob.flow_refdocno is null          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and IFNULL(sm.special_materialtype,'') NOT IN ('goldfee')          and IFNULL(sm.materialtypecode,'') NOT IN ('SMT40')      group by so.outletcode  ) as testt2  on testt2.outletcode_so = test.outletcode    left join  (      select          ob.txno as txno_ob          ,ob.txdate as txdate_ob          ,ob.outletcode as outletcode_ob          ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity, 1))) as quantity          ,sum(obmat.receive_unit) as receive_unit          ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity - obmat.receive_unit, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity - obmat.receive_unit, 1))) as sendback      from view_sd_ob_header as ob      left join view_sd_ob_material as obmat on ob.id = obmat.outbounddeliveryid      left join view_sd_so_header as so on ob.flow_refdocno = so.txno      -- ลบ obp ออก      left join outletoutlet as outlet on outlet.id = ob.outletid      left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id      where true          and obmat.materialcode!=''          and ob.movementtypecode='OB-17'          and ob.txtype = 'OB'          and ob.status in('wait_receive')          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and IFNULL(obmat.special_materialtype,'') NOT IN ('goldfee')          and IFNULL(obmat.materialtypecode,'') NOT IN ('SMT40')      group by ob.outletcode  ) as testt3  on testt3.outletcode_ob = test.outletcode    group by test.outletcode;  -- ? แก้จาก outlet.code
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

## POSG/215/filter_pos_summary_date.jsp — POSG215 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามวันที่

- เมนู: POSG215 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/215/filter_pos_summary_date.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/215/POSG215.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movementtype` String; `filter_DocCategory_type` String; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, outletcode, outletname, bill, quantity, amount, receive_unit, rec_sendback, delivery_unit, deli_sendback, valueback
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `countdetail` Count = ``; `total_amount` Sum = ``; `total_recunit` Sum = ``; `total_recsb` Sum = ``; `total_deliunit` Sum = ``; `total_delisb` Sum = ``; `total_valueback` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG215)

- REPORTCODE: `POSG215`
- REPORTNAME: `POSG215`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,bill,quantity,amount,receive_unit,rec_sendback,delivery_unit,deli_sendback,valueback`
- HEADERCAPTION: `วันที่เอกสาร,จำนวนบิล,จำนวนชิ้น,มูลค่าสินค้า,จำนวนรับสินค้าแล้ว,จำนวนสินค้าค้างส่ง,จำนวนสินค้าส่งมอบแล้ว,จำนวนสินค้าค้างส่งมอบ,มูลค่าค้างส่ง`
- backup_reportname
: ` `

```sql
select      test.txdate      ,test.txno      ,test.outletcode      ,test.outletname      ,test.bill as bill      ,test.quantity as quantity      ,round(ifnull(test.amount,0),2) as amount      ,round(ifnull(testt3.receive_unit,0),2) as receive_unit      ,round(ifnull(testt3.sendback,0),2) as rec_sendback      ,round(ifnull(testt2.delivery_unit,0),2) as delivery_unit      ,round(ifnull(testt2.sendback,0),2) as deli_sendback      ,round(test.valueback,2) as valueback  from  (      select          outletcode, outletname, txdate, sum(quantity) as quantity, txno          ,count(bill) as bill          ,sum(amount) as amount          ,sum(valueback) as valueback      from      (          select              so.txno              ,so.txdate              ,so.outletcode              ,so.outletname              ,count(distinct so.txno) as bill              ,ob.txno as flow_ref              ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity, 1))) as quantity              ,sum(sm.amount) as amount              ,sum(if(sm.delivery_unit != 0, 0.00, sm.amount)) as valueback  -- ? แก้          from view_sd_so_header as so          left join view_sd_so_materail as sm on sm.saleorderid = so.saleorderid          left join view_sd_ob_header as ob on ob.flow_refdocno = so.txno          left join outletoutlet as outlet on outlet.id = so.outletid          left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id          where true              and sm.materialcode!=''              and so.movementtypecode='SO-10'              and so.txtype = 'SO'              and so.status in('active1','successAR1')              and ob.flow_refdocno is null              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              and IFNULL(sm.special_materialtype,'') NOT IN ('goldfee')              and IFNULL(sm.materialtypecode,'') NOT IN ('SMT40')          group by so.txdate, so.txno            union            select              ob.txno              ,ob.txdate              ,ob.outletcode              ,ob.outletname              ,count(distinct ob.txno) as bill              ,so.txno as flow_ref              ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity, 1))) as quantity              ,sum(obmat.amount) as amount              ,sum(if(obmat.receive_unit != 0, 0.00, obmat.amount)) as valueback  -- ? แก้          from view_sd_ob_header as ob          inner join view_sd_ob_material as obmat on obmat.outbounddeliveryid = ob.id          left join view_sd_so_header as so on ob.flow_refdocno = so.txno          -- ลบ obp ออก          left join outletoutlet as outlet on outlet.id = ob.outletid          left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id          where true              and obmat.materialcode!=''              and ob.movementtypecode='OB-17'              and ob.txtype = 'OB'              and ob.status in('wait_receive')              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              and IFNULL(obmat.special_materialtype,'') NOT IN ('goldfee')              and IFNULL(obmat.materialtypecode,'') NOT IN ('SMT40')          group by ob.txdate, ob.txno      ) as fff      group by txdate  ) as test    left join outletoutlet as outlet on outlet.code = test.outletcode    left join  (      select          so.txno as txno_so          ,so.txdate as txdate_so          ,so.outletcode as outletcode_so          ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity, 1))) as quantity          ,sum(sm.delivery_unit) as delivery_unit          ,sum(if(sm.stocktypecode='Normal Stock Item', sm.quantity - sm.delivery_unit, if(sm.stocktypecode='Non stock (STD_Cost)', sm.quantity - sm.delivery_unit, 1))) as sendback      from view_sd_so_header as so      left join view_sd_so_materail as sm on sm.saleorderid = so.saleorderid      left join view_sd_ob_header as ob on ob.flow_refdocno = so.txno      left join outletoutlet as outlet on outlet.id = so.outletid      left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id      where true          and sm.materialcode!=''          and so.movementtypecode='SO-10'          and so.txtype = 'SO'          and so.status in('active1','successAR1')          and ob.flow_refdocno is null          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and so.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and IFNULL(sm.special_materialtype,'') NOT IN ('goldfee')          and IFNULL(sm.materialtypecode,'') NOT IN ('SMT40')      group by so.txdate  ) as testt2  on testt2.txdate_so = test.txdate    left join  (      select          ob.txno as txno_ob          ,ob.txdate as txdate_ob          ,ob.outletcode as outletcode_ob          ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity, 1))) as quantity          ,sum(obmat.receive_unit) as receive_unit          ,sum(if(obmat.stocktypecode='Normal Stock Item', obmat.quantity - obmat.receive_unit, if(obmat.stocktypecode='Non stock (STD_Cost)', obmat.quantity - obmat.receive_unit, 1))) as sendback      from view_sd_ob_header as ob      left join view_sd_ob_material as obmat on ob.id = obmat.outbounddeliveryid      -- ลบ obp ออก, ลบ so join ออก (ไม่ได้ใช้)      left join outletoutlet as outlet on outlet.id = ob.outletid      left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id      where true          and obmat.materialcode!=''          and ob.movementtypecode='OB-17'          and ob.txtype = 'OB'          and ob.status in('wait_receive')          and $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          and IFNULL(obmat.special_materialtype,'') NOT IN ('goldfee')          and IFNULL(obmat.materialtypecode,'') NOT IN ('SMT40')      group by ob.txdate  ) as testt3  on testt3.txdate_ob = test.txdate    group by test.txdate;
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

## POSG/300/filter_pos_inbound_listing.jsp — POSG300 รายการรับซื้อคืน - จุดขาย

- เมนู: POSG300 รายการรับซื้อคืน - จุดขาย
- ไฟล์ filter: `reportdefault/POSG/300/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/300/POSG300.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, name_goods, weight, partner, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff`  = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_gl` Sum = ``; `sum_all_cash` Sum = ``; `sumcash` Sum/Group = ``; `sumcredit` Sum/Group = ``; `sumtransfer` Sum/Group = ``; `sumother` Sum/Group = ``; `sumgl` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG300)

- REPORTCODE: `POSG300`
- REPORTNAME: `POSG300`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,outletcode,outletname,salepersoncode,salepersonname,partner,materialcode,materialname,matgroupcode,weight,quantity,price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานขาย,ชื่อพนักงานขาย,ชื่อลูกค้า,รหัสประเภทสินค้า,ชื่อประเภทสินค้า,กลุ่มสินค้า,น้ำหนัก,จำนวน,ราคา,มูลค่า,ส่วนลด,ส่วนลดพิเศษ,มูลค่าสุทธิก่อนคิดVAT,VAT,มูลค่าหลังคิดVAT,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน`
- backup_reportname
: ` `

```sql
select      ib.txtype as txtype      ,ib.txdate as txdate      ,if(ib.depstatus = 01 , ib.internal_refdocno, ib.txno) as txno      ,ib.refdocno as refdocno      ,ib.status as status      ,ib.remark as remark      ,ib.movementtypecode as movcode      ,ib.movementtypename as movname      ,ibmat.materialgroupname as name_goods      ,ibmat.materialgroupcode as matgroupcode      ,round(ibmat.weight,3) as weight      ,ib.vat_businesspartner_name as partner      ,ib.document_categorycode as documentcategorycode      ,ib.document_categoryname as documentcategoryname      ,ib.branchcode as branchcode      ,ib.branchname as branchname      ,ib.outletcode as outletcode      ,ib.outletname as outletname      ,ib.storagelocationcode as storagelocationcode      ,ib.storagelocationname as storagelocationname      ,ibmat.materialcode as materialcode      ,ibmat.materialname as materialname      ,ibmat.order_unitcode as unitcode      ,ibmat.order_unitname as unitname      ,if(ibmat.stocktypecode='Normal Stock Item',ibmat.quantity,0) as quantity      ,round(ibmat.price_per_unit,2) as price      ,round(ibmat.amount,2) as amount      ,ibmat.discount_amount as discount_amount      ,ibmat.extra_discount_amount as extra_discount_amount      ,ibmat.vat_amount as vat_amount      ,ibmat.netamount_before_vat as netamount_before_vat      ,ibmat.netamount_after_vat as netamount_after_vat      ,ibpay.sumcash as sumcash      ,ibpay.sumcreditcard as sumcreditcard      ,ibpay.sumvoucher as sumvoucher      ,ibpay.sumtransfer as sumtransfer      ,ibpay.sumgl as sumgl      ,ibpay.sumthirdparty as sumthirdparty      ,ibpay.sumother as sumother      ,ibmat.stocktypecode as stocktypecode      ,ib.salepersoncode as salepersoncode      ,ib.salepersonname as salepersonname  from view_pos_ib_header as ib  left join view_pos_ib_material as ibmat      on ib.id=ibmat.posinbounddeliveryid  left join  (      select          ib.txno as txno          ,100 as detail          ,ibpay.sumcash as sumcash          ,ibpay.sumcreditcard as sumcreditcard          ,ibpay.sumvoucher as sumvoucher          ,ibpay.sumtransfer as sumtransfer          ,ibpay.sumgl as sumgl          ,ibpay.sumthirdparty as sumthirdparty          ,ibpay.sumother as sumother      from view_pos_ib_header as ib      left join view_pos_ib_material as ibmat          on ib.id=ibmat.posinbounddeliveryid      right join temp_report_posinbounddelivery as ibpay          on ib.txno=ibpay.txno       WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) group by txno  ) as ibpay      on ib.txno=ibpay.txno and ibpay.detail = ibmat.detailorderno  where true      and materialcode!=''      and ib.txtype in ('POSIB','POSIBIV')      and ib.movementtypecode = 'POS-IB-01'      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  order by ib.outletcode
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

## POSG/301/filter_pos_inbound_listing.jsp — POSG301 รายการรับซื้อคืน - วันที่

- เมนู: POSG301 รายการรับซื้อคืน - วันที่
- ไฟล์ filter: `reportdefault/POSG/301/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/301/POSG301.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, name_goods, weight, partner, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff`  = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_gl` Sum = ``; `sum_all_cash` Sum = ``; `sumcash` Sum/Group = ``; `sumcredit` Sum/Group = ``; `sumtransfer` Sum/Group = ``; `sumother` Sum/Group = ``; `sumgl` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG301)

- REPORTCODE: `POSG301`
- REPORTNAME: `POSG301`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,outletcode,outletname,salepersoncode,salepersonname,partner,materialcode,materialname,matgroupcode,weight,quantity,price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานขาย,ชื่อพนักงานขาย,ชื่อลูกค้า,รหัสประเภทสินค้า,ชื่อประเภทสินค้า,กลุ่มสินค้า,น้ำหนัก,จำนวน,ราคา,มูลค่า,ส่วนลด,ส่วนลดพิเศษ,มูลค่าสุทธิก่อนคิดVAT,VAT,มูลค่าหลังคิดVAT,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน`
- backup_reportname
: ` `

```sql
select      ib.txtype as txtype      ,ib.txdate as txdate      ,if(ib.depstatus = 01 , ib.internal_refdocno, ib.txno) as txno      ,ib.refdocno as refdocno      ,ib.status as status      ,ib.remark as remark      ,ib.movementtypecode as movcode      ,ib.movementtypename as movname      ,ibmat.materialgroupname as name_goods      ,ibmat.materialgroupcode as matgroupcode      ,round(ibmat.weight,2) as weight      ,ib.vat_businesspartner_name as partner      ,ib.document_categorycode as documentcategorycode      ,ib.document_categoryname as documentcategoryname      ,ib.branchcode as branchcode      ,ib.branchname as branchname      ,ib.outletcode as outletcode      ,ib.outletname as outletname      ,ib.storagelocationcode as storagelocationcode      ,ib.storagelocationname as storagelocationname      ,ibmat.materialcode as materialcode      ,ibmat.materialname as materialname      ,ibmat.order_unitcode as unitcode      ,ibmat.order_unitname as unitname      ,if(ibmat.stocktypecode='Normal Stock Item',ibmat.quantity,0) as quantity      ,round(ibmat.price_per_unit,2) as price      ,round(ibmat.amount,2) as amount      ,ibmat.discount_amount as discount_amount      ,ibmat.extra_discount_amount as extra_discount_amount      ,ibmat.vat_amount as vat_amount      ,ibmat.netamount_before_vat as netamount_before_vat      ,ibmat.netamount_after_vat as netamount_after_vat      ,ibpay.sumcash as sumcash      ,ibpay.sumcreditcard as sumcreditcard      ,ibpay.sumvoucher as sumvoucher      ,ibpay.sumtransfer as sumtransfer      ,ibpay.sumgl as sumgl      ,ibpay.sumthirdparty as sumthirdparty      ,ibpay.sumother as sumother      ,ibmat.stocktypecode as stocktypecode      ,ib.salepersoncode as salepersoncode      ,ib.salepersonname as salepersonname  from view_pos_ib_header as ib  left join view_pos_ib_material as ibmat      on ib.id = ibmat.posinbounddeliveryid  left join  (      select          ib.txno as txno          ,100 as detail          ,ibpay.sumcash as sumcash          ,ibpay.sumcreditcard as sumcreditcard          ,ibpay.sumvoucher as sumvoucher          ,ibpay.sumtransfer as sumtransfer          ,ibpay.sumgl as sumgl          ,ibpay.sumthirdparty as sumthirdparty          ,ibpay.sumother as sumother      from view_pos_ib_header as ib      left join view_pos_ib_material as ibmat          on ib.id = ibmat.posinbounddeliveryid      right join temp_report_posinbounddelivery as ibpay          on ib.txno = ibpay.txno       WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) group by txno  ) as ibpay      on ib.txno = ibpay.txno      and ibpay.detail = ibmat.detailorderno  where true      and materialcode!=''      and ib.txtype in ('POSIB','POSIBIV')      and ib.movementtypecode = 'POS-IB-01'      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  order by ib.txdate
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

## POSG/302/filter_pos_inbound_listing.jsp — POSG302 สมุดค้าของเก่า

- เมนู: POSG302 สมุดค้าของเก่า
- ไฟล์ filter: `reportdefault/POSG/302/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/302/POSG302.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `report_by` ; `report_by` ; `BUSINESSENTITYID` 
- fields: serialnumber, name, materialname, defect, size, weight, vat_businesspartner_taxid, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, txdate, netamount_after_vat, remark, txno, sold_date, sold_remark, sold_price, sold_whom
- variables (สูตรรวม/คำนวณ): `No` Count = ``

#### `reportdefault/POSG/302/pos_head.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`
- fields: code, companyname_th, company_addressno_th, company_road_th, company_subdistrict_th, company_district_th, company_province_th, company_moo_th, company_soi_th, company_roomno_th
- variables (สูตรรวม/คำนวณ): `No` Count = ``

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

## POSG/303/filter_pos_inbound_listing.jsp — POSG303 ยกเลิกรายการรับซื้อคืน

- เมนู: POSG303 ยกเลิกรายการรับซื้อคืน
- ไฟล์ filter: `reportdefault/POSG/303/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/303/POSG303.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, name_goods, weight, partner, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff`  = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_gl` Sum = ``; `sum_all_cash` Sum = ``; `sumcash` Sum/Group = ``; `sumcredit` Sum/Group = ``; `sumtransfer` Sum/Group = ``; `sumother` Sum/Group = ``; `sumgl` Sum/Group = ``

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

## POSG/304/filter_pos_inbound_summary.jsp — POSG304 สรุปยอดรับซื้อคืน - ตามจุดขาย

- เมนู: POSG304 สรุปยอดรับซื้อคืน - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSG/304/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/304/POSG304.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, bill, storagelocationcode, storagelocationname, quantity, weight, outletcode, outletname, amount, discount_amount, extra_discount_amount, vat_amount, netamount_after_vat, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_weight` Sum = ``; `diff` Sum/Group = ``; `total_diff` Sum = ``; `sum_other` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG304)

- REPORTCODE: `POSG304`
- REPORTNAME: `POSG304`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outletcode,outletname,bill,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `วันที่,รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,VAT,มูลค่าสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,        COUNT(DISTINCT ib.txno) AS bill,        ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,        SUM(ibmat.quantity) AS quantity,      SUM(ibmat.weight) AS weight,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        SUM(ROUND(ib.amount, 2)) AS amount,      SUM(ib.discount_amount) AS discount_amount,      SUM(ib.extra_discount_amount) AS extra_discount_amount,      SUM(ib.vat_amount) AS vat_amount,      SUM(ib.netamount_after_vat) AS netamount_after_vat,      SUM(ib.netamount_before_vat) AS netamount_before_vat,        SUM(ibpaid.sumcash) AS sumcash,      SUM(ibpaid.sumcreditcard) AS sumcreditcard,      SUM(ibpaid.sumvoucher) AS sumvoucher,      SUM(ibpaid.sumtransfer) AS sumtransfer,      SUM(ibpaid.sumgl) AS sumgl,      SUM(ibpaid.sumthirdparty) AS sumthirdparty,      SUM(ibpaid.sumother) AS sumother    FROM view_pos_ib_header AS ib    /* MATERIAL SUMMARY */  INNER JOIN (          SELECT              ib.id,              SUM(ibmat.quantity) AS quantity,              SUM(ibmat.weight) AS weight          FROM view_pos_ib_header AS ib            LEFT JOIN view_pos_ib_material AS ibmat                 ON ib.id = ibmat.posinbounddeliveryid            WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND TRUE              AND ib.txtype IN ('POSIB', 'POSIBIV')            GROUP BY ib.txno  ) AS ibmat      ON ib.id = ibmat.id    LEFT JOIN temp_report_posinbounddelivery AS ibpaid         ON ib.txno = ibpaid.txno    WHERE TRUE      AND ib.txtype IN ('POSIB', 'POSIBIV')      AND ib.movementtypecode = 'POS-IB-01'      AND ib.txdate      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    GROUP BY ib.outletcode    ORDER BY      ib.txdate,      ib.txno;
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

## POSG/305/filter_pos_inbound_summary.jsp — POSG305 สรุปยอดรับซื้อคืน - ตามวันที่

- เมนู: POSG305 สรุปยอดรับซื้อคืน - ตามวันที่
- ไฟล์ filter: `reportdefault/POSG/305/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/305/POSG305.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, bill, storagelocationcode, storagelocationname, quantity, weight, outletcode, outletname, amount, discount_amount, extra_discount_amount, vat_amount, netamount_after_vat, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_weight` Sum = ``; `sum_other` Sum/Group = ``; `total_diff`  = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG305)

- REPORTCODE: `POSG305`
- REPORTNAME: `POSG305`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outletcode,outletname,bill,weight,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl`
- HEADERCAPTION: `วันที่,รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,มูลค่าหลังส่วนลด,VAT,มูลค่าสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      COUNT(DISTINCT ib.txno) AS bill,        ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,        SUM(ibmat.quantity) AS quantity,      SUM(ibmat.weight) AS weight,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        SUM(ib.amount) AS amount,      SUM(ib.discount_amount) AS discount_amount,      SUM(ib.extra_discount_amount) AS extra_discount_amount,      SUM(ib.vat_amount) AS vat_amount,      SUM(ib.netamount_after_vat) AS netamount_after_vat,      SUM(ib.netamount_before_vat) AS netamount_before_vat,        SUM(ibpaid.sumcash) AS sumcash,      SUM(ibpaid.sumcreditcard) AS sumcreditcard,      SUM(ibpaid.sumvoucher) AS sumvoucher,      SUM(ibpaid.sumtransfer) AS sumtransfer,      SUM(ibpaid.sumgl) AS sumgl,      SUM(ibpaid.sumthirdparty) AS sumthirdparty,      SUM(ibpaid.sumother) AS sumother    FROM view_pos_ib_header AS ib    /* MATERIAL SUMMARY */  INNER JOIN (      SELECT          ib.id,          SUM(ibmat.quantity) AS quantity,          SUM(ROUND(ibmat.weight, 2)) AS weight      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ib.id = ibmat.posinbounddeliveryid      WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND TRUE          AND ib.txtype IN ('POSIB','POSIBIV')      GROUP BY ib.txno  ) AS ibmat      ON ib.id = ibmat.id    LEFT JOIN temp_report_posinbounddelivery AS ibpaid      ON ib.txno = ibpaid.txno    WHERE TRUE      AND ib.txtype IN ('POSIB','POSIBIV')      AND ib.movementtypecode = 'POS-IB-01'      AND ib.txdate      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    GROUP BY ib.txdate    ORDER BY      ib.txdate,      ib.txno;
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

## POSG/306/filter_posib_pur100.jsp — POSG306 รายงานภาษีซื้อ

- เมนู: POSG306 รายงานภาษีซื้อ
- ไฟล์ filter: `reportdefault/POSG/306/filter_posib_pur100.jsp` (ไม่พบไฟล์บน 233)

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

## POSG/400/filter_pos_inbound_listing.jsp — POSG400 รายการรับขายฝาก

- เมนู: POSG400 รายการรับขายฝาก
- ไฟล์ filter: `reportdefault/POSG/400/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/400/POSG400.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, documentcategoryname, enddate, startdate, interest, adv_interest, interest_payamount, materialcode, materialname, weight, quantity, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, partner, c_month, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff` Sum = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_adv_interest` Sum/Group = ``; `sum_adv_interest1` Sum/Group = ``; `sum_all_adv_interest` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG400)

- REPORTCODE: `POSG400`
- REPORTNAME: `POSG400`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,adv_interest,interest,netamount_after_vat,interest_payamount,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสพนักงานรับขายฝาก,ชื่อพนักงานรับขายฝาก,ชื่อลูกค้า,หมายเหตุ,สถานะ,ประเภทเอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าขายฝาก,ส่วนลด,หักดอกเบี้ย/เดือนแรกทันที,ดอกเบี้ยทั้งหมด,ยอดเงินสุทธิ,ดอกเบี้ยรับล่วงหน้า,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT      ib.txtype AS txtype,      ib.txdate AS txdate,      ib.txno AS txno,      ib.refdocno AS refdocno,      ib.status AS status,      ib.remark AS remark,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        ib.document_categoryname AS documentcategoryname,        ib.end_deposit_date AS enddate,      ib.interest AS interest,        IF(ib.is_advance_interest = 'Y', ib.interest_payamount, 0.00) AS adv_interest,      IF(ib.is_advance_interest = 'Y', ib.interest_payamount, 0.00) AS interest_payamount,        ibmat.materialcode AS materialcode,      ibmat.materialname AS materialname,      ibmat.weight AS weight,        SUM(          IF(ibmat.stocktypecode = 'normal stock item', ibmat.quantity, 0)      ) AS quantity,        ibmat.price_per_unit AS price,        ib.amount AS amount,      ib.discount_amount AS discount_amount,      ib.vat_amount AS vat_amount,      ib.netamount_before_vat AS netamount_before_vat,      ib.netamount_after_vat AS netamount_after_vat,        pay2.sumcash AS sumcash,      pay2.sumcreditcard AS sumcreditcard,      pay2.sumother AS sumother,      pay2.sumtransfer AS sumtransfer,      pay2.sumgl AS sumgl,        ibmat.stocktypecode AS stocktypecode,        ib.salepersoncode AS salepersoncode,      ib.salepersonname AS salepersonname,        SUM(ibmat.extra_discount_amount) AS extra_discount_amount,        ib.vat_businesspartner_name AS partner    FROM view_pos_ib_header AS ib    LEFT JOIN view_pos_ib_material AS ibmat         ON ibmat.posinbounddeliveryid = ib.id    LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis         ON conhis.posinbounddeliveryid = ib.id    LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con         ON con.posinbounddeliveryid = ib.id    /* PAYMENT SUMMARY */  LEFT JOIN (      SELECT          id,          maxdetialorderno,          paymentmethodcode,            SUM(sumcash) AS sumcash,          SUM(sumcreditcard) AS sumcreditcard,          SUM(sumother) AS sumother,          SUM(sumtransfer) AS sumtransfer,          SUM(sumgl) AS sumgl        FROM (          SELECT              ib.id,              MAX(payitem.detailorderno) AS maxdetialorderno,              payitem.paymentmethodcode,                IFNULL(ROUND(IF(rm.is_cash='y', payitem.medium_amount, 0),2),0) AS sumcash,              IFNULL(ROUND(IF(rm.is_creditcard='y', payitem.medium_amount, 0),2),0) AS sumcreditcard,                IFNULL(ROUND(IF(rm.is_voucher='y', payitem.medium_amount,0),2),0)              + IFNULL(ROUND(IF(rm.is_gl='y', payitem.medium_amount,0),2),0)              + IFNULL(ROUND(IF(rm.is_thirdparty='y', payitem.medium_amount,0),2),0) AS sumother,                IFNULL(ROUND(IF(rm.is_transfer='y', payitem.medium_amount,0),2),0) AS sumtransfer,              IFNULL(ROUND(IF(rm.is_gl='y', payitem.medium_amount,0),2),0) AS sumgl            FROM view_pos_ib_header AS ib            LEFT JOIN view_pos_ib_material AS ibmat                 ON ibmat.posinbounddeliveryid = ib.id            LEFT JOIN posinbounddeliveryposinbounddeliverypaymentitem AS payitem                 ON payitem.posinbounddeliveryid = ib.id            LEFT JOIN paymentmethodpaymentmethod AS rm                 ON rm.code = payitem.paymentmethodcode            WHERE TRUE              AND ibmat.materialcode != ''              AND ib.txtype IN ('POSIB','POSIBIV')              AND ib.movementtypecode = 'POS-IB-02'              AND ib.status <> 'cancel'              AND payitem.paymentmethodcode NOT IN ('PAY-060')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            GROUP BY              ib.id,              payitem.detailorderno        ) AS pay        GROUP BY id    ) AS pay2      ON pay2.id = ib.id    WHERE TRUE      AND ibmat.materialcode != ''      AND ib.txtype IN ('POSIB','POSIBIV')      AND ib.movementtypecode = 'POS-IB-02'      AND ib.status <> 'cancel'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    GROUP BY ib.txno    ORDER BY      ib.outletcode,      ib.txdate,      ib.txno,      ibmat.detailorderno;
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

## POSG/401/filter_pos_inbound_listing.jsp — POSG401 รายการเพิ่มต้นขายฝาก

- เมนู: POSG401 รายการเพิ่มต้นขายฝาก
- ไฟล์ filter: `reportdefault/POSG/401/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/401/POSG401.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, documentcategoryname, enddate, adv_interest, interest, interest_payamount, increase_amount, materialcode, materialname, weight, quantity, price, amount, discount_amount, vat_amount, netamount_after_vat, sumcash, sumcreditcard, sumtransfer, sumother, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, partner, net, startdate, c_month, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_adv_interest` Sum/Group = ``; `sum_adv_interest1` Sum/Group = ``; `sum_all_adv_interest` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum = ``; `sum_increase_amount` /Group = ``; `sum_increase_amount1` Sum/Group = ``; `sum_all_increase_amount` Sum = ``; `sum_net` Sum/Group = ``; `sum_net_1` Sum/Group = ``; `sumall_net` Sum = ``; `sum_weight` Sum/Group = ``; `sumall_weight` Sum = ``; `sum_weight_1` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG401)

- REPORTCODE: `POSG401`
- REPORTNAME: `POSG401`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,refdocno,materialcode,materialname,increase_amount,netamount_after_vat,discount_amount,adv_interest,interest,net,interest_payamount,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานเพิ่มต้น,ชื่อพนักงานเพิ่มต้น,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,เลขที่เอกสารต้นทาง,รหัสสินค้า,ชื่อสินค้า,มูลค่าเพิ่มต้น,มูลค่าขายฝากใหม่,ส่วนลด,หักดอกเบี้ย/เดือนแรกทันที,ดอกเบี้ยทั้งหมด,ยอดเงินสุทธิ,ดอกเบี้ยรับล่วงหน้า,เง…`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.END_DEPOSIT_DATE AS enddate      ,ib.START_DEPOSIT_DATE AS startdate      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,ibmat.WEIGHT AS weight      ,IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0) AS quantity      ,ibmat.PRICE_PER_UNIT AS price      ,ibmat.AMOUNT AS amount      ,ibmat.DISCOUNT_AMOUNT AS discount_amount      ,ibmat.VAT_AMOUNT AS vat_amount      ,ibmat.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,pay2.increase_amount AS increase_amount      ,pay2.adv_interest AS adv_interest      ,pay3.suminter AS interest      ,pay3.sumpay AS interest_payamount      ,pay2.increase_amount AS net      ,pay4.sumcash AS sumcash      ,pay4.sumtransfer AS sumtransfer      ,pay4.sumcreditcard AS sumcreditcard      ,pay4.sumother AS sumother      ,ibmat.STOCKTYPECODE AS stocktypecode      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,ib.C_MONTH AS c_month      ,SUM(ibmat.EXTRA_DISCOUNT_AMOUNT) AS extra_discount_amount      ,ib.VAT_BUSINESSPARTNER_NAME AS partner  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          ib.TXNO          ,ibmat.DETAILORDERNO          ,adj.INCREASE_AMOUNT AS increase_amount          ,IF(ib.IS_ADVANCE_INTEREST = 'Y', ib.INTEREST_PAYAMOUNT, 0.00) AS adv_interest          ,ib.INTEREST AS interest          ,IF(ib.IS_ADVANCE_INTEREST = 'Y',              IF(payitem.PAYMENTMETHODCODE = 'PAY-060', payitem.MEDIUM_AMOUNT, 0.00),              0.00) AS interest_payamount      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN view_pos_ib_adjustprincipal AS adj          ON adj.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN view_pos_ib_payment AS payitem          ON payitem.POSINBOUNDDELIVERYID = ib.ID      WHERE TRUE          AND ibmat.MATERIALCODE != ''          AND ib.TXTYPE IN ('POSIB', 'POSIBIV')          AND ib.MOVEMENTTYPECODE = 'POS-IB-06'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.TXNO, ibmat.DETAILORDERNO      ORDER BY ib.TXNO DESC  ) AS pay2 ON pay2.TXNO = ib.TXNO  LEFT JOIN (      SELECT          POSINBOUNDDELIVERYID          ,SUM(AMOUNT) AS suminter          ,SUM(PAYAMOUNT) AS sumpay      FROM posinbounddeliveryposinbounddeliveryconsignmentitem      GROUP BY POSINBOUNDDELIVERYID  ) AS pay3 ON pay3.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          posinbounddeliveryid          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumtransfer) AS sumtransfer          ,SUM(sumother) AS sumother      FROM (          SELECT              payitem.POSINBOUNDDELIVERYID              ,MAX(payitem.DETAILORDERNO) AS maxdetailorderno              ,payitem.PAYMENTMETHODCODE              ,IFNULL(ROUND(IF(payitem.IS_CASH = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(payitem.IS_CREDITCARD = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(payitem.IS_TRANSFER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumtransfer              ,IFNULL(ROUND(IF(payitem.IS_CHECK = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(payitem.IS_VOUCHER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(payitem.IS_THIRDPARTY = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(payitem.IS_GL = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumother          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_payment AS payitem              ON payitem.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB', 'POSIBIV')              AND ib.MOVEMENTTYPECODE = 'POS-IB-06'              AND payitem.PAYMENTMETHODCODE != 'PAY-060'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.ID, payitem.DETAILORDERNO          ORDER BY ib.ID DESC      ) AS pay      GROUP BY POSINBOUNDDELIVERYID  ) AS pay4 ON pay4.POSINBOUNDDELIVERYID = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB', 'POSIBIV')      AND ib.MOVEMENTTYPECODE = 'POS-IB-06'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO, ibmat.MATERIALCODE, ibmat.PRICE_PER_UNIT, ib.OUTLETCODE  ORDER BY ib.TXNO DESC;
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

## POSG/402/filter_pos_inbound_listing.jsp — POSG402 รายการลดต้นและต่อสัญญาขายฝาก

- เมนู: POSG402 รายการลดต้นและต่อสัญญาขายฝาก
- ไฟล์ filter: `reportdefault/POSG/402/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/402/POSG402.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, materialcode, materialname, quantity, amount, discount_amount, vat_amount, sumother, netamount_before_vat, sumcash, sumcreditcard, sumtransfer, netamount_after_vat, salepersoncode, salepersonname, extra_discount_amount, documentcategoryname, outletcode, outletname, weight, partner, enddate, adv_interest, interest, interest_payamount, decrease_amount, net, startdate, c_month, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_adv_interest` Sum/Group = ``; `sum_adv_interest1` Sum/Group = ``; `sum_all_adv_interest` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum = ``; `sum_decrease_amount` /Group = ``; `sum_decrease_amount1` Sum/Group = ``; `sum_all_decrease_amount` Sum = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight_1` Sum/Group = ``; `sum_all_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG402)

- REPORTCODE: `POSG402`
- REPORTNAME: `POSG402`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,refdocno,decrease_amount,netamount_after_vat,discount_amount,adv_interest,interest,net,sumcash,sumcreditcard,sumtransfer,sumother,interest_payamount`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานลดต้น,ชื่อพนักงานลดต้น,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสิน้คา,ชื่อสินค้า,เลขที่เอกสารอ้างอิง,มูลค่าลดต้น,มูลค่าขายฝากใหม่,ส่วนลด,หักดอกเบี้ย/เดือนแรกทันที,ดอกเบี้ยทั้งหมด,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,ดอกเบี้ยรับ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.END_DEPOSIT_DATE AS enddate      ,ib.START_DEPOSIT_DATE AS startdate      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ib.MOVEMENTTYPECODE AS movcode      ,ib.MOVEMENTTYPENAME AS movname      ,ibmat.WEIGHT AS weight      ,ib.VAT_BUSINESSPARTNER_NAME AS partner      ,ib.DOCUMENT_CATEGORYCODE AS documentcategorycode      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.BRANCHCODE AS branchcode      ,ib.BRANCHNAME AS branchname      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.STORAGELOCATIONCODE AS storagelocationcode      ,ib.STORAGELOCATIONNAME AS storagelocationname      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,ibmat.ORDER_UNITCODE AS unitcode      ,ibmat.ORDER_UNITNAME AS unitname      ,IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0) AS quantity      ,ib.AMOUNT AS amount      ,ib.DISCOUNT_AMOUNT AS discount_amount      ,ib.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount      ,ib.VAT_AMOUNT AS vat_amount      ,ib.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,pay3.suminter AS interest      ,pay3.sumpay AS interest_payamount      ,IF(ib.IS_ADVANCE_INTEREST = 'y', ib.INTEREST_PAYAMOUNT, 0.00) AS adv_interest      ,adj.DECREASE_AMOUNT AS decrease_amount      ,adj.DECREASE_AMOUNT + pay3.sumpay AS net      ,pay2.sumcash AS sumcash      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumother AS sumother      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,ib.C_MONTH AS c_month  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN view_pos_ib_adjustprincipal AS adj      ON adj.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          POSINBOUNDDELIVERYID          ,SUM(AMOUNT) AS suminter          ,SUM(PAYAMOUNT) AS sumpay      FROM posinbounddeliveryposinbounddeliveryconsignmentitem      GROUP BY POSINBOUNDDELIVERYID  ) AS pay3 ON pay3.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          id          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer      FROM (          SELECT              ib.ID AS id              ,MAX(ibr.DETAILORDERNO) AS maxdetailorderno              ,ibr.RECEIVEMETHODCODE              ,IFNULL(ROUND(IF(ibr.IS_CASH = 'y', ibr.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(ibr.IS_CREDITCARD = 'y', ibr.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(ibr.IS_VOUCHER = 'y', ibr.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(ibr.IS_THIRDPARTY = 'y', ibr.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(ibr.IS_GL = 'y', ibr.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(ibr.IS_TRANSFER = 'y', ibr.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_receive AS ibr              ON ibr.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB', 'POSIBIV')              AND ib.MOVEMENTTYPECODE = 'POS-IB-07'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.ID, ibr.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB', 'POSIBIV')      AND ib.MOVEMENTTYPECODE = 'POS-IB-07'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXDATE, ibmat.MATERIALCODE, ibmat.PRICE_PER_UNIT, ib.TXNO, ibmat.DETAILORDERNO  ORDER BY ib.TXNO DESC;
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

## POSG/403/filter_pos_inbound_listing.jsp — POSG403 รายการไถ่ถอนสิ้นสุดขายฝาก

- เมนู: POSG403 รายการไถ่ถอนสิ้นสุดขายฝาก
- ไฟล์ filter: `reportdefault/POSG/403/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/403/POSG403.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, materialcode, materialname, quantity, amount, discount_amount, vat_amount, sumother, netamount_before_vat, sumcash, sumcreditcard, sumtransfer, netamount_after_vat, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, documentcategoryname, outletcode, outletname, weight, partner, enddate, interest, interest_payamount, diff, startdate, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_diff1` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG403)

- REPORTCODE: `POSG403`
- REPORTNAME: `POSG403`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,weight,amount,discount_amount,interest_payamount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานไถ่ถอน,ชื่อพนักงานไถ่ถอน,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก(กรัม),มูลค่าขายฝาก,ส่วนลด,ดอกเบี้ยขายฝาก,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.END_DEPOSIT_DATE AS enddate      ,ib.START_DEPOSIT_DATE AS startdate      ,ib.INTEREST AS interest      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ibmat.WEIGHT AS weight      ,ib.VAT_BUSINESSPARTNER_NAME AS partner      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0) AS quantity      ,ibmat.AMOUNT AS amount      ,ibmat.DISCOUNT_AMOUNT AS discount_amount      ,ibmat.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount      ,ibmat.VAT_AMOUNT AS vat_amount      ,ibmat.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ibmat.NETAMOUNT_AFTER_VAT + ib.INTEREST_PAYAMOUNT AS netamount_after_vat      ,ib.INTEREST_PAYAMOUNT AS interest_payamount      ,pay2.sumcash AS sumcash      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumother AS sumother      ,(ibmat.NETAMOUNT_AFTER_VAT + ib.INTEREST_PAYAMOUNT)          - pay2.sumcash          - pay2.sumtransfer          - pay2.sumother          - pay2.sumcreditcard AS diff      ,ibmat.STOCKTYPECODE AS stocktypecode      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,ib.C_MONTH AS c_month  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          id          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer      FROM (          SELECT              ib.ID AS id              ,MAX(rec.DETAILORDERNO) AS maxdetailorderno              ,rec.RECEIVEMETHODCODE              ,IFNULL(ROUND(IF(rec.IS_CASH = 'y', rec.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(rec.IS_CREDITCARD = 'y', rec.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(rec.IS_VOUCHER = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_GL = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_THIRDPARTY = 'y', rec.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(rec.IS_TRANSFER = 'y', rec.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_receive AS rec              ON rec.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')              AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.ID, rec.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')      AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO, ibmat.PRICE_PER_UNIT, ibmat.MATERIALCODE  ORDER BY ib.TXDATE DESC;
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

## POSG/404/filter_pos_inbound_listing.jsp — POSG404 รายการรับค่าตอบแทนขายฝาก

- เมนู: POSG404 รายการรับค่าตอบแทนขายฝาก
- ไฟล์ filter: `reportdefault/POSG/404/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/404/POSG404.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, remark, flow_refdocno, duedate, vat_businesspartner_name, amount, discount_amount, netamount_after_vat, movementtypename, updatecon_payamount, updatecon_paydate, conhis_payamount, conhis_paydate, peroid, allperoid, peroiddate, con_status, interest, materialcode, materialname, outletcode, outletname, documentcategoryname, salepersoncode, salepersonname, status, sumcash, sumtransfer, sumother, sumgl, sumcreditcard, netamount_before_vat, vat_amount, c_month, c_date
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_inter` Sum/Group = ``; `sum_inter1` Sum/Group = ``; `sum_dis` Sum/Group = ``; `sum_dis1` Sum/Group = ``; `sum_aftervat` Sum/Group = ``; `sum_aftervat1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_credit1` Sum/Group = ``; `sum_trasfer` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sumall_amount` Sum = ``; `sumall_interest` Sum = ``; `sumall_dis` Sum = ``; `sumall_aftervat` Sum = ``; `sumall_cash` Sum = ``; `sumall_credit` Sum = ``; `sumall_transfer` Sum = ``; `sumall_other` Sum = ``; `sumall_gl` Sum = ``; `cash` Sum/Group = ``; `credit` Sum/Group = ``; `transfer` Sum/Group = ``; `other` Sum/Group = ``; `sum_bvat` Sum/Group = ``; `sum_bvat1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat1` Sum/Group = ``; `sum_avat` Sum/Group = ``; `sum_avat1` Sum/Group = ``; `sumall_bvat` Sum = ``; `sumall_vat` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG404)

- REPORTCODE: `POSG404`
- REPORTNAME: `POSG404`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,flow_refdocno,salepersoncode,salepersonname,vat_businesspartner_name,remark,status,documentcategoryname,materialcode,materialname,txdate,txno,updatecon_paydate,c_month,c_date,amount,discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtra…`
- HEADERCAPTION: `รหัสจุดขาย, ชื่อจุดขาย, เลขที่บิล, รหัสพนักงาน, ชื่อพนักงาน, ลูกค้า, หมายเหตุ, สถานะเอกสาร, ประเภทเอกสาร, รหัสสินค้า, ชื่อสินค้า, วันที่ชำระ, เลขที่เอกสารต้นทาง, วันที่งวดครบกำหนดชำระ, ระยะเวลา(เดือน), ระยะเวลา(วัน), มูลค่า, ส่วนลด, มูลค่าก่อน vat, vat,  ยอดเงินสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื…`
- backup_reportname
: ` `

```sql
SELECT      ibu.TXNO AS txno      ,ibu.TXDATE AS txdate      ,ibu.REMARK AS remark      ,ibu.FLOW_REFDOCNO AS flow_refdocno      ,ibu.DUEDATE AS duedate      ,ibu.VAT_BUSINESSPARTNER_NAME AS vat_businesspartner_name      ,ibumat.AMOUNT AS amount      ,ibumat.VAT_AMOUNT AS vat_amount      ,ibumat.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ibumat.DISCOUNT_AMOUNT AS discount_amount      ,ibumat.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,ib.INTEREST_PAYAMOUNT AS interest      ,ibu.MOVEMENTTYPENAME AS movementtypename      ,ibu.STATUS AS status      ,ucon.PAYAMOUNT AS updatecon_payamount      ,ucon.PAYDATE AS updatecon_paydate      ,conhis.PAYAMOUNT AS conhis_payamount      ,conhis.PAYDATE AS conhis_paydate      ,pay2.sumcash AS sumcash      ,pay2.sumother AS sumother      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumgl AS sumgl      ,con.PEROID AS peroid      ,cond.allperoid AS allperoid      ,con.PEROIDDATE AS peroiddate      ,con.STATUS AS con_status      ,ibumat.MATERIALCODE AS materialcode      ,ibumat.MATERIALNAME AS materialname      ,ibu.OUTLETCODE AS outletcode      ,ibu.OUTLETNAME AS outletname      ,ibu.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ibu.SALEPERSONCODE AS salepersoncode      ,ibu.SALEPERSONNAME AS salepersonname      ,ib.C_MONTH AS c_month      ,ib.C_DATE AS c_date  FROM view_pos_ibu_header AS ibu  LEFT JOIN view_pos_ibu_material AS ibumat      ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID  LEFT JOIN view_pos_ibu_consignment AS ucon      ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis      ON ibu.TXNO = conhis.FLOW_REFDOCNO      AND conhis.REFDETAILORDERNO = ucon.FLOW_REFDETAILORDERNO  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con      ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID      AND con.DETAILORDERNO = conhis.DETAILORDERNO  LEFT JOIN (      SELECT          POSINBOUNDDELIVERYID          ,MAX(PEROID) AS allperoid      FROM posinbounddeliveryposinbounddeliveryconsignmentitem      GROUP BY POSINBOUNDDELIVERYID  ) AS cond ON cond.POSINBOUNDDELIVERYID = con.POSINBOUNDDELIVERYID  LEFT JOIN view_pos_ib_header AS ib      ON ib.TXNO = ibu.FLOW_REFDOCNO  LEFT JOIN (      SELECT          id          ,100 AS detailorderno          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer          ,SUM(sumgl) AS sumgl      FROM (          SELECT              ibu.ID AS id              ,rec.RECEIVEMETHODCODE              ,IFNULL(ROUND(IF(rec.IS_CASH = 'y', rec.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(rec.IS_CREDITCARD = 'y', rec.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(rec.IS_VOUCHER = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_THIRDPARTY = 'y', rec.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(rec.IS_GL = 'y', rec.AMOUNT, 0), 2), 0) AS sumgl              ,IFNULL(ROUND(IF(rec.IS_TRANSFER = 'y', rec.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ibu_header AS ibu          LEFT JOIN view_pos_ibu_material AS ibumat              ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_receive AS rec              ON rec.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_consignment AS ucon              ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis              ON ibu.TXNO = conhis.FLOW_REFDOCNO          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID          WHERE ibumat.MATERIALCODE != ''              AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')              AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ibu.ID, rec.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ibu.ID AND pay2.detailorderno = ibumat.DETAILORDERNO  WHERE ibumat.MATERIALCODE != ''      AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')      AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ibu.TXNO, ibumat.DETAILORDERNO, ibu.OUTLETCODE  ORDER BY ibu.TXNO, ibu.OUTLETCODE, con.PEROID;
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

## POSG/405/filter_pos_inbound_listing.jsp — POSG405 รายการค่าตอบแทนขายฝากค้างชำระ

- เมนู: POSG405 รายการค่าตอบแทนขายฝากค้างชำระ
- ไฟล์ filter: `reportdefault/POSG/405/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/405/POSG405.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txno, ibu_txno, txdate, remark, duedate, peroid, allperoid, updatecon_payamount, updatecon_paydate, conhis_payamount, conhis_paydate, vat_businesspartner_name, amount, discount_amount, netamount_after_vat, interest_payamount, interest_outstanding_payamount, payamount, status, materialcode, materialname, outletcode, outletname, salepersoncode, salepersonname, documentcategoryname, movementtypename, con_status, weight, serialnumber, start_deposit_date, end_deposit_date, remain_deposit_date
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_inter` Sum/Group = ``; `sum_inter1` Sum/Group = ``; `sum_out` Sum/Group = ``; `sum_out1` Sum/Group = ``; `sumall_interest` Sum = ``; `sumall_out` Sum = ``; `sum_amount` /None = ``; `sum_amount1` Sum/Group = ``; `sumall_amount` Sum = ``; `sum_weight` /None = ``; `sum_weight1` Sum/Group = ``; `sumall_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG405)

- REPORTCODE: `POSG405`
- REPORTNAME: `POSG405`
- PARAMETERFIELDNAME: `ExternalWhereClause,filter_as_of,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,outletcode,outletname,txdate,salepersoncode,salepersonname,vat_businesspartner_name,remark,documentcategoryname,materialcode,materialname,weight,ibu_txno,updatecon_paydate,allperoid,con_status,amount,interest_payamount,interest_outstanding_payamount`
- HEADERCAPTION: `เลขที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,รหัสพนักงานรับต่อดอก,ชื่อพนักงานรับต่อดอก,ชื่อลูกค้า,หมายเหตุ,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก(กรัม),เลขที่เอกสารต้นทาง,วันที่งวดครบกำหนด,จำนวนครั้งที่ชำระค่างวด,สถานะค่างวด,มูลค่าขายฝาก,ค่างวด(ดอกเบี้ย),ยอดดอกเบี้ยค้างชำระ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXNO AS txno      ,ibu.FLOW_REFDOCNO AS flow_refdocno      ,ib.REFDOCNO AS ibu_txno      ,ib.TXDATE AS txdate      ,ib.REMARK AS remark      ,ib.DUEDATE AS duedate      ,con.PEROID AS peroid      ,IFNULL(cond.allperoid, 0) AS allperoid      ,con.PAYAMOUNT AS updatecon_payamount      ,con.PEROIDDATE AS updatecon_paydate      ,conhis.PAYAMOUNT AS conhis_payamount      ,conhis.PAYDATE AS conhis_paydate      ,DATEDIFF(ib.END_DEPOSIT_DATE, DATE_FORMAT(STR_TO_DATE($P{filter_as_of}, '%d/%m/%Y'), '%Y-%m-%d')) AS remain_deposit_date      ,ib.START_DEPOSIT_DATE AS start_deposit_date      ,ib.END_DEPOSIT_DATE AS end_deposit_date      ,ib.VAT_BUSINESSPARTNER_NAME AS vat_businesspartner_name      ,ib.AMOUNT AS amount      ,ib.DISCOUNT_AMOUNT AS discount_amount      ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,ROUND(con1.amount, 2) AS interest_payamount      ,ROUND(con1.outstanding_payamount, 2) AS interest_outstanding_payamount      ,ROUND(con1.payamount, 2) AS payamount      ,ib.MOVEMENTTYPECODE AS movementtypecode      ,ib.MOVEMENTTYPENAME AS movementtypename      ,ib.STATUS AS status      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,IF(con.STATUS='0','ชำระครบแล้ว',         IF(con.STATUS='1','ชำระไม่ครบ',         IF(con.STATUS='2','ยังไม่ชำระ','-'))) AS con_status      ,ibmat.WEIGHT AS weight      ,sn.SERIALNUMBER AS serialnumber  FROM view_pos_ib_header AS ib  INNER JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID      AND ibmat.DETAILORDERNO = 100  LEFT JOIN view_pos_ib_serialnumber AS sn      ON sn.POSINBOUNDDELIVERYID = ib.ID  INNER JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con      ON con.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN view_pos_ibu_header AS ibu      ON ibu.FLOW_REFDOCNO = ib.TXNO  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis      ON conhis.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          POSINBOUNDDELIVERYID          ,COUNT(POSINBOUNDDELIVERYID) AS allperoid      FROM (          SELECT              POSINBOUNDDELIVERYID              ,COUNT(DETAILORDERNO) AS allperoid          FROM posinbounddeliveryposinbounddeliveryconsignmenthistoryitem          GROUP BY POSINBOUNDDELIVERYID, FLOW_REFDOCNO          ORDER BY POSINBOUNDDELIVERYID      ) AS a  GROUP BY POSINBOUNDDELIVERYID  ) AS cond ON cond.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          ib.ID AS id          ,ib.TXNO AS txno          ,ibmat.QUANTITY AS quantity          ,SUM(con.AMOUNT) AS amount          ,SUM(con.OUTSTANDING_PAYAMOUNT) AS outstanding_payamount          ,con.PAYAMOUNT AS payamount      FROM view_pos_ib_header AS ib      INNER JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID      INNER JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con          ON con.POSINBOUNDDELIVERYID = ib.ID       WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO  ) AS con1 ON con1.TXNO = ib.TXNO  WHERE TRUE      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO;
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

## POSG/406/filter_pos_inbound_listing.jsp — POSG406 รายการขายฝากเกินกำหนดไถ่ถอน

- เมนู: POSG406 รายการขายฝากเกินกำหนดไถ่ถอน
- ไฟล์ filter: `reportdefault/POSG/406/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/406/POSG406.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: txno, flow_refdocno, ibu_txno, remark, txdate, duedate, grace_period, date_grace, vat_businesspartner_name, amount, discount_amount, netamount_after_vat, interest_outstanding_payamount, status, materialcode, materialname, outletcode, outletname, documentcategoryname, salepersoncode, salepersonname, con_status, serialnumber, weight
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_out` Sum/Group = ``; `sum_out1` Sum/Group = ``; `sumall_out` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sumall_amount` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG406)

- REPORTCODE: `POSG406`
- REPORTNAME: `POSG406`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,txno,ibu_txno,vat_businesspartner_name,remark,status,documentcategoryname,txdate,duedate,grace_period,date_grace,con_status,amount,interest_outstanding_payamount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,เลขที่เอกสาร,เลขที่เอกสารอ้างอิง,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,วันที่เริ่มต้น,วันที่สิ้นสุด,ระยะเวลาผ่อนผัน,วันที่ครบกำหนด,สถานะ,มูลค่าขายฝาก,ยอดดอกเบี้ยค้างชำระ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXNO AS txno      ,ibu.FLOW_REFDOCNO AS flow_refdocno      ,ib.REFDOCNO AS ibu_txno      ,ib.REMARK AS remark      ,ib.START_DEPOSIT_DATE AS txdate      ,ib.END_DEPOSIT_DATE AS duedate      ,consign.grace_period AS grace_period      ,consign.date_grace AS date_grace      ,ib.VAT_BUSINESSPARTNER_NAME AS vat_businesspartner_name      ,consign.amount AS amount      ,ib.DISCOUNT_AMOUNT AS discount_amount      ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,consign.interest_outstanding_payamount AS interest_outstanding_payamount      ,ib.STATUS AS status      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,con.STATUS AS con_status      ,sn.SERIALNUMBER AS serialnumber      ,ibmat.WEIGHT AS weight  FROM (      SELECT          txno          ,end_deposit_date          ,grace_period          ,DATE_ADD(end_deposit_date, INTERVAL grace_period DAY) AS date_grace          ,SUM(amount) AS amount          ,SUM(interest_outstanding_payamount) AS interest_outstanding_payamount          ,outletcode          ,status      FROM (          SELECT              ib.TXNO AS txno              ,ib.END_DEPOSIT_DATE AS end_deposit_date              ,IFNULL((                  SELECT grace_period                  FROM consignmentgoldconfigconsignmentgoldconfig AS consign                  WHERE consign.removestatus NOT IN ('remove')                  ORDER BY id DESC                  LIMIT 1              ), 0) AS grace_period              ,ib.AMOUNT AS amount              ,IFNULL(con.OUTSTANDING_PAYAMOUNT, 0.00) - IFNULL(con.PAYAMOUNT, 0.00) AS interest_outstanding_payamount              ,ib.STATUS AS status              ,ib.OUTLETCODE AS outletcode          FROM view_pos_ib_header AS ib          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = ib.ID              AND con.STATUS <> 0          WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND ib.MOVEMENTTYPECODE IN ('POS-IB-02', 'POS-IB-06', 'POS-IB-07')              AND ib.TXTYPE IN ('POSIB5', 'POSIBIV', 'POSIB')              AND ib.STATUS IN ('active')          ORDER BY ib.TXNO      ) AS po      GROUP BY txno, date_grace  ) AS consign  LEFT JOIN view_pos_ib_header AS ib      ON consign.txno = ib.TXNO  INNER JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID      AND ibmat.DETAILORDERNO = 100  LEFT JOIN view_pos_ib_serialnumber AS sn      ON sn.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con      ON con.POSINBOUNDDELIVERYID = ib.ID      AND con.STATUS <> 0  LEFT JOIN view_pos_ibu_header AS ibu      ON ibu.FLOW_REFDOCNO = ib.TXNO  WHERE TRUE      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(ib.outletcode,'')='') and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO, grace_period  ORDER BY ib.OUTLETCODE, ib.TXNO, consign.date_grace;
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

## POSG/407/filter_pos_inbound_listing.jsp — POSG407 รายการริบสินไถ่

- เมนู: POSG407 รายการริบสินไถ่
- ไฟล์ filter: `reportdefault/POSG/407/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/407/POSG407.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, enddate, interest, txno, refdocno, status, remark, weight, partner, documentcategoryname, outletcode, outletname, materialcode, materialname, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, interest_payamount, salepersoncode, salepersonname, deliveryplacename, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_all_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG407)

- REPORTCODE: `POSG407`
- REPORTNAME: `POSG407`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,weight,amount,discount_amount,interest_payamount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานไถ่ถอน,ชื่อพนักงานไถ่ถอน,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก(กรัม),มูลค่าขายฝาก,ส่วนลด,ดอกเบี้ยขายฝาก,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.END_DEPOSIT_DATE AS enddate      ,ib.INTEREST AS interest      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ROUND(ibmat.WEIGHT, 2) AS weight      ,ib.VAT_BUSINESSPARTNER_NAME AS partner      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0) AS quantity      ,ibmat.AMOUNT AS amount      ,ibmat.DISCOUNT_AMOUNT AS discount_amount      ,ibmat.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount      ,ibmat.VAT_AMOUNT AS vat_amount      ,ibmat.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ibmat.NETAMOUNT_AFTER_VAT + ib.INTEREST_PAYAMOUNT AS netamount_after_vat      ,ib.INTEREST_PAYAMOUNT AS interest_payamount      ,pay2.sumcash AS sumcash      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumother AS sumother      ,(ibmat.NETAMOUNT_AFTER_VAT + ib.INTEREST_PAYAMOUNT)          - pay2.sumcash          - pay2.sumtransfer          - pay2.sumother          - pay2.sumcreditcard AS diff      ,ibmat.STOCKTYPECODE AS stocktypecode      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,ib.DELIVERYPLACENAME AS deliveryplacename  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          id          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer      FROM (          SELECT              ib.ID AS id              ,MAX(rec.DETAILORDERNO) AS maxdetailorderno              ,rec.RECEIVEMETHODCODE              ,IFNULL(ROUND(IF(rec.IS_CASH = 'y', rec.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(rec.IS_CREDITCARD = 'y', rec.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(rec.IS_VOUCHER = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_GL = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_THIRDPARTY = 'y', rec.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(rec.IS_TRANSFER = 'y', rec.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_receive AS rec              ON rec.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE = 'POSIB5'              AND ib.MOVEMENTTYPECODE IN ('POS-IB-08')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(ib.branchcode,'')='') and (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.ID, rec.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE = 'POSIB5'      AND ib.MOVEMENTTYPECODE IN ('POS-IB-08')      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(ib.branchcode,'')='') and (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO, ibmat.PRICE_PER_UNIT, ibmat.MATERIALCODE  ORDER BY ib.TXDATE DESC;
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

## POSG/408/filter_pos_inbound_listing.jsp — POSG408 ยกเลิกรายการรับขายฝาก

- เมนู: POSG408 ยกเลิกรายการรับขายฝาก
- ไฟล์ filter: `reportdefault/POSG/408/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/408/POSG408.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, documentcategoryname, enddate, startdate, interest, adv_interest, interest_payamount, materialcode, materialname, weight, quantity, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, partner, c_month, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff` Sum = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_adv_interest` Sum/Group = ``; `sum_adv_interest1` Sum/Group = ``; `sum_all_adv_interest` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG408)

- REPORTCODE: `POSG408`
- REPORTNAME: `POSG408`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,outletcode,outletname,materialcode,materialname,serialnumber,weight,amount,discount_amount,adv_interest,interest,netamount_after_vat,interest_payamount,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสพนักงานรับขายฝาก,ชื่อพนักงานรับขายฝาก,ชื่อลูกค้า,หมายเหตุ,สถานะ,ประเภทเอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสสินค้า,ชื่อสินค้า,หมายเลขประจำสินค้า,น้ำหนัก,มูลค่าขายฝาก,ส่วนลด,หักดอกเบี้ย/เดือนแรกทันที,ดอกเบี้ยทั้งหมด,ยอดเงินสุทธิ,ดอกเบี้ยรับล่วงหน้า,เงินสด,บัตรเค…`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.END_DEPOSIT_DATE AS enddate      ,ib.INTEREST AS interest      ,IF(ib.IS_ADVANCE_INTEREST = 'Y', ib.INTEREST_PAYAMOUNT, 0.00) AS adv_interest      ,IF(ib.IS_ADVANCE_INTEREST = 'Y', ib.INTEREST_PAYAMOUNT, 0.00) AS interest_payamount      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,ibmat.WEIGHT AS weight      ,SUM(IF(ibmat.STOCKTYPECODE = 'normal stock item', ibmat.QUANTITY, 0)) AS quantity      ,ibmat.PRICE_PER_UNIT AS price      ,ib.AMOUNT AS amount      ,ib.DISCOUNT_AMOUNT AS discount_amount      ,ib.VAT_AMOUNT AS vat_amount      ,ib.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,pay2.sumcash AS sumcash      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumother AS sumother      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumgl AS sumgl      ,ibmat.STOCKTYPECODE AS stocktypecode      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,SUM(ibmat.EXTRA_DISCOUNT_AMOUNT) AS extra_discount_amount      ,ib.VAT_BUSINESSPARTNER_NAME AS partner      ,pay2.serialnumber AS serialnumber  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          id          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer          ,SUM(sumgl) AS sumgl          ,pay.serialnumber AS serialnumber      FROM (          SELECT              ib.ID AS id              ,MAX(payitem.DETAILORDERNO) AS maxdetailorderno              ,payitem.PAYMENTMETHODCODE              ,IFNULL(ROUND(IF(payitem.IS_CASH = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(payitem.IS_CREDITCARD = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(payitem.IS_VOUCHER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(payitem.IS_GL = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(payitem.IS_THIRDPARTY = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(payitem.IS_TRANSFER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumtransfer              ,IFNULL(ROUND(IF(payitem.IS_GL = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumgl              ,IFNULL(sn.SERIALNUMBER, '') AS serialnumber          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_payment AS payitem              ON payitem.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_serialnumber AS sn              ON sn.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB', 'POSIBIV')              AND ib.MOVEMENTTYPECODE = 'POS-IB-02'              AND ib.STATUS = 'cancel'              AND payitem.PAYMENTMETHODCODE NOT IN ('PAY-060')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.ID, payitem.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB', 'POSIBIV')      AND ib.MOVEMENTTYPECODE = 'POS-IB-02'      AND ib.STATUS = 'cancel'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO  ORDER BY ib.OUTLETCODE, ib.TXDATE, ib.TXNO, ibmat.DETAILORDERNO;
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

## POSG/409/filter_pos_inbound_listing.jsp — POSG409 ยกเลิกรายการไถ่ถอนขายฝาก

- เมนู: POSG409 ยกเลิกรายการไถ่ถอนขายฝาก
- ไฟล์ filter: `reportdefault/POSG/409/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/409/POSG409.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, materialcode, materialname, quantity, amount, discount_amount, vat_amount, sumother, netamount_before_vat, sumcash, sumcreditcard, sumtransfer, netamount_after_vat, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, documentcategoryname, outletcode, outletname, weight, partner, enddate, interest, interest_payamount, diff, startdate, serialnumber
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_diff1` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG409)

- REPORTCODE: `POSG409`
- REPORTNAME: `POSG409`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,serialnumber,weight,amount,discount_amount,interest_payamount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานไถ่ถอน,ชื่อพนักงานไถ่ถอน,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,หมายเลขประจำสินค้า  ,น้ำหนัก(กรัม),มูลค่าขายฝาก,ส่วนลด,ดอกเบี้ยขายฝาก,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
SELECT    ib.txtype AS txtype,    ib.txdate AS txdate,    ib.end_deposit_date AS enddate,    ib.start_deposit_date AS startdate,    ib.interest AS interest,    ib.txno AS txno,    ib.refdocno AS refdocno,    ib.status AS status,    ib.remark AS remark,    ibmat.weight AS weight,    ib.vat_businesspartner_name AS partner,    ib.document_categoryname AS documentcategoryname,    ib.outletcode AS outletcode,    ib.outletname AS outletname,    ibmat.materialcode AS materialcode,    ibmat.materialname AS materialname,    IF(ibmat.stocktypecode = 'Normal Stock Item', ibmat.quantity, 0) AS quantity,    ibmat.amount AS amount,    ibmat.discount_amount AS discount_amount,    ibmat.extra_discount_amount AS extra_discount_amount,    ibmat.vat_amount AS vat_amount,    ibmat.netamount_before_vat AS netamount_before_vat,    ibmat.netamount_after_vat + ib.interest_payamount AS netamount_after_vat,    ib.interest_payamount AS interest_payamount,    pay2.sumcash,    pay2.sumtransfer,    pay2.sumcreditcard,    pay2.sumother,    (ibmat.netamount_after_vat + ib.interest_payamount) - sumcash - sumtransfer - sumother - sumcreditcard AS diff,    ibmat.stocktypecode AS stocktypecode,    ib.salepersoncode AS salepersoncode,    ib.salepersonname AS salepersonname,    sn.serialnumber AS serialnumber,    ib.deliveryplacecode,    ib.branchcode,    ib.storagelocationcode,    channel.code   FROM    view_pos_ib_header AS ib    LEFT JOIN view_pos_ib_material AS ibmat ON ib.id = ibmat.posinbounddeliveryid    LEFT JOIN view_pos_ib_serialnumber AS sn ON sn.posinbounddeliveryid = ib.id     LEFT JOIN outletoutlet AS outlet ON outlet.id = ib.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      LEFT JOIN (      SELECT        id,        maxdetialorderno,        receivemethodcode,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumother) AS sumother,        sum(sumtransfer) AS sumtransfer      FROM        (          SELECT            ib.id,            max(rec.detailorderno) AS maxdetialorderno,            rec.receivemethodcode,            ifnull(round(IF(rm.is_cash = 'y', rec.amount, 0), 2), 0) AS sumcash,            ifnull(round(IF(rm.is_creditcard = 'y', rec.amount, 0), 2), 0) AS sumcreditcard,            ifnull(round(IF(rm.is_voucher = 'y', rec.amount, 0), 2), 0) + ifnull(round(IF(rm.is_gl = 'y', rec.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'y', rec.amount, 0), 2), 0) AS sumother,            ifnull(round(IF(rm.is_transfer = 'y', rec.amount, 0), 2), 0) AS sumtransfer          FROM            view_pos_ib_header AS ib            LEFT JOIN view_pos_ib_material AS ibmat ON ibmat.posinbounddeliveryid = ib.id            LEFT JOIN view_pos_ib_receive AS rec ON rec.posinbounddeliveryid = ib.id            LEFT JOIN receivemethodreceivemethod AS rm ON rm.CODE = rec.receivemethodcode            LEFT JOIN outletoutlet AS outlet ON outlet.id = ib.outletid            LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id            WHERE            TRUE            AND ibmat.materialcode != ''            AND ib.txtype IN ('POSIB5', 'POSIBIV')            AND ib.movementtypecode IN ('POS-IB-05')            AND ib.STATUS = 'cancel'            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ib.id,            rec.detailorderno        ) AS pay      GROUP BY        id    ) AS pay2 ON pay2.id = ib.id  WHERE    TRUE    AND ibmat.materialcode != ''    AND ib.txtype IN ('POSIB5', 'POSIBIV')    AND ib.movementtypecode IN ('POS-IB-05')    AND ib.STATUS = 'cancel'    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY    ib.txno,    ibmat.price_per_unit,    ibmat.materialcode  ORDER BY    ib.outletcode,    ib.txdate DESC;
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

## POSG/410/filter_pos_inbound_listing.jsp — POSG410 ยกเลิกรายการรับค่าตอบแทน

- เมนู: POSG410 ยกเลิกรายการรับค่าตอบแทน
- ไฟล์ filter: `reportdefault/POSG/410/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/410/POSG410.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, remark, flow_refdocno, duedate, vat_businesspartner_name, amount, discount_amount, netamount_after_vat, movementtypename, updatecon_payamount, updatecon_paydate, conhis_payamount, conhis_paydate, peroid, allperoid, peroiddate, con_status, interest, materialcode, materialname, outletcode, outletname, documentcategoryname, salepersoncode, salepersonname, status, sumcash, sumtransfer, sumother, sumgl, sumcreditcard, netamount_before_vat, vat_amount, c_month, c_date
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_inter` Sum/Group = ``; `sum_inter1` Sum/Group = ``; `sum_dis` Sum/Group = ``; `sum_dis1` Sum/Group = ``; `sum_aftervat` Sum/Group = ``; `sum_aftervat1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_credit1` Sum/Group = ``; `sum_trasfer` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sumall_amount` Sum = ``; `sumall_interest` Sum = ``; `sumall_dis` Sum = ``; `sumall_aftervat` Sum = ``; `sumall_cash` Sum = ``; `sumall_credit` Sum = ``; `sumall_transfer` Sum = ``; `sumall_other` Sum = ``; `sumall_gl` Sum = ``; `cash` Sum/Group = ``; `credit` Sum/Group = ``; `transfer` Sum/Group = ``; `other` Sum/Group = ``; `sum_bvat` Sum/Group = ``; `sum_bvat1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat1` Sum/Group = ``; `sum_avat` Sum/Group = ``; `sum_avat1` Sum/Group = ``; `sumall_bvat` Sum = ``; `sumall_vat` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG410)

- REPORTCODE: `POSG410`
- REPORTNAME: `POSG410`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,flow_refdocno,salepersoncode,salepersonname,vat_businesspartner_name,remark,status,documentcategoryname,materialcode,materialname,txdate,txno,updatecon_paydate,c_month,c_date,amount,discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtra…`
- HEADERCAPTION: `รหัสจุดขาย, ชื่อจุดขาย, เลขที่บิล, รหัสพนักงาน, ชื่อพนักงาน, ลูกค้า, หมายเหตุ, สถานะเอกสาร, ประเภทเอกสาร, รหัสสินค้า, ชื่อสินค้า, วันที่ชำระ, เลขที่เอกสารต้นทาง, วันที่งวดครบกำหนดชำระ, ระยะเวลา(เดือน), ระยะเวลา(วัน), มูลค่า, ส่วนลด, มูลค่าก่อน vat, vat,  ยอดเงินสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื…`
- backup_reportname
: ` `

```sql
SELECT      ibu.TXNO AS txno      ,ibu.TXDATE AS txdate      ,ibu.REMARK AS remark      ,ibu.FLOW_REFDOCNO AS flow_refdocno      ,ibu.DUEDATE AS duedate      ,ibu.VAT_BUSINESSPARTNER_NAME AS vat_businesspartner_name      ,ibumat.AMOUNT AS amount      ,ibumat.VAT_AMOUNT AS vat_amount      ,ibumat.NETAMOUNT_BEFORE_VAT AS netamount_before_vat      ,ibumat.DISCOUNT_AMOUNT AS discount_amount      ,ibumat.NETAMOUNT_AFTER_VAT AS netamount_after_vat      ,ib.INTEREST_PAYAMOUNT AS interest      ,ibu.MOVEMENTTYPENAME AS movementtypename      ,ibu.STATUS AS status      ,ucon.PAYAMOUNT AS updatecon_payamount      ,ucon.PAYDATE AS updatecon_paydate      ,conhis.PAYAMOUNT AS conhis_payamount      ,conhis.PAYDATE AS conhis_paydate      ,pay2.sumcash AS sumcash      ,pay2.sumother AS sumother      ,pay2.sumtransfer AS sumtransfer      ,pay2.sumcreditcard AS sumcreditcard      ,pay2.sumgl AS sumgl      ,con.PEROID AS peroid      ,cond.allperoid AS allperoid      ,con.PEROIDDATE AS peroiddate      ,con.STATUS AS con_status      ,ibumat.MATERIALCODE AS materialcode      ,ibumat.MATERIALNAME AS materialname      ,ibu.OUTLETCODE AS outletcode      ,ibu.OUTLETNAME AS outletname      ,ibu.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ibu.SALEPERSONCODE AS salepersoncode      ,ibu.SALEPERSONNAME AS salepersonname      ,ib.C_MONTH AS c_month      ,ib.C_DATE AS c_date  FROM view_pos_ibu_header AS ibu  LEFT JOIN view_pos_ibu_material AS ibumat      ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID  LEFT JOIN view_pos_ibu_consignment AS ucon      ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis      ON ibu.TXNO = conhis.FLOW_REFDOCNO      AND conhis.REFDETAILORDERNO = ucon.FLOW_REFDETAILORDERNO  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con      ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID      AND con.DETAILORDERNO = conhis.DETAILORDERNO  LEFT JOIN (      SELECT          POSINBOUNDDELIVERYID          ,MAX(PEROID) AS allperoid      FROM posinbounddeliveryposinbounddeliveryconsignmentitem      GROUP BY POSINBOUNDDELIVERYID  ) AS cond ON cond.POSINBOUNDDELIVERYID = con.POSINBOUNDDELIVERYID  LEFT JOIN view_pos_ib_header AS ib      ON ib.TXNO = ibu.FLOW_REFDOCNO  LEFT JOIN (      SELECT          id          ,100 AS detailorderno          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer          ,SUM(sumgl) AS sumgl      FROM (          SELECT              ibu.ID AS id              ,rec.RECEIVEMETHODCODE              ,IFNULL(ROUND(IF(rec.IS_CASH = 'y', rec.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(rec.IS_CREDITCARD = 'y', rec.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(rec.IS_VOUCHER = 'y', rec.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(rec.IS_THIRDPARTY = 'y', rec.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(rec.IS_GL = 'y', rec.AMOUNT, 0), 2), 0) AS sumgl              ,IFNULL(ROUND(IF(rec.IS_TRANSFER = 'y', rec.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ibu_header AS ibu          LEFT JOIN view_pos_ibu_material AS ibumat              ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_receive AS rec              ON rec.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_consignment AS ucon              ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis              ON ibu.TXNO = conhis.FLOW_REFDOCNO          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID          WHERE ibumat.MATERIALCODE != ''              AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')              AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'              AND ibu.STATUS = 'cancel'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ibu.ID, rec.DETAILORDERNO      ) AS pay      GROUP BY id  ) AS pay2 ON pay2.id = ibu.ID AND pay2.detailorderno = ibumat.DETAILORDERNO  WHERE ibumat.MATERIALCODE != ''      AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')      AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'      AND ibu.STATUS = 'cancel'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY txno, materialcode  ORDER BY outletcode, txno;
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

## POSG/411/filter_pos_inbound_summary.jsp — POSG411 สรุปยอดรับขายฝาก

- เมนู: POSG411 สรุปยอดรับขายฝาก
- ไฟล์ filter: `reportdefault/POSG/411/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/411/POSG411.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, bill, documentcategoryname, enddate, interest, adv_interest, interest_payamount, materialcode, materialname, weight, quantity, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, partner
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_transfer` Sum = ``; `total_diff` Sum = ``; `total_adv` Sum = ``; `total_inter` Sum = ``; `total_interpay` Sum = ``; `total_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG411)

- REPORTCODE: `POSG411`
- REPORTNAME: `POSG411`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,weight,amount,interest,netamount_after_vat`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก(กรัม),มูลค่าขายฝาก,ดอกเบี้ยทั้งหมด,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      ib.TXTYPE AS txtype      ,ib.TXDATE AS txdate      ,ib.TXNO AS txno      ,ib.REFDOCNO AS refdocno      ,ib.STATUS AS status      ,ib.REMARK AS remark      ,ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,COUNT(DISTINCT ib.TXNO) AS bill      ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname      ,ib.END_DEPOSIT_DATE AS enddate      ,ROUND(SUM(ib.INTEREST), 2) AS interest      ,SUM(IF(ib.IS_ADVANCE_INTEREST = 'Y', ROUND(ib.INTEREST_PAYAMOUNT, 2), 0.00)) AS adv_interest      ,SUM(IF(ib.IS_ADVANCE_INTEREST = 'Y', ROUND(ib.INTEREST_PAYAMOUNT, 2), 0.00)) AS interest_payamount      ,ibmat.MATERIALCODE AS materialcode      ,ibmat.MATERIALNAME AS materialname      ,SUM(ibmat.WEIGHT) AS weight      ,SUM(IF(ibmat.STOCKTYPECODE = 'normal stock item', ibmat.QUANTITY, 0)) AS quantity      ,SUM(ibmat.PRICE_PER_UNIT) AS price      ,SUM(ibmat.AMOUNT) AS amount      ,SUM(ibmat.DISCOUNT_AMOUNT) AS discount_amount      ,SUM(ibmat.VAT_AMOUNT) AS vat_amount      ,SUM(ibmat.NETAMOUNT_BEFORE_VAT) AS netamount_before_vat      ,SUM(ibmat.NETAMOUNT_AFTER_VAT) AS netamount_after_vat      ,SUM(pay2.sumcash) AS sumcash      ,SUM(pay2.sumcreditcard) AS sumcreditcard      ,SUM(pay2.sumtransfer) AS sumtransfer      ,SUM(pay2.sumother) AS sumother      ,ibmat.STOCKTYPECODE AS stocktypecode      ,ib.SALEPERSONCODE AS salepersoncode      ,ib.SALEPERSONNAME AS salepersonname      ,SUM(ibmat.EXTRA_DISCOUNT_AMOUNT) AS extra_discount_amount      ,ib.VAT_BUSINESSPARTNER_NAME AS partner  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN temp_report_posib_maxdetail AS pay2      ON pay2.id = ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB', 'POSIBIV')      AND ib.MOVEMENTTYPECODE = 'POS-IB-02'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.OUTLETCODE  ORDER BY ib.OUTLETCODE, ib.TXDATE, ib.TXNO, ibmat.DETAILORDERNO;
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

## POSG/412/filter_pos_inbound_summary.jsp — POSG412 สรุปยอดเพิ่มต้นขายฝาก

- เมนู: POSG412 สรุปยอดเพิ่มต้นขายฝาก
- ไฟล์ filter: `reportdefault/POSG/412/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/412/POSG412.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, increase_amount, netamount_after_vat, discount_amount, adv_interest, interest, interest_payamount, net, sumcash, sumcreditcard, sumother, sumtransfer, weight
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_dis` Sum = ``; `total_adv` Sum = ``; `total_inter` Sum = ``; `total_interpay` Sum = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_transfer` Sum = ``; `total_other` Sum = ``; `total_diff` Sum = ``; `total_increase` Sum = ``; `total_netaftervat` Sum = ``; `total_net` Sum = ``; `total_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG412)

- REPORTCODE: `POSG412`
- REPORTNAME: `POSG412`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,weight,increase_amount,netamount_after_vat,interest,net`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก (กรัม),มูลค่าเพิ่มต้น,มูลค่าขายฝากใหม่,ดอกเบี้ยตามสัญญา,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,COUNT(DISTINCT ib.TXNO) AS bill      ,ibbill.weight AS weight      ,ibpay.increase_amount AS increase_amount      ,ibpay.netamount_after_vat AS netamount_after_vat      ,ibpay.discount_amount AS discount_amount      ,ibinter.adv_interest AS adv_interest      ,ROUND(pay3.suminter, 2) AS interest      ,ibpay.increase_amount AS net      ,pay3.sumpay AS interest_payamount      ,ibpay.sumcash AS sumcash      ,ibpay.sumcreditcard AS sumcreditcard      ,ibpay.sumtransfer AS sumtransfer      ,ibpay.sumother AS sumother  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          outletcode          ,SUM(suminter) AS suminter          ,SUM(sumpay) AS sumpay      FROM (          SELECT              ib.TXNO AS txno              ,ib.OUTLETCODE AS outletcode              ,ib.TXDATE AS txdate              ,con.AMOUNT AS suminter              ,con.PAYAMOUNT AS sumpay          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB', 'POSIBIV')              AND ib.MOVEMENTTYPECODE = 'POS-IB-06'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.TXNO, con.DETAILORDERNO      ) AS got      GROUP BY outletcode  ) AS pay3 ON pay3.outletcode = ib.OUTLETCODE  LEFT JOIN (      SELECT          outletcode          ,outletname          ,txdate          ,SUM(discount_amount) AS discount_amount          ,SUM(netamount_after_vat) AS netamount_after_vat          ,SUM(increase_amount) AS increase_amount          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer      FROM (          SELECT              txno, outletcode, outletname, txdate              ,SUM(medium_amount) AS medium_amount              ,SUM(sumcash) AS sumcash              ,SUM(sumcreditcard) AS sumcreditcard              ,SUM(sumother) AS sumother              ,SUM(sumtransfer) AS sumtransfer              ,discount_amount              ,netamount_after_vat              ,increase_amount          FROM (              SELECT                  ib.TXNO AS txno                  ,ib.OUTLETCODE AS outletcode                  ,ib.OUTLETNAME AS outletname                  ,ib.TXDATE AS txdate                  ,payitem.MEDIUM_AMOUNT AS medium_amount                  ,IFNULL(ROUND(IF(payitem.IS_CASH = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcash                  ,IFNULL(ROUND(IF(payitem.IS_CREDITCARD = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumcreditcard                  ,IFNULL(ROUND(IF(payitem.IS_VOUCHER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +                   IFNULL(ROUND(IF(payitem.IS_THIRDPARTY = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +                   IFNULL(ROUND(IF(payitem.IS_CHECK = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) +                   IFNULL(ROUND(IF(payitem.IS_GL = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumother                  ,IFNULL(ROUND(IF(payitem.IS_TRANSFER = 'y', payitem.MEDIUM_AMOUNT, 0), 2), 0) AS sumtransfer                  ,ib.DISCOUNT_AMOUNT AS discount_amount                  ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat                  ,adj.INCREASE_AMOUNT AS increase_amount              FROM view_pos_ib_header AS ib              LEFT JOIN view_pos_ib_material AS ibmat                  ON ibmat.POSINBOUNDDELIVERYID = ib.ID              LEFT JOIN view_pos_ib_adjustprincipal AS adj                  ON adj.POSINBOUNDDELIVERYID = ib.ID              LEFT JOIN view_pos_ib_payment AS payitem                  ON payitem.POSINBOUNDDELIVERYID = ib.ID              WHERE TRUE                  AND ibmat.MATERIALCODE != ''                  AND ib.TXTYPE IN ('POSIB', 'POSIBIV')                  AND ib.MOVEMENTTYPECODE = 'POS-IB-06'                  AND payitem.PAYMENTMETHODCODE != 'PAY-060'                  AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              GROUP BY ib.TXNO, payitem.DETAILORDERNO              ORDER BY ib.TXNO DESC          ) AS top          GROUP BY txno      ) AS sumall      GROUP BY sumall.outletcode  ) AS ibpay ON ibpay.outletcode = ib.OUTLETCODE  LEFT JOIN (      SELECT          outletcode          ,outletname          ,txdate          ,SUM(adv_interest) AS adv_interest          ,SUM(interest) AS interest          ,SUM(interest_payamount) AS interest_payamount      FROM (          SELECT              ib.TXNO AS txno              ,ib.OUTLETCODE AS outletcode              ,ib.OUTLETNAME AS outletname              ,ib.TXDATE AS txdate              ,IF(ib.IS_ADVANCE_INTEREST = 'Y', ib.INTEREST_PAYAMOUNT, 0.00) AS adv_interest              ,ib.INTEREST AS interest              ,IF(ib.IS_ADVANCE_INTEREST = 'Y',                  IF(payitem.PAYMENTMETHODCODE = 'PAY-060', payitem.MEDIUM_AMOUNT, 0.00),                  0.00) AS interest_payamount          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_adjustprincipal AS adj              ON adj.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_payment AS payitem              ON payitem.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB', 'POSIBIV')              AND ib.MOVEMENTTYPECODE = 'POS-IB-06'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.TXNO, ibmat.DETAILORDERNO          ORDER BY ib.TXNO DESC      ) AS interr      GROUP BY outletcode  ) AS ibinter ON ibinter.outletcode = ib.OUTLETCODE  LEFT JOIN (      SELECT          ib.OUTLETCODE AS outletcode          ,ib.TXDATE AS txdate          ,SUM(IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0)) AS quantity          ,SUM(ibmat.WEIGHT) AS weight      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID      WHERE TRUE          AND ibmat.MATERIALCODE != ''          AND ib.TXTYPE IN ('POSIB', 'POSIBIV')          AND ib.MOVEMENTTYPECODE = 'POS-IB-06'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.OUTLETCODE  ) AS ibbill ON ibbill.outletcode = ib.OUTLETCODE  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB', 'POSIBIV')      AND ib.MOVEMENTTYPECODE = 'POS-IB-06'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.OUTLETCODE  ORDER BY ib.OUTLETCODE DESC;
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

## POSG/413/filter_pos_inbound_summary.jsp — POSG413 สรุปยอดลดต้นและต่อสัญญาขายฝาก

- เมนู: POSG413 สรุปยอดลดต้นและต่อสัญญาขายฝาก
- ไฟล์ filter: `reportdefault/POSG/413/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/413/POSG413.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, decrease_amount, netamount_after_vat, discount_amount, adv_interest, interest, interest_payamount, net, sumcash, sumcreditcard, sumother, sumtransfer, weight
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_dis` Sum = ``; `total_adv` Sum = ``; `total_inter` Sum = ``; `total_interpay` Sum = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_transfer` Sum = ``; `total_other` Sum = ``; `total_diff` Sum = ``; `total_decrease` Sum = ``; `total_netaftervat` Sum = ``; `total_net` Sum = ``; `total_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG413)

- REPORTCODE: `POSG413`
- REPORTNAME: `POSG413`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,weight,decrease_amount,netamount_after_vat,interest,net`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก (กรัม),มูลค่าลดต้น,มูลค่่าขายฝากใหม่,ดอกเบี้ยตามสัญญา,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      outletcode, outletname, txdate      ,COUNT(DISTINCT txno) AS bill      ,SUM(decrease_amount) AS decrease_amount      ,SUM(netamount_after_vat) AS netamount_after_vat      ,SUM(discount_amount) AS discount_amount      ,SUM(adv_interest) AS adv_interest      ,SUM(interest) AS interest      ,SUM(net) AS net      ,SUM(interest_payamount) AS interest_payamount      ,SUM(weight) AS weight      ,SUM(sumcash) AS sumcash      ,SUM(sumcreditcard) AS sumcreditcard      ,SUM(sumtransfer) AS sumtransfer      ,SUM(sumother) AS sumother  FROM (      SELECT          ib.TXTYPE AS txtype          ,ib.TXDATE AS txdate          ,ib.END_DEPOSIT_DATE AS enddate          ,ib.TXNO AS txno          ,ib.REFDOCNO AS refdocno          ,ib.STATUS AS status          ,ib.REMARK AS remark          ,ib.MOVEMENTTYPECODE AS movcode          ,ib.MOVEMENTTYPENAME AS movname          ,ibmat.WEIGHT AS weight          ,ib.VAT_BUSINESSPARTNER_NAME AS partner          ,ib.DOCUMENT_CATEGORYCODE AS documentcategorycode          ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname          ,ib.BRANCHCODE AS branchcode          ,ib.BRANCHNAME AS branchname          ,ib.OUTLETCODE AS outletcode          ,ib.OUTLETNAME AS outletname          ,ib.STORAGELOCATIONCODE AS storagelocationcode          ,ib.STORAGELOCATIONNAME AS storagelocationname          ,ibmat.MATERIALCODE AS materialcode          ,ibmat.MATERIALNAME AS materialname          ,ibmat.ORDER_UNITCODE AS unitcode          ,ibmat.ORDER_UNITNAME AS unitname          ,IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0) AS quantity          ,ib.AMOUNT AS amount          ,ib.DISCOUNT_AMOUNT AS discount_amount          ,ib.EXTRA_DISCOUNT_AMOUNT AS extra_discount_amount          ,ib.VAT_AMOUNT AS vat_amount          ,ib.NETAMOUNT_BEFORE_VAT AS netamount_before_vat          ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat          ,pay3.suminter AS interest          ,pay3.sumpay AS interest_payamount          ,IF(ib.IS_ADVANCE_INTEREST = 'y', ib.INTEREST_PAYAMOUNT, 0.00) AS adv_interest          ,adj.DECREASE_AMOUNT AS decrease_amount          ,adj.DECREASE_AMOUNT + pay3.sumpay AS net          ,pay2.sumcash AS sumcash          ,pay2.sumtransfer AS sumtransfer          ,pay2.sumcreditcard AS sumcreditcard          ,pay2.sumother AS sumother          ,ib.SALEPERSONCODE AS salepersoncode          ,ib.SALEPERSONNAME AS salepersonname      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN view_pos_ib_adjustprincipal AS adj          ON adj.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN (          SELECT              POSINBOUNDDELIVERYID              ,SUM(AMOUNT) AS suminter              ,SUM(PAYAMOUNT) AS sumpay          FROM posinbounddeliveryposinbounddeliveryconsignmentitem          GROUP BY POSINBOUNDDELIVERYID      ) AS pay3 ON pay3.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN temp_report_posib_payment_groupid_ib7 AS pay2          ON pay2.id = ib.ID      WHERE TRUE          AND ibmat.MATERIALCODE != ''          AND ib.TXTYPE IN ('POSIB', 'POSIBIV')          AND ib.MOVEMENTTYPECODE = 'POS-IB-07'          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.TXDATE, ibmat.MATERIALCODE, ibmat.PRICE_PER_UNIT, ib.TXNO, ibmat.DETAILORDERNO      ORDER BY ib.TXNO DESC  ) AS popo  GROUP BY outletcode;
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

## POSG/414/filter_pos_inbound_summary.jsp — POSG414 สรุปยอดไถ่ถอนสิ้นสุดขายฝาก

- เมนู: POSG414 สรุปยอดไถ่ถอนสิ้นสุดขายฝาก
- ไฟล์ filter: `reportdefault/POSG/414/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/414/POSG414.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, amount, discount_amount, interest_payamount, netamount_after_vat, weight, sumcash, sumcreditcard, sumother, sumtransfer
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_dis` Sum = ``; `total_interpay` Sum = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_transfer` Sum = ``; `total_other` Sum = ``; `total_netaftervat` Sum = ``; `total_diff` Sum = ``; `total_amount` Sum = ``; `total_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG414)

- REPORTCODE: `POSG414`
- REPORTNAME: `POSG414`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,weight,amount,netamount_after_vat`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก (กรัม),มูลค่าขายฝาก,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,COUNT(DISTINCT ib.TXNO) AS bill      ,ibbill.quantity AS quantity      ,mat.amount AS amount      ,mat.discount_amount AS discount_amount      ,mat.interest_payamount AS interest_payamount      ,mat.netamount_after_vat AS netamount_after_vat      ,mat.weight AS weight      ,ibpay.sumcash AS sumcash      ,ibpay.sumcreditcard AS sumcreditcard      ,ibpay.sumtransfer AS sumtransfer      ,ibpay.sumother AS sumother  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN (      SELECT          outletcode, outletname, txdate          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer      FROM (          SELECT              ib.TXNO AS txno              ,ib.OUTLETCODE AS outletcode              ,ib.OUTLETNAME AS outletname              ,ib.TXDATE AS txdate              ,ibr.RECEIVEMETHODCODE AS receivemethodcode              ,IFNULL(ROUND(IF(ibr.IS_CASH = 'y', ibr.AMOUNT, 0), 2), 0) AS sumcash              ,IFNULL(ROUND(IF(ibr.IS_CREDITCARD = 'y', ibr.AMOUNT, 0), 2), 0) AS sumcreditcard              ,IFNULL(ROUND(IF(ibr.IS_VOUCHER = 'y', ibr.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(ibr.IS_THIRDPARTY = 'y', ibr.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(ibr.IS_CHECK = 'y', ibr.AMOUNT, 0), 2), 0) +               IFNULL(ROUND(IF(ibr.IS_GL = 'y', ibr.AMOUNT, 0), 2), 0) AS sumother              ,IFNULL(ROUND(IF(ibr.IS_TRANSFER = 'y', ibr.AMOUNT, 0), 2), 0) AS sumtransfer          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          LEFT JOIN view_pos_ib_receive AS ibr              ON ibr.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')              AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.TXNO, ibr.DETAILORDERNO          ORDER BY ib.TXNO DESC      ) AS de      GROUP BY outletcode  ) AS ibpay ON ibpay.outletcode = ib.OUTLETCODE  LEFT JOIN (      SELECT          ib.OUTLETCODE AS outletcode          ,ib.TXDATE AS txdate          ,SUM(IF(ibmat.STOCKTYPECODE = 'Normal Stock Item', ibmat.QUANTITY, 0)) AS quantity      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID      WHERE TRUE          AND ibmat.MATERIALCODE != ''          AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')          AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.OUTLETCODE  ) AS ibbill ON ibbill.outletcode = ib.OUTLETCODE  LEFT JOIN (      SELECT          outletcode, outletname, txdate          ,SUM(weight) AS weight          ,SUM(amount) AS amount          ,SUM(discount_amount) AS discount_amount          ,SUM(interest_payamount) AS interest_payamount          ,SUM(netamount_after_vat) AS netamount_after_vat      FROM (          SELECT              ib.TXNO AS txno              ,ib.OUTLETCODE AS outletcode              ,ib.OUTLETNAME AS outletname              ,ib.TXDATE AS txdate              ,ibmat.WEIGHT AS weight              ,ib.AMOUNT AS amount              ,ib.DISCOUNT_AMOUNT AS discount_amount              ,ib.INTEREST_PAYAMOUNT AS interest_payamount              ,ib.INTEREST_PAYAMOUNT + ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat          FROM view_pos_ib_header AS ib          LEFT JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          WHERE TRUE              AND ibmat.MATERIALCODE != ''              AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')              AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ib.TXNO          ORDER BY ib.TXNO DESC      ) AS de      GROUP BY outletcode  ) AS mat ON mat.outletcode = ib.OUTLETCODE  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')      AND ib.MOVEMENTTYPECODE IN ('POS-IB-05')      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.OUTLETCODE  ORDER BY ib.OUTLETCODE DESC;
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

## POSG/415/filter_pos_inbound_summary.jsp — POSG415 สรุปยอดรับค่าตอบแทนขายฝาก

- เมนู: POSG415 สรุปยอดรับค่าตอบแทนขายฝาก
- ไฟล์ filter: `reportdefault/POSG/415/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POSG/415/POSG415.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, quantity, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, amount, payamount, discount_amount, vat_amount, netamount_after_vat
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_dis` Sum = ``; `total_interpay` Sum = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_transfer` Sum = ``; `total_other` Sum = ``; `total_diff` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_gl` Sum = ``; `total_vat` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG415)

- REPORTCODE: `POSG415`
- REPORTNAME: `POSG415`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,vat_amount,netamount_after_vat`
- HEADERCAPTION: `รหัสจุดขาย, ชื่อจุดขาย, จำนวนบิล, จำนวนชิ้น, ยอดชำระดอกเบี้ยครบกำหนด, vat, มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      ibu.OUTLETCODE AS outletcode      ,ibu.OUTLETNAME AS outletname      ,COUNT(DISTINCT ibu.TXNO) AS bill      ,ibubill.quantity AS quantity      ,ibupay.sumcash AS sumcash      ,ibupay.sumcreditcard AS sumcreditcard      ,ibupay.sumother AS sumother      ,ibupay.sumtransfer AS sumtransfer      ,ibupay.sumgl AS sumgl      ,popo.amount AS amount      ,popo.amount AS payamount      ,popo.discount_amount AS discount_amount      ,popo.vat_amount AS vat_amount      ,popo.netamount_after_vat AS netamount_after_vat  FROM view_pos_ibu_header AS ibu  LEFT JOIN view_pos_ibu_consignment AS ucon      ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis      ON ucon.FLOW_REFDOCNO = conhis.FLOW_REFDOCNO  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con      ON con.POSINBOUNDDELIVERYID = ucon.POSINBOUNDDELIVERYUPDATEID  LEFT JOIN (      SELECT          outletcode, txdate          ,SUM(sumcash) AS sumcash          ,SUM(sumcreditcard) AS sumcreditcard          ,SUM(sumother) AS sumother          ,SUM(sumtransfer) AS sumtransfer          ,SUM(sumgl) AS sumgl          ,SUM(amount) AS amount          ,SUM(payamount) AS payamount          ,SUM(discount_amount) AS discount_amount          ,SUM(vat_amount) AS vat_amount          ,SUM(netamount_after_vat) AS netamount_after_vat      FROM (          SELECT              id, maxdetailorderno, outletcode, txdate              ,SUM(sumcash) AS sumcash              ,SUM(sumcreditcard) AS sumcreditcard              ,SUM(sumother) AS sumother              ,SUM(sumgl) AS sumgl              ,SUM(sumtransfer) AS sumtransfer              ,amount, payamount, discount_amount, vat_amount, netamount_after_vat          FROM (              SELECT                  ibu.ID AS id                  ,MAX(rec.DETAILORDERNO) AS maxdetailorderno                  ,rec.RECEIVEMETHODCODE                  ,ibu.OUTLETCODE AS outletcode                  ,ibu.TXDATE AS txdate                  ,IFNULL(ROUND(IF(rec.IS_CASH = 'y', rec.AMOUNT, 0), 2), 0) AS sumcash                  ,IFNULL(ROUND(IF(rec.IS_CREDITCARD = 'y', rec.AMOUNT, 0), 2), 0) AS sumcreditcard                  ,IFNULL(ROUND(IF(rec.IS_VOUCHER = 'y', rec.AMOUNT, 0), 2), 0) +                   IFNULL(ROUND(IF(rec.IS_THIRDPARTY = 'y', rec.AMOUNT, 0), 2), 0) AS sumother                  ,IFNULL(ROUND(IF(rec.IS_GL = 'y', rec.AMOUNT, 0), 2), 0) AS sumgl                  ,IFNULL(ROUND(IF(rec.IS_TRANSFER = 'y', rec.AMOUNT, 0), 2), 0) AS sumtransfer                  ,ibumat.AMOUNT AS amount                  ,ucon.PAYAMOUNT AS payamount                  ,ibumat.DISCOUNT_AMOUNT AS discount_amount                  ,ibumat.VAT_AMOUNT AS vat_amount                  ,ibumat.NETAMOUNT_AFTER_VAT AS netamount_after_vat              FROM view_pos_ibu_header AS ibu              LEFT JOIN view_pos_ibu_material AS ibumat                  ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID              LEFT JOIN view_pos_ibu_receive AS rec                  ON rec.POSINBOUNDDELIVERYUPDATEID = ibu.ID              LEFT JOIN view_pos_ibu_consignment AS ucon                  ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID              LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis                  ON ibu.TXNO = conhis.FLOW_REFDOCNO              LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con                  ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID              WHERE ibumat.MATERIALCODE != ''                  AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')                  AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'                  AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              GROUP BY ibu.ID, rec.DETAILORDERNO          ) AS top          GROUP BY id      ) AS pok      GROUP BY outletcode  ) AS ibupay ON ibupay.outletcode = ibu.OUTLETCODE  LEFT JOIN (      SELECT          id, txdate, outletcode          ,SUM(quantity) AS quantity      FROM (          SELECT              ibu.ID AS id              ,ibu.TXDATE AS txdate              ,ibu.OUTLETCODE AS outletcode              ,IF(ibumat.STOCKTYPECODE = 'Non Stock Item', ibumat.QUANTITY, 0) AS quantity          FROM view_pos_ibu_header AS ibu          LEFT JOIN view_pos_ibu_material AS ibumat              ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_receive AS rec              ON rec.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_consignment AS ucon              ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis              ON ucon.FLOW_REFDOCNO = conhis.FLOW_REFDOCNO          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = ucon.POSINBOUNDDELIVERYUPDATEID          WHERE ibumat.MATERIALCODE != ''              AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')              AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ibu.ID      ) AS top      GROUP BY outletcode  ) AS ibubill ON ibubill.outletcode = ibu.OUTLETCODE  LEFT JOIN (      SELECT          id, outletcode          ,SUM(amount) AS amount          ,SUM(discount_amount) AS discount_amount          ,SUM(netamount_before_vat) AS netamount_before_vat          ,SUM(vat_amount) AS vat_amount          ,SUM(netamount_after_vat) AS netamount_after_vat      FROM (          SELECT              ibu.ID AS id              ,ibu.OUTLETCODE AS outletcode              ,ibumat.DETAILORDERNO AS detailorderno              ,ibumat.AMOUNT AS amount              ,ibumat.DISCOUNT_AMOUNT AS discount_amount              ,ibumat.NETAMOUNT_BEFORE_VAT AS netamount_before_vat              ,ibumat.VAT_AMOUNT AS vat_amount              ,ibumat.NETAMOUNT_AFTER_VAT AS netamount_after_vat          FROM view_pos_ibu_header AS ibu          LEFT JOIN view_pos_ibu_material AS ibumat              ON ibumat.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN view_pos_ibu_consignment AS ucon              ON ucon.POSINBOUNDDELIVERYUPDATEID = ibu.ID          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis              ON ibu.TXNO = conhis.FLOW_REFDOCNO          LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = conhis.POSINBOUNDDELIVERYID              AND con.DETAILORDERNO = ucon.DETAILORDERNO          WHERE ibumat.MATERIALCODE != ''              AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')              AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'              AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY ibu.ID, ibumat.DETAILORDERNO      ) AS ppp      GROUP BY outletcode  ) AS popo ON popo.outletcode = ibu.OUTLETCODE  LEFT JOIN view_pos_ib_header AS ib      ON ib.TXNO = ibu.FLOW_REFDOCNO  LEFT JOIN view_pos_ibu_material AS ibumat      ON ibumat.FLOW_REFDOCNO = ibu.FLOW_REFDOCNO  WHERE ibumat.MATERIALCODE != ''      AND ibu.TXTYPE IN ('POSIBU', 'POSIBUIV')      AND ibu.MOVEMENTTYPECODE = 'pos-ibu-01'      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ibu.OUTLETCODE  ORDER BY ibu.OUTLETCODE DESC;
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

## POSG/416/filter_pos_inbound_summary.jsp — POSG416 สรุปยอดค่าตอบแทนขายฝากค้างชำระ

- เมนู: POSG416 สรุปยอดค่าตอบแทนขายฝากค้างชำระ
- ไฟล์ filter: `reportdefault/POSG/416/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/416/POSG416.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `filter_businesspartner` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, txno, quantity, amount, payamount, out_payamount, weight
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` DistinctCount = ``; `total_quantity` Sum = ``; `total_outpay` Sum = ``; `total_amount` Sum = ``; `bill` DistinctCount/Group = ``; `quantity` Sum/Group = ``; `amount` Sum/Group = ``; `out_payamount` Sum/Group = ``; `weight` Sum/Group = ``; `total_weight` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG416)

- REPORTCODE: `POSG416`
- REPORTNAME: `POSG416`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,weight,bill,quantity,amount,out_payamount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,รวมน้ำหนัก(กรัม),จำนวนบิล,จำนวน,มูลค่าขายฝาก,ยอดดอกเบี้ยคงค้าง`
- backup_reportname
: ` `

```sql
SELECT      outletcode      ,outletname      ,COUNT(DISTINCT txno) AS bill      ,ROUND(SUM(quantity), 2) AS quantity      ,ROUND(SUM(interest_outstanding_payamount), 2) AS out_payamount      ,SUM(amount) AS amount      ,SUM(weight) AS weight  FROM (      SELECT          ib.TXNO AS txno          ,ib.AMOUNT AS amount          ,con1.outstanding_payamount AS interest_outstanding_payamount          ,ib.OUTLETCODE AS outletcode          ,ib.OUTLETNAME AS outletname          ,ibmat.WEIGHT AS weight          ,con1.quantity AS quantity      FROM view_pos_ib_header AS ib      INNER JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID          AND ibmat.DETAILORDERNO = 100      INNER JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con          ON con.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN view_pos_ibu_header AS ibu          ON ibu.FLOW_REFDOCNO = ib.TXNO      LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmenthistoryitem AS conhis          ON conhis.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN (          SELECT              POSINBOUNDDELIVERYID              ,COUNT(POSINBOUNDDELIVERYID) AS allperoid          FROM (              SELECT                  POSINBOUNDDELIVERYID                  ,COUNT(DETAILORDERNO) AS allperoid              FROM posinbounddeliveryposinbounddeliveryconsignmenthistoryitem              GROUP BY POSINBOUNDDELIVERYID, FLOW_REFDOCNO              ORDER BY POSINBOUNDDELIVERYID          ) AS a  GROUP BY POSINBOUNDDELIVERYID      ) AS cond ON cond.POSINBOUNDDELIVERYID = ib.ID      LEFT JOIN (          SELECT              ib.ID AS id              ,ib.TXNO AS txno              ,ibmat.QUANTITY AS quantity              ,SUM(con.AMOUNT) AS amount              ,SUM(con.OUTSTANDING_PAYAMOUNT) AS outstanding_payamount              ,ibmat.WEIGHT AS weight              ,con.PAYAMOUNT AS payamount          FROM view_pos_ib_header AS ib          INNER JOIN view_pos_ib_material AS ibmat              ON ibmat.POSINBOUNDDELIVERYID = ib.ID          INNER JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con              ON con.POSINBOUNDDELIVERYID = ib.ID           WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.TXNO      ) AS con1 ON con1.TXNO = ib.TXNO      WHERE TRUE          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.TXNO  ) AS a  GROUP BY outletcode;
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

## POSG/417/filter_pos_inbound_summary.jsp — POSG417 สรุปยอดขายฝากเกินกำหนดไถ่ถอน

- เมนู: POSG417 สรุปยอดขายฝากเกินกำหนดไถ่ถอน
- ไฟล์ filter: `reportdefault/POSG/417/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/417/POSG417.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `filter_businesspartner` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, grace_period, amount, interest_outstanding_payamount
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_int_outstanding` Sum = ``; `total_amount` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG417)

- REPORTCODE: `POSG417`
- REPORTNAME: `POSG417`
- PARAMETERFIELDNAME: `ExternalWhereClause,todate,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,grace_period,bill,amount,interest_outstanding_payamount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,ระยะเวลาผ่อนผัน,จำนวนบิล,มูลค่าขายฝาก,ยอดดอกเบี้ยคงค้าง`
- backup_reportname
: ` `

```sql
SELECT      outletcode      ,outletname      ,grace_period      ,COUNT(txno) AS bill      ,SUM(interest_outstanding_payamount) AS interest_outstanding_payamount      ,SUM(amount) AS amount  FROM (      SELECT          ib.TXNO AS txno          ,ibu.FLOW_REFDOCNO AS flow_refdocno          ,ib.REFDOCNO AS ibu_txno          ,ib.REMARK AS remark          ,ib.START_DEPOSIT_DATE AS txdate          ,ib.END_DEPOSIT_DATE AS duedate          ,consign.grace_period AS grace_period          ,consign.date_grace AS date_grace          ,ib.VAT_BUSINESSPARTNER_NAME AS vat_businesspartner_name          ,consign.amount AS amount          ,ib.DISCOUNT_AMOUNT AS discount_amount          ,ib.NETAMOUNT_AFTER_VAT AS netamount_after_vat          ,consign.interest_outstanding_payamount AS interest_outstanding_payamount          ,ib.STATUS AS status          ,ibmat.MATERIALCODE AS materialcode          ,ibmat.MATERIALNAME AS materialname          ,ib.OUTLETCODE AS outletcode          ,ib.OUTLETNAME AS outletname          ,ib.DOCUMENT_CATEGORYNAME AS documentcategoryname          ,ib.SALEPERSONCODE AS salepersoncode          ,ib.SALEPERSONNAME AS salepersonname          ,con.STATUS AS con_status      FROM (          SELECT              txno, end_deposit_date, grace_period              ,DATE_ADD(end_deposit_date, INTERVAL grace_period DAY) AS date_grace              ,SUM(amount) AS amount              ,SUM(interest_outstanding_payamount) AS interest_outstanding_payamount              ,outletcode, status          FROM (              SELECT                  ib.TXNO AS txno                  ,ib.END_DEPOSIT_DATE AS end_deposit_date                  ,IFNULL((                      SELECT grace_period                      FROM consignmentgoldconfigconsignmentgoldconfig AS consign                      WHERE consign.removestatus NOT IN ('remove')                      ORDER BY id DESC                      LIMIT 1                  ), 0) AS grace_period                  ,ib.AMOUNT AS amount                  ,IFNULL(con.OUTSTANDING_PAYAMOUNT, 0.00) - IFNULL(con.PAYAMOUNT, 0.00) AS interest_outstanding_payamount                  ,ib.STATUS AS status                  ,ib.OUTLETCODE AS outletcode              FROM view_pos_ib_header AS ib              LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con                  ON con.POSINBOUNDDELIVERYID = ib.ID                  AND con.STATUS <> 0              WHERE ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND ib.MOVEMENTTYPECODE IN ('POS-IB-02', 'POS-IB-06', 'POS-IB-07')                  AND ib.TXTYPE IN ('POSIB5', 'POSIBIV', 'POSIB')                  AND ib.STATUS IN ('active')              ORDER BY ib.TXNO          ) AS po          GROUP BY txno, date_grace      ) AS consign      LEFT JOIN view_pos_ib_header AS ib          ON ib.TXNO = consign.txno      INNER JOIN view_pos_ib_material AS ibmat          ON ibmat.POSINBOUNDDELIVERYID = ib.ID          AND ibmat.DETAILORDERNO = 100      LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS con          ON con.POSINBOUNDDELIVERYID = ib.ID          AND con.STATUS <> 0      LEFT JOIN view_pos_ibu_header AS ibu          ON ibu.FLOW_REFDOCNO = ib.TXNO      WHERE TRUE          AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY ib.TXNO, grace_period      ORDER BY ib.OUTLETCODE, ib.TXNO, consign.date_grace  ) AS ibu  GROUP BY outletcode, grace_period;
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

## POSG/418/filter_pos_inbound_summary.jsp — POSG418 สรุปยอดริบสินไถ่

- เมนู: POSG418 สรุปยอดริบสินไถ่
- ไฟล์ filter: `reportdefault/POSG/418/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `todate`, `usermenuid`

#### `reportdefault/POSG/418/POSG418.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_distributionchannel` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: outletcode, outletname, bill, weight, amount, interest_payamount, netamount_after_vat, deliveryplacename
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_interpay` Sum = ``; `total_amount` Sum = ``; `total_weight` Sum = ``; `total_netaftervat` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG418)

- REPORTCODE: `POSG418`
- REPORTNAME: `POSG418`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,bill,weight,amount,interest_payamount,netamount_after_vat`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,น้ำหนัก (กรัม),มูลค่าขายฝาก,ดอกเบี้ยขายฝาก,มูลค่าสุทธิ`
- backup_reportname
: ` `

```sql
SELECT      ib.OUTLETCODE AS outletcode      ,ib.OUTLETNAME AS outletname      ,ib.TXDATE AS txdate      ,ib.INTEREST_OUTSTANDING_PAYAMOUNT AS interest_outstanding_payamount      ,COUNT(DISTINCT ib.TXNO) AS bill      ,SUM(ibmat.WEIGHT) AS weight      ,SUM(ibmat.AMOUNT) AS amount      ,SUM(flow_consign.OUTSTANDING_PAYAMOUNT) AS interest_payamount      ,SUM(flow_consign.OUTSTANDING_PAYAMOUNT + ibmat.NETAMOUNT_AFTER_VAT) AS netamount_after_vat      ,ib.DELIVERYPLACENAME AS deliveryplacename  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ibmat.POSINBOUNDDELIVERYID = ib.ID  LEFT JOIN view_pos_ib_header AS flow_ib      ON flow_ib.TXNO = ibmat.FLOW_REFDOCNO  LEFT JOIN posinbounddeliveryposinbounddeliveryconsignmentitem AS flow_consign      ON flow_consign.POSINBOUNDDELIVERYID = flow_ib.ID  WHERE TRUE      AND ibmat.MATERIALCODE != ''      AND ib.TXTYPE IN ('POSIB5', 'POSIBIV')      AND ib.MOVEMENTTYPECODE IN ('POS-IB-08')      AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  GROUP BY ib.OUTLETCODE  ORDER BY ib.OUTLETCODE;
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

## POSG/419/filter_pos_inbound_listing.jsp — POSG419 รายการรับขายฝากประจำวัน

- เมนู: POSG419 รายการรับขายฝากประจำวัน
- ไฟล์ filter: `reportdefault/POSG/419/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/419/POSG419.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, vat_businesspartner_name, vat_businesspartner_tel, refdocno, materialname, weight, month, netamount_after_vat, interest_calculate, taxinvoiceinfocode, company_name_th
- variables (สูตรรวม/คำนวณ): `month`  = ``; `day`  = ``; `year`  = ``; `month_text`  = ``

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

## POSG/420/filter_pos_inbound_listing.jsp — POSG420 รายการภาษค่าตอบแทนขายฝาก (ภาษีธุรกิจเฉพาะ)

- เมนู: POSG420 รายการภาษค่าตอบแทนขายฝาก (ภาษีธุรกิจเฉพาะ)
- ไฟล์ filter: `reportdefault/POSG/420/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`
- เรียก jasper: `POSG420.jrxml`

#### `reportdefault/POSG/420/form_headername_a5.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/420/pos_inbound_listing.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `yearSelect` Integer; `monthSelect` Integer; `report_by` String; `reportCode` String; `filter_saleoutlet` String; `report_code` String; `report_name` String; `path_logo` String; `report_company` String; `reportName` String; `sort_order1` String; `sort_order2` String; `sort_order3` String; `reportType` String; `txtype` String; `txno` String; `filter_fromdate` String; `filter_todate` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `report_by` ; `report_by` ; `BUSINESSENTITYID` ; `report_name` 
- fields: txno, txdate, status, materialcode, materialname, movementtypecode, amount, vat_value, vat3_amount, vat03_amount, businesspartnercode
- variables (สูตรรวม/คำนวณ): `sum_amount` Sum = ``; `sum_vat3_amount` Sum = ``; `sum_vat03_amount` Sum = ``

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

## POSG/500-1/filter_pos_inbound_listing.jsp — POSG500-1 รายงานลูกค้าออมทอง (เบอร์โทร)

- เมนู: POSG500-1 รายงานลูกค้าออมทอง (เบอร์โทร)
- ไฟล์ filter: `reportdefault/POSG/500-1/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/500-1/POSG500-1.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: txno, gs_txno, createtime, txtype, vat_businesspartnercode, vat_businesspartnername, materialcode, materialname, price_per_unit, document_categoryname, savings, withdraw, gold_amount, status, remark, phone, price_per_bahtgold
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `savings` Sum/Group = ``; `withdraw` Sum/Group = ``; `sum_savings` Sum/Group = ``; `sum_withdraw` Sum/Group = ``; `sum_balance` /Group = ``; `sum_savings_1` Sum = ``; `sum_withdraw_1` Sum = ``; `sum_balance_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG500)

- REPORTCODE: `POSG500`
- REPORTNAME: `POSG500`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,gs_txno,createtime,vat_businesspartnercode,vat_businesspartnername,materialcode,materialname,price_per_unit,savings,withdraw,document_categoryname,status,remark`
- HEADERCAPTION: `เลขที่เอกสาร, เลขที่ Goldsaving, วันเวลาที่สร้างเอกสาร, รหัสลูกค้า, ชื่อลูกค้า, รหัสสินค้า, ชื่อสินค้า, ราคาต่อบาททอง, น้ำหนักทอง (+) กรัม, น้ำหนักทอง (-) กรัม, รายละเอีดยรายการ, สถานะ,หมายเหตุ`
- backup_reportname
: ` `

```sql
select a.txno, b.txno as gs_txno, a.createtime, a.txtype, a.vat_businesspartnercode, a.vat_businesspartnername, c.materialcode, c.materialname, c.price_per_unit, a.document_categoryname, round(if(b.movementtypecode = 'GS-01', c.weight, 0.00),2) as savings, round(if(b.movementtypecode = 'GS-02', c.weight, 0.00),2) as withdraw, round(ifnull(y.gold_amount,0.00),2) as gold_amount, a.status, trim(a.remark) as remark from posoutbounddeliveryposoutbounddelivery a inner join goldsavinggoldsaving b on b.flow_refdocno = a.txno inner join goldsavinggoldsavinggoldsavingitem c on c.goldsavingid = b.id inner join ( select createtime, vat_businesspartnercode, txno from posoutbounddeliveryposoutbounddelivery a where true and $P!{ExternalWhereClause} and a.status not in ('cancel', '', 'draft')) z on z.createtime <= a.createtime and z.vat_businesspartnercode = a.vat_businesspartnercode left join ( select a.vat_businesspartnercode, a.vat_businesspartnername, c.materialname, c.materialcode, round(sum(ifnull(if(b.movementtypecode = 'GS-01', c.weight, 0.00),0.00)),2) - round(sum(ifnull(if(b.movementtypecode = 'GS-02', c.weight, 0.00),0.00)),2) as gold_amount from posoutbounddeliveryposoutbounddelivery a inner join goldsavinggoldsaving b on b.flow_refdocno = a.txno inner join goldsavinggoldsavinggoldsavingitem c on c.goldsavingid = b.id inner join ( select createtime, vat_businesspartnercode, txno from posoutbounddeliveryposoutbounddelivery a where true and $P!{ExternalWhereClause} and a.status not in ('cancel', '', 'draft') group by vat_businesspartnercode order by a.createtime ) z on z.createtime > a.createtime and z.vat_businesspartnercode = a.vat_businesspartnercode where true and b.movementtypecode in ('GS-01', 'GS-02') and a.status not in ('cancel', '', 'draft') and a.txtype in ('POSOB') group by a.vat_businesspartnercode, c.materialcode ) y on y.vat_businesspartnercode = a.vat_businesspartnercode and y.materialcode = c.materialcode where true and b.movementtypecode in ('GS-01', 'GS-02') and a.status not in ('cancel', '', 'draft') and a.txtype in ('POSOB') group by a.txno, c.materialcode order by a.vat_businesspartnercode, c.materialcode, b.createtime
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

## POSG/500/filter_pos_inbound_listing.jsp — POSG500 รายงานลูกค้าออมทอง

- เมนู: POSG500 รายงานลูกค้าออมทอง
- ไฟล์ filter: `reportdefault/POSG/500/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/500/POSG500.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: txno, gs_txno, createtime, txtype, vat_businesspartnercode, vat_businesspartnername, materialcode, materialname, price_per_unit, document_categoryname, savings, withdraw, gold_amount, status, remark
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `savings` Sum/Group = ``; `withdraw` Sum/Group = ``; `sum_savings` Sum/Group = ``; `sum_withdraw` Sum/Group = ``; `sum_balance` /Group = ``; `sum_savings_1` Sum = ``; `sum_withdraw_1` Sum = ``; `sum_balance_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG500)

- REPORTCODE: `POSG500`
- REPORTNAME: `POSG500`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,gs_txno,createtime,vat_businesspartnercode,vat_businesspartnername,materialcode,materialname,price_per_unit,savings,withdraw,document_categoryname,status,remark`
- HEADERCAPTION: `เลขที่เอกสาร, เลขที่ Goldsaving, วันเวลาที่สร้างเอกสาร, รหัสลูกค้า, ชื่อลูกค้า, รหัสสินค้า, ชื่อสินค้า, ราคาต่อบาททอง, น้ำหนักทอง (+) กรัม, น้ำหนักทอง (-) กรัม, รายละเอีดยรายการ, สถานะ,หมายเหตุ`
- backup_reportname
: ` `

```sql
select a.txno, b.txno as gs_txno, a.createtime, a.txtype, a.vat_businesspartnercode, a.vat_businesspartnername, c.materialcode, c.materialname, c.price_per_unit, a.document_categoryname, round(if(b.movementtypecode = 'GS-01', c.weight, 0.00),2) as savings, round(if(b.movementtypecode = 'GS-02', c.weight, 0.00),2) as withdraw, round(ifnull(y.gold_amount,0.00),2) as gold_amount, a.status, trim(a.remark) as remark from posoutbounddeliveryposoutbounddelivery a inner join goldsavinggoldsaving b on b.flow_refdocno = a.txno inner join goldsavinggoldsavinggoldsavingitem c on c.goldsavingid = b.id inner join ( select createtime, vat_businesspartnercode, txno from posoutbounddeliveryposoutbounddelivery a where true and $P!{ExternalWhereClause} and a.status not in ('cancel', '', 'draft')) z on z.createtime <= a.createtime and z.vat_businesspartnercode = a.vat_businesspartnercode left join ( select a.vat_businesspartnercode, a.vat_businesspartnername, c.materialname, c.materialcode, round(sum(ifnull(if(b.movementtypecode = 'GS-01', c.weight, 0.00),0.00)),2) - round(sum(ifnull(if(b.movementtypecode = 'GS-02', c.weight, 0.00),0.00)),2) as gold_amount from posoutbounddeliveryposoutbounddelivery a inner join goldsavinggoldsaving b on b.flow_refdocno = a.txno inner join goldsavinggoldsavinggoldsavingitem c on c.goldsavingid = b.id inner join ( select createtime, vat_businesspartnercode, txno from posoutbounddeliveryposoutbounddelivery a where true and $P!{ExternalWhereClause} and a.status not in ('cancel', '', 'draft') group by vat_businesspartnercode order by a.createtime ) z on z.createtime > a.createtime and z.vat_businesspartnercode = a.vat_businesspartnercode where true and b.movementtypecode in ('GS-01', 'GS-02') and a.status not in ('cancel', '', 'draft') and a.txtype in ('POSOB') group by a.vat_businesspartnercode, c.materialcode ) y on y.vat_businesspartnercode = a.vat_businesspartnercode and y.materialcode = c.materialcode where true and b.movementtypecode in ('GS-01', 'GS-02') and a.status not in ('cancel', '', 'draft') and a.txtype in ('POSOB') group by a.txno, c.materialcode order by a.vat_businesspartnercode, c.materialcode, b.createtime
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

## POSG/501/filter_pos_inbound_listing.jsp — POSG501 รายงานลูกค้าออมทองพิเศษ

- เมนู: POSG501 รายงานลูกค้าออมทองพิเศษ
- ไฟล์ filter: `reportdefault/POSG/501/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/501/POSG501.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: txno, createtime, vat_businesspartnercode, vat_businesspartnername, amount, document_categoryname, document_categorycode, outletcode, savings, withdraw, gold_amount, status, remark, materialcode, materialname, policy_price
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `savings` Sum/Group = ``; `withdraw` Sum/Group = ``; `sum_savings` Sum/Group = ``; `sum_withdraw` Sum/Group = ``; `sum_balance` /Group = ``; `sum_savings_1` Sum = ``; `sum_withdraw_1` Sum = ``; `sum_balance_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG501)

- REPORTCODE: `POSG501`
- REPORTNAME: `POSG501`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,createtime,vat_businesspartnercode,vat_businesspartnername,policy_price,savings,withdraw,document_categoryname,status,remark`
- HEADERCAPTION: `เลขที่เอกสาร, วันเวลาที่สร้างเอกสาร, รหัสลูกค้า, ชื่อลูกค้า, ราคาต่อบาททอง, จำนวนเงินออม (+) บาท, จำนวนเงินออม (-) บาท, รายละเอียดรายการ, สถานะ,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT    a.txno AS txno,    a.createtime AS createtime,    a.vat_businesspartnercode AS vat_businesspartnercode,    a.vat_businesspartnername AS vat_businesspartnername,    a.amount AS amount,    a.document_categoryname AS document_categoryname,    a.outletcode AS outletcode,    0.00 AS savings,    round(IF(a.movementtypecode = 'POS-OB-SGW', c.amount, 0.00), 2) AS withdraw,    round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,    a.status AS status,    trim(a.remark) AS remark,    "GS-03-001" AS materialcode,    "special" AS materialname,    a.company_sellprice AS policy_price  FROM    view_pos_ob_header a    INNER JOIN view_pos_ob_item b ON b.posoutbounddeliveryid = a.id    INNER JOIN view_pos_ob_paymentitem c ON c.posoutbounddeliveryid = a.id    AND c.receivemethodcode = 'GOLDSAVINGS'    INNER JOIN (      SELECT        createtime,        vat_businesspartnercode,        txno      FROM        view_pos_ob_header a        LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.vat_businesspartnercode      WHERE        TRUE        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND a.movementtypecode IN ('POS-OB-SGW')        AND a.txtype IN ('POSOB')    ) z ON z.createtime <= a.createtime    AND z.vat_businesspartnercode = a.vat_businesspartnercode    LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.vat_businesspartnercode    LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.vat_businesspartnercode    LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.vat_businesspartnercode    LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.vat_businesspartnercode  WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND    TRUE    AND a.movementtypecode IN ('POS-OB-SGW')    AND a.txtype IN ('POSOB')    AND a.STATUS NOT IN ('cancel', '', 'draft')    AND bu.customertypecode = 'SCT100'  GROUP BY    a.txno         UNION    SELECT    a.txno,    a.createtime,    a.payer_businesspartnercode,    a.payer_businesspartnername,     a.outletcode AS outletcode,    a.amount,    "rec_special" AS document_categoryname,    round(IF(a.movementtypecode = 'RV-24', b.medium_amount, 0.00), 2) AS savings,    0.00 AS withdraw,    round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,    a.STATUS,    trim(a.remark) AS remark,    "GS-03-001" AS materialcode,    "special" AS materialname,    0.00 AS policy_price  FROM    view_ar_rv_header a    INNER JOIN (      SELECT        a.id,        sum(b.medium_amount) AS medium_amount      FROM        view_ar_rv_header a        INNER JOIN rvrvpaymentitem b ON b.rvid = a.id        LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payer_businesspartnercode      WHERE        TRUE        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND a.STATUS NOT IN ('cancel', '', 'draft')      GROUP BY        a.id    ) b ON b.id = a.id    INNER JOIN rvrvmaterialitem c ON c.rvid = a.id    INNER JOIN (      SELECT        createtime,        payer_businesspartnercode,        txno      FROM        view_ar_rv_header a        INNER JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payer_businesspartnercode      WHERE        TRUE        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND a.movementtypecode IN ('RV-24')        AND a.internal_refdocno = 'rv_specialfrugal'    ) z ON z.createtime <= a.createtime    AND z.payer_businesspartnercode = a.payer_businesspartnercode    LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.payer_businesspartnercode    LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.payer_businesspartnercode    LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.payer_businesspartnercode    LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.payer_businesspartnercode  WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND    TRUE    AND a.movementtypecode = 'RV-24'    AND a.internal_refdocno = 'rv_specialfrugal'    AND a.STATUS NOT IN ('cancel', '', 'draft')    AND bu.customertypecode = 'SCT100'  GROUP BY    a.txno         UNION ALL    SELECT    a.txno,    a.createtime,    a.payee_businesspartnercode AS vat_businesspartnercode,    a.payee_businesspartnername AS vat_businesspartnername,    a.amount,     a.outletcode AS outletcode,    a.document_categoryname,    0.00 AS savings,    round(IF(a.movementtypecode = 'PV-24', c.medium_amount, 0.00), 2) AS withdraw,    round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,    a.STATUS,    trim(a.remark) AS remark,    b.materialcode AS materialcode,    b.materialname AS materialname,    0.00 AS policy_price  FROM    view_pv_pv_header a    INNER JOIN view_pv_pv_material b ON b.pvid = a.id    INNER JOIN (      SELECT        a.id,        sum(c.medium_amount) AS medium_amount      FROM        view_pv_pv_header a        INNER JOIN pvpvpaymentitem c ON c.pvid = a.id        LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payee_businesspartnercode      WHERE        TRUE        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND a.movementtypecode IN ('PV-24')        AND a.txtype IN ('PV')      GROUP BY        id    ) c ON c.id = a.id    INNER JOIN (      SELECT        createtime,        a.payee_businesspartnercode AS vat_businesspartnercode,        txno      FROM        view_pv_pv_header a        LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payee_businesspartnercode      WHERE        TRUE        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND a.movementtypecode IN ('PV-24')        AND a.txtype IN ('PV')    ) z ON z.createtime <= a.createtime    AND z.vat_businesspartnercode = a.payee_businesspartnercode    LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.payee_businesspartnercode    LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.payee_businesspartnercode    LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.payee_businesspartnercode    LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.payee_businesspartnercode  WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND    TRUE    AND a.movementtypecode IN ('PV-24')    AND a.txtype IN ('PV')    AND a.STATUS NOT IN ('cancel', '', 'draft')  GROUP BY    a.txno  ORDER BY    vat_businesspartnercode,    createtime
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

## POSG/502/filter_pos_inbound_listing.jsp — POSG502 รายงานลูกค้าออมทองพิเศษ ประจำวัน

- เมนู: POSG502 รายงานลูกค้าออมทองพิเศษ ประจำวัน
- ไฟล์ filter: `reportdefault/POSG/502/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/502/POSG502.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: txno, createtime, vat_businesspartnercode, vat_businesspartnername, amount, document_categoryname, document_categorycode, outletcode, savings, withdraw, gold_amount, status, remark, materialcode, materialname, policy_price
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `savings` Sum/Group = ``; `withdraw` Sum/Group = ``; `sum_savings` Sum/Group = ``; `sum_withdraw` Sum/Group = ``; `sum_balance` /Group = ``; `sum_savings_1` Sum = ``; `sum_withdraw_1` Sum = ``; `sum_balance_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG502)

- REPORTCODE: `POSG502`
- REPORTNAME: `POSG502`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,createtime,vat_businesspartnercode,vat_businesspartnername,policy_price,gold_amount,savings,withdraw,running_total_amount_gold,running_total_amount_withdraw,document_categoryname,status,remark`
- HEADERCAPTION: `เลขที่เอกสาร, วันเวลาที่สร้างเอกสาร, รหัสลูกค้า, ชื่อลูกค้า, ราคาต่อบาททอง, ยอดเงินยกมา,จำนวนเงินออม (+) บาท, จำนวนเงินออม (-) บาท, จำนวนเงินสะสมเงินออม (+) บาท, จำนวนเงินสะสมเงินออม (-) บาท, รายละเอียดรายการ, สถานะ,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT    a.*,    @running_total_gold :=    IF(@prev_cust = a.vat_businesspartnercode, @running_total_gold + a.total_amount_gold, a.total_amount_gold + a.gold_amount) AS running_total_amount_gold,    @running_total_withdraw :=    IF(@prev_cust = a.vat_businesspartnercode, @running_total_withdraw + a.total_amount_withdraw, a.total_amount_withdraw) AS running_total_amount_withdraw,    @prev_cust := a.vat_businesspartnercode  FROM    (      SELECT        a.txno,        a.createtime,        a.vat_businesspartnercode,        a.vat_businesspartnername,        a.amount,        a.document_categorycode AS document_categorycode,        a.outletcode AS outletcode,        a.document_categoryname,        0.00 AS savings,        round(IF(a.movementtypecode = 'POS-OB-SGW', c.amount, 0.00), 2) AS withdraw,        round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,        a.STATUS,        trim(a.remark) AS remark,        "GS-03-001" AS materialcode,        "special" AS materialname,        a.company_sellprice AS policy_price,        0 AS total_amount_gold,        round(IF(a.movementtypecode = 'POS-OB-SGW', c.amount, 0.00), 2) AS total_amount_withdraw      FROM        view_pos_ob_header a        INNER JOIN view_pos_ob_material b ON b.posoutbounddeliveryid = a.id        INNER JOIN view_pos_ob_paymentitem c ON c.posoutbounddeliveryid = a.id        AND c.receivemethodcode = 'GOLDSAVINGS'        INNER JOIN (          SELECT            createtime,            vat_businesspartnercode,            txno          FROM            view_pos_ob_header a            LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.vat_businesspartnercode          WHERE            TRUE            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND a.STATUS NOT IN ('cancel', '', 'draft')            AND a.movementtypecode IN ('POS-OB-SGW')            AND a.txtype IN ('POSOB')        ) z ON z.createtime <= a.createtime        AND z.vat_businesspartnercode = a.vat_businesspartnercode        LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.vat_businesspartnercode        LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.vat_businesspartnercode        LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.vat_businesspartnercode        LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.vat_businesspartnercode      WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND        TRUE        AND a.movementtypecode IN ('POS-OB-SGW')        AND a.txtype IN ('POSOB')        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND bu.customertypecode = 'SCT100'      GROUP BY        a.txno                 UNION          SELECT        a.txno,        a.createtime,        a.payer_businesspartnercode,        a.payer_businesspartnername,        a.amount,        a.document_categorycode AS document_categorycode,        a.outletcode AS outletcode,        "rec_special" AS document_categoryname,        round(IF(a.movementtypecode = 'RV-24', b.medium_amount, 0.00), 2) AS savings,        0.00 AS withdraw,        round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,        a.STATUS,        trim(a.remark) AS remark,        "GS-03-001" AS materialcode,        "special" AS materialname,        0.00 AS policy_price,        round(IF(a.movementtypecode = 'RV-24', b.medium_amount, 0.00), 2) AS total_amount_gold,        0 AS total_amount_withdraw      FROM        view_ar_rv_header a        LEFT JOIN (          SELECT            a.id,            sum(b.medium_amount) AS medium_amount          FROM            view_ar_rv_header a            INNER JOIN rvrvpaymentitem b ON b.rvid = a.id            LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payer_businesspartnercode          WHERE            TRUE            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND a.STATUS NOT IN ('cancel', '', 'draft')          GROUP BY            a.id        ) b ON b.id = a.id        INNER JOIN rvrvmaterialitem c ON c.rvid = a.id        INNER JOIN (          SELECT            createtime,            payer_businesspartnercode,            txno          FROM            view_ar_rv_header a            INNER JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payer_businesspartnercode          WHERE            TRUE            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND a.STATUS NOT IN ('cancel', '', 'draft')            AND a.movementtypecode IN ('RV-24')            AND a.internal_refdocno = 'rv_specialfrugal'        ) z ON z.createtime <= a.createtime        AND z.payer_businesspartnercode = a.payer_businesspartnercode        LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.payer_businesspartnercode        LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.payer_businesspartnercode        LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.payer_businesspartnercode        LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.payer_businesspartnercode      WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND        TRUE        AND a.movementtypecode = 'RV-24'        AND a.internal_refdocno = 'rv_specialfrugal'        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND bu.customertypecode = 'SCT100'      GROUP BY        a.txno                 UNION ALL                SELECT        a.txno,        a.createtime,        a.payee_businesspartnercode AS vat_businesspartnercode,        a.payee_businesspartnername AS vat_businesspartnername,        a.amount,        a.document_categorycode AS document_categorycode,        a.outletcode AS outletcode,        a.document_categoryname,        0.00 AS savings,        round(IF(a.movementtypecode = 'PV-24', c.medium_amount, 0.00), 2) AS withdraw,        round(ifnull(x.amount, 0.00), 2) - round(ifnull(y.amount, 0.00), 2) - round(ifnull(w.amount, 0.00), 2) AS gold_amount,        a.STATUS,        trim(a.remark) AS remark,        b.materialcode AS materialcode,        b.materialname AS materialname,        0.00 AS policy_price,        0 AS total_amount_gold,        round(IF(a.movementtypecode = 'PV-24', c.medium_amount, 0.00), 2) AS total_amount_withdraw      FROM        view_pv_pv_header a        INNER JOIN pvpvmaterialitem b ON b.pvid = a.id        INNER JOIN (          SELECT            a.id,            sum(c.medium_amount) AS medium_amount          FROM            view_pv_pv_header a            INNER JOIN pvpvpaymentitem c ON c.pvid = a.id            LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payee_businesspartnercode          WHERE            TRUE            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND a.STATUS NOT IN ('cancel', '', 'draft')            AND a.movementtypecode IN ('PV-24')            AND a.txtype IN ('PV')          GROUP BY            id        ) c ON c.id = a.id        INNER JOIN (          SELECT            createtime,            a.payee_businesspartnercode AS vat_businesspartnercode,            txno          FROM            view_pv_pv_header a            LEFT JOIN businesspartnerbusinesspartner ff ON ff.CODE = a.payee_businesspartnercode          WHERE            TRUE            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND a.STATUS NOT IN ('cancel', '', 'draft')            AND a.movementtypecode IN ('PV-24')            AND a.txtype IN ('PV')        ) z ON z.createtime <= a.createtime        AND z.vat_businesspartnercode = a.payee_businesspartnercode        LEFT JOIN temp_report_bpob_amount_sgs y ON y.vat_businesspartnercode = a.payee_businesspartnercode        LEFT JOIN temp_report_bprv_amount_sgs x ON x.vat_businesspartnercode = a.payee_businesspartnercode        LEFT JOIN temp_report_bppv_amount_sgs w ON w.vat_businesspartnercode = a.payee_businesspartnercode        LEFT JOIN businesspartnerbusinesspartner bu ON bu.CODE = a.payee_businesspartnercode      WHERE a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND        TRUE        AND a.movementtypecode IN ('PV-24')        AND a.txtype IN ('PV')        AND a.STATUS NOT IN ('cancel', '', 'draft')      GROUP BY        a.txno      ORDER BY        vat_businesspartnercode,        createtime    ) a,    (SELECT @running_total_gold := 0, @running_total_withdraw := 0, @prev_cust := '') vars;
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

## POSG/503/filter_pos_gold_pay.jsp — POSG503 รายงานชำระเงินผ่อนทอง

- เมนู: POSG503 รายงานชำระเงินผ่อนทอง
- ไฟล์ filter: `reportdefault/POSG/503/filter_pos_gold_pay.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/503/POSG503.jrxml`

- parameters: `report_code` String; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_customer` String; `filter_status` String; `report_company` String; `txno` String; `filter_movement_type` String; `filter_documentcategory` String; `report_by` String; `report_name` String; `ExternalWhereClause` String = `"1=1"`; `filter_movementtype` String; `show_movementtype` String; `filter_branch` String = `"%"`; `path_logo` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_customer` String = `""`; `_badges_filter_status` String = `""`; `report_by` 
- fields: RV_TXNO, SO_TXNO, PAY_DATE, CUSTOMER_NAME, TOTALAMOUNT, PAY_AMOUNT, MATERIAL_NAME
- variables (สูตรรวม/คำนวณ): `no` Count = ``; `BALANCE` /None = ``; `SUM_TOTAL_BALANCE` Sum = ``; `SUM_TOTAL_TOTALAMOUNT` Sum = ``; `SUM_TOTAL_PAY_AMOUNT` Sum = ``; `SUM_AMOUNT` Sum/Group = ``; `TOTAL_SUM_AMOUNT` Sum = ``; `SUM_BALANCE` Sum/None = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG503)

- REPORTCODE: `POSG503`
- REPORTNAME: `POSG503`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `PAY_DATE,SO_TXNO,RV_TXNO,CUSTOMER_NAME,MATERIAL_NAME,PAY_AMOUNT,TOTALAMOUNT,CUMULATIVE,BALANCE`
- HEADERCAPTION: `วันที่จ่าย,เลขที่ผ่อน, เลขที่รับเงิน,ลูกค้า, สินค้า, เงินผ่อน,ราคาสินค้า,ผ่อนรวม,คงเหลือ`
- backup_reportname
: ` `

```sql
SELECT    RV.TXNO AS RV_TXNO,    SO.TXNO AS SO_TXNO,    RV.TXDATE AS PAY_DATE,    SO.VAT_BUSINESSPARTNER_NAME AS CUSTOMER_NAME,    SO.NETAMOUNT_AFTER_VAT AS TOTALAMOUNT,    RVPAY.MEDIUM_AMOUNT AS PAY_AMOUNT,    SOM.MATERIALNAME AS MATERIAL_NAME,    (      SELECT        SUM(RVPAY_SUB.MEDIUM_AMOUNT)      FROM        view_ar_rv_header RV_SUB        LEFT JOIN rvrvpaymentitem RVPAY_SUB ON RV_SUB.ID = RVPAY_SUB.RVID      WHERE RV_SUB.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND        AR.TXNO = RV_SUB.FLOW_REFDOCNO        AND RV.TXNO >= RV_SUB.TXNO    ) AS CUMULATIVE,    (      SO.NETAMOUNT_AFTER_VAT - (        SELECT          SUM(RVPAY_SUB.MEDIUM_AMOUNT)        FROM          view_ar_rv_header RV_SUB          LEFT JOIN rvrvpaymentitem RVPAY_SUB ON RV_SUB.ID = RVPAY_SUB.RVID        WHERE RV_SUB.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND          AR.TXNO = RV_SUB.FLOW_REFDOCNO          AND RV.TXNO >= RV_SUB.TXNO      )    ) AS BALANCE  FROM    view_sd_so_header SO    LEFT JOIN view_sd_so_materail SOM ON SO.SALEORDERID = SOM.SALEORDERID    LEFT JOIN view_ar_ar_header AR ON SO.TXNO = AR.FLOW_REFDOCNO    LEFT JOIN view_ar_rv_header RV ON AR.TXNO = RV.FLOW_REFDOCNO    LEFT JOIN rvrvpaymentitem RVPAY ON RV.ID = RVPAY.RVID  WHERE    TRUE    AND $P!{ExternalWhereClause} and SO.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND SO.TXTYPE IN ('SO')    AND SO.MOVEMENTTYPECODE IN ('SO-17')    AND SO.STATUS NOT IN ('cancel', '', 'draft')  GROUP BY    RV.TXNO;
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

## POSG/504-1/filter_pos_inbound_listing.jsp — POSG504-1 ข้อมูลลูกค้าออมทอง (แบบทั้งหมด)

- เมนู: POSG504-1 ข้อมูลลูกค้าออมทอง (แบบทั้งหมด)
- ไฟล์ filter: `reportdefault/POSG/504-1/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `sort_order1`, `usermenuid`

#### `reportdefault/POSG/504-1/POSG504-1.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"ข้อมูลลูกค้าออมทอง"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: code, name, phone, taxid, address, city, zipcode, country, savings, withdraw, txno, outletcode, outletname, salepersoncode, salepersonname, begindate
- variables (สูตรรวม/คำนวณ): `No` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG504-1)

- REPORTCODE: `POSG504-1`
- REPORTNAME: `POSG504-1`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `begindate,code,name,phone,taxid,address,city,zipcode,country,outletcode,outletname,salepersoncode,salepersonname,savings,withdraw`
- HEADERCAPTION: `วันที่สมัครลูกค้า,รหัสลูกค้า, ชื่อลูกค้า,เบอร์โทร,เลขเสียภาษี,ที่อยู่,จังหวัด,รหัสไปรษณี,ประเทศ,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานขาย,ชื่อพนักงานขาย,น้ำหนักทอง (+) กรัม,น้ำหนักทอง (-) กรัม`
- backup_reportname
: ` `

```sql
SELECT    partner.CODE,    partner.NAME,    partner.phone,    partner.taxid,    partner.address,    partner.city,    partner.zipcode,    partner.country,    sum(round(IF(gold.movementtypecode = 'GS-01', s.weight, 0.00), 5)) - sum(round(IF(gold.movementtypecode = 'GS-02', s.weight, 0.00), 5)) AS savings,    sum(round(IF(gold.movementtypecode = 'GS-02', s.weight, 0.00), 5)) AS withdraw,    gold.txno,    posob.outletcode,    posob.outletname,    posob.salepersoncode,    posob.salepersonname,    partner.begindate  FROM    businesspartnerbusinesspartner AS partner    LEFT JOIN posoutbounddeliveryposoutbounddelivery posob ON posob.businesspartnerid = partner.id    LEFT JOIN goldsavinggoldsaving gold ON gold.flow_refdocno = posob.txno    LEFT JOIN goldsavinggoldsavinggoldsavingitem AS s ON s.goldsavingid = gold.id  WHERE    businesspartnertypecode = 'SA1-30'    AND $P!{ExternalWhereClause} and posob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND usagestatus = 'release'  GROUP BY    partner.CODE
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

## POSG/504/filter_pos_inbound_listing.jsp — POSG504 สรุปลูกค้าออมทอง

- เมนู: POSG504 สรุปลูกค้าออมทอง
- ไฟล์ filter: `reportdefault/POSG/504/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/504/POSG504.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: vat_businesspartnercode, vat_businesspartnername, txtype, vatmat, materialcode, materialname, total_gold, bar965, gold965, test_bar965, bar99, gs_gold965, gs_gold99, a_bar965, a_gold965, a_test_bar965, a_bar99, a_gs_gold965, a_gs_gold99
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `bar965` Sum = ``; `gold965` Sum = ``; `test_bar965` Sum = ``; `bar99` Sum = ``; `gs_gold965` Sum = ``; `gs_gold99` Sum = ``; `a_bar965` Sum = ``; `a_gold965` Sum = ``; `a_test_bar965` Sum = ``; `a_bar99` Sum = ``; `a_gs_gold965` Sum = ``; `a_gs_gold99` Sum = ``; `total_gold` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG504)

- REPORTCODE: `POSG504`
- REPORTNAME: `POSG504`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `vat_businesspartnercode,vat_businesspartnername,materialcode,materialname,total_gold`
- HEADERCAPTION: `รหัสลูกค้า, ชื่อลูกค้า, รหัสสินค้า, ชื่อสินค้า, ยอดทองคงเหลือ (กรัม)`
- backup_reportname
: ` `

```sql
SELECT    vat_businesspartnercode,    vat_businesspartnername,    txtype,    concat(vat_businesspartnercode, materialcode) AS vatmat,    materialcode,    materialname,    sum(savings) - sum(withdraw) AS total_gold,    IF(materialcode = 'GS-01', b.gold, 0.00) AS bar965,    IF(materialcode = 'GS-02', b.gold, 0.00) AS gold965,    IF(materialcode = 'GS-03', b.gold, 0.00) AS test_bar965,    IF(materialcode = 'GS-20', b.gold, 0.00) AS bar99,    IF(materialcode = 'GS-04-001', b.gold, 0.00) AS gs_gold965,    IF(materialcode = 'GS-05-001', b.gold, 0.00) AS gs_gold99,    IF(materialcode = 'GS-01', 1, 0.00) AS a_bar965,    IF(materialcode = 'GS-02', 1, 0.00) AS a_gold965,    IF(materialcode = 'GS-03', 1, 0.00) AS a_test_bar965,    IF(materialcode = 'GS-20', 1, 0.00) AS a_bar99,    IF(materialcode = 'GS-04-001', 1, 0.00) AS a_gs_gold965,    IF(materialcode = 'GS-05-001', 1, 0.00) AS a_gs_gold99  FROM    (      SELECT        a.STATUS,        a.txdate,        a.txtype,        a.vat_businesspartnercode,        a.vat_businesspartnername,        b.movementtypecode,        b.movementtypename,        c.materialid,        c.materialcode,        c.materialname,        IF(b.movementtypecode = 'GS-01', c.weight, 0.00) AS savings,        IF(b.movementtypecode = 'GS-02', c.weight, 0.00) AS withdraw      FROM        posoutbounddeliveryposoutbounddelivery a        LEFT JOIN goldsavinggoldsaving b ON b.flow_refdocno = a.txno        LEFT JOIN goldsavinggoldsavinggoldsavingitem c ON c.goldsavingid = b.id      WHERE        TRUE        AND b.movementtypecode IN ('GS-01', 'GS-02')        AND a.STATUS NOT IN ('cancel', '', 'draft')        AND a.txtype = 'POSOB'        AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.createtime      ORDER BY        a.vat_businesspartnercode,        c.materialid,        a.createtime    ) AS a    INNER JOIN (      SELECT        materialcode AS matcode,        sum(savings) - sum(withdraw) AS gold      FROM        (          SELECT            a.vat_businesspartnercode,            c.materialid,            c.materialcode,            IF(b.movementtypecode = 'GS-01', c.weight, 0.00) AS savings,            IF(b.movementtypecode = 'GS-02', c.weight, 0.00) AS withdraw          FROM            posoutbounddeliveryposoutbounddelivery a            LEFT JOIN goldsavinggoldsaving b ON b.flow_refdocno = a.txno            LEFT JOIN goldsavinggoldsavinggoldsavingitem c ON c.goldsavingid = b.id          WHERE            TRUE            AND b.movementtypecode IN ('GS-01', 'GS-02')            AND a.STATUS NOT IN ('cancel', '', 'draft')            AND a.txtype = 'POSOB'            AND $P!{ExternalWhereClause} and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          ORDER BY            a.vat_businesspartnercode,            c.materialid,            a.createtime        ) AS u      GROUP BY        matcode    ) AS b ON b.matcode = a.materialcode  GROUP BY    vat_businesspartnercode,    materialid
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

## POSG/505/filter_pos_inbound_listing.jsp — POSG505 สรุปลูกค้าออมทองพิเศษ

- เมนู: POSG505 สรุปลูกค้าออมทองพิเศษ
- ไฟล์ filter: `reportdefault/POSG/505/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/505/POSG505.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_customer` String = `""`; `report_by` ; `report_by` 
- fields: payer_businesspartnercode, payer_businesspartnername, amount
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `amount` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG505)

- REPORTCODE: `POSG505`
- REPORTNAME: `POSG505`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `payer_businesspartnercode,payer_businesspartnername,amount`
- HEADERCAPTION: `รหัสลูกค้า, ชื่อลูกค้า, ยอดเงินคงเหลือ (บาท)`
- backup_reportname
: ` `

```sql
select a.payer_businesspartnercode, a.payer_businesspartnername  ,a.pay_amount - ifnull(b.amount, 0.00) - ifnull(c.pay_amount,0.00) as amount  from ( select a.payer_businesspartnercode, a.payer_businesspartnername, sum(a.pay_amount) as pay_amount from rvrv a where a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND a.status<>'cancel' and a.internal_refdocno = 'rv_specialfrugal' group by a.payer_businesspartnerid order by a.payer_businesspartnercode ) a left join ( select vat_businesspartnercode, vat_businesspartnername, sum(amount) as amount from ( select a.vat_businesspartnercode, a.vat_businesspartnername, b.receivemethodcode, b.amount from posoutbounddeliveryposoutbounddelivery a inner join posoutbounddeliveryposoutbounddeliverypaymentitem b on b.posoutbounddeliveryid = a.id and b.receivemethodcode = 'GOLDSAVINGS' where a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND true and a.movementtypecode = 'POS-OB-SGW' and a.status not in ('cancel', '', 'draft') and a.txtype in ('POSOB') order by a.vat_businesspartnercode ) as u group by vat_businesspartnercode ) b   on b.vat_businesspartnercode = a.payer_businesspartnercode  left join (                  select a.payee_businesspartnercode,                  a.payee_businesspartnername,                  sum(b.medium_amount) as pay_amount                  from pvpv a                  inner join pvpvpaymentitem b on b.pvid = a.id                  where true and a.movementtypecode = 'PV-24' and a.txtype = 'PV'                  group by a.payee_businesspartnerid                  order by a.payee_businesspartnercode ) c on c.payee_businesspartnercode = a.payer_businesspartnercode  left join businesspartnerbusinesspartner bu on bu.code = a.payer_businesspartnercode  where true and bu.customertypecode = 'SCT100'  and $P!{ExternalWhereClause}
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

## POSG/600/filter_super_report.jsp — POSG600 รายการรายรับ - จ่ายประจำวัน

- เมนู: POSG600 รายการรายรับ - จ่ายประจำวัน
- ไฟล์ filter: `reportdefault/POSG/600/filter_super_report.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/600/summary.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `txdate` Date; `sumcash_pay` Double; `sumcash_rec` Double; `sumamount_pay` Double; `sumamount_rec` Double; `sumtransfer_pay` Double; `sumother_pay` Double; `sumtransfer_rec` Double; `sumother_rec` Double; `sumcreditcard_rec` Double; `bill` Integer; `outletcode` String; `BUSINESSENTITYID` String = `""`; `sumcash_pay` ; `outletcode` ; `txdate` ; `sumcash_rec` 
- fields: txno, REVENUE, EXPENSE

#### `reportdefault/POSG/600/summary_all.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `txdate` Date; `sumcash_pay` Double; `sumcash_rec` Double; `sumamount_pay` Double; `sumamount_rec` Double; `sumtransfer_pay` Double; `sumother_pay` Double; `sumtransfer_rec` Double; `sumother_rec` Double; `sumcreditcard_rec` Double; `bill` Integer; `outletcode` String; `BUSINESSENTITYID` String = `""`
- fields: id, pos_shift_time, branch, outlet, capital_cash, dayend_txno, modified, saledate

#### `reportdefault/POSG/600/super_report.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` ; `sumtransfer_pay` ; `sumcreditcard_rec` ; `bill` ; `sumamount_rec` ; `sumother_rec` ; `sumcash_pay` ; `outletcode` ; `sumamount_pay` ; `sumtransfer_rec` ; `txdate` ; `sumother_pay` ; `sumcash_rec` 
- fields: orderno_display, display, txdate, ref, refdocno, outletcode, outletname, txno_rec, movementtypename_rec, txno_pay, movementtypename_pay, amount_rec, cash_rec, transfer_rec, creditcard_rec, amount_pay, cash_pay, transfer_pay, creditcard_pay
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `amount_rec` Sum/Group = ``; `amount_pay` Sum/Group = ``; `cash_rec` Sum/Group = ``; `transfer_rec` Sum/Group = ``; `creditcard_rec` Sum/Group = ``; `other_rec` Sum/Group = ``; `cash_pay` Sum/Group = ``; `transfer_pay` Sum/Group = ``; `other_pay` Sum/Group = ``; `amount_rec_1` Sum/Group = ``; `amount_pay_1` Sum/Group = ``; `cash_rec_1` Sum/Group = ``; `transfer_rec_1` Sum/Group = ``; `creditcard_rec_1` Sum/Group = ``; `other_rec_1` Sum/Group = ``; `cash_pay_1` Sum/Group = ``; `transfer_pay_1` Sum/Group = ``; `other_pay_1` Sum/Group = ``; `amount_pay_1_1` Sum/Group = ``; `amount_rec_1_1` Sum/Group = ``; `cash_rec_1_1` Sum/Group = ``; `transfer_rec_1_1` Sum/Group = ``; `creditcard_rec_1_1` Sum/Group = ``; `other_rec_1_1` Sum/Group = ``; `cash_pay_1_1` Sum/Group = ``; `transfer_pay_1_1` Sum/Group = ``; `other_pay_1_1` Sum/Group = ``; `sumamount_pay` Sum = ``; `sumamount_rec` Sum = ``; `sumcash_rec` Sum = ``; `sumtransfer_rec` Sum = ``; `sumcreditcard_rec` Sum = ``; `sumother_rec` Sum = ``; `sumcash_pay` Sum = ``; `sumtransfer_pay` Sum = ``; `sumother_pay` Sum = ``; `count_bill` Count/Group = ``; `count_bill_1` Count/Group = ``; `count_bill_1_2` Count = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG600)

- REPORTCODE: `POSG600`
- REPORTNAME: `POSG600`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletname,display,txdate,refdocno,txno_rec,txno_pay,amount_rec,amount_pay,cash_rec,transfer_rec,creditcard_rec,other_rec,cash_pay,transfer_pay,other_pay`
- HEADERCAPTION: `จุดขาย,เมนู,วันที่เอกสาร,เลขที่อ้างอิง,เลขที่บิลรับ,เลขที่บิลจ่าย,สุทธิรับ,สุทธิจ่าย,รับเงินสด,รับเงินโอน,รับบัตรเครดิต,รับอื่นๆ,จ่ายเงินสด,จ่ายเงินโอน,จ่ายอื่นๆ`
- backup_reportname
: ` `

```sql
SELECT    ifnull(map.orderno, 30) AS orderno_display,    ifnull(display, IF(pos_variablegroupsave = '', IF(movementtypename_rec = '', movementtypename_pay, movementtypename_rec), pos_variablegroupsave)) AS display,    txdate,    ref,    refdocno,    outletcode,    outletname,    txno_rec,    movementtypename_rec,    txno_pay,    movementtypename_pay,    amount_rec,    cash_rec,    transfer_rec,    creditcard_rec,    amount_rec - (cash_rec + transfer_rec + creditcard_rec) AS other_rec,    amount_pay,    cash_pay,    transfer_pay,    amount_pay - (cash_pay + transfer_pay) AS other_pay  FROM    (      -- 1,12,13,15      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        pos_timestamp AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_pos_ob_header a        INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft', 'new')        AND (          a.txtype = 'POSOB'          AND pos_variablegroupsave IN ('pos_createposoutbound_gold', 'pos_createposoutbound_gold_retro')          OR (pos_variablegroupsave = 'pos_frugal_gold' AND a.movementtypecode = 'POS-OB-GS')          OR (pos_variablegroupsave = 'pos_withdraw_gold' AND a.movementtypecode = 'POS-OB-GW')          OR (pos_variablegroupsave = 'pos_special_withdraw_gold' AND a.movementtypecode = 'POS-OB-SGW')        )        AND c.CODE <> '000'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        txdate,        txno                 UNION ALL          -- 2      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay          FROM            view_pos_ob_header a            INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_product', 'pos_change_product_other')            AND a.txtype = 'POSOB'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno                         UNION            SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            '' AS txno_rec,            '' AS movementtypename_rec,            a.txno AS txno_pay,            a.movementtypename AS movementtypename_pay,            0 AS amount_rec,            0 AS cash_rec,            0 AS transfer_rec,            0 AS creditcard_rec,            sum(b.medium_amount) AS amount_pay,            sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,            sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,            sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay          FROM            view_pos_ob_header a            INNER JOIN posoutbounddeliveryposoutbounddeliveryreturnpaymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_product', 'pos_change_product_other')            AND a.txtype = 'POSOB5'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL          -- ---------        -- 3      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txdate,            a.txtype,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay          FROM            view_pos_ob_header a            INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_old_new')            AND a.txtype = 'POSOB'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno                         UNION            SELECT            a.pos_variablegroupsave,            a.txdate,            a.txtype,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            '' AS txno_rec,            '' AS movementtypename_rec,            a.txno AS txno_pay,            a.movementtypename AS movementtypename_pay,            0 AS amount_rec,            0 AS cash_rec,            0 AS transfer_rec,            0 AS creditcard_rec,            sum(b.medium_amount) AS amount_pay,            sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,            sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,            sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay          FROM            view_pos_ib_header a            INNER JOIN view_pos_ib_payment b ON a.id = b.posinbounddeliveryid            INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_old_new')            AND a.txtype = 'POSIB'            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL          -- --------        -- 4,7,9      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        outletname,        '' AS txno_rec,        '' AS movementtypename_rec,        a.txno AS txno_pay,        a.movementtypename AS movementtypename_pay,        0 AS amount_rec,        0 AS cash_rec,        0 AS transfer_rec,        0 AS creditcard_rec,        sum(b.medium_amount) AS amount_pay,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay      FROM        view_pos_ib_header a        INNER JOIN view_pos_ib_payment b ON a.id = b.posinbounddeliveryid        INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft')        AND a.txtype = 'POSIB'        AND (          pos_variablegroupsave IN ('pos_createposinbound', 'pos_createposinbound_gold_retro', 'pos_withdraw_gold')          OR (pos_variablegroupsave IN ('pos_pawn_gold') AND a.movementtypecode = 'POS-IB-02')          OR (pos_variablegroupsave IN ('pos_increase_pawn') AND a.movementtypecode = 'POS-IB-06')        )        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno           UNION ALL        -- --------        -- 8      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        outletname,        a.txno AS txno_rec,        '' AS movementtypename_rec,        '' AS txno_pay,        a.movementtypename AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_pos_ib_header a        INNER JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft')        AND a.txtype = 'POSIB'        AND (pos_variablegroupsave IN ('pos_decrease_pawn') AND a.movementtypecode = 'POS-IB-07')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL        -- --------        -- 10      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        outletcode,        outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        posinbounddeliveryupdateposinbounddeliveryupdate a        INNER JOIN posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem b ON a.id = b.posinbounddeliveryupdateid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        pos_variablegroupsave IN ('pos_renew_contract', 'pos_contract_extend_pawn')        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        txno                 UNION ALL        -- ---------        -- 11      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            a.pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay          FROM            view_pos_ib_header a            LEFT JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid            LEFT JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_contract_close_pawn')            AND a.txtype = 'POSIB5'            AND a.movementtypecode = 'POS-IB-05'            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno             UNION          SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            a.pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay          FROM            posinbounddeliveryupdateposinbounddeliveryupdate a            INNER JOIN posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem b ON a.id = b.posinbounddeliveryupdateid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_contract_close_pawn')            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL        -- ---------        -- 5      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_sd_so_header a        INNER JOIN view_sd_so_receiveitem b ON a.saleorderid = b.saleorderid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.txtype = 'SO'        AND a.movementtypecode IN ('SO-10')        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno UNION ALL        -- --------        -- 6      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.txno AS ref,        a.refdocno,        outletcode,        outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount - IF(b.remark = 'Y', b.amount, 0)) AS amount_rec,        sum(          IF(c.IS_CASH = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_CASH = 'Y', b.amount, 0), 0)        ) AS cash_rec,        sum(          IF(c.IS_TRANSFER = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_TRANSFER = 'Y', b.amount, 0), 0)        ) AS transfer_rec,        sum(          IF(c.IS_CREDITCARD = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_CREDITCARD = 'Y', b.amount, 0), 0)        ) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_sd_ob_header a        INNER JOIN outbounddeliveryoutbounddeliverypaymentitem b ON a.id = b.outbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.txtype = 'OB'        AND a.movementtypecode = 'OB-17'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL        -- --------        -- 14      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.txno AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.medium_amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_ar_rv_header a        INNER JOIN rvrvpaymentitem b ON a.id = b.rvid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.movementtypecode = 'RV-24'        AND a.txtype = 'RV'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txdate,        a.txno                 UNION ALL        -- --------        -- 16      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        txno AS ref,        a.refdocno,        a.outletcode,        a.outletname,        '' AS txno_rec,        '' AS movementtypename_rec,        a.txno AS txno_pay,        a.movementtypename AS movementtypename_pay,        0 AS amount_rec,        0 AS cash_rec,        0 AS transfer_rec,        0 AS creditcard_rec,        sum(b.medium_amount) AS amount_pay,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay      FROM        view_pv_pv_header a        INNER JOIN pvpvpaymentitem b ON a.id = b.pvid        INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id      WHERE        movementtypecode = 'PV-24'        AND a.txtype = 'PV'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txdate,        a.txno                 UNION ALL        -- ---------        -- 19      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.MEDIUM_AMOUNT) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.MEDIUM_AMOUNT, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.MEDIUM_AMOUNT, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.MEDIUM_AMOUNT, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay      FROM        view_sd_so_header a        INNER JOIN view_ar_ar_header ar ON a.txno = ar.flow_refdocno        INNER JOIN view_ar_rv_header rv ON ar.txno = rv.flow_refdocno        INNER JOIN rvrvpaymentitem b ON rv.id = b.rvid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        TRUE        AND a.txtype = 'SO'        AND a.movementtypecode IN ('SO-17')        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno    ) AS a    LEFT JOIN pos_wfdisplaymap map ON map.  VALUE    = a.pos_variablegroupsave    AND map.doctype = a.txtype  ORDER BY    outletcode,    orderno_display,    pos_variablegroupsave,    txdate,    ref,    txno_pay,    txno_rec;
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

## POSG/601/filter_super_report.jsp — POSG601 รายงาน Cashflow ประจำวัน

- เมนู: POSG601 รายงาน Cashflow ประจำวัน
- ไฟล์ filter: `reportdefault/POSG/601/filter_super_report.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/601/beginning_day.jrxml`

- parameters: `txdate` String; `outletcode` String; `ExternalWhereClause` String; `BUSINESSENTITYID` String = `""`
- fields: bill, outletcode, outletname, capital_cash, total_cash, total_creditcard, total_transfer
- variables (สูตรรวม/คำนวณ): `No` Count = ``

#### `reportdefault/POSG/601/super_report.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `fromTxdate` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `ExternalWhereClause` ; `outletcode` ; `txdate` ; `BUSINESSENTITYID` ; `ExternalWhereClause` ; `outletcode` ; `BUSINESSENTITYID` ; `ExternalWhereClause` ; `outletcode` ; `report_by` ; `report_by` 
- fields: type, txdate, outletcode, outletname, amount_rec, amount_pay, cash_rec, transfer_rec, creditcard_rec, other_rec, cash_pay, transfer_pay, other_pay, capital_cash
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `amount_rec` Sum/Group = ``; `amount_pay` Sum/Group = ``; `cash` Sum/Group = ``; `transfer` Sum/Group = ``; `creditcard` Sum/Group = ``; `other` Sum/Group = ``

#### `reportdefault/POSG/601/super_report_pay.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `outletcode` String; `BUSINESSENTITYID` String = `""`
- fields: orderno_display, display, txdate, outletcode, outletname, txno_pay, movementtypename_pay, amount_pay, cash_pay, transfer_pay, creditcard_pay
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `bill` Sum/Group = ``; `amount` Sum/Group = ``; `cash` Sum/Group = ``; `transfer` Sum/Group = ``

#### `reportdefault/POSG/601/super_report_rec.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `outletcode` String; `BUSINESSENTITYID` String = `""`
- fields: orderno_display, display, txdate, outletcode, outletname, txno_rec, movementtypename_rec, amount_rec, cash_rec, transfer_rec, creditcard_rec
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `bill` Sum/Group = ``; `amount` Sum/Group = ``; `cash` Sum/Group = ``; `transfer` Sum/Group = ``; `creditcard_rec` Sum/Group = ``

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

## POSG/602/filter_super_report.jsp — POSG602 สรุปยอดรายรับ-จ่ายประจำวัน

- เมนู: POSG602 สรุปยอดรายรับ-จ่ายประจำวัน
- ไฟล์ filter: `reportdefault/POSG/602/filter_super_report.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `method`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/602/summary.jrxml`

- parameters: `filter_saleoutlet` String = `"%"`; `txno` String; `filter_as_of` String = `"01-01-2013"`; `txdate` Date; `sumcash_pay` Double; `sumcash_rec` Double; `amount_pay` Double; `amount_rec` Double; `outletcode` String; `transfer_pay` Double; `transfer_rec` Double; `BUSINESSENTITYID` String = `""`; `sumcash_pay` ; `outletcode` ; `txdate` ; `sumcash_rec` 
- fields: txno

#### `reportdefault/POSG/602/summary_all.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `txdate` Date; `sumcash_pay` Double; `sumcash_rec` Double; `sumamount_pay` Double; `sumamount_rec` Double; `sumtransfer_pay` Double; `sumother_pay` Double; `sumtransfer_rec` Double; `sumother_rec` Double; `sumcreditcard_rec` Double; `bill` Integer; `outletcode` String; `BUSINESSENTITYID` String = `""`
- fields: id, pos_shift_time, branch, outlet, capital_cash, dayend_txno, modified, saledate

#### `reportdefault/POSG/602/super_report.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String; `filter_as_of` String = `"01-01-2013"`; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` ; `transfer_pay` ; `amount_pay` ; `sumcash_pay` ; `outletcode` ; `txdate` ; `amount_rec` ; `transfer_rec` ; `sumcash_rec` 
- fields: orderno_display, display, txdate, ref, refdocno, outletcode, outletname, txno_rec, movementtypename_rec, txno_pay, movementtypename_pay, amount_rec, cash_rec, transfer_rec, creditcard_rec, amount_pay, cash_pay, transfer_pay, creditcard_pay, rec_t, pay_t
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `amount_rec` Sum/Group = ``; `amount_pay` Sum/Group = ``; `sum_all` Sum/Group = ``; `cash_rec` Sum/Group = ``; `transfer_rec` Sum/Group = ``; `credit_rec` Sum/Group = ``; `other_rec` Sum/Group = ``; `cash_pay` Sum/Group = ``; `transfer_pay` Sum/Group = ``; `other_pay` Sum/Group = ``; `amount_rec_1` Sum = ``; `amount_pay_1` Sum = ``; `sum_all_1` Sum = ``; `cash_rec_1` Sum = ``; `transfer_rec_1` Sum = ``; `credit_rec_1` Sum = ``; `other_rec_1` Sum = ``; `cash_pay_1` Sum = ``; `transfer_pay_1` Sum = ``; `other_pay_1` Sum = ``; `ref` DistinctCount/Group = ``; `txno_rec` /Group = ``; `txno_pay` /Group = ``; `txno_pay_1` Sum = ``; `txno_pay_2` Highest/Group = ``; `txno_pay_3` Highest = ``; `txno_pay_2_1` Highest/Group = ``; `txno_rec_1` Sum/Group = ``; `txno_rec_2` Sum = ``; `txno_rec_3` DistinctCount/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG602)

- REPORTCODE: `POSG602`
- REPORTNAME: `POSG602`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletname,display,rec,pay,amount_rec,amount_pay,amount,cash_rec,transfer_rec,creditcard_rec,other_rec,cash_pay,transfer_pay,other_pay`
- HEADERCAPTION: `จุดขาย,เมนุ,จำนวนรายการรับเงิน,จำนวนรายการจ่ายเงิน,ยอดสุทธิรับ,ยอดสุทธิจ่าย,รับ-จ่าย,รับเงินสด,รับเงินโอน,รับบัตรเครดิต,รับอื่นๆ,จ่ายเงินสด,จ่ายเงินโอน,จ่ายอื่นๆ`
- backup_reportname
: ` `

```sql
SELECT    ifnull(map.orderno, 30) AS orderno_display,    ifnull(display, IF(pos_variablegroupsave = '', IF(movementtypename_rec = '', movementtypename_pay, movementtypename_rec), pos_variablegroupsave)) AS display,    outletcode,    outletname,    sum(amount_rec) AS amount_rec,    sum(amount_pay) AS amount_pay,    sum(amount_rec) - sum(amount_pay) AS amount,    sum(cash_rec) AS cash_rec,    sum(transfer_rec) AS transfer_rec,    sum(creditcard_rec) AS creditcard_rec,    sum(amount_rec) - (sum(cash_rec) + sum(transfer_rec) + sum(creditcard_rec)) AS other_rec,    sum(cash_pay) AS cash_pay,    sum(transfer_pay) AS transfer_pay,    sum(amount_pay) - (sum(cash_pay) + sum(transfer_pay)) AS other_pay,    sum(rec) + ifnull(receive, 0) AS rec,    sum(pay) + ifnull(payment, 0) AS pay  FROM    (      -- 1,12,13,15      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        pos_timestamp AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        1 AS rec,        0 AS pay      FROM        view_pos_ob_header a        INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft', 'new')        AND (          a.txtype = 'POSOB'          AND pos_variablegroupsave IN ('pos_createposoutbound_gold', 'pos_createposoutbound_gold_retro')          OR (pos_variablegroupsave = 'pos_frugal_gold' AND a.movementtypecode = 'POS-OB-GS')          OR (pos_variablegroupsave = 'pos_withdraw_gold' AND a.movementtypecode = 'POS-OB-GW')          OR (pos_variablegroupsave = 'pos_special_withdraw_gold' AND a.movementtypecode = 'POS-OB-SGW')        )        AND c.CODE <> '000'        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        txdate,        txno                 UNION ALL          -- 2      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay,        rec,        pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay,            1 AS rec,            0 AS pay          FROM            view_pos_ob_header a            INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_product', 'pos_change_product_other')            AND a.txtype = 'POSOB'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno                         UNION            SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            '' AS txno_rec,            '' AS movementtypename_rec,            a.txno AS txno_pay,            a.movementtypename AS movementtypename_pay,            0 AS amount_rec,            0 AS cash_rec,            0 AS transfer_rec,            0 AS creditcard_rec,            sum(b.medium_amount) AS amount_pay,            sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,            sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,            sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay,            0 AS rec,            1 AS pay          FROM            view_pos_ob_header a            INNER JOIN posoutbounddeliveryposoutbounddeliveryreturnpaymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_product', 'pos_change_product_other')            AND a.txtype = 'POSOB5'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL          -- ---------        -- 3      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay,        rec,        pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txdate,            a.txtype,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay,            1 AS rec,            0 AS pay          FROM            view_pos_ob_header a            INNER JOIN view_pos_ob_paymentitem b ON a.id = b.posoutbounddeliveryid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_old_new')            AND a.txtype = 'POSOB'            AND a.STATUS NOT IN ('', 'cancel', 'draft', 'new')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno                         UNION            SELECT            a.pos_variablegroupsave,            a.txdate,            a.txtype,            pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            '' AS txno_rec,            '' AS movementtypename_rec,            a.txno AS txno_pay,            a.movementtypename AS movementtypename_pay,            0 AS amount_rec,            0 AS cash_rec,            0 AS transfer_rec,            0 AS creditcard_rec,            sum(b.medium_amount) AS amount_pay,            sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,            sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,            sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay,            0 AS rec,            1 AS pay          FROM            view_pos_ib_header a            INNER JOIN view_pos_ib_payment b ON a.id = b.posinbounddeliveryid            INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_change_old_new')            AND a.txtype = 'POSIB'            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL          -- --------        -- 4,7,9      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        outletname,        '' AS txno_rec,        '' AS movementtypename_rec,        a.txno AS txno_pay,        a.movementtypename AS movementtypename_pay,        0 AS amount_rec,        0 AS cash_rec,        0 AS transfer_rec,        0 AS creditcard_rec,        sum(b.medium_amount) AS amount_pay,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay,        0 AS rec,        0 AS pay      FROM        view_pos_ib_header a        INNER JOIN view_pos_ib_payment b ON a.id = b.posinbounddeliveryid        INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft')        AND a.txtype = 'POSIB'        AND (          pos_variablegroupsave IN ('pos_createposinbound')          OR (pos_variablegroupsave IN ('pos_pawn_gold') AND a.movementtypecode = 'POS-IB-02')          OR (pos_variablegroupsave IN ('pos_increase_pawn') AND a.movementtypecode = 'POS-IB-06')        )        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL          -- --------        -- 8      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        outletname,        a.txno AS txno_rec,        '' AS movementtypename_rec,        '' AS txno_pay,        a.movementtypename AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        0 AS rec,        0 AS pay      FROM        view_pos_ib_header a        INNER JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.STATUS NOT IN ('', 'cancel', 'draft')        AND a.txtype = 'POSIB'        AND (pos_variablegroupsave IN ('pos_decrease_pawn') AND a.movementtypecode = 'POS-IB-07')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL          -- --------        -- 10      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        outletcode,        outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        1 AS rec,        0 AS pay      FROM        posinbounddeliveryupdateposinbounddeliveryupdate a        INNER JOIN posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem b ON a.id = b.posinbounddeliveryupdateid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        pos_variablegroupsave IN ('pos_renew_contract', 'pos_contract_extend_pawn')        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        txno                 UNION ALL          -- ---------        -- 11      SELECT        pos_variablegroupsave,        txtype,        txdate,        ref,        refdocno,        outletcode,        outletname,        txno_rec,        movementtypename_rec,        txno_pay,        movementtypename_pay,        amount_rec,        cash_rec,        transfer_rec,        creditcard_rec,        amount_pay,        cash_pay,        transfer_pay,        creditcard_pay,        rec,        pay      FROM        (          SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            a.pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay,            0 AS rec,            0 AS pay          FROM            view_pos_ib_header a            LEFT JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid            LEFT JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_contract_close_pawn')            AND a.txtype = 'POSIB5'            AND a.movementtypecode = 'POS-IB-05'            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno                         UNION            SELECT            a.pos_variablegroupsave,            a.txtype,            a.txdate,            a.pos_timestamp AS ref,            a.refdocno,            outletcode,            outletname,            a.txno AS txno_rec,            a.movementtypename AS movementtypename_rec,            '' AS txno_pay,            '' AS movementtypename_pay,            sum(b.amount) AS amount_rec,            sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,            sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,            sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,            0 AS amount_pay,            0 AS cash_pay,            0 AS transfer_pay,            0 AS creditcard_pay,            0 AS rec,            0 AS pay          FROM            posinbounddeliveryupdateposinbounddeliveryupdate a            INNER JOIN posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem b ON a.id = b.posinbounddeliveryupdateid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            pos_variablegroupsave IN ('pos_contract_close_pawn')            AND a.STATUS NOT IN ('', 'cancel', 'draft')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            txno        ) AS t                 UNION ALL          -- ---------        -- 5      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.pos_timestamp AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        1 AS rec,        0 AS pay      FROM        view_sd_so_header a        INNER JOIN saleordersaleorderreceiveitem b ON a.saleorderid = b.saleorderid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.txtype = 'SO'        AND a.movementtypecode = 'SO-10'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL          -- --------        -- 6      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.txno AS ref,        a.refdocno,        outletcode,        outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.amount - IF(b.remark = 'Y', b.amount, 0)) AS amount_rec,        sum(          IF(c.IS_CASH = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_CASH = 'Y', b.amount, 0), 0)        ) AS cash_rec,        sum(          IF(c.IS_TRANSFER = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_TRANSFER = 'Y', b.amount, 0), 0)        ) AS transfer_rec,        sum(          IF(c.IS_CREDITCARD = 'Y', b.amount, 0) -          IF(b.remark = 'Y', IF(c.IS_CREDITCARD = 'Y', b.amount, 0), 0)        ) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        1 AS rec,        0 AS pay      FROM        view_sd_ob_header a        INNER JOIN outbounddeliveryoutbounddeliverypaymentitem b ON a.id = b.outbounddeliveryid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.txtype = 'OB'        AND a.movementtypecode = 'OB-17'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txno                 UNION ALL          -- --------        -- 14      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        a.txno AS ref,        a.refdocno,        a.outletcode,        a.outletname,        a.txno AS txno_rec,        a.movementtypename AS movementtypename_rec,        '' AS txno_pay,        '' AS movementtypename_pay,        sum(b.medium_amount) AS amount_rec,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_rec,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_rec,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_rec,        0 AS amount_pay,        0 AS cash_pay,        0 AS transfer_pay,        0 AS creditcard_pay,        1 AS rec,        0 AS pay      FROM        view_ar_rv_header a        INNER JOIN rvrvpaymentitem b ON a.id = b.rvid        INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id      WHERE        a.movementtypecode = 'RV-24'        AND a.txtype = 'RV'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txdate,        a.txno                 UNION ALL          -- --------        -- 16      SELECT        a.pos_variablegroupsave,        a.txtype,        a.txdate,        txno AS ref,        a.refdocno,        a.outletcode,        a.outletname,        '' AS txno_rec,        '' AS movementtypename_rec,        a.txno AS txno_pay,        a.movementtypename AS movementtypename_pay,        0 AS amount_rec,        0 AS cash_rec,        0 AS transfer_rec,        0 AS creditcard_rec,        sum(b.medium_amount) AS amount_pay,        sum(IF(c.IS_CASH = 'Y', b.medium_amount, 0)) AS cash_pay,        sum(IF(c.IS_TRANSFER = 'Y', b.medium_amount, 0)) AS transfer_pay,        sum(IF(c.IS_CREDITCARD = 'Y', b.medium_amount, 0)) AS creditcard_pay,        0 AS rec,        1 AS pay      FROM        view_pv_pv_header a        INNER JOIN pvpvpaymentitem b ON a.id = b.pvid        INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id      WHERE        movementtypecode = 'PV-24'        AND a.txtype = 'PV'        AND a.STATUS NOT IN ('', 'cancel', 'draft')        AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      GROUP BY        a.txdate,        a.txno    ) AS a    LEFT JOIN pos_wfdisplaymap map ON map.  VALUE    = a.pos_variablegroupsave    AND map.doctype = a.txtype    LEFT JOIN (      SELECT        groupsave,        txtype,        outletcode AS outlet,        sum(rec) AS receive,        sum(pay) AS payment      FROM        (          SELECT            a.pos_variablegroupsave AS groupsave,            a.txtype,            a.pos_timestamp AS ref,            a.outletcode,            outletname,            0 AS rec,            1 AS pay          FROM            view_pos_ib_header a            INNER JOIN view_pos_ib_payment b ON a.id = b.posinbounddeliveryid            INNER JOIN paymentmethodpaymentmethod c ON b.paymentmethodid = c.id          WHERE            a.STATUS NOT IN ('', 'cancel', 'draft')            AND a.txtype = 'POSIB'            AND (              pos_variablegroupsave IN ('pos_createposinbound')              OR (pos_variablegroupsave IN ('pos_pawn_gold') AND a.movementtypecode = 'POS-IB-02')              OR (pos_variablegroupsave IN ('pos_increase_pawn') AND a.movementtypecode = 'POS-IB-06')            )            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ref             UNION ALL          SELECT            a.pos_variablegroupsave AS groupsave,            a.txtype,            a.pos_timestamp AS ref,            a.outletcode,            outletname,            1 AS rec,            0 AS pay          FROM            view_pos_ib_header a            INNER JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid            INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id          WHERE            a.STATUS NOT IN ('', 'cancel', 'draft')            AND a.txtype = 'POSIB'            AND (pos_variablegroupsave IN ('pos_decrease_pawn') AND a.movementtypecode = 'POS-IB-07')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ref             UNION ALL          SELECT            pos_variablegroupsave AS groupsave,            txtype,            ref,            outletcode,            outletname,            rec,            pay          FROM            (              SELECT                a.pos_variablegroupsave,                a.txtype,                a.pos_timestamp AS ref,                outletcode,                outletname,                1 AS rec,                0 AS pay              FROM                view_pos_ib_header a                LEFT JOIN view_pos_ib_receive b ON a.id = b.posinbounddeliveryid                LEFT JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id              WHERE                pos_variablegroupsave IN ('pos_contract_close_pawn')                AND a.txtype = 'POSIB5'                AND a.movementtypecode = 'POS-IB-05'                AND a.STATUS NOT IN ('', 'cancel', 'draft')                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              GROUP BY                txno UNION              SELECT                a.pos_variablegroupsave,                a.txtype,                a.pos_timestamp AS ref,                outletcode,                outletname,                1 AS rec,                0 AS pay              FROM                posinbounddeliveryupdateposinbounddeliveryupdate a                INNER JOIN posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem b ON a.id = b.posinbounddeliveryupdateid                INNER JOIN receivemethodreceivemethod c ON b.receivemethodid = c.id              WHERE                pos_variablegroupsave IN ('pos_contract_close_pawn')                AND a.STATUS NOT IN ('', 'cancel', 'draft')                AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(a.outletcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)              GROUP BY                txno            ) AS t          GROUP BY            ref        ) AS a      GROUP BY        outlet,        groupsave    ) AS c ON c.outlet = a.outletcode    AND c.groupsave = a.pos_variablegroupsave  GROUP BY    outletcode,    orderno_display  ORDER BY    outletcode,    orderno_display,    pos_variablegroupsave,    txdate,    ref,    txno_pay,    txno_rec;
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

## POSG/700/filter_pos_outbound.jsp — POSG700 แบบฟอร์มต้นฉบับใบกำกับภาษีอย่างย่อ

- เมนู: POSG700 แบบฟอร์มต้นฉบับใบกำกับภาษีอย่างย่อ
- ไฟล์ filter: `reportdefault/POSG/700/filter_pos_outbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/700/form_headername_nameon_address.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/700/main_page_posob.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` 
- fields: id, materialtypecode, special_materialtype, special
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/700/page_posob.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `"a.txdate>='2026-01-01' and a.txdate<='2026-03-19' and a.outletcode in('00000','01','BR-01','OL-GoldA','OL-GoldB','WH-MAI')"`; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` 
- fields: id, txno, txdate
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/700/posob_gold.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `txno` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `createtime` ; `txno` ; `BUSINESSENTITYID` ; `createtime` ; `txno` ; `BUSINESSENTITYID` ; `txno` ; `BUSINESSENTITYID` ; `row` 
- fields: txno, txdate, salepersonname, createtime, comprae, special, stocktype, customercode, customername, gain_point, all_point, redeempoint, IS_CASH, IS_CREDITCARD, IS_TRANSFER, IS_GL, IS_OTHER, netamount_after_vat, NETAMOUNT_BEFORE_VAT, VAT_AMOUNT, round_pay, pay_amount, tax_id, item_netamount_after_vat, item_discount_amount, serialnumbername, quantity, discount_amount, posidcode, extra_discount_amount
- variables (สูตรรวม/คำนวณ): `total`  = ``; `sum_quantity` Sum = ``

#### `reportdefault/POSG/700/posob_sub_gold.jrxml`

- parameters: `txno` String; `BUSINESSENTITYID` String = `""`
- fields: materialid, materialcode, materialname, weight, order_unitname, price_per_unit, quantity, netamount_before_vat, amount, item_netamount_after_vat, item_discount_amount, serialnumbername, promotioncode, promotionname, detailorderno

#### `reportdefault/POSG/700/posob_sub_gold_companyprice.jrxml`

- parameters: `pvtxno` String = `"PV:1606-0019"`; `row` Integer = `new Integer(0)`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `row_display` Integer = `new Integer(0)`; `no` Integer; `txno` String; `page_count` Integer; `materialtypeid` Integer; `createtime` Timestamp; `valid_from` Timestamp; `BUSINESSENTITYID` String = `""`
- fields: txno, txdate, company_sellprice, company_redemption, association_sellprice, association_redemption_price, materialtypecode, materialtypename

#### `reportdefault/POSG/700/posob_sub_summary.jrxml`

- parameters: `pvtxno` String = `"PV:1606-0019"`; `row` Integer = `new Integer(0)`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `row_display` Integer = `new Integer(0)`; `no` Integer; `txno` String; `page_count` Integer; `BUSINESSENTITYID` String = `""`
- fields: m, extra, net, amount, vat_base_amount_include, vat_amount, id, vat_base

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

## POSG/701/filter_pos_inbound.jsp — POSG701 แบบฟอร์มเอกสารรับซื้อคืน

- เมนู: POSG701 แบบฟอร์มเอกสารรับซื้อคืน
- ไฟล์ filter: `reportdefault/POSG/701/filter_pos_inbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/701/form_headername_fr.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/701/main_page_posib.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` ; `page_count` ; `namespace` 
- fields: id, txno, page_count
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/701/page_posib.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `"a.txdate>='2026-01-01' and a.txdate<='2026-03-19' and a.outletcode in(select a.code from temp_empcode_outlet a where a.empcode = '_S000')"`; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` ; `page_count` ; `namespace` 
- fields: id, txno, txdate, txtype, namespace
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/701/posib.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `report_name` String; `UPLOAD_DIR` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row` 
- fields: txno, txtype, txdate, materialtypeid, vat_businesspartner_taxid, businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_country, vat_businesspartner_zipcode, vat_businesspartner_tel, materialgroupname, weight, materialcode, materialname, detailorderno, remark, taxid_expire_date, salepersoncode, qty, vat_amount, netamount, netamount_before_vat, address_NO, address_MOO, address_ROAD, address_SUBDISTRICT, address_DISTRICT, address_PROVINCE, address_POSTALCODE, taxid, model, branchname, COLUMN_35, branch_tel, salepersonname, refdocno, outletname, fileattach, createtime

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

## POSG/702/filter_pos_inbound.jsp — POSG702 แบบฟอร์มสัญญาขายฝาก (new)

- เมนู: POSG702 แบบฟอร์มสัญญาขายฝาก (new)
- ไฟล์ filter: `reportdefault/POSG/702/filter_pos_inbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `namespace`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/702/POSG702.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` ; `namespace` 
- fields: txno, txdate, outletcode
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/702/form_headername_fr.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/702/main_page_posib.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String = `"PIB-M02-WH-MAI-241122002"`; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `detailorderno` ; `report_name` ; `txno` ; `page_count` ; `namespace` 
- fields: id, txno, detailorderno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/702/posib.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `detailorderno` Integer; `namespace` String; `fileattach` String = `"material/DeleteItemFormAttachItem1557987418487/106552.jpg"`; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row` ; `BUSINESSENTITYID` ; `txno` ; `namespace` ; `page_count` 
- fields: txdate, materialtypeid, txno, vat_businesspartner_taxid, businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_country, vat_businesspartner_zipcode, vat_businesspartner_tel, type_of_product, sub_brand, delete_type, weight, materialcode, detailorderno, remark, materialname, description, salepersoncode, qty, vat_amount, netamount, netamount_before_vat, end_deposit_date, posib5_flow_refdocno, posib5_txno, posib5_createtime, posib5_txdate, taxid_expire_date, branchname, branch_tel, bp_branch, address_NO, address_MOO, address_ROAD, address_SUBDISTRICT, address_DISTRICT, address_PROVINCE, address_POSTALCODE, taxid, salepersonname, refdocno, fileattach, outletname, c_month, c_date, start_deposit_date, txtype, namespace
- variables (สูตรรวม/คำนวณ): `total`  = ``

#### `reportdefault/POSG/702/posib_sign.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `detailorderno` Integer; `namespace` String; `fileattach` String = `"material/DeleteItemFormAttachItem1557987418487/106552.jpg"`; `BUSINESSENTITYID` String = `""`
- fields: id, txno, txdate, refdocno, txtype, namespace
- variables (สูตรรวม/คำนวณ): `total`  = ``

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

## POSG/703/filter_pos_outbound.jsp — POSG703 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ไถ่ถอน)

- เมนู: POSG703 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ไถ่ถอน)
- ไฟล์ filter: `reportdefault/POSG/703/filter_pos_outbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/703/POSG703.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `"and txdate>='2024-01-01' and txdate<='2025-01-01' and outletcode in(select a.code from temp_empcode_outlet a where a.empcode = '_S000')"`; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `id` ; `report_name` ; `extra_field` ; `txtype` ; `txno` ; `external_refdocno` 
- fields: txno, txdate, txtype, external_refdocno, extra_field, id
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/703/form_headername_a5.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/703/main_page_posob_qr_report.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `txtype` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `ExternalWhereClause` ; `detailorderno` ; `report_name` ; `extra_field` ; `posiv_txno` ; `row_count` ; `txtype` ; `txno` ; `formname` ; `external_refdocno` ; `namespace` ; `page_count` 
- fields: detailorderno, id, txno, external_refdocno, extra_field, page_count
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/703/main_page_qr_report.jrxml`

- parameters: `page_count` Integer = `new Integer(2)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `extra_field` String; `external_refdocno` String; `txtype` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `report_name` ; `posiv_txno` ; `extra_field` ; `row_count` ; `txtype` ; `txno` ; `formname` ; `external_refdocno` ; `namespace` ; `page_count` ; `BUSINESSENTITYID` ; `report_name` ; `extra_field` ; `txtype` ; `row_count` ; `txno` ; `external_refdocno` ; `page_count` 
- fields: detailorderno, id
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/703/posob1_product_qr_report.jrxml`

- parameters: `txno` String; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `external_refdocno` String; `extra_field` String; `ib5_txno` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `extra_field` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `ExternalWhereClause` ; `no` ; `extra_field` ; `posiv_txno` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `namespace` ; `page_count` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` 
- fields: row_display, id
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/703/posob1_qr_report.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `extra_field` String; `external_refdocno` String; `txtype` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `page_count` ; `BUSINESSENTITYID` ; `posib_mat_amount` ; `netamount_after_vat` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `page_count` ; `BUSINESSENTITYID` ; `extra_field` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `internal_refdocno` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txtype, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, base, vat_amount, netamount_after_vat, decrease, quantity, remark, internal_refdocno, ib5_txno, posib_mat_amount

#### `reportdefault/POSG/703/posob_product_qr_report.jrxml`

- parameters: `txno` String; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer = `1`; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `external_refdocno` String; `extra_field` String; `ib5_txno` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `extra_field` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `ExternalWhereClause` ; `no` ; `extra_field` ; `posiv_txno` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `namespace` ; `page_count` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` ; `BUSINESSENTITYID` ; `row_display` ; `extra_field` ; `ib5_txno` ; `external_refdocno` 
- fields: row_display, id
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/703/posob_product_sub_qr_report.jrxml`

- parameters: `txno` String; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `row_display` Integer; `extra_field` String; `external_refdocno` String; `ib5_txno` String; `BUSINESSENTITYID` String = `""`
- fields: id, materialcode, materialname, weight, quantity, price_per_unit, amount
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/703/posob_qr_report.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `extra_field` String; `external_refdocno` String; `report_name` String; `txtype` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `extra_field` ; `row_count` ; `txno` ; `ib5_txno` ; `external_refdocno` ; `page_count` ; `BUSINESSENTITYID` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txtype, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, base, vat_amount, netamount_after_vat, decrease, quantity, remark, internal_refdocno, ib5_txno

#### `reportdefault/POSG/703/posob_sub_payment_sub_qr_report.jrxml`

- parameters: `txno` String; `external_refdocno` String; `extra_field` String; `ib5_txno` String; `netamount_after_vat` Double; `posib_mat_amount` String; `BUSINESSENTITYID` String = `""`
- fields: receivemethodname, amount, money
- variables (สูตรรวม/คำนวณ): `row` Count = ``; `money`  = ``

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

## POSG/704/filter_pos_outbound.jsp — POSG704 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ค่าตอบแทน)

- เมนู: POSG704 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ค่าตอบแทน)
- ไฟล์ filter: `reportdefault/POSG/704/filter_pos_outbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/704/POSG704.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_sd\\outbounddelivery\\"`; `txno` String; `formcode` String; `formname` String; `namespace` String; `ExternalWhereClause` String = `true`; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `report_name` ; `txno` 
- fields: txno, outletcode, txdate

#### `reportdefault/POSG/704/form_headername_a5.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/704/main_page_posob.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `ExternalWhereClause` ; `unapprovedetailorderno` ; `report_name` ; `posiv_txno` ; `row_count` ; `txno` ; `formname` ; `page_count` ; `namespace` ; `BUSINESSENTITYID` ; `ExternalWhereClause` ; `report_name` ; `posiv_txno` ; `row_count` ; `txno` ; `page_count` 
- fields: id
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/704/page_posob_1_noquote.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_sd\\outbounddelivery\\"`; `txno` String; `formcode` String; `formname` String; `namespace` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `id` ; `formcode` ; `report_name` ; `posiv_txno` ; `txno` ; `formname` ; `page_count` ; `namespace` 
- fields: posob_txno, materialcode, materialname, price_per_unit, page_count, id

#### `reportdefault/POSG/704/posob.jrxml`

- parameters: `ExternalWhereClause` String = `true`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_count` ; `txno` ; `page_count` ; `BUSINESSENTITYID` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, vat_amount, netamount_after_vat, external_refdocno, remark

#### `reportdefault/POSG/704/posob1.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_count` ; `txno` ; `page_count` ; `BUSINESSENTITYID` ; `page_count` ; `BUSINESSENTITYID` ; `txno` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, vat_amount, netamount_after_vat, remark, external_refdocno

#### `reportdefault/POSG/704/posob_product.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `row_count` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` 
- fields: detailorderno, id
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/704/posob_product_1.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `row_count` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` 
- fields: detailorderno, id, row_count
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/704/posob_product_sub.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer = `0`; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `row_display` Integer = `0`; `BUSINESSENTITYID` String = `""`
- fields: materialname, weight, quantity, price_per_unit, amount
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/704/posob_sub_payment_sub.jrxml`

- parameters: `txno` String = `"PV:1606-0005"`; `BUSINESSENTITYID` String = `""`
- fields: receive
- variables (สูตรรวม/คำนวณ): `row` Count = ``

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

## POSG/705/filter_pos_outbound.jsp — POSG705 แบบฟอร์มต้นฉบับใบกำกับภาษี/ใบเสร็จรับเงิน

- เมนู: POSG705 แบบฟอร์มต้นฉบับใบกำกับภาษี/ใบเสร็จรับเงิน
- ไฟล์ filter: `reportdefault/POSG/705/filter_pos_outbound.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/705/POSG705.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `true`; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `report_name` ; `txno` ; `formname` 
- fields: id, txdate, txno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/705/form_headername_fr.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/705/page_posob.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `true`; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `report_name` ; `txno` ; `formname` 
- fields: id, txdate, txno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/705/posob_sub_gold.jrxml`

- parameters: `txno` String; `BUSINESSENTITYID` String = `""`
- fields: code, name, weight, unitname, quantity, price_per_unit, amount, detailorderno, discount_amount
- variables (สูตรรวม/คำนวณ): `no` Count = ``; `doc_count_mat` DistinctCount = ``

#### `reportdefault/POSG/705/posob_sub_gold_companyprice.jrxml`

- parameters: `pvtxno` String = `"PV:1606-0019"`; `row` Integer = `new Integer(0)`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `row_display` Integer = `new Integer(0)`; `no` Integer; `txno` String; `page_count` Integer; `materialtypeid` Integer; `createtime` Timestamp; `BUSINESSENTITYID` String = `""`
- fields: txno, txdate, company_sellprice, company_redemption, association_sellprice, association_redemption_price, materialtypecode, materialtypename

#### `reportdefault/POSG/705/posob_sub_payment_sub.jrxml`

- parameters: `txno` String = `"PV:1606-0005"`; `BUSINESSENTITYID` String = `""`
- fields: amount, payment
- variables (สูตรรวม/คำนวณ): `row` Count = ``

#### `reportdefault/POSG/705/posoutbounddelivery.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `createtime` ; `txno` ; `BUSINESSENTITYID` ; `txno` ; `BUSINESSENTITYID` ; `page_count` ; `BUSINESSENTITYID` ; `txno` 
- fields: txdate, txno, send, businesspartnername, businesspartner_address, businesspartner_city, businesspartner_country, businesspartner_zipcode, businesspartner_tel, businesspartner_taxid, remark, status, businesspartnercode, branchname, salepersonname, refdocno, outtt, outletname, createtime, sum_mat, extra, net, amount, vat_type, vat_base_amount_exclude, vat_base_amount_include, vat_amount, vat_base, satang, satang2
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``; `Vat_base`  = ``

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

## POSG/706/filter_pos_outbound_copy.jsp — POSG706 แบบฟอร์มสำเนาใบกำกับภาษี/ใบเสร็จรับเงิน

- เมนู: POSG706 แบบฟอร์มสำเนาใบกำกับภาษี/ใบเสร็จรับเงิน
- ไฟล์ filter: `reportdefault/POSG/706/filter_pos_outbound_copy.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/706/POSG706.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `true`; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `report_name` ; `txno` ; `formname` 
- fields: id, txdate, txno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/706/form_headername_fr.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/706/page_posob_copy.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `true`; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `report_name` ; `txno` ; `formname` 
- fields: id, txdate, txno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/706/posob_sub_gold.jrxml`

- parameters: `txno` String; `BUSINESSENTITYID` String = `""`
- fields: code, name, weight, unitname, quantity, price_per_unit, amount, detailorderno, discount_amount
- variables (สูตรรวม/คำนวณ): `no` Count = ``; `doc_count_mat` DistinctCount = ``

#### `reportdefault/POSG/706/posob_sub_gold_companyprice.jrxml`

- parameters: `pvtxno` String = `"PV:1606-0019"`; `row` Integer = `new Integer(0)`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `row_display` Integer = `new Integer(0)`; `no` Integer; `txno` String; `page_count` Integer; `materialtypeid` Integer; `createtime` Timestamp; `BUSINESSENTITYID` String = `""`
- fields: txno, txdate, company_sellprice, company_redemption, association_sellprice, association_redemption_price, materialtypecode, materialtypename

#### `reportdefault/POSG/706/posob_sub_payment_sub.jrxml`

- parameters: `txno` String = `"PV:1606-0005"`; `BUSINESSENTITYID` String = `""`
- fields: amount, payment
- variables (สูตรรวม/คำนวณ): `row` Count = ``

#### `reportdefault/POSG/706/posoutbounddelivery_copy.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` Integer; `report_name` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `createtime` ; `txno` ; `BUSINESSENTITYID` ; `txno` ; `BUSINESSENTITYID` ; `page_count` ; `BUSINESSENTITYID` ; `txno` 
- fields: txdate, txno, send, businesspartnername, businesspartner_address, businesspartner_city, businesspartner_country, businesspartner_zipcode, businesspartner_tel, businesspartner_taxid, remark, status, businesspartnercode, branchname, salepersonname, refdocno, outtt, outletname, createtime, sum_mat, extra, net, amount, vat_type, vat_base_amount_exclude, vat_base_amount_include, vat_amount, vat_base, satang, satang2
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``; `Vat_base`  = ``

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

## POSG/707/filter_pos_inbound_listing.jsp — POSG707 รายการขายฝาก

- เมนู: POSG707 รายการขายฝาก
- ไฟล์ filter: `reportdefault/POSG/707/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/707/POSG707.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, documentcategoryname, enddate, startdate, interest, adv_interest, interest_payamount, materialcode, materialname, weight, quantity, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumother, sumtransfer, sumgl, stocktypecode, salepersoncode, salepersonname, extra_discount_amount, partner, c_month
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_price` Sum/Group = ``; `sum_price1` Sum/Group = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `Diff` Sum = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_all_price` Sum = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_net` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_adv_interest` Sum/Group = ``; `sum_adv_interest1` Sum/Group = ``; `sum_all_adv_interest` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG707)

- REPORTCODE: `POSG707`
- REPORTNAME: `POSG707`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,outletcode,outletname,materialcode,materialname,weight,amount,discount_amount,adv_interest,interest,netamount_after_vat,interest_payamount,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสพนักงานรับขายฝาก,ชื่อพนักงานรับขายฝาก,ชื่อลูกค้า,หมายเหตุ,สถานะ,ประเภทเอกสาร,รหัสจุดขาย,ชื่อจุดขาย,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก,มูลค่าขายฝาก,ส่วนลด,หักดอกเบี้ย/เดือนแรกทันที,ดอกเบี้ยทั้งหมด,ยอดเงินสุทธิ,ดอกเบี้ยรับล่วงหน้า,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
select      ib.txtype as txtype,      ib.txdate as txdate,      ib.txno as txno,      ib.refdocno as refdocno,      ib.status as status,      ib.remark as remark,        ib.outletcode as outletcode,      ib.outletname as outletname,        ib.document_categoryname as documentcategoryname,        ib.end_deposit_date as enddate,      ib.interest as interest,        if(          ib.is_advance_interest = 'Y',          ib.interest_payamount,          0.00      ) as adv_interest,        if(          ib.is_advance_interest = 'Y',          ib.interest_payamount,          0.00      ) as interest_payamount,        ibmat.materialcode as materialcode,      ibmat.materialname as materialname,      ibmat.weight as weight,        sum(          if(ibmat.stocktypecode='normal stock item', ibmat.quantity, 0)      ) as quantity,        ibmat.price_per_unit as price,        ib.amount as amount,      ib.discount_amount as discount_amount,      ib.vat_amount as vat_amount,        ib.netamount_before_vat as netamount_before_vat,      ib.netamount_after_vat as netamount_after_vat,        pay2.sumcash as sumcash,      pay2.sumcreditcard as sumcreditcard,      pay2.sumother as sumother,      pay2.sumtransfer as sumtransfer,      pay2.sumgl as sumgl,        ibmat.stocktypecode as stocktypecode,        ib.salepersoncode as salepersoncode,      ib.salepersonname as salepersonname,        sum(ibmat.extra_discount_amount) as extra_discount_amount,        ib.vat_businesspartner_name as partner    from view_pos_ib_header as ib    left join view_pos_ib_material as ibmat      on ibmat.posinbounddeliveryid = ib.id    left join posinbounddeliveryposinbounddeliveryconsignmenthistoryitem as conhis      on conhis.posinbounddeliveryid = ib.id    left join posinbounddeliveryposinbounddeliveryconsignmentitem as con      on con.posinbounddeliveryid = ib.id    left join (      select          id as id,          maxdetialorderno as maxdetialorderno,          paymentmethodcode as paymentmethodcode,            sum(sumcash) as sumcash,          sum(sumcreditcard) as sumcreditcard,          sum(sumother) as sumother,          sum(sumtransfer) as sumtransfer,          sum(sumgl) as sumgl        from (            select              ib.id as id,              max(payitem.detailorderno) as maxdetialorderno,              payitem.paymentmethodcode as paymentmethodcode,                ifnull(                  round(                      if(rm.is_cash='y', payitem.medium_amount, 0), 2                  ), 0              ) as sumcash,                ifnull(                  round(                      if(rm.is_creditcard='y', payitem.medium_amount, 0), 2                  ), 0              ) as sumcreditcard,                ifnull(round(if(rm.is_voucher='y', payitem.medium_amount, 0), 2), 0)              + ifnull(round(if(rm.is_gl='y', payitem.medium_amount, 0), 2), 0)              + ifnull(round(if(rm.is_thirdparty='y', payitem.medium_amount, 0), 2), 0)              as sumother,                ifnull(                  round(                      if(rm.is_transfer='y', payitem.medium_amount, 0), 2                  ), 0              ) as sumtransfer,                ifnull(                  round(                      if(rm.is_gl='y', payitem.medium_amount, 0), 2                  ), 0              ) as sumgl            from view_pos_ib_header as ib            left join view_pos_ib_material as ibmat              on ibmat.posinbounddeliveryid = ib.id            left join posinbounddeliveryposinbounddeliverypaymentitem as payitem              on payitem.posinbounddeliveryid = ib.id            left join receivemethodreceivemethod as rm              on rm.code = payitem.paymentmethodcode            where true              and ibmat.materialcode != ''              and ib.txtype in ('POSIB', 'POSIBIV')              and ib.movementtypecode = 'POS-IB-02'              and payitem.paymentmethodcode not in ('PAY-060')              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            group by ib.id, payitem.detailorderno        ) as pay        group by id    ) as pay2      on pay2.id = ib.id    where true      and ibmat.materialcode != ''      and ib.txtype in ('POSIB', 'POSIBIV')      and ib.movementtypecode in ('POS-IB-02', 'POS-IB-06', 'POS-IB-07')      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    group by ib.txno    order by      ib.outletcode,      ib.txdate,      ib.txno,      ibmat.detailorderno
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

## POSG/708/filter_pos_inbound_listing.jsp — POSG708 รายการค่าตอบแทน

- เมนู: POSG708 รายการค่าตอบแทน
- ไฟล์ filter: `reportdefault/POSG/708/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/708/POSG708.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, remark, flow_refdocno, duedate, vat_businesspartner_name, amount, vat_amount, netamount_before_vat, discount_amount, netamount_after_vat, interest, movementtypename, status, updatecon_payamount, updatecon_paydate, conhis_payamount, conhis_paydate, sumcash, sumother, sumtransfer, sumcreditcard, sumgl, peroid, allperoid, peroiddate, con_status, materialcode, materialname, outletcode, outletname, documentcategoryname, salepersoncode, salepersonname, c_month, c_date
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_inter` Sum/Group = ``; `sum_inter1` Sum/Group = ``; `sum_dis` Sum/Group = ``; `sum_dis1` Sum/Group = ``; `sum_aftervat` Sum/Group = ``; `sum_aftervat1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_credit1` Sum/Group = ``; `sum_trasfer` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_gl1` Sum/Group = ``; `sumall_amount` Sum = ``; `sumall_interest` Sum = ``; `sumall_dis` Sum = ``; `sumall_aftervat` Sum = ``; `sumall_cash` Sum = ``; `sumall_credit` Sum = ``; `sumall_transfer` Sum = ``; `sumall_other` Sum = ``; `sumall_gl` Sum = ``; `cash` Sum/Group = ``; `credit` Sum/Group = ``; `transfer` Sum/Group = ``; `other` Sum/Group = ``; `sum_bvat` Sum/Group = ``; `sum_bvat1` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_vat1` Sum/Group = ``; `sum_avat` Sum/Group = ``; `sum_avat1` Sum/Group = ``; `sumall_bvat` Sum = ``; `sumall_vat` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG708)

- REPORTCODE: `POSG708`
- REPORTNAME: `POSG708`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,flow_refdocno,salepersoncode,salepersonname,vat_businesspartner_name,remark,status,documentcategoryname,materialcode,materialname,txdate,txno,updatecon_paydate,c_month,c_date,amount,discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,sumcash,sumcreditcard,sumtra…`
- HEADERCAPTION: `รหัสจุดขาย, ชื่อจุดขาย, เลขที่บิล, รหัสพนักงาน, ชื่อพนักงาน, ลูกค้า, หมายเหตุ, สถานะเอกสาร, ประเภทเอกสาร, รหัสสินค้า, ชื่อสินค้า, วันที่ชำระ, เลขที่เอกสารต้นทาง, วันที่งวดครบกำหนดชำระ, ระยะเวลา(เดือน), ระยะเวลา(วัน), มูลค่า, ส่วนลด, มูลค่าก่อน vat, vat,  ยอดเงินสุทธิ, เงินสด, บัตรเครดิต, เงินโอน, อื…`
- backup_reportname
: ` `

```sql
select      ibu.txno as txno,      ibu.txdate as txdate,      ibu.remark as remark,      ibu.flow_refdocno as flow_refdocno,      ibu.duedate as duedate,      ibu.vat_businesspartner_name as vat_businesspartner_name,        ibumat.amount as amount,      ibumat.vat_amount as vat_amount,      ibumat.netamount_before_vat as netamount_before_vat,      ibumat.discount_amount as discount_amount,      ibumat.netamount_after_vat as netamount_after_vat,        ib.interest_payamount as interest,        ibu.movementtypename as movementtypename,      ibu.status as status,        ucon.payamount as updatecon_payamount,      ucon.paydate as updatecon_paydate,        conhis.payamount as conhis_payamount,      conhis.paydate as conhis_paydate,        pay2.sumcash as sumcash,      pay2.sumother as sumother,      pay2.sumtransfer as sumtransfer,      pay2.sumcreditcard as sumcreditcard,      pay2.sumgl as sumgl,        con.peroid as peroid,      cond.allperoid as allperoid,      con.peroiddate as peroiddate,      con.status as con_status,        ibumat.materialcode as materialcode,      ibumat.materialname as materialname,        ibu.outletcode as outletcode,      ibu.outletname as outletname,        ibu.document_categoryname as documentcategoryname,      ibu.salepersoncode as salepersoncode,      ibu.salepersonname as salepersonname,        ib.c_month as c_month,      ib.c_date as c_date    from view_pos_ibu_header as ibu    left join view_pos_ibu_material as ibumat      on ibumat.posinbounddeliveryupdateid = ibu.id    left join posinbounddeliveryupdateposinbounddeliveryupdateconsignmentitem as ucon      on ibu.id = ucon.posinbounddeliveryupdateid    left join posinbounddeliveryposinbounddeliveryconsignmenthistoryitem as conhis      on ibu.txno = conhis.flow_refdocno      and conhis.refdetailorderno = ucon.flow_refdetailorderno    left join posinbounddeliveryposinbounddeliveryconsignmentitem as con      on con.posinbounddeliveryid = conhis.posinbounddeliveryid      and con.detailorderno = conhis.detailorderno    left join (      select          posinbounddeliveryid as posinbounddeliveryid,          max(peroid) as allperoid      from posinbounddeliveryposinbounddeliveryconsignmentitem      group by posinbounddeliveryid      order by peroid desc  ) as cond      on cond.posinbounddeliveryid = con.posinbounddeliveryid    left join view_pos_ib_header as ib      on ib.txno = ibu.flow_refdocno    left join (      select          id as id,          100 as detailorderno,          receivemethodcode as receivemethodcode,            sum(sumcash) as sumcash,          sum(sumcreditcard) as sumcreditcard,          sum(sumother) as sumother,          sum(sumtransfer) as sumtransfer,          sum(sumgl) as sumgl        from (          select              ibu.id as id,              rec.receivemethodcode as receivemethodcode,                ifnull(                  round(                      if(rm.is_cash='y', rec.amount, 0), 2                  ), 0              ) as sumcash,                ifnull(                  round(                      if(rm.is_creditcard='y', rec.amount, 0), 2                  ), 0              ) as sumcreditcard,                ifnull(round(if(rm.is_voucher='y', rec.amount, 0), 2), 0)              + ifnull(round(if(rm.is_thirdparty='y', rec.amount, 0), 2), 0)              as sumother,                ifnull(                  round(                      if(rm.is_gl='y', rec.amount, 0), 2                  ), 0              ) as sumgl,                ifnull(                  round(                      if(rm.is_transfer='y', rec.amount, 0), 2                  ), 0              ) as sumtransfer            from view_pos_ibu_header as ibu            left join view_pos_ibu_material as ibumat              on ibumat.posinbounddeliveryupdateid = ibu.id            left join posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem as rec              on rec.posinbounddeliveryupdateid = ibu.id            left join receivemethodreceivemethod as rm              on rm.code = rec.receivemethodcode            left join posinbounddeliveryupdateposinbounddeliveryupdateconsignmentitem as ucon              on ibu.id = ucon.posinbounddeliveryupdateid            left join posinbounddeliveryposinbounddeliveryconsignmenthistoryitem as conhis              on ibu.txno = conhis.flow_refdocno            left join posinbounddeliveryposinbounddeliveryconsignmentitem as con              on con.posinbounddeliveryid = conhis.posinbounddeliveryid            where              ibumat.materialcode != ''              and ibu.txtype in ('POSIBU', 'POSIBUIV')              and ibu.movementtypecode = 'pos-ibu-01'              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            group by ibu.id, rec.detailorderno        ) as pay        group by id    ) as pay2      on pay2.id = ibu.id      and pay2.detailorderno = ibumat.detailorderno    where      ibumat.materialcode != ''      and ibu.txtype in ('POSIBU', 'POSIBUIV')      and ibu.movementtypecode = 'pos-ibu-01'      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ibu.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    group by      ibu.txno,      ibumat.detailorderno,      ibu.outletcode    order by      ibu.txno,      ibu.outletcode,      con.peroid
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

## POSG/709/filter_pos_inbound_listing.jsp — POSG709 รายการไถ่ถอน

- เมนู: POSG709 รายการไถ่ถอน
- ไฟล์ filter: `reportdefault/POSG/709/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/709/POSG709.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, enddate, startdate, interest, txno, refdocno, status, remark, weight, partner, documentcategoryname, outletcode, outletname, materialcode, materialname, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, interest_payamount, sumcash, sumtransfer, sumcreditcard, sumother, diff, stocktypecode, salepersoncode, salepersonname
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_diff1` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG709)

- REPORTCODE: `POSG709`
- REPORTNAME: `POSG709`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,weight,amount,discount_amount,interest_payamount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานไถ่ถอน,ชื่อพนักงานไถ่ถอน,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก(กรัม),มูลค่าขายฝาก,ส่วนลด,ดอกเบี้ยขายฝาก,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
select      ib.txtype as txtype,      ib.txdate as txdate,      ib.end_deposit_date as enddate,      ib.interest as interest,      ib.txno as txno,      ib.refdocno as refdocno,      ib.status as status,      ib.remark as remark,        ibmat.weight as weight,        ib.vat_businesspartner_name as partner,        ib.document_categoryname as documentcategoryname,        ib.outletcode as outletcode,      ib.outletname as outletname,        ibmat.materialcode as materialcode,      ibmat.materialname as materialname,        if(ibmat.stocktypecode='Normal Stock Item', ibmat.quantity, 0) as quantity,        ibmat.amount as amount,      ibmat.discount_amount as discount_amount,      ibmat.extra_discount_amount as extra_discount_amount,      ibmat.vat_amount as vat_amount,        ibmat.netamount_before_vat as netamount_before_vat,        ibmat.netamount_after_vat + ib.interest_payamount as netamount_after_vat,        ib.interest_payamount as interest_payamount,        pay2.sumcash as sumcash,      pay2.sumtransfer as sumtransfer,      pay2.sumcreditcard as sumcreditcard,      pay2.sumother as sumother,        (ibmat.netamount_after_vat + ib.interest_payamount) - sumcash - sumtransfer - sumother - sumcreditcard as diff,        ibmat.stocktypecode as stocktypecode,        ib.salepersoncode as salepersoncode,      ib.salepersonname as salepersonname    from view_pos_ib_header as ib    left join view_pos_ib_material as ibmat      on ib.id = ibmat.posinbounddeliveryid    left join posinbounddeliveryposinbounddeliveryadjustprincipalitm as adjustprincipaltm      on adjustprincipaltm.posinbounddeliveryid = ibmat.posinbounddeliveryid    left join (      select          id as id,          maxdetialorderno as maxdetialorderno,          receivemethodcode as receivemethodcode,            sum(sumcash) as sumcash,          sum(sumcreditcard) as sumcreditcard,          sum(sumother) as sumother,          sum(sumtransfer) as sumtransfer        from (          select              ib.id as id,              max(rec.detailorderno) as maxdetialorderno,              rec.receivemethodcode as receivemethodcode,                ifnull(round(if(rm.is_cash='y', rec.amount, 0), 2), 0) as sumcash,                ifnull(round(if(rm.is_creditcard='y', rec.amount, 0), 2), 0) as sumcreditcard,                ifnull(round(if(rm.is_voucher='y', rec.amount, 0), 2), 0)              + ifnull(round(if(rm.is_gl='y', rec.amount, 0), 2), 0)              + ifnull(round(if(rm.is_thirdparty='y', rec.amount, 0), 2), 0)              as sumother,                ifnull(round(if(rm.is_transfer='y', rec.amount, 0), 2), 0) as sumtransfer            from view_pos_ib_header as ib            left join view_pos_ib_material as ibmat              on ibmat.posinbounddeliveryid = ib.id            left join posinbounddeliveryposinbounddeliveryreceiveitem as rec              on rec.posinbounddeliveryid = ib.id            left join receivemethodreceivemethod as rm              on rm.code = rec.receivemethodcode            where              true              and ibmat.materialcode != ''              and ib.txtype in ('POSIB5', 'POSIBIV')              and ib.movementtypecode in ('POS-IB-05')              and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            group by              ib.id,              rec.detailorderno        ) as pay        group by id    ) as pay2      on pay2.id = ib.id    where      true      and ibmat.materialcode != ''      and ib.txtype in ('POSIB5', 'POSIBIV')      and ib.movementtypecode in ('POS-IB-05')      and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    group by      ib.txno,      ibmat.price_per_unit,      ibmat.materialcode    order by      ib.txdate desc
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

## POSG/710/filter_pos_inbound_listing.jsp — POSG710 รายการริบสินไถ่

- เมนู: POSG710 รายการริบสินไถ่
- ไฟล์ filter: `reportdefault/POSG/710/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/710/POSG710.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String; `filter_storagelocation_from` String; `filter_deliveryplace_branch` String; `filter_saleoutlet` String; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, enddate, interest, txno, refdocno, status, remark, weight, partner, documentcategoryname, outletcode, outletname, materialcode, materialname, quantity, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, interest_payamount, sumcash, sumtransfer, sumcreditcard, sumother, diff, stocktypecode, salepersoncode, salepersonname, deliveryplacename
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_discount` Sum/Group = ``; `sum_discount1` Sum/Group = ``; `sum_extra_discount` Sum/Group = ``; `sum_extra_discount1` Sum/Group = ``; `sum_net_after_vat` Sum/Group = ``; `sum_net_after_vat1` Sum/Group = ``; `sum_net_before_vat` Sum/Group = ``; `sum_net_before_vat1` Sum/Group = ``; `sum_vat_amount` Sum/Group = ``; `sum_vat_amount1` Sum/Group = ``; `sum_cash1` Sum/Group = ``; `sum_creditcard1` Sum/Group = ``; `sum_transfer1` Sum/Group = ``; `sum_other1` Sum/Group = ``; `sum_all_discount` Sum = ``; `sum_all_extra_dis` Sum = ``; `sum_all_before_vat` Sum = ``; `sum_all_vat` Sum = ``; `sum_all_netaftervat` Sum = ``; `sum_all_creditcard` Sum = ``; `sum_all_transfer` Sum = ``; `sum_all_other` Sum = ``; `sum_all_cash` Sum = ``; `sum_all_diff` Sum = ``; `sum_amount` Sum/Group = ``; `sum_amount1` Sum/Group = ``; `sum_all_amount` Sum = ``; `sum_interest` Sum/Group = ``; `sum_interest1` Sum/Group = ``; `sum_all_interest` Sum = ``; `sum_interest_pay1` Sum/Group = ``; `sum_all_interest_pay` Sum/Group = ``; `sum_net` Sum/Group = ``; `sum_net1` Sum/Group = ``; `sum_all_net` Sum = ``; `sum_weight` Sum/Group = ``; `sum_weight1` Sum/Group = ``; `sum_all_weight` Sum = ``; `sum_diff1` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSG710)

- REPORTCODE: `POSG710`
- REPORTNAME: `POSG710`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txno,txdate,enddate,outletcode,outletname,salepersoncode,salepersonname,partner,remark,status,documentcategoryname,materialcode,materialname,weight,amount,discount_amount,interest_payamount,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother`
- HEADERCAPTION: `เลขที่เอกสาร,วันที่เอกสาร,วันที่สิ้นสุด,รหัสจุดขาย,ชื่อจุดขาย,รหัสพนักงานไถ่ถอน,ชื่อพนักงานไถ่ถอน,ลูกค้า,หมายเหตุ,สถานะเอกสาร,ประเภทเอกสาร,รหัสสินค้า,ชื่อสินค้า,น้ำหนัก(กรัม),มูลค่าขายฝาก,ส่วนลด,ดอกเบี้ยขายฝาก,ยอดเงินสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ`
- backup_reportname
: ` `

```sql
select ib.txtype, ib.txdate, ib.end_deposit_date as enddate, ib.interest, ib.txno, ib.refdocno, ib.status, ib.remark, round(ibmat.weight, 2) as weight, ib.vat_businesspartner_name as partner, doccat.name as documentcategoryname, outlet.code as outletcode, outlet.name as outletname, ibmat.materialcode as materialcode, ibmat.materialname as materialname, if(mattype.stocktypecode='Normal Stock Item',ibmat.quantity,0) as quantity, ibmat.amount as amount, ibmat.discount_amount as discount_amount, ibmat.extra_discount_amount as extra_discount_amount, ibmat.vat_amount as vat_amount, ibmat.netamount_before_vat, ibmat.netamount_after_vat + ib.interest_payamount as netamount_after_vat ,ib.interest_payamount ,pay2.sumcash ,pay2.sumtransfer ,pay2.sumcreditcard ,pay2.sumother , (ibmat.netamount_after_vat + ib.interest_payamount) - sumcash - sumtransfer - sumother - sumcreditcard as diff ,mattype.stocktypecode, saleperson.code as salepersoncode, saleperson.name as salepersonname, ib.deliveryplacename from posinbounddeliveryposinbounddelivery as ib left join posinbounddeliveryposinbounddeliverymaterialitem as ibmat on ib.id=ibmat.posinbounddeliveryid left join posinbounddeliveryposinbounddeliveryadjustprincipalitm as adjustprincipaltm on adjustprincipaltm.posinbounddeliveryid = ibmat.posinbounddeliveryid left join movementtypemovementtype as mov on mov.id=ib.movementtypeid left join documentcategorydocumentcategory as doccat on doccat.id=ib.document_categoryid left join branchbranch as branch on branch.id=ib.branchid left join storagelocationstoragelocation as storagelocation on storagelocation.id=ib.storagelocationid left join deliveryplacedeliveryplace as deliveryplace on deliveryplace.id=ib.deliveryplaceid left join outletoutlet as outlet on outlet.id=ib.outletid left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id left join salepersonsaleperson as saleperson on saleperson.id=ib.salepersonid inner join materialmaterial as material on material.id=ibmat.materialid inner join materialgroupmaterialgroup as matgroup on material.materialgroupid=matgroup.id inner join materialtypematerialtype as mattype on matgroup.materialtypeid=mattype.id left join businesspartnerbusinesspartner as customer on customer.id=ib.businesspartnerid left join ( select id, maxdetialorderno ,receivemethodcode ,sum(sumcash) as sumcash ,sum(sumcreditcard) as sumcreditcard ,sum(sumother) as sumother ,sum(sumtransfer) as sumtransfer from ( select ib.id,max(rec.detailorderno) as maxdetialorderno,rec.receivemethodcode , ifnull(round(if(rm.is_cash='y',rec.amount,0),2),0) as sumcash , ifnull(round(if(rm.is_creditcard='y',rec.amount,0),2),0) as sumcreditcard , ifnull(round(if(rm.is_voucher='y',rec.amount,0),2),0) + ifnull(round(if(rm.is_gl='y',rec.amount,0),2),0) + ifnull(round(if(rm.is_thirdparty='y',rec.amount,0),2),0) as sumother , ifnull(round(if(rm.is_transfer='y',rec.amount,0),2),0) as sumtransfer from posinbounddeliveryposinbounddelivery as ib left join posinbounddeliveryposinbounddeliverymaterialitem as ibmat on ibmat.posinbounddeliveryid = ib.id left join posinbounddeliveryposinbounddeliveryreceiveitem as rec on rec.posinbounddeliveryid = ib.id left join receivemethodreceivemethod as rm on rm.code = rec.receivemethodcode left join movementtypemovementtype as mov on mov.id=ib.movementtypeid left join documentcategorydocumentcategory as doccat on doccat.id=ib.document_categoryid left join branchbranch as branch on branch.id=ib.branchid left join storagelocationstoragelocation as storagelocation on storagelocation.id=ib.storagelocationid left join deliveryplacedeliveryplace as deliveryplace on deliveryplace.id=ib.deliveryplaceid left join outletoutlet as outlet on outlet.id=ib.outletid left join distributionchanneldistributionchannel channel on outlet.distributionchannelid = channel.id left join salepersonsaleperson as saleperson on saleperson.id=ib.salepersonid inner join materialmaterial as material on material.id=ibmat.materialid inner join materialgroupmaterialgroup as matgroup on material.materialgroupid=matgroup.id inner join materialtypematerialtype as mattype on matgroup.materialtypeid=mattype.id left join businesspartnerbusinesspartner as customer on customer.id=ib.businesspartnerid where true and ibmat.materialcode!='' and ib.txtype = 'POSIB5' and ib.movementtypecode in ('POS-IB-08') and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(ib.branchcode,'')='') and (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) group by ib.id, rec.detailorderno ) as pay group by id ) as pay2 on pay2.id = ib.id where true and ibmat.materialcode!='' and ib.txtype = 'POSIB5' and ib.movementtypecode in ('POS-IB-08') and $P!{ExternalWhereClause} and /*RPT_PERM*/ (ib.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(ib.branchcode,'')='') and (ib.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) group by ib.txno,ibmat.price_per_unit,ibmat.materialcode order by ib.txdate desc;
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

## POSG/711/filter_pos_outbound.jsp — POSG711 แบบฟอร์มต้นฉบับใบกำกับภาษีเต็มรูปแบบ (ทอง) A5

- เมนู: POSG711 แบบฟอร์มต้นฉบับใบกำกับภาษีเต็มรูปแบบ (ทอง) A5
- ไฟล์ filter: `reportdefault/POSG/711/filter_pos_outbound.jsp` (ไม่พบไฟล์บน 233)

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

## POSG/712/filter_pos_outbound.jsp — POSG712 แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ (ทอง) A5

- เมนู: POSG712 แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ (ทอง) A5
- ไฟล์ filter: `reportdefault/POSG/712/filter_pos_outbound.jsp` (ไม่พบไฟล์บน 233)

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

## POSG/713/filter_pos_outbound_iv2.jsp — POSG713 แบบฟอร์มใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ (จำนำ)

- เมนู: POSG713 แบบฟอร์มใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ (จำนำ)
- ไฟล์ filter: `reportdefault/POSG/713/filter_pos_outbound_iv2.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/713/POSG713.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_sd\\outbounddelivery\\"`; `txno` String; `formcode` String; `formname` String; `namespace` String; `ExternalWhereClause` String = `true`; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `txno` 
- fields: txno, outletcode, txdate

#### `reportdefault/POSG/713/form_headername_a5.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `""`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/713/main_page_posob_grpmat_pcp.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `id` Integer; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `posiv_txno` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `formcode` ; `ExternalWhereClause` ; `unapprovedetailorderno` ; `posiv_txno` ; `row_count` ; `txno` ; `formname` ; `page_count` ; `namespace` ; `BUSINESSENTITYID` ; `ExternalWhereClause` ; `posiv_txno` ; `row_count` ; `txno` ; `namespace` ; `page_count` 
- fields: id
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/713/page_posob_1_grpmat_principle.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_sd\\outbounddelivery\\"`; `txno` String; `formcode` String; `formname` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `id` ; `formcode` ; `posiv_txno` ; `txno` ; `formname` ; `page_count` ; `namespace` 
- fields: posob_txno, page_count, id

#### `reportdefault/POSG/713/posob1_grpmat_pcp.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_count` ; `txno` ; `page_count` ; `BUSINESSENTITYID` ; `page_count` ; `BUSINESSENTITYID` ; `txno` ; `page_count` ; `txno` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, vat_amount, netamount_after_vat, external_refdocno, remark, txtype, extra_field

#### `reportdefault/POSG/713/posob_grpmat_pcp.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_count` ; `txno` ; `page_count` ; `BUSINESSENTITYID` ; `page_count` 
- fields: businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_zipcode, vat_businesspartner_country, vat_businesspartner_taxid, vat_businesspartner_tel, txno, txdate, branchname, salepersonname, flow_refdocno, branch_tel, amount, netamount_before_vat, vat_amount, netamount_after_vat, external_refdocno, remark, txtype, extra_field

#### `reportdefault/POSG/713/posob_product_1_grpmat_pcp.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `row_count` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` 
- fields: detailorderno, id, row_count
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/713/posob_product_grpmat_pcp.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `BUSINESSENTITYID` String = `""`; `BUSINESSENTITYID` ; `row_display` ; `detailorderno` ; `row_count` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` ; `BUSINESSENTITYID` ; `row_display` ; `txno` 
- fields: detailorderno, id, row_count
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/713/posob_product_sub_grpmat_pcp.jrxml`

- parameters: `txno` String = `"Rv_RES:0001-0020"`; `ExternalWhereClause` String = `"A.txno='Po:1011-0001'"`; `row_count` Integer; `page_count` Integer; `posiv_txno` String; `no` Integer; `detailorderno` String; `namespace` String; `row_display` Integer = `0`; `BUSINESSENTITYID` String = `""`
- fields: id, materialname, weight, quantity, price_per_unit, amount
- variables (สูตรรวม/คำนวณ): `row_display`  = ``; `no`  = ``

#### `reportdefault/POSG/713/posob_sign.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `row_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `detailorderno` Integer; `namespace` String; `fileattach` String = `"material/DeleteItemFormAttachItem1557987418487/106552.jpg"`
- fields: id, txno, txdate, refdocno, txtype
- variables (สูตรรวม/คำนวณ): `total`  = ``

```sql
select id, txno, txdate, refdocno, txtype, external_refdocno, extra_field

from posinbounddeliveryposinbounddelivery a

where extra_field = ( select extra_field from posinbounddeliveryupdateposinbounddeliveryupdate a where a.txno = $P{txno} )
and external_refdocno = ( select external_refdocno from posinbounddeliveryupdateposinbounddeliveryupdate a where a.txno = $P{txno} )
order by id desc
limit 1
```

#### `reportdefault/POSG/713/posob_sub_payment_sub_pcp.jrxml`

- parameters: `txno` String = `"PV:1606-0005"`; `BUSINESSENTITYID` String = `""`
- fields: receive
- variables (สูตรรวม/คำนวณ): `row` Count = ``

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

## POSG/714/filter_posib_gold_sale_return.jsp — POSG714 แบบฟอร์มใบส่งของ (ทองเก่า) / ใบสำคัญรับ

- เมนู: POSG714 แบบฟอร์มใบส่งของ (ทองเก่า) / ใบสำคัญรับ
- ไฟล์ filter: `reportdefault/POSG/714/filter_posib_gold_sale_return.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSG/714/form_headername_fr.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `red.report.security.ReportEntityContext.entityId()`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/714/main_page_posib.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer = `1`; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `BUSINESSENTITYID` String = `""`; `row_count` ; `txno` ; `row` ; `namespace` ; `page_count` 
- fields: id
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/714/page_posib.jrxml`

- parameters: `ExternalWhereClause` String = `true`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `BUSINESSENTITYID` String = `""`; `txno` ; `row` ; `namespace` ; `page_count` 
- fields: txno, txtype, page_count

#### `reportdefault/POSG/714/posib_grpmat.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `row_count` Integer; `BUSINESSENTITYID` String = `""`; `row_count` ; `txno` ; `page_count` ; `row` 
- fields: txno, txtype, txdate, materialtypeid, vat_businesspartner_taxid, businesspartnercode, vat_businesspartner_name, vat_businesspartner_address, vat_businesspartner_city, vat_businesspartner_country, vat_businesspartner_zipcode, vat_businesspartner_tel, materialgroupname, materialcode, materialname, detailorderno, remark, taxid_expire_date, salepersoncode, qty, amount, vat_amount, netamount, netamount_before_vat, address_NO, address_MOO, address_ROAD, address_SUBDISTRICT, address_DISTRICT, address_PROVINCE, address_POSTALCODE, taxid, branchname, COLUMN_34, branch_tel, salepersonname, refdocno, outletname, fileattach, createtime, company_sellprice, company_buyprice, is_cash, cash, other, weight

#### `reportdefault/POSG/714/posib_material.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `row_count` Integer; `BUSINESSENTITYID` String = `""`; `row_display` ; `txno` ; `page_count` ; `row_display` ; `txno` ; `page_count` ; `row_display` ; `txno` ; `page_count` ; `row_display` ; `txno` ; `page_count` ; `row_display` ; `txno` ; `page_count` 
- fields: txno, detailorderno
- variables (สูตรรวม/คำนวณ): `row_display`  = ``

#### `reportdefault/POSG/714/posib_material_sub.jrxml`

- parameters: `ExternalWhereClause` String = `"A.txno='Pr:1003-0004'"`; `formname` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `page_count` Integer; `id` Integer; `txno` String; `formcode` String; `employeename` String; `status` String; `posiv_txno` String; `row_display` Integer = `new Integer(0)`; `no` Integer; `namespace` String; `detailorderno` String; `BUSINESSENTITYID` String = `""`
- fields: txno, detailorderno, materialcode, materialname, price_per_unit, netamount_after_vat, qty, weight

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

## POSG/715/filter_card_special_listing.jsp — POSG715 แบบฟอร์มออมทองพิเศษ (12 ครั้ง)

- เมนู: POSG715 แบบฟอร์มออมทองพิเศษ (12 ครั้ง)
- ไฟล์ filter: `reportdefault/POSG/715/filter_card_special_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POSG/715/POSG715.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String = `true`; `unapprovedetailorderno` String; `id` Integer; `BUSINESSENTITYID` String = `""`; `txno` 
- fields: id, txno
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/form_headername_name_address.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\form_include\\"`; `BUSINESSENTITYID` String = `red.report.security.ReportEntityContext.entityId()`
- fields: code, description, companyname_th, companyname_en, tax_id, address1_th, address2_th, address1_en, tel, fax, internet, namespace

#### `reportdefault/POSG/715/rv_address.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` String; `row_count` Integer; `createtime` Timestamp; `BUSINESSENTITYID` String = `""`
- fields: id, address
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/rv_collect.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` String; `row_count` Integer; `createtime` Timestamp; `BUSINESSENTITYID` String = `""`
- fields: id, txno, txdate, amount, materialname, createbyname
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/rv_collect_detail.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` Integer; `BUSINESSENTITYID` String = `""`; `txno` 
- fields: txno, createtime, materialname, netamount_after_vat
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/rv_collect_times.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` Integer; `BUSINESSENTITYID` String = `""`; `createtime` ; `id` ; `row_count` ; `txno` 
- fields: id, createtime
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/rv_gold.jrxml`

- parameters: `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\form\\pr\\pr\\"`; `txno` String; `BUSINESSENTITYID` String = `""`; `txno` ; `businesspartnercode` ; `txno` ; `txno` ; `businesspartnercode` ; `txno` ; `row` 
- fields: id, txno, txdate, code, name, phone, taxid, address, salepersonname, outletcode, outletname

#### `reportdefault/POSG/715/rv_payment.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` String; `row_count` Integer; `BUSINESSENTITYID` String = `""`
- fields: txno, receivemethodcode, amount
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

#### `reportdefault/POSG/715/rv_savings.jrxml`

- parameters: `page_count` Integer = `new Integer(1)`; `txno` String; `formcode` String; `formname` String; `ExternalWhereClause` String; `unapprovedetailorderno` String; `id` String; `row_count` Integer; `businesspartnercode` String; `BUSINESSENTITYID` String = `""`
- fields: amount
- variables (สูตรรวม/คำนวณ): `row_count` Count = ``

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

