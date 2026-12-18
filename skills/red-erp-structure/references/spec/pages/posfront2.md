# หน้า JSP: `posfront2`

60 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/posfront2/addCustomerIntoSaleorder.jsp`

- 177 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront2/addMemberIntoSaleorder2.jsp`

## `WEB-INF/jsp/posfront2/addMemberIntoSaleorder.jsp`

- 294 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/posfront2/addMemberIntoSaleorder2.jsp`

## `WEB-INF/jsp/posfront2/addMemberIntoSaleorder2.jsp`

- 47 บรรทัด
- พารามิเตอร์: `saleorder_txno`, `memberCode`, `customer_name`
- Facade: `BusinesspartnerFacade`, `SaleorderFacade`

## `WEB-INF/jsp/posfront2/cancelcheckbill.jsp`

- 333 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/cancelposrv.jsp`

- 475 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/cancelrv.jsp`

- 181 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/canceltable.jsp`

- 239 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`

## `WEB-INF/jsp/posfront2/change_value_material.jsp`

- 173 บรรทัด
- พารามิเตอร์: `action`, `dataDetailOrderNo`, `saleorder_txno`, `covercount`
- Facade: `SaleorderFacade`

## `WEB-INF/jsp/posfront2/changetable.jsp`

- 394 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/posfront2/combinetable.jsp`, `/jsp/posfront2/combinefood.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront2/check_vouchertype_amount.jsp`

- ชื่อ/หัวข้อ: Customize · 278 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `voucherTypeCode`, `table_name`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `vouchertypevouchertype`, `vouchertypevouchertypematerialsubgroupitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/checkavailabletable.jsp`

- 67 บรรทัด
- พารามิเตอร์: `tableCode`
- อ่านตาราง: `saleordersaleorder`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/posfront2/checkbillpos.jsp`

- 474 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`, `/jsp/posfront2/change_value_material.jsp`, `/jsp/posfront2/printcheckbillpos2.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/posfront2/choosematerialset.jsp`

- 207 บรรทัด
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/combinefood.jsp`

- 751 บรรทัด
- พารามิเตอร์: `from_txno`, `to_txno`, `listDetailorderNo`, `tablename`, `action`
- อ่านตาราง: `saleordersaleorder`, `wfmonitoring`
- Facade: `SaleorderFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/posfront2/combinetable.jsp`

- 575 บรรทัด
- พารามิเตอร์: `txno`, `tablename`, `txnoList`, `action`
- อ่านตาราง: `saleordersaleorder`, `wfmonitoring`
- Facade: `SaleorderFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/posfront2/commandSql.jsp`

- 47 บรรทัด
- พารามิเตอร์: `sqlcommand`, `tabletype`, `txtype`, `processmonth`, `processyear`, `lastcount`
- เขียนตาราง: `insert wfdocperiodcounter`, `update wfdocperiodcounter`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/createlistsoupdate.jsp`

- 1322 บรรทัด
- Facade: `SystemparameterFacade`, `SaleorderupdateFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `printorder.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/posfront2/poscallprintserver.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`
- URL ภายนอก: `http://192.168.7.11:8080/red/jsp/posfront2/outtoprinter2.jsp?selectPrint=order`, `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront2/createso.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 85 บรรทัด
- พารามิเตอร์: `actions`, `tablename`, `numguest`
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`, `so.jsp`

## `WEB-INF/jsp/posfront2/createsoupdate.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 92 บรรทัด
- พารามิเตอร์: `actions`, `tablename`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`

## `WEB-INF/jsp/posfront2/editbill.jsp`

- 281 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront2/food.jsp`

- 30 บรรทัด
- พารามิเตอร์: `imgsrc`

## `WEB-INF/jsp/posfront2/index.jsp`

- 118 บรรทัด
- พารามิเตอร์: `outlet`, `bpname`, `action`
- อ่านตาราง: `outletoutlet`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/logoutpos2.jsp`

- ชื่อ/หัวข้อ: LogOut · 26 บรรทัด
- พารามิเตอร์: `outlet`, `bpname`, `action`

## `WEB-INF/jsp/posfront2/mainmenupos.jsp`

- 23 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/top.jsp`, `/jsp/posfront2/so.jsp`, `/jsp/posfront2/menutabledetailcenterpos.jsp`, `/jsp/posfront2/menudetailrightpos.jsp`

## `WEB-INF/jsp/posfront2/mainpanelpagepos.jsp`

- 2913 บรรทัด
- Facade: `OutletFacade`
- include: `opentable.jsp`, `menudetailcenterpos.jsp`, `createlistsoupdate.jsp`, `paymentbillpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`, `modifierpagepos.jsp` … (+4)
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/logoutpos.jsp`, `/jsp/posfront2/logoutpos2.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-update-worklist.jsp`, `opentable.jsp`, `menudetailcenterpos.jsp`, `createlistsoupdate.jsp`, `paymentbillpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`, `modifierpagepos.jsp` … (+4)
- URL ภายนอก: `http://10.4.4.119:8080/red/jsp/wf/wf-autoselectsource-xml.jsp?pi_ID=1031154&bp_FlowID=6&bp_Name=TakeOrder2&listdetail=MaterialItem%7C200%7C300%7C400%7C500%7C600%7C`, `http://localhost:8080/red/control/mainmenupos`, `http://www.entheosweb.com/tutorials/css/default.asp`, `http://www.entheosweb.com/`

## `WEB-INF/jsp/posfront2/mainpanelpagepos2.jsp`

- 2888 บรรทัด
- Facade: `OutletFacade`
- include: `opentable.jsp`, `menudetailcenterpos.jsp`, `createlistsoupdate.jsp`, `paymentbillpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`, `modifierpagepos.jsp` … (+4)
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/logoutpos.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-update-worklist.jsp`, `opentable.jsp`, `menudetailcenterpos.jsp`, `createlistsoupdate.jsp`, `paymentbillpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `other.jsp`, `canceltable.jsp`, `choosematerialset.jsp`, `cancelposrv.jsp`, `report.jsp`, `cancelcheckbill.jsp`, `onsaveing.jsp`, `modifierpagepos.jsp`, `recallpagepos.jsp` … (+3)
- URL ภายนอก: `http://10.4.4.119:8080/red/jsp/wf/wf-autoselectsource-xml.jsp?pi_ID=1031154&bp_FlowID=6&bp_Name=TakeOrder2&listdetail=MaterialItem%7C200%7C300%7C400%7C500%7C600%7C`, `http://localhost:8080/red/control/mainmenupos`, `http://www.entheosweb.com/tutorials/css/default.asp`, `http://www.entheosweb.com/`

## `WEB-INF/jsp/posfront2/mainpanelpos.jsp`

- 513 บรรทัด
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`

## `WEB-INF/jsp/posfront2/memberdiscount.jsp`

- 461 บรรทัด
- พารามิเตอร์: `type`, `rate`, `cash`, `discountType`
- อ่านตาราง: `membertypemembertype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/menudetailcenterboxpos.jsp`

- 325 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront2/menudetailcenterpos.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/menudetailcenterpos.jsp`

- 2035 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/posfront2/addMemberIntoSaleorder.jsp`

## `WEB-INF/jsp/posfront2/menudetailcenterpos2.jsp`

- 444 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront2/menutabledetailcenterpos.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/menudetailrightpos.jsp`

- ชื่อ/หัวข้อ: left pane · 123 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/posfront2/so.jsp`, `/jsp/posfront2/menudetailcenterpos.jsp`, `/jsp/posfront2/checkbillpos.jsp`

## `WEB-INF/jsp/posfront2/menutabledetailcenterpos.jsp`

- 661 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/modifierpagepos.jsp`

- 178 บรรทัด

## `WEB-INF/jsp/posfront2/onsaveing.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/posfront2/opentable.jsp`

- 582 บรรทัด
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/posfront2/checkavailabletable.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfront2/other.jsp`

- 410 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/wf/wf-update-worklist.jsp`, `/jsp/posfront2/printcheckbillpos2.jsp`, `/jsp/posfront2/printcoupon.jsp`, `/jsp/posfront2/updatesaleorder.jsp`, `/jsp/posfront2/poslock.jsp`, `/jsp/checkSystemStatus.jsp`

## `WEB-INF/jsp/posfront2/outtoprintcoupon.jsp`

- 308 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `freecoupon`, `printno_from`, `printno_to`, `chk`, `free`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `users`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/outtoprinter.jsp`

- 287 บรรทัด
- พารามิเตอร์: `selectPrint`, `selectPdotxno`, `selectRvtxno`
- อ่านตาราง: `kitchenkitchen`, `posprinttoorder`, `posprinttoreceipt`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update posprinttoorder`, `update posprinttoreceipt`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/outtoprinter2.jsp`

- 371 บรรทัด
- พารามิเตอร์: `selectPrint`, `selectPdotxno`, `selectRvtxno`
- อ่านตาราง: `kitchenkitchen`, `posprinttoorder`, `posprinttoreceipt`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update posprinttoorder`, `update posprinttoreceipt`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/paymentbillpos.jsp`

- 2174 บรรทัด
- Facade: `PosrvFacade`
- เรียกหน้าอื่น: `/jsp/posfront2/printcheckbillpos2.jsp`, `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/posfront2/select_vouchertype.jsp`, `/jsp/posfront2/select_credittype.jsp`, `/jsp/posfront2/printreceipt.jsp`, `/jsp/posfront2/debug_timestamp.jsp`, `/jsp/posfront2/commandSql.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/posfront2/poscallprintserver.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`, `memberdiscount.jsp`
- URL ภายนอก: `http://192.168.7.11:8080/red/jsp/posfront2/outtoprinter2.jsp?selectPrint=receipt`

## `WEB-INF/jsp/posfront2/poscallprintserver.jsp`

- 42 บรรทัด
- พารามิเตอร์: `selectPrint`
- Facade: `SystemparameterFacade`

## `WEB-INF/jsp/posfront2/poslock.jsp`

- ชื่อ/หัวข้อ: Select CreditType · 182 บรรทัด
- พารามิเตอร์: `originalDate`
- อ่านตาราง: `employeeemployee`, `posrvposrv`
- Facade: `OutletFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/control/index.jsp`

## `WEB-INF/jsp/posfront2/printcheckbillpos.jsp`

- ชื่อ/หัวข้อ: Customize · 234 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `SaleorderFacade`, `MaterialFacade`

## `WEB-INF/jsp/posfront2/printcheckbillpos2.jsp`

- ชื่อ/หัวข้อ: Customize · 331 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `printcheckbilldiscount`, `print_checkbill_discount_paymentprice`, `print_checkbill_discount_paymentdiscount`, `print_checkbill_discount_paymenttotaldiscount`, `print_checkbill_discount_paymenttotalvatamount`, `print_checkbill_discount_paymenttotalnetamonut`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `SaleorderFacade`, `MaterialFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/printcheckbillpos3.jsp`

- ชื่อ/หัวข้อ: Customize · 234 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `SaleorderFacade`, `MaterialFacade`

## `WEB-INF/jsp/posfront2/printcheckbillpos6.jsp`

- ชื่อ/หัวข้อ: Customize · 331 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `printcheckbilldiscount`, `print_checkbill_discount_paymentprice`, `print_checkbill_discount_paymentdiscount`, `print_checkbill_discount_paymenttotaldiscount`, `print_checkbill_discount_paymenttotalvatamount`, `print_checkbill_discount_paymenttotalnetamonut`
- อ่านตาราง: `materialmaterial`, `materialsubgroupmaterialsubgroup`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `SaleorderFacade`, `MaterialFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/printcoupon.jsp`

- 196 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/posfront2/outtoprintcoupon.jsp`

## `WEB-INF/jsp/posfront2/printorder.jsp`

- 372 บรรทัด
- พารามิเตอร์: `saleorderupdateTxno`, `saleorderupdateFlow_refdocno`, `repage`, `txno_pdo`
- อ่านตาราง: `materialmaterial`, `pdopdo`, `pdopdomaterialitem`, `salebomsalebom`, `saleorderupdatesaleorderupdate`, `salepricelistsalepricelist`, `salepricelistsalepricelistpricelistitem`, `unitofmeasureunitofmeasure`
- Facade: `PdoFacade`, `KitchenFacade`, `SaleorderupdateFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/posfront2/printorder.jsp?saleorderupdateFlow_refdocno=Saleorder:1012-0079&repage=y`

## `WEB-INF/jsp/posfront2/printreceipt.jsp`

- 317 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `posrvposrv`
- Facade: `SystemparameterFacade`, `WFUtilityFacade`, `PosrvFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/recallpagepos.jsp`

- 672 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`

## `WEB-INF/jsp/posfront2/report.jsp`

- 190 บรรทัด
- เรียกหน้าอื่น: `/control/index.jsp`

## `WEB-INF/jsp/posfront2/report2.jsp`

- 75 บรรทัด
- เรียกหน้าอื่น: `/control/index.jsp`

## `WEB-INF/jsp/posfront2/select_credittype.jsp`

- ชื่อ/หัวข้อ: Select CreditType · 207 บรรทัด
- พารามิเตอร์: `saleorderTxno`, `payamount`
- อ่านตาราง: `systemparametersystemparameterparamitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfront2/select_vouchertype.jsp`

- ชื่อ/หัวข้อ: Select VoucherType · 106 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- อ่านตาราง: `materialmaterial`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `check_vouchertype_amount.jsp`

## `WEB-INF/jsp/posfront2/so.jsp`

- 118 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `key`, `type`, `materialcode`, `materialname`, `quantity`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menutabledetailcenterpos.jsp`

## `WEB-INF/jsp/posfront2/successlogin.jsp`

- 21 บรรทัด

## `WEB-INF/jsp/posfront2/updateGuestsIntoSaleorder.jsp`

- 44 บรรทัด
- พารามิเตอร์: `saleorder_txno`, `covercount`, `tour_guide_code`, `guide_bring`
- Facade: `BusinesspartnerFacade`, `SaleorderFacade`

## `WEB-INF/jsp/posfront2/updatebusinessparner.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM UPDATE BUSINESSPARTNER · 51 บรรทัด
- พารามิเตอร์: `actions`
- Facade: `BusinesspartnerFacade`

## `WEB-INF/jsp/posfront2/updatesaleorder.jsp`

- 268 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml2.jsp`, `/jsp/posfront2/updateGuestsIntoSaleorder.jsp`

