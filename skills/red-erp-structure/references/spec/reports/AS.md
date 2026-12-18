# รายงานกลุ่ม AS

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## AS-A01-0 — รายการสินทรัพย์

- เมนู: AS-A01-0 รายการสินทรัพย์
- ไฟล์ filter: `reportdefault/AS/A/01/0/filter_assets_listing.jsp`
- ช่องกรอง (input name): `reportsqlCode`, `usermenuid`

#### `reportdefault/AS/A/01/0/AS-A01-0.jrxml`

- parameters: `ExternalWhereClause` String = `true`; `filter_todate` String = `"31-12-2013"`; `filter_as_of` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"vendorname"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `""`; `filter_status` String = `""`; `filter_department` String = `""`; `filter_matgroup` String = `""`; `filter_assetsclassCode` String = `""`; `filter_supplier` String = `""`; `filter_matcode` String = `""`; `report_company` String; `report_by` String; `path_logo` String; `filter_branch` String = `""`; `filter_delivery_place` String = `""`; `filter_storagelocation_from` String = `""`; `filter_property` String; `filter_material` String = `""`; `filter_asset_glaccountcode` String; `filter_glaccountcode` String; `filter_documentcategory` String; `filter_movementtype` String; `filter_vendor` String; `filter_employee_dep` String; `glaccountcode` String; `filter_assetsclass` String; `BUSINESSENTITYID` String = `""`; `RPT_EMPCODE` String = `""`; `report_by` ; `report_by` 
- fields: code, name, assets_status, branchcode, branchname, storagelocationcode, storagelocationname, asset_glaccountcode, asset_glaccountname, glaccountcode, glaccountname, price_depreciation, acc_depreciation, endcal_date, assetsclassCode, sort_field1, sort_field2
- variables (สูตรรวม/คำนวณ): `SUM_price_depreciation` Sum/Group = ``; `SUM_price_depreciation_total` Sum = ``; `SUM_acc_depreciation` Sum/Group = ``; `SUM_acc_depreciation_total` Sum = ``; `doc_count_total` DistinctCount = ``; `doc_count_txno` DistinctCount = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AS-A01-0)

- REPORTCODE: `AS-A01-0`
- REPORTNAME: `AS-A01-0`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `code,name,assets_status,branchcode,branchname,storagelocationcode,storagelocationname,asset_glaccountcode,asset_glaccountname,glaccountcode,glaccountname,price_depreciation,acc_depreciation,endcal_date,assetsclassCode`
- HEADERCAPTION: `รหัสสินทรัพย์,ชื่อสินทรัพย์,สถานะสินทรัพย์,สาขา,สถานที่จัดเก็บ,กลุ่มสินทรัพย์,หมายเลข GL,GLค่าเสื่อมสินทรัพย์,มูลค่าที่คิดค่าเสื่อม,ค่าเสื่อมราคาสะสม,คำนวณค่าเสื่อมถึง`
- backup_reportcode: `AS10`
- backup_reportname
: `AS10 `

```sql
SELECT      a.code,      a.name,      a.assets_status,      a.branchcode,      a.branchname,      a.storagelocationcode,      a.storagelocationname,      b.asset_glaccountcode,      b.asset_glaccountname,      b.glaccountcode,      b.glaccountname,      a.price_depreciation,      a.acc_depreciation,      a.endcal_date,      b.code AS assetsclassCode  FROM      view_as_assets_header a  LEFT JOIN      assetsclassassetsclass b          ON a.assetsclassid = b.id  WHERE 1=1 $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(a.branchcode,'')='') and (a.storagelocationcode in (select pzs.code from temp_empcode_storage pzs where pzs.empcode = $P{RPT_EMPCODE} and (pzs.code='' or pzs.code in (select pzl.code from storagelocationstoragelocation pzl, branchbranch pzr where pzl.branchid=pzr.id and pzl.removestatus<>'remove' and pzl.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release' and pzr.code in (select pzt.code from temp_empcode_branch pzt where pzt.empcode = $P{RPT_EMPCODE})))) or ifnull(a.storagelocationcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AS-A01-0_drilldown)

- REPORTCODE: `AS-A01-0_drilldown`
- REPORTNAME: `AS-A01-0_drilldown`
- PARAMETERFIELDNAME: `ExternalWhereClause,BUSINESSENTITYID,RPT_EMPCODE`
- KEYVALUES: `code,name,assets_status,branchcode,branchname,storagelocationcode,storagelocationname,asset_glaccountcode,asset_glaccountname,glaccountcode,glaccountname,price_depreciation,acc_depreciation,endcal_date,assetsclassCode`
- HEADERCAPTION: `รหัสสินทรัพย์,ชื่อสินทรัพย์,สถานะสินทรัพย์,สาขา,สถานที่จัดเก็บ,กลุ่มสินทรัพย์,หมายเลข GL,GLค่าเสื่อมสินทรัพย์,มูลค่าที่คิดค่าเสื่อม,ค่าเสื่อมราคาสะสม,คำนวณค่าเสื่อมถึง`
- backup_reportcode: `AS10`
- backup_reportname
: `AS10 `

```sql
SELECT      a.code,      a.name,      a.assets_status,      a.branchcode,      a.branchname,      a.storagelocationcode,      a.storagelocationname,      b.asset_glaccountcode,      b.asset_glaccountname,      b.glaccountcode,      b.glaccountname,      a.price_depreciation,      a.acc_depreciation,      a.endcal_date,      b.code AS assetsclassCode  FROM      view_as_assets_header a  LEFT JOIN      assetsclassassetsclass b          ON a.assetsclassid = b.id  WHERE 1=1 $P!{ExternalWhereClause} and /*RPT_PERM*/ (a.branchcode in (select pzb.code from temp_empcode_branch pzb where pzb.empcode = $P{RPT_EMPCODE} and pzb.code in (select pzr.code from branchbranch pzr where pzr.removestatus<>'remove' and pzr.usagestatus='release')) or ifnull(a.branchcode,'')='') and (a.storagelocationcode in (select pzs.code from temp_empcode_storage pzs where pzs.empcode = $P{RPT_EMPCODE} and (pzs.code='' or pzs.code in (select pzl.code from storagelocationstoragelocation pzl, branchbranch pzr where pzl.branchid=pzr.id and pzl.removestatus<>'remove' and pzl.usagestatus='release' and pzr.removestatus<>'remove' and pzr.usagestatus='release' and pzr.code in (select pzt.code from temp_empcode_branch pzt where pzt.empcode = $P{RPT_EMPCODE})))) or ifnull(a.storagelocationcode,'')='') and a.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned)
```

#### drilldown config (`wfdrilldownreport` CODE=AS-A01-0 level1=AS-A01-0_drilldown)

- CODE: `AS-A01-0`
- level1: `AS-A01-0_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `รหัสสินทรัพย์,ชื่อสินทรัพย์,สถานะสินทรัพย์,สาขา,สถานที่จัดเก็บ,กลุ่มสินทรัพย์,หมายเลข GL,GLค่าเสื่อมสินทรัพย์,มูลค่าที่คิดค่าเสื่อม,ค่าเสื่อมราคาสะสม,คำนวณค่าเสื่อมถึง`
- level1_KeyValues: `code,name,assets_status,branchcode,storagelocationcode,assetsclassCode,asset_glaccountcode,glaccountcode,price_depreciation,acc_depreciation,endcal_date`
- level1_filtersummary: `glaccountcode,price_depreciation,acc_depreciation,endcal_date`
- Header_detail_level1: `รายการสินทรัพย์`
- MODIFIEDTIMESTAMP
: `2026-09-07 10:31:40 `

## AS-A02-0 — กระดาษทำการบัญชีแบบร่าง

- เมนู: AS-A02-0 กระดาษทำการบัญชีแบบร่าง
- ไฟล์ filter: `reportdefault/AS/A/02/0/filter_assets_listing.jsp`
- ช่องกรอง (input name): `ExternalWhereClause`, `from_fiscalyears`, `from_period`, `pre_fiscalyears`, `pre_period`, `reportHeaderM`, `reportHeaderY`, `reportsqlCode`, `usermenuid`

#### `reportdefault/AS/A/02/0/AS-A02-0.jrxml`

- parameters: `ExternalWhereClause` String; `filter_todate` String = `"31-12-2013"`; `filter_fromdate` String = `"01-01-2013"`; `sort_order1` String = `"txtype"`; `sort_order2` String = `"vendorname"`; `report_code` String = `"PC0001"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `""`; `filter_status` String = `""`; `filter_department` String = `""`; `filter_matgroup` String = `""`; `filter_assetsclassCode` String = `""`; `filter_supplier` String = `""`; `filter_matcode` String = `""`; `report_company` String; `report_by` String; `path_logo` String; `filter_asset_glaccountcode` String; `filter_glaccountcode` String; `glaccountcode` String; `pre_period` String; `pre_fiscalyears` String; `from_period` String; `from_fiscalyears` String; `filter_month` String; `filter_year` String; `BUSINESSENTITYID` String = `""`; `report_by` ; `report_by` 
- fields: glcode, glname, assetscode, assetsname, from_date, price_depreciation, acc_depreciation, book_value, price_assets, depreciation_amount, sum_dep, percen, to_date, txno, startcal, departmentname, remark, asset_glaccountcode, pre_sum_dep
- variables (สูตรรวม/คำนวณ): `SUM_price_assets_total` Sum = ``; `SUM_depreciation_amount_total` Sum = ``; `SUM_sum_dep_total` Sum = ``; `SUM_assets_total` Sum = ``; `doc_count_total` DistinctCount = ``; `doc_count_txno` DistinctCount = ``; `SUM_price_assets` Sum/Group = ``; `SUM_depreciation_amount` Sum/Group = ``; `SUM_sum_dep` Sum/Group = ``; `SUM_assets` Sum/Group = ``; `SUM_pre_sum_dep` Sum/Group = ``; `SUM_pre_sum_dep_total` Sum = ``

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AS-A02-0)

- REPORTCODE: `AS-A02-0`
- REPORTNAME: `AS-A02-0`
- PARAMETERFIELDNAME: `pre_period,pre_fiscalyears,from_period,from_fiscalyears,BUSINESSENTITYID`
- KEYVALUES: `glcode,glname,assetscode,assetsname,startcal1,startcal2,price_assets,pre_sum_dep,percen,depreciation_amount,sum_dep,price_depreciation,departmentname,txno,remark`
- HEADERCAPTION: `รหัสผังบัญชี,ชื่อผังบัญชี,รหัสสินทรัพย์,ชื่อสินทรัพย์,วันที่เริ่มคำนวณค่าเสื่อมบัญชี,วันที่เริ่มคำนวณค่าเสื่อมภาษี,ราคาทุนสินทรัพย์,ค่าเสื่อมราคาสะสมยกมา,อัตราค่าเสื่อมราคา,ค่าเสื่อมราคาประจำงวด,ค่าเสื่อมราคาสะสมยกไป,ราคาบัญชีสุทธิ,ชื่อแผนก,เลขที่เอกสาร,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT      d.code AS glcode,      d.name AS glname,      a.code AS assetscode,      a.name AS assetsname,      a.startcal_date AS startcal1,      a.startcal_date AS startcal2,      ROUND(a.price_assets, 2) AS price_assets,      ROUND(IFNULL(pre_price_assets.sum_dep, 0.00), 2) AS pre_sum_dep,      100 / NULLIF(b.lifetime_depreciation, 0) AS percen,      ROUND(depitem.depreciation_amount, 2) AS depreciation_amount,      ROUND(a.price_assets - depitem.book_value, 2) AS sum_dep,      ROUND(a.price_assets - (a.price_assets - depitem.book_value), 2) AS price_depreciation,      dep.departmentname,      dep.txno,      dep.remark  FROM view_as_depreciation_header AS dep  INNER JOIN depreciationrundepreciationrundepreciationassetitem AS depitem      ON dep.id = depitem.depreciationrunid  INNER JOIN depreciationrundepreciationrundrepreciationglitem AS depgl      ON dep.id = depgl.depreciationrunid  LEFT JOIN assetsassets AS a      ON a.id = depitem.assetsid  INNER JOIN assetsclassassetsclass AS b      ON a.assetsclassid = b.id  LEFT JOIN glaccountglaccount AS d      ON b.asset_glaccountid = d.id  LEFT JOIN (      SELECT          a.id AS asset_id,          MAX(a.price_assets - depitem.book_value) AS sum_dep      FROM view_as_depreciation_header AS dep      INNER JOIN depreciationrundepreciationrundepreciationassetitem AS depitem          ON dep.id = depitem.depreciationrunid      LEFT JOIN assetsassets AS a          ON a.id = depitem.assetsid      INNER JOIN assetsclassassetsclass AS b          ON a.assetsclassid = b.id      LEFT JOIN glaccountglaccount AS d          ON b.asset_glaccountid = d.id      WHERE ($P{pre_fiscalyears} IS NULL OR YEAR(dep.txdate) = $P{pre_fiscalyears})        AND ($P{pre_period} IS NULL OR MONTH(dep.txdate) = $P{pre_period})      GROUP BY a.id  ) AS pre_price_assets      ON pre_price_assets.asset_id = depitem.assetsid  WHERE dep.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ( ($P{from_fiscalyears} IS NULL OR dep.from_fiscalyears = $P{from_fiscalyears})    AND ($P{from_period} IS NULL OR dep.from_period = $P{from_period})    AND dep.status = 'success');
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AS-A02-0_drilldown)

- REPORTCODE: `AS-A02-0_drilldown`
- REPORTNAME: `AS-A02-0_drilldown`
- PARAMETERFIELDNAME: `pre_period,pre_fiscalyears,from_period,from_fiscalyears,BUSINESSENTITYID`
- KEYVALUES: `glcode,glname,assetscode,assetsname,startcal1,startcal2,price_assets,pre_sum_dep,percen,depreciation_amount,sum_dep,price_depreciation,departmentname,txno,remark`
- HEADERCAPTION: `รหัสผังบัญชี,ชื่อผังบัญชี,รหัสสินทรัพย์,ชื่อสินทรัพย์,วันที่เริ่มคำนวณค่าเสื่อมบัญชี,วันที่เริ่มคำนวณค่าเสื่อมภาษี,ราคาทุนสินทรัพย์,ค่าเสื่อมราคาสะสมยกมา,อัตราค่าเสื่อมราคา,ค่าเสื่อมราคาประจำงวด,ค่าเสื่อมราคาสะสมยกไป,ราคาบัญชีสุทธิ,ชื่อแผนก,เลขที่เอกสาร,หมายเหตุ`
- backup_reportname
: ` `

```sql
SELECT      d.code AS glcode,      d.name AS glname,      a.code AS assetscode,      a.name AS assetsname,      a.startcal_date AS startcal1,      a.startcal_date AS startcal2,      ROUND(a.price_assets, 2) AS price_assets,      ROUND(IFNULL(pre_price_assets.sum_dep, 0.00), 2) AS pre_sum_dep,      100 / NULLIF(b.lifetime_depreciation, 0) AS percen,      ROUND(depitem.depreciation_amount, 2) AS depreciation_amount,      ROUND(a.price_assets - depitem.book_value, 2) AS sum_dep,      ROUND(depitem.book_value, 2) AS price_depreciation,      dep.departmentname,      dep.txno,      dep.remark    FROM view_as_depreciation_header dep    INNER JOIN depreciationrundepreciationrundepreciationassetitem depitem      ON dep.id = depitem.depreciationrunid    LEFT JOIN assetsassets a      ON a.id = depitem.assetsid    INNER JOIN assetsclassassetsclass b      ON a.assetsclassid = b.id    LEFT JOIN glaccountglaccount d      ON b.asset_glaccountid = d.id    LEFT JOIN (      SELECT          pre_asset.id AS asset_id,          MAX(              pre_asset.price_assets - pre_depitem.book_value          ) AS sum_dep        FROM view_as_depreciation_header pre_dep        INNER JOIN depreciationrundepreciationrundepreciationassetitem pre_depitem          ON pre_dep.id = pre_depitem.depreciationrunid        LEFT JOIN assetsassets pre_asset          ON pre_asset.id = pre_depitem.assetsid        WHERE YEAR(pre_dep.txdate) = $P{pre_fiscalyears}        AND MONTH(pre_dep.txdate) = $P{pre_period}        GROUP BY pre_asset.id    ) pre_price_assets      ON pre_price_assets.asset_id = depitem.assetsid    WHERE dep.businessentityid = cast(nullif($P{BUSINESSENTITYID},'') as unsigned) and ( dep.from_fiscalyears = $P{from_fiscalyears}    AND dep.from_period = $P{from_period}    AND dep.status = 'success')
```

