# รายงานกลุ่ม GOX

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## GOX/GW/01/filter_goldwithdraw_listing.jsp — รายงานการแลกทองรูปพรรณ

- เมนู: รายงานการแลกทองรูปพรรณ
- ไฟล์ filter: `reportdefault/GOX/GW/01/filter_goldwithdraw_listing.jsp`
- ช่องกรอง (input name): `ddvFreshEntry`, `employeeCode`, `filter_businesspartner`, `filter_saleoutlet`, `fromdate`, `reportsqlCode`, `todate`, `user_name`, `usermenuid`

#### `reportdefault/GOX/GW/01/GOX-GW-01.jrxml`

- parameters: `filter_as_before` String; `filter_as_after` String; `filter_fromdate` String; `filter_todate` String; `sort_order1` String; `filter_show_before` String; `filter_show_after` String; `ExternalWhereClause` String = `"sn.matid in (1697172) and sn.stocktypecode not in('Non stock Item') and sn.special_materialtype not in('goldfee')"`; `report_by` String; `filter_todate_before` String; `filter_todate_after` String; `report_code` String; `report_name` String; `fromdate` String; `todate` String; `BUSINESSENTITYID` String = `""`; `filter_businesspartner` String; `filter_saleoutlet` String; `report_by` 
- fields: row_num, createtime, txno, refdocno, businesspartnercode, businesspartnername, outletcode, outletname, materialcode, materialname, quantity, order_unitcode, order_unitname, weight, salepersoncode, salepersonname
- variables (สูตรรวม/คำนวณ): `sum_weight_total` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=GOX-GW-01)

- REPORTCODE: `GOX-GW-01`
- REPORTNAME: `GOX-GW-01`
- PARAMETERFIELDNAME: `filter_fromdate,filter_todate,ExternalWhereClause`
- KEYVALUES: `row_num,createtime,refdocno,businesspartnercode,businesspartnername,outletname,materialname,quantity,order_unitname,weight,salepersoncode`
- HEADERCAPTION: `ลำดับ,วันที่ทำรายการ,เลขเอกสารอ้างอิง,รหัสลูกค้า,ชื่อลูกค้า,จุดขาย,รายการทองรูปพรรณ,จำนวน(ชิ้น),หน่วย,น้ำหนัก(G),พนักงานขาย`
- backup_reportname
: ` `

```sql
SELECT ROW_NUMBER() OVER (ORDER BY posob.createtime, matitem.detailorderno) AS row_num  , posob.createtime  , posob.txno  , posob.refdocno  , posob.businesspartnercode, posob.businesspartnername  , posob.outletcode, posob.outletname  , matitem.materialcode, matitem.materialname  , matitem.quantity  , matitem.order_unitcode, matitem.order_unitname  , matitem.weight  , posob.salepersoncode, posob.salepersonname  FROM posoutbounddeliveryposoutbounddelivery posob   INNER JOIN posoutbounddeliveryposoutbounddeliverymaterialitem matitem on posob.id = matitem.posoutbounddeliveryid   WHERE true    and posob.document_categorycode in('DT-POS-OB-01GX')   $P!{ExternalWhereClause}   ORDER BY posob.createtime, matitem.detailorderno  ;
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

