# รายงานกลุ่ม downloadexcel

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## downloadexcel/download_excel_file.jsp — รายงานตรวจสอบ GP สินค้าฝาก

- เมนู: AC31 ตรวจสอบ GP สินค้าฝาก
- ไฟล์ filter: `reportdefault/downloadexcel/download_excel_file.jsp`

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AC-E02-0)

- REPORTCODE: `AC-E02-0`
- REPORTNAME: `AC-E02-0`
- PARAMETERFIELDNAME: `filter_fromdate,filter_todate,BUSINESSENTITYID,ExternalWhereClause,RPT_EMPCODE`
- KEYVALUES: `glaccountcode,specialledgercode,txdate,glaccountname,specialledgername,gl_txno,flow_refdocno,remark,specialledgerview,dr,cr,balance,status`
- HEADERCAPTION: `glaccountcode,specialledgercode,วันที่,glaccountname,specialledgername,เลขที่ใบบันทึก GL,เลขที่เอกสารอ้างอิง,คำอธิบาย,แยกตาม,dr,cr,ยอดคงเหลือ,สถานะ`
- backup_reportname
: ` `

```sql
SELECT    glacc.ACCOUNTNATURE,    postspl.fiscalyears,    postspl.period,    glacc.CODE AS glaccountcode,    glacc.NAME AS glaccountname,    IFNULL(postspl.specialledgerview, '') AS specialledgerview,    IFNULL(spl.CODE, '') AS specialledgercode,    IFNULL(spl.NAME, '') AS specialledgername,    postspl.txdate,    IFNULL(gltx.txno, '') AS gl_txno,    IF(gltx.txno IS NULL, '', IF(gltx.flow_refdocno <> '', gltx.flow_refdocno, gltx.refdocno)) AS flow_refdocno,    gltx.STATUS,    gltx.remark,    SUM(postspl.dr) AS dr,    SUM(postspl.cr) AS cr,    IF(glacc.ACCOUNTNATURE = 'cr', sumspl.balance * - 1, sumspl.balance) AS balance  FROM    (      SELECT        postspl.FISCALYEARS,        postspl.PERIOD,        postspl.SPECIALLEDGERVIEW,        IF(          SUM(postspl.DR) > SUM(postspl.CR),          SUM(postspl.DR) - SUM(postspl.CR),          0        ) AS dr,        IF(          SUM(postspl.DR) < SUM(postspl.CR),          SUM(postspl.CR) - SUM(postspl.DR),          0        ) AS cr,        postspl.FLOW_REFDOCNO,        postspl.GLACCOUNT,        postspl.SPECIALLEDGER,        postspl.TXNO,        postspl.TXDATE      FROM        view_ap_postspl_movement AS postspl        LEFT JOIN view_gltx_header AS gltx ON postspl.FLOW_REFDOCNO = gltx.txno        LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID      WHERE postspl.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ( postspl.TXDATE  >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND postspl.TXDATE  <= STR_TO_DATE($P{filter_todate},   '%d/%m/%Y')        AND postspl.REMARK IS NULL)      GROUP BY        postspl.FLOW_REFDOCNO,        postspl.GLACCOUNT    ) AS postspl    LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID    LEFT JOIN view_ap_spl_header AS spl ON postspl.SPECIALLEDGER = spl.ID    LEFT JOIN specialledgerupdatespecialledgerupdate AS spu ON postspl.TXNO = spu.txno    LEFT JOIN view_gltx_header AS gltx ON spu.flow_refdocno = gltx.txno    LEFT JOIN (      SELECT        postspl.SPECIALLEDGERVIEW,        SUM(postspl.DR - postspl.CR) AS balance      FROM        view_ap_postspl_movement AS postspl        LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID      WHERE postspl.TXDATE >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND postspl.TXDATE <= STR_TO_DATE($P{filter_todate},   '%d/%m/%Y')        AND postspl.REMARK IS NULL      GROUP BY        postspl.SPECIALLEDGERVIEW    ) AS sumspl ON postspl.SPECIALLEDGERVIEW = sumspl.SPECIALLEDGERVIEW  WHERE    1=1 AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (glacc.charttype in (select if(pze.view_all_charttype<>'Y',pza.code,pzb.code) as code from (select e.view_all_charttype, e.id from employeeemployee e where e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release') as pze left join (select g.charttype as code, e.id from employeeemployee e, employeeemployeecharttypeitem i, glaccountglaccount g where e.id=i.employeeid and i.charttype=g.charttype and e.view_all_charttype<>'Y' and e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release' and g.removestatus<>'remove' and g.usagestatus='release' group by code) as pza on pze.id = pza.id, (select g.charttype as code from glaccountglaccount g where g.removestatus<>'remove' and g.usagestatus='release' and g.accounttype = 0 group by g.charttype) as pzb group by code)) and (gltx.journalcode in (select if(pze.view_all_journal<>'Y',pza.code,pzb.code) as code from (select e.view_all_journal, e.id from employeeemployee e where e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release') as pze left join (select j.code, e.id from employeeemployee e, employeeemployeejournalitem i, journaljournal j where e.id=i.employeeid and i.journalid=j.id and e.view_all_journal<>'Y' and e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release' and j.removestatus<>'remove' and j.usagestatus='release' group by code) as pza on pze.id = pza.id, (select j.code from journaljournal j) as pzb group by code)) AND 1=1  GROUP BY    glacc.CODE,    postspl.specialledgerview,    gltx.txno  ORDER BY    glacc.CODE,    postspl.specialledgerview,    spl.CODE,    gltx.txdate,    gltx.flow_refdocno;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AC-E02-0_drilldown)

- REPORTCODE: `AC-E02-0_drilldown`
- REPORTNAME: `AC-E02-0`
- PARAMETERFIELDNAME: `filter_fromdate,filter_todate,BUSINESSENTITYID,ExternalWhereClause,RPT_EMPCODE`
- KEYVALUES: `glaccountcode,specialledgercode,txdate,glaccountname,specialledgername,gl_txno,flow_refdocno,remark,specialledgerview,dr,cr,balance,status`
- HEADERCAPTION: `glaccountcode,specialledgercode,วันที่,glaccountname,specialledgername,เลขที่ใบบันทึก GL,เลขที่เอกสารอ้างอิง,คำอธิบาย,แยกตาม,dr,cr,ยอดคงเหลือ,สถานะ`
- backup_reportcode: `AC-E02-0`
- backup_reportname
: `AC-E02-0 `

```sql
SELECT    glacc.ACCOUNTNATURE,    postspl.fiscalyears,    postspl.period,    glacc.CODE AS glaccountcode,    glacc.NAME AS glaccountname,    IFNULL(postspl.specialledgerview, '') AS specialledgerview,    IFNULL(spl.CODE, '') AS specialledgercode,    IFNULL(spl.NAME, '') AS specialledgername,    postspl.txdate,    IFNULL(gltx.txno, '') AS gl_txno,    IF(gltx.txno IS NULL, '', IF(gltx.flow_refdocno <> '', gltx.flow_refdocno, gltx.refdocno)) AS flow_refdocno,    gltx.STATUS,    gltx.remark,    SUM(postspl.dr) AS dr,    SUM(postspl.cr) AS cr,    IF(glacc.ACCOUNTNATURE = 'cr', sumspl.balance * - 1, sumspl.balance) AS balance  FROM    (      SELECT        postspl.FISCALYEARS,        postspl.PERIOD,        postspl.SPECIALLEDGERVIEW,        IF(          SUM(postspl.DR) > SUM(postspl.CR),          SUM(postspl.DR) - SUM(postspl.CR),          0        ) AS dr,        IF(          SUM(postspl.DR) < SUM(postspl.CR),          SUM(postspl.CR) - SUM(postspl.DR),          0        ) AS cr,        postspl.FLOW_REFDOCNO,        postspl.GLACCOUNT,        postspl.SPECIALLEDGER,        postspl.TXNO,        postspl.TXDATE      FROM        view_ap_postspl_movement AS postspl        LEFT JOIN view_gltx_header AS gltx ON postspl.FLOW_REFDOCNO = gltx.txno        LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID      WHERE postspl.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ( postspl.TXDATE  >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND postspl.TXDATE  <= STR_TO_DATE($P{filter_todate},   '%d/%m/%Y')        AND postspl.REMARK IS NULL)      GROUP BY        postspl.FLOW_REFDOCNO,        postspl.GLACCOUNT    ) AS postspl    LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID    LEFT JOIN view_ap_spl_header AS spl ON postspl.SPECIALLEDGER = spl.ID    LEFT JOIN specialledgerupdatespecialledgerupdate AS spu ON postspl.TXNO = spu.txno    LEFT JOIN view_gltx_header AS gltx ON spu.flow_refdocno = gltx.txno    LEFT JOIN (      SELECT        postspl.SPECIALLEDGERVIEW,        SUM(postspl.DR - postspl.CR) AS balance      FROM        view_ap_postspl_movement AS postspl        LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID      WHERE postspl.TXDATE >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND postspl.TXDATE <= STR_TO_DATE($P{filter_todate},   '%d/%m/%Y')        AND postspl.REMARK IS NULL      GROUP BY        postspl.SPECIALLEDGERVIEW    ) AS sumspl ON postspl.SPECIALLEDGERVIEW = sumspl.SPECIALLEDGERVIEW  WHERE    1=1 AND $P!{ExternalWhereClause} and /*RPT_PERM*/ (glacc.charttype in (select if(pze.view_all_charttype<>'Y',pza.code,pzb.code) as code from (select e.view_all_charttype, e.id from employeeemployee e where e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release') as pze left join (select g.charttype as code, e.id from employeeemployee e, employeeemployeecharttypeitem i, glaccountglaccount g where e.id=i.employeeid and i.charttype=g.charttype and e.view_all_charttype<>'Y' and e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release' and g.removestatus<>'remove' and g.usagestatus='release' group by code) as pza on pze.id = pza.id, (select g.charttype as code from glaccountglaccount g where g.removestatus<>'remove' and g.usagestatus='release' and g.accounttype = 0 group by g.charttype) as pzb group by code)) and (gltx.journalcode in (select if(pze.view_all_journal<>'Y',pza.code,pzb.code) as code from (select e.view_all_journal, e.id from employeeemployee e where e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release') as pze left join (select j.code, e.id from employeeemployee e, employeeemployeejournalitem i, journaljournal j where e.id=i.employeeid and i.journalid=j.id and e.view_all_journal<>'Y' and e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release' and j.removestatus<>'remove' and j.usagestatus='release' group by code) as pza on pze.id = pza.id, (select j.code from journaljournal j) as pzb group by code)) AND 1=1  GROUP BY    glacc.CODE,    postspl.specialledgerview,    gltx.txno  ORDER BY    glacc.CODE,    postspl.specialledgerview,    spl.CODE,    gltx.txdate,    gltx.flow_refdocno;
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AC-E03-0)

- REPORTCODE: `AC-E03-0`
- REPORTNAME: `AC-E03-0`
- PARAMETERFIELDNAME: `filter_fromdate,filter_todate,BUSINESSENTITYID,ExternalWhereClause,RPT_EMPCODE`
- KEYVALUES: `glaccountcode,specialledgercode,txdate,glaccountname,specialledgername,gl_txno,flow_refdocno,remark,specialledgerview,dr,cr,balance,status`
- HEADERCAPTION: `glaccountcode,specialledgercode,วันที่,glaccountname,specialledgername,เลขที่ใบบันทึก GL,เลขที่เอกสารอ้างอิง,คำอธิบาย,แยกตาม,dr,cr,ยอดคงเหลือ,สถานะ`
- backup_reportname
: ` `

```sql
SELECT      glacc.ACCOUNTNATURE AS accountnature,      postspl.FISCALYEARS AS fiscalyears,      postspl.PERIOD AS period,      glacc.CODE AS glaccountcode,      glacc.NAME AS glaccountname,      IFNULL(postspl.SPECIALLEDGERVIEW, '') AS specialledgerview,      IFNULL(spl.CODE, '') AS specialledgercode,      IFNULL(spl.NAME, '') AS specialledgername,      postspl.TXDATE,      IFNULL(gltx.txno, '') AS gl_txno,      IF(gltx.txno IS NULL, '',           IF(gltx.flow_refdocno <> '', gltx.flow_refdocno, gltx.refdocno)      ) AS flow_refdocno,      gltx.status,      gltx.remark,      SUM(postspl.DR) AS dr,      SUM(postspl.CR) AS cr,      IF(glacc.ACCOUNTNATURE = 'cr', sumspl.balance * -1, sumspl.balance) AS balance  FROM (      SELECT          p.FISCALYEARS,          p.PERIOD,          p.SPECIALLEDGERVIEW,          IF(SUM(p.DR) > SUM(p.CR), SUM(p.DR) - SUM(p.CR), 0) AS DR,          IF(SUM(p.DR) < SUM(p.CR), SUM(p.CR) - SUM(p.DR), 0) AS CR,          p.FLOW_REFDOCNO,          p.GLACCOUNT,          p.SPECIALLEDGER,          p.TXNO,          p.TXDATE      FROM view_ap_postspl_movement AS p      WHERE p.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ( p.REMARK IS NULL        AND p.TXDATE >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND p.TXDATE <= STR_TO_DATE($P{filter_todate}, '%d/%m/%Y'))      GROUP BY p.FLOW_REFDOCNO, p.GLACCOUNT  ) AS postspl  LEFT JOIN view_ap_glaccount_header AS glacc ON postspl.GLACCOUNT = glacc.ID  LEFT JOIN view_ap_spl_header AS spl ON postspl.SPECIALLEDGER = spl.ID  LEFT JOIN specialledgerupdatespecialledgerupdate AS spu ON postspl.TXNO = spu.txno  LEFT JOIN view_gltx_header AS gltx ON spu.flow_refdocno = gltx.txno  LEFT JOIN (      SELECT          pm.SPECIALLEDGERVIEW,          SUM(pm.DR - pm.CR) AS balance      FROM view_ap_postspl_movement AS pm      WHERE pm.REMARK IS NULL        AND pm.TXDATE >= STR_TO_DATE($P{filter_fromdate}, '%d/%m/%Y')        AND pm.TXDATE <= STR_TO_DATE($P{filter_todate}, '%d/%m/%Y')      GROUP BY pm.SPECIALLEDGERVIEW  ) AS sumspl ON postspl.SPECIALLEDGERVIEW = sumspl.SPECIALLEDGERVIEW  WHERE 1=1 $P!{ExternalWhereClause} and /*RPT_PERM*/ (glacc.charttype in (select if(pze.view_all_charttype<>'Y',pza.code,pzb.code) as code from (select e.view_all_charttype, e.id from employeeemployee e where e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release') as pze left join (select g.charttype as code, e.id from employeeemployee e, employeeemployeecharttypeitem i, glaccountglaccount g where e.id=i.employeeid and i.charttype=g.charttype and e.view_all_charttype<>'Y' and e.code = $P{RPT_EMPCODE} and e.removestatus<>'remove' and e.usagestatus='release' and g.removestatus<>'remove' and g.usagestatus='release' group by code) as pza on pze.id = pza.id, (select g.charttype as code from glaccountglaccount g where g.removestatus<>'remove' and g.usagestatus='release' and g.accounttype = 0 group by g.charttype) as pzb group by code)) AND 1=1  GROUP BY      glacc.CODE,      postspl.SPECIALLEDGERVIEW,      gltx.txno  ORDER BY      glacc.CODE,      postspl.SPECIALLEDGERVIEW,      spl.CODE,      postspl.TXDATE,      postspl.FLOW_REFDOCNO;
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

