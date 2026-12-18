# เมนูรายงานมาตรฐาน (role 5 Super_all_report_for_admin)

ที่มา: ตาราง `usermenu` (red2) แปลงเป็นต้นไม้ตาม `groupid` ด้วย `scripts/menu_tree.pl`. role 5 = ชุดรายงานมาตรฐาน namespace `standard` + กลุ่มรายงานเฉพาะลูกค้า; ดูรายงานครบทุกตัวที่ reports-catalog.md

รูปแบบ: **กลุ่ม** wt=<worktype> และรายการลูกพร้อม path (ตัดยาว 110 ตัวอักษร)

  - MM35 Product Available  `/jsp/wfgui3/customizeinterface/customize1/online/createdata.jsp?reportCode=N-ERP21&createtemp=napp_stock_overa`
  - POSG306 รายงานภาษีซื้อ wt=report  `/reportdefault/POSG/306/filter_posib_pur100.jsp?reportType=B&reportCode=POSG306&reportName=รายงานภาษีซื้อ
`
  - POSBU-01 แบบฟอร์มเอกสารรับซื้อคืน  `/form/posinbounddelivery/posib_ggw_gold_old2_all/filter_pos_inbound.jsp?reportType=POSBU&reportCode=POSBU-01&r`
  - POBG-01 แบบฟอร์มต้นฉบับใบกำกับภาษีอย่างย่อ  `/form/posoutbounddelivery/posob_ggw_gold_all/filter_pos_outbound.jsp?reportType=POBG&reportCode=F-POBG-01&repo`
  - POSIV-07 แบบฟอร์มต้นฉบับใบกำกับภาษี/ใบเสร็จรับเงิน  `/form/posoutbounddelivery/posob_ggw_noserial_full_all_report/filter_pos_outbound.jsp?reportType=POBG&reportCod`
  - POSIV-08 แบบฟอร์มสำเนาใบกำกับภาษี/ใบเสร็จรับเงิน  `/form/posoutbounddelivery/posob_ggw_noserial_full_all_report/filter_pos_outbound_copy.jsp?reportType=POBG&repo`
  - POSIB-01 แบบฟอร์มสัญญาขายฝาก (new)  `/form/posinbounddelivery/posib_ggw_gold_con_new01/filter_pos_inbound.jsp?reportType=POSIB&reportCode=POSIB-01&`
  - POSIB5-IV แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ไถ่ถอน)  `/form/posoutbounddelivery/posob_ggw_gold_decrease/filter_pos_outbound.jsp?reportType=POSIB&reportCode=POSIB5-I`
  - F-POSIBU-IV-2 แบบฟอร์มใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ  `/form/posoutbounddelivery/posob_ggw_gold_get_interest/filter_pos_outbound_iv2.jsp?reportType=POSIB&reportCode=`
  - POSIBU-IV แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ค่าตอบแท  `/form/posoutbounddelivery/posob_ggw_gold_get_interest/filter_pos_outbound.jsp?reportType=POSIB&reportCode=POSI`
  - POSG711 แบบฟอร์มต้นฉบับใบกำกับภาษีเต็มรูปแบบ (ทอง) A5 wt=report  `/reportdefault/POSG/711/filter_pos_outbound.jsp?reportType=B&reportCode=POSG711&reportName=แบบฟอร์มต้นฉบับใบกำ`
  - POSG712 แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ (ทอง) A5 wt=report  `/reportdefault/POSG/712/filter_pos_outbound.jsp?reportType=B&reportCode=POSG712&reportName=แบบฟอร์มสำเนาใบกำกั`
  - PC-B01-0 สรุปใบขอซื้อ wt=report  `/reportdefault/PC/B/01/0/filter_pr_summary_1.jsp?reportCode=PC-B01-0&reportName=สรุปใบขอซื้อ
`
  - PC-B02-0 สรุปใบสั่งซื้อ wt=report  `/reportdefault/PC/B/02/0/filter_po_summary.jsp?reportCode=PC-B02-0&reportName=สรุปใบสั่งซื้อ
`
  - PC-B03-0 สรุปใบรับสินค้า wt=report  `/reportdefault/PC/B/03/0/filter_inbound_summary.jsp?reportCode=PC-B03-0&reportName=สรุปใบรับสินค้า
`
  - PC-B04-0 สรุปใบส่งคืนสินค้า wt=report  `/reportdefault/PC/B/04/0/filter_inbound5_summary.jsp?reportCode=PC-B04-0&reportName=สรุปใบส่งคืนสินค้า
`
  - SD-B01-0 สรุปใบสั่งขาย wt=report  `/reportdefault/SD/B/01/0/filter_so_summary.jsp?reportCode=SD-B01-0&reportName=สรุปใบสั่งขาย
`
  - SD-B02-0 สรุปใบส่งสินค้า wt=report  `/reportdefault/SD/B/02/0/filter_outbound_summary.jsp?reportCode=SD-B02-0&reportName=สรุปใบส่งสินค้า
`
  - SD-B03-0 สรุปใบรับคืนสินค้า wt=report  `/reportdefault/SD/B/03/0/filter_outbound5_summary.jsp?reportCode=SD-B03-0&reportName=สรุปใบรับคืนสินค้า
`
  - MM-B01-0 สรุปรับสินค้าเข้าคลัง wt=report  `/reportdefault/MM/B/01/0/filter_gr_summary.jsp?reportType=G&reportCode=MM-B01-0&reportName=สรุปรับสินค้าเข้าคล`
  - MM-B02-0 สรุปเบิกสินค้าออกจากคลัง wt=report  `/reportdefault/MM/B/02/0/filter_gi_summary.jsp?reportType=G&reportCode=MM-B02-0&reportName=สรุปเบิกสินค้าออกจา`
  - MM-B03-0 สรุปขอโอนย้ายสินค้า wt=report  `/reportdefault/MM/B/03/0/filter_transferstockrequest_summary.jsp?reportType=G&reportCode=MM-B03-0&reportName=ส`
  - MM-B04-0 สรุปโอนย้ายสินค้า wt=report  `/reportdefault/MM/B/04/0/filter_transferstock_summary.jsp?reportType=G&reportCode=MM-B04-0&reportName=สรุปโอนย`
  - MM-B05-0 สรุปใบปรับปรุงจำนวนสินค้า wt=report  `/reportdefault/MM/B/05/0/filter_adjuststock_summary.jsp?reportType=G&reportCode=MM-B05-0&reportName=สรุปใบปรับ`
  - MM-B06-0 สรุปใบปรับปรุงมูลค่าสินค้า wt=report  `/reportdefault/MM/B/06/0/filter_pricechange_summary.jsp?reportType=A&reportCode=MM-B06-0&reportName=สรุปใบปรับ`
  - MM-D01-0 Inventory Status wt=report  `/reportdefault/MM/D/01/0/filter_inventory_status_V2.jsp?reportCode=MM-D01-0&reportName=Inventory Status
`
  - MM-G01-0 ต้นทุนสินค้าคงคลัง wt=report  `/reportdefault/MM/G/01/0/filter_inventory_status_V2_new.jsp?reportCode=MM-G01-0&reportName=ต้นทุนสินค้าคงคลัง
`
  - **Report And Export** wt=report  `
`
    - NAP-A01-0 Report N-APP wt=report  `/jsp/wfgui3/customizeinterface/customize1/online/mainpage_api.jsp
`
  - G-POSOB-20-C แบบฟอร์มสำเนาใบกำกับภาษีอย่างย่อ wt=report  `/reportdefault/POSR/reprint/filter_reprint_posob_20_c.jsp?reportCode=G-POSOB-20-C&reportName=แบบฟอร์มสำเนาใบกำ`
  - G-CPOSOB-IV-01-C แบบฟอร์มสำเนาใบกำกับภาษีเต็มรูปแบบ wt=report  `/reportdefault/POSR/reprint/filter_reprint_cposob-iv_01_c.jsp?reportCode=G-CPOSOB-IV-01-C&reportName=แบบฟอร์มส`
  - G-POSOB-16 แบบฟอร์ม Void wt=report  `/reportdefault/POSR/reprint/filter_reprint_posob_16.jsp?reportCode=G-POSOB-16&reportName=แบบฟอร์ม Void
`
  - E-OB5-01 ใบรับคืนสินค้า wt=report  `/reportdefault/POSR/reprint/filter_reprint_e_ob5_01.jsp?reportCode=E-OB5-01&reportName=ใบรับคืนสินค้า
`
  - E-OB5-02 ใบรับคืนสินค้า แบบแสดง Serial wt=report  `/reportdefault/POSR/reprint/filter_reprint_e_ob5_02.jsp?reportCode=E-OB5-02&reportName=ใบรับคืนสินค้า แบบแสดง `
  - **รายงานการจำหน่ายรถ** wt=report  `
`
    - CRMA10 รายงานสรุปการจองรถ wt=report  `/reportdefault/CRMA/A/10/filter_pos_summary_outlet.jsp?reportCode=CRMA10&reportName=รายงานสรุปการจองรถ
`
    - CRMA11 รายงานสรุุปยอดจอง - ขาย wt=report  `/reportdefault/CRMA/A/11/filter_pos_summary_outlet.jsp?reportCode=CRMA11&reportName=รายงานสรุุปยอดจอง - ขาย
`
    - CRMA12 รายงานสรุปยอดค้างจอง (จองแล้วยังไม่มารับรถ) wt=report  `/reportdefault/CRMA/A/12/filter_pos_summary_outlet.jsp?reportCode=CRMA12&reportName=รายงานสรุปยอดค้างจอง (ยังไ`
    - CRMA13 รายงานสรุปยอดจำหน่ายรถ wt=report  `/reportdefault/CRMA/A/13/filter_pos_summary_outlet.jsp?reportCode=CRMA13&reportName=รายงานสรุปยอดจำหน่ายรถ
`
  - **รายงาน CRM** wt=report  `
`
    - CRMG10 รายงานรายชื่อโอกาสขาย (Lead) wt=report  `/reportdefault/CRMG/G/10/filter_pos_summary_outlet.jsp?reportCode=CRMG10&reportName=รายงานรายชื่อโอกาสขาย (Lea`
    - CRMG11 รายงานสรุปรายชื่อโอกาสขายแยกตามสถานะ wt=report  `/reportdefault/CRMG/G/11/filter_pos_summary_outlet.jsp?reportCode=CRMG11&reportName=รายงานสรุปรายชื่อโอกาสขายแ`
    - CRMG12 รายงานสรุปจำนวนโอกาสขาย wt=report  `/reportdefault/CRMG/G/12/filter_pos_summary_outlet.jsp?reportCode=CRMG12&reportName=รายงานสรุปจำนวนโอกาสขาย  
`
    - CRMG13 รายงานการติดต่อประจำวันและการนัดหมาย wt=report  `/reportdefault/CRMG/G/13/filter_pos_summary_outlet.jsp?reportCode=CRMG13&reportName=รายงานการติดต่อประจำวันและ`
    - CRMG14 รายงานสรุปจำนวนโอกาสขาย wt=report  `/reportdefault/CRMG/G/14/filter_pos_summary_outlet.jsp?reportCode=CRMG14&reportName=รายงานสรุปจำนวนโอกาสขาย
`
  - **รายงานการขาย** wt=report  `
`
    - CRMG20 รายงานต้นทุน OB wt=report  `/reportdefault/CRMG/G/20/filter_outbound_listing.jsp?reportCode=CRMG20&reportName=รายงานต้นทุน OB
`
    - CRMG21 สรุปรายงานต้นทุน OB wt=report  `/reportdefault/CRMG/G/21/filter_outbound.jsp?reportCode=CRMG21&reportName=สรุปรายงานต้นทุน OB
`
    - CRMG22 รายงานยกเลิกการจอง wt=report  `/reportdefault/CRMG/G/22/filter_pos_summary_outlet.jsp?reportCode=CRMG22&reportName=รายงานยกเลิกการจอง
`
    - CRMG23 รายงานใบเสนอราคา wt=report  `/reportdefault/CRMG/G/23/filter_pos_summary_outlet.jsp?reportCode=CRMG23&reportName=รายงานใบเสนอราคา
`
  - **รายงาน TradeX** wt=report  `
`
    - TDX-CR-01 Customer Portfolio wt=report  `/reportdefault/TDX/CR/01/filter_customer_portfolio.jsp?reportType=G&reportCode=TDX-CR-01&reportName=Customer P`
    - TDX-CR-02 Company Portfolio wt=report  `/reportdefault/TDX/CR/02/filter_company_portfolio.jsp?reportType=G&reportCode=TDX-CR-02&reportName=Company Por`
    - TDX-CR-03 รายงาน template upload PO/AP  `/reportdefault/TDX/CR/03/filter_template_po_ar.jsp?reportType=PO&reportCode=TDX-CR-03&reportName=รายงาน templa`
    - TDX-CR-04 รายงาน template upload SO/AR  `/reportdefault/TDX/CR/04/filter_template_so_ap.jsp?reportType=SO&reportCode=TDX-CR-04&reportName=รายงาน templa`
    - TDX-CM-03 Goldpaid wt=report  `/reportdefault/TDX/CM/03/filter_goldpaid.jsp?reportType=G&reportCode=TDX-CM-03&reportName=Goldpaid &sort1=txty`
    - TDX-CM-04 Gold Available wt=report  `/reportdefault/TDX/CM/04/filter_gold_available.jsp?reportType=G&reportCode=TDX-CM-04&reportName=Gold Available`
    - TDX-RV-01 รายการรับชำระเงิน wt=report  `/reportdefault/TDX/RV/01/filter_rv_listing.jsp?reportCode=TDX-RV-01&reportName=รายการรับเงินชำระค่าทอง
`
    - TDX-RV-02 รายการรับเงิน Netting  `/reportdefault/TDX/RV/02/filter_rv_listing.jsp?reportCode=TDX-RV-02&reportName=รายการรับเงิน Netting
`
    - TDX-RV-03 รายการลูกหนี้  Netting ค้างชำระ  `/reportdefault/TDX/RV/03/filter_rv_listing.jsp?reportCode=TDX-RV-03&reportName=รายการลูกหนี้  Netting ค้างชำระ`
    - TDX-PV-01 รายงานจ่ายเงินค่าทอง wt=report  `/reportdefault/TDX/PV/01/filter_pv_listing.jsp?reportCode=TDX-PV-01&reportName=รายงานจ่ายเงินค่าทอง
`
    - TDX-PV-02 รายงานจ่ายเงิน Netting  `/reportdefault/TDX/PV/02/filter_pv_listing.jsp?reportCode=TDX-PV-02&reportName=รายงานจ่ายเงิน Netting
`
    - TDX-CL-01 รายงานฝากถอนทองประกัน (Gold Deposit) wt=report  `/reportdefault/TDX/CL/01/filter_ar_deposit_gold.jsp?reportType=G&reportCode=TDX-CL-01&reportName=รายงานฝากถอนท`
    - TDX-CL-02 รายงานฝากถอนเงินหลักประกัน wt=report  `/reportdefault/TDX/CL/02/filter_ar_deposit.jsp?reportCode=TDX-CL-02&reportName=รายงานฝากถอนเงินหลักประกัน
`
    - TDX-AR-01 รายงานลูกหนี้ over due wt=report  `/reportdefault/TDX/AR/01/filter_ar_subledger_overdue.jsp?reportCode=TDX-AR-01&reportName=รายงานลูกหนี้ over du`
    - TDX-AR-02 รายงานลูกหนี้ตามกำหนดชำระ  `/reportdefault/TDX/AR/02/filter_debtors_due_for_payment.jsp?reportType=G&reportCode=TDX-AR-02&reportName=รายงา`
    - TDX-AR-03 รายละเอียดลูกหนี้คงค้าง  `/reportdefault/TDX/AR/03/filter_ar_subledger_overdue.jsp?reportType=G&reportCode=TDX-AR-03&reportName=รายละเอี`
    - TDX-AP-01 รายงานเจ้าหนี้ over due wt=report  `/reportdefault/TDX/AP/01/filter_ap_subledger_overdue.jsp?reportCode=TDX-AP-01&reportName=รายงานเจ้าหนี้ over d`
    - TDX-AP-02 รายงานเจ้าหนี้ตามกำหนดชำระ  `/reportdefault/TDX/AP/02/filter_creditor_due_for_payment.jsp?reportType=G&reportCode=TDX-AP-02&reportName=รายง`
    - TDX-AP-03 รายละเอียดเจ้าหนี้คงค้าง  `/reportdefault/TDX/AP/03/filter_ap_subledger_overdue.jsp?reportType=G&reportCode=TDX-AP-03&reportName=รายละเอี`
    - TDX-TC-01 Trading Report wt=report  `/reportdefault/TDX/TC/01/filter_trading_report_new.jsp?reportType=G&reportCode=TDX-TC-01&reportName=Trading Re`
    - TDX-TC-02 Report account status wt=report  `/reportdefault/TDX/TC/02/filter_account_status.jsp?reportType=G&reportCode=TDX-TC-02&reportName=Report account`
    - TDX-TC-04 Report Gold Withdraw wt=report  `/reportdefault/TDX/TC/04/filter_gold_withdraw.jsp?reportCode=TDX-TC-04&reportName=Report Gold Withdraw
`
    - TDX-TC-05 Netting Report wt=report  `/reportdefault/TDX/TC/05/filter_netting_report.jsp?reportCode=TDX-TC-05&reportName=Netting Report
`
    - TDX-TC-06 Sell Stock wt=report  `/reportdefault/TDX/TC/06/filter_sellstock.jsp?reportType=G&reportCode=TDX-TC-06&reportName=Sell Stock
`
    - TDX-TC-07 Customer Free Margin Report wt=report  `/reportdefault/TDX/TC/07/filter_customer.jsp?reportCode=TDX-TC-07&reportName=Customer Free Margin Report
`
    - TDX-TC-08 Report KYC status wt=report  `/reportdefault/TDX/TC/08/filter_kyc_status.jsp?reportType=G&reportCode=TDX-TC-08&reportName=Report KYC status
`
    - TDX-CM-01 วงเงินพิเศษ wt=report  `/reportdefault/TDX/CM/01/filter_credit_temporary_buy_cmgs.jsp?reportType=G&reportCode=TDX-CM-01&reportName=วงเ`
    - TDX-CM-02 วงเงินชั่วคราว wt=report  `/reportdefault/TDX/CM/02/filter_credit_temporary_buy.jsp?reportType=G&reportCode=TDX-CM-02&reportName=วงเงินชั`
    - TDX-MM-01 รายงานคลัง Gold trade wt=report  `/reportdefault/TDX/MM/01/filter_gr_listing.jsp?reportType=G&reportCode=TDX-MM-01&reportName=รายงานคลัง Gold tr`
    - TDX-MM-02 กระทบยอดคลังสินค้า และ wallet wt=report  `/reportdefault/TDX/MM/02/filter_inventory_status_wallet.jsp?reportType=G&reportCode=TDX-MM-02&reportName=กระทบ`
    - TDX-MM-03 กระทบยอดคลังสินค้า และ wallet wt=report  `/reportdefault/TDX/MM/03/filter_inventory_status_wallet.jsp?reportType=G&reportCode=TDX-MM-03&reportName=กระทบ`
    - TDX-MM-04 กระทบยอดคลังสินค้า และ wallet wt=report  `/reportdefault/TDX/MM/04/filter_inventory_status_wallet.jsp?reportType=G&reportCode=TDX-MM-04&reportName=กระทบ`
    - TDX-IB-01 รายงานลูกค้าส่งมอบทอง ( Trade )  `/reportdefault/TDX/IB/01/filter_ib_listing.jsp?reportCode=TDX-IB-01&reportName=รายงานลูกค้าส่งมอบทอง ( Trade )`
    - TDX-OB-01 รายงานการส่งมอบทองคำ  `/reportdefault/TDX/OB/01/filter_ob_listing.jsp?reportCode=TDX-OB-01&reportName=รายงานการส่งมอบทองคำ
`
  - **รายงานคลัง** wt=report  `
`
    - NGG-MM-01 Inventory Stock (Photo) wt=report  `/reportdefault/NGG/MM/01/filter_inventory_status_ngg_photo.jsp?reportCode=NGG-MM-01
`
    - NGG-MM-02 Standcost Property wt=report  `/reportdefault/NGG/MM/02/filter_standardcost_proerty.jsp?reportCode=NGG-MM-02&reportName=รายงานStandcost_Prope`
    - NGG-MM-03 Inventory Lastmove Date wt=report  `/reportdefault/NGG/MM/03/filter_inventory_lastmove_date.jsp?reportCode=NGG-MM-03
`
  - **Admin** wt=report  `
`
    - NGG-AD-01 Print Barcode wt=report  `/reportdefault/NGG/AD/01/filter_barcode.jsp
`
    - NGG-AD-02 Download Material wt=report  `/reportdefault/NGG/AD/02/filter_download_material.jsp?reportsqlCode=NGG-AD-02
`
  - **Customize Report** wt=report  `
`
    - NGG-CR-01 รายละเอียดยอดขายตาม POS wt=report  `/reportdefault/NGG/CR/01/filter_pos_listing_B.jsp?reportType=B&reportCode=NGG-CR-01&reportName=รายละเอียดยอดขา`
    - NGG-CR-02 ARM ยังไม่reconcile wt=report  `/reportdefault/NGG/CR/02/filter_arm.jsp?reportCode=NGG-CR-02&reportName=ARM ยังไม่ reconcile
`
    - NGG-CR-03 รายละเอียดรายการรับเงิน wt=report  `/reportdefault/NGG/CR/03/filter_report_rv.jsp?reportCode=NGG-CR-03&reportName=รายละเอียดการรับเงิน
`
    - NGG-CR-04  ใบส่งสินค้า wt=report  `/reportdefault/NGG/CR/04/filter_outbound_listing.jsp?reportCode=NGG-CR-04&reportName=ใบส่งสินค้า
`
    - NGG-CR-05 ใบรับคืนสินค้า  wt=report  `/reportdefault/NGG/CR/05/filter_outbound5_listing.jsp?reportCode=NGG-CR-05&reportName=ใบรับคืนสินค้า
`
    - NGG-CR-06 รายงานราคาขายสินค้า wt=report  `/reportdefault/NGG/CR/06/filter_pricingcondition.jsp?reportType=G&reportCode=NGG-CR-06&reportName=รายงานราคาขา`
    - NGG-CR-07 การบันทึกบัญชีตามกลุ่มสินค้า wt=report  `/reportdefault/NGG/CR/07/filter_materialgroup_glaccount.jsp?reportType=G&reportCode=NGG-CR-07&reportName=การบั`
    - NGG-CR-08 รับสินค้าเข้าคลัง  `/reportdefault/NGG/CR/08/filter_gr_listing.jsp?reportType=G&reportCode=NGG-CR-08&reportName=รายงานรายละเอียดรา`
    - NGG-CR-09 เบิกสินค้าออกจากคลัง  `/reportdefault/NGG/CR/09/filter_gi_listing.jsp?reportType=G&reportCode=NGG-CR-09&reportName=รายงานรายละเอียดรา`
    - NGG-CR-10 POS Taxinvoice wt=report  `/reportdefault/NGG/CR/10/filter_postaxinvoice_listing.jsp?reportCode=NGG-CR-10&reportName=POS Taxinvoice
`
  - **รายงานคลัง** wt=report  `
`
    - NGT-MM-01 รายงานสินค้าและกลุ่มวัตถุดิบ wt=report  `/reportdefault/NGT/MM/01/filter_product_and_material.jsp?reportCode=NGT-MM-01&reportName=รายงานสินค้าและกลุ่มว`
  - **Portfolio** wt=report  `
`
    - GT01 Company Report wt=report  `/reportdefault/NGT/GT/01/filter_company_portfolio.jsp?reportType=B&reportCode=GT01&reportName=Company Report
`
    - GT02 Customer Report wt=report  `/reportdefault/NGT/GT/02/filter_customer_portfolio.jsp?reportType=B&reportCode=GT02&reportName=Customer Report`
  - **รายงานการเงินรับ** wt=report  `
`
    - GT10 รายการรับเงิน (Gold paid) wt=report  `/reportdefault/NGT/GT/10/filter_cash_receive.jsp?reportCode=GT10&reportName=รายการรับเงิน (Gold paid)&sort1=tx`
    - GT11 รายการฝาก Margin เงิน wt=report  `/reportdefault/NGT/GT/11/filter_cash_deposit.jsp?reportCode=GT11&reportName=รายการฝาก Margin เงิน&sort1=txtype`
    - GT12 AR Doc Aging Report wt=report  `/reportdefault/NGT/GT/12/filter_ar_aging_summary.jsp?reportCode=GT12
`
    - GT13 AR Doc Overdue Report wt=report  `/reportdefault/NGT/GT/13/filter_ar_overdue.jsp?reportCode=GT13
`
    - GT14 AR Doc Due Report wt=report  `/reportdefault/NGT/GT/14/filter_ar_due.jsp?reportCode=GT14
`
    - GT15 SO Doc Overdue Report wt=report  `/reportdefault/NGT/GT/15/filter_so_overdue.jsp?reportCode=GT15
`
  - **รายงานการเงินจ่าย** wt=report  `
`
    - GT20 รายการชำระเงิน (Gold paid) wt=report  `/reportdefault/NGT/GT/20/filter_cash_payment.jsp?reportCode=GT20&reportName=รายการชำระเงิน (Gold paid)&sort1=t`
    - GT21 รายการถอน Margin เงิน wt=report  `/reportdefault/NGT/GT/21/filter_cash_withdraw.jsp?reportCode=GT21&reportName=รายการถอน Margin เงิน&sort1=txtyp`
    - GT22 AP Doc Aging Report wt=report  `/reportdefault/NGT/GT/22/filter_ap_aging_summary.jsp?reportCode=GT22
`
    - GT23 AP Doc Overdue Report wt=report  `/reportdefault/NGT/GT/23/filter_ap_overdue.jsp?reportCode=GT23
`
    - GT24 AP Doc Due Report wt=report  `/reportdefault/NGT/GT/24/filter_ap_due.jsp?reportCode=GT24
`
    - GT25 PO Doc Overdue Report wt=report  `/reportdefault/NGT/GT/25/filter_po_overdue.jsp?reportCode=GT25
`
    - GT26 PO Doc Due Report wt=report  `/reportdefault/NGT/GT/26/filter_po_due.jsp?reportCode=GT26
`
  - **รายงานคลังสินค้า** wt=report  `
`
    - GT30 Goods Receive wt=report  `/reportdefault/NGT/GT/30/filter_goods_receive.jsp?reportCode=GT30
`
    - GT31 Goods Deposit wt=report  `/reportdefault/NGT/GT/31/filter_goods_deposit.jsp?reportCode=GT31
`
    - GT32 Goods Delivery wt=report  `/reportdefault/NGT/GT/32/filter_goods_delivery.jsp?reportCode=GT32
`
    - GT33 Goods Withdraw wt=report  `/reportdefault/NGT/GT/33/filter_goods_withdraw.jsp?reportCode=GT33
`
    - GT34 รายงานรับสินค้า ฝาก/ค้ำประกัน(GD) wt=report  `/reportdefault/NGT/GT/34/filter_gd_outstanding_detail.jsp?reportCode=GT34
`
  - **Customize Report** wt=report  `
`
    - GT40 Cashflow detail report wt=report  `/reportdefault/NGT/GT/40/filter_cashflow.jsp?reportCode=GT40
`
    - GT42 Net settlement report wt=report  `/reportdefault/NGT/GT/42/filter_net_settlement.jsp?reportCode=GT42
`
    - GT43 Account status report wt=report  `/reportdefault/NGT/GT/43/filter_account_status.jsp?reportCode=GT43
`
    - GT44 Overdue Report wt=report  `/reportdefault/NGT/GT/44/filter_overdue_customer.jsp?reportCode=GT44
`
    - GT46 Trading Report wt=report  `/reportdefault/NGT/GT/46/filter_po_so_trading.jsp?reportCode=GT46
`
    - GT47 Trade Result Order wt=report  `/reportdefault/NGT/GT/47/filter_finance_gold.jsp?reportCode=GT47
`
  - **Admin** wt=report  `-
`
    - CIE-AD-01 Print Barcode wt=report  `/reportdefault/CIE/AD/01/filter_barcode.jsp
`
    - CIE-AD-02 Download Material wt=report  `/reportdefault/CIE/AD/02/filter_download_material.jsp?reportsqlCode=CIE-AD-02
`
    - CIE-AD-03 Download Material wt=report  `/reportdefault/CIE/AD/03/filter_download_material.jsp?reportsqlCode=CIE-AD-03
`
  - **Customize Report** wt=report  `-
`
    - CIE-MM-01 รายงานสินค้าและวัตถุดิบ wt=report  `/reportdefault/CIE/MM/01/filter_product_and_material.jsp?reportCode=CIE-MM-01&reportName=รายงานสินค้าและวัตถุด`
  - **Admin** wt=report  `
`
    - HPT-AD-01 Print Barcode wt=report  `/reportdefault/HPT/AD/01/filter_barcode.jsp
`
    - HPT-AD-02 Download Material wt=report  `/reportdefault/HPT/AD/02/filter_download_material.jsp?reportsqlCode=HPT-AD-02
`
  - **รายงาน TTN** wt=report  `
`
    - TTN-LC-01 รายงานรายละเอียดสัญญาเงินกู้ wt=report  `/reportdefault/TTN/LC/01/filter_loan_contract.jsp?reportType=B&reportCode=TTN-LC-01&reportName=รายงานรายละเอีย`
    - TTN-MM-01 สรุปยอดรับสินค้าเข้าคลัง (Auto dealer) wt=report  `/reportdefault/TTN/MM/01/filter_gr_summary_mat.jsp?reportCode=TTN-MM-01&reportName=สรุปยอดรับสินค้าเข้าคลัง (A`
    - TTN-LC-02 รายงานสรุปสัญญาเงินกู้ wt=report  `/reportdefault/TTN/LC/02/filter_loan_contract_summary.jsp?reportType=B&reportCode=TTN-LC-02&reportName=รายงานส`
  - **รายงาน SUN** wt=report  `
`
    - SUN-LD-01 รายงานตรวจการติดตามต่อเนื่อง wt=report  `/reportdefault/SUN/LD/01/filter_pos_summary_outlet.jsp?reportCode=SUN-LD-01&reportName=รายงานตรวจการติดตามต่อเ`
    - SUN-LD-02  รายงานตรวจการติดตามต่อเนื่อง(รายละเอียด) wt=report  `/reportdefault/SUN/LD/02/filter_pos_summary_outlet_detail.jsp?reportCode=SUN-LD-02&reportName=รายงานตรวจการติด`
    - SUN-LD-03 รายงานการติดต่อประจำวัน wt=report  `/reportdefault/SUN/LD/03/filter_sun_contact_daily.jsp?reportCode=SUN-LD-03&reportName=รายงานการติดต่อประจำวัน
`
    - SUN-LD-04 รายงานสถานะลูกค้าประจำเดือน wt=report  `/reportdefault/SUN/LD/04/filter_sun_status_customer_monthly.jsp?reportCode=SUN-LD-04&reportName=รายงานสถานะลูก`
    - SUN-LD-05 รายงานสถานะการติดต่อ wt=report  `/reportdefault/SUN/LD/05/filter_sun_status_contact_activity.jsp?reportCode=SUN-LD-05&reportName=รายงานสถานะการ`
    - SUN-LD-06 ใบประวัติการติดตาม wt=report  `/reportdefault/SUN/LD/06/filter_sun_tracking_history.jsp?reportCode=SUN-LD-06&reportName=ใบประวัติการติดตาม
`
    - SUN-LD-07 Preparation Report wt=report  `/reportdefault/SUN/LD/07/filter_sun_preparation.jsp?reportCode=SUN-LD-07&reportName=Preparation Report
`
    - SUN-LD-08 รายงานการชำระเงินประจำเดือน wt=report  `/reportdefault/SUN/LD/08/filter_sun_receive_monthly.jsp?reportCode=SUN-LD-08&reportName=รายงานการชำระเงินประจำ`
    - SUN-LD-09 รายงานสถานะการแยกตามขั้นตอน wt=report  `/reportdefault/SUN/LD/09/filter_sun_status_step_monthly.jsp?reportCode=SUN-LD-09&reportName=รายงานสถานะการแยกต`
  - **รายงาน GGW** wt=report  `
`
    - GGW-LD-01 รายงานการติดต่อประจำวัน wt=report  `/reportdefault/GGW/LD/01/filter_contact_daily.jsp?reportCode=GGW-LD-01&reportName=รายงานการติดต่อประจำวัน
`
    - GGW-LD-02 รายชื่อลูกค้าตามผู้รับผิดชอบ wt=report  `/reportdefault/GGW/LD/02/filter_contact_daily_lead.jsp?reportCode=GGW-LD-02&reportName=รายชื่อลูกค้าตามผู้รับผ`
  - **รายงานคลัง** wt=report  `
`
    - MAL-MM-A01 รายงานสต็อคสินค้า (Photo) wt=report  `/reportdefault/MAL/MM/A/01/filter_inventory_status_V2.jsp?reportCode=MAL-MM-A01&reportName=รายงานสต็อคสินค้า (`
  - **รายงานขายฝาก** wt=report  `
`
    - MAE-IB-A01 แบบฟอร์มสัญญาขายฝาก (แม่ดำ) wt=report  `/reportdefault/MAE/IB/A/01/filter_pos_inbound.jsp?reportType=POSIB&reportCode=MAE-IB-A01&reportName=แบบฟอร์มสั`
  - AP307 รายงานค่าใช้จ่ายตามโครงการ  `/reportdefault/report_apar_project/apar_project_listing/filter_apar_project_listing.jsp?reportCode=AP307&repor`
  - AR309 รายงานตรวจสอบใบกำกับภาษีขายอ้างอิง  `/reportdefault/excel_salestaxinvoice/filter_salestaxinvoice_so.jsp?reportCode=AR309
`
  - customerinfo  `/jsp/taxinvoiceinfo/taxinvoiceinfo/taxinvoiceinfo/taxinvoiceinfo-controller.jsp?requestName=taxinvoiceinfo&cal`
- **รายงานการจัดซื้อ** wt=report  `
`
  - **Transaction Report** wt=report  `
`
    - ใบขอซื้อ wt=report  `/reportdefault/PC/A/01/0/filter_pr_listing.jsp
`
    - ใบสั่งซื้อ wt=report  `/reportdefault/PC/A/02/0/filter_po_listing.jsp
`
    - ใบรับสินค้า wt=report  `/reportdefault/PC/A/03/0/filter_inbound_listing.jsp
`
    - ใบส่งคืนสินค้า wt=report  `/reportdefault/PC/A/04/0/filter_inbound5_listing.jsp
`
  - **Analysis Report** wt=report  `
`
    - ใบสั่งซื้อค้างรับ wt=report  `/reportdefault/PC/D/01/0/filter_po_outstanding_detail.jsp
`
- **รายงานขาย** wt=report  `
`
  - **Transaction Report** wt=report  `
`
    - ใบสั่งขาย wt=report  `/reportdefault/SD/A/01/0/filter_so_listing.jsp
`
    - ใบส่งสินค้า wt=report  `/reportdefault/SD/A/02/0/filter_outbound_listing.jsp
`
    - ใบรับคืนสินค้า wt=report  `/reportdefault/SD/A/03/0/filter_outbound5_listing.jsp
`
  - **Analysis Report** wt=report  `
`
    - ราคาขายสินค้า wt=report  `/reportdefault/SD/D/01/0/filter_so_outstanding_detail.jsp
`
    - สรุปยอดขายไม่มีสต็อก wt=report  `/reportdefault/SD/C/03/0/filter_outbound_summary_mat_nonstock.jsp
`
    - ตรวจใบรับคืนสินค้า เทียบ STX wt=report  `/reportdefault/SD/D/03/0/check_ob5_stx.jsp
`
    - ใบสั่งขายค้างส่ง wt=report  `/reportdefault/SD/D/01/0/filter_so_outstanding_detail.jsp
`
    - ตรวจใบส่งสินค้าที่สต๊อคไม่เพียงพอ wt=report  `/reportdefault/SD/D/02/0/check_stock_ob.jsp
`
- **รายงานคลังสินค้า** wt=report  `
`
  - **Transaction Report** wt=report  `
`
    - ใบรับสินค้าเข้าคลัง wt=report  `/reportdefault/MM/A/01/0/filter_gr_listing.jsp?reportType=G&reportCode=MM-B01-0&reportName=รายงานรายละเอียดราย`
    - ใบเบิกสินค้าออกจากคลัง wt=report  `/reportdefault/MM/A/02/0/filter_gi_listing.jsp?reportType=G&reportCode=MM-B02-0&reportName=รายงานรายละเอียดราย`
    - ใบขอโอนย้ายสินค้า wt=report  `/reportdefault/MM/A/03/0/filter_transferstockrequest_listing.jsp?reportType=G&reportCode=MM-B03-0&reportName=ร`
    - ใบโอนย้ายสินค้า wt=report  `/reportdefault/MM/A/04/0/filter_transferstock_listing.jsp?reportType=G&reportCode=MM-B04-0&reportName=รายงานใบ`
    - ใบปรับปรุงจำนวนสินค้า wt=report  `/reportdefault/MM/A/05/0/filter_adjuststock_listing.jsp?reportType=G&reportCode=MM-B05-0&reportName=รายงานใบปร`
    - ใบปรับปรุงมูลค่าสินค้า wt=report  `/reportdefault/MM/A/06/0/filter_pricechange_listing.jsp?reportType=G&reportCode=MM-B06-0&reportName=รายงานใบปร`
    - ใบสั่งการแปรรูป wt=report  `/reportdefault/MM/A/07/0/filter_wip_listing.jsp?reportType=G&reportCode=MM-B07-0&reportName=ใบสั่งการแปรรูป
`
    - การผลิตสินค้า wt=report  `/reportdefault/MM/A/08/0/filter_wip_listing_cost.jsp?reportType=G&reportCode=MM-A08-0&reportName=รายงานการผลิต`
    - ใบสั่งการแปรรูปแสดงต้นทุน wt=report  `/reportdefault/MM/A/10/0/filter_wip_listing_variance.jsp?reportType=G&reportCode=MM-A10-0&reportName=รายงานใบส`
    - ใบตรวจนับstock wt=report  `/reportdefault/MM/I/09/0/filter_countstockdata.jsp?reportCode=MM-I09-0&reportName=สรุปผลการตรวจนับ STOCK
`
  - **ตรวจสอบข้อมูลสถานะสินค้า** wt=report  `
`
    - Product-finder wt=report  `/reportdefault/MM/J/01/0/filter_product_finder.jsp
`
    - Stock overview wt=report  `/reportdefault/MM/J/02/0/filter_stock_overview.jsp
`
    - Inventory Tracking wt=report  `/reportdefault/MM/J/03/0/filter_inventory_tracking.jsp
`
    - ต้นทุน wt=report  `/reportdefault/MM/J/04/0/filter_inventory_cost.jsp
`
    - สินค้าพร้อมใช้  product avalable wt=report  `/reportdefault/MM/J/05/0/filter_product_available.jsp
`
    - ต้นทุนตาม serial wt=report  `/reportdefault/MM/J/06/0/filter_serial_cost.jsp
`
    - รายงาน serial wt=report  `/reportdefault/MM/J/07/0/filter_serial_movement.jsp
`
    - รายงานสต๊อคตามราคาขาย (pricing &condition) wt=report  `/reportdefault/MM/I/03/0/filter_conditionprice_and_discount.jsp
`
    - รายงานการแลกทองรูปพรรณ wt=report  `/reportdefault/GOX/GW/01/filter_goldwithdraw_listing.jsp
`
  - **Analysis Report** wt=report  `
`
    - ตรวจเอกสาร TSR-OB-TSO wt=report  `/reportdefault/MM/I/01/0/filter_check_tsr.jsp
`
    - ตรวจสอบ Stock Status ไม่ถูกต้อง wt=report  `/reportdefault/MM/I/02/0/filter_check_stockstatus.jsp
`
    - ตรวจสอบยอดค้างโอน wt=report  `/reportdefault/MM/I/04/0/filter_transferstock_owe.jsp
`
    - กระทบยอดสต๊อกสินค้า wt=report  `/reportdefault/MM/I/05/0/filter_check_ob_over_month.jsp
`
    - Stock Aging wt=report  `/reportdefault/MM/I/06/0/filter_stock_aging.jsp
`
- **รายงานการเงินรับ** wt=report  `
`
  - **Transaction Report** wt=report  `
`
    - ตั้งหนี้รับล่วงหน้า wt=report  `/reportdefault/AR/A/01/0/filter_ar.jsp?reportType=AR1&sort1=txtype&sort2=status
`
    - เงินมัดจำล่วงหน้าค้างเคลียร์ wt=report  `/reportdefault/AR/A/13/0/filter_ar_accrued_ar15.jsp?sort1=txtype&sort2=status
`
    - เงินทดรองรับค้างเคลียร์ wt=report  `/reportdefault/AR/A/14/0/filter_ar_accrued_ar16.jsp?sort1=txtype&sort2=status
`
    - ตั้งหนี้รับเงินงวด wt=report  `/reportdefault/AR/A/02/0/filter_ar.jsp?reportType=AR2&sort1=txtype&sort2=status
`
    - ตั้งลูกหนี้การค้า wt=report  `/reportdefault/AR/A/03/0/filter_ar.jsp?reportType=AR3&sort1=txtype&sort2=status
`
    - ตั้งลูกหนี้สินค้า wt=report  `/reportdefault/AR/A/04/0/filter_ar.jsp?reportType=AR4&sort1=txtype&sort2=status
`
    - ลดหนี้จากการขาย wt=report  `/reportdefault/AR/A/05/0/filter_ar.jsp?reportType=AR5&sort1=txtype&sort2=status
`
    - เพิ่มหนี้จากการขาย wt=report  `/reportdefault/AR/A/06/0/filter_ar.jsp?reportType=AR6&sort1=txtype&sort2=status
`
    - ตั้งลูกหนี้ทั่วไป wt=report  `/reportdefault/AR/A/07/0/filter_ar.jsp?reportType=AR7&sort1=txtype&sort2=status
`
    - ตั้งลูกหนี้รวมทุก AR wt=report  `/reportdefault/AR/E/01/0/filter_ar_summary_glaccount.jsp?sort1=txtype&sort2=status
`
    - รายการรับเงิน (RV) wt=report  `/reportdefault/AR/B/08/0/rv_summary.jsp?reportType=G&sort1=txtype&sort2=status
`
    - รายการภาษีขาย wt=report  `/reportdefault/AR/B/10/0/filter_stx_summary.jsp
`
    - ARM ยังไม่ผ่านบัญชี wt=report  `/reportdefault/AR/A/11/0/filter_arm.jsp
`
    - QR ยังไม่ผ่านบัญชี wt=report  `/reportdefault/AR/A/12/0/filter_qr_listing.jsp
`
    - รายงานนำฝาก (QR)ตามบัญชีธนาคาร wt=report  `/reportdefault/AR/E/05/0/filter_qr_listing_bankbook.jsp
`
    - รายงานนำฝาก (QR) wt=report  `/reportdefault/AR/E/04/0/filter_qr_listing.jsp
`
    - รายงานรับรอ reconcile wt=report  `/reportdefault/AR/B/11/0/filter_report_arm.jsp
`
  - **Analysis Report** wt=report  `
`
    - ลูกหนี้คงเหลือ wt=report  `/reportdefault/AR/D/01/0/filter_ar_subledger_overdue.jsp?reportType=G
`
    - รายละเอียดลูกหนี้ wt=report  `/reportdefault/AR/D/03/0/filter_ar_subledger_detail.jsp?reportType=G&reportCode=AR-D03-0&reportName=รายละเอียด`
    - วิเคราะห์อายุลูกหนี้ wt=report  `/reportdefault/AR/D/04/0/filter_ar_aging_summary.jsp?reportType=G&reportCode=AR-D04-0&reportName=วิเคราะห์อายุ`
    - ใบกำกับภาษีค้างชำระ wt=report  `/reportdefault/AR/D/05/0/filter_ar_subledger_summary.jsp?reportType=G&reportCode=AR-D05-0&reportName=รายงานใบก`
    - ค้างลดหนี้ STX wt=report  `/reportdefault/AR/D/06/0/filter_report_stx.jsp?reportType=G&reportCode=AR-D06-0&reportName=รายงานค้างลดหนี้ ST`
    - ยอดเคลื่อนไหวลูกหนี้ wt=report  `/reportdefault/AR/D/07/0/filter_ar_subledger_movement.jsp?reportCode=AR-D07-0&reportName=ยอดเคลื่อนไหวลูกหนี้
`
    - เช็ครับคงเหลือ wt=report  `/reportdefault/AR/D/08/0/filter_ar_cheque_listing.jsp?reportCode=AR-D08-0&reportName=รายงานเช็ครับคงเหลือ
`
    - Check_Create_OTX wt=report  `/reportdefault/AR/D/11/0/filter_check_create_otx.jsp?reportType=G&reportCode=AR-D11-0&reportName=ใบกำกับภาษีขา`
- **รายงานการเงินจ่าย** wt=report  `
`
  - **Transaction Report** wt=report  `
`
    - ตั้งหนี้จ่ายล่วงหน้า wt=report  `/reportdefault/AP/A/01/0/filter_ap.jsp?reportType=AP1&reportCode=AP-A01-0&reportName=ตั้งหนี้จ่ายล่วงหน้า (AP1`
    - เงินมัดจำค้างเคลียร์ wt=report  `/reportdefault/AP/A/12/0/filter_ap_accrued_ap15.jsp?reportCode=AP-A12-0&reportName=เงินมัดจำค้างเคลียร์
`
    - เงินทดรองค้างเคลียร์ wt=report  `/reportdefault/AP/A/13/0/filter_ap_accrued_ap16.jsp?reportCode=AP-A13-0&reportName=เงินทดรองค้างเคลียร์
`
    - ตั้งหนี้จ่ายเงินงวด wt=report  `/reportdefault/AP/A/02/0/filter_ap.jsp?reportType=AP2&reportCode=AP-A02-0&reportName=ตั้งหนี้จ่ายเงินงวด (AP2)`
    - ตั้งเจ้าหนี้การค้า wt=report  `/reportdefault/AP/A/03/0/filter_ap.jsp?reportType=AP3&reportCode=AP-A03-0&reportName=ตตั้งเจ้าหนี้การค้า (AP3)`
    - ใบตั้งเจ้าหนี้สินค้า wt=report  `/reportdefault/AP/A/04/0/filter_ap.jsp?reportType=AP4&reportCode=AP-A04-0&reportName=ใบตั้งเจ้าหนี้สินค้าฝาก (`
    - ลดหนี้จากการซื้อ wt=report  `/reportdefault/AP/A/05/0/filter_ap.jsp?reportType=AP5&reportCode=AP-A05-0&reportName=ลดหนี้จากการซื้อ (AP5)&so`
    - เพิ่มหนี้จากการซื้อ wt=report  `/reportdefault/AP/A/06/0/filter_ap.jsp?reportType=AP6&reportCode=AP-A06-0&reportName=เพิ่มหนี้จากการซื้อ (AP6)`
    - ตั้งเจ้าหนี้ทั่วไป wt=report  `/reportdefault/AP/A/07/0/filter_ap.jsp?reportType=AP7&reportCode=AP-A07-0&reportName=ตั้งเจ้าหนี้ทั่วไป (AP7)&`
    - ตั้งเจ้าหนี้รวมทุก AP แบบแสดง GL wt=report  `/reportdefault/AC/O/05/0/filter_ap_summary_glaccount.jsp?reportCode=AC-O05-0&reportName=ตั้งเจ้าหนี้รวมทุก AP `
    - ใบสั่งจ่าย (PV) wt=report  `/reportdefault/AP/A/08/0/pv_listing.jsp?reportCode=AP-A08-0&reportName=ใบสั่งจ่าย (PV)&sort1=txtype&sort2=stat`
    - รายการภาษีซื้อ wt=report  `/reportdefault/AP/A/10/0/filter_ptx_listing.jsp?reportType=PTX&reportCode=AP-A10-0&reportName=รายการภาษีซื้อ (`
    - APM ยังไม่reconcile wt=report  `/reportdefault/AP/A/11/0/filter_apm.jsp?reportCode=AP-A11-0&reportName=APM ยังไม่reconcile
`
    - รายงานถอน (QP) wt=report  `/reportdefault/AC/O/08/0/filter_qp_listing.jsp?reportCode=AC-O08-0&reportName=รายงานถอน (QP)
`
  - **Analysis Report** wt=report  `
`
    - เจ้าหนี้คงเหลือ wt=report  `/reportdefault/AP/D/02/0/filter_ap_subledger_summary.jsp?reportType=G&reportCode=AP-D02-0&reportName=สรุปเจ้าห`
    - รายละเอียดเจ้าหนี้ wt=report  `/reportdefault/AP/D/03/0/filter_ap_subledger_detail.jsp?reportType=G&reportCode=AP-D03-0&reportName=รายละเอียด`
    -  วิเคราะห์อายุเจ้าหนี้ wt=report  `/reportdefault/AP/D/04/0/filter_ap_aging_summary.jsp?reportType=G&reportCode=AP-D04-0&reportName=วิเคราะห์อายุ`
    - ค้างสร้าง PTX wt=report  `/reportdefault/AP/D/05/0/filter_ap_listing_ap.jsp?reportType=G&reportCode=AP-D05-0&reportName=AP ค้างสร้าง PTX`
    - Check create ITX wt=report  `/reportdefault/AP/D/06/0/filter_input_tax.jsp?reportType=G&reportCode=AP-D06-0&reportName=Check_Create_ITX
`
    - รายงานเช็คค้างจ่าย ทั้งหมด wt=report  `/reportdefault/AP/D/07/0/filter_apar_cheque_listing.jsp?reportCode=AP-D07-0&reportName=รายงานเช็คค้างจ่าย
`
    - รายงานเช็คจ่ายคงเหลือ wt=report  `/reportdefault/AP/D/08/0/filter_ap_cheque_listing.jsp?reportCode=AP-D08-0&reportName=รายงานเช็คจ่ายคงเหลือ
`
    - รายงานการเคลื่อนไหวเจ้าหนี้ wt=report  `/reportdefault/AP/D/09/0/filter_ap_subledger_movement.jsp?reportType=G&reportCode=AP-D09-0&reportName=รายงานกา`
- **รายงานบัญชี** wt=report  `
`
  - **ผังบัญชี และผูกลงบัญชี** wt=report  `
`
    - ผังบัญชี wt=report  `/reportdefault/AC/A/01/0/filter_chart_account.jsp?reportCode=AC-A01-0&reportName=ผังบัญชี
`
    - รายการผูกลงบัญชี wt=report  `/reportdefault/AC/A/02/0/filter_glprocessformat.jsp?reportType=G&reportCode=AC-A02-0&reportName=รายการผูกลงบัญ`
    - การบันทึกบัญชีตามสินค้า wt=report  `/reportdefault/AC/A/03/0/filter_materialgroup_glaccount.jsp?reportType=G&reportCode=AC-A03-0&reportName=การบัน`
    - รายการผูกลูกหนี้/เจ้าหนี้รายตัว wt=report  `/reportdefault/AC/A/05/0/filter_subledger_glaccount.jsp?reportType=G&reportCode=AC-A05-0&reportName=รายการผูกล`
  - **รายงานภาษี** wt=report  `
`
    - ภาษีซื้อ (ITX) wt=report  `/reportdefault/AC/B/02/0/filter_input_tax_summary.jsp
`
    - ภาษีขาย (OTX) wt=report  `/reportdefault/AC/B/04/0/filter_output_tax_summary.jsp
`
    - หนังสือรับรองหัก ณ ที่จ่าย (WHT) wt=report  `/reportdefault/AC/B/06/0/filter_excel_wht.jsp
`
    - ใบนำส่งภาษีหัก ณ ที่จ่าย (WF) wt=report  `/reportdefault/AC/B/05/0/filter_excel_wf.jsp
`
    - AC ตรวจภาษีขาย (STX) wt=report  `/reportdefault/AC/B/11/0/filter_output_tax_gltx.jsp
`
    - ตรวจภาษีซื้อ (PTX) wt=report  `/reportdefault/AC/B/12/0/filter_input_tax_gltx.jsp
`
    - AC ตรวจภาษีหักณ.ที่จ่าย ภงด.3/53 wt=report  `/reportdefault/AC/B/13/0/filter_witholdingtax_gltx.jsp
`
    - ภาษีขาย (ฉบับร่าง) wt=report  `/reportdefault/AC/B/15/0/filter_output_tax_detail.jsp
`
  - **รายงานการบันทึกบัญชี** wt=report  `
`
    - สมุดรายวัน wt=report  `/reportdefault/AC/C/01/0/filter_gltx_listing.jsp?reportCode=AC-C01-0&reportName=สมุดรายวัน
`
    - สมุดรายวันตามบัญชีธนาคาร wt=report  `/reportdefault/AC/C/06/0/filter_gltx_listing_bankbook.jsp?reportCode=AC-C06-0&reportName=สมุดรายวันตามบัญชีธนา`
    - รายงานบันทึกบัญชีสร้างแบบ Manual wt=report  `/reportdefault/AC/C/02/0/filter_gltx_manual_listing.jsp?reportCode=AC-C02-0&reportName=รายงานบันทึกบัญชีสร้างแ`
    - ใบสำคัญที่ยอดไม่ดุลย์ wt=report  `/reportdefault/AC/C/03/0/filter_gltx_not_balanced.jsp?reportCode=AC-C03-0&reportName=ใบสำคัญที่ยอดไม่ดุลย์
`
    - รายงานยกเลิกการบันทึกบัญชี wt=report  `/reportdefault/AC/C/04/0/filter_gltx_listing_revert.jsp?reportCode=AC-C04-0&reportName=รายงานยกเลิกการบันทึกบั`
  - **งบร่าง** wt=report  `
`
    - สมุดรายวันแบบร่าง wt=report  `/reportdefault/AC/D/01/0/filter_gltx_listing_draft.jsp?reportCode=AC-D01-0&reportName=สมุดรายวันเเบบร่าง
`
    - รายงานรอบันทึกการลงบัญชี wt=report  `/reportdefault/AC/D/02/0/filter_gltx_listing_draft.jsp?reportCode=AC-D02-0&reportName=รายงานรอบันทึกการลงบัญชี`
    - บัญชีแยกประเภทแบบร่าง wt=report  `/reportdefault/AC/D/03/0/filter_ledger_draft.jsp?reportCode=AC-D03-0&reportName=บัญชีแยกประเภทแบบร่าง&reportTy`
    - งบทดลองแบบร่าง wt=report  `/reportdefault/AC/D/04/0/filter_trial_balance_draft.jsp?reportCode=AC-D04-0&reportName=งบทดลองแบบร่าง
`
    - กระดาษทำการบัญชีแบบร่าง wt=report  `/reportdefault/AC/D/05/0/filter_working_paper_periodic_draft.jsp?reportCode=AC-D05-0&reportName=กระดาษทำการบัญ`
    - งบดุลแบบร่าง wt=report  `/reportdefault/AC/D/06/0/filter_fi_statement_balance_draft.jsp?reportType=G&reportCode=AC-D06-0&reportName=งบด`
    - งบกำไรขาดทุนแบบร่าง wt=report  `/reportdefault/AC/D/07/0/filter_fi_statement_draft.jsp?reportType=G&reportCode=AC-D07-0&reportName=งบกำไรขาดทุ`
    - รายละเอียดประกอบงบ wt=report  `/reportdefault/AC/D/08/0/filter_ledger_no_revert_detail_new.jsp?reportCode=AC-D08-0&reportName=รายละเอียดประกอ`
  - **บัญชีแยกประเภท** wt=report  `
`
    - บัญชีแยกประเภท wt=report  `/reportdefault/AC/E/01/0/filter_ledger.jsp?reportCode=AC-E01-0&reportName=บัญชีแยกประเภทแบบปกติ
`
    - บัญชีแยกประเภท CostCenter wt=report  `/reportdefault/AC/E/04/0/filter_ledger_costcenter.jsp?reportCode=AC-E04-0&reportName=บัญชีแยกประเภท Cost Cente`
    - บัญชีแยกประเภท ProfitCenter wt=report  `/reportdefault/AC/E/05/0/filter_ledger_profitcenter.jsp?reportCode=AC-E05-0&reportName=บัญชีแยกประเภท Profit C`
  - **งบทดลอง** wt=report  `
`
    - งบทดลอง wt=report  `/reportdefault/AC/F/01/0/filter_trial_balance.jsp?reportCode=AC-F01-0&reportName=งบทดลองแบบเต็ม
`
  - **งบการเงิน** wt=report  `
`
    - งบแสดงฐานะการเงิน wt=report  `/reportdefault/AC/G/02/0/filter_fi_statement_balance.jsp?reportType=G&reportCode=AC-G02-0&reportName=งบแสดงฐาน`
    - กระดาษทำการบัญชี wt=report  `/reportdefault/AC/G/01/0/filter_working_paper_periodic.jsp?reportCode=AC-G01-0&reportName=กระดาษทำการบัญชี
`
    - รายละเอียดประกอบงบ wt=report  `/reportdefault/AC/G/03/0/filter_ledger_no_revert_detail_new.jsp?reportCode=AC-G03-0&reportName=รายละเอียดประกอ`
    - งบกำไรขาดทุน wt=report  `/reportdefault/AC/G/05/0/filter_fi_statement_year.jsp?reportCode=AC-G04-0&reportName=งบกำไรขาดทุน
`
    - งบกำไรขาดทุนเทียบประมาณการ wt=report  `/reportdefault/AC/G/06/0/filter_fi_statement_company.jsp?reportCode=AC-G06-0&reportName=งบกำไรขาดทุนเทียบประมา`
    - งบกำไรหน่วยธุรกิจเทียบเดือน (User Config) wt=report  `/reportdefault/AC/H/01/0/filter_fi_statement_center_fix.jsp?reportCode=AC-H01-0&reportName=งบกำไรหน่วยธุรกิจเท`
  - **งบหน่วยธุรกิจ** wt=report  `
`
    - งบทดลอง CostCenter wt=report  `/reportdefault/AC/I/01/0/filter_trial_balance_costcenter.jsp?reportType=G&reportCode=AC-I01-0&reportName=ทดลอง`
    - งบทดลอง ProfitCenter wt=report  `/reportdefault/AC/I/02/0/filter_trial_balance_profitcenter.jsp?reportType=G&reportCode=AC-I02-0&reportName=งบท`
    - Costcenter Excel wt=report  `/reportdefault/AC/I/03/0/filter_costcenter_excel.jsp?reportCode=AC-I03-0&reportName=Costcenter Excel
`
    - Profitcenter Excel wt=report  `/reportdefault/AC/I/04/0/filter_profitcenter_excel.jsp?reportCode=AC-I04-0&reportName=Profitcenter Excel
`
    - งบกำไรหน่วยธุรกิจเทียบประมาณการ wt=report  `/reportdefault/AC/I/05/0/filter_fi_statement_center _new.jsp?reportType=G&reportCode=AC-I05-0&reportName=งบกำไ`
    - งบกำไรหน่วยธุรกิจเทียบเดือน wt=report  `/reportdefault/AC/I/06/0/filter_fi_statement_center.jsp?reportType=G&reportCode=AC-I06-0&reportName=งบกำไรหน่ว`
    - งบกำไรหน่วยธุรกิจเทียบประมาณการต่อปี wt=report  `/reportdefault/AC/I/05/0/filter_fi_statement_center _new.jsp?reportType=G&reportCode=AC-I05-0&reportName=งบกำไ`
    - งบกำไร BusinessUnit(excel) wt=report  `/reportdefault/AC/I/08/0/filter_fi_statement_businessunit.jsp?fiReportCode=FICON001&reportCode=AC-I08-0&report`
    - บัญชีรายละเอียด CostCenter wt=report  `/reportdefault/AC/I/09/0/filter_costcenter_detail.jsp?reportType=G&reportCode=AC-I09-0&reportName=บัญชีรายละเอ`
    - บัญชีรายละเอียด ProfitCenter wt=report  `/reportdefault/AC/I/10/0/filter_profitcenter_detail.jsp?reportType=G&reportCode=AC-I10-0&reportName=บัญชีรายละ`
  - **กระทบยอดบัญชีธนาคาร** wt=report  `
`
    - กระทบยอดบัญชีธนาคาร wt=report  `/reportdefault/AC/J/01/0/filter_bank_reconcile.jsp?reportType=G&reportCode=AC-J01-0&reportName=กระทบยอดบัญชีธน`
    - bank statement wt=report  `/reportdefault/AC/J/02/0/filter_bank_statement.jsp?reportType=G&reportCode=AC-J02-0&reportName=bank statement
`
  - **Consignment Settlement** wt=report  `
`
    - Consignment Status By GP wt=report  `/reportdefault/AC/K/01/0/filter_consigment _by_gp.jsp?reportType=G&reportCode=AC-K01-0&reportName=Consignment `
    - ตรวจสอบ GP สินค้าฝาก wt=report  `/reportdefault/AC/K/02/0/filter_consigment _check_gp_product.jsp?reportType=G&reportCode=AC-K02-0&reportName=ต`
    - Settlement Pivot wt=report  `/reportdefault/AC/K/03/0/filter_consigment.jsp?reportType=G&reportCode=AC-K03-0&reportName=Settlement 
`
    - Sellin / Sellout Pivot wt=report  `/reportdefault/AC/K/04/0/filter_consigment_preview.jsp?reportType=G&reportCode=AC-K04-0&reportName=Sellin / Se`
    - Settlement By Date wt=report  `/reportdefault/AC/K/05/0/filter_consigment_by_date.jsp?reportType=G&reportCode=AC-K05-0&reportName=Settlement `
    - Settle NonConform wt=report  `/reportdefault/AC/K/07/0/filter_consigment_nonconform.jsp?reportType=G&reportCode=AC-K07-0&reportName=Settle N`
    - Settlement-RV wt=report  `/reportdefault/AC/K/08/0/filter_settlement_rv.jsp?reportCode=AC-K08-0&reportName=Settlement-RV
`
  - **ตรวจสอบต้นทุน** wt=report  `
`
    - รายการต้นทุน GI wt=report  `/reportdefault/AC/L/02/0/filter_gi_summary.jsp?reportType=G&reportCode=AC-L02-0&reportName=สรุปต้นทุน GI
`
    - รายการต้นทุน OB wt=report  `/reportdefault/AC/L/04/0/filter_outbound.jsp?reportCode=AC-L04-0&reportName=สรุปต้นทุน OB
`
    - รายการต้นทุน OB5 wt=report  `/reportdefault/AC/L/06/0/filter_outbound.jsp?reportCode=AC-L06-0&reportName=สรุปต้นทุน OB5
`
    - รายการต้นทุน GR wt=report  `/reportdefault/AC/L/08/1/filter_gr_product_summary.jsp?reportType=G&reportCode=AC-L08-1&reportName=สรุปยอดต้นท`
    - รายการต้นทุน AR wt=report  `/reportdefault/AC/L/10/0/filter_ar_summary.jsp?reportType=G&reportCode=AC-L10-0&reportName=สรุปต้นทุน AR
`
  - **เอกสารข้ามเดือน** wt=report  `
`
    - ยอดส่งสินค้าข้ามเดือน wt=report  `/reportdefault/AC/M/01/0/filter_goodIssuebetweenMonth.jsp?reportType=G&reportCode=AC-M01-0&reportName=ยอดส่งสิ`
    - ยอดรับสินค้าข้ามเดือน wt=report  `/reportdefault/AC/M/02/0/filter_goodReceivebetweenMonth.jsp?reportType=G&reportCode=AC-M02-0&reportName=ยอดรับ`
  - **ตรวจสอบงบ** wt=report  `
`
    - ตรวจกระทบการลงบัญชี wt=report  `/reportdefault/AC/P/01/0/filter_ar_summary_glaccount.jsp?reportCode=AC-P01-0&reportName=ตรวจกระทบการลงบัญชี
`
    - รายงานตรวจงบตั้งลูกหนี้รวมทุก AR wt=report  `/reportdefault/AC/P/03/0/filter_ar_summary_glaccount.jsp?reportCode=AC-P03-0&reportName=รายงานตรวจงบตั้งลูกหนี`
- **รายงานสินทรัพย์** wt=report  `
`
  - **รายงานสินทรัพย์** wt=report  `
`
    - รายการสินทรัพย์ wt=report  `/reportdefault/AS/A/01/0/filter_assets_listing.jsp?reportCode=AS-A01-0&reportName=รายการสินทรัพย์
`
    - กระดาษทำการบัญชีแบบร่าง wt=report  `/reportdefault/AS/A/02/0/filter_assets_listing.jsp?reportCode=AS-A02-0&reportName=รายการค่าเสื่อมราคาสะสม
`
- **Administrator Report** wt=report  `
`
  - **Admin** wt=report  `
`
    - AD-A01-01 รายงานแสดงระดับปฏิบัติงานของเจ้าหน้าที่ wt=report  `/reportdefault/AD/A/01/userrolereport_filter.jsp?reportCode=AD-A01-01&reportName=รายงานแสดงระดับปฏิบัติงานของเ`
    - AD-A02-01 รายงานแก้ไขข้อมูลในระบบ wt=report  `/reportdefault/AD/A/02/filter_download_user_tracking_edit.jsp?reportsqlCode=AD-A02-01
`
    - AD-A03-01 รายงานบันทึกเข้าใช้ระบบ wt=report  `/reportdefault/AD/A/03/userlogin_filter.jsp?reportsqlCode=AD-A03-01
`
    - AD-A04-01 รายงานผู้ใช้งานในระบบ wt=report  `/reportdefault/AD/A/04/userrolereport_filter.jsp?reportCode=AD-A04-01&reportName=รายงานผู้ใช้งานในระบบ
`
- **รายงาน POS** wt=report  `
`
  - **Transaction Listing Report** wt=report  `
`
    - POS10 รายการรับเข้า POS IB wt=report  `/reportdefault/POS/A/10/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POS10&reportName=รายการรับเข้า `
    - POS11 รายการรับคืน POS IB5 wt=report  `/reportdefault/POS/A/11/filter_pos_inbound5_listing.jsp?reportType=B&reportCode=POS11&reportName=รายการรับคืน `
    - POS12 รายการรับดอกเบี้ยจำนำ POS IBU wt=report  `/reportdefault/POS/A/12/filter_pos_inboundupdate_listing.jsp?reportType=B&reportCode=POS12&reportName=รายการรั`
    - POS13 รายการขาย POS OB wt=report  `/reportdefault/POS/A/13/filter_pos_listing.jsp?reportType=B&reportCode=POS13&reportName=รายการขาย POS OB
`
  - **Transaction Summary Report** wt=report  `
`
    - POS20 สรุปยอดการรับเข้า POS IB wt=report  `/reportdefault/POS/B/20/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POS20&reportName=สรุปยอดการรับเ`
    - POS21 สรุปยอดการรับคืน POS IB5 wt=report  `/reportdefault/POS/B/21/filter_pos_inbound5_summary.jsp?reportType=B&reportCode=POS21&reportName=สรุปยอดการรับ`
    - POS22 สรุปยอดรับดอกเบี้ยจำนำ POS IBU wt=report  `/reportdefault/POS/B/22/filter_pos_inboundupdate_summary.jsp?reportType=B&reportCode=POS22&reportName=สรุปยอดร`
    - POS23 สรุปยอดขาย POS OB wt=report  `/reportdefault/POS/B/23/filter_pos_summary.jsp?reportType=B&reportCode=POS23&reportName=สรุปยอดขาย POS OB
`
- **รายงาน POS ทอง** wt=report  `
`
  - **รายงานขาย** wt=report  `
`
    - POSG100 รายการขาย - ตามจุดขาย wt=report  `/reportdefault/POSG/100/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG100&reportName=รายการขาย - ต`
    - POSG101 รายการขาย - ตามวันที่ wt=report  `/reportdefault/POSG/101/filter_pos_listing_date.jsp?reportType=B&reportCode=POSG101&reportName=รายการขาย - ตาม`
    - POSG102 รายการขายบัตรเครดิต - ตามจุดขาย wt=report  `/reportdefault/POSG/102/filter_dayend_1.jsp?reportType=B&reportCode=POSG102&reportName=รายการขายบัตรเครดิต - ต`
    - POSG103 รายการขายบัตรเครดิต - ตามวันที่ wt=report  `/reportdefault/POSG/103/filter_dayend_1.jsp?reportType=B&reportCode=POSG103&reportName=รายการขายบัตรเครดิต - ต`
    - POSG104 รายการขายตามโปรโมชั่น wt=report  `/reportdefault/POSG/104/filter_pos_listing.jsp?reportType=B&reportCode=POSG104&reportName=รายการขายตามโปรโมชั่`
    - POSG105 รายงานคะแนนสะสม wt=report  `/reportdefault/POSG/105/filter_input_tax.jsp?reportType=B&reportCode=POSG105&reportName=รายงานคะแนนสะสม
`
    - POSG106 รายงานเปลี่ยนคืนสินค้า OB5 wt=report  `/reportdefault/POSG/106/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG106&reportName=รายงานเปลี่ยน`
    - POSG107 รายงานสรุปการรับบัตรเครดิต wt=report  `/reportdefault/POSG/107/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG107&reportName=รายงานสรุปการ`
    - POSG108 รายงานสรุปการโอนเงิน wt=report  `/reportdefault/POSG/108/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG108&reportName=รายงานสรุปการ`
    - POSG109 รายงานสรุปยอดขายตามประเภทสินค้า wt=report  `/reportdefault/POSG/109/filter_outbound5_summary_mat.jsp?reportType=B&reportCode=POSG109&reportName=รายงานสรุป`
    - POSG110 รายงานสรุปสินค้าขายตามกลุ่มสินค้า wt=report  `/reportdefault/POSG/110/filter_outbound5_summary_mat.jsp?reportType=B&reportCode=POSG110&reportName=รายงานสรุป`
    - POSG111 รายงานภาษีขาย wt=report  `/reportdefault/POSG/111/filter_posob_sel100.jsp?reportType=B&reportCode=POSG111&reportName=รายงานภาษีขาย
`
    - POSG112 รายงานภาษีขายประจำเดือน wt=report  `/reportdefault/POSG/112/filter_output_tax_detail.jsp?reportType=B&reportCode=POSG112&reportName=รายงานภาษีขายป`
    - POSG112-1 รายงานภาษีขายประจำเดือน (สำนักงานใหญ่) wt=report  `/reportdefault/POSG/112-1/filter_output_tax_detail.jsp?reportType=B&reportCode=POSG112-1&reportName=รายงานภาษี`
    - POSG113 ยกเลิกรายการขาย wt=report  `/reportdefault/POSG/113/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG113&reportName=ยกเลิกรายการข`
    - POSG114 สรุปยอดขาย - ตามจุดขาย wt=report  `/reportdefault/POSG/114/filter_pos_summary_outlet.jsp?reportType=B&reportCode=POSG114&reportName=สรุปยอดขาย - `
    - POSG115 สรุปยอดขาย - ตามวันที่ wt=report  `/reportdefault/POSG/115/filter_pos_summary_date.jsp?reportType=B&reportCode=POSG115&reportName=สรุปยอดขาย - ตา`
    - POSG116 สรุปยอดขายบัตรเครดิต - ตามจุดขาย wt=report  `/reportdefault/POSG/116/filter_dayend_1.jsp?reportType=B&reportCode=POSG116&reportName=สรุปยอดขายบัตรเครดิต - `
    - POSG117 สรุปยอดขายบัตรเครดิต - ตามวันที่ wt=report  `/reportdefault/POSG/117/filter_dayend_1.jsp?reportType=B&reportCode=POSG117&reportName=สรุปยอดขายบัตรเครดิต - `
  - **รายงานรับสั่งทำ** wt=report  `
`
    - POSG200 รายการรับสั่งทำ - ตามจุดขาย wt=report  `/reportdefault/POSG/200/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG200&reportName=รายการรับสั่ง`
    - POSG201 รายการรับสั่งทำ - ตามวันที่ wt=report  `/reportdefault/POSG/201/filter_pos_listing_date.jsp?reportType=B&reportCode=POSG201&reportName=รายการรับสั่งทำ`
    - POSG202 รายการรับสินค้าสั่งทำ - ตามจุดขาย wt=report  `/reportdefault/POSG/202/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG202&reportName=รายการรับสินค`
    - POSG203 รายการรับสินค้าสั่งทำ - ตามวันที่ wt=report  `/reportdefault/POSG/203/filter_pos_listing_date.jsp?reportType=B&reportCode=POSG203&reportName=รายการรับสินค้า`
    - POSG204 รายการส่งมอบสินค้างานสั่งทำ - ตามจุดขาย wt=report  `/reportdefault/POSG/204/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG204&reportName=รายการส่งมอบส`
    - POSG205 รายการส่งมอบสินค้างานสั่งทำ - ตามวันที่ wt=report  `/reportdefault/POSG/205/filter_pos_listing_date.jsp?reportType=B&reportCode=POSG205&reportName=รายการส่งมอบสิน`
    - POSG206 รายการรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย wt=report  `/reportdefault/POSG/206/filter_pos_listing_outlet.jsp?reportType=B&reportCode=POSG206&reportName=รายการรับสินค`
    - POSG207 รายการรับสินค้าและส่งมอบค้างส่ง - ตามวันที่ wt=report  `/reportdefault/POSG/207/filter_pos_listing_date.jsp?reportType=B&reportCode=POSG207&reportName=รายการรับสินค้า`
    - POSG208 สรุปยอดรับสั่งทำสินค้า - ตามจุดขาย wt=report  `/reportdefault/POSG/208/filter_pos_summary_outlet.jsp?reportType=B&reportCode=POSG208&reportName=สรุปยอดรับสั่`
    - POSG209 สรุปยอดรับสั่งทำสินค้า - ตามวันที่ wt=report  `/reportdefault/POSG/209/filter_pos_summary_date.jsp?reportType=B&reportCode=POSG209&reportName=สรุปยอดรับสั่งท`
    - POSG210 สรุปยอดรับสินค้าสั่งทำ - ตามจุดขาย wt=report  `/reportdefault/POSG/210/filter_pos_summary_outlet.jsp?reportType=B&reportCode=POSG210&reportName=สรุปยอดรับสิน`
    - POSG211 สรุปยอดรับสินค้าสั่งทำ - ตามวันที่ wt=report  `/reportdefault/POSG/211/filter_pos_summary_date.jsp?reportType=B&reportCode=POSG211&reportName=สรุปยอดรับสินค้`
    - POSG212 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามจุดขาย wt=report  `/reportdefault/POSG/212/filter_pos_summary_outlet.jsp?reportType=B&reportCode=POSG212&reportName=สรุปยอดส่งมอบ`
    - POSG213 สรุปยอดส่งมอบสินค้างานสั่งทำ - ตามวันที่ wt=report  `/reportdefault/POSG/213/filter_pos_summary_date.jsp?reportType=B&reportCode=POSG213&reportName=สรุปยอดส่งมอบสิ`
    - POSG214 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามจุดขาย wt=report  `/reportdefault/POSG/214/filter_pos_summary_outlet.jsp?reportType=B&reportCode=POSG214&reportName=สรุปยอดรับสิน`
    - POSG215 สรุปยอดรับสินค้าและส่งมอบค้างส่ง - ตามวันที่ wt=report  `/reportdefault/POSG/215/filter_pos_summary_date.jsp?reportType=B&reportCode=POSG215&reportName=สรุปยอดรับสินค้`
  - **รายงานรับซื้อคืน** wt=report  `
`
    - POSG300 รายการรับซื้อคืน - จุดขาย wt=report  `/reportdefault/POSG/300/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG300&reportName=รายการรับซื้`
    - POSG301 รายการรับซื้อคืน - วันที่ wt=report  `/reportdefault/POSG/301/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG301&reportName=รายการรับซื้`
    - POSG302 สมุดค้าของเก่า wt=report  `/reportdefault/POSG/302/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG302&reportName=สมุดค้าของเก`
    - POSG303 ยกเลิกรายการรับซื้อคืน wt=report  `/reportdefault/POSG/303/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG303&reportName=ยกเลิกรายการ`
    - POSG304 สรุปยอดรับซื้อคืน - ตามจุดขาย wt=report  `/reportdefault/POSG/304/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG304&reportName=สรุปยอดรับซื`
    - POSG305 สรุปยอดรับซื้อคืน - ตามวันที่ wt=report  `/reportdefault/POSG/305/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG305&reportName=สรุปยอดรับซื`
  - **รายงานรับขายฝาก ** wt=report  `
`
    - POSG400 รายการรับขายฝาก wt=report  `/reportdefault/POSG/400/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG400&reportName=รายการรับขาย`
    - POSG401 รายการเพิ่มต้นขายฝาก wt=report  `/reportdefault/POSG/401/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG401&reportName=รายการเพิ่มต`
    - POSG402 รายการลดต้นและต่อสัญญาขายฝาก wt=report  `/reportdefault/POSG/402/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG402&reportName=รายการลดต้นแ`
    - POSG403 รายการไถ่ถอนสิ้นสุดขายฝาก wt=report  `/reportdefault/POSG/403/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG403&reportName=รายการไถ่ถอน`
    - POSG404 รายการรับค่าตอบแทนขายฝาก wt=report  `/reportdefault/POSG/404/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG404&reportName=รายการรับค่า`
    - POSG405 รายการค่าตอบแทนขายฝากค้างชำระ wt=report  `/reportdefault/POSG/405/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG405&reportName=รายการค่าตอบ`
    - POSG406 รายการขายฝากเกินกำหนดไถ่ถอน wt=report  `/reportdefault/POSG/406/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG406&reportName=รายการขายฝาก`
    - POSG407 รายการริบสินไถ่ wt=report  `/reportdefault/POSG/407/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG407&reportName=รายการริบสิน`
    - POSG408 ยกเลิกรายการรับขายฝาก wt=report  `/reportdefault/POSG/408/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG408&reportName=ยกเลิกรายการ`
    - POSG409 ยกเลิกรายการไถ่ถอนขายฝาก wt=report  `/reportdefault/POSG/409/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG409&reportName=ยกเลิกรายการ`
    - POSG410 ยกเลิกรายการรับค่าตอบแทน wt=report  `/reportdefault/POSG/410/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG410&reportName=ยกเลิกรายการ`
    - POSG411 สรุปยอดรับขายฝาก wt=report  `/reportdefault/POSG/411/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG411&reportName=สรุปยอดรับขา`
    - POSG412 สรุปยอดเพิ่มต้นขายฝาก wt=report  `/reportdefault/POSG/412/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG412&reportName=สรุปยอดเพิ่ม`
    - POSG413 สรุปยอดลดต้นและต่อสัญญาขายฝาก wt=report  `/reportdefault/POSG/413/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG413&reportName=สรุปยอดลดต้น`
    - POSG414 สรุปยอดไถ่ถอนสิ้นสุดขายฝาก wt=report  `/reportdefault/POSG/414/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG414&reportName=สรุปยอดไถ่ถอ`
    - POSG415 สรุปยอดรับค่าตอบแทนขายฝาก wt=report  `/reportdefault/POSG/415/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG415&reportName=สรุปยอดรับค่`
    - POSG416 สรุปยอดค่าตอบแทนขายฝากค้างชำระ wt=report  `/reportdefault/POSG/416/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG416&reportName=สรุปยอดค่าตอ`
    - POSG417 สรุปยอดขายฝากเกินกำหนดไถ่ถอน wt=report  `/reportdefault/POSG/417/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG417&reportName=สรุปยอดขายฝา`
    - POSG418 สรุปยอดริบสินไถ่ wt=report  `/reportdefault/POSG/418/filter_pos_inbound_summary.jsp?reportType=B&reportCode=POSG418&reportName=สรุปยอดริบสิ`
    - POSG419 รายการรับขายฝากประจำวัน wt=report  `/reportdefault/POSG/419/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG419&reportName=รายการรับขาย`
    - POSG420 รายการภาษค่าตอบแทนขายฝาก (ภาษีธุรกิจเฉพาะ)  `/reportdefault/POSG/420/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG420&reportName=รายการภาษีค่`
  - **รายงานออมทอง ** wt=report  `
`
    - POSG500 รายงานลูกค้าออมทอง wt=report  `/reportdefault/POSG/500/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG500&reportName=รายงานลูกค้า`
    - POSG500-1 รายงานลูกค้าออมทอง (เบอร์โทร)  `/reportdefault/POSG/500-1/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG500-1&reportName=รายงานลู`
    - POSG501 รายงานลูกค้าออมทองพิเศษ wt=report  `/reportdefault/POSG/501/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG501&reportName=รายงานลูกค้า`
    - POSG502 รายงานลูกค้าออมทองพิเศษ ประจำวัน wt=report  `/reportdefault/POSG/502/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG502&reportName=รายงานลูกค้า`
    - POSG503 รายงานชำระเงินผ่อนทอง wt=report  `/reportdefault/POSG/503/filter_pos_gold_pay.jsp?reportType=B&reportCode=POSG503&reportName=รายงานชำระเงินผ่อนท`
    - POSG504 สรุปลูกค้าออมทอง wt=report  `/reportdefault/POSG/504/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG504&reportName=สรุปลูกค้าออ`
    - POSG504-1 ข้อมูลลูกค้าออมทอง (แบบทั้งหมด) wt=report  `/reportdefault/POSG/504-1/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG504-1&reportName=ข้อมูลลู`
    - POSG505 สรุปลูกค้าออมทองพิเศษ wt=report  `/reportdefault/POSG/505/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG505&reportName=สรุปลูกค้าออ`
  - **รายงานปิดสิ้นวัน ** wt=report  `
`
    - POSG600 รายการรายรับ - จ่ายประจำวัน wt=report  `/reportdefault/POSG/600/filter_super_report.jsp?reportCode=POSG600&reportName=รายการรายรับ - จ่ายประจำวัน
`
    - POSG601 รายงาน Cashflow ประจำวัน wt=report  `/reportdefault/POSG/601/filter_super_report.jsp?reportCode=POSG601&reportName=รายงาน Cashflow ประจำวัน
`
    - POSG602 สรุปยอดรายรับ-จ่ายประจำวัน wt=report  `/reportdefault/POSG/602/filter_super_report.jsp?reportCode=POSG602&reportName=สรุปยอดรายรับ-จ่ายประจำวัน
`
  - **รายงาน Super Report  ทอง ** wt=report  `
`
    - POSG700 แบบฟอร์มต้นฉบับใบกำกับภาษีอย่างย่อ wt=report  `/reportdefault/POSG/700/filter_pos_outbound.jsp?reportType=POBG&reportCode=POSG700&reportName=แบบฟอร์มต้นฉบับใ`
    - POSG701 แบบฟอร์มเอกสารรับซื้อคืน wt=report  `/reportdefault/POSG/701/filter_pos_inbound.jsp?reportType=POSBU&reportCode=POSG701&reportName=แบบฟอร์มเอกสารรั`
    - POSG702 แบบฟอร์มสัญญาขายฝาก (new) wt=report  `/reportdefault/POSG/702/filter_pos_inbound.jsp?reportType=POSIB&reportCode=POSG702&reportName=แบบฟอร์มสัญญาขาย`
    - POSG703 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ไถ่ถอน) wt=report  `/reportdefault/POSG/703/filter_pos_outbound.jsp?reportType=POSIB&reportCode=POSG703&reportName=แบบฟอร์มใบเสร็จ`
    - POSG704 แบบฟอร์มใบเสร็จรับเงิน / ใบกำกับภาษีอย่างย่อ (ค่าตอบแทน) wt=report  `/reportdefault/POSG/704/filter_pos_outbound.jsp?reportType=POSIB&reportCode=POSG704&reportName=แบบฟอร์มใบเสร็จ`
    - POSG705 แบบฟอร์มต้นฉบับใบกำกับภาษี/ใบเสร็จรับเงิน wt=report  `/reportdefault/POSG/705/filter_pos_outbound.jsp?reportType=POBG&reportCode=POSG705&reportName=แบบฟอร์มต้นฉบับใ`
    - POSG706 แบบฟอร์มสำเนาใบกำกับภาษี/ใบเสร็จรับเงิน wt=report  `/reportdefault/POSG/706/filter_pos_outbound_copy.jsp?reportType=POBG&reportCode=POSG706&reportName=แบบฟอร์มสำเ`
    - POSG707 รายการขายฝาก wt=report  `/reportdefault/POSG/707/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG707&reportName=รายการขายฝาก`
    - POSG708 รายการค่าตอบแทน wt=report  `/reportdefault/POSG/708/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG708&reportName=รายการค่าตอบ`
    - POSG709 รายการไถ่ถอน wt=report  `/reportdefault/POSG/709/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG709&reportName=รายการไถ่ถอน`
    - POSG710 รายการริบสินไถ่ wt=report  `/reportdefault/POSG/710/filter_pos_inbound_listing.jsp?reportType=B&reportCode=POSG710&reportName=รายการริบสิน`
    - POSG713 แบบฟอร์มใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ (จำนำ) wt=report  `/reportdefault/POSG/713/filter_pos_outbound_iv2.jsp?reportType=POSIB&reportCode=POSG713&reportName=แบบฟอร์มใบเ`
  - **Super Report ระบบคลัง** wt=report  `
`
    - POSS100 รายงานกำไรขาดทุนตามบิล wt=report  `/reportdefault/POSS/100/filter_pos_sfg.jsp?reportType=B&reportCode=POSS100&reportName=รายงานกำไรขาดทุนตามบิล
`
    - POSS101 รายงานกำไรขาดทุนตามบิล ขาย + ส่งมอบงานสั่งทำ wt=report  `/reportdefault/POSS/101/filter_pos_sfg.jsp?reportType=B&reportCode=POSS101&reportName=รายงานกำไรขาดทุนตามบิล ข`
    - POSS102 สรุปกำไรขาดทุนตามบิล wt=report  `/reportdefault/POSS/102/filter_pos_sfg.jsp?reportType=B&reportCode=POSS102&reportName=สรุปกำไรขาดทุนตามบิล
`
    - POSS103 Download ข้อมูลสินค้า wt=report  `/reportdefault/POSS/103/filter_download_material.jsp?reportsqlCode=POSS103
`
    - POSS104 Print Barcode ป้ายสินค้า wt=report  `/reportdefault/POSS/104/filter_barcode.jsp
`
    - POSS105 ราคาทอง Company Price wt=report  `/reportdefault/POSS/105/filter_company_price.jsp?reportCode=POSS105&reportName=ราคาทอง Company Price
`
- **รายงาน POS ขายหน้าร้าน** wt=report  `
`
  - **รายงานขาย** wt=report  `
`
    - POSR10 รายละเอียดยอดขาย - ตามจุดขาย wt=report  `/reportdefault/POSR/10/filter_pos_listing_B.jsp?reportType=B&reportCode=POSR10&reportName=รายละเอียดยอดขาย - ต`
    - POSR11 สรุปยอดขาย - ตามจุดขาย wt=report  `/reportdefault/POSR/11/filter_pos_listing_thirdparty_groupoutlet.jsp?reportCode=POSR11&reportName=สรุปยอดขาย -`
    - POSR12 สรุปยอดขาย - ตามวันที่ wt=report  `/reportdefault/POSR/12/filter_pos_listing.jsp?reportCode=POSR12&reportName=สรุปยอดขาย - ตามวันที่
`
    - POSR13 สรุปยอดขาย - แยกเงินรับแทน wt=report  `/reportdefault/POSR/13/filter_pos_listing_thirdparty.jsp?reportCode=POSR13&reportName=สรุปยอดขาย - แยกเงินรับแ`
  - **รายงานปิดสิ้นวัน** wt=report  `
`
    - POSR20 รายละเอียดปิดสิ้นวัน - ตามวันที่ wt=report  `/reportdefault/POSR/20/filter_posr20.jsp?reportCode=POSR20&reportName=รายละเอียดปิดสิ้นวัน - ตามวันที่
`
    - POSR21 รายละเอียดปิดสิ้นวัน - ตามจุดขาย wt=report  `/reportdefault/POSR/21/filter_posr21.jsp?reportCode=POSR21&reportName=รายละเอียดปิดสิ้นวัน - ตามจุดขาย
`
    - POSR22 สรุปยอดปิดสิ้นวัน - ตามวันที่ wt=report  `/reportdefault/POSR/22/filter_dayend_3.jsp?reportCode=POSR22&reportName=สรุปยอดปิดสิ้นวัน - ตามวันที่
`
    - POSR23 สรุปยอดปิดสิ้นวัน - ตามจุดขาย wt=report  `/reportdefault/POSR/23/filter_dayend_4.jsp?reportCode=POSR23&reportName=สรุปยอดปิดสิ้นวัน - ตามจุดขาย
`
    - POSR24 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ประจำวัน wt=report  `/reportdefault/POSR/24/filter_pos_listing_addDayEnd.jsp?reportCode=POSR24&reportName=ยอดรับชำระ POS เทียบปิดสิ`
    - POSR25 ยอดรับชำระ POS เทียบปิดสิ้นวัน - ตามช่วงวัน wt=report  `/reportdefault/POSR/25/filter_pos_listing_addMonthEnd.jsp?reportCode=POSR25&reportName=ยอดรับชำระ POS เทียบปิด`
  - **รายงานบัตรเครดิต - เงินโอน** wt=report  `
`
    - POSR30 รายงานขาย - รับบัตรเครดิต wt=report  `/reportdefault/POSR/30/filter_posr30.jsp?reportType=B&reportCode=POSR30&reportName=รายงานขาย - รับบัตรเครดิต
`
    - POSR31 รายงานขาย - รับเงินโอน wt=report  `/reportdefault/POSR/31/filter_posr31.jsp?reportType=B&reportCode=POSR31&reportName=รายงานขาย - รับเงินโอน
`
