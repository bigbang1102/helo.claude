# หน้า JSP: `posfront`

51 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/posfront/cancelcheckbill.jsp`

- 180 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/cancelposrv.jsp`

- 209 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/cancelrv.jsp`

- 181 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/canceltable.jsp`

- 156 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`

## `WEB-INF/jsp/posfront/change_value_material.jsp`

- 173 บรรทัด
- พารามิเตอร์: `action`, `dataDetailOrderNo`, `saleorder_txno`, `covercount`
- Facade: `SaleorderFacade`

## `WEB-INF/jsp/posfront/changetable.jsp`

- 220 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/posfront/combinetable.jsp`, `/jsp/posfront/combinefood.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront/check_vouchertype_amount.jsp`

- ชื่อ/หัวข้อ: Customize · 278 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `voucherTypeCode`, `table_name`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `vouchertypevouchertype`, `vouchertypevouchertypematerialsubgroupitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/checkavailabletable.jsp`

- 67 บรรทัด
- พารามิเตอร์: `tableCode`
- อ่านตาราง: `saleordersaleorder`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/posfront/checkbillpos.jsp`

- 436 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`, `/jsp/posfront/change_value_material.jsp`, `/jsp/posfront/printcheckbillpos2.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/posfront/choosematerialset.jsp`

- 207 บรรทัด
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/combinefood.jsp`

- 438 บรรทัด
- พารามิเตอร์: `from_txno`, `to_txno`, `listDetailorderNo`, `tablename`, `action`
- อ่านตาราง: `saleordersaleorder`, `wfmonitoring`
- Facade: `SaleorderFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/posfront/combinetable.jsp`

- 388 บรรทัด
- พารามิเตอร์: `txno`, `tablename`, `txnoList`, `action`
- อ่านตาราง: `saleordersaleorder`, `wfmonitoring`
- Facade: `SaleorderFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/posfront/commandSql.jsp`

- 47 บรรทัด
- พารามิเตอร์: `sqlcommand`, `tabletype`, `txtype`, `processmonth`, `processyear`, `lastcount`
- เขียนตาราง: `insert wfdocperiodcounter`, `update wfdocperiodcounter`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/createlistsoupdate.jsp`

- 765 บรรทัด
- Facade: `SystemparameterFacade`, `SaleorderupdateFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `printorder.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/posfront/poscallprintserver.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`
- URL ภายนอก: `http://192.168.7.11:8080/red/jsp/posfront/outtoprinter2.jsp?selectPrint=order`, `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront/createso.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 85 บรรทัด
- พารามิเตอร์: `actions`, `tablename`, `numguest`
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`, `so.jsp`

## `WEB-INF/jsp/posfront/createsoupdate.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 92 บรรทัด
- พารามิเตอร์: `actions`, `tablename`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`

## `WEB-INF/jsp/posfront/editbill.jsp`

- 281 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront/food.jsp`

- 30 บรรทัด
- พารามิเตอร์: `imgsrc`

## `WEB-INF/jsp/posfront/index.jsp`

- 116 บรรทัด
- พารามิเตอร์: `outlet`, `bpname`, `action`
- อ่านตาราง: `outletoutlet`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/mainmenupos.jsp`

- 23 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/top.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menutabledetailcenterpos.jsp`, `/jsp/posfront/menudetailrightpos.jsp`

## `WEB-INF/jsp/posfront/mainpanelpagepos.jsp`

- 1631 บรรทัด
- Facade: `OutletFacade`
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/logoutpos.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-update-worklist.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`
- URL ภายนอก: `http://localhost:8080/red/control/mainmenupos`

## `WEB-INF/jsp/posfront/mainpanelpos.jsp`

- 513 บรรทัด
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`

## `WEB-INF/jsp/posfront/memberdiscount.jsp`

- 127 บรรทัด
- พารามิเตอร์: `type`, `rate`, `cash`, `discountType`
- อ่านตาราง: `membertypemembertype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/menudetailcenterboxpos.jsp`

- 325 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront/menudetailcenterpos.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/menudetailcenterpos.jsp`

- 668 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/menudetailcenterpos2.jsp`

- 444 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront/menutabledetailcenterpos.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/menudetailrightpos.jsp`

- ชื่อ/หัวข้อ: left pane · 123 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menudetailcenterpos.jsp`, `/jsp/posfront/checkbillpos.jsp`

## `WEB-INF/jsp/posfront/menutabledetailcenterpos.jsp`

- 446 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfront/onsaveing.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/posfront/opentable.jsp`

- 350 บรรทัด
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/posfront/checkavailabletable.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront/other.jsp`

- 295 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/wf/wf-update-worklist.jsp`, `/jsp/posfront/printcheckbillpos2.jsp`, `/jsp/posfront/printcoupon.jsp`, `/jsp/posfront/updatesaleorder.jsp`, `/jsp/posfront/poslock.jsp`, `/jsp/checkSystemStatus.jsp`

## `WEB-INF/jsp/posfront/outtoprintcoupon.jsp`

- 308 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `freecoupon`, `printno_from`, `printno_to`, `chk`, `free`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `users`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/outtoprinter.jsp`

- 287 บรรทัด
- พารามิเตอร์: `selectPrint`, `selectPdotxno`, `selectRvtxno`
- อ่านตาราง: `kitchenkitchen`, `posprinttoorder`, `posprinttoreceipt`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update posprinttoorder`, `update posprinttoreceipt`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/outtoprinter2.jsp`

- 371 บรรทัด
- พารามิเตอร์: `selectPrint`, `selectPdotxno`, `selectRvtxno`
- อ่านตาราง: `kitchenkitchen`, `posprinttoorder`, `posprinttoreceipt`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update posprinttoorder`, `update posprinttoreceipt`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/paymentbillpos.jsp`

- 1870 บรรทัด
- Facade: `PosrvFacade`
- เรียกหน้าอื่น: `/jsp/posfront/printcheckbillpos2.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/posfront/select_vouchertype.jsp`, `/jsp/posfront/select_credittype.jsp`, `/jsp/posfront/printreceipt.jsp`, `/jsp/posfront/debug_timestamp.jsp`, `/jsp/posfront/commandSql.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/posfront/poscallprintserver.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`, `memberdiscount.jsp`
- URL ภายนอก: `http://192.168.7.11:8080/red/jsp/posfront/outtoprinter2.jsp?selectPrint=receipt`

## `WEB-INF/jsp/posfront/poscallprintserver.jsp`

- 42 บรรทัด
- พารามิเตอร์: `selectPrint`
- Facade: `SystemparameterFacade`

## `WEB-INF/jsp/posfront/poslock.jsp`

- ชื่อ/หัวข้อ: Select CreditType · 182 บรรทัด
- พารามิเตอร์: `originalDate`
- อ่านตาราง: `employeeemployee`, `posrvposrv`
- Facade: `OutletFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/control/index.jsp`

## `WEB-INF/jsp/posfront/printcheckbillpos.jsp`

- ชื่อ/หัวข้อ: Customize · 234 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `SaleorderFacade`, `MaterialFacade`

## `WEB-INF/jsp/posfront/printcheckbillpos2.jsp`

- ชื่อ/หัวข้อ: Customize · 331 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `printcheckbilldiscount`, `print_checkbill_discount_paymentprice`, `print_checkbill_discount_paymentdiscount`, `print_checkbill_discount_paymenttotaldiscount`, `print_checkbill_discount_paymenttotalvatamount`, `print_checkbill_discount_paymenttotalnetamonut`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `SaleorderFacade`, `MaterialFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/printcheckbillpos3.jsp`

- ชื่อ/หัวข้อ: Customize · 234 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `SaleorderFacade`, `MaterialFacade`

## `WEB-INF/jsp/posfront/printcheckbillpos6.jsp`

- ชื่อ/หัวข้อ: Customize · 331 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `printcheckbilldiscount`, `print_checkbill_discount_paymentprice`, `print_checkbill_discount_paymentdiscount`, `print_checkbill_discount_paymenttotaldiscount`, `print_checkbill_discount_paymenttotalvatamount`, `print_checkbill_discount_paymenttotalnetamonut`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `SaleorderFacade`, `MaterialFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/printcoupon.jsp`

- 196 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/posfront/outtoprintcoupon.jsp`

## `WEB-INF/jsp/posfront/printorder.jsp`

- 372 บรรทัด
- พารามิเตอร์: `saleorderupdateTxno`, `saleorderupdateFlow_refdocno`, `repage`, `txno_pdo`
- อ่านตาราง: `materialmaterial`, `pdopdo`, `pdopdomaterialitem`, `salebomsalebom`, `saleorderupdatesaleorderupdate`, `salepricelistsalepricelist`, `salepricelistsalepricelistpricelistitem`, `unitofmeasureunitofmeasure`
- Facade: `PdoFacade`, `KitchenFacade`, `SaleorderupdateFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/posfront/printorder.jsp?saleorderupdateFlow_refdocno=Saleorder:1012-0079&repage=y`

## `WEB-INF/jsp/posfront/printreceipt.jsp`

- 317 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `posrvposrv`
- Facade: `SystemparameterFacade`, `WFUtilityFacade`, `PosrvFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/report.jsp`

- 75 บรรทัด
- เรียกหน้าอื่น: `/control/index.jsp`

## `WEB-INF/jsp/posfront/report2.jsp`

- 75 บรรทัด
- เรียกหน้าอื่น: `/control/index.jsp`

## `WEB-INF/jsp/posfront/select_credittype.jsp`

- ชื่อ/หัวข้อ: Select CreditType · 207 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `payamount`
- อ่านตาราง: `systemparametersystemparameterparamitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront/select_vouchertype.jsp`

- ชื่อ/หัวข้อ: Select VoucherType · 106 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `check_vouchertype_amount.jsp`

## `WEB-INF/jsp/posfront/so.jsp`

- 118 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `key`, `type`, `materialcode`, `materialname`, `quantity`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menutabledetailcenterpos.jsp`

## `WEB-INF/jsp/posfront/updatebusinessparner.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM UPDATE BUSINESSPARTNER · 51 บรรทัด
- พารามิเตอร์: `actions`
- Facade: `BusinesspartnerFacade`

## `WEB-INF/jsp/posfront/updatesaleorder.jsp`

- 209 บรรทัด
- พารามิเตอร์: `action`, `saleorder_txno`, `covercount`, `tour_guide_code`, `guide_bring`
- Facade: `BusinesspartnerFacade`, `SaleorderFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

