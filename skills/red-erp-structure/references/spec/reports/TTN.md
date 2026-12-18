# รายงานกลุ่ม TTN

จากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18

> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)

## TTN-LC-01 — TTN-LC-01 รายงานรายละเอียดสัญญาเงินกู้

- เมนู: TTN-LC-01 รายงานรายละเอียดสัญญาเงินกู้
- ไฟล์ filter: `reportdefault/TTN/LC/01/filter_loan_contract.jsp` (ไม่พบไฟล์บน 233)

## TTN-LC-02 — TTN-LC-02 รายงานสรุปสัญญาเงินกู้

- เมนู: TTN-LC-02 รายงานสรุปสัญญาเงินกู้
- ไฟล์ filter: `reportdefault/TTN/LC/02/filter_loan_contract_summary.jsp` (ไม่พบไฟล์บน 233)

## TTN-MM-01 — TTN-MM-01 สรุปยอดรับสินค้าเข้าคลัง (Auto dealer)

- เมนู: TTN-MM-01 สรุปยอดรับสินค้าเข้าคลัง (Auto dealer)
- ไฟล์ filter: `reportdefault/TTN/MM/01/filter_gr_summary_mat.jsp`

#### `reportdefault/TTN/MM/01/TTN-MM-01.jrxml`

- parameters: `ExternalWhereClause` String = `" AND gr.txdate>='2025-01-01' and gr.txdate<='2025-12-31' "`; `filter_todate` String = `"31-12-2025"`; `filter_fromdate` String = `"01-01-2025"`; `sort_order1` String = `"matgroupcode"`; `sort_order2` String = `"matgroupcode"`; `report_code` String = `"MM-C01-1"`; `report_name` String = `"รายงานรายละเอียดใบสั่งซื้อ"`; `filter_txtype` String = `"%"`; `filter_status` String = `"%"`; `filter_department` String = `"%"`; `filter_matgroup` String = `"%"`; `filter_matsubgroup` String = `"%"`; `filter_supplier` String = `"%"`; `filter_matcode` String = `"%"`; `report_company` String; `report_by` String; `path_logo` String; `filter_movement_type` String; `filter_document_date` String; `filter_document_status` String; `filter_customer_group` String; `filter_customer` String; `filter_sales_group` String; `filter_salesperson` String; `filter_outlet` String; `filter_branch` String; `filter_storage_location` String; `filter_property` String; `filter_storagelocation_from` String; `filter_movementtype` String; `filter_documentcategory` String; `filter_materialtrade` String; `filter_deliveryplace_branch` String; `filter_materialgroup` String; `filter_refdocno` String; `filter_materialtype` String; `report_by` ; `report_by` 
- fields: serial, descript, txtype, txdate, txno, branchcode, branchname, materialtypecode, materialtypename, vendorcode, vendorname, movcode, movname, refdocno, status, remark, matgroupcode, matgroupname, storagelocationname, storagelocationcode, depcode, depname, materialcode, materialname, uomname, quantity, price, amount, discount_amount, vat_amount, netamount, netamount_before_vat, sort_field1, sort_field1code, sort_field2, sort_field2code
- variables (สูตรรวม/คำนวณ): `txno_count_txtype` DistinctCount = ``; `SUM_quantity_txno` Sum/Group = ``; `SUM_quantity_sort1` Sum/Group = ``; `SUM_quantity_total` Sum = ``; `SUM_amount_txno` Sum/Group = ``; `SUM_amount_sort1` Sum/Group = ``; `SUM_amount_total` Sum = ``; `txno_count_total` DistinctCount = ``; `SUM_discount_txno` Sum/Group = ``; `SUM_discount_sort1` Sum/Group = ``; `SUM_discount_total` Sum = ``; `SUM_vat_txno` Sum/Group = ``; `SUM_vat_sort1` Sum/Group = ``; `SUM_vat_total` Sum = ``; `SUM_netamount_txno` Sum/Group = ``; `SUM_netamount_sort1` Sum/Group = ``; `SUM_netamount_total` Sum = ``; `doc_count_sort2` DistinctCount/Group = ``; `doc_count_sort1` DistinctCount/Group = ``; `doc_count_total` DistinctCount = ``; `SUM_amount_sort2` Sum/Group = ``; `SUM_discount_sort2` Sum/Group = ``; `SUM_netamount_sort2` Sum/Group = ``; `SUM_quantity_sort2` Sum/Group = ``; `SUM_price_sort2` Sum/Group = ``; `SUM_vat_sort2` Sum/Group = ``; `SUM_price_total` Sum = ``; `SUM_price_sort1` Sum/Group = ``; `grandtotal`  = ``; `SUM_netamount_before_vat_sort1` Sum/Group = ``; `SUM_netamount_before_vat_total` Sum = ``; `SUM_netamount_before_vat_sort2` Sum/Group = ``

