# รายงานกลุ่ม POS

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## POS/A/10/filter_pos_inbound_listing.jsp — POS10 รายการรับเข้า POS IB

- เมนู: POS10 รายการรับเข้า POS IB
- ไฟล์ filter: `reportdefault/POS/A/10/filter_pos_inbound_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POS/A/10/POS10.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"status"`; `sort_order2` String = `"status"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `pay_amount`  = ``; `pay_amount_1`  = ``; `Diff_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_pay_amount_sort1` Sum/Group = ``; `SUM_pay_amount_sort2` Sum/Group = ``; `SUM_diff_sort1` Sum/Group = ``; `SUM_diff_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS10)

- REPORTCODE: `POS10`
- REPORTNAME: `POS10`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,VAT_BUSINESSPARTNERCODE,VAT_BUSINESSPARTNERNAME,VAT_BUSINESSPARTNER_NAME,VAT_BUSINESSPARTNER_…`
- HEADERCAPTION: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,VAT_BUSINESSPARTNERCODE,VAT_BUSINESSPARTNERNAME,VAT_BUSINESSPARTNER_NAME,VAT_BUSINESSPARTNER_…`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      ib.refdocno AS refdocno,      ib.status AS status,      ib.remark AS remark,        ib.movementtypecode AS movcode,      ib.movementtypename AS movname,        ib.salepersoncode AS salepersoncode,      ib.salepersonname AS salepersonname,        ib.document_categorycode AS documentcategorycode,      ib.document_categoryname AS documentcategoryname,        ib.branchcode AS branchcode,      ib.branchname AS branchname,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,        ibmat.materialcode AS materialcode,      ibmat.materialname AS materialname,        ibmat.order_unitcode AS unitcode,      ibmat.order_unitname AS unitname,        IF(ibmat.stocktypecode = 'Normal Stock Item', ibmat.quantity, 0) AS quantity,        ibmat.price_per_unit AS price,      ibmat.amount AS amount,      ibmat.discount_amount AS discount_amount,      ibmat.extra_discount_amount AS extra_discount_amount,      ibmat.vat_amount AS vat_amount,        ibmat.netamount_before_vat AS netamount_before_vat,      ibmat.netamount_after_vat AS netamount_after_vat,        ibmat.weight AS weight,      ib.VAT_BUSINESSPARTNERCODE,      ib.VAT_BUSINESSPARTNERNAME,      ib.VAT_BUSINESSPARTNER_NAME,      ib.VAT_BUSINESSPARTNER_TAXID,      ib.VAT_BUSINESSPARTNER_VATBRANCH,      ib.VAT_BUSINESSPARTNER_ADDRESS,      ib.VAT_BUSINESSPARTNER_CITY,      ib.VAT_BUSINESSPARTNER_ZIPCODE,      ib.VAT_BUSINESSPARTNER_COUNTRY,      ib.VAT_BUSINESSPARTNER_TEL,      ib.VAT_BUSINESSPARTNER_CARD_EXPIREDATE,      ib.IS_VAT,      IF(          $P{sort_order1} = 'status',          ib.status,          IF(              $P{sort_order1} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order1} = 'outletcode' OR $P{sort_order1} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order1} = 'salepersonname' OR $P{sort_order1} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field1,      IF(          $P{sort_order2} = 'status',          ib.status,          IF(              $P{sort_order2} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order2} = 'outletcode' OR $P{sort_order2} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order2} = 'salepersonname' OR $P{sort_order2} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field2  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ib.id = ibmat.posinbounddeliveryid  LEFT JOIN temp_report_posinbounddelivery AS ibpay      ON ib.txno = ibpay.txno  WHERE      TRUE      AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND materialcode != ''      AND ib.txtype = 'POSIB'  ORDER BY      $P!{sort_order1},      $P!{sort_order2},      ib.txno;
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

## POS/A/11/filter_pos_inbound5_listing.jsp — POS11 รายการรับคืน POS IB5

- เมนู: POS11 รายการรับคืน POS IB5
- ไฟล์ filter: `reportdefault/POS/A/11/filter_pos_inbound5_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POS/A/11/POS11.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"branchcode"`; `sort_order2` String = `"branchcode"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `pay_amount`  = ``; `pay_amount_1`  = ``; `Diff_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_pay_amount_sort1` Sum/Group = ``; `SUM_pay_amount_sort2` Sum/Group = ``; `SUM_diff_sort1` Sum/Group = ``; `SUM_diff_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS11)

- REPORTCODE: `POS11`
- REPORTNAME: `POS11`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,unitcode,unitname,quantity,price,amount,discount_amount,extra_disco…`
- HEADERCAPTION: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,unitcode,unitname,quantity,price,amount,discount_amount,extra_disco…`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      ib.refdocno AS refdocno,      ib.status AS status,      ib.remark AS remark,        ib.movementtypecode AS movcode,      ib.movementtypename AS movname,        ib.document_categorycode AS documentcategorycode,      ib.document_categoryname AS documentcategoryname,        ib.salepersoncode AS salepersoncode,      ib.salepersonname AS salepersonname,        ib.branchcode AS branchcode,      ib.branchname AS branchname,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,        ibmat.materialcode AS materialcode,      ibmat.materialname AS materialname,        ibmat.order_unitcode AS unitcode,      ibmat.order_unitname AS unitname,        IF(ibmat.stocktypecode = 'Normal Stock Item', ibmat.quantity, 0) AS quantity,        ibmat.price_per_unit AS price,      ibmat.amount AS amount,      ibmat.discount_amount AS discount_amount,      ibmat.extra_discount_amount AS extra_discount_amount,      ibmat.vat_amount AS vat_amount,        ibmat.netamount_before_vat AS netamount_before_vat,      ibmat.netamount_after_vat AS netamount_after_vat,      IF(          $P{sort_order1} = 'status',          ib.status,          IF(              $P{sort_order1} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order1} = 'outletcode' OR $P{sort_order1} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order1} = 'salepersonname' OR $P{sort_order1} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field1,      IF(          $P{sort_order2} = 'status',          ib.status,          IF(              $P{sort_order2} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order2} = 'outletcode' OR $P{sort_order2} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order2} = 'salepersonname' OR $P{sort_order2} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field2  FROM view_pos_ib_header AS ib  LEFT JOIN view_pos_ib_material AS ibmat      ON ib.id = ibmat.posinbounddeliveryid  LEFT JOIN temp_report_posinbounddelivery AS ibpay      ON ib.txno = ibpay.txno  WHERE TRUE      AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND materialcode != ''      AND ib.txtype = 'POSIB5'  ORDER BY      $P!{sort_order1},      $P!{sort_order2},      ib.txno;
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

## POS/A/12/filter_pos_inboundupdate_listing.jsp — POS12 รายการรับดอกเบี้ยจำนำ POS IBU

- เมนู: POS12 รายการรับดอกเบี้ยจำนำ POS IBU
- ไฟล์ filter: `reportdefault/POS/A/12/filter_pos_inboundupdate_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `method`, `reportsqlCode`, `usermenuid`

#### `reportdefault/POS/A/12/POS12.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txdate"`; `sort_order2` String = `"status"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, flow_refdocno, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS12)

- REPORTCODE: `POS12`
- REPORTNAME: `POS12`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,flow_refdocno,stocktypecode,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,unitcode,unitname,quantity,price,amount…`
- HEADERCAPTION: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,flow_refdocno,stocktypecode,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,unitcode,unitname,quantity,price,amount…`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      ib.refdocno AS refdocno,      ib.status AS status,      ib.remark AS remark,        ib.movementtypecode AS movcode,      ib.movementtypename AS movname,      ib.flow_refdocno AS flow_refdocno,        ibmat.stocktypecode AS stocktypecode,        ib.document_categorycode AS documentcategorycode,      ib.document_categoryname AS documentcategoryname,        ib.salepersoncode AS salepersoncode,      ib.salepersonname AS salepersonname,        ib.branchcode AS branchcode,      ib.branchname AS branchname,        ib.outletcode AS outletcode,      ib.outletname AS outletname,        ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,        ibmat.materialcode AS materialcode,      ibmat.materialname AS materialname,        ibmat.order_unitcode AS unitcode,      ibmat.order_unitname AS unitname,        IF(ibmat.stocktypecode = 'Normal Stock Item', ibmat.quantity, 0) AS quantity,        ibmat.price_per_unit AS price,      ibmat.amount AS amount,      ibmat.discount_amount AS discount_amount,      ibmat.extra_discount_amount AS extra_discount_amount,      ibmat.vat_amount AS vat_amount,        ibmat.netamount_before_vat AS netamount_before_vat,      ibmat.netamount_after_vat AS netamount_after_vat,      IF(          $P{sort_order1} = 'status',          ib.status,          IF(              $P{sort_order1} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order1} = 'outletcode' OR $P{sort_order1} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order1} = 'salepersonname' OR $P{sort_order1} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field1,      IF(          $P{sort_order2} = 'status',          ib.status,          IF(              $P{sort_order2} = 'txdate',              DATE_FORMAT(ib.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order2} = 'outletcode' OR $P{sort_order2} = 'outlet'),                  ib.outletcode,                  IF(                      ($P{sort_order2} = 'salepersonname' OR $P{sort_order2} = 'salepersoncode'),                      ib.salepersonname,                      ''                  )              )          )      ) AS sort_field2  FROM view_pos_ibu_header AS ib  LEFT JOIN view_pos_ibu_material AS ibmat      ON ib.id = ibmat.posinbounddeliveryupdateid  WHERE      TRUE      AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND materialcode != ''      AND ib.txtype = 'POSIBU'  ORDER BY      $P!{sort_order1},      $P!{sort_order2},      ib.txno;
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

## POS/A/13/filter_pos_listing.jsp — POS13 รายการขาย POS OB

- เมนู: POS13 รายการขาย POS OB
- ไฟล์ filter: `reportdefault/POS/A/13/filter_pos_listing.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `method`, `param_property`, `reportsqlCode`, `show_movementtype`, `usermenuid`

#### `reportdefault/POS/A/13/POS13.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"status"`; `sort_order2` String = `"status"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `pay_amount`  = ``; `pay_amount_1`  = ``; `Diff_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_pay_amount_sort1` Sum/Group = ``; `SUM_pay_amount_sort2` Sum/Group = ``; `SUM_diff_sort1` Sum/Group = ``; `SUM_diff_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### `reportdefault/POS/A/13/pos_listing.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"status"`; `sort_order2` String = `"status"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `method` String = `"all"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_branch` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `_badges_filter_deliveryplace_branch` String = `""`; `_badges_filter_saleoutlet` String = `""`; `_badges_filter_distributionchannel` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, refdocno, status, remark, movcode, movname, documentcategorycode, documentcategoryname, branchcode, branchname, outletcode, outletname, storagelocationcode, storagelocationname, materialcode, materialname, unitcode, unitname, quantity, price, amount, discount_amount, extra_discount_amount, vat_amount, netamount_before_vat, netamount_after_vat, sumcash, sumcreditcard, sumvoucher, sumtransfer, sumgl, sumthirdparty, sumother, stocktypecode, salepersoncode, salepersonname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_quantity` Sum/Group = ``; `SUM_quantity_1` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `doc_count_txno` DistinctCount/Group = ``; `doc_count_total` Count/Page = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_cash_1` Sum = ``; `SUM_sumcreditcard_1` Sum = ``; `SUM_sumvoucher_1` Sum = ``; `SUM_sumtransfer_1` Sum = ``; `SUM_sumgl_1` Sum = ``; `SUM_other_1` Sum = ``; `SUM_thirdparty_1` Sum = ``; `Diff`  = ``; `pay_amount`  = ``; `pay_amount_1`  = ``; `Diff_1` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_pay_amount_sort1` Sum/Group = ``; `SUM_pay_amount_sort2` Sum/Group = ``; `SUM_diff_sort1` Sum/Group = ``; `SUM_diff_sort2` Sum/Group = ``; `SUM_extra_discount_sort1` Sum/Group = ``; `SUM_extra_discount_sort2` Sum/Group = ``

#### `reportdefault/POS/A/13/pos_outbound_listing.jrxml`

- parameters: `ExternalWhereClause` String; `filter_todate` String = `"31-12-2013"`; `filter_fromdate` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_department` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `filter_supplier` String = `"%"`; `filter_matcode` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_branch` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_property` String = `"%"`; `filter_movementtype` String = `"%"`; `filter_document_date` String = `"%"`; `filter_document_status` String = `"%"`; `filter_customer_group` String = `"%"`; `filter_customer` String = `"%"`; `filter_sales_group` String = `"%"`; `filter_saleperson` String = `"%"`; `filter_outlet_distribution` String = `"%"`; `filter_sales_organization` String = `"%"`; `filter_distribution_channel` String = `"%"`; `filter_division` String = `"%"`; `filter_material` String = `"%"`; `filter_documentcategory` String; `filter_branch_deliveryplace` String; `SUBREPORT_DIR` String = `"D:\\red\\jboss3\\server\\product\\deploy\\red.ear\\red.war\\reportdefault\\report_erp_sd\\outbound_listing\\"`; `method` String; `filter_refdocno` String = `"%"`
- fields: txtype, txdate, txno, movcode, movname, doccatcode, doccatnamne, outletcode, outletname, salepersonname, customercode, customername, refdocno, status, remark, materialcode, materialname, uom, bcode, serailcode, storagelocation, quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, sort_field1, sort_field2, stockstatuscode, count_serial, detailorderno, salepersoncode
- variables (สูตรรวม/คำนวณ): `txno_count_txtype` DistinctCount = `$F{txno}`; `SUM_quantity_txno` Sum/Group = `$F{quantity}`; `SUM_quantity_sort1` Sum/Group = `$F{quantity}`; `SUM_quantity_total` Sum = `$F{quantity}`; `SUM_amount_txno` Sum/Group = `$F{amount}`; `SUM_amount_sort1` Sum/Group = `$F{amount}`; `SUM_amount_total` Sum = `$F{amount}`; `txno_count_total` DistinctCount = `$F{txno}`; `SUM_discount_txno` Sum/Group = `$F{discount_amount}`; `SUM_discount_sort1` Sum/Group = `$F{discount_amount}`; `SUM_discount_total` Sum = `$F{discount_amount}`; `SUM_vat_txno` Sum/Group = `$F{vat_amount}`; `SUM_vat_sort1` Sum/Group = `$F{vat_amount}`; `SUM_vat_total` Sum = `$F{vat_amount}`; `SUM_netamount_txno` Sum/Group = `$F{netamount}`; `SUM_netamount_sort1` Sum/Group = `$F{netamount}`; `SUM_netamount_total` Sum = `$F{netamount}`; `doc_count_sort2` DistinctCount/Group = `$F{txno}`; `doc_count_sort1` DistinctCount/Group = `$F{txno}`; `doc_count_total` DistinctCount = `$F{txno}`; `SUM_amount_sort2` Sum/Group = `$F{amount}`; `SUM_discount_sort2` Sum/Group = `$F{discount_amount}`; `SUM_netamount_sort2` Sum/Group = `$F{netamount}`; `SUM_quantity_sort2` Sum/Group = `$F{quantity}`; `SUM_vat_sort2` Sum/Group = `$F{vat_amount}`; `doc_count_txno` DistinctCount = `$F{txno}`; `SUM_netamount_before_vat_sort2` Sum/Group = `$F{netamount_before_vat}`; `SUM_netamount_before_vat_sort1` Sum/Group = `$F{netamount_before_vat}`; `SUM_netamount_before_vat_txno` Sum/Group = `$F{netamount_before_vat}`; `SUM_netamount_before_vat_total` Sum = `$F{netamount_before_vat}`
- subreport: `red.kernel.util.MyFnc.getReportPath()+"/report_erp_sd/outbound_listing/outbound_listing_subreport.jasper"`; `red.kernel.util.MyFnc.getReportPath()+"/report_erp_include/subreport_footer_1.jasper"`; `red.kernel.util.MyFnc.getReportPath()+"/report_erp_include/subreport_footer_1.jasper"`

```sql
select outbounddeliverydetail.detailorderno,outbounddelivery.txtype, outbounddelivery.txdate, outbounddelivery.txno,mov.code as movcode,mov.name as movname,doccat.code as doccatcode,doccat.name as doccatnamne ,outlet.code as outletcode,outlet.name as outletname,ifnull(saleperson.name,'') as salepersonname,ifnull(saleperson.code,'') as salepersoncode
, if(customer.code is null,'',customer.code) as customercode
, if(customer.name is null,'',customer.name) as customername
, outbounddelivery.refdocno, outbounddelivery.status, outbounddelivery.remark
, if(mat.code is null,'',mat.code) as materialcode
, if(mat.name is null,'',mat.name) as materialname
, if(uom.name is null,'',uom.name) as uom
, substr(outbounddeliverydetail.stockstatuscode,1,4) as stockstatuscode
, batch.code as bcode
, round(sum(outbounddeliverydetail.quantity),0) as count_serial
,(
	select group_concat(serialnumber SEPARATOR ' / ') as serailcode 
	from outbounddeliveryoutbounddeliveryserialnumberitem where materialcode = outbounddeliverydetail.materialcode 
	and outbounddeliveryid = outbounddelivery.id 
	group by materialcode
	) as serailcode
, sum(outbounddeliverydetail.quantity) as quantity
, if(storagelocation.name is null,'',storagelocation.name) as storagelocation
, outbounddeliverydetail.price_per_unit as price
, (outbounddeliverydetail.amount) as amount
, (outbounddeliverydetail.discount_amount) as discount_amount
, (outbounddeliverydetail.vat_amount) as vat_amount
, (outbounddeliverydetail.netamount_after_vat) as netamount
, (outbounddeliverydetail.netamount_before_vat) as netamount_before_vat
, if($P{sort_order1}='movcode',mov.name
,if($P{sort_order1}='status',outbounddelivery.status
,if($P{sort_order1}='txdate',DATE_FORMAT(outbounddelivery.txdate,'%Y-%m-%d')
,if(($P{sort_order1}='outletcode' or $P{sort_order1}='outlet'),outbounddelivery.outletcode
,if(($P{sort_order1}='customername' or $P{sort_order1}='customercode'),customer.name
,if(($P{sort_order1}='refdocno'),outbounddelivery.refdocno
,if(($P{sort_order1}='salepersonname' or $P{sort_order1}='salepersoncode'),saleperson.name,''))))))) as sort_field1
, if($P{sort_order2}='movcode',mov.name
,if($P{sort_order2}='status',outbounddelivery.status
,if($P{sort_order2}='txdate',DATE_FORMAT(outbounddelivery.txdate,'%Y-%m-%d')
,if(($P{sort_order2}='outletcode' or $P{sort_order2}='outlet'),outbounddelivery.outletcode
,if(($P{sort_order2}='customername' or $P{sort_order2}='customercode'),customer.name
,if(($P{sort_order2}='refdocno'),outbounddelivery.refdocno
,if(($P{sort_order2}='salepersonname' or $P{sort_order2}='salepersoncode'),saleperson.name,''))))))) as sort_field2
from posoutbounddeliveryposoutbounddelivery as outbounddelivery
left join posoutbounddeliveryposoutbounddeliverymaterialitem as outbounddeliverydetail on outbounddelivery.id=outbounddeliverydetail.posoutbounddeliveryid
left join materialmaterial as mat on outbounddeliverydetail.materialid=mat.id
left join unitofmeasureunitofmeasure uom on outbounddeliverydetail.order_unitid=uom.id
left join businesspartnerbusinesspartner as customer on outbounddelivery.businesspartnerid=customer.id
left join movementtypemovementtype as mov on outbounddelivery.movementtypeid=mov.id
left join branchbranch as branch on outbounddelivery.branchid=branch.id
left join storagelocationstoragelocation as storagelocation on outbounddelivery.storagelocationid = storagelocation.id
left join salegroupsalegroup as salegroup on outbounddelivery.salegroupid=salegroup.id
left join salepersonsaleperson as saleperson on outbounddelivery.salepersonid=saleperson.id
left join outletoutlet as outlet on outbounddelivery.outletid=outlet.id
left join customergroupcustomergroup as cusgroup on customer.customergroupid=cusgroup.id
left join documentcategorydocumentcategory as doccat on outbounddelivery.id=outbounddelivery.document_categoryid
left join deliveryplacedeliveryplace as deliveryplace on outbounddelivery.deliveryplaceid=deliveryplace.id
LEFT JOIN batchnumberbatchnumber as batch on outbounddeliverydetail.batchnumberid = batch.id
where  true $P!{ExternalWhereClause}
and outbounddelivery.txtype = 'POSOB'
group by outbounddelivery.txno,outbounddeliverydetail.materialcode,outbounddeliverydetail.detailorderno
order by $P!{sort_order1}, $P!{sort_order2},outbounddelivery.txno
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS13)

- REPORTCODE: `POS13`
- REPORTNAME: `POS13`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,weight,unitcode,unitname,quantity,price,amount,discount_amount,extr…`
- HEADERCAPTION: `txno,txdate,refdocno,status,remark,movcode,movname,documentcategorycode,documentcategoryname,salepersoncode,salepersonname,branchcode,branchname,outletcode,outletname,storagelocationcode,storagelocationname,materialcode,materialname,weight,unitcode,unitname,quantity,price,amount,discount_amount,extr…`
- backup_reportname
: ` `

```sql
SELECT      ob.txno AS txno,      ob.txdate AS txdate,      ob.refdocno AS refdocno,      ob.status AS status,      ob.remark AS remark,        ob.movementtypecode AS movcode,      ob.movementtypename AS movname,        ob.document_categorycode AS documentcategorycode,      ob.document_categoryname AS documentcategoryname,        ob.salepersoncode AS salepersoncode,      ob.salepersonname AS salepersonname,        ob.branchcode AS branchcode,      ob.branchname AS branchname,        ob.outletcode AS outletcode,      ob.outletname AS outletname,        ob.storagelocationcode AS storagelocationcode,      ob.storagelocationname AS storagelocationname,        obmat.materialcode AS materialcode,      obmat.materialname AS materialname,        obmat.weight AS weight,        obmat.order_unitcode AS unitcode,      obmat.order_unitname AS unitname,        IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0) AS quantity,        obmat.price_per_unit AS price,      obmat.amount AS amount,      obmat.discount_amount AS discount_amount,      obmat.extra_discount_amount AS extra_discount_amount,      obmat.vat_amount AS vat_amount,        obmat.netamount_before_vat AS netamount_before_vat,      obmat.netamount_after_vat AS netamount_after_vat,      IF(          $P{sort_order1} = 'status',          ob.status,          IF(              $P{sort_order1} = 'txdate',              DATE_FORMAT(ob.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order1} = 'outletcode' OR $P{sort_order1} = 'outlet'),                  ob.outletcode,                  IF(                      ($P{sort_order1} = 'salepersonname' OR $P{sort_order1} = 'salepersoncode'),                      ob.salepersonname,                      ''                  )              )          )      ) AS sort_field1,      IF(          $P{sort_order2} = 'status',          ob.status,          IF(              $P{sort_order2} = 'txdate',              DATE_FORMAT(ob.txdate, '%Y-%m-%d'),              IF(                  ($P{sort_order2} = 'outletcode' OR $P{sort_order2} = 'outlet'),                  ob.outletcode,                  IF(                      ($P{sort_order2} = 'salepersonname' OR $P{sort_order2} = 'salepersoncode'),                      ob.salepersonname,                      ''                  )              )          )      ) AS sort_field2  FROM view_pos_ob_header AS ob  LEFT JOIN view_pos_ob_material AS obmat      ON ob.id = obmat.posoutbounddeliveryid  LEFT JOIN temp_report_posoutbounddelivery AS obpay      ON ob.txno = obpay.txno  WHERE      TRUE      AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND ob.txtype = 'POSOB'  ORDER BY      $P!{sort_order1},      $P!{sort_order2},      ob.txno;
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

## POS/B/20/filter_pos_inbound_summary.jsp — POS20 สรุปยอดการรับเข้า POS IB

- เมนู: POS20 สรุปยอดการรับเข้า POS IB
- ไฟล์ filter: `reportdefault/POS/B/20/filter_pos_inbound_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POS/B/20/POS20.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### `reportdefault/POS/B/20/pos_inbound_summary.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS20)

- REPORTCODE: `POS20`
- REPORTNAME: `POS20`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- HEADERCAPTION: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      ib.status AS status,      ib.vat_type AS vat_type,      ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,      ibmat.quantity AS quantity,      ib.amount AS amount,      ib.discount_amount AS discount_amount,      ib.extra_discount_amount AS extra_discount_amount,      ib.netamount_before_vat AS netamount_before_vat,      ib.vat_amount AS vat_amount,      ib.netamount_after_vat AS netamount_after_vat,      (          IFNULL(SUM(IF(rm.is_cash = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_gl = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(              SUM(                  IF(                      rm.is_cash = 'N'                      AND rm.is_creditcard = 'N'                      AND rm.is_voucher = 'N'                      AND rm.is_transfer = 'N'                      AND rm.is_thirdparty = 'N'                      AND rm.is_gl = 'N',                      ibpay.medium_amount,                      0                  )              ),              0          )      ) AS pay_amount,      (          ib.netamount_after_vat          - (              IFNULL(SUM(IF(rm.is_cash = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_gl = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(                  SUM(                      IF(                          rm.is_cash = 'N'                          AND rm.is_creditcard = 'N'                          AND rm.is_voucher = 'N'                          AND rm.is_transfer = 'N'                          AND rm.is_thirdparty = 'N'                          AND rm.is_gl = 'N',                          ibpay.medium_amount,                          0                      )                  ),                  0              )          )      ) AS diff  FROM view_pos_ib_header AS ib  INNER JOIN (      SELECT          SUM(ibmat.quantity) AS quantity,          ib.id      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ib.id = ibmat.posinbounddeliveryid      WHERE          TRUE          AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND ib.txtype = 'POSIB'      GROUP BY          ib.txno  ) AS ibmat      ON ib.id = ibmat.id  LEFT JOIN view_pos_ib_payment AS ibpay      ON ib.id = ibpay.posinbounddeliveryid  LEFT JOIN paymentmethodpaymentmethod AS rm      ON ibpay.paymentmethodid = rm.id  WHERE      TRUE      AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND ib.txtype = 'POSIB'  GROUP BY      ib.txno  ORDER BY      ib.txno,      ib.txdate;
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

## POS/B/21/filter_pos_inbound5_summary.jsp — POS21 สรุปยอดการรับคืน POS IB5

- เมนู: POS21 สรุปยอดการรับคืน POS IB5
- ไฟล์ filter: `reportdefault/POS/B/21/filter_pos_inbound5_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POS/B/21/POS21.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### `reportdefault/POS/B/21/pos_inbound5_summary.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS21)

- REPORTCODE: `POS21`
- REPORTNAME: `POS21`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- HEADERCAPTION: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- backup_reportname
: ` `

```sql
SELECT      ib.txno AS txno,      ib.txdate AS txdate,      ib.status AS status,      ib.vat_type AS vat_type,      ib.storagelocationcode AS storagelocationcode,      ib.storagelocationname AS storagelocationname,      ibmat.quantity AS quantity,      ib.amount AS amount,      ib.discount_amount AS discount_amount,      ib.extra_discount_amount AS extra_discount_amount,      ib.netamount_before_vat AS netamount_before_vat,      ib.vat_amount AS vat_amount,      ib.netamount_after_vat AS netamount_after_vat,      (          IFNULL(SUM(IF(rm.is_cash = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_gl = 'Y', ibpay.medium_amount, 0)), 0)          + IFNULL(              SUM(                  IF(                      rm.is_cash = 'N'                      AND rm.is_creditcard = 'N'                      AND rm.is_voucher = 'N'                      AND rm.is_transfer = 'N'                      AND rm.is_thirdparty = 'N'                      AND rm.is_gl = 'N',                      ibpay.medium_amount,                      0                  )              ),              0          )      ) AS pay_amount,      (          ib.netamount_after_vat          - (              IFNULL(SUM(IF(rm.is_cash = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_gl = 'Y', ibpay.medium_amount, 0)), 0)              + IFNULL(                  SUM(                      IF(                          rm.is_cash = 'N'                          AND rm.is_creditcard = 'N'                          AND rm.is_voucher = 'N'                          AND rm.is_transfer = 'N'                          AND rm.is_thirdparty = 'N'                          AND rm.is_gl = 'N',                          ibpay.medium_amount,                          0                      )                  ),                  0              )          )      ) AS diff  FROM view_pos_ib_header AS ib  INNER JOIN (      SELECT          SUM(ibmat.quantity) AS quantity,          ib.id      FROM view_pos_ib_header AS ib      LEFT JOIN view_pos_ib_material AS ibmat          ON ib.id = ibmat.posinbounddeliveryid      WHERE          TRUE          AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND ib.txtype = 'POSIB5'      GROUP BY          ib.txno  ) AS ibmat      ON ib.id = ibmat.id  LEFT JOIN view_pos_ib_payment AS ibpay      ON ib.id = ibpay.posinbounddeliveryid  LEFT JOIN paymentmethodpaymentmethod AS rm      ON ibpay.paymentmethodid = rm.id  WHERE      TRUE      AND $P!{ExternalWhereClause} and ib.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND ib.txtype = 'POSIB5'  GROUP BY      ib.txno  ORDER BY      ib.txno,      ib.txdate;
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

## POS/B/22/filter_pos_inboundupdate_summary.jsp — POS22 สรุปยอดรับดอกเบี้ยจำนำ POS IBU

- เมนู: POS22 สรุปยอดรับดอกเบี้ยจำนำ POS IBU
- ไฟล์ filter: `reportdefault/POS/B/22/filter_pos_inboundupdate_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POS/B/22/POS22.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### `reportdefault/POS/B/22/pos_inboundupdate_summary.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS22)

- REPORTCODE: `POS22`
- REPORTNAME: `POS22`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- HEADERCAPTION: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- backup_reportname
: ` `

```sql
SELECT      ibu.txno AS txno,      ibu.txdate  AS txdate,      ibu.status AS status,      ibu.vat_type AS vat_type,      ibu.storagelocationcode AS storagelocationcode,      ibu.storagelocationname AS storagelocationname,      ibumat.quantity AS quantity,      ibu.amount AS amount,      ibu.discount_amount AS discount_amount,      ibu.extra_discount_amount AS extra_discount_amount,      ibu.netamount_before_vat AS netamount_before_vat,      ibu.vat_amount AS vat_amount,      ibu.netamount_after_vat AS netamount_after_vat,      (          IFNULL(SUM(IF(rm.is_cash = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_gl = 'Y', ibupay.medium_amount, 0)), 0)          + IFNULL(              SUM(                  IF(                      rm.is_cash = 'N'                      AND rm.is_creditcard = 'N'                      AND rm.is_voucher = 'N'                      AND rm.is_transfer = 'N'                      AND rm.is_thirdparty = 'N'                      AND rm.is_gl = 'N',                      ibupay.medium_amount,                      0                  )              ),              0          )      ) AS pay_amount,      (          ibu.netamount_after_vat          - (              IFNULL(SUM(IF(rm.is_cash = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_creditcard = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_voucher = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_transfer = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_gl = 'Y', ibupay.medium_amount, 0)), 0)              + IFNULL(                  SUM(                      IF(                          rm.is_cash = 'N'                          AND rm.is_creditcard = 'N'                          AND rm.is_voucher = 'N'                          AND rm.is_transfer = 'N'                          AND rm.is_thirdparty = 'N'                          AND rm.is_gl = 'N',                          ibupay.medium_amount,                          0                      )                  ),                  0              )          )      ) AS diff  FROM view_pos_ibu_header AS ibu  INNER JOIN (      SELECT          SUM(ibumat.quantity) AS quantity,          ibu.id      FROM view_pos_ibu_header AS ibu      LEFT JOIN view_pos_ibu_material AS ibumat          ON ibu.id = ibumat.posinbounddeliveryupdateid      WHERE          TRUE          AND $P!{ExternalWhereClause} and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND ibu.txtype = 'POSIBU'      GROUP BY          ibu.txno  ) AS ibumat      ON ibu.id = ibumat.id  LEFT JOIN view_pos_ibu_payment AS ibupay      ON ibu.id = ibupay.posinbounddeliveryupdateid  LEFT JOIN paymentmethodpaymentmethod AS rm      ON ibupay.paymentmethodid = rm.id  WHERE      TRUE      AND $P!{ExternalWhereClause} and ibu.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND ibu.txtype = 'POSIBU'  GROUP BY      ibu.txno  ORDER BY      ibu.txno,      ibu.txdate;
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

## POS/B/23/filter_pos_summary.jsp — POS23 สรุปยอดขาย POS OB

- เมนู: POS23 สรุปยอดขาย POS OB
- ไฟล์ filter: `reportdefault/POS/B/23/filter_pos_summary.jsp`
- ช่องกรอง (input name): `count_max`, `ddvFreshEntry`, `filter_amonth`, `filter_ayear`, `filter_bmonth`, `filter_byear`, `filter_property2`, `filter_show_after`, `filter_show_before`, `filter_storagelocation2`, `filter_todate_after`, `filter_todate_before`, `having_characteristic`, `param_property`, `reportsqlCode`, `show_movementtype`, `sort_order1`, `sort_order2`, `usermenuid`

#### `reportdefault/POS/B/23/POS23.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `_badges_filter_status` String = `""`; `_badges_filter_todate` String = `""`; `_badges_filter_fromdate` String = `""`; `_badges_filter_storagelocation_from` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### `reportdefault/POS/B/23/pos_outbound_summary.jrxml`

- parameters: `ExternalWhereClause` String = `" pr.txdate>='2013-01-01' and pr.txdate<='2013-12-31' "`; `filter_todate` String = `"31-12-2013"`; `filter_fromdate` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"vendorname"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_department` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `filter_supplier` String = `"%"`; `filter_matcode` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_movementtype` String; `filter_document_date` String; `filter_document_status` String; `filter_customer_group` String; `filter_customer` String; `filter_sales_group` String; `filter_saleperson` String; `filter_outlet_distribution` String; `filter_branch` String; `filter_storagelocation_from` String; `filter_property` String; `filter_deliveryplace_branch` String; `filter_documentcategory` String; `method` String; `filter_refdocno` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, branchcode, branchname, outletcode, storagelocationcode, movcode, movname, customercode, customername, refdocno, status, remark, materialcode, materialname, uom, bcode, serailcode, outlet, quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `txno_count_txtype` DistinctCount = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_total` Sum = ``; `txno_count_total` DistinctCount = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_total` Sum = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_sort1` Sum/Group = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `doc_count_total` DistinctCount = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_price_sort2` Sum/Group = ``; `SUM_price_sort1` Sum/Group = ``; `SUM_price_total` Sum = ``; `doc_count` DistinctCount = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_quantity_total` Sum = ``; `SUM_quantity_sort1` Sum/Group = ``; `grandtotal`  = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_txno` Sum/Group = ``; `SUM_netamount_before_vat_total` Sum = ``; `SUM_netamount_total` Sum = ``

#### `reportdefault/POS/B/23/pos_summary.jrxml`

- parameters: `ExternalWhereClause` String = `"1=1"`; `filter_fromdate` String = `"01-01-2013"`; `filter_todate` String = `"31-12-2013"`; `filter_status` String = `"%"`; `filter_movement_type` String; `filter_documentcategory` String = `"%"`; `filter_branch` String = `"%"`; `filter_storagelocation_from` String = `"%"`; `filter_deliveryplace_branch` String = `"%"`; `filter_saleoutlet` String = `"%"`; `filter_salesperson` String = `"%"`; `filter_customer` String; `report_company` String; `report_by` String; `path_logo` String; `sort_order1` String = `"txtype"`; `sort_order2` String = `"customername"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `txno` String; `filter_movementtype` String; `show_movementtype` String; `filter_distributionchannel` String = `"%"`; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: txno, txdate, status, vat_type, storagelocationcode, storagelocationname, quantity, amount, discount_amount, extra_discount_amount, netamount_before_vat, vat_amount, netamount_after_vat, pay_amount, diff
- variables (สูตรรวม/คำนวณ): `SUM_amount` Sum/Group = ``; `SUM_amount_1` Sum = ``; `SUM_discount_amount` Sum/Group = ``; `SUM_discount_amount_1` Sum = ``; `SUM_vat_amount` Sum/Group = ``; `SUM_vat_amount_1` Sum = ``; `No` Count = ``; `SUM_netamount_before_vat` Sum/Group = ``; `SUM_netamount_before_vat_1` Sum = ``; `SUM_extra_discount_amount` Sum/Group = ``; `SUM_extra_discount_amount_1` Sum = ``; `SUM_netamount_after_vat` Sum/Group = ``; `SUM_netamount_after_vat_1` Sum = ``; `SUM_pay_amount_1` Sum = ``; `SUM_diff_1` Sum = ``; `SUM_quantity_1` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=POS23)

- REPORTCODE: `POS23`
- REPORTNAME: `POS23`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID`
- KEYVALUES: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- HEADERCAPTION: `txno,txdate,status,vat_type,storagelocationcode,storagelocationname,quantity,amount,discount_amount,extra_discount_amount,netamount_before_vat,vat_amount,netamount_after_vat,pay_amount,diff`
- backup_reportname
: ` `

```sql
SELECT      ob.txno AS txno,      ob.txdate AS txdate,      ob.status AS status,      ob.vat_type AS vat_type,      ob.storagelocationcode AS storagelocationcode,      ob.storagelocationname AS storagelocationname,      obmat.quantity,      ob.amount AS amount,      ob.discount_amount AS discount_amount,      ob.extra_discount_amount AS extra_discount_amount,      ob.netamount_before_vat AS netamount_before_vat,      ob.vat_amount AS vat_amount,      ob.netamount_after_vat AS netamount_after_vat,      (          IFNULL(SUM(IF(rm.is_cash = 'Y', obpay.amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_creditcard = 'Y', obpay.amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_voucher = 'Y', obpay.amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 0)          + IFNULL(SUM(IF(rm.is_gl = 'Y', obpay.amount, 0)), 0)          + IFNULL(              SUM(                  IF(                      rm.is_cash = 'N'                      AND rm.is_creditcard = 'N'                      AND rm.is_voucher = 'N'                      AND rm.is_transfer = 'N'                      AND rm.is_thirdparty = 'N'                      AND rm.is_gl = 'N',                      obpay.amount,                      0                  )              ),              0          )      ) AS pay_amount,      (          ob.netamount_after_vat          - (              IFNULL(SUM(IF(rm.is_cash = 'Y', obpay.amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_creditcard = 'Y', obpay.amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_voucher = 'Y', obpay.amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_transfer = 'Y', obpay.amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_thirdparty = 'Y', obpay.amount, 0)), 0)              + IFNULL(SUM(IF(rm.is_gl = 'Y', obpay.amount, 0)), 0)              + IFNULL(                  SUM(                      IF(                          rm.is_cash = 'N'                          AND rm.is_creditcard = 'N'                          AND rm.is_voucher = 'N'                          AND rm.is_transfer = 'N'                          AND rm.is_thirdparty = 'N'                          AND rm.is_gl = 'N',                          obpay.amount,                          0                      )                  ),                  0              )          )      ) AS diff  FROM view_pos_ob_header AS ob  INNER JOIN (      SELECT          SUM(IF(obmat.stocktypecode = 'Normal Stock Item', obmat.quantity, 0)) AS quantity,          ob.id      FROM view_pos_ob_header AS ob      LEFT JOIN view_pos_ob_material AS obmat          ON ob.id = obmat.posoutbounddeliveryid      WHERE          TRUE          AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)          AND ob.txtype = 'POSOB'      GROUP BY          ob.txno  ) AS obmat      ON ob.id = obmat.id  LEFT JOIN view_pos_ob_paymentitem AS obpay      ON ob.id = obpay.posoutbounddeliveryid  LEFT JOIN receivemethodreceivemethod AS rm      ON obpay.receivemethodid = rm.id  WHERE      TRUE      AND $P!{ExternalWhereClause} and ob.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)      AND ob.txtype = 'POSOB'  GROUP BY      ob.txno  ORDER BY      ob.txno,      ob.txdate;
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

