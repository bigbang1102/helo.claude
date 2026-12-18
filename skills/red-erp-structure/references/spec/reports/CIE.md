# รายงานกลุ่ม CIE

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## CIE-AD-01 — CIE-AD-01 Print Barcode

- เมนู: CIE-AD-01 Print Barcode
- ไฟล์ filter: `reportdefault/CIE/AD/01/filter_barcode.jsp` (ไม่พบไฟล์บน 233)

## CIE-AD-02 — CIE-AD-02 Download Material

- เมนู: CIE-AD-02 Download Material
- ไฟล์ filter: `reportdefault/CIE/AD/02/filter_download_material.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=CIE-AD-02)

- REPORTCODE: `CIE-AD-02`
- REPORTNAME: `CIE-AD-02`
- KEYVALUES: `MATERIALGROUP,SKU,EAN,PRD_NAME,BASEUNITCODE,BASEUNITNAME,ORDER_UNIT2CODE,ORDER_UNIT2NAME,PRD_COST,PRD_PRICE,INCLUDEVAT,BRAND,BARCODE,WEIGHT,WEIGHTUNITCODE,WEIGHTUNITNAME,DIVISIONCODE,DIVISIONNAME,DO_SERIAL,DO_WARRANTY,DO_STOCK2,EXT_STR3,EXT_STR4,EXT_STR5,EXT_STR6,DESCRIPTION,STONE_TYPE,COLOR,SIZE,OR…`
- HEADERCAPTION: `MATERIALGROUP,SKU,EAN,PRD_NAME,BASEUNITCODE,BASEUNITNAME,ORDER_UNIT2CODE,ORDER_UNIT2NAME,PRD_COST,PRD_PRICE,INCLUDEVAT,BRAND,BARCODE,WEIGHT,WEIGHTUNITCODE,WEIGHTUNITNAME,DIVISIONCODE,DIVISIONNAME,DO_SERIAL,DO_WARRANTY,DO_STOCK2,EXT_STR3,EXT_STR4,EXT_STR5,EXT_STR6,DESCRIPTION,STONE_TYPE,COLOR,SIZE,OR…`
- backup_reportname
: ` `

```sql
select A.MATERIALGROUPCODE as MATERIALGROUP,B.SKU,A.EAN,A.name as PRD_NAME,A.BASEUNITCODE,A.BASEUNITNAME,A.ORDER_UNIT2CODE,A.ORDER_UNIT2NAME,A.STANDARD_PURCHASE_PRICE as PRD_COST,A.STANDARD_SALE_PRICE as PRD_PRICE,A.EXT_INT1 as INCLUDEVAT,B.BRAND,A.BARCODE,B.WEIGHT,A.WEIGHTUNITCODE,A.WEIGHTUNITNAME,A.DIVISIONCODE,A.DIVISIONNAME,A.DO_SERIAL,A.DO_WARRANTY,A.DO_STOCK2,A.EXT_STR3,A.EXT_STR4,A.EXT_STR5,A.EXT_STR6,A.DESCRIPTION,B.STONE_TYPE,B.COLOR,B.SIZE,B.ORDER_,B.ORIGIN,B.SHAPE,B.HUE,B.SATURATION_TONE,B.CLARITY,B.CERTIFICATE_LAB,B.CERTIFICATE_NO from materialmaterial A,materialmaterial_property B where  A.code = B.sku and A.USAGESTATUS = 'release' order by A.MATERIALGROUPCODE
```

## CIE-AD-03 — CIE-AD-03 Download Material

- เมนู: CIE-AD-03 Download Material
- ไฟล์ filter: `reportdefault/CIE/AD/03/filter_download_material.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=CIE-AD-03)

- REPORTCODE: `CIE-AD-03`
- REPORTNAME: `CIE-AD-03`
- KEYVALUES: `MATERIALGROUP,SKU,EAN,PRD_NAME,BASEUNITCODE,BASEUNITNAME,PRD_COST,PRD_PRICE,INCLUDEVAT,BARCODE,WEIGHT,WEIGHTUNITCODE,WEIGHTUNITNAME,DIVISIONCODE,DIVISIONNAME,DO_SERIAL`
- HEADERCAPTION: `MATERIALGROUP,SKU,EAN,PRD_NAME,BASEUNITCODE,BASEUNITNAME,PRD_COST,PRD_PRICE,INCLUDEVAT,BARCODE,WEIGHT,WEIGHTUNITCODE,WEIGHTUNITNAME,DIVISIONCODE,DIVISIONNAME,DO_SERIAL`
- backup_reportname
: ` `

```sql
select A.MATERIALGROUPCODE as MATERIALGROUP,A.code as SKU,A.EAN,A.name as PRD_NAME,A.BASEUNITCODE,A.BASEUNITNAME,A.STANDARD_PURCHASE_PRICE as PRD_COST,A.STANDARD_SALE_PRICE as PRD_PRICE,A.EXT_INT1 as INCLUDEVAT,A.BARCODE,A.WEIGHT,A.WEIGHTUNITCODE,A.WEIGHTUNITNAME,A.DIVISIONCODE,A.DIVISIONNAME,A.DO_SERIAL from materialmaterial A where  A.USAGESTATUS = 'release' and A.materialgroupcode not like 'SMG%' and A.materialgroupcode not like 'MG%' order by A.MATERIALGROUPCODE
```

## CIE-MM-01 — CIE-MM-01 รายงานสินค้าและวัตถุดิบ

- เมนู: CIE-MM-01 รายงานสินค้าและวัตถุดิบ
- ไฟล์ filter: `reportdefault/CIE/MM/01/filter_product_and_material.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=CIE-MM-01)

- REPORTCODE: `CIE-MM-01`
- REPORTNAME: `CIE-MM-01`
- PARAMETERFIELDNAME: `filter_todate_before`
- KEYVALUES: `materialcode,materialname,baseunitname,txdate,movementtypename,flow_refdocno,unit_open,unit_dr,unit_cr,gr_cost_per_unit,gi_cost_per_unit,adj_cost_per_unit,ma_cost_amount,gr_cost_amount,gi_cost_amount,adj_cost_amount`
- HEADERCAPTION: `รหัสสินค้า,ชื่อสินค้า,หน่วยนับ,วันที่,ประเภทรายการ,เลขที่เอกสาร,จำนวนยอดยกมา,จำนวนยอดเคลื่อนไหว dr,จำนวนยอดเคลื่อนไหว cr,มูลค่าต้นทุนต่อหน่วย dr,มูลค่าต้นทุนต่อหน่วย cr,มูลค่าต้นทุนต่อหน่วยปรับปรุง,มูลค่าสุทธิยอดยกมา,ต้นทุนรวม dr,ต้นทุนรวม cr,ต้นทุนรวมปรับปรุง`
- backup_reportname
: ` `

```sql
SELECT temp.materialcode,temp.materialname,temp.baseunitname,temp.txdate,temp.movementtypename,temp.flow_refdocno,temp.unit_open,(temp.unit_trans_in+temp.unit_receive+temp.unit_product+temp.unit_adjust) as unit_dr,(temp.unit_send+temp.unit_trans_out+temp.unit_withdraw_product) as unit_cr,temp.gr_cost_per_unit,temp.gi_cost_per_unit,temp.adj_cost_per_unit,temp.ma_cost_amount,temp.gr_cost_amount,temp.gi_cost_amount,temp.adj_cost_amount FROM ( (SELECT (b.opendr-b.opencr) as unit_open,a.materialcode,a.materialname,a.baseunitname,null as txdate,'' as flow_refdocno,'' as movementtypename,0.00000 as unit_trans_in,0.00000 as unit_receive,0.00000 as unit_product,0.00000 as unit_adjust,0.00000 as unit_send,0.00000 as unit_trans_out,0.00000 as unit_withdraw_product,0.00000 as aj_positive_quantity,0.00000 as aj_negative_quantity,0.00000 as gi_cost_per_unit,0.00000 as gr_cost_per_unit,0.00000 as adj_cost_per_unit,0.00000 as gi_cost_amount,0.00000 as gr_cost_amount,0.00000 as adj_cost_amount,(c.opendr-c.opencr) as ma_cost_amount,a.materialid,a.stockstatusid FROM temp_product_material_price a INNER JOIN poststockcompanypoststockcompanysummary b on a.materialid = b.material  and b.stockstatus <> 76700004 and b.processyear = year($P{filter_todate_before}) and b.processmonth = month($P{filter_todate_before}) LEFT JOIN macostcompanymacostcompanysummary c on b.material = c.material  and c.stockstatus <> 76700004 and c.processyear = year($P{filter_todate_before}) and c.processmonth = month($P{filter_todate_before}) WHERE (unit_open <> 0.00000 or ma_cost_amount <> 0.00000) GROUP BY a.materialid ORDER BY a.materialid,a.txdate,a.flow_refdocno) union all (select 0.00000 as unit_open,a.materialcode,a.materialname,a.baseunitname,a.txdate,a.flow_refdocno,a.movementtypename,a.unit_trans_in,a.unit_receive,a.unit_product,a.unit_adjust,a.unit_send,a.unit_trans_out,a.unit_withdraw_product,a.aj_positive_quantity,a.aj_negative_quantity,a.gi_cost_per_unit,a.gr_cost_per_unit,a.adj_cost_per_unit,a.gi_cost_amount,a.gr_cost_amount,a.adj_cost_amount,0.00000 as ma_cost_amount,a.materialid,a.stockstatusid from temp_product_material_price a WHERE a.txdate is not null)) as temp ORDER BY temp.materialid,temp.txdate
```

