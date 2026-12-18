# รายงานกลุ่ม report_ac

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## report_ac/chart_account/filter_chart_account.jsp — ผังบัญชี

- เมนู: ผังบัญชี
- ไฟล์ filter: `reportdefault/report_ac/chart_account/filter_chart_account.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/chart_account/filter_fi_statement_balance_draft.jsp — AC75 งบดุลแบบร่าง

- เมนู: AC75 งบดุลแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/chart_account/filter_fi_statement_balance_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/excel_goodIssuebetweenMonth/filter_goodIssuebetweenMonth.jsp — AC130 ยอดส่งสินค้าข้ามเดือน

- เมนู: AC130 ยอดส่งสินค้าข้ามเดือน
- ไฟล์ filter: `reportdefault/report_ac/excel_goodIssuebetweenMonth/filter_goodIssuebetweenMonth.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/excel_goodReceivebetweenMonth/filter_goodReceivebetweenMonth.jsp — AC131 ยอดรับสินค้าข้ามเดือน

- เมนู: AC131 ยอดรับสินค้าข้ามเดือน
- ไฟล์ filter: `reportdefault/report_ac/excel_goodReceivebetweenMonth/filter_goodReceivebetweenMonth.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/glaccount_incorrect/filter_glaccount_incorrect.jsp — รายการที่เลขบัญชีไม่ถูกต้อง

- เมนู: รายการที่เลขบัญชีไม่ถูกต้อง
- ไฟล์ filter: `reportdefault/report_ac/glaccount_incorrect/filter_glaccount_incorrect.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/glprocessformat/filter_glprocessformat.jsp — รายการผูกลงบัญชี

- เมนู: AC60 รายการผูกลงบัญชี
- ไฟล์ filter: `reportdefault/report_ac/glprocessformat/filter_glprocessformat.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_bankbook/filter_gltx_listing_bankbook.jsp — AC86 สมุดรายวันตามบัญชีธนาคาร

- เมนู: AC86 สมุดรายวันตามบัญชีธนาคาร
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_bankbook/filter_gltx_listing_bankbook.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_by_glaccount/filter_gltx_listing_by_glaccount.jsp — สมุดรายวัน เรียงตามเลขที่บัญชี

- เมนู: สมุดรายวัน เรียงตามเลขที่บัญชี
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_by_glaccount/filter_gltx_listing_by_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_by_postdate/filter_gltx_listing_by_postdate.jsp — สมุดรายวัน เรียงตามวันที่

- เมนู: รายงานบัญชีรายวัน
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_by_postdate/filter_gltx_listing_by_postdate.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_by_txno/filter_gltx_listing_by_txno.jsp — สมุดรายวัน เรียงเลขที่ใบสำคัญ

- เมนู: สมุดรายวัน เรียงเลขที่ใบสำคัญ
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_by_txno/filter_gltx_listing_by_txno.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_by_type/filter_gltx_listing_by_type.jsp — AC85 สมุดรายวันสรุปตามประเภทรายการ

- เมนู: AC85 สมุดรายวันสรุปตามประเภทรายการ
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_by_type/filter_gltx_listing_by_type.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_draft_new/filter_gltx_listing_draft_new.jsp — AC70_1 สมุดรายวันแบบร่าง แสดงเลขที่อ้างอิงฐาน

- เมนู: AC70_1 สมุดรายวันแบบร่าง แสดงเลขที่อ้างอิงฐาน
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_draft_new/filter_gltx_listing_draft_new.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_draft_no_revert/filter_gltx_listing_draft_no_revert.jsp — AC143 สมุดรายวันไม่รวมเอกสารยกเลิกแบบร่าง

- เมนู: AC143 สมุดรายวันไม่รวมเอกสารยกเลิกแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_draft_no_revert/filter_gltx_listing_draft_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_draft/filter_gltx_listing_draft.jsp — สมุดรายวันเเบบร่าง

- เมนู: AC70 สมุดรายวันแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_draft/filter_gltx_listing_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_no_revert_bankbook/filter_gltx_listing_no_revert_bankbook.jsp — AC149 สมุดรายวันไม่รวมเอกสารยกเลิกตามบัญชีธนาคาร

- เมนู: AC149 สมุดรายวันไม่รวมเอกสารยกเลิกตามบัญชีธนาคาร
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_no_revert_bankbook/filter_gltx_listing_no_revert_bankbook.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_no_revert_by_root_txno/filter_gltx_listing_no_revert_by_root_txno_draft.jsp — AC147 สมุดรายวันแบบร่างไม่รวมเอกสารยกเลิก

- เมนู: AC147 สมุดรายวันแบบร่างไม่รวมเอกสารยกเลิก
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_no_revert_by_root_txno/filter_gltx_listing_no_revert_by_root_txno_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_no_revert_by_root_txno/filter_gltx_listing_no_revert_by_root_txno.jsp — AC148 สมุดรายวันไม่รวมเอกสารยกเลิก

- เมนู: AC148 สมุดรายวันไม่รวมเอกสารยกเลิก
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_no_revert_by_root_txno/filter_gltx_listing_no_revert_by_root_txno.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_no_revert_by_type/filter_gltx_listing_no_revert_by_type.jsp — AC146 สมุดรายวันไม่รวมเอกสารยกเลิกสรุปตามประเภทเอกสาร

- เมนู: AC146 สมุดรายวันไม่รวมเอกสารยกเลิกสรุปตามประเภทเอกสาร
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_no_revert_by_type/filter_gltx_listing_no_revert_by_type.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_no_revert/filter_gltx_listing_no_revert.jsp — AC140 สมุดรายวันไม่รวมเอกสารยกเลิก

- เมนู: AC140 สมุดรายวันไม่รวมเอกสารยกเลิก
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_no_revert/filter_gltx_listing_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing_revert/filter_gltx_listing_revert.jsp — AC84 รายงานยกเลิกการบันทึกบัญชี

- เมนู: AC84 รายงานยกเลิกการบันทึกบัญชี
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing_revert/filter_gltx_listing_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_listing/filter_gltx_listing.jsp — สมุดรายวัน

- เมนู: AC80 สมุดรายวัน
- ไฟล์ filter: `reportdefault/report_ac/gltx_listing/filter_gltx_listing.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_manual_listing/filter_gltx_manual_listing.jsp — แก้ไขปรับปรุงรายการ

- เมนู: AC81 รายงานบันทึกบัญชีสร้างแบบ Manual
- ไฟล์ filter: `reportdefault/report_ac/gltx_manual_listing/filter_gltx_manual_listing.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_not_balanced/filter_gltx_not_balanced.jsp — ใบสำคัญที่ยอดไม่ดุลย์

- เมนู: AC82 ใบสำคัญที่ยอดไม่ดุลย์
- ไฟล์ filter: `reportdefault/report_ac/gltx_not_balanced/filter_gltx_not_balanced.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_reconcile_accounting/ap_summary_glaccount/filter_ap_summary_glaccount.jsp — RCX02 ตรวจกระทบการลงบัญชี AP

- เมนู: RCX02 ตรวจกระทบการลงบัญชี AP
- ไฟล์ filter: `reportdefault/report_ac/gltx_reconcile_accounting/ap_summary_glaccount/filter_ap_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_reconcile_accounting/ar_summary_glaccount/filter_ar_summary_glaccount.jsp — RCX01 ตรวจกระทบการลงบัญชี AR

- เมนู: RCX01 ตรวจกระทบการลงบัญชี AR
- ไฟล์ filter: `reportdefault/report_ac/gltx_reconcile_accounting/ar_summary_glaccount/filter_ar_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/gltx_summary/filter_gltx_summary.jsp — สรุปยอดเคลื่อนไหว

- เมนู: สรุปยอดเคลื่อนไหว
- ไฟล์ filter: `reportdefault/report_ac/gltx_summary/filter_gltx_summary.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/input_tax/filter_input_tax_gltx.jsp — AC1B รายงานตรวจภาษีซื้อ

- เมนู: AC1B รายงานตรวจภาษีซื้อ
- ไฟล์ filter: `reportdefault/report_ac/input_tax/filter_input_tax_gltx.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/input_tax/filter_input_tax_listing.jsp — AC14 รายงานภาษีซื้อ (ITX)

- เมนู: AC10 รายงานภาษีซื้อ (ITX)
- ไฟล์ filter: `reportdefault/report_ac/input_tax/filter_input_tax_listing.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/input_tax/filter_input_tax_summary.jsp — AC15 สรุปรายงานภาษีซื้อ (ITX)

- เมนู: AC11 สรุปรายงานภาษีซื้อ (ITX)
- ไฟล์ filter: `reportdefault/report_ac/input_tax/filter_input_tax_summary.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/input_tax/filter_input_tax.jsp — รายงานภาษีซื้อ

- เมนู: AC10 ภาษีซื้อ
- ไฟล์ filter: `reportdefault/report_ac/input_tax/filter_input_tax.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_all_dep/filter_ledger_all_dep.jsp — รายการบัญชีแยกประเภทแบบรวมแผนก

- เมนู: บัญชีแยกประเภทแบบรวมแผนก
- ไฟล์ filter: `reportdefault/report_ac/ledger_all_dep/filter_ledger_all_dep.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_by_glaccountgroup/filter_ledger_by_glaccountgroup.jsp — รายงานรายละเอียดประกอบ

- เมนู: AC113 รายงานรายละเอียดประกอบ
- ไฟล์ filter: `reportdefault/report_ac/ledger_by_glaccountgroup/filter_ledger_by_glaccountgroup.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_draft_no_revert/filter_ledger_draft_no_revert.jsp — AC144 สรุปยอดเคลื่อนไหวบัญชีแยกประเภทไม่รวมเอกสารยกเลิกแบบร่าง

- เมนู: AC144 บัญชีแยกประเภทไม่รวมเอกสารยกเลิกแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/ledger_draft_no_revert/filter_ledger_draft_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_draft/filter_ledger_draft.jsp — บัญชีแยกประเภทแบบร่าง

- เมนู: AC72 บัญชีแยกประเภทแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/ledger_draft/filter_ledger_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_no_revert_detail/filter_ledger_no_revert_detail_new.jsp — AC77 รายละเอียดประกอบงบ

- เมนู: AC112 รายละเอียดประกอบงบ
- ไฟล์ filter: `reportdefault/report_ac/ledger_no_revert_detail/filter_ledger_no_revert_detail_new.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger_no_revert/filter_ledger_no_revert.jsp — AC141 สรุปยอดเคลื่อนไหวบัญชีแยกประเภทไม่รวมเอกสารยกเลิกแบบปกติ

- เมนู: AC141 บัญชีแยกประเภทไม่รวมเอกสารยกเลิกแบบปกติ
- ไฟล์ filter: `reportdefault/report_ac/ledger_no_revert/filter_ledger_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/ledger/filter_ledger.jsp — รายงานบัญชีแยกประเภท

- เมนู: AC90 บัญชีแยกประเภทแบบปกติ
- ไฟล์ filter: `reportdefault/report_ac/ledger/filter_ledger.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/material_glaccount/filter_material_glaccount.jsp — AC62 การบันทึกบัญชีตามรายการสินค้า

- เมนู: AC62 การบันทึกบัญชีตามรายการสินค้า
- ไฟล์ filter: `reportdefault/report_ac/material_glaccount/filter_material_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/materialgroup_glaccount/filter_materialgroup_glaccount.jsp — AC61 การบันทึกบัญชีตามกลุ่มสินค้า

- เมนู: AC61 การบันทึกบัญชีตามกลุ่มสินค้า
- ไฟล์ filter: `reportdefault/report_ac/materialgroup_glaccount/filter_materialgroup_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## F-OTX-01 — F-OTX-01G รายงานภาษีขาย (ฉบับร่าง)

- เมนู: F-OTX-01G รายงานภาษีขาย (ฉบับร่าง)
- ไฟล์ filter: `reportdefault/report_ac/output_tax/filter_output_tax_detail.jsp` (ไม่พบไฟล์บน 233)

## report_ac/output_tax/filter_output_tax_gltx.jsp — AC1A รายงานตรวจภาษีขาย

- เมนู: AC1A รายงานตรวจภาษีขาย
- ไฟล์ filter: `reportdefault/report_ac/output_tax/filter_output_tax_gltx.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/output_tax/filter_output_tax_listing.jsp — AC12 รายละเอียดใบกำกับภาษี

- เมนู: AC12 รายละเอียดใบกำกับภาษี
- ไฟล์ filter: `reportdefault/report_ac/output_tax/filter_output_tax_listing.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/output_tax/filter_output_tax_summary.jsp — AC13 สรุปรายงานภาษีขาย (OTX)

- เมนู: AC13 สรุปรายงานภาษี
- ไฟล์ filter: `reportdefault/report_ac/output_tax/filter_output_tax_summary.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/output_tax/filter_output_tax.jsp — รายงานภาษีขาย

- เมนู: AC11 ภาษีขาย
- ไฟล์ filter: `reportdefault/report_ac/output_tax/filter_output_tax.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/settlement_rv/filter_settlement_rv.jsp — AC25 Settlement-RV

- เมนู: AC25 Settlement-RV
- ไฟล์ filter: `reportdefault/report_ac/settlement_rv/filter_settlement_rv.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/special_ledger_detail/filter_special_ledger_detail.jsp — รายการบัญชีแยกประเภทย่อยแบบแจกแจง

- เมนู: AC91 บัญชีแยกประเภทย่อย
- ไฟล์ filter: `reportdefault/report_ac/special_ledger_detail/filter_special_ledger_detail.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/special_ledger_summary/filter_special_ledger_summary.jsp — รายงานบัญชีแยกประเภทย่อย

- เมนู: AC91 รายงานบัญชีแยกประเภทย่อย
- ไฟล์ filter: `reportdefault/report_ac/special_ledger_summary/filter_special_ledger_summary.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/special_ledger/filter_special_ledger_detail.jsp — รายงานบัญชีรายตัวพิเศษ

- เมนู: รายงานบัญชีรายตัวพิเศษ
- ไฟล์ filter: `reportdefault/report_ac/special_ledger/filter_special_ledger_detail.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/summary_glaccount/gi_summary_glaccount/filter_gi_summary_glaccount.jsp — RGI400 ใบเบิกสินค้าออกจากคลัง แบบเเสดง GL

- เมนู: RGI400 ใบเบิกสินค้าออกจากคลัง แบบเเสดง GL
- ไฟล์ filter: `reportdefault/report_ac/summary_glaccount/gi_summary_glaccount/filter_gi_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/summary_glaccount/gr_summary_glaccount/filter_gr_summary_glaccount.jsp — RGR400 ใบรับสินค้าเข้าคลัง แบบเเสดง GL

- เมนู: RGR400 ใบรับสินค้าเข้าคลัง แบบเเสดง GL
- ไฟล์ filter: `reportdefault/report_ac/summary_glaccount/gr_summary_glaccount/filter_gr_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/summary_glaccount/prc_summary_glaccount/filter_prc_summary_glaccount.jsp — RPC400 ใบปรับปรุงมูลค่าสินค้า แบบเเสดง GL

- เมนู: RPC400 ใบปรับปรุงมูลค่าสินค้า แบบเเสดง GL
- ไฟล์ filter: `reportdefault/report_ac/summary_glaccount/prc_summary_glaccount/filter_prc_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/summary_glaccount/ptx_summary_glaccount/filter_ptx_summary_glaccount.jsp — RPTX400 ใบกำกับภาษีซื้อ แบบเเสดง GL

- เมนู: RPTX400 ใบกำกับภาษีซื้อ แบบเเสดง GL
- ไฟล์ filter: `reportdefault/report_ac/summary_glaccount/ptx_summary_glaccount/filter_ptx_summary_glaccount.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_12m/filter_trial_balance_12m.jsp — งบทดลองแยก 12 เดือน

- เมนู: AC102 งบทดลองแยก 12 เดือน
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_12m/filter_trial_balance_12m.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_3m/filter_trial_balance_3m.jsp — งบทดลองแยก 3 เดือน

- เมนู: AC101 งบทดลองแยก 3 เดือน
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_3m/filter_trial_balance_3m.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_all_dep/filter_trial_balance_all_dep.jsp — งบทดลองรวมแผนก แบบเต็ม

- เมนู: งบทดลองรวมแผนก แบบเต็ม
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_all_dep/filter_trial_balance_all_dep.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_draft_no_revert/filter_trial_balance_draft_no_revert.jsp — AC145 สรุปยอดเคลื่อนไหวงบทดลองไม่รวมเอกสารยกเลิกแบบร่าง

- เมนู: AC145 งบทดลองไม่รวมเอกสารยกเลิกแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_draft_no_revert/filter_trial_balance_draft_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_draft/filter_trial_balance_draft.jsp — งบทดลองแบบร่าง

- เมนู: AC73 งบทดลองแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_draft/filter_trial_balance_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_no_revert/filter_trial_balance_no_revert.jsp — AC142 สรุปยอดเคลื่อนไหวงบทดลองไม่รวมเอกสารยกเลิกแบบเต็ม

- เมนู: AC142 งบทดลองไม่รวมเอกสารยกเลิกแบบเต็ม
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_no_revert/filter_trial_balance_no_revert.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_short_all_dep/filter_trial_balance_short_all_dep.jsp — งบทดลองรวมแผนก แบบย่อ

- เมนู: งบทดลองรวมแผนก แบบย่อ
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_short_all_dep/filter_trial_balance_short_all_dep.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance_short/filter_trial_balance_short.jsp — งบทดลองแบบย่อ BAL

- เมนู: AC103 งบทดลองแบบย่อ BAL
- ไฟล์ filter: `reportdefault/report_ac/trial_balance_short/filter_trial_balance_short.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/trial_balance/filter_trial_balance.jsp — รายงานงบทดลอง

- เมนู: AC100 งบทดลองแบบเต็ม
- ไฟล์ filter: `reportdefault/report_ac/trial_balance/filter_trial_balance.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/witholdingtax/filter_witholdingtax_gltx.jsp — AC1C รายงานตรวจภาษีหักณ.ที่จ่าย ภงด.3

- เมนู: AC1C รายงานตรวจภาษีหักณ.ที่จ่าย ภงด.3
- ไฟล์ filter: `reportdefault/report_ac/witholdingtax/filter_witholdingtax_gltx.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/witholdingtax/filter_witholdingtax53_gltx.jsp — AC1D รายงานตรวจภาษีหักณ.ที่จ่าย ภงด.53

- เมนู: AC1D รายงานตรวจภาษีหักณ.ที่จ่าย ภงด.53
- ไฟล์ filter: `reportdefault/report_ac/witholdingtax/filter_witholdingtax53_gltx.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/working_paper_periodic/filter_working_paper_periodic_draft.jsp — AC74 กระดาษทำการบัญชีแบบร่าง

- เมนู: AC74 กระดาษทำการบัญชีแบบร่าง
- ไฟล์ filter: `reportdefault/report_ac/working_paper_periodic/filter_working_paper_periodic_draft.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/working_paper_periodic/filter_working_paper_periodic.jsp — กระดาษทำการบัญชีแบบ Periodic

- เมนู: AC110 กระดาษทำการบัญชี
- ไฟล์ filter: `reportdefault/report_ac/working_paper_periodic/filter_working_paper_periodic.jsp` (ไม่พบไฟล์บน 233)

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

## report_ac/working_paper_perpetual/filter_working_paper_perpetual.jsp — กระดาษทำการบัญชีแบบ Perpetual

- เมนู: กระดาษทำการบัญชีแบบ Perpetual
- ไฟล์ filter: `reportdefault/report_ac/working_paper_perpetual/filter_working_paper_perpetual.jsp` (ไม่พบไฟล์บน 233)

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

