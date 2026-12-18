# รายงานกลุ่ม DC

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## DC-A01-0 — DC-A01-0 ตรวจ Doccontrol

- เมนู: DC-A01-0 ตรวจ Doccontrol
- ไฟล์ filter: `reportdefault/DC/A/01/checkdc.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=DC-A01-0)

- REPORTCODE: `DC-A01-0`
- REPORTNAME: `DC-A01-0`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `txno,movementtypecode,flow_refdoctype,flow_refdocno,flow_refdocstatus,status,refdoctype,createbyCode,createbyName,refdocno,refdocstatus,check_storage,check_brand,check_discount,check_refprice`
- HEADERCAPTION: `txno,movementtypecode,flow_refdoctype,flow_refdocno,flow_refdocstatus,status,refdoctype,createbyCode,createbyName,refdocno,refdocstatus,check_storage,check_brand,check_discount,check_refprice`
- backup_reportname
: ` `

```sql
select a.txno as txno,concat(a.movementtypecode,' ',a.movementtypename) as movementtypecode,a.status as status,a.createbyCode as createbyCode,a.createbyName as createbyName,a.extra_check1 as check_storage,a.extra_check2 as check_brand,a.extra_check3 as check_discount,a.extra_check4 as check_refprice,b.parent_refdoctype as refdoctype,b.parent_refdocno as refdocno,b.parent_refdocstatus as refdocstatus,b.flow_refdocno as flow_refdocno,b.flow_refdoctype as flow_refdoctype,b.flow_refdocstatus as flow_refdocstatus from doccontroldoccontrol a ,doccontroldoccontroldocumentitem b where a.id = b.doccontrolid $P!{ExternalWhereClause} group by a.txno,b.flow_refdocno order by txno
```

## DC-A02-0 — DC-A02-0 ตรวจ Doccontrol AR4

- เมนู: DC-A02-0 ตรวจ Doccontrol AR4
- ไฟล์ filter: `reportdefault/DC/A/02/checkdc_ob.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=DC-A02-0)

- REPORTCODE: `DC-A02-0`
- REPORTNAME: `DC-A02-0`
- PARAMETERFIELDNAME: `filter_fromdate_1,filter_todate_1`
- KEYVALUES: `TXNO,MOVEMENTTYPECODE,createbyCode,createbyName,status,obtxno,tsotxno,tsostatus,tsrtxno,tsrstatus,obqty,ob_before_vat,ob_after_vat,artxno,arstatus,arqty,ar_before_vat,ar_after_vat,stxtxno,stxstatus,stxqty,stx_before_vat,stx_after_vat`
- HEADERCAPTION: `TXNO,MOVEMENTTYPECODE,createbyCode,createbyName,status,obtxno,tsotxno,tsostatus,tsrtxno,tsrstatus,obqty,ob_before_vat,ob_after_vat,artxno,arstatus,arqty,ar_before_vat,ar_after_vat,stxtxno,stxstatus,stxqty,stx_before_vat,stx_after_vat`
- backup_reportname
: ` `

```sql
select     dc.TXNO    ,concat(dc.MOVEMENTTYPECODE,' ',dc.movementtypename) as MOVEMENTTYPECODE    ,dc.createbyCode    ,dc.createbyName    ,dc.status   ,a.obtxno,a.tsotxno,a.tsostatus,a.tsrtxno,a.tsrstatus   , b.obqty,b.ob_before_vat,b.ob_after_vat   ,c.artxno,c.arstatus,c.arqty,c.ar_before_vat,c.ar_after_vat  ,d.stxtxno,d.stxstatus,d.stxqty,d.stx_before_vat,d.stx_after_vat    from doccontroldoccontrol dc    LEFT JOIN  (select     ifnull(oblist.txno,'') as obtxno    ,oblist.netamount_before_vat as ob_before_vat    ,oblist.netamount_after_vat as ob_after_vat    ,oblist.status as obstatus    ,oblist.qty as obqty    ,ifnull(oblist.tsotxno,'') as tsotxno    ,ifnull(oblist.tsostatus,'') as tsostatus    ,ifnull(oblist.tsrtxno,'') as tsrtxno    ,ifnull(oblist.tsrstatus,'') as tsrstatus    ,oblist.dctxno  from checkdoc_ar_report as oblist)as a on dc.TXNO=a.dctxno    LEFT JOIN  (select(b.netamount_before_vat) as ob_before_vat  ,(b.netamount_after_vat) as ob_after_vat  ,(b.quantity) as obqty  ,a.status as obstatus  ,a.txno as txno  from  outbounddeliveryoutbounddelivery a  inner join outbounddeliveryoutbounddeliverymaterialitem b on a.id = b.outbounddeliveryid)as b on a.obtxno=b.txno    LEFT JOIN  (select    ifnull(arlist.txno,'') as artxno    ,arlist.qty as arqty    ,arlist.STATUS as arstatus    ,arlist.netamount_before_vat as ar_before_vat    ,arlist.netamount_after_vat as ar_after_vat   ,arlist.flow_refdocno  from checkdoc_aritem_report as arlist  order by arlist.txno) as c on dc.TXNO=c.flow_refdocno    LEFT JOIN  (select    ifnull(stxlist.txno,'') as stxtxno    ,stxlist.quantity as stxqty    ,stxlist.status as stxstatus    ,stxlist.netamount_before_vat as stx_before_vat    ,stxlist.netamount_after_vat as stx_after_vat   ,stxlist.flow_refdocno  from checkdoc_ar_stx_report stxlist)as d on c.artxno=d.flow_refdocno  where dc.movementtypecode = 'DC2-01' and dc.txdate >= $P{filter_fromdate_1} and dc.txdate <= $P{filter_todate_1}  order by dc.txno
```

## DC-A03-0 — DC-A03-0 ตรวจ Doccontrol AR5

- เมนู: DC-A03-0 ตรวจ Doccontrol AR5
- ไฟล์ filter: `reportdefault/DC/A/03/checkdc_ar5.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=DC-A03-0)

- REPORTCODE: `DC-A03-0`
- REPORTNAME: `DC-A03-0`
- PARAMETERFIELDNAME: `filter_fromdate_1,filter_todate_1`
- KEYVALUES: `TXNO,MOVEMENTTYPECODE,createbyCode,createbyName,status,obtxno,obstatus,obqty,ob_before_vat,ob_after_vat,artxno,arstatus,arqty,ar_before_vat,ar_after_vat,stxtxno,stxstatus,stxqty,stx_before_vat,stx_after_vat`
- HEADERCAPTION: `TXNO,MOVEMENTTYPECODE,createbyCode,createbyName,status,obtxno,obstatus,obqty,ob_before_vat,ob_after_vat,artxno,arstatus,arqty,ar_before_vat,ar_after_vat,stxtxno,stxstatus,stxqty,stx_before_vat,stx_after_vat`
- backup_reportname
: ` `

```sql
select     dc.TXNO    ,concat(dc.MOVEMENTTYPECODE,' ',dc.movementtypename) as MOVEMENTTYPECODE    ,dc.createbyCode    ,dc.createbyName    ,dc.status   ,a.obtxno   ,b.obstatus,b.obqty as obqty,b.ob_before_vat as ob_before_vat,b.ob_after_vat as ob_after_vat   ,c.artxno,c.arstatus,c.arqty,c.ar_before_vat,c.ar_after_vat   ,d.stxtxno,d.stxstatus,d.stxqty,d.stx_before_vat,d.stx_after_vat  from doccontroldoccontrol dc    LEFT JOIN  (select     ifnull(oblist.txno,'') as obtxno    ,oblist.netamount_before_vat as ob_before_vat    ,oblist.netamount_after_vat as ob_after_vat    ,oblist.status as obstatus    ,oblist.qty as obqty    ,ifnull(oblist.tsotxno,'') as tsotxno   ,oblist.dctxno  from checkdoc_ar5_report as oblist )as a on dc.TXNO=a.dctxno    LEFT JOIN  (select    (b.netamount_before_vat) as ob_before_vat    ,(b.netamount_after_vat) as ob_after_vat    ,(b.quantity) as obqty    ,a.status as obstatus   ,a.txno  from  outbounddeliveryoutbounddelivery a  inner join outbounddeliveryoutbounddeliverymaterialitem b on a.id = b.outbounddeliveryid)as b on a.obtxno=b.txno    LEFT JOIN  (select    ifnull(arlist.txno,'') as artxno    ,arlist.qty as arqty    ,arlist.STATUS as arstatus    ,arlist.netamount_before_vat as ar_before_vat    ,arlist.netamount_after_vat as ar_after_vat   ,arlist.flow_refdocno  from checkdoc_aritem5_report as arlist order by arlist.txno)as c on dc.TXNO=c.flow_refdocno    LEFT JOIN  (select    ifnull(stxlist.txno,'') as stxtxno    ,(stxlist.quantity) as stxqty    ,stxlist.status as stxstatus    ,stxlist.netamount_before_vat as stx_before_vat    ,stxlist.netamount_after_vat as stx_after_vat   ,stxlist.flow_refdocno  from checkdoc_ar5_stx_report stxlist) as d on c.artxno=d.flow_refdocno    where dc.movementtypecode = 'DC2-02' and dc.txdate >= $P{filter_fromdate_1} and dc.txdate <= $P{filter_todate_1}  order by dc.txno,b.txno,c.artxno,d.stxtxno
```

## DC-A04-0 — DC-A04-0 ตรวจราคาและส่วนลด OB/OB5 แบบ excel

- เมนู: DC-A04-0 ตรวจราคาและส่วนลด OB/OB5 แบบ excel
- ไฟล์ filter: `reportdefault/DC/A/04/filter_check_ob_ob5.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=DC-A04-0)

- REPORTCODE: `DC-A04-0`
- REPORTNAME: `DC-A04-0`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `OB_OUTLET,BUSINESSPARTNERCODE,BUSINESSPARTNERNAME,TXTYPE,MOVEMENTTYPECODE,storeTOCode,storeTOName,ob_net_BF_vat,VAT_AMOUNT,ob_net_AF_vat,TXDATE,TXNO,STATUS,ob_QTY,BARCODE,MATERIALCODE,MATERIALNAME,matQTY,PRICE_PER_UNIT,MAT_NETAMOUNT_BEFORE_VAT,VAT_PERCENT,MAT_VATAMOUNT,MAT_NETAMOUNT_AFTER_VAT,DISCOU…`
- HEADERCAPTION: `OB_OUTLET,BUSINESSPARTNERCODE,BUSINESSPARTNERNAME,TXTYPE,MOVEMENTTYPECODE,storeTOCode,storeTOName,ob_net_BF_vat,VAT_AMOUNT,ob_net_AF_vat,TXDATE,TXNO,STATUS,ob_QTY,BARCODE,MATERIALCODE,MATERIALNAME,matQTY,PRICE_PER_UNIT,MAT_NETAMOUNT_BEFORE_VAT,VAT_PERCENT,MAT_VATAMOUNT,MAT_NETAMOUNT_AFTER_VAT,DISCOU…`
- backup_reportname
: ` `

```sql
SELECT ob.outletcode As OB_OUTLET,ob.TXTYPE,ob.MOVEMENTTYPECODE,ob.BUSINESSPARTNERCODE as BUSINESSPARTNERCODE,ob.BUSINESSPARTNERNAME as BUSINESSPARTNERNAME, ob.STORAGELOCATIONTOCODE as storeTOCode , ob.STORAGELOCATIONTONAME as storeTOName ,ob.NETAMOUNT_BEFORE_VAT as ob_net_BF_vat, ob.VAT_AMOUNT as VAT_AMOUNT,ob.NETAMOUNT_AFTER_VAT as ob_net_AF_vat, ob.TXDATE, ob.TXNO, ob.STATUS  , (SELECT sum(obm2.QUANTITY) FROM outbounddeliveryoutbounddelivery ob2 left join  outbounddeliveryoutbounddeliverymaterialitem obm2 on ob2.id = obm2.OUTBOUNDDELIVERYID WHERE ob.id = ob2.ID and obm.OUTBOUNDDELIVERYID = obm2.OUTBOUNDDELIVERYID  GROUP BY obm2.OUTBOUNDDELIVERYID) AS ob_QTY ,mm.BARCODE , obm.MATERIALCODE,obm.MATERIALNAME ,obm.QUANTITY as matQTY, obm.PRICE_PER_UNIT as PRICE_PER_UNIT, obm.NETAMOUNT_BEFORE_VAT as MAT_NETAMOUNT_BEFORE_VAT, obm.VAT_VALUE as VAT_PERCENT, obm.VAT_AMOUNT as MAT_VATAMOUNT, obm.NETAMOUNT_AFTER_VAT as MAT_NETAMOUNT_AFTER_VAT,obm.DISCOUNT_VALUE,ob.DISCOUNT_AMOUNT,obm.POLICY_PRICE,obm.POLICY_DISCOUNT,obm.TAG_PRICE,obm.DISCOUNT_REFERENCE FROM outbounddeliveryoutbounddelivery ob LEFT JOIN outbounddeliveryoutbounddeliverymaterialitem obm ON ob.ID = obm.OUTBOUNDDELIVERYID LEFT JOIN materialmaterial mm ON obm.MATERIALCODE = mm.CODE where  $P!{ExternalWhereClause}
```

## DC-A05-0 — DC-A05-0 ตรวจข้อมูล AR4/AR5 แบบ excel

- เมนู: DC-A05-0 ตรวจข้อมูล AR4/AR5 แบบ excel
- ไฟล์ filter: `reportdefault/DC/A/05/filter_check_ar4_ar5.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=DC-A05-0)

- REPORTCODE: `DC-A05-0`
- REPORTNAME: `DC-A05-0`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `OB_OUTLET,BUSINESSPARTNERCODE,BUSINESSPARTNERNAME,storeTOCode,storeTOName,AR_OUTLET,BRAND,TXDATE,obTxtype,obMovementtype,OB,ob_status,ob_QTY,ob_net_BF_vat,ob_net_AF_vat,TXDATE,ar_txno,ar_status,ar_QTY,ar_net_BF_vat,ar_net_AF_vat,DC,TXDATE,stx_txno,stx_status,stx_QTY,stx_net_BF_vat,stx_net_AF_vat`
- HEADERCAPTION: `OB_OUTLET,BUSINESSPARTNERCODE,BUSINESSPARTNERNAME,storeTOCode,storeTOName,AR_OUTLET,BRAND,TXDATE,obTxtype,obMovementtype,OB,ob_status,ob_QTY,ob_net_BF_vat,ob_net_AF_vat,TXDATE,ar_txno,ar_status,ar_QTY,ar_net_BF_vat,ar_net_AF_vat,DC,TXDATE,stx_txno,stx_status,stx_QTY,stx_net_BF_vat,stx_net_AF_vat`
- backup_reportname
: ` `

```sql
SELECT ob.outletcode As OB_OUTLET,ob.BUSINESSPARTNERCODE as BUSINESSPARTNERCODE,ob.BUSINESSPARTNERNAME as BUSINESSPARTNERNAME , ob.STORAGELOCATIONTOCODE as storeTOCode  , ob.STORAGELOCATIONTONAME as storeTOName ,a.OUTLETCODE as AR_OUTLET ,mp.BRAND,ob.TXDATE ,ob.TXTYPE as obTxtype,ob.MOVEMENTTYPECODE as obMovementtype ,ob.TXNO as OB,ob.`STATUS` as ob_status ,( SELECT sum(obm2.QUANTITY)    FROM  outbounddeliveryoutbounddeliverymaterialitem obm2    WHERE ob.ID = obm2.OUTBOUNDDELIVERYID    GROUP BY obm2.OUTBOUNDDELIVERYID) AS ob_QTY ,ob.NETAMOUNT_BEFORE_VAT as ob_net_BF_vat ,ob.NETAMOUNT_AFTER_VAT as ob_net_AF_vat  , a.TXDATE,a.TXNO as ar_txno ,a.`STATUS` as ar_status ,( SELECT sum(arr2.QUANTITY)    FROM ararreferenceitem arr2    WHERE a.ID = arr2.ARID    GROUP BY arr2.ARID) as ar_QTY ,a.NETAMOUNT_BEFORE_VAT as ar_net_BF_vat ,a.NETAMOUNT_AFTER_VAT as ar_net_AF_vat , a.FLOW_REFDOCNO as DC , stx.TXDATE , stx.TXNO as stx_txno ,stx.`STATUS` as stx_status ,(  SELECT SUM(stm.QUANTITY)  FROM salestaxinvoicesalestaxinvoicematerialitem stm  WHERE stx.ID = stm.SALESTAXINVOICEID  GROUP BY stm.SALESTAXINVOICEID) as stx_QTY , stx.NETAMOUNT_BEFORE_VAT as stx_net_BF_vat ,stx.NETAMOUNT_AFTER_VAT as stx_net_AF_vat FROM outbounddeliveryoutbounddelivery ob LEFT JOIN ararreferenceitem arr ON ob.TXNO = arr.FLOW_REFDOCNO LEFT JOIN arar a ON arr.ARID = a.id LEFT JOIN salestaxinvoicesalestaxinvoice stx ON a.TXNO = stx.FLOW_REFDOCNO LEFT JOIN materialmaterial_property mp ON arr.MATERIALID = mp.MATERIALID WHERE TRUE $P!{ExternalWhereClause} GROUP BY ob.txno,a.TXNO ORDER BY ob.TXTYPE,ob.MOVEMENTTYPECODE,ob.TXNO
```

