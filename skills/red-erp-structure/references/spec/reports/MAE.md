# รายงานกลุ่ม MAE

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## MAE/IB/A/01/filter_pos_inbound.jsp — MAE-IB-A01 แบบฟอร์มสัญญาขายฝาก (แม่ดำ)

- เมนู: MAE-IB-A01 แบบฟอร์มสัญญาขายฝาก (แม่ดำ)
- ไฟล์ filter: `reportdefault/MAE/IB/A/01/filter_pos_inbound.jsp`
- ช่องกรอง (input name): `filter_statusgroup`, `method`, `reportsqlCode`

#### `reportdefault/MAE/IB/A/01/PC-A01-0.jrxml`

- parameters: `ExternalWhereClause` String = `"AND pr.txdate>='2025-01-01' and pr.txdate<='2025-12-31' "`; `filter_todate` String = `"31-12-2025"`; `filter_fromdate` String = `"01-01-2025"`; `sort_order1` String = `"movcode"`; `sort_order2` String = `"movcode"`; `report_code` String = `"PC-A01-0"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_storage_location` String = `"001"`; `filter_property` String; `filter_movementtype` String; `filter_documentcategory` String; `filter_department` String = `"%"`; `filter_employee` String; `filter_branch` String = `"001"`; `filter_purchaseperson` String = `"001"`; `filter_material` String = `"%"`; `filter_supplier` String = `"%"`; `filter_employee_dep` String; `filter_matcode` String; `filter_vendor` String; `method` String = `"all"`; `filter_refdocno` String; `filter_statusgroup` String = `"%1"`; `filter_status_1` String = `"%"`; `report_by` ; `report_by` 
- fields: txtype, txdate, txno, movcode, movname, doccatcode, doccatname, branchcode, branchname, vendorcode, vendorname, refdocno, status, remark, depcode, depname, materialcode, materialname, uomname, quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, request_personname, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `txno_count_txtype` DistinctCount = ``; `SUM_quantity_txno` Sum/Group = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_total` Sum = ``; `SUM_amount_txno` Sum/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_total` Sum = ``; `txno_count_total` DistinctCount = ``; `SUM_discount_txno` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_total` Sum = ``; `SUM_vat_txno` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_txno` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_total` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `doc_count_total` DistinctCount = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `doc_count_txno` DistinctCount = ``; `Sum_before_vat` Sum/Group = ``; `Sum_before_vat_total` Sum = ``; `Sum_before_vat_2` Sum/Group = ``; `Sum_before_vat_1` Sum/Group = ``; `Sum_before_vat_txno` Sum/Group = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=PC-A01-0)

- REPORTCODE: `PC-A01-0`
- REPORTNAME: `PC-A01-0`
- PARAMETERFIELDNAME: `sort_order1,sort_order2,ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `materialtypecode,materialtypename,materialgroupcode,materialgroupname,txtype,txdate,txno,refdocdate,refdocno,movcode,movname,doccatcode,doccatname,branchcode,branchname,vendorcode,vendorname,STATUS,remark,depcode,depname,materialcode,materialname,uomname,quantity,price,amount,discount_amount,netamou…`
- HEADERCAPTION: `materialtypecode,materialtypename,materialgroupcode,materialgroupname,txtype,txdate,txno,refdocdate,refdocno,movcode,movname,doccatcode,doccatnamne,branchcode,branchname,vendorcode,vendorname,status,remark,depcode,depname,materialcode,materialname,uom,quantity,price,amount,discount_amount,netamount_…`
- backup_reportname
: ` `

```sql
SELECT    pr.txtype                                  AS txtype,    pr.txdate                                  AS txdate,    pr.txno                                    AS txno,      pr.movementtypecode                        AS movcode,    pr.movementtypename                        AS movname,      prdetail.materialgroupcode                 AS materialgroupcode,    prdetail.materialgroupname                 AS materialgroupname,    prdetail.materialtypecode                  AS materialtypecode,    prdetail.materialtypename                  AS materialtypename,      pr.document_categorycode                   AS doccatcode,    pr.document_categoryname                   AS doccatname,      pr.branchcode                              AS branchcode,    pr.branchname                              AS branchname,      IF(pr.businesspartnercode IS NULL,'', pr.businesspartnercode) AS vendorcode,    IF(pr.businesspartnername IS NULL,'', pr.businesspartnername) AS vendorname,      pr.refdocno                                AS refdocno,    pr.refdocdate                              AS refdocdate,    pr.status                                  AS status,    pr.remark                                  AS remark,      IF(pr.request_departmentcode IS NULL,'', pr.request_departmentcode) AS depcode,    IF(pr.request_departmentname IS NULL,'', pr.request_departmentname) AS depname,      IF(prdetail.materialcode IS NULL,'', prdetail.materialcode)         AS materialcode,    IF(prdetail.materialname IS NULL,'', prdetail.materialname)         AS materialname,    IF(prdetail.order_unitname IS NULL,'', prdetail.order_unitname)     AS uomname,      prdetail.quantity                           AS quantity,    prdetail.price_per_unit                     AS price,    prdetail.amount                             AS amount,    prdetail.discount_amount_calc        AS discount_amount,    prdetail.vat_amount                         AS vat_amount,    prdetail.netamount_after_vat                AS netamount,    prdetail.netamount_before_vat               AS netamount_before_vat,      -- sort fields    IF($P{sort_order1}='movcode', pr.movementtypename,      IF($P{sort_order1}='status', pr.status,        IF($P{sort_order1}='txdate', DATE_FORMAT(pr.txdate,'%Y-%m-%d'),          IF($P{sort_order1} IN ('vendorcode','vendorname'), pr.businesspartnername,            IF($P{sort_order1} IN ('depname','depcode'), IFNULL(pr.request_departmentname,''),              IF($P{sort_order1}='refdocno', pr.refdocno, '')            )          )        )      )    ) AS sort_field1,      IF($P{sort_order2}='movcode', pr.movementtypename,      IF($P{sort_order2}='status', pr.status,        IF($P{sort_order2}='txdate', DATE_FORMAT(pr.txdate,'%Y-%m-%d'),          IF($P{sort_order2} IN ('vendorcode','vendorname'), pr.businesspartnername,            IF($P{sort_order2} IN ('depname','depcode'), IFNULL(pr.request_departmentname,''),              IF($P{sort_order2}='refdocno', pr.refdocno, '')            )          )        )      )    ) AS sort_field2    FROM view_pc_pr_header   pr  LEFT JOIN view_pc_pr_material prdetail         ON pr.id = prdetail.prid  WHERE 1=1    $P!{ExternalWhereClause} and /*RPT_PERM*/ (pr.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(pr.branchcode,'')='') and pr.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)  ORDER BY    $P!{sort_order1},    $P!{sort_order2},    pr.txno;  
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

