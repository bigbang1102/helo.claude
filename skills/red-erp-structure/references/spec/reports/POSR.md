# รายงานกลุ่ม POSR

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## POSR/10/filter_pos_listing_B.jsp — POSR10 รายละเอียดยอดขาย - ตามจุดขาย

- เมนู: POSR10 รายละเอียดยอดขาย - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSR/10/filter_pos_listing_B.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSR/10/POSR10.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดยอดขาย - ตามจุดขาย"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, outletcode, outletname, vat_businesspartner_name, materialcode, materialname, quantity, price, amount, discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, extra_discount_amount
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `SUM_quantity_outlet` Sum/Group = ``; `SUM_amount_outlet` Sum/Group = ``; `SUM_discount_amount_outlet` Sum/Group = ``; `SUM_extra_discount_amount_outlet` Sum/Group = ``; `SUM_netamount_before_vat_outlet` Sum/Group = ``; `SUM_vat_amount_outlet` Sum/Group = ``; `SUM_netamount_after_vat_outlet` Sum/Group = ``; `sum_cash_outlet` Sum/Group = ``; `sum_credit_outlet` Sum/Group = ``; `sum_transfer_outlet` Sum/Group = ``; `sum_voucher_outlet` Sum/Group = ``; `sum_other_outlet` Sum/Group = ``; `sum_thirdparty_oulet` Sum/Group = ``; `sum_sumgl_outlet` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR10)

- REPORTCODE: `POSR10`
- REPORTNAME: `POSR10`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,txno,movementtypecode,movementtypename,document_categorycode,document_categoryname,refdocno,status,remark,vat_businesspartnercode,vat_businesspartner_name,salepersoncode,salepersonname,outletcode,outletname,materialcode,materialname,baseunitname,quantity,price,amount,discount_amount,extra_dis…`
- HEADERCAPTION: `วันที่เอกสาร,เลขที่เอกสาร,รหัสประเภทรายการ,ประเภทรายการ,รหัสงานเอกสาร,ประเภทงานเอกสาร,เลขที่เอกสารอ้างอิง,สถานะ,หมายเหตุ,รหัสลูกค้า,ลูกค้า,รหัสพนักงาน,พนักงานขาย,รหัสจุดขาย,ชื่อจุดขาย,รหัสสินค้า,ชื่อสินค้า,หน่วย,จำนวน,ราคา,จำนวนเงิน,ส่วนลด,ส่วนลดเพิ่มเติม,ราคาก่อน vat,vat,ราคาสุทธิ`
- backup_reportname
: ` `

```sql
SELECT    ob.txtype,    ob.txdate,    ob.txno,    ob.refdocno,    ob.movementtypecode,    ob.movementtypename,    ob.document_categorycode,    ob.document_categoryname,    ob.STATUS,    ob.remark,    ob.outletcode,    ob.outletname,    ob.vat_businesspartnercode,    ob.vat_businesspartner_name,    obmat.baseunitname,    ifnull(obmat.materialtypecode, '') AS materialtypecode,    ifnull(obmat.materialtypename, '') AS materialtypename,    ifnull(obmat.materialgroupcode, '') AS materialgroupcode,    ifnull(obmat.materialgroupname, '') AS materialgroupname,    obmat.materialcode AS materialcode,    obmat.materialname AS materialname,    IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) AS quantity,    obmat.price_per_unit AS price,    obmat.amount AS amount,    obmat.discount_amount AS discount_amount,    obmat.vat_amount AS vat_amount,    obmat.netamount_before_vat,    obmat.netamount_after_vat,    IF(obpay.sumcash IS NULL, 0, obpay.sumcash) AS sumcash,    IF(obpay.sumcreditcard IS NULL, 0, obpay.sumcreditcard) AS sumcreditcard,    obpay.sumvoucher,    IF(obpay.sumtransfer IS NULL, 0, obpay.sumtransfer) AS sumtransfer,    obpay.sumgl,    obpay.sumthirdparty,    (obpay.sumother + obpay.sumvoucher + obpay.sumthirdparty) AS sumother,    obmat.stocktypecode,    ob.salepersoncode AS salepersoncode,    ob.salepersonname AS salepersonname,    obmat.extra_discount_amount AS extra_discount_amount  FROM    view_pos_ob_header AS ob    LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN pos_obpay_report AS obpay ON ob.txno = obpay.txno  WHERE    TRUE    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (outlet.code in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(outlet.code,'')='') and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND materialcode != ''    AND ob.txtype = 'POSOB'  ORDER BY    ob.outletcode,    ob.txdate,    ob.txno,    obmat.detailorderno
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

## POSR/11/filter_pos_listing_thirdparty_groupoutlet.jsp — POSR11 สรุปยอดขาย - ตามจุดขาย

- เมนู: POSR11 สรุปยอดขาย - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSR/11/filter_pos_listing_thirdparty_groupoutlet.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `jrQueryClassName`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/11/POSR11.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, bill, sum_quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, sumgl, sumother, code
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_vat` Sum = ``; `total_dis` Sum = ``; `countdetail` Count = ``; `total_netamount` Sum = ``; `total_gl` Sum = ``; `total_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `total_extra_dis` Sum = ``; `total_diff` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR11)

- REPORTCODE: `POSR11`
- REPORTNAME: `POSR11`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,outletcode,outletname,bill,sum_quantity,price,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,difference`
- HEADERCAPTION: `วันที่เอกสาร,รหัสจุดขาย,ชื่อจุดขาย,จำนวนบิล,จำนวนชิ้น,ราคา,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,จำนวนเงิน,ภาษีมูลค่าเพิ่ม,มูลค่าสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน,ผลต่าง`
- backup_reportcode: `POS13`
- backup_reportname
: `POS13 `

```sql
SELECT    ob.txno,    ob.txdate,    outlet.CODE AS outletcode,    outlet.NAME AS outletname,    count(DISTINCT ob.txno) AS bill,    obmat.sum_quantity,    IF(obmat.sum_quantity <> 0, (SUM(ob.amount) / obmat.sum_quantity), 0) AS price,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    obpay.sumcash,    obpay.sumcreditcard,    obpay.sumvoucher,    obpay.sumthirdparty,    obpay.sumtransfer,    obpay.sumgl,    obpay.sumother,    channel.code,    (      SUM(ob.netamount_after_vat) - (        (obpay.sumcash) + (obpay.sumcreditcard) + (obpay.sumvoucher) + (obpay.sumthirdparty) + (obpay.sumtransfer) + (obpay.sumgl) + (obpay.sumother)      )    ) AS difference  FROM    view_pos_ob_header AS ob    LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid    LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id    LEFT JOIN (      SELECT        ob.txdate,        ob.outletcode,        channel.code,        ifnull(sum(IF(rm.is_cash = 'Y', obpay.amount, 0)), 0) AS sumcash,        ifnull(sum(IF(rm.is_creditcard = 'Y', obpay.amount, 0)), 0) AS sumcreditcard,        ifnull(sum(IF(rm.is_voucher = 'Y', obpay.amount, 0)), 0) AS sumvoucher,        ifnull(sum(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 0) AS sumtransfer,        ifnull(sum(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 0) AS sumthirdparty,        ifnull(sum(IF(rm.is_gl = 'Y', obpay.amount, 0)), 0) AS sumgl,        ifnull(          sum(            IF(              rm.is_cash = 'N'              AND rm.is_creditcard = 'N'              AND rm.is_voucher = 'N'              AND rm.is_transfer = 'N'              AND rm.is_thirdparty = 'N'              AND rm.is_gl = 'N',              obpay.amount,              0            )          ),          0        ) AS sumother      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid        LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id        LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid        LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.txtype IN ('POSOB')      GROUP BY        ob.outletcode    ) AS obpay ON ob.outletcode = obpay.outletcode    LEFT JOIN (      SELECT        ob.txdate,        ob.outletcode,        channel.code,        sum(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS sum_quantity      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid        LEFT JOIN outletoutlet AS outlet ON outlet.id = ob.outletid        LEFT JOIN distributionchanneldistributionchannel channel ON outlet.distributionchannelid = channel.id      WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.txtype IN ('POSOB')      GROUP BY        ob.outletcode    ) AS obmat ON ob.outletcode = obmat.outletcode  WHERE    $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.txtype = 'POSOB'  GROUP BY    ob.outletcode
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

## POSR/12/filter_pos_listing.jsp — POSR12 สรุปยอดขาย - ตามวันที่

- เมนู: POSR12 สรุปยอดขาย - ตามวันที่
- ไฟล์ filter: `reportdefault/POSR/12/filter_pos_listing.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `jrQueryClassName`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/12/POSR12.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_outlet` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, bill, outlet_amount, sum_quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumthirdparty, sumgl, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `SUM_amount_exrefno` Sum/Group = ``; `SUM_discount_exrefno` Count/Group = ``; `SUM_vat_exrefno` Sum/Group = ``; `SUM_netamont_exrefno` Count/Group = ``; `doc_count_exrefno` Count/Group = ``; `SUM_amount_total` Sum = ``; `SUM_discount_total` Sum = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `sumbill` Sum = ``; `tt_bill` Sum = ``; `tt_quantity` Sum = ``; `tt_amount` Sum = ``; `tt_vat` Sum = ``; `tt_dis` Sum = ``; `countdetail` Count = ``; `SUM_netamount_total_1`  = ``; `tt_netamount` Sum = ``; `tt_amout_before_vat` Sum = ``; `total_transfer` Sum = ``; `tt_extra_dis` Sum = ``; `total_gl` Sum = ``; `total_diff` Sum = ``; `tt_outlet` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR12)

- REPORTCODE: `POSR12`
- REPORTNAME: `POSR12`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outlet_quantity,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,gl,diff`
- HEADERCAPTION: `วันที่เอกสาร,จำนวนจุดขาย,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,จำนวนเงิน,ภาษีมูลค่าเพิ่ม,มูลค่าสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,หักรับคืน,ผลต่าง`
- backup_reportname
: ` `

```sql
SELECT    ob.txdate AS txdate,    count(DISTINCT ob.txno) AS bill,    count(DISTINCT ob.outletcode) AS outlet_quantity,    obmat.sum_quantity AS quantity,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount_after_vat,    sum(obpay.sumcash) AS cash,    sum(obpay.sumcreditcard) AS creditcard,    sum(obpay.sumtransfer) AS transfer,    (sum(obpay.sumother) + sum(obpay.sumvoucher) + sum(obpay.sumthirdparty)) AS other,    sum(obpay.sumgl) AS gl,    SUM(ob.netamount_after_vat) - (      sum(obpay.sumcash) + sum(obpay.sumcreditcard) + sum(obpay.sumvoucher) + sum(obpay.sumtransfer) + sum(obpay.sumthirdparty) + sum(obpay.sumgl) + sum(obpay.sumother)    ) AS diff  FROM    view_pos_ob_header AS ob    LEFT JOIN salepersonsaleperson AS saleperson ON saleperson.id = ob.salepersonid    LEFT JOIN pos_obpay_report AS obpay ON ob.txno = obpay.txno    LEFT JOIN (      SELECT        ob.txdate,        sum(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS sum_quantity      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid        WHERE        $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(ob.outletcode,'')='') and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.txtype IN ('POSOB')      GROUP BY        ob.txdate    ) AS obmat ON ob.txdate = obmat.txdate  WHERE    $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release'))) or ifnull(ob.outletcode,'')='') and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.txtype = 'POSOB'  GROUP BY    txdate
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

## POSR/13/filter_pos_listing_thirdparty.jsp — POSR13 สรุปยอดขาย - แยกเงินรับแทน

- เมนู: POSR13 สรุปยอดขาย - แยกเงินรับแทน
- ไฟล์ filter: `reportdefault/POSR/13/filter_pos_listing_thirdparty.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `jrQueryClassName`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/13/POSR13.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `show_movementtype` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_status` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, bill, sum_quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumthirdparty, sumtransfer, sumgl, sumother
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `SUM_amount_exrefno` Sum/Group = ``; `SUM_discount_exrefno` Count/Group = ``; `SUM_vat_exrefno` Sum/Group = ``; `SUM_netamont_exrefno` Count/Group = ``; `doc_count_exrefno` Count/Group = ``; `SUM_amount_total` Sum = ``; `SUM_discount_total` Sum = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `Total_other` Sum = ``; `sumbill` Sum = ``; `tt_bill` Sum = ``; `tt_quantity` Sum = ``; `tt_amount` Sum = ``; `tt_vat` Sum = ``; `tt_dis` Sum = ``; `countdetail` Count = ``; `SUM_netamount_total_1`  = ``; `tt_netamount` Sum = ``; `Totalthirdparty` Sum = ``; `tt_amout_before_vat` Sum = ``; `Totaltransfer` Sum = ``; `tt_extra_dis` Sum = ``; `total_diff` Sum = ``; `total_gl` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR13)

- REPORTCODE: `POSR13`
- REPORTNAME: `POSR13`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,thirdparty,gl,diff`
- HEADERCAPTION: `วันที่เอกสาร,จำนวนบิล,จำนวนชิ้น,มูลค่า,ส่วนลด,ส่วนลดเพิ่มเติม,จำนวนเงิน,ภาษีมูลค่าเพิ่ม,มูลค่าสุทธิ,เงินสด,บัตรเครดิต,เงินโอน,อื่นๆ,เงินรับแทน,หักรับคืน,ผลต่าง`
- backup_reportname
: ` `

```sql
SELECT    ob.txdate,    count(DISTINCT ob.txno) AS bill,    obmat.sum_quantity AS quantity,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount_after_vat,    obpay.sumcash AS cash,    obpay.sumcreditcard AS creditcard,    obpay.sumtransfer AS transfer,    (obpay.sumother + obpay.sumvoucher + obpay.sumgl) AS other,    obpay.sumthirdparty AS thirdparty,    obpay.sumgl AS gl,    SUM(ob.netamount_after_vat) - (      obpay.sumother + obpay.sumvoucher + obpay.sumgl + obpay.sumthirdparty + obpay.sumtransfer + obpay.sumcreditcard + obpay.sumcash    ) AS diff  FROM    view_pos_ob_header AS ob    LEFT JOIN (      SELECT        ob.txdate,        ifnull(ROUND(sum(IF(rm.is_cash = 'Y', obpay.amount, 0)), 2), 0) AS sumcash,        ifnull(ROUND(sum(IF(rm.is_creditcard = 'Y', obpay.amount, 0)), 2), 0) AS sumcreditcard,        ifnull(ROUND(sum(IF(rm.is_voucher = 'Y', obpay.amount, 0)), 2), 0) AS sumvoucher,        ifnull(ROUND(sum(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 2), 0) AS sumtransfer,        ifnull(ROUND(sum(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 2), 0) AS sumthirdparty,        ifnull(ROUND(sum(IF(rm.is_gl = 'Y', obpay.amount, 0)), 2), 0) AS sumgl,        ifnull(          ROUND(            sum(              IF(                rm.is_cash = 'N'                AND rm.is_creditcard = 'N'                AND rm.is_voucher = 'N'                AND rm.is_transfer = 'N'                AND rm.is_thirdparty = 'N'                AND rm.is_gl = 'N',                obpay.amount,                0              )            ),            2          ),          0        ) AS sumother      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid        LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id      WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.txtype IN ('POSOB')      GROUP BY        ob.txdate    ) AS obpay ON ob.txdate = obpay.txdate    LEFT JOIN (      SELECT        ob.txdate,        sum(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS sum_quantity      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid      WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.txtype IN ('POSOB')      GROUP BY        ob.txdate    ) AS obmat ON ob.txdate = obmat.txdate  WHERE    $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.txtype = 'POSOB'  GROUP BY    txdate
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

## POSR/20/filter_posr20.jsp — POSR20 รายละเอียดปิดสิ้นวัน - ตามวันที่

- เมนู: POSR20 รายละเอียดปิดสิ้นวัน - ตามวันที่
- ไฟล์ filter: `reportdefault/POSR/20/filter_posr20.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/20/report_posr20.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `filter_fromdate` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `txdate` ; `report_by` ; `report_by` 
- fields: code, name, txdate, txno, quantity, amount, extra_discount_amount, netamount_before_vat, vat, netamount_after_vat, sumcash, sumcreditcard, sumtransfer, sumother, sumgl, total_cash_amount, total_creditcard, total_deposit_amount, total_other, total_gl, STATUS
- variables (สูตรรวม/คำนวณ): `doc_count_exrefno` Count/Group = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `count` DistinctCount = ``; `countdetail` Count = ``; `count_outlet` Sum = ``; `no` Sum = ``; `count_outlet2` Sum/Group = ``; `sum_quantity` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_extra` Sum/Group = ``; `sum_net_beforevat` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_net_aftervat` Sum/Group = ``; `sum_sumcash` Sum/Group = ``; `sum_sumcreditcard` Sum/Group = ``; `sum_sumtransfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `sum_sumgl` Sum/Group = ``; `sum_total_cash` Sum/Group = ``; `sum_total_creditcard` Sum/Group = ``; `sum_total_deposit` Sum/Group = ``; `sum_total_other` Sum/Group = ``; `sum_quantity_1` Sum = ``; `sum_amount_1` Sum = ``; `sum_extra_1` Sum = ``; `sum_net_beforevat_1` Sum = ``; `sum_vat_1` Sum = ``; `sum_net_aftervat_1` Sum = ``; `sum_sumcash_1` Sum = ``; `sum_sumcreditcard_1` Sum = ``; `sum_sumtransfer_1` Sum = ``; `sum_other_1` Sum = ``; `sum_sumgl_1` Sum = ``; `sum_total_cash_1` Sum = ``; `sum_total_creditcard_1` Sum = ``; `sum_total_deposit_1` Sum = ``; `sum_total_other_1` Sum = ``

#### `reportdefault/POSR/20/report_posr20_sub.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `filter_fromdate` String; `txdate` String; `BUSINESSENTITYID` String = `""`
- fields: code, name, txdate, txno, quantity, amount, extra_discount_amount, netamount_before_vat, vat, netamount_after_vat, sumcash, sumcreditcard, sumtransfer, sumother, sumgl, total_cash_amount, total_creditcard, total_deposit_amount, total_other, total_gl, status
- variables (สูตรรวม/คำนวณ): `doc_count_exrefno` Count/Group = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `count` DistinctCount = ``; `countdetail` Count = ``; `count_outlet` Sum = ``; `no` Sum = ``; `count_outlet2` Sum/Group = ``; `sum_quantity` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_extra` Sum/Group = ``; `sum_net_beforevat` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_net_aftervat` Sum/Group = ``; `sum_sumcash` Sum/Group = ``; `sum_sumcreditcard` Sum/Group = ``; `sum_sumtransfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `sum_sumgl` Sum/Group = ``; `sum_total_cash` Sum/Group = ``; `sum_total_creditcard` Sum/Group = ``; `sum_total_deposit` Sum/Group = ``; `sum_total_other` Sum/Group = ``; `sum_quantity_1` Sum = ``; `sum_amount_1` Sum = ``; `sum_extra_1` Sum = ``; `sum_net_beforevat_1` Sum = ``; `sum_vat_1` Sum = ``; `sum_net_aftervat_1` Sum = ``; `sum_sumcash_1` Sum = ``; `sum_sumcreditcard_1` Sum = ``; `sum_sumtransfer_1` Sum = ``; `sum_other_1` Sum = ``; `sum_sumgl_1` Sum = ``; `sum_total_cash_1` Sum = ``; `sum_total_creditcard_1` Sum = ``; `sum_total_deposit_1` Sum = ``; `sum_total_other_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR20)

- REPORTCODE: `POSR20`
- REPORTNAME: `POSR20`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `txdate,outletcode,outletname,txno,quantity,amount,extra_discount_amount,netamount_before_vat,vat,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,total_cash,total_creditcard,total_deposit_amount,total_other,total_gl_amount,status`
- HEADERCAPTION: `วันที่,รหัสจุดขาย,ชื่อจุดขาย,เลขที่,จำนวนบิล,มูลค่า,ส่วนลดเพิ่มเติม,ราคาก่อน vat,vat,มูลค่าสุทธิ,ยอดรับเงินสด,ยอดรับบัตรเครดิต,ยอดรับเงินโอน,ยอดรับอื่นๆ,ยอดหักรับคืน,ปิดสิ้นวันเงินสด,ปิดสิ้นวันบัตรเครดิต,ปิดสิ้นวันเงินโอน,ปิดสิ้นวันอื่นๆ,ปิดสิ้นวันหักรับคืน,สถานะปิดสิ้นวัน`
- backup_reportname
: ` `

```sql
SELECT    dat.CODE AS outletcode,    dat.NAME AS outletname,    dat.txdate,    dat.txno as txno,    CASE      WHEN dat.txno LIKE '%PDE%' THEN        dat.txno      ELSE        ''    END AS txno,    sum(dat.ob_quantity) AS quantity,    sum(dat.amount) AS amount,    sum(dat.extra_discount_amount) AS extra_discount_amount,    sum(dat.netamount_before_vat) AS netamount_before_vat,    sum(dat.vat_amount) AS vat,    sum(dat.netamount_after_vat) AS netamount_after_vat,    sum(pay.sumcash) AS sumcash,    sum(pay.sumcreditcard) AS sumcreditcard,    sum(pay.sumtransfer) AS sumtransfer,    sum(pay.sumother) AS sumother,    sum(pay.sumgl) AS sumgl,    dat.total_cash_amount AS total_cash,    dat.total_creditcard AS total_creditcard,    dat.total_deposit_amount AS total_deposit_amount,    dat.total_other AS total_other,    dat.total_gl AS total_gl_amount,    dat.STATUS  FROM    (      SELECT CODE,        NAME,        dntxno AS txno,        g_dntxno AS g_dntxno,        txdate,        txtype,        sum(quantity) AS ob_quantity,        sum(amount) AS amount,        sum(extra_discount_amount) AS extra_discount_amount,        sum(netamount_before_vat) AS netamount_before_vat,        sum(vat_amount) AS vat_amount,        sum(netamount_after_vat) AS netamount_after_vat,        total_cash AS total_cash_amount,        total_creditcard,        total_deposit_amount,        total_other,        total_gl,        STATUS      FROM        (          SELECT            IF(dn.outletcode <> '', dn.outletcode, ob.outletcode) AS CODE,            IF(dn.outletname <> '', dn.outletname, ob.outletname) AS NAME,            IF(dn.txno <> '', dn.txno, ob.txno) AS dntxno,            IF(dn.txno <> '', dn.txno, 'POSOB') AS g_dntxno,            ob.txno,            ob.txdate,            ob.txtype,            obmat.detailorderno,            IF(obmat.stocktypename = 'Normal Stock Item', obmat.quantity, 0) AS quantity,            obmat.materialcode,            obmat.materialname,            obmat.amount,            obmat.extra_discount_amount,            obmat.netamount_before_vat,            obmat.vat_amount,            obmat.netamount_after_vat,            popo.cash AS total_cash,            popo.creditcard AS total_creditcard,            popo.transfer AS total_deposit_amount,            popo.other AS total_other,            popo.gl AS total_gl,            dn.STATUS          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_material AS obmat ON obmat.posoutbounddeliveryid = ob.id            LEFT JOIN posdayendposdayendpaymentitem AS dnp ON dnp.flow_refdocno = ob.txno            LEFT JOIN posdayendposdayend AS dn ON dn.id = dnp.posdayendid            LEFT JOIN (              SELECT                posdayendid,                sum(cash) AS cash,                sum(creditcard) AS creditcard,                sum(transfer) AS transfer,                sum(gl) AS gl,                sum(other) AS other              FROM                (                  SELECT                    posdayendid,                    medium_amount,                    receivemethodcode,                    receivemethodname,                    IF(is_cash = 'Y', medium_amount, 0.00) AS cash,                    IF(is_creditcard = 'Y', medium_amount, 0.00) AS creditcard,                    IF(is_transfer = 'Y', medium_amount, 0.00) AS transfer,                    IF(is_gl = 'Y', medium_amount, 0.00) AS gl,                    IF(                      is_cash != 'Y',                      IF(is_creditcard != 'Y', IF(is_transfer != 'Y', IF(is_gl != 'Y', medium_amount, 0.00), 0.00), 0.00),                      0.00                    ) AS other                  FROM                    posdayendposdayendpaymentitem a                    LEFT JOIN receivemethodreceivemethod b ON a.receivemethodid = b.id                ) AS kol              GROUP BY                posdayendid            ) AS popo ON popo.posdayendid = dn.id          WHERE            TRUE            AND ob.txtype = 'POSOB'            AND ob.STATUS NOT IN ('cancel', '')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obmat.detailorderno          ORDER BY            ob.txno        ) AS top      GROUP BY        dntxno,        CODE      ORDER BY        txno    ) AS dat    LEFT JOIN (      SELECT        txdate,        dntxno AS txno,        outletcode,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumtransfer) AS sumtransfer,        sum(sumother) AS sumother,        sum(sumgl) AS sumgl,        sum(sumcash) + sum(sumcreditcard) + sum(sumtransfer) + sum(sumother) + sum(sumgl) AS sumall      FROM        (          SELECT            ob.txno AS txno,            ob.outletcode,            ob.txdate,            IF(dn.txno <> '', dn.txno, ob.txno) AS dntxno,            ifnull(round(IF(rm.is_cash = 'Y', payitem.amount, 0), 2), 0) AS sumcash,            ifnull(round(IF(rm.is_creditcard = 'Y', payitem.amount, 0), 2), 0) AS sumcreditcard,            ifnull(round(IF(rm.is_transfer = 'Y', payitem.amount, 0), 2), 0) AS sumtransfer,            ifnull(round(IF(rm.is_voucher = 'Y', payitem.amount, 0), 2), 0) + ifnull(round(IF(rm.is_check = 'Y', payitem.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'Y', payitem.amount, 0), 2), 0) AS sumother,            ifnull(round(IF(rm.is_gl = 'Y', payitem.amount, 0), 2), 0) AS sumgl          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_material AS obmat ON obmat.posoutbounddeliveryid = ob.id            LEFT JOIN view_pos_ob_paymentitem AS payitem ON payitem.posoutbounddeliveryid = ob.id            LEFT JOIN receivemethodreceivemethod AS rm ON rm.CODE = payitem.receivemethodcode            LEFT JOIN posdayendposdayendpaymentitem AS dnp ON dnp.flow_refdocno = ob.txno            LEFT JOIN posdayendposdayend AS dn ON dn.id = dnp.posdayendid          WHERE            TRUE            AND ob.txtype = 'POSOB'            AND ob.STATUS NOT IN ('cancel', '')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            payitem.detailorderno          ORDER BY            ob.txno        ) AS top      GROUP BY        dntxno    ) AS pay ON pay.txno = dat.txno  GROUP BY    dat.txdate  ORDER BY    dat.txdate;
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

## POSR/21/filter_posr21.jsp — POSR21 รายละเอียดปิดสิ้นวัน - ตามจุดขาย

- เมนู: POSR21 รายละเอียดปิดสิ้นวัน - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSR/21/filter_posr21.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/21/POSR21.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `filter_fromdate` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_todate` String = `""`; `report_by` ; `report_by` 
- fields: code, name, txdate, txno, quantity, amount, extra_discount_amount, netamount_before_vat, vat, netamount_after_vat, sumcash, sumcreditcard, sumtransfer, sumother, sumgl, total_cash_amount, total_creditcard, total_deposit_amount, total_other, total_gl, status
- variables (สูตรรวม/คำนวณ): `doc_count_exrefno` Count/Group = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `count` DistinctCount = ``; `countdetail` Count = ``; `count_outlet` Sum = ``; `no` Sum = ``; `count_outlet2` Sum/Group = ``; `sum_quantity` Sum/Group = ``; `sum_amount` Sum/Group = ``; `sum_extra` Sum/Group = ``; `sum_net_beforevat` Sum/Group = ``; `sum_vat` Sum/Group = ``; `sum_net_aftervat` Sum/Group = ``; `sum_sumcash` Sum/Group = ``; `sum_sumcreditcard` Sum/Group = ``; `sum_sumtransfer` Sum/Group = ``; `sum_other` Sum/Group = ``; `sum_sumgl` Sum/Group = ``; `sum_total_cash` Sum/Group = ``; `sum_total_creditcard` Sum/Group = ``; `sum_total_deposit` Sum/Group = ``; `sum_total_other` Sum/Group = ``; `sum_quantity_1` Sum = ``; `sum_amount_1` Sum = ``; `sum_extra_1` Sum = ``; `sum_net_beforevat_1` Sum = ``; `sum_vat_1` Sum = ``; `sum_net_aftervat_1` Sum = ``; `sum_sumcash_1` Sum = ``; `sum_sumcreditcard_1` Sum = ``; `sum_sumtransfer_1` Sum = ``; `sum_other_1` Sum = ``; `sum_sumgl_1` Sum = ``; `sum_total_cash_1` Sum = ``; `sum_total_creditcard_1` Sum = ``; `sum_total_deposit_1` Sum = ``; `sum_total_other_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR21)

- REPORTCODE: `POSR21`
- REPORTNAME: `POSR21`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,txdate,txno,quantity,amount,extra_discount_amount,netamount_before_vat,vat,netamount_after_vat,sumcash,sumcreditcard,sumtransfer,sumother,sumgl,total_cash,total_creditcard,total_deposit_amount,total_other,total_gl_amount,status`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,เลขที่,จำนวนบิล,มูลค่า,ส่วนลดเพิ่มเติม,ราคาก่อน vat,vat,มูลค่าสุทธิ,เงินสดจากบิลขาย,บัตรเครดิตจากบิลขาย,เงินโอนจากบิลขาย,อื่นๆจากบิลขาย,หักรับคืนจากบิลขาย,เงินสดจากปิดสิ้นวัน,บัตรเครดิตเงินสดจากปิดสิ้นวัน,เงินโอนจากปิดสิ้นวัน,อื่นๆจากปิดสิ้นวัน,หักรับคืนจากปิดสิ้นว…`
- backup_reportname
: ` `

```sql
SELECT    dat.CODE AS outletcode,    dat.NAME AS outletname,    concat(dat.CODE, ' ', dat.NAME) AS outlet,    dat.txdate,    dat.txno as txno,    CASE      WHEN dat.txno LIKE '%PDE%' THEN        dat.txno      ELSE        ''    END AS txno,    sum(dat.ob_quantity) AS quantity,    sum(dat.amount) AS amount,    sum(dat.extra_discount_amount) AS extra_discount_amount,    sum(dat.netamount_before_vat) AS netamount_before_vat,    sum(dat.vat_amount) AS vat,    sum(dat.netamount_after_vat) AS netamount_after_vat,    sum(pay.sumcash) AS sumcash,    sum(pay.sumcreditcard) AS sumcreditcard,    sum(pay.sumtransfer) AS sumtransfer,    sum(pay.sumother) AS sumother,    sum(pay.sumgl) AS sumgl,    dat.total_cash_amount AS total_cash,    dat.total_creditcard AS total_creditcard,    dat.total_deposit_amount AS total_deposit_amount,    dat.total_other AS total_other,    dat.total_gl AS total_gl_amount,    dat.STATUS  FROM    (      SELECT CODE,        NAME,        dntxno AS txno,        g_dntxno AS g_dntxno,        txdate,        txtype,        sum(quantity) AS ob_quantity,        sum(amount) AS amount,        sum(extra_discount_amount) AS extra_discount_amount,        sum(netamount_before_vat) AS netamount_before_vat,        sum(vat_amount) AS vat_amount,        sum(netamount_after_vat) AS netamount_after_vat,        total_cash AS total_cash_amount,        total_creditcard,        total_deposit_amount,        total_other,        total_gl,        STATUS      FROM        (          SELECT            IF(dn.outletcode <> '', dn.outletcode, ob.outletcode) AS CODE,            IF(dn.outletname <> '', dn.outletname, ob.outletname) AS NAME,            IF(dn.txno <> '', dn.txno, ob.txno) AS dntxno,            IF(dn.txno <> '', dn.txno, 'POSOB') AS g_dntxno,            ob.txno,            ob.txdate,            ob.txtype,            obmat.detailorderno,            IF(obmat.stocktypename = 'Normal Stock Item', obmat.quantity, 0) AS quantity,            obmat.materialcode,            obmat.materialname,            obmat.amount,            obmat.extra_discount_amount,            obmat.netamount_before_vat,            obmat.vat_amount,            obmat.netamount_after_vat,            popo.cash AS total_cash,            popo.creditcard AS total_creditcard,            popo.transfer AS total_deposit_amount,            popo.other AS total_other,            popo.gl AS total_gl,            dn.STATUS          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_material AS obmat ON obmat.posoutbounddeliveryid = ob.id            LEFT JOIN posdayendposdayendpaymentitem AS dnp ON dnp.flow_refdocno = ob.txno            LEFT JOIN posdayendposdayend AS dn ON dn.id = dnp.posdayendid            LEFT JOIN (              SELECT                posdayendid,                sum(cash) AS cash,                sum(creditcard) AS creditcard,                sum(transfer) AS transfer,                sum(gl) AS gl,                sum(other) AS other              FROM                (                  SELECT                    posdayendid,                    medium_amount,                    receivemethodcode,                    receivemethodname,                    IF(is_cash = 'Y', medium_amount, 0.00) AS cash,                    IF(is_creditcard = 'Y', medium_amount, 0.00) AS creditcard,                    IF(is_transfer = 'Y', medium_amount, 0.00) AS transfer,                    IF(is_gl = 'Y', medium_amount, 0.00) AS gl,                    IF(                      is_cash != 'Y',                      IF(is_creditcard != 'Y', IF(is_transfer != 'Y', IF(is_gl != 'Y', medium_amount, 0.00), 0.00), 0.00),                      0.00                    ) AS other                  FROM                    posdayendposdayendpaymentitem a                    LEFT JOIN receivemethodreceivemethod b ON a.receivemethodid = b.id                ) AS kol              GROUP BY                posdayendid            ) AS popo ON popo.posdayendid = dn.id          WHERE            TRUE            AND ob.txtype = 'POSOB'            AND ob.STATUS NOT IN ('cancel', '')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            obmat.detailorderno          ORDER BY            ob.txno        ) AS top      GROUP BY        dntxno,        CODE      ORDER BY        txno    ) AS dat    LEFT JOIN (      SELECT        txdate,        dntxno AS txno,        outletcode,        sum(sumcash) AS sumcash,        sum(sumcreditcard) AS sumcreditcard,        sum(sumtransfer) AS sumtransfer,        sum(sumother) AS sumother,        sum(sumgl) AS sumgl,        sum(sumcash) + sum(sumcreditcard) + sum(sumtransfer) + sum(sumother) + sum(sumgl) AS sumall      FROM        (          SELECT            ob.txno AS txno,            ob.outletcode,            ob.txdate,            IF(dn.txno <> '', dn.txno, ob.txno) AS dntxno,            ifnull(round(IF(rm.is_cash = 'Y', payitem.amount, 0), 2), 0) AS sumcash,            ifnull(round(IF(rm.is_creditcard = 'Y', payitem.amount, 0), 2), 0) AS sumcreditcard,            ifnull(round(IF(rm.is_transfer = 'Y', payitem.amount, 0), 2), 0) AS sumtransfer,            ifnull(round(IF(rm.is_voucher = 'Y', payitem.amount, 0), 2), 0) + ifnull(round(IF(rm.is_check = 'Y', payitem.amount, 0), 2), 0) + ifnull(round(IF(rm.is_thirdparty = 'Y', payitem.amount, 0), 2), 0) AS sumother,            ifnull(round(IF(rm.is_gl = 'Y', payitem.amount, 0), 2), 0) AS sumgl          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_material AS obmat ON obmat.posoutbounddeliveryid = ob.id            LEFT JOIN view_pos_ob_paymentitem AS payitem ON payitem.posoutbounddeliveryid = ob.id            LEFT JOIN receivemethodreceivemethod AS rm ON rm.CODE = payitem.receivemethodcode            LEFT JOIN posdayendposdayendpaymentitem AS dnp ON dnp.flow_refdocno = ob.txno            LEFT JOIN posdayendposdayend AS dn ON dn.id = dnp.posdayendid          WHERE            TRUE            AND ob.txtype = 'POSOB'            AND ob.STATUS NOT IN ('cancel', '')            AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          GROUP BY            ob.txno,            payitem.detailorderno          ORDER BY            ob.txno        ) AS top      GROUP BY        dntxno    ) AS pay ON pay.txno = dat.txno  GROUP BY    dat.CODE  ORDER BY    dat.CODE;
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

## POSR/22/filter_dayend_3.jsp — POSR22 สรุปยอดปิดสิ้นวัน - ตามวันที่

- เมนู: POSR22 สรุปยอดปิดสิ้นวัน - ตามวันที่
- ไฟล์ filter: `reportdefault/POSR/22/filter_dayend_3.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `sort_order1`, `todate`, `usermenuid`, `xmlFileName`
- เรียก jasper: `POSR22.jrxml`

#### `reportdefault/POSR/22/POSR22.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_saleoutlet` String; `filter_sortder` String = `"%"`; `todate` String; `fromdate` String; `outletcode` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `report_by` ; `report_by` 
- fields: outletid, CODE, NAME, txno, txdate, bill, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, total_cash_amount, total_creditcard_amount, total_other_amount, total_voucher_amount, total_transfer, outlet, success, wait, diff
- variables (สูตรรวม/คำนวณ): `doc_count_txno` DistinctCount/Group = ``; `doc_count_exrefno` Count/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `tt_amount` Sum = ``; `tt_vat` Sum = ``; `tt_dis` Sum = ``; `sum_outlet` Sum = ``; `sum_success` Sum = ``; `sum_wait` Sum = ``; `sum_diff` Sum = ``; `tt_netamount` Sum = ``; `tt_amout_before_vat` Sum = ``; `countdetail` Count = ``; `count_data` Sum/Group = ``; `total_other` Sum = ``; `tt_extra_discount_amount` Sum = ``; `sum_transfer` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR22)

- REPORTCODE: `POSR22`
- REPORTNAME: `POSR22`
- PARAMETERFIELDNAME: `fromdate,todate,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,outlet_all,outlet_status_success,outlet_status_wait,outlet_no_dayend,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,total_cash_amount,total_creditcard_amount,total_other_amount,total_gl_amount`
- HEADERCAPTION: `txdate,outlet_all,outlet_status_success,outlet_status_wait,outlet_no_dayend,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,total_cash_amount,total_creditcard_amount,total_other_amount,total_gl_amount`
- backup_reportname
: ` `

```sql
SELECT    ob.txdate AS txdate,    count(DISTINCT ob.outletcode) AS outlet_all,    ifnull(a.success, 0) AS outlet_status_success,    ifnull(b.wait, 0) AS outlet_status_wait,    (      ifnull(count(DISTINCT ob.outletcode), 0) - (ifnull(a.success, 0) + ifnull(b.wait, 0))    ) AS outlet_no_dayend,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount_after_vat,    ifnull(day_end.total_cash_amount, 0) AS total_cash_amount,    ifnull(day_end.total_creditcard_amount, 0) AS total_creditcard_amount,    (ifnull(day_end.total_other_amount, 0) + ifnull(day_end.total_voucher_amount, 0)) AS total_other_amount,    0 AS total_gl_amount  FROM    view_pos_ob_header AS ob    LEFT JOIN temp_pos17 AS day_end ON day_end.txdate = ob.txdate    LEFT JOIN (      SELECT        sum(ob.STATUS) AS success,        ob.txdate      FROM        (          (            SELECT              ob.id,              ob.txdate,              b.saledate,              ob.outletcode,              (IF(b.STATUS = 'success', 1, 0)) AS STATUS            FROM              view_pos_ob_header ob              LEFT JOIN (                SELECT                  ob.txdate,                  ob.saledate,                  ob.outletid,                  ob.STATUS,                  ob.txno                FROM                  view_pos_dayend_header ob                  LEFT JOIN view_pos_dayend_payment item ON ob.id = item.posdayendid                WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND                  ob.saledate >= $P!{fromdate}                  AND ob.saledate <= $P!{todate}                  AND ob.STATUS = 'success'                  AND item.flow_refdoctype = 'POSOB'                GROUP BY                  ob.outletid,                  ob.txdate,                  ob.txno              ) AS b ON ob.outletid = b.outletid              AND ob.txdate = b.saledate              AND b.STATUS NOT IN ('cancel', '')            WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND              b.saledate IS NOT NULL            GROUP BY              b.outletid,              b.txdate,              b.txno          )        ) AS ob      WHERE        $P!{ExternalWhereClause}      GROUP BY        ob.txdate    ) AS a ON ob.txdate = a.txdate    LEFT JOIN (      SELECT        sum(ob.STATUS) AS wait,        ob.txdate      FROM        (          (            SELECT              ob.id,              ob.txdate,              b.saledate,              ob.outletcode,              (IF(b.STATUS = 'wait', 1, 0)) AS STATUS            FROM              view_pos_ob_header ob              LEFT JOIN (                SELECT                  ob.txdate,                  ob.saledate,                  ob.outletid,                  ob.STATUS,                  ob.txno                FROM                  view_pos_dayend_header ob                  LEFT JOIN view_pos_dayend_payment item ON ob.id = item.posdayendid                WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND                  ob.saledate >= $P!{fromdate}                  AND ob.saledate <= $P!{todate}                  AND ob.STATUS = 'wait'                  AND item.flow_refdoctype = 'POSOB'                GROUP BY                  ob.outletid,                  ob.txdate,                  ob.txno              ) AS b ON ob.outletid = b.outletid              AND ob.txdate = b.saledate              AND b.STATUS NOT IN ('cancel', '')            WHERE ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND              b.saledate IS NOT NULL            GROUP BY              b.outletid,              b.txdate,              b.txno          )        ) AS ob      WHERE        $P!{ExternalWhereClause}      GROUP BY        ob.txdate    ) AS b ON ob.txdate = b.txdate  WHERE    TRUE    AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.STATUS NOT IN ('cancel', '')    AND ob.txtype = 'POSOB'  GROUP BY    ob.txdate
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

## POSR/23/filter_dayend_4.jsp — POSR23 สรุปยอดปิดสิ้นวัน - ตามจุดขาย

- เมนู: POSR23 สรุปยอดปิดสิ้นวัน - ตามจุดขาย
- ไฟล์ filter: `reportdefault/POSR/23/filter_dayend_4.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/23/POSR23.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `fromdate` String; `outletcode` String; `filter_fromdate` String = `"01-01-2013"`; `todate` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `report_by` ; `report_by` 
- fields: code, name, bill, txno, txdate, dayend_success, dayend_wait, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, total_cash, total_creditcard, total_transfer, total_voucher, total_other, status, diff
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `SUM_amount_exrefno` Sum/Group = ``; `SUM_discount_exrefno` Count/Group = ``; `SUM_vat_exrefno` Sum/Group = ``; `SUM_netamont_exrefno` Count/Group = ``; `doc_count_exrefno` Count/Group = ``; `SUM_amount_total` Sum = ``; `SUM_discount_total` Sum = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `Totalvoucher` Sum = ``; `count` DistinctCount = ``; `sumbill` Sum = ``; `countdetail` DistinctCount = ``; `total_bill` Sum = ``; `total_quantity` Sum = ``; `total_amount` Sum = ``; `total_discount_amount` Sum = ``; `total_vat_amount` Sum = ``; `tt_amout_before_vat` Sum = ``; `count_outlet` Sum/Group = ``; `total_other` Sum = ``; `total_extra_discount_amount` Sum = ``; `total_transfer` Sum = ``; `total_dn_success` Sum = ``; `total_dn_wait` Sum = ``; `sum_diff` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR23)

- REPORTCODE: `POSR23`
- REPORTNAME: `POSR23`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txdate,outletcode,outletname,bill,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,dayend_txno,dayend_status,total_cash_amount,total_creditcard_amount,total_other_amount,total_gl_amount`
- HEADERCAPTION: `txdate,outletcode,outletname,bill,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,dayend_txno,dayend_status,total_cash_amount,total_creditcard_amount,total_other_amount,total_gl_amount`
- backup_reportname
: ` `

```sql
SELECT    ob.outletcode AS outletcode,    ob.outletname AS outletname,    count(ob.txno) AS bill,    ob.txdate AS txdate,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount_after_vat,    ifnull(day_end.dn_txno, '-') AS dayend_txno,    ifnull(day_end.STATUS, 'not dayend') AS dayend_status,    ifnull(day_end.total_cash_amount, 0) AS total_cash_amount,    ifnull(day_end.total_creditcard_amount, 0) AS total_creditcard_amount,    (ifnull(day_end.total_voucher_amount, 0) + ifnull(day_end.total_other, 0)) AS total_other_amount,    0 AS total_gl_amount  FROM    view_pos_ob_header AS ob    LEFT JOIN (      SELECT        dayend.txdate,        dayend.outletcode,        dayend.STATUS,        dayend.dn_txno,        sum(dayend.total_cash) AS total_cash_amount,        sum(dayend.total_creditcard) AS total_creditcard_amount,        sum(dayend.total_voucher) AS total_voucher_amount,        sum(dayend.total_other) AS total_other      FROM        (          SELECT            ob.txdate,            ob.outletcode,            dn.txno AS dn_txno,            dn.total_cash,            dn.total_creditcard,            0 AS total_voucher,            dn.STATUS,            dn.total_other          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_dayend_header AS dn ON ob.outletcode = dn.outletcode            AND ob.txdate = dn.txdate          WHERE            TRUE            AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND ob.txtype = 'POSOB'            AND dn.STATUS NOT IN ('cancel', '')          GROUP BY            dn.outletcode,            dn.txno        ) AS dayend      GROUP BY        dayend.outletcode,        dayend.dn_txno    ) AS day_end ON day_end.outletcode = ob.outletcode  WHERE    TRUE    AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.txtype = 'POSOB'    AND ob.STATUS NOT IN ('cancel', '')  GROUP BY    ob.outletcode,    day_end.dn_txno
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

## POSR/24/filter_pos_listing_addDayEnd.jsp — POSR24 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ประจำวัน

- เมนู: POSR24 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ประจำวัน
- ไฟล์ filter: `reportdefault/POSR/24/filter_pos_listing_addDayEnd.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `jrQueryClassName`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `usermenuid`, `xmlFileName`
- เรียก jasper: `POSR24.jrxml`

#### `reportdefault/POSR/24/POSR24.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_as_of` String = `""`; `_badges_filter_saleoutlet` String = `""`; `report_by` ; `report_by` 
- fields: code, name, txdate, bill, sum_quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumthirdparty, sumother, sumgl, total_cash_amount, total_creditcard_amount, total_transfer, total_voucher_amount, total_other_amount, dnstatus, diff
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `SUM_amount_exrefno` Sum/Group = ``; `SUM_discount_exrefno` Count/Group = ``; `SUM_vat_exrefno` Sum/Group = ``; `SUM_netamont_exrefno` Count/Group = ``; `doc_count_exrefno` Count/Group = ``; `SUM_discount_total` Sum = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `total_other` Sum = ``; `count` DistinctCount = ``; `sumbill` Sum = ``; `countdetail` Count = ``; `total_bill` Sum = ``; `total_amount` Sum = ``; `total_discount_amount` Sum = ``; `total_vat_amount` Sum = ``; `total_quantity` Sum = ``; `SUM_amount_total` Sum = ``; `count_outlet` Sum = ``; `no` Sum = ``; `count_outlet2` Sum/Group = ``; `total_cash_amount_dn` Sum = ``; `total_voucher_amount_dn` Sum = ``; `total_credit_card_amount_dn` Sum = ``; `tt_amout_before_vat` Sum = ``; `sum_netamount_before_total` Sum = ``; `total_transfer` Sum = ``; `total_other_amount_dn_1` Sum = ``; `total_extra_discount_amount` Sum = ``; `total_gl` Sum = ``; `total_transfer_dn` Sum = ``; `sum_diff` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR24)

- REPORTCODE: `POSR24`
- REPORTNAME: `POSR24`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `outletcode,outletname,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,gl,dayend_cash_amount,dayend_creditcard_amount,dayend_other_amount,status`
- HEADERCAPTION: `outletcode,outletname,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,gl,dayend_cash_amount,dayend_creditcard_amount,dayend_other_amount,status`
- backup_reportname
: ` `

```sql
SELECT    sub_table.txdate,    sub_table.CODE AS outletcode,    sub_table.NAME AS outletname,    sub_table.bill,    sub_table.sum_quantity AS quantity,    sub_table.amount,    sub_table.discount_amount,    sub_table.extra_discount_amount,    sub_table.netamount_before_vat,    sub_table.vat_amount,    sub_table.netamount AS netamount_after_vat,    sub_table.sumcash AS cash,    sub_table.sumcreditcard AS creditcard,    sub_table.sumtransfer AS transfer,    (sub_table.sumvoucher + sub_table.sumthirdparty + sub_table.sumother) AS other,    sub_table.sumgl AS gl,    ifnull(dn.total_cash, 0) AS dayend_cash_amount,    ifnull(dn.total_creditcard, 0) AS dayend_creditcard_amount,    ifnull(dn.total_other, 0) AS dayend_other_amount,    ifnull(dn.STATUS, 'not dayend') AS STATUS  FROM    (      SELECT        ob.outletid AS id,        ob.outletcode AS CODE,        ob.outletname AS NAME,        ob.txno,        ob.txdate,        count(ob.txno) AS bill,        obmat.sum_quantity,        IF(          obmat.sum_quantity <> 0,          round((round(SUM(ob.amount), 2)) / (round(obmat.sum_quantity, 2)), 2),          0        ) AS price,        sum(ob.amount) AS amount,        sum(ob.discount_amount) AS discount_amount,        sum(ob.vat_amount) AS vat_amount,        sum(ob.netamount_after_vat) AS netamount,        sum(ob.netamount_before_vat) AS netamount_before_vat,        sum(ob.extra_discount_amount) AS extra_discount_amount,        round(obpay.sumcash, 2) AS sumcash,        round(obpay.sumcreditcard, 2) AS sumcreditcard,        round(obpay.sumvoucher, 2) AS sumvoucher,        round(obpay.sumthirdparty, 2) AS sumthirdparty,        round(obpay.sumtransfer, 2) AS sumtransfer,        round(obpay.sumother, 2) AS sumother,        round(obpay.sumgl, 2) AS sumgl      FROM        view_pos_ob_header AS ob        LEFT JOIN (          SELECT            ob.txdate,            ob.outletid,            ifnull(              round(                sum(IF(rm.is_cash = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),                2              ),              0            ) AS sumcash,            ifnull(              round(                sum(IF(rm.is_creditcard = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),                2              ),              0            ) AS sumcreditcard,            ifnull(              round(                sum(IF(rm.is_voucher = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),                2              ),              0            ) AS sumvoucher,            ifnull(round(sum(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 2), 0) AS sumthirdparty,            ifnull(round(sum(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 2), 0) AS sumtransfer,            ifnull(round(sum(IF(rm.is_gl = 'Y', obpay.amount, 0)), 2), 0) AS sumgl,            ifnull(              sum(                IF(                  rm.is_cash = 'N'                  AND rm.is_creditcard = 'N'                  AND rm.is_voucher = 'N'                  AND rm.is_transfer = 'N'                  AND rm.is_thirdparty = 'N'                  AND rm.is_gl = 'N',                  obpay.amount,                  0                )              ),              0            ) AS sumother          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid            LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id          WHERE            $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND ob.STATUS NOT IN ('cancel', '')          GROUP BY            ob.txdate,            ob.outletid        ) AS obpay ON ob.outletid = obpay.outletid        LEFT JOIN (          SELECT            ob.txdate,            sum(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS sum_quantity,            ob.outletid AS outletid          FROM            view_pos_ob_header AS ob            LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid          WHERE            $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)            AND ob.STATUS NOT IN ('cancel', '')          GROUP BY            ob.outletid        ) AS obmat ON ob.outletid = obmat.outletid      WHERE        TRUE        AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.STATUS NOT IN ('cancel', '')      GROUP BY        CODE    ) AS sub_table    LEFT JOIN posdayendposdayend dn ON sub_table.id = dn.outletid    AND sub_table.txdate = dn.txdate WHERE dn.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) 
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

## POSR/25/filter_pos_listing_addMonthEnd.jsp — POSR25 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ตามช่วงวัน

- เมนู: POSR25 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ตามช่วงวัน
- ไฟล์ filter: `reportdefault/POSR/25/filter_pos_listing_addMonthEnd.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `dnstatus`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere2`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `obtxtype`, `outletcode`, `param_property`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `show_movementtype`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/25/POSR25.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_saleoutlet` String; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movementtype` String; `filter_DocCategory_type` String = `"%"`; `filter_branch` String = `"%"`; `filter_storage_location` String = `"%"`; `filter_delivery_place` String = `"%"`; `filter_outlet` String = `""`; `filter_salesperson` String = `""`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `externalOutlet` String; `filter_as_of` String = `"01-01-2013"`; `externalSQLWhere2` String = `"1=1"`; `show_movementtype` String; `filter_fromdate` String = `"31-12-2013"`; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\pos_listing\\"`; `externalSQLWhere` String; `outletcode` String; `fromdate` String; `todate` String; `dnstatus` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_movementtype` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_status` String = `""`; `report_by` ; `report_by` 
- fields: code, name, txno, txdate, bill, amount, discount_amount, extra_discount_amount, vat_amount, netamount, netamount_before_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumthirdparty, sumgl, sumother, quantity, total_cash_amount, total_creditcard_amount, total_transfer, total_voucher_amount, total_other_amount, dnstatus
- variables (สูตรรวม/คำนวณ): `SUM_netamount_txno` Sum/Group = ``; `doc_count_txno` DistinctCount/Group = ``; `SUM_amount_exrefno` Sum/Group = ``; `SUM_discount_exrefno` Count/Group = ``; `SUM_vat_exrefno` Sum/Group = ``; `SUM_netamont_exrefno` Count/Group = ``; `doc_count_exrefno` Count/Group = ``; `SUM_discount_total` Sum = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``; `doc_count_total` Count/Page = ``; `No`  = ``; `total_cash` Sum = ``; `total_creditcard` Sum = ``; `Total_other` Sum = ``; `count` DistinctCount = ``; `sumbill` Sum = ``; `countdetail` DistinctCount = ``; `total_bill` Sum = ``; `total_amount` Sum = ``; `total_discount_amount` Sum = ``; `total_vat_amount` Sum = ``; `Totalgl` Sum = ``; `total_quantity` Sum = ``; `SUM_amount_total` Sum = ``; `count_outlet` Sum = ``; `no` Sum = ``; `count_outlet2` Sum/Group = ``; `total_cash_amount_dn` Sum = ``; `total_voucher_amount_dn` Sum = ``; `total_credit_card_amount_dn` Sum = ``; `tt_amout_before_vat` Sum = ``; `sumbill_1` Sum = ``; `sumamount_brand` Sum/Group = ``; `sumdiscount_brand` Sum/Group = ``; `sumnetamountbf_brand` Sum/Group = ``; `sumvatamount_brand` Sum/Group = ``; `sumcash_brand` Sum/Group = ``; `sumcredit_brand` Sum/Group = ``; `sumother` Sum/Group = ``; `sumgl_brand` Sum/Group = ``; `sumtotalcash_brand` Sum/Group = ``; `sumtotalcredit_brand` Sum/Group = ``; `sumtotalvoucher_brand` Sum/Group = ``; `sumbill_brand` Sum/Group = ``; `sumnetamount_brand` Sum/Group = ``; `sumquantity_brand` Sum/Group = ``; `sumtransfer_brand` Sum/Group = ``; `Totaltransfer` Sum = ``; `sum_extra_discount_brand` Sum/Group = ``; `total_extra_discount_amount` Sum = ``; `total_transfer_outlet` Sum = ``; `total_transfer_dn` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR25)

- REPORTCODE: `POSR25`
- REPORTNAME: `POSR25`
- PARAMETERFIELDNAME: `fromdate,todate,ExternalWhereClause,dnstatus,BUSINESSENTITYID`
- KEYVALUES: `code,name,txdate,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,gl,dayend_cash_amount,dayend_creditcard_amount,dayend_other_amount,status`
- HEADERCAPTION: `code,name,txdate,bill,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,cash,creditcard,transfer,other,gl,dayend_cash_amount,dayend_creditcard_amount,dayend_other_amount,status`
- backup_reportname
: ` `

```sql
SELECT    ob.outletcode AS code,    ob.outletname AS name,    ob.txdate AS txdate,    count(DISTINCT (ob.txno)) AS bill,    obmat.quantity AS quantity,    SUM(ob.amount) AS amount,    SUM(ob.discount_amount) AS discount_amount,    SUM(ob.extra_discount_amount) AS extra_discount_amount,    SUM(ob.netamount_before_vat) AS netamount_before_vat,    SUM(ob.vat_amount) AS vat_amount,    SUM(ob.netamount_after_vat) AS netamount_after_vat,    obpay.sumcash AS cash,    obpay.sumcreditcard AS creditcard,    obpay.sumtransfer AS transfer,    (obpay.sumvoucher + obpay.sumother + obpay.sumthirdparty) AS other,    obpay.sumgl AS gl,    ifnull(day_end.total_cash, 0) AS dayend_cash_amount,    ifnull(day_end.total_creditcard_amount, 0) AS dayend_creditcard_amount,    (ifnull(day_end.total_voucher_amount, 0) + ifnull(day_end.total_other_amount, 0)) AS dayend_other_amount,    ifnull(day_end.dnstatus, '') AS STATUS  FROM    view_pos_ob_header AS ob    LEFT JOIN (      SELECT        ob.txdate,        ob.outletid,        sum(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS quantity      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_material AS obmat ON ob.id = obmat.posoutbounddeliveryid        WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.STATUS NOT IN ('cancel', '')      GROUP BY        ob.txdate,        ob.outletcode    ) AS obmat ON ob.outletid = obmat.outletid    AND ob.txdate = obmat.txdate    LEFT JOIN (      SELECT        ob.txdate,        ob.outletid,        ifnull(          round(            sum(IF(rm.is_cash = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),            2          ),          0        ) AS sumcash,        ifnull(          round(            sum(IF(rm.is_creditcard = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),            2          ),          0        ) AS sumcreditcard,        ifnull(          round(            sum(IF(rm.is_voucher = 'Y', IF(rm.is_thirdparty = 'N', obpay.amount, 0), 0)),            2          ),          0        ) AS sumvoucher,        ifnull(round(sum(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 2), 0) AS sumthirdparty,        ifnull(round(sum(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 2), 0) AS sumtransfer,        ifnull(round(sum(IF(rm.is_gl = 'Y', obpay.amount, 0)), 2), 0) AS sumgl,        ifnull(          sum(            IF(              rm.is_cash = 'N'              AND rm.is_creditcard = 'N'              AND rm.is_voucher = 'N'              AND rm.is_transfer = 'N'              AND rm.is_thirdparty = 'N'              AND rm.is_gl = 'N',              obpay.amount,              0            )          ),          0        ) AS sumother      FROM        view_pos_ob_header AS ob        LEFT JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid        LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id        WHERE        $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)        AND ob.STATUS NOT IN ('cancel', '')      GROUP BY        ob.txdate,        ob.outletid    ) AS obpay ON ob.txdate = obpay.txdate    AND obpay.outletid = ob.outletid    LEFT JOIN (      SELECT        dayend.txdate,        dayend.txno,        dayend.dnstatus,        dayend.outletcode,        dayend.outletname,        sum(dayend.total_cash) AS total_cash,        sum(dayend.total_creditcard) AS total_creditcard_amount,        sum(dayend.total_voucher) AS total_voucher_amount,        sum(dayend.total_other) AS total_other_amount      FROM        (          SELECT            dn.txdate,            dn.txno,            ifnull(dn.STATUS, '') AS dnstatus,            dn.outletcode,            dn.outletname,            dn.total_cash,            dn.total_creditcard,            dn.total_other,            0 AS total_voucher          FROM            posdayendposdayend AS dn          WHERE dn.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) AND            dn.txdate >= $P!{fromdate}            AND dn.txdate <= $P!{todate}            AND dn.STATUS NOT IN ('cancel', '')          GROUP BY            dn.txdate,            dn.outletcode,            dn.txno        ) AS dayend      GROUP BY        dayend.txdate,        dayend.outletcode    ) AS day_end ON day_end.txdate = ob.txdate    AND day_end.outletcode = ob.outletcode  WHERE    TRUE    AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND ob.STATUS NOT IN ('cancel', '')  GROUP BY    ob.txdate,    ob.outletcode  ORDER BY    ob.outletcode,    ob.txdate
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

## POSR/30/filter_posr30.jsp — POSR30 รายงานขาย - รับบัตรเครดิต

- เมนู: POSR30 รายงานขาย - รับบัตรเครดิต
- ไฟล์ filter: `reportdefault/POSR/30/filter_posr30.jsp`
- ช่องกรอง (input name): `chkpageError`, `count_max`, `dataSourceType`, `ddvFreshEntry`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_fromdate_1`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_1`, `filter_todate_after`, `filter_todate_before`, `fromdate`, `having_characteristic`, `jrQueryClassName`, `param_property`, `receivemethod_1`, `receivemethodcode`, `reportCode`, `reportFileName`, `reportJasperMainPath`, `reportName`, `report_code`, `report_name`, `reportsqlCode`, `todate`, `usermenuid`, `xmlFileName`

#### `reportdefault/POSR/30/POSR30.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate_1` String; `filter_todate_1` String; `filter_saleoutlet_1` String; `detailorderno` String; `report_code` String; `sum_ob` String; `receivemethod_1` String; `report_by` String; `filter_receivemethod_credit` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\dayend\\"`; `total_ob` String; `fromdate` String; `todate` String; `receivemethodcode` String; `externalSQLWhereOutletCode` String; `report_name` String; `BUSINESSENTITYID` String = `""`; `_badges_filter_receivemethod_credit` String = `""`; `report_by` ; `report_by` 
- fields: txdate, txno, customer_name, outletcode, outletname, receivemethodcode, receivemethodname, paymentcardcode, paymentcardname, creditcardno, creditcardtypename, salepersoncode, salepersonname, credit_amount, creditcardtypecharge, remark
- variables (สูตรรวม/คำนวณ): `No` Count = ``; `sum_amount_outlet` Sum/Group = ``; `sum_amount_report` Sum = ``; `sum_amount_receive` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POSR30)

- REPORTCODE: `POSR30`
- REPORTNAME: `POSR30`
- PARAMETERFIELDNAME: `ExternalWhereClause,fromdate,todate,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `outletcode,outletname,receivemethodname,txdate,txno,customer_name,salepersonname,paymentcardname,creditcardtypename,receivemethodname,creditcardno,remark,creditcardtypecharge,credit_amount`
- HEADERCAPTION: `จุดขาย,ชื่อจุดขาย,House Bank,วันที่เอกสาร,เลขที่เอกสาร,ลูกค้า,พนักงานขาย,ประเภทบัตร,ชนิดบัตร,เครื่องรูดบัตร,เลขที่บัตร,หมายเหตุบัตร,%ค่าธรรมเนียม,จำนวนเงิน`
- backup_reportname
: ` `

```sql
SELECT    ob.txdate,    IF(ob.depstatus = 01, ob.internal_refdocno, ob.txno) AS txno,    ob.vat_businesspartner_name AS customer_name,    ob.outletcode,    ob.outletname,    obpay.receivemethodcode AS receivemethodcode,    obpay.receivemethodname AS receivemethodname,    obpay.paymentcardcode AS paymentcardcode,    obpay.paymentcardname AS paymentcardname,    obpay.creditcardno AS creditcardno,    obpay.creditcardtypename AS creditcardtypename,    ob.salepersoncode,    ob.salepersonname,    round(obpay.amount, 2) AS credit_amount,    obpay.creditcardtypecharge,    obpay.remark  FROM    view_pos_ob_header AS ob    INNER JOIN view_pos_ob_paymentitem AS obpay ON ob.id = obpay.posoutbounddeliveryid    LEFT JOIN receivemethodreceivemethod AS rm ON obpay.receivemethodid = rm.id  WHERE    TRUE    AND ob.txtype IN ('POSOB')    AND ob.STATUS NOT IN ('cancel', '')    AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (ob.outletcode in (select pzo.code from temp_empcode_outlet pzo where pzo.empcode = $P{RPT_EMPCODE} and (pzo.code='' or pzo.code in (select pzq.code from outletoutlet pzq, branchbranch pzr where pzq.branchid=pzr.id and pzq.removestatus<>'remove' and pzq.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release')))) and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)    AND (rm.is_creditcard != 'N' AND rm.is_thirdparty != 'Y')  GROUP BY    ob.txno  ORDER BY    ob.outletcode,    obpay.receivemethodcode,    ob.txno;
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

## POSR/31/filter_posr31.jsp — POSR31 รายงานขาย - รับเงินโอน

- เมนู: POSR31 รายงานขาย - รับเงินโอน
- ไฟล์ filter: `reportdefault/POSR/31/filter_posr31.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POSR/31/POSR31.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `""`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String; `filter_saleperson` String; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_saleperson` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_saleoutlet` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, outletcode, outletname, vat_businesspartner_name, detailorderno, receivemethodcode, receivemethodname, bankcode, bankname, bankbookcode, bankbookname, salepersonname, amount
- variables (สูตรรวม/คำนวณ): `No` Count/Group = ``; `amount` Sum/Group = ``; `amount_sum` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=SEL18)

- REPORTCODE: `SEL18`
- REPORTNAME: `SEL18`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `outletcode,outletname,txdate,txno,vat_businesspartner_name,receivemethodcode,receivemethodname,bankcode,bankname,bankbookcode,bankbookname,salepersonname,amount`
- HEADERCAPTION: `รหัสจุดขาย,ชื่อจุดขาย,วันที่เอกสาร,เลขที่เอกสาร,ลูกค้า,รหัสวิธีรับชำระ,ชื่อวิธีรับชำระ,รหัสธนาคาร,ชื่อธนาคาร,เลขที่บัญชี,ชื่อบัญชี,ลูกค้า,จำนวนเงิน`
- backup_reportname
: ` `

```sql
select a.txno,  a.txdate,  a.outletcode,  a.outletname,  a.vat_businesspartner_name,  b.detailorderno,  b.receivemethodcode,  b.receivemethodname,  d.bankcode,  d.bankname,  d.code as bankbookcode,  d.name as bankbookname,  a.salepersonname,  sum(b.amount) as amount    from posoutbounddeliveryposoutbounddelivery a  inner join posoutbounddeliveryposoutbounddeliverypaymentitem b on b.POSOUTBOUNDDELIVERYID = a.id  left join receivemethodreceivemethod c on c.id = b.receivemethodid  left join bankbookbankbook d on d.id = c.bankbookid  where true and c.is_transfer = 'Y' and $P!{ExternalWhereClause}  group by a.txno, b.receivemethodcode    UNION    select a.txno,  a.txdate,  a.outletcode,  a.outletname,  a.vat_businesspartner_name,  b.detailorderno,  b.receivemethodcode,  b.receivemethodname,  d.bankcode,  d.bankname,  d.code as bankbookcode,  d.name as bankbookname,  a.salepersonname,  sum(b.amount) as amount    from saleordersaleorder a  inner join saleordersaleorderreceiveitem b on b.saleorderid = a.id  left join receivemethodreceivemethod c on c.id = b.receivemethodid  left join bankbookbankbook d on d.id = c.bankbookid  where true and c.is_transfer = 'Y' and $P!{ExternalWhereClause}  group by a.txno, b.receivemethodcode    order by outletcode,txdate,txno,detailorderno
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

## POSR/reprint/filter_reprint_cposob-iv_01_c.jsp — G-CPOSOB-IV-01-C แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ

- เมนู: G-CPOSOB-IV-01-C แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ
- ไฟล์ filter: `reportdefault/POSR/reprint/filter_reprint_cposob-iv_01_c.jsp` (ไม่พบไฟล์บน 233)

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

## E-OB5-01 — E-OB5-01 ใบรับคืนสินค้า

- เมนู: E-OB5-01 ใบรับคืนสินค้า
- ไฟล์ filter: `reportdefault/POSR/reprint/filter_reprint_e_ob5_01.jsp` (ไม่พบไฟล์บน 233)

## E-OB5-02 — E-OB5-02 ใบรับคืนสินค้า แบบแสดง Serial

- เมนู: E-OB5-02 ใบรับคืนสินค้า แบบแสดง Serial
- ไฟล์ filter: `reportdefault/POSR/reprint/filter_reprint_e_ob5_02.jsp` (ไม่พบไฟล์บน 233)

## G-POSOB-16 — G-POSOB-16 แบบฟอร์ม Void

- เมนู: G-POSOB-16 แบบฟอร์ม Void
- ไฟล์ filter: `reportdefault/POSR/reprint/filter_reprint_posob_16.jsp` (ไม่พบไฟล์บน 233)

## G-POSOB-20 — G-POSOB-20-C แบบฟอร์มสำเนาใบกำกับภาษีอย่างย่อ

- เมนู: G-POSOB-20-C แบบฟอร์มสำเนาใบกำกับภาษีอย่างย่อ
- ไฟล์ filter: `reportdefault/POSR/reprint/filter_reprint_posob_20_c.jsp` (ไม่พบไฟล์บน 233)

