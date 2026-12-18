# รายงานกลุ่ม TDX

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## TDX-AP-01 — TDX-AP-01 รายงานเจ้าหนี้ over due

- เมนู: TDX-AP-01 รายงานเจ้าหนี้ over due
- ไฟล์ filter: `reportdefault/TDX/AP/01/filter_ap_subledger_overdue.jsp` (ไม่พบไฟล์บน 233)

## TDX-AP-02 — TDX-AP-02 รายงานเจ้าหนี้ตามกำหนดชำระ

- เมนู: TDX-AP-02 รายงานเจ้าหนี้ตามกำหนดชำระ
- ไฟล์ filter: `reportdefault/TDX/AP/02/filter_creditor_due_for_payment.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AP-02)

- REPORTCODE: `TDX-AP-02`
- REPORTNAME: `TDX-AP-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `customercode,customername,refdocno,materialname,txno,txdate,duedate,qty_unit,priceperunit,netamount_after_vat,outstanding,pricetotal,status`
- HEADERCAPTION: `AccountId,ชื่อลูกค้า,เลขที่อ้างอิง,ประเภทสินค้า,เลขที่เอกสาร,วันที่ทำรายการ,วันที่ครบกำหนดชำระ,จำนวน,ราคาต่อหน่วย,ยอดเรียกเก็บ,ยอดค้างชำระ,ยอดชำระ,สถานะ`
- backup_reportname
: ` `

```sql
select po.external_refdoctype as customercode  ,businesspartner.name as customername  ,ifnull(po.refdocno,"") as refdocno  ,material.code as materialcode  ,material.name as materialname  ,po.txno as txno  ,po.txdate as txdate  ,ap.duedate as duedate  ,poitem.order_unitname as unit  ,poitem.price_per_unit as priceperunit  ,ifnull(pv.payment_medium_amount,0.00) as pricetotal  ,ifnull( statusmap.display,po.status) as status  ,po.external_refdoctype as sort_field1  ,pv.txno  ,if(netsell.quantity is not null, poitem.quantity - netsell.quantity, poitem.quantity) as  quantity  ,ifnull(poitem.netamount_after_vat - sum(pvmat.pay_amount),poitem.netamount_after_vat ) as outstanding  ,poitem.netamount_after_vat  , concat(if(netsell.quantity is not null, poitem.quantity - netsell.quantity, poitem.quantity), ' ', poitem.order_unitname) as qty_unit   from popo as po  inner join popomaterialitem as poitem on po.id=poitem.poid  inner join materialmaterial as material on poitem.materialid=material.id  inner join businesspartnerbusinesspartner as businesspartner on po.BUSINESSPARTNERID = businesspartner.id  left join wfdisplaymap statusmap on po.status = statusmap.value  and statusmap.doctype = 'Po' and statusmap.displaygroup = 'status'  inner join apap ap on ap.refdocno = po.refdocno and ap.movementtypecode = 'AP-40'  left join pvpvmaterialitem pvmat on pvmat.remark = ap.refdocno  left join pvpv pv on pv.id = pvmat.pvid  left join ggwnettingtradeggwnettingtradeselltradeitem netsell on netsell.refdocno = ap.refdocno and netsell.status  in ('success','success_pv')  where $P!{ExternalWhereClause}   and  ap.status not in ('cancel','success','success1','cancel_limit')  and po.status not in('cancel','cancel_limit','success','success1')  group by pv.txno,ap.refdocno  order by businesspartner.id ,po.txdate  ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AP-02_drilldown)

- REPORTCODE: `TDX-AP-02_drilldown`
- REPORTNAME: `TDX-AP-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `customercode,customername,refdocno,materialname,txno,txdate,duedate,qty_unit,priceperunit,netamount_after_vat,outstanding,pricetotal,status`
- HEADERCAPTION: `AccountId,ชื่อลูกค้า,เลขที่อ้างอิง,ประเภทสินค้า,เลขที่เอกสาร,วันที่ทำรายการ,วันที่ครบกำหนดชำระ,จำนวน,ราคาต่อหน่วย,ยอดเรียกเก็บ,ยอดค้างชำระ,ยอดชำระ,สถานะ`
- backup_reportname
: ` `

```sql
select po.external_refdoctype as customercode  ,businesspartner.name as customername  ,ifnull(po.refdocno,"") as refdocno  ,material.code as materialcode  ,material.name as materialname  ,po.txno as txno  ,po.txdate as txdate  ,ap.duedate as duedate  ,poitem.order_unitname as unit  ,poitem.price_per_unit as priceperunit  ,ifnull(pv.payment_medium_amount,0.00) as pricetotal  ,ifnull( statusmap.display,po.status) as status  ,po.external_refdoctype as sort_field1  ,pv.txno  ,if(netsell.quantity is not null, poitem.quantity - netsell.quantity, poitem.quantity) as  quantity  ,ifnull(poitem.netamount_after_vat - sum(pvmat.pay_amount),poitem.netamount_after_vat ) as outstanding  ,poitem.netamount_after_vat  , concat(if(netsell.quantity is not null, poitem.quantity - netsell.quantity, poitem.quantity), ' ', poitem.order_unitname) as qty_unit   from popo as po  inner join popomaterialitem as poitem on po.id=poitem.poid  inner join materialmaterial as material on poitem.materialid=material.id  inner join businesspartnerbusinesspartner as businesspartner on po.BUSINESSPARTNERID = businesspartner.id  left join wfdisplaymap statusmap on po.status = statusmap.value  and statusmap.doctype = 'Po' and statusmap.displaygroup = 'status'  inner join apap ap on ap.refdocno = po.refdocno and ap.movementtypecode = 'AP-40'  left join pvpvmaterialitem pvmat on pvmat.remark = ap.refdocno  left join pvpv pv on pv.id = pvmat.pvid  left join ggwnettingtradeggwnettingtradeselltradeitem netsell on netsell.refdocno = ap.refdocno and netsell.status  in ('success','success_pv')  where $P!{ExternalWhereClause}   and  ap.status not in ('cancel','success','success1','cancel_limit')  and po.status not in('cancel','cancel_limit','success','success1')  group by pv.txno,ap.refdocno  order by businesspartner.id ,po.txdate  ;
```

## TDX-AP-03 — TDX-AP-03 รายละเอียดเจ้าหนี้คงค้าง

- เมนู: TDX-AP-03 รายละเอียดเจ้าหนี้คงค้าง
- ไฟล์ filter: `reportdefault/TDX/AP/03/filter_ap_subledger_overdue.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AP-03)

- REPORTCODE: `TDX-AP-03`
- REPORTNAME: `TDX-AP-03`
- PARAMETERFIELDNAME: `ExternalWhereClause,employeeCode`
- KEYVALUES: `glaccount,businesspartnercode,businesspartnername,refdocno,flow_refdocno,txdate,duedate,remain_amount,outstanding,pending,overdue`
- HEADERCAPTION: `หมายเลขบัญชี,รหัสเจ้าหนี้,ชื่อเจ้าหนี้,เลขเอกสารอ้างอิง,เลขที่เอกสารต้นทาง,วันที่บันทึก,วันที่ครบกำหนด,ยอดคงค้าง,ดอกเบี้ยผิดนัด,คงค้าง,เกินกำหนด`
- backup_reportname
: ` `

```sql
SELECT temp.glaccountcode  , temp.glaccountname,temp.accountnature_sign  , temp.businesspartnercode,temp.businesspartnername  , replace(temp.purchasetaxinvoice, ',', concat(',', CHAR(13), CHAR(10))) as purchasetaxinvoice  , temp.flow_refdocno  , temp.txdate  , temp.duedate  , temp.remain_amount  , temp.overdue  , temp.remark  , ap.refdocno  , temp.pending  , ifnull(vor.outstanding,0.00) as outstanding  , concat(temp.glaccountcode, '-', temp.glaccountname) as glaccount  FROM temp_report_ap_subledger_overdue_$P!{employeeCode} temp  inner join apap ap on ap.txno = temp.flow_refdocno  left join ggwoverdueorderggwoverdueorder vor on vor.refdocno = ap.refdocno  order by temp.businesspartnercode, temp.txdate, temp.flow_refdocno  ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AP-03_drilldown)

- REPORTCODE: `TDX-AP-03_drilldown`
- REPORTNAME: `TDX-AP-03`
- PARAMETERFIELDNAME: `ExternalWhereClause,employeeCode`
- KEYVALUES: `glaccount,businesspartnercode,businesspartnername,refdocno,flow_refdocno,txdate,duedate,remain_amount,outstanding,pending,overdue`
- HEADERCAPTION: `หมายเลขบัญชี,รหัสเจ้าหนี้,ชื่อเจ้าหนี้,เลขเอกสารอ้างอิง,เลขที่เอกสารต้นทาง,วันที่บันทึก,วันที่ครบกำหนด,ยอดคงค้าง,ดอกเบี้ยผิดนัด,คงค้าง,เกินกำหนด`
- backup_reportname
: ` `

```sql
SELECT temp.glaccountcode  , temp.glaccountname,temp.accountnature_sign  , temp.businesspartnercode,temp.businesspartnername  , replace(temp.purchasetaxinvoice, ',', concat(',', CHAR(13), CHAR(10))) as purchasetaxinvoice  , temp.flow_refdocno  , temp.txdate  , temp.duedate  , temp.remain_amount  , temp.overdue  , temp.remark  , ap.refdocno  , temp.pending  , ifnull(vor.outstanding,0.00) as outstanding  , concat(temp.glaccountcode, '-', temp.glaccountname) as glaccount  FROM temp_report_ap_subledger_overdue_$P!{employeeCode} temp  inner join apap ap on ap.txno = temp.flow_refdocno  left join ggwoverdueorderggwoverdueorder vor on vor.refdocno = ap.refdocno  order by temp.businesspartnercode, temp.txdate, temp.flow_refdocno  ;
```

## TDX-AR-01 — TDX-AR-01 รายงานลูกหนี้ over due

- เมนู: TDX-AR-01 รายงานลูกหนี้ over due
- ไฟล์ filter: `reportdefault/TDX/AR/01/filter_ar_subledger_overdue.jsp` (ไม่พบไฟล์บน 233)

## TDX-AR-02 — TDX-AR-02 รายงานลูกหนี้ตามกำหนดชำระ

- เมนู: TDX-AR-02 รายงานลูกหนี้ตามกำหนดชำระ
- ไฟล์ filter: `reportdefault/TDX/AR/02/filter_debtors_due_for_payment.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AR-02)

- REPORTCODE: `TDX-AR-02`
- REPORTNAME: `TDX-AR-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `customercode,customername,refdocno,materialname,txno,txdate,duedate,qty_unit,priceperunit,netamount_after_vat,outstanding,pricetotal,status`
- HEADERCAPTION: `AccountId,ชื่อลูกค้า,เลขที่อ้างอิง,ประเภทสินค้า,เลขที่เอกสาร,วันที่ทำรายการ,วันที่ครบกำหนดชำระ,จำนวน,ราคาต่อหน่วย,ยอดเรียกเก็บ,ยอดค้างชำระ,ยอดชำระ,สถานะ`
- backup_reportname
: ` `

```sql
select saleorder.external_refdoctype as customercode  ,businesspartner.name as customername  ,ifnull(saleorderitem.remark,"") as refdocno  ,saleorderitem.materialcode as materialcode  ,saleorderitem.materialname as materialname  ,saleorder.txno as txno  ,saleorder.txdate as txdate  ,ar.duedate as duedate  ,saleorderitem.quantity as quantity  ,saleorderitem.order_unitname as unit  ,saleorderitem.price_per_unit as priceperunit  ,ifnull(sum(rvpay.medium_amount),0.00)  as pricetotal  ,if(ar.status='active1','ตั้งหนี้ชำระล่วงหน้าแล้ว', statusmap.display) as status  ,saleorder.external_refdoctype as sort_field1  ,ar.flow_refdocno,ar.refdocno,ar.txno, rvmat.flow_refdocno as rv_flow_refdocno  ,if(rvpay.medium_amount is  null,saleorderitem.netamount_after_vat , saleorderitem.netamount_after_vat - sum(rvpay.medium_amount))  as outstanding  ,saleorderitem.netamount_after_vat  ,ar.status  , concat(saleorderitem.quantity, ' ', saleorderitem.order_unitname) as qty_unit   from saleordersaleorder as saleorder  inner join saleordersaleordermaterialitem as saleorderitem on saleorder.id=saleorderitem.saleorderid  inner join materialmaterial material on saleorderitem.materialid = material.id  inner join businesspartnerbusinesspartner as businesspartner on saleorder.BUSINESSPARTNERID = businesspartner.id  left join arar ar on ar.refdocno = saleorder.refdocno and ar.txtype  = 'AR1'  left join wfdisplaymap statusmap on ar.status = statusmap.value  and statusmap.doctype = 'ar' and statusmap.displaygroup = 'status'  left join rvrvmaterialitem rvmat on rvmat.flow_refdocno = ar.txno  left join rvrv rv on rv.id = rvmat.rvid  left join rvrvpaymentitem rvpay on rvpay.rvid = rv.id  where ar.status not in ('cancel','success1','cancel_limit')  and $P!{ExternalWhereClause}  group by saleorder.txno  order by businesspartner.id ,saleorder.txdate
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AR-02_drilldown)

- REPORTCODE: `TDX-AR-02_drilldown`
- REPORTNAME: `TDX-AR-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `customercode,customername,refdocno,materialname,txno,txdate,duedate,qty_unit,priceperunit,netamount_after_vat,outstanding,pricetotal,status`
- HEADERCAPTION: `AccountId,ชื่อลูกค้า,เลขที่อ้างอิง,ประเภทสินค้า,เลขที่เอกสาร,วันที่ทำรายการ,วันที่ครบกำหนดชำระ,จำนวน,ราคาต่อหน่วย,ยอดเรียกเก็บ,ยอดค้างชำระ,ยอดชำระ,สถานะ`
- backup_reportname
: ` `

```sql
select saleorder.external_refdoctype as customercode  ,businesspartner.name as customername  ,ifnull(saleorderitem.remark,"") as refdocno  ,saleorderitem.materialcode as materialcode  ,saleorderitem.materialname as materialname  ,saleorder.txno as txno  ,saleorder.txdate as txdate  ,ar.duedate as duedate  ,saleorderitem.quantity as quantity  ,saleorderitem.order_unitname as unit  ,saleorderitem.price_per_unit as priceperunit  ,ifnull(sum(rvpay.medium_amount),0.00)  as pricetotal  ,if(ar.status='active1','ตั้งหนี้ชำระล่วงหน้าแล้ว', statusmap.display) as status  ,saleorder.external_refdoctype as sort_field1  ,ar.flow_refdocno,ar.refdocno,ar.txno, rvmat.flow_refdocno as rv_flow_refdocno  ,if(rvpay.medium_amount is  null,saleorderitem.netamount_after_vat , saleorderitem.netamount_after_vat - sum(rvpay.medium_amount))  as outstanding  ,saleorderitem.netamount_after_vat  ,ar.status  , concat(saleorderitem.quantity, ' ', saleorderitem.order_unitname) as qty_unit   from saleordersaleorder as saleorder  inner join saleordersaleordermaterialitem as saleorderitem on saleorder.id=saleorderitem.saleorderid  inner join materialmaterial material on saleorderitem.materialid = material.id  inner join businesspartnerbusinesspartner as businesspartner on saleorder.BUSINESSPARTNERID = businesspartner.id  left join arar ar on ar.refdocno = saleorder.refdocno and ar.txtype  = 'AR1'  left join wfdisplaymap statusmap on ar.status = statusmap.value  and statusmap.doctype = 'ar' and statusmap.displaygroup = 'status'  left join rvrvmaterialitem rvmat on rvmat.flow_refdocno = ar.txno  left join rvrv rv on rv.id = rvmat.rvid  left join rvrvpaymentitem rvpay on rvpay.rvid = rv.id  where ar.status not in ('cancel','success1','cancel_limit')  and $P!{ExternalWhereClause}  group by saleorder.txno  order by businesspartner.id ,saleorder.txdate
```

## TDX-AR-03 — TDX-AR-03 รายละเอียดลูกหนี้คงค้าง

- เมนู: TDX-AR-03 รายละเอียดลูกหนี้คงค้าง
- ไฟล์ filter: `reportdefault/TDX/AR/03/filter_ar_subledger_overdue.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AR-03)

- REPORTCODE: `TDX-AR-03`
- REPORTNAME: `TDX-AR-03`
- PARAMETERFIELDNAME: `employeeCode`
- KEYVALUES: `glaccount,businesspartnercode,businesspartnername,refdocno,flow_refdocno,txdate,duedate,remain_amount,outstanding,pending,overdue`
- HEADERCAPTION: `หมายเลขบัญชี,รหัสเจ้าหนี้,ชื่อเจ้าหนี้,เลขเอกสารอ้างอิง,เลขที่เอกสารต้นทาง,วันที่บันทึก,วันที่ครบกำหนด,ยอดคงค้าง,ดอกเบี้ยผิดนัด,คงค้าง,เกินกำหนด`
- backup_reportname
: ` `

```sql
SELECT temp.glaccountcode,temp.glaccountname  , temp.accountnature_sign  , temp.businesspartnercode, temp.businesspartnername  , temp.salestaxinvoice  , temp.flow_refdocno  , temp.txdate  , temp.duedate  , temp.remain_amount,temp.overdue,temp.remark  , ar.refdocno  , temp.pending  , ifnull(vor.outstanding,0.00) as outstanding  , concat(temp.glaccountcode, '-', temp.glaccountname) as glaccount   FROM temp_report_ar_subledger_overdue_$P!{employeeCode} temp   inner join arar ar on ar.txno = temp.flow_refdocno   left join ggwoverdueorderggwoverdueorder vor on vor.refdocno = ar.refdocno   order by temp.businesspartnercode, temp.txdate, temp.flow_refdocno   ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-AR-03_drilldown)

- REPORTCODE: `TDX-AR-03_drilldown`
- REPORTNAME: `TDX-AR-03`
- PARAMETERFIELDNAME: `employeeCode`
- KEYVALUES: `glaccount,businesspartnercode,businesspartnername,refdocno,flow_refdocno,txdate,duedate,remain_amount,outstanding,pending,overdue`
- HEADERCAPTION: `หมายเลขบัญชี,รหัสเจ้าหนี้,ชื่อเจ้าหนี้,เลขเอกสารอ้างอิง,เลขที่เอกสารต้นทาง,วันที่บันทึก,วันที่ครบกำหนด,ยอดคงค้าง,ดอกเบี้ยผิดนัด,คงค้าง,เกินกำหนด`
- backup_reportname
: ` `

```sql
SELECT temp.glaccountcode,temp.glaccountname  , temp.accountnature_sign  , temp.businesspartnercode, temp.businesspartnername  , temp.salestaxinvoice  , temp.flow_refdocno  , temp.txdate  , temp.duedate  , temp.remain_amount,temp.overdue,temp.remark  , ar.refdocno  , temp.pending  , ifnull(vor.outstanding,0.00) as outstanding  , concat(temp.glaccountcode, '-', temp.glaccountname) as glaccount   FROM temp_report_ar_subledger_overdue_$P!{employeeCode} temp   inner join arar ar on ar.txno = temp.flow_refdocno   left join ggwoverdueorderggwoverdueorder vor on vor.refdocno = ar.refdocno   order by temp.businesspartnercode, temp.txdate, temp.flow_refdocno   ;
```

## TDX-CL-01 — TDX-CL-01 รายงานฝากถอนทองประกัน (Gold Deposit)

- เมนู: TDX-CL-01 รายงานฝากถอนทองประกัน (Gold Deposit)
- ไฟล์ filter: `reportdefault/TDX/CL/01/filter_ar_deposit_gold.jsp` (ไม่พบไฟล์บน 233)

## TDX-CL-02 — TDX-CL-02 รายงานฝากถอนเงินหลักประกัน

- เมนู: TDX-CL-02 รายงานฝากถอนเงินหลักประกัน
- ไฟล์ filter: `reportdefault/TDX/CL/02/filter_ar_deposit.jsp` (ไม่พบไฟล์บน 233)

## TDX-CM-01 — TDX-CM-01 วงเงินพิเศษ

- เมนู: TDX-CM-01 วงเงินพิเศษ
- ไฟล์ filter: `reportdefault/TDX/CM/01/filter_credit_temporary_buy_cmgs.jsp` (ไม่พบไฟล์บน 233)

## TDX-CM-02 — TDX-CM-02 วงเงินชั่วคราว

- เมนู: TDX-CM-02 วงเงินชั่วคราว
- ไฟล์ filter: `reportdefault/TDX/CM/02/filter_credit_temporary_buy.jsp` (ไม่พบไฟล์บน 233)

## TDX-CM-03 — TDX-CM-03 Goldpaid

- เมนู: TDX-CM-03 Goldpaid
- ไฟล์ filter: `reportdefault/TDX/CM/03/filter_goldpaid.jsp` (ไม่พบไฟล์บน 233)

## TDX-CM-04 — TDX-CM-04 Gold Available

- เมนู: TDX-CM-04 Gold Available
- ไฟล์ filter: `reportdefault/TDX/CM/04/filter_gold_available.jsp` (ไม่พบไฟล์บน 233)

## TDX-CR-01 — TDX-CR-01 Customer Portfolio

- เมนู: TDX-CR-01 Customer Portfolio
- ไฟล์ filter: `reportdefault/TDX/CR/01/filter_customer_portfolio.jsp` (ไม่พบไฟล์บน 233)

## TDX-CR-02 — TDX-CR-02 Company Portfolio

- เมนู: TDX-CR-02 Company Portfolio
- ไฟล์ filter: `reportdefault/TDX/CR/02/filter_company_portfolio.jsp` (ไม่พบไฟล์บน 233)

## TDX-CR-03 — TDX-CR-03 รายงาน template upload PO/AP

- เมนู: TDX-CR-03 รายงาน template upload PO/AP
- ไฟล์ filter: `reportdefault/TDX/CR/03/filter_template_po_ar.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-CR-03)

- REPORTCODE: `TDX-CR-03`
- REPORTNAME: `TDX-CR-03`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `h_refdocno,h_txdate,h_movementtypecode,h_departmentcode,h_credit_term,h_storagelocationcode,h_businesspartnercode,h_remark,detailorderno,materialcode,quantity,price_per_unit,discount_value,vat_value,remark`
- HEADERCAPTION: `h_refdocno,h_txdate,h_movementtypecode,h_departmentcode,h_credit_term,h_storagelocationcode,h_businesspartnercode,h_remark,detailorderno,materialcode,quantity,price_per_unit,discount_value,vat_value,remark`
- backup_reportname
: ` `

```sql
SELECT po.refdocno as h_refdocno, po.txdate as h_txdate  , po.movementtypecode as h_movementtypecode, po.departmentcode as h_departmentcode  , po.credit_term as h_credit_term  , po.storagelocationcode as h_storagelocationcode, po.businesspartnercode as h_businesspartnercode  , po.remark as h_remark  , matitem.detailorderno, matitem.materialcode  , matitem.quantity  , matitem.price_per_unit, matitem.discount_value, matitem.vat_value  , matitem.remark   FROM popo po   INNER JOIN popomaterialitem matitem on po.id = matitem.poid   WHERE $P!{ExternalWhereClause}   ORDER BY po.refdocno, matitem.detailorderno
```

## TDX-CR-04 — TDX-CR-04 รายงาน template upload SO/AR

- เมนู: TDX-CR-04 รายงาน template upload SO/AR
- ไฟล์ filter: `reportdefault/TDX/CR/04/filter_template_so_ap.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-CR-04)

- REPORTCODE: `TDX-CR-04`
- REPORTNAME: `TDX-CR-04`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `h_refdocno,h_txdate,h_movementtypecode,h_departmentcode,h_credit_term,h_storagelocationcode,h_businesspartnercode,h_remark,detailorderno,materialcode,quantity,price_per_unit,discount_value,vat_value,remark`
- HEADERCAPTION: `h_refdocno,h_txdate,h_movementtypecode,h_departmentcode,h_credit_term,h_storagelocationcode,h_businesspartnercode,h_remark,detailorderno,materialcode,quantity,price_per_unit,discount_value,vat_value,remark`
- backup_reportname
: ` `

```sql
SELECT so.refdocno as h_refdocno, so.txdate as h_txdate  , so.movementtypecode as h_movementtypecode, so.departmentcode as h_departmentcode  , so.credit_term as h_credit_term  , so.storagelocationcode as h_storagelocationcode, so.businesspartnercode as h_businesspartnercode  , so.remark as h_remark  , matitem.detailorderno, matitem.materialcode  , matitem.quantity  , matitem.price_per_unit, matitem.discount_value, matitem.vat_value  , matitem.remark   FROM saleordersaleorder so   INNER JOIN saleordersaleordermaterialitem matitem on so.id = matitem.saleorderid   WHERE $P!{ExternalWhereClause}   ORDER BY so.refdocno, matitem.detailorderno
```

## TDX-IB-01 — TDX-IB-01 รายงานลูกค้าส่งมอบทอง ( Trade )

- เมนู: TDX-IB-01 รายงานลูกค้าส่งมอบทอง ( Trade )
- ไฟล์ filter: `reportdefault/TDX/IB/01/filter_ib_listing.jsp` (ไม่พบไฟล์บน 233)

## TDX-MM-01 — TDX-MM-01 รายงานคลัง Gold trade

- เมนู: TDX-MM-01 รายงานคลัง Gold trade
- ไฟล์ filter: `reportdefault/TDX/MM/01/filter_gr_listing.jsp` (ไม่พบไฟล์บน 233)

## TDX-MM-02 — TDX-MM-02 กระทบยอดคลังสินค้า และ wallet

- เมนู: TDX-MM-02 กระทบยอดคลังสินค้า และ wallet
- ไฟล์ filter: `reportdefault/TDX/MM/02/filter_inventory_status_wallet.jsp` (ไม่พบไฟล์บน 233)

## TDX-MM-03 — TDX-MM-03 กระทบยอดคลังสินค้า และ wallet

- เมนู: TDX-MM-03 กระทบยอดคลังสินค้า และ wallet
- ไฟล์ filter: `reportdefault/TDX/MM/03/filter_inventory_status_wallet.jsp` (ไม่พบไฟล์บน 233)

## TDX-MM-04 — TDX-MM-04 กระทบยอดคลังสินค้า และ wallet

- เมนู: TDX-MM-04 กระทบยอดคลังสินค้า และ wallet
- ไฟล์ filter: `reportdefault/TDX/MM/04/filter_inventory_status_wallet.jsp` (ไม่พบไฟล์บน 233)

## TDX-OB-01 — TDX-OB-01 รายงานการส่งมอบทองคำ

- เมนู: TDX-OB-01 รายงานการส่งมอบทองคำ
- ไฟล์ filter: `reportdefault/TDX/OB/01/filter_ob_listing.jsp` (ไม่พบไฟล์บน 233)

## TDX-PV-01 — TDX-PV-01 รายงานจ่ายเงินค่าทอง

- เมนู: TDX-PV-01 รายงานจ่ายเงินค่าทอง
- ไฟล์ filter: `reportdefault/TDX/PV/01/filter_pv_listing.jsp` (ไม่พบไฟล์บน 233)

## TDX-PV-02 — TDX-PV-02 รายงานจ่ายเงิน Netting

- เมนู: TDX-PV-02 รายงานจ่ายเงิน Netting
- ไฟล์ filter: `reportdefault/TDX/PV/02/filter_pv_listing.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-PV-02)

- REPORTCODE: `TDX-PV-02`
- REPORTNAME: `TDX-PV-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `refdocno,external_refdoctype,payee_businesspartnername,refdocdate,duedate,netamount_after_vat,txno,movementtype,txdate,paymentmethodname,payment_medium_amount,outstanding,status,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเงินที่ต้องชำระ (บาท),เลขที่เอกสาร,ประเภทรายการ,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดชำระเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select if(pv.refdocno = '' or pv.refdocno is null, '-', pv.refdocno) as refdocno  , pv.external_refdoctype  , pv.payee_businesspartnername  , pv.refdocdate  , pv.duedate  , pv.netamount_after_vat  , pv.txno  , pv.movementtypecode  , pv.movementtypename  , concat(pv.movementtypecode, ' ', pv.movementtypename) as movementtype  , pv.txdate  , ifnull(pay.paymentmethodname,'-') as paymentmethodname  , if(method.is_cash = 'Y', '', kyc.persons_howto_pay_banknamename) as bankname  , if(method.is_cash = 'Y','', kyc.persons_howto_pay_bankacct_no) as account_no  , pay.medium_amount as payment_medium_amount  , ifnull(pv.outstanding,0) as outstanding  , if(a.display <> '', a.display, pv.status) as status  , pv.createbyname  from pvpv pv   left join pvpvpaymentitem pay on pay.pvid = pv.id   left join ggwkyccorporationggwkyccorporation kyc on kyc.txno =  pv.parent_refdocno   left join paymentmethodpaymentmethod method on method.id = pay.paymentmethodid   left join wfdisplaymap a on a.value = pv.status    and doctype = 'pv'    and a.displaygroup = 'status'   where true and $P!{ExternalWhereClause}    and pv.MOVEMENTTYPECODE in ('PV-30')   group by pv.txno,pv.refdocno,pv.external_refdoctype,payee_businesspartnername,pv.refdocdate,pv.duedate,pv.netamount_after_vat   order by pv.external_refdoctype
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-PV-02_drilldown)

- REPORTCODE: `TDX-PV-02_drilldown`
- REPORTNAME: `TDX-PV-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `refdocno,external_refdoctype,payee_businesspartnername,refdocdate,duedate,netamount_after_vat,txno,movementtype,txdate,paymentmethodname,payment_medium_amount,outstanding,status,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเงินที่ต้องชำระ (บาท),เลขที่เอกสาร,ประเภทรายการ,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดชำระเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select if(pv.refdocno = '' or pv.refdocno is null, '-', pv.refdocno) as refdocno  , pv.external_refdoctype  , pv.payee_businesspartnername  , pv.refdocdate  , pv.duedate  , pv.netamount_after_vat  , pv.txno  , pv.movementtypecode  , pv.movementtypename  , concat(pv.movementtypecode, ' ', pv.movementtypename) as movementtype  , pv.txdate  , ifnull(pay.paymentmethodname,'-') as paymentmethodname  , if(method.is_cash = 'Y', '', kyc.persons_howto_pay_banknamename) as bankname  , if(method.is_cash = 'Y','', kyc.persons_howto_pay_bankacct_no) as account_no  , pay.medium_amount as payment_medium_amount  , ifnull(pv.outstanding,0) as outstanding  , if(a.display <> '', a.display, pv.status) as status  , pv.createbyname  from pvpv pv   left join pvpvpaymentitem pay on pay.pvid = pv.id   left join ggwkyccorporationggwkyccorporation kyc on kyc.txno =  pv.parent_refdocno   left join paymentmethodpaymentmethod method on method.id = pay.paymentmethodid   left join wfdisplaymap a on a.value = pv.status    and doctype = 'pv'    and a.displaygroup = 'status'   where true and $P!{ExternalWhereClause}    and pv.MOVEMENTTYPECODE in ('PV-30')   group by pv.txno,pv.refdocno,pv.external_refdoctype,payee_businesspartnername,pv.refdocdate,pv.duedate,pv.netamount_after_vat   order by pv.external_refdoctype
```

## TDX-RV-01 — TDX-RV-01 รายการรับชำระเงิน

- เมนู: TDX-RV-01 รายการรับชำระเงิน
- ไฟล์ filter: `reportdefault/TDX/RV/01/filter_rv_listing.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-RV-01)

- REPORTCODE: `TDX-RV-01`
- REPORTNAME: `TDX-RV-01`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `txno,ggwcustomerid,payer_businesspartnername,createtime,duedate,unpaid_amount,refdocno,txdate,receivemethodname,payment_medium_amount,outstanding,status_display,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร RV,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเรียกเก็บเงิน (บาท),เลขที่เอกสารอ้างอิง,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดรับเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select if(ar.refdocno = '' or ar.refdocno is null, '-', ar.refdocno) as refdocno  , rv.external_refdoctype  , rv.payer_businesspartnername  , rv.createtime  , ar.duedate  , ar.amount as netamount_after_vat  , rvmat.unpaid_amount as unpaid_amount  , rv.txno  , rv.txdate  , pay.receivemethodname  , ifnull(rvmat.pay_amount,0)  as payment_medium_amount  , ifnull(rvmat.unpaid_amount - rvmat.pay_amount,0) as outstanding  , if(a.display <> '', a.display, rv.status) as status_display  , rv.createbycode  , rv.createbyname  , partner.ggwcustomerid   from rvrv rv   left join traderpartnertraderpartner partner on rv.payer_businesspartnercode = partner.businesspartnercode   left join rvrvpaymentitem pay on pay.rvid = rv.id   left join rvrvmaterialitem rvmat on rvmat.rvid = rv.id   left join arar ar on rvmat.flow_refdocno = ar.txno   inner join wfdisplaymap a on a.value = ar.status    and doctype = 'ar'    and a.displaygroup='status'   where true and  $P!{ExternalWhereClause}    and rv.MOVEMENTTYPECODE in ('RV-29')   order by partner.ggwcustomerid,rv.txno  ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-RV-01_drilldown)

- REPORTCODE: `TDX-RV-01_drilldown`
- REPORTNAME: `TDX-RV-01`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `txno,ggwcustomerid,payer_businesspartnername,createtime,duedate,unpaid_amount,refdocno,txdate,receivemethodname,payment_medium_amount,outstanding,status_display,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร RV,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเรียกเก็บเงิน (บาท),เลขที่เอกสารอ้างอิง,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดรับเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select if(ar.refdocno = '' or ar.refdocno is null, '-', ar.refdocno) as refdocno  , rv.external_refdoctype  , rv.payer_businesspartnername  , rv.createtime  , ar.duedate  , ar.amount as netamount_after_vat  , rvmat.unpaid_amount as unpaid_amount  , rv.txno  , rv.txdate  , pay.receivemethodname  , ifnull(rvmat.pay_amount,0)  as payment_medium_amount  , ifnull(rvmat.unpaid_amount - rvmat.pay_amount,0) as outstanding  , if(a.display <> '', a.display, rv.status) as status_display  , rv.createbycode  , rv.createbyname  , partner.ggwcustomerid   from rvrv rv   left join traderpartnertraderpartner partner on rv.payer_businesspartnercode = partner.businesspartnercode   left join rvrvpaymentitem pay on pay.rvid = rv.id   left join rvrvmaterialitem rvmat on rvmat.rvid = rv.id   left join arar ar on rvmat.flow_refdocno = ar.txno   inner join wfdisplaymap a on a.value = ar.status    and doctype = 'ar'    and a.displaygroup='status'   where true and  $P!{ExternalWhereClause}    and rv.MOVEMENTTYPECODE in ('RV-29')   order by partner.ggwcustomerid,rv.txno  ;
```

## TDX-RV-02 — TDX-RV-02 รายการรับเงิน Netting

- เมนู: TDX-RV-02 รายการรับเงิน Netting
- ไฟล์ filter: `reportdefault/TDX/RV/02/filter_rv_listing.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-RV-02)

- REPORTCODE: `TDX-RV-02`
- REPORTNAME: `TDX-RV-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `refdocno,ggwcustomerid,payer_businesspartnername,createtime,duedate,netamount_after_vat,txno,txdate,receivemethodname,unpaid_amount,outstanding,status_display,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเรียกเก็บเงิน (บาท),เลขที่เอกสาร RV,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดรับเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select distinct   if(ar.refdocno = '' or ar.refdocno is null, '-', ar.refdocno) as refdocno  , rv.external_refdoctype  , rv.payer_businesspartnername  , rv.createtime  , ar.duedate  , rv.unpaid_amount as  netamount_after_vat  , rv.txno  , rv.txdate  , pay.receivemethodcode  , pay.receivemethodname  , ifnull(rv.unpaid_amount - rv.pay_amount,0) as outstanding  , ifnull(rv.pay_amount,0) as unpaid_amount  , a.display as status_display  , rv.createbycode  , rv.createbyname  , partner.ggwcustomerid   from rvrv rv   left join traderpartnertraderpartner partner on rv.payer_businesspartnercode = partner.businesspartnercode   inner join rvrvpaymentitem pay on pay.rvid = rv.id   left join rvrvmaterialitem rvmat on rvmat.rvid = rv.id   left join arar ar on rvmat.flow_refdocno = ar.txno   inner join wfdisplaymap a on a.value = rv.status    and doctype = 'rv'    and a.displaygroup = 'status'   left join ggwnettingtradeggwnettingtradebuytradeitem netbuy on netbuy.refdocno = rv.refdocno   left join ggwnettingtradeggwnettingtrade netting on netting.id = netbuy.ggwnettingtradeid   where true and $P!{ExternalWhereClause}    and rv.MOVEMENTTYPECODE in ('RV-30')    and rv.status not in ('new1')   order by rv.refdocno, partner.ggwcustomerid, rv.txno   ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-RV-02_drilldown)

- REPORTCODE: `TDX-RV-02_drilldown`
- REPORTNAME: `TDX-RV-02`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `refdocno,ggwcustomerid,payer_businesspartnername,createtime,duedate,netamount_after_vat,txno,txdate,receivemethodname,unpaid_amount,outstanding,status_display,createbyname`
- HEADERCAPTION: `เลขที่เอกสาร,Account,ชื่อ-สกุลลูกค้า,วันที่ ทำรายการ,วันที่ ครบกำหนดชำระ,ยอดเรียกเก็บเงิน (บาท),เลขที่เอกสาร RV,วันที่ชำระเงิน,ประเภทธุรกรรม,ยอดรับเงิน,ยอดค้างชำระ,สถานะ,ผู้ทำเอกสาร`
- backup_reportname
: ` `

```sql
select distinct   if(ar.refdocno = '' or ar.refdocno is null, '-', ar.refdocno) as refdocno  , rv.external_refdoctype  , rv.payer_businesspartnername  , rv.createtime  , ar.duedate  , rv.unpaid_amount as  netamount_after_vat  , rv.txno  , rv.txdate  , pay.receivemethodcode  , pay.receivemethodname  , ifnull(rv.unpaid_amount - rv.pay_amount,0) as outstanding  , ifnull(rv.pay_amount,0) as unpaid_amount  , a.display as status_display  , rv.createbycode  , rv.createbyname  , partner.ggwcustomerid   from rvrv rv   left join traderpartnertraderpartner partner on rv.payer_businesspartnercode = partner.businesspartnercode   inner join rvrvpaymentitem pay on pay.rvid = rv.id   left join rvrvmaterialitem rvmat on rvmat.rvid = rv.id   left join arar ar on rvmat.flow_refdocno = ar.txno   inner join wfdisplaymap a on a.value = rv.status    and doctype = 'rv'    and a.displaygroup = 'status'   left join ggwnettingtradeggwnettingtradebuytradeitem netbuy on netbuy.refdocno = rv.refdocno   left join ggwnettingtradeggwnettingtrade netting on netting.id = netbuy.ggwnettingtradeid   where true and $P!{ExternalWhereClause}    and rv.MOVEMENTTYPECODE in ('RV-30')    and rv.status not in ('new1')   order by rv.refdocno, partner.ggwcustomerid, rv.txno   ;
```

## TDX-RV-03 — TDX-RV-03 รายการลูกหนี้  Netting ค้างชำระ

- เมนู: TDX-RV-03 รายการลูกหนี้  Netting ค้างชำระ
- ไฟล์ filter: `reportdefault/TDX/RV/03/filter_rv_listing.jsp` (ไม่พบไฟล์บน 233)

## TDX-TC-01 — TDX-TC-01 Trading Report

- เมนู: TDX-TC-01 Trading Report
- ไฟล์ filter: `reportdefault/TDX/TC/01/filter_trading_report_new.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-TC-01)

- REPORTCODE: `TDX-TC-01`
- REPORTNAME: `TDX-TC-01`
- PARAMETERFIELDNAME: `fromdate,todate,ExternalWhereClause`
- KEYVALUES: `ggwcustomerid,name,txdate,duedate,refdocno,materialname,price_per_unit,quantity,order_unitname,amount,status_display`
- HEADERCAPTION: `AccountId,ชื่อ,วันที่,วันที่ครบกำหนดชำระ,เลขเอกสาร,ประเภท,ราคาต่อหน่วย,จำนวน,หน่วย,มูลค่า,สถานะ`
- backup_reportname
: ` `

```sql
SELECT ggwcustomerid  , name  , txdate, duedate  , refdocno  , materialname, price_per_unit  , if(txtype like 'AR%', buy_quantity, sell_quantity) as quantity  , order_unitname  , if(txtype like 'AR%', buy_amount, sell_amount) as amount  , status_display  FROM (  select so.id,ar.txno,ar.refdocno,somat.materialcode,somat.materialname,ar.txdate,ar.duedate  , somat.price_per_unit  , somat.amount as buy_amount  , somat.quantity as buy_quantity  , 0 as sell_amount  , 0 as sell_quantity  , somat.order_unitname  , partner.code  , partner.customertypecode  , partner.name  , trade.ggwcustomerid  , so.status as so_status  , statusmap.display as status_display  , ar.txtype   from businesspartnerbusinesspartner partner   inner join traderpartnertraderpartner trade on trade.code = partner.code   inner join arar ar on ar.businesspartnercode =  partner.code   left join saleordersaleorder so on so.txno = ar.flow_refdocno   left join saleordersaleordermaterialitem somat on somat.saleorderid = so.id   inner join materialmaterial mat on somat.materialid =  mat.id   left join wfdisplaymap statusmap on so.status = statusmap.value    and statusmap.doctype = 'saleorder'    and statusmap.displaygroup = 'status'   where ar.txdate >= $P{fromdate} and ar.txdate <= $P{todate}    and so.status not in ('cancel')    and $P!{ExternalWhereClause}     union     select po.id,ap.txno,ap.refdocno,pomat.materialcode,pomat.materialname,ap.txdate,ap.duedate  , pomat.price_per_unit  , 0 as buy_amount  , 0 as buy_quantity  , pomat.amount as sell_amount  , pomat.quantity as sell_quantity  , pomat.order_unitname  , partner.code  , partner.customertypecode  , partner.name  , trade.ggwcustomerid  , po.status as po_status  , statusmap.display as status_display  , ap.txtype   from businesspartnerbusinesspartner partner   inner join traderpartnertraderpartner trade on trade.code = partner.code   inner join apap ap on partner.code = ap.businesspartnercode   left join popo po on po.txno = ap.flow_refdocno   left join popomaterialitem pomat on pomat.poid = po.id   inner join materialmaterial mat on pomat.materialid =  mat.id   left join wfdisplaymap statusmap on po.status = statusmap.value    and statusmap.doctype = 'po'    and statusmap.displaygroup = 'status'   where ap.txdate >= $P{fromdate} and ap.txdate <= $P{todate}    and po.status not in ('cancel')    and $P!{ExternalWhereClause}   ) as a  ORDER BY a.txtype desc  ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-TC-01_drilldown)

- REPORTCODE: `TDX-TC-01_drilldown`
- REPORTNAME: `TDX-TC-01`
- PARAMETERFIELDNAME: `fromdate,todate,ExternalWhereClause`
- KEYVALUES: `ggwcustomerid,name,txdate,duedate,refdocno,materialname,price_per_unit,quantity,order_unitname,amount,status_display`
- HEADERCAPTION: `AccountId,ชื่อ,วันที่,วันที่ครบกำหนดชำระ,เลขเอกสาร,ประเภท,ราคาต่อหน่วย,จำนวน,หน่วย,มูลค่า,สถานะ`
- backup_reportname
: ` `

```sql
SELECT ggwcustomerid  , name  , txdate, duedate  , refdocno  , materialname, price_per_unit  , if(txtype like 'AR%', buy_quantity, sell_quantity) as quantity  , order_unitname  , if(txtype like 'AR%', buy_amount, sell_amount) as amount  , status_display  FROM (  select so.id,ar.txno,ar.refdocno,somat.materialcode,somat.materialname,ar.txdate,ar.duedate  , somat.price_per_unit  , somat.amount as buy_amount  , somat.quantity as buy_quantity  , 0 as sell_amount  , 0 as sell_quantity  , somat.order_unitname  , partner.code  , partner.customertypecode  , partner.name  , trade.ggwcustomerid  , so.status as so_status  , statusmap.display as status_display  , ar.txtype   from businesspartnerbusinesspartner partner   inner join traderpartnertraderpartner trade on trade.code = partner.code   inner join arar ar on ar.businesspartnercode =  partner.code   left join saleordersaleorder so on so.txno = ar.flow_refdocno   left join saleordersaleordermaterialitem somat on somat.saleorderid = so.id   inner join materialmaterial mat on somat.materialid =  mat.id   left join wfdisplaymap statusmap on so.status = statusmap.value    and statusmap.doctype = 'saleorder'    and statusmap.displaygroup = 'status'   where ar.txdate >= $P{fromdate} and ar.txdate <= $P{todate}    and so.status not in ('cancel')    and $P!{ExternalWhereClause}     union     select po.id,ap.txno,ap.refdocno,pomat.materialcode,pomat.materialname,ap.txdate,ap.duedate  , pomat.price_per_unit  , 0 as buy_amount  , 0 as buy_quantity  , pomat.amount as sell_amount  , pomat.quantity as sell_quantity  , pomat.order_unitname  , partner.code  , partner.customertypecode  , partner.name  , trade.ggwcustomerid  , po.status as po_status  , statusmap.display as status_display  , ap.txtype   from businesspartnerbusinesspartner partner   inner join traderpartnertraderpartner trade on trade.code = partner.code   inner join apap ap on partner.code = ap.businesspartnercode   left join popo po on po.txno = ap.flow_refdocno   left join popomaterialitem pomat on pomat.poid = po.id   inner join materialmaterial mat on pomat.materialid =  mat.id   left join wfdisplaymap statusmap on po.status = statusmap.value    and statusmap.doctype = 'po'    and statusmap.displaygroup = 'status'   where ap.txdate >= $P{fromdate} and ap.txdate <= $P{todate}    and po.status not in ('cancel')    and $P!{ExternalWhereClause}   ) as a  ORDER BY a.txtype desc  ;
```

## TDX-TC-02 — TDX-TC-02 Report account status

- เมนู: TDX-TC-02 Report account status
- ไฟล์ filter: `reportdefault/TDX/TC/02/filter_account_status.jsp` (ไม่พบไฟล์บน 233)

## TDX-TC-04 — TDX-TC-04 Report Gold Withdraw

- เมนู: TDX-TC-04 Report Gold Withdraw
- ไฟล์ filter: `reportdefault/TDX/TC/04/filter_gold_withdraw.jsp` (ไม่พบไฟล์บน 233)

## TDX-TC-05 — TDX-TC-05 Netting Report

- เมนู: TDX-TC-05 Netting Report
- ไฟล์ filter: `reportdefault/TDX/TC/05/filter_netting_report.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-TC-05)

- REPORTCODE: `TDX-TC-05`
- REPORTNAME: `TDX-TC-05`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `txno,txdate,ggwcustomerid,businesspartnername,refdocno,quantity,unit,price_per_gold,price_per_unit,interest_rate_amount,amount,unpaid,approve_by`
- HEADERCAPTION: `เลขที่เอกสาร netting,วันที่เอกสาร,AccountID,ชื่อลูกค้า,เลขที่เอกสารอ้างอิง,น้ำหนัก,หน่วยนับ,ราคา/บาททอง,ราคา/หน่วย,ดอกเบี้ย,มูลค่า,profit,Approve By`
- backup_reportname
: ` `

```sql
SELECT net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , net.refdocno  , net.quantity  , net.unit  , net.price_per_gold  , net.price_per_unit  , net.interest_rate_amount  , net.amount, net.unpaid, net.approve_by  FROM (  select net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , buy.refdocno as refdocno  , buy.quantity as quantity  , IF(buy.materialcode LIKE '%-G9650BG', '5BG',    IF(buy.materialcode LIKE '%-G9999KG', 'KG',      IF(buy.materialcode LIKE '%-G9650BGS', '1BG',        IF(buy.materialcode LIKE '%-G965GMINI', '1G', '')      )    )  ) AS unit  , round(buy.amount/buy.handling_quantity, 2) as price_per_gold  , round(buy.price_per_unit, 2) as price_per_unit  , sum(ifnull(buy_interest.ar_amount, 0.00)) as interest_rate_amount  , round(buy.amount, 2) as amount  , round(if(net.buy_unpaid_amount = 0   , net.sell_unpaid_amount - interest_rate_amount   ,( net.buy_unpaid_amount * -1) - net.interest_rate_amount)  ,2) as unpaid  , usr.user_name as approve_by   from ggwnettingtradeggwnettingtrade net   left join ggwnettingtradeggwnettingtradebuytradeitem buy on net.id = buy.ggwnettingtradeid   left join ggwnettingtradeggwnettingtradeinterestrateitem buy_interest on net.id = buy_interest.ggwnettingtradeid    and buy.refdocno = buy_interest.transaction_number   left join wfpiwfdilink pi on net.txno = pi.wfditxno   left join wfti ti on pi.wfpiid = ti.wfpiid and ti.flowid = 11   left join users usr on ti.userid = usr.id   where true and net.status in ('success','success_pv','success_rv','active2')    and $P!{ExternalWhereClause}   GROUP BY buy.flow_refdocno    union     SELECT net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , sell.refdocno as refdocno  , sell.quantity as quantity  , IF(sell.materialcode LIKE '%-G9650BG', '5BG',    IF(sell.materialcode LIKE '%-G9999KG', 'KG',      IF(sell.materialcode LIKE '%-G9650BGS', '1BG',        IF(sell.materialcode LIKE '%-G965GMINI', '1G', '')      )    )  ) AS sell_unit  , round(sell.amount/sell.handling_quantity, 2) as price_per_gold  , round(sell.price_per_unit, 2) as price_per_unit  , sum(ifnull(sell_interest.ar_amount, 0.00)) as interest_rate_amount  , round(sell.amount, 2) as amount  , round(if(net.buy_unpaid_amount = 0   , net.sell_unpaid_amount - interest_rate_amount   ,( net.buy_unpaid_amount * -1) - net.interest_rate_amount)  ,2) as unpaid  , usr.user_name as approve_by   from ggwnettingtradeggwnettingtrade net   left join ggwnettingtradeggwnettingtradeselltradeitem sell on net.id = sell.ggwnettingtradeid   left join ggwnettingtradeggwnettingtradeinterestrateitem sell_interest on net.id = sell_interest.ggwnettingtradeid    and sell.refdocno = sell_interest.transaction_number   left join wfpiwfdilink pi on net.txno = pi.wfditxno   left join wfti ti on pi.wfpiid = ti.wfpiid and ti.flowid = 11   left join users usr on ti.userid = usr.id   where true and net.status in ('success','success_pv','success_rv','active2')    and $P!{ExternalWhereClause}   group by sell.flow_refdocno   ) as net   order by net.txno, net.txdate, net.ggwcustomerid, net.refdocno  ;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=TDX-TC-05_drilldown)

- REPORTCODE: `TDX-TC-05_drilldown`
- REPORTNAME: `TDX-TC-05`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `txno,txdate,ggwcustomerid,businesspartnername,refdocno,quantity,unit,price_per_gold,price_per_unit,interest_rate_amount,amount,unpaid,approve_by`
- HEADERCAPTION: `เลขที่เอกสาร netting,วันที่เอกสาร,AccountID,ชื่อลูกค้า,เลขที่เอกสารอ้างอิง,น้ำหนัก,หน่วยนับ,ราคา/บาททอง,ราคา/หน่วย,ดอกเบี้ย,มูลค่า,profit,Approve By`
- backup_reportname
: ` `

```sql
SELECT net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , net.refdocno  , net.quantity  , net.unit  , net.price_per_gold  , net.price_per_unit  , net.interest_rate_amount  , net.amount, net.unpaid, net.approve_by  FROM (  select net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , buy.refdocno as refdocno  , buy.quantity as quantity  , IF(buy.materialcode LIKE '%-G9650BG', '5BG',    IF(buy.materialcode LIKE '%-G9999KG', 'KG',      IF(buy.materialcode LIKE '%-G9650BGS', '1BG',        IF(buy.materialcode LIKE '%-G965GMINI', '1G', '')      )    )  ) AS unit  , round(buy.amount/buy.handling_quantity, 2) as price_per_gold  , round(buy.price_per_unit, 2) as price_per_unit  , sum(ifnull(buy_interest.ar_amount, 0.00)) as interest_rate_amount  , round(buy.amount, 2) as amount  , round(if(net.buy_unpaid_amount = 0   , net.sell_unpaid_amount - interest_rate_amount   ,( net.buy_unpaid_amount * -1) - net.interest_rate_amount)  ,2) as unpaid  , usr.user_name as approve_by   from ggwnettingtradeggwnettingtrade net   left join ggwnettingtradeggwnettingtradebuytradeitem buy on net.id = buy.ggwnettingtradeid   left join ggwnettingtradeggwnettingtradeinterestrateitem buy_interest on net.id = buy_interest.ggwnettingtradeid    and buy.refdocno = buy_interest.transaction_number   left join wfpiwfdilink pi on net.txno = pi.wfditxno   left join wfti ti on pi.wfpiid = ti.wfpiid and ti.flowid = 11   left join users usr on ti.userid = usr.id   where true and net.status in ('success','success_pv','success_rv','active2')    and $P!{ExternalWhereClause}   GROUP BY buy.flow_refdocno    union     SELECT net.txno, net.txdate  , net.ggwcustomerid, net.businesspartnername  , sell.refdocno as refdocno  , sell.quantity as quantity  , IF(sell.materialcode LIKE '%-G9650BG', '5BG',    IF(sell.materialcode LIKE '%-G9999KG', 'KG',      IF(sell.materialcode LIKE '%-G9650BGS', '1BG',        IF(sell.materialcode LIKE '%-G965GMINI', '1G', '')      )    )  ) AS sell_unit  , round(sell.amount/sell.handling_quantity, 2) as price_per_gold  , round(sell.price_per_unit, 2) as price_per_unit  , sum(ifnull(sell_interest.ar_amount, 0.00)) as interest_rate_amount  , round(sell.amount, 2) as amount  , round(if(net.buy_unpaid_amount = 0   , net.sell_unpaid_amount - interest_rate_amount   ,( net.buy_unpaid_amount * -1) - net.interest_rate_amount)  ,2) as unpaid  , usr.user_name as approve_by   from ggwnettingtradeggwnettingtrade net   left join ggwnettingtradeggwnettingtradeselltradeitem sell on net.id = sell.ggwnettingtradeid   left join ggwnettingtradeggwnettingtradeinterestrateitem sell_interest on net.id = sell_interest.ggwnettingtradeid    and sell.refdocno = sell_interest.transaction_number   left join wfpiwfdilink pi on net.txno = pi.wfditxno   left join wfti ti on pi.wfpiid = ti.wfpiid and ti.flowid = 11   left join users usr on ti.userid = usr.id   where true and net.status in ('success','success_pv','success_rv','active2')    and $P!{ExternalWhereClause}   group by sell.flow_refdocno   ) as net   order by net.txno, net.txdate, net.ggwcustomerid, net.refdocno  ;
```

## TDX-TC-06 — TDX-TC-06 Sell Stock

- เมนู: TDX-TC-06 Sell Stock
- ไฟล์ filter: `reportdefault/TDX/TC/06/filter_sellstock.jsp` (ไม่พบไฟล์บน 233)

## TDX-TC-07 — TDX-TC-07 Customer Free Margin Report

- เมนู: TDX-TC-07 Customer Free Margin Report
- ไฟล์ filter: `reportdefault/TDX/TC/07/filter_customer.jsp` (ไม่พบไฟล์บน 233)

## TDX-TC-08 — TDX-TC-08 Report KYC status

- เมนู: TDX-TC-08 Report KYC status
- ไฟล์ filter: `reportdefault/TDX/TC/08/filter_kyc_status.jsp` (ไม่พบไฟล์บน 233)

