# รายงานกลุ่ม WE

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## WE-A01-0 — WE-A01-0 รายงานตรวจสอบ OB นำเข้า

- เมนู: WE-A01-0 รายงานตรวจสอบ OB นำเข้า
- ไฟล์ filter: `reportdefault/WE/A/01/0/filter_check_fi.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=WE-A01-0)

- REPORTCODE: `WE-A01-0`
- REPORTNAME: `WE-A01-0`
- PARAMETERFIELDNAME: `ExternalWhereClause,filter_fromdate_1,filter_todate_1`
- KEYVALUES: `obmovementtype,obtxdate,obtxno,obstatus,obnetamount_after_vat,obqty,gitxno,gisatatus,gltxno_forgi,glstatus_forgi,ginetamount_after_vat,giqty,artxno,arstatus,gltxno_forar,glsatatus_forar,arnetamount_after_vat,rvtxno,rvstatus,gltxno_forrv,glstatus_forrv,rvnetamount_after_vat`
- HEADERCAPTION: `obmovementtype,obtxdate,obtxno,obstatus,ยอดรวมหลังภาษีOB,จำนวนOB,gitxno,gisatatus,gltxno_forgi,glstatus_forgi,ยอดรวมหลังภาษีGI,จำนวนGI,artxno,arstatus,gltxno_forar,glsatatus_forar,ยอดรวมหลังภาษีAR,rvtxno,rvstatus,gltxno_forrv,glstatus_forrv,ยอดรวมหลังภาษีRV`
- backup_reportname
: ` `

```sql
select   ifnull(a.txno,'') as obtxno,   ifnull(a.status,'') as obstatus,   ifnull(b.txno,'') as gitxno,   ifnull(b.status,'') as gisatatus,   ifnull(c.txno,'') as gltxno_forgi,   ifnull(c.status,'') as glstatus_forgi,   ifnull(d.txno,'') as artxno,   ifnull(d.status,'') as arstatus,   ifnull(e.txno,'') as gltxno_forar,   ifnull(e.status,'') as glsatatus_forar,   ifnull(f.txno,'') as rvtxno,   ifnull(f.status,'') as rvstatus,   ifnull(g.txno,'') as gltxno_forrv,   ifnull(g.status,'') as glstatus_forrv,   round(d.netamount_after_vat,2)  as arnetamount_after_vat,   round(b.netamount_after_vat,2)  as ginetamount_after_vat,   round(f.netamount_after_vat,2)  as rvnetamount_after_vat,   round(a.netamount_after_vat,2)  as obnetamount_after_vat,   sum(a2.quantity) as obqty,   round(b2.qty,2) as giqty,   a.movementtypecode as obmovementtype,   a.txdate as obtxdate  from outbounddeliveryoutbounddelivery a  left join outbounddeliveryoutbounddeliverymaterialitem a2 on a.id = a2.outbounddeliveryid  left join gigi b on a.txno=b.flow_refdocno  left join (select sum(b.quantity) as qty,a.id as giid from gigi a,gigimaterialitem b where a.id=b.giid and  a.txdate >= $P{filter_fromdate_1} and a.txdate <= $P{filter_todate_1} group by a.txno) as b2  on b.id = b2.giid  left join gltxgltx c on c.flow_refdocno=b.txno  left join arar d on a.txno=d.flow_refdocno  left join gltxgltx e on e.flow_refdocno=d.txno  left join rvrv f on f.flow_refdocno=d.txno  left join gltxgltx g on g.flow_refdocno=f.txno    where a.movementtypecode <> 'cancel' $P!{ExternalWhereClause}  group by a.txno  order by a.txdate,a.txno
```

## WE-A02-0 — WE-A02-0 รายงานตรวจสอบข้อมูลรายการสินค้าที่อัพโหลด

- เมนู: WE-A02-0 รายงานตรวจสอบข้อมูลรายการสินค้าที่อัพโหลด
- ไฟล์ filter: `reportdefault/WE/A/02/0/filter_importdataimportmaterial_listing.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=WE-A02-0)

- REPORTCODE: `WE-A02-0`
- REPORTNAME: `WE-A02-0`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `FILENAME,EAN,SKU,PRD_COST,PRD_PRICE,PSALE2,INCLUDEVAT,NAME6,VATRATE,NAMECODE,BRAND,YEAR,SEASON,SEASON_CODE,DELIVERY_DATE,DISPLAY_DATE,PD_GROUP,GENDER,SECTION,MAIN_TYPE,TYPE_CODE,TYPE_NAME,TYPE_NAME_TH,OLD_TYPE,SIZE_CODE,SIZETYPE,SIZE1,SIZE2,SIZE3,TREND,COLLECTION,COLOR_CODE,COLOR_NAME,IDEA,PATTERN,F…`
- HEADERCAPTION: `FILENAME,EAN,SKU,PRD_COST,PRD_PRICE,PSALE2,INCLUDEVAT,NAME6,VATRATE,NAMECODE,BRAND,YEAR,SEASON,SEASON_CODE,DELIVERY_DATE,DISPLAY_DATE,PD_GROUP,GENDER,SECTION,MAIN_TYPE,TYPE_CODE,TYPE_NAME,TYPE_NAME_TH,OLD_TYPE,SIZE_CODE,SIZETYPE,SIZE1,SIZE2,SIZE3,TREND,COLLECTION,COLOR_CODE,COLOR_NAME,IDEA,PATTERN,F…`
- backup_reportname
: ` `

```sql
SELECT  a.*,b.code, b.name FROM  importdataimportmaterial a LEFT JOIN materialmaterial b on a.sku = b.code WHERE $P!{ExternalWhereClause}
```

