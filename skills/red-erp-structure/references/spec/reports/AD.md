# รายงานกลุ่ม AD

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## AD-A01-01 — AD-A01-01 รายงานแสดงระดับปฏิบัติงานของเจ้าหน้าที่

- เมนู: AD-A01-01 รายงานแสดงระดับปฏิบัติงานของเจ้าหน้าที่
- ไฟล์ filter: `reportdefault/AD/A/01/userrolereport_filter.jsp`
- ช่องกรอง (input name): `dataSourceType`, `exportTo`, `externalSQLOrderBy`, `externalSQLWhere`, `filter_property2`, `having_characteristic`, `reportJasperMainPath`, `reportsqlCode`
- เรียก jasper: `AD-A01-01.jasper`

#### `reportdefault/AD/A/01/AD-A01-01.jrxml`

- parameters: `SUBREPORT_DIR` String = `""`; `report_by` String = `""`; `report_code` String = `"AD-A01-01"`; `report_name` String = `"รายงานแสดงระดับปฏิบัติงานของเจ้าหน้าที่"`; `code` ; `code` ; `code` ; `code` ; `report_by` 
- fields: CODE, NAME

#### `reportdefault/AD/A/01/report2.jrxml`

- parameters: `code` String = `""`
- fields: CODE, NAME, LASTNAME, USERNAME

#### `reportdefault/AD/A/01/report3.jrxml`

- parameters: `code` String = `""`
- fields: description, ROLEPOSITIONNAME

#### `reportdefault/AD/A/01/report4.jrxml`

- parameters: `code` String = `""`
- fields: employee

#### `reportdefault/AD/A/01/report5.jrxml`

- parameters: `code` String = `""`
- fields: role

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A01-01)

- REPORTCODE: `AD-A01-01`
- REPORTNAME: `AD-A01-01`
- KEYVALUES: `POSITION_CODE,POSITION_NAME,USER_CODE,USER_NAME,LASTNAME,USERNAME,ROLEPOSITIONNAME,DESCRIPTION`
- HEADERCAPTION: `POSITION_CODE,POSITION_NAME,USER_CODE,USER_NAME,LASTNAME,USERNAME,ROLEPOSITIONNAME,DESCRIPTION`
- backup_reportname
: ` `

```sql
select C.CODE as POSITION_CODE,C.NAME as POSITION_NAME,A.CODE as USER_CODE,A.NAME as USER_NAME,A.LASTNAME,A.USERNAME,D.ROLEPOSITIONNAME,ifnull(H.description,'None') as DESCRIPTION  from users U, employeeemployee A, employeeemployeesubpositionitem B  left join positionposition C on B.POSITIONID = C.ID  left join positionpositionrolepositionitem D on C.ID=D.POSITIONID  left join position E on D.ROLEPOSITIONNAME=E.NAME  left join  positiondetail F on E.ID=F.POSITION_ID  left join  userrole G on F.USERROLE_ID=G.ID  left join wfxmlsecurity J on G.ROLENAME=J.rolename  left join  wfxmlbpflowidsources H on H.bpname=J.bpname  where  U.user_name=A.USERNAME and U.user_pass<>'disable' AND A.ID=B.EMPLOYEEID  and (j.rolename is null or (j.rolename is not null  and J.flowid=H.flowid)) and c.CODE not in ('s000','superuser') and C.ID=D.POSITIONID  group by C.NAME,A.LASTNAME,A.USERNAME,E.name,ifnull(H.description,'None')
```

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A01-01_drilldown)

- REPORTCODE: `AD-A01-01_drilldown`
- REPORTNAME: `AD-A01-01_drilldown`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `POSITION_CODE,POSITION_NAME,USER_CODE,USER_NAME,LASTNAME,USERNAME,ROLEPOSITIONNAME,DESCRIPTION`
- HEADERCAPTION: `POSITION_CODE,POSITION_NAME,USER_CODE,USER_NAME,LASTNAME,USERNAME,ROLEPOSITIONNAME,DESCRIPTION`
- backup_reportname
: ` `

```sql
select C.CODE as POSITION_CODE,C.NAME as POSITION_NAME,A.CODE as USER_CODE,A.NAME as USER_NAME,A.LASTNAME,A.USERNAME,D.ROLEPOSITIONNAME,ifnull(H.description,'None') as DESCRIPTION  from users U, employeeemployee A, employeeemployeesubpositionitem B  left join positionposition C on B.POSITIONID = C.ID  left join positionpositionrolepositionitem D on C.ID=D.POSITIONID  left join position E on D.ROLEPOSITIONNAME=E.NAME  left join  positiondetail F on E.ID=F.POSITION_ID  left join  userrole G on F.USERROLE_ID=G.ID  left join wfxmlsecurity J on G.ROLENAME=J.rolename  left join  wfxmlbpflowidsources H on H.bpname=J.bpname  where  U.user_name=A.USERNAME and U.user_pass<>'disable' AND A.ID=B.EMPLOYEEID  and (j.rolename is null or (j.rolename is not null  and J.flowid=H.flowid)) and c.CODE not in ('s000','superuser') and C.ID=D.POSITIONID  group by C.NAME,A.LASTNAME,A.USERNAME,E.name,ifnull(H.description,'None')
```

#### drilldown config (`wfdrilldownreport` CODE=AD-A01-01 level1=AD-A01-01_drilldown)

- CODE: `AD-A01-01`
- level1: `AD-A01-01_drilldown`
- drilldowntype: `standard`
- Level1_HeaderCaption: `รหัสตำแหน่ง,ชื่อตำแหน่ง,รหัสพนักงาน,ชื่อ,นามสกุล,ชื่อผู้ใช้งาน,ระดับปฏิบัติงาน,คำอธิบาย`
- level1_KeyValues: `POSITION_CODE,POSITION_NAME,USER_CODE,USER_NAME,LASTNAME,USERNAME,ROLEPOSITIONNAME,DESCRIPTION`
- Header_detail_level1: `รายงานแสดงระดับปฏิบัติงานของเจ้าหน้าที่`
- MODIFIEDTIMESTAMP
: `2026-07-16 11:44:39 `

## AD-A02-01 — AD-A02-01 รายงานแก้ไขข้อมูลในระบบ

- เมนู: AD-A02-01 รายงานแก้ไขข้อมูลในระบบ
- ไฟล์ filter: `reportdefault/AD/A/02/filter_download_user_tracking_edit.jsp`
- ช่องกรอง (input name): `fromdate`, `reportsqlCode`, `sort_order1`, `sort_order2`, `todate`

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A02-01)

- REPORTCODE: `AD-A02-01`
- REPORTNAME: `AD-A02-01`
- PARAMETERFIELDNAME: `fromdate,todate`
- KEYVALUES: `fieldlist,v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,txno,txtype,username,fieldedit,itemB,fielditem,vb1,vb2,vb3,vb4,vb5,vb6,vb7,vb8,vb9,vb10,fieldedititem,modifiedtimestamp`
- HEADERCAPTION: `fieldlist,v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,txno,txtype,username,fieldedit,itemB,fielditem,vb1,vb2,vb3,vb4,vb5,vb6,vb7,vb8,vb9,vb10,fieldedititem,modifiedtimestamp`
- backup_reportname
: ` `

```sql
SELECT a.fieldlist,a.v1,a.v2,a.v3,a.v4,a.v5,a.v6,a.v7,a.v8,a.v9,a.v10,a.txno,a.txtype,a.username,'' as fieldedit, b.itemname as itemB,b.fieldlist as fielditem,b.v1 as vb1,b.v2 as vb2,b.v3 as vb3,b.v4 as vb4,b.v5 as vb5,b.v6 as vb6, b.v7 as vb7,b.v8 as vb8,b.v9 as vb9,b.v10 as vb10,'' as fieldedititem,a.modifiedtimestamp FROM wfdidatalog a inner join wfdidatalogdetail b ON a.id = b.wfdidatalogid WHERE a.modifiedtimestamp between $P{fromdate} AND $P{todate} ORDER BY a.txno,a.modifiedtimestamp DESC
```

#### drilldown config (`wfdrilldownreport` CODE=AD-A02-01 level1=AD-A02-01)

- CODE: `AD-A02-01`
- level1: `AD-A02-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `รายการฟิลด์(หลัก),ค่า1(หลัก),ค่า2(หลัก),ค่า3(หลัก),ค่า4(หลัก),ค่า5(หลัก),ค่า6(หลัก),ค่า7(หลัก),ค่า8(หลัก),ค่า9(หลัก),ค่า10(หลัก),เลขที่เอกสาร,ประเภทเอกสาร,ผู้แก้ไข,รายละเอียดการแก้ไข(หลัก),รายการย่อย,รายการฟิลด์(ย่อย),ค่า1(ย่อย),ค่า2(ย่อย),ค่า3(ย่อย),ค่า4(ย่อย),ค่า5(ย่อย),ค่า6(ย่อย),ค่า7(ย่อย),ค่า8(ย่อย),ค่า9(ย่อย),ค่า10(ย่อย),รายละเอียดการแก้ไข(ย่อย),วันเวลาที่แก้ไข`
- level1_KeyValues: `fieldlist,v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,txno,txtype,username,fieldedit,itemB,fielditem,vb1,vb2,vb3,vb4,vb5,vb6,vb7,vb8,vb9,vb10,fieldedititem,modifiedtimestamp`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 14:23:01 `

#### drilldown config (`wfdrilldownreport` CODE=AD-A02-01 level1=AD-A02-01)

- CODE: `AD-A02-01`
- level1: `AD-A02-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `รายการฟิลด์(หลัก),ค่า1(หลัก),ค่า2(หลัก),ค่า3(หลัก),ค่า4(หลัก),ค่า5(หลัก),ค่า6(หลัก),ค่า7(หลัก),ค่า8(หลัก),ค่า9(หลัก),ค่า10(หลัก),เลขที่เอกสาร,ประเภทเอกสาร,ผู้แก้ไข,รายละเอียดการแก้ไข(หลัก),รายการย่อย,รายการฟิลด์(ย่อย),ค่า1(ย่อย),ค่า2(ย่อย),ค่า3(ย่อย),ค่า4(ย่อย),ค่า5(ย่อย),ค่า6(ย่อย),ค่า7(ย่อย),ค่า8(ย่อย),ค่า9(ย่อย),ค่า10(ย่อย),รายละเอียดการแก้ไข(ย่อย),วันเวลาที่แก้ไข`
- level1_KeyValues: `fieldlist,v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,txno,txtype,username,fieldedit,itemB,fielditem,vb1,vb2,vb3,vb4,vb5,vb6,vb7,vb8,vb9,vb10,fieldedititem,modifiedtimestamp`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 14:23:01 `

## AD-A03-01 — AD-A03-01 รายงานบันทึกเข้าใช้ระบบ

- เมนู: AD-A03-01 รายงานบันทึกเข้าใช้ระบบ
- ไฟล์ filter: `reportdefault/AD/A/03/userlogin_filter.jsp`
- ช่องกรอง (input name): `fromdate`, `reportsqlCode`, `sort_order1`, `sort_order2`, `todate`

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A03-01)

- REPORTCODE: `AD-A03-01`
- REPORTNAME: `AD-A03-01`
- PARAMETERFIELDNAME: `fromdate,todate,ExternalWhereClause`
- KEYVALUES: `username,employeecode,employeename,createdate,statuslogin`
- HEADERCAPTION: `username,employeecode,employeename,createdate,statuslogin`
- backup_reportname
: ` `

```sql
SELECT username,employeecode,employeename,modifiedtimestamp as createdate,IF(actiontype = 'I','Sign In','Sign Out') as statuslogin FROM wflogintracking WHERE modifiedtimestamp between $P{fromdate} AND $P{todate} ORDER BY modifiedtimestamp DESC
```

#### drilldown config (`wfdrilldownreport` CODE=AD-A03-01 level1=AD-A03-01)

- CODE: `AD-A03-01`
- level1: `AD-A03-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `username,employeecode,employeename,createdate,statuslogin`
- level1_KeyValues: `username,employeecode,employeename,createdate,statuslogin`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 14:58:30 `

#### drilldown config (`wfdrilldownreport` CODE=AD-A03-01 level1=AD-A03-01)

- CODE: `AD-A03-01`
- level1: `AD-A03-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `username,employeecode,employeename,createdate,statuslogin`
- level1_KeyValues: `username,employeecode,employeename,createdate,statuslogin`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 14:58:30 `

## AD-A04-01 — AD-A04-01 รายงานผู้ใช้งานในระบบ

- เมนู: AD-A04-01 รายงานผู้ใช้งานในระบบ
- ไฟล์ filter: `reportdefault/AD/A/04/userrolereport_filter.jsp`
- ช่องกรอง (input name): `externalSQLWhere`, `fromdate`, `reportName`, `reportsqlCode`, `sort_order1`, `sort_order2`, `todate`

#### `reportdefault/AD/A/04/AD-A04-01.jrxml`

- parameters: `SUBREPORT_DIR` String = `"C:\\Users\\TEMP.acei7s1.006\\"`; `report_code` String; `report_name` String
- fields: CODE, NAME, LASTNAME, username, positionlist

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A04-01)

- REPORTCODE: `AD-A04-01`
- REPORTNAME: `AD-A04-01`
- PARAMETERFIELDNAME: `ExternalWhereClause`
- KEYVALUES: `CODE,NAME,LASTNAME,username,positionlist`
- HEADERCAPTION: `CODE,NAME,LASTNAME,username,positionlist`
- backup_reportname
: ` `

```sql
select A.CODE AS CODE,A.NAME AS NAME,A.LASTNAME AS LASTNAME,A.username AS username,GROUP_CONCAT(B.positionname) as positionlist  from employeeemployee A, employeeemployeesubpositionitem B  where A.ID=B.EMPLOYEEID AND A.username <> 'ace_superuser'  GROUP BY a.code,B.positioncode  order by A.code,B.positioncode
```

#### drilldown config (`wfdrilldownreport` CODE=AD-A04-01 level1=AD-A04-01)

- CODE: `AD-A04-01`
- level1: `AD-A04-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `CODE,NAME,LASTNAME,username,positionlist`
- level1_KeyValues: `CODE,NAME,LASTNAME,username,positionlist`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 15:32:02 `

#### drilldown config (`wfdrilldownreport` CODE=AD-A04-01 level1=AD-A04-01)

- CODE: `AD-A04-01`
- level1: `AD-A04-01`
- drilldowntype: `standard`
- Level1_HeaderCaption: `CODE,NAME,LASTNAME,username,positionlist`
- level1_KeyValues: `CODE,NAME,LASTNAME,username,positionlist`
- Header_detail_level1: `รายงานติดตามการแก้ไขข้อมูล`
- MODIFIEDTIMESTAMP
: `2026-07-16 15:32:02 `

## AD-A05-01 — AD-A05-01 รายงานคู่ค้าในระบบ

- เมนู: AD-A05-01 รายงานคู่ค้าในระบบ
- ไฟล์ filter: `reportdefault/AD/A/05/businesspartnerreport_filter.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A05-01)

- REPORTCODE: `AD-A05-01`
- REPORTNAME: `AD-A05-01`
- KEYVALUES: `code,name,ADDRESS,usagestatus`
- HEADERCAPTION: `รหัสคู่ค้า,ชื่อคู่ค้า,ที่อยู่,สถานะ`
- backup_reportname
: ` `

```sql
 select code,name,CONCAT(address ,' ', city ,' ', country ,' ', zipcode) as ADDRESS, usagestatus  from businesspartnerbusinesspartner
```

## AD-A06-01 — AD-A06-01 รายงาน Serial Number

- เมนู: AD-A06-01 รายงาน Serial Number
- ไฟล์ filter: `reportdefault/AD/A/06/serialnumberreport_filter.jsp` (ไม่พบไฟล์บน 233)

#### download excel / grid config (`wfdownloadexcel` REPORTCODE=AD-A06-01)

- REPORTCODE: `AD-A06-01`
- REPORTNAME: `AD-A06-01`
- KEYVALUES: `materialcode,materialname,serialcode,serialstatus`
- HEADERCAPTION: `รหัสสินค้า,ชื่อสินค้า,Serialcode,สถานะ S/N`
- backup_reportname
: ` `

```sql
select materialcode,materialname,serialcode ,if(serialstatus=1,'อยู่ที่บริษัทเพื่อขาย',if(serialstatus=2,'อยู่ที่ลูกค้า',if(serialstatus=3,'กลับมารับการบริการ',if(serialstatus=4,'อยู่ที่สินค้าฝาก',if(serialstatus=5,'ยกเลิกการใช้งาน',if(serialstatus=6,'ระหว่างโอน',if(serialstatus=7,'โอนจากคลังไปร้านขายฝาก',if(serialstatus=8,'โอนจากร้านขายฝากไปคลัง','โอนจากร้านขายฝากไปขายฝาก')))))))) as serialstatus from serialnumberserialnumber order by materialcode
```

