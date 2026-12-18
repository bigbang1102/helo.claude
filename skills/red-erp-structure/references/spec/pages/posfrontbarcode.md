# หน้า JSP: `posfrontbarcode`

24 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/posfrontbarcode/changetable.jsp`

- 182 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfrontbarcode/checkbillpos.jsp`

- 165 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`, `/jsp/posfront/printcheckbillpos.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/control/workflow?action=doRequest&bp_Name=TakeOrder&pi_ID=1001022&bp_FlowID=3&count=1&txNo=Saleorder:1011-0083&txType=Saleorder&sourceMode=single&item0=Saleorder:1011-0083&itemType0=Saleorder`

## `WEB-INF/jsp/posfrontbarcode/createlistsoupdate.jsp`

- 376 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/posfront/printorder.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/posfront/outtoprinter.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfrontbarcode/createso.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 85 บรรทัด
- พารามิเตอร์: `actions`, `tablename`, `numguest`
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`, `so.jsp`

## `WEB-INF/jsp/posfrontbarcode/createsoupdate.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 92 บรรทัด
- พารามิเตอร์: `actions`, `tablename`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`

## `WEB-INF/jsp/posfrontbarcode/editbill.jsp`

- 281 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfrontbarcode/food.jsp`

- 30 บรรทัด
- พารามิเตอร์: `imgsrc`

## `WEB-INF/jsp/posfrontbarcode/mainmenupos.jsp`

- 23 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/top.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menutabledetailcenterpos.jsp`, `/jsp/posfront/menudetailrightpos.jsp`

## `WEB-INF/jsp/posfrontbarcode/mainpanelpagepos.jsp`

- 721 บรรทัด
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `testbarcode.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`, `onsaveing.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `testbarcode.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`, `onsaveing.jsp`

## `WEB-INF/jsp/posfrontbarcode/mainpanelpos.jsp`

- 513 บรรทัด
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`

## `WEB-INF/jsp/posfrontbarcode/menudetailcenterboxpos.jsp`

- 325 บรรทัด
- เรียกหน้าอื่น: `/jsp/posfront/menudetailcenterpos.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfrontbarcode/menudetailcenterpos.jsp`

- 364 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfrontbarcode/menudetailrightpos.jsp`

- ชื่อ/หัวข้อ: left pane · 123 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menudetailcenterpos.jsp`, `/jsp/posfront/checkbillpos.jsp`

## `WEB-INF/jsp/posfrontbarcode/menutabledetailcenterpos.jsp`

- 378 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfrontbarcode/onsaveing.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/posfrontbarcode/opentable.jsp`

- 190 บรรทัด
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfrontbarcode/outtoprinter.jsp`

- 192 บรรทัด
- พารามิเตอร์: `selectPrint`, `selectPdotxno`, `selectRvtxno`
- อ่านตาราง: `kitchenkitchen`, `posprinttoorder`, `posprinttoreceipt`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update posprinttoorder`, `update posprinttoreceipt`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfrontbarcode/paymentbillpos.jsp`

- 925 บรรทัด
- Facade: `RvFacade`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/posfront/printreceipt.jsp`, `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/posfront/outtoprinter.jsp`, `/jsp/util/displayxml/displayreportmodelxml.jsp`

## `WEB-INF/jsp/posfrontbarcode/printcheckbillpos.jsp`

- ชื่อ/หัวข้อ: Customize · 190 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `SaleorderFacade`

## `WEB-INF/jsp/posfrontbarcode/printorder.jsp`

- 200 บรรทัด
- พารามิเตอร์: `saleorderupdateTxno`, `saleorderupdateFlow_refdocno`, `repage`, `txno_pdo`
- อ่านตาราง: `pdopdo`, `saleorderupdatesaleorderupdate`
- Facade: `PdoFacade`, `KitchenFacade`, `SaleorderupdateFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/posfront/printorder.jsp?saleorderupdateFlow_refdocno=Saleorder:1012-0079&repage=y`

## `WEB-INF/jsp/posfrontbarcode/printreceipt.jsp`

- 150 บรรทัด
- พารามิเตอร์: `saleorderTxno`
- Facade: `RvFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/posfrontbarcode/so.jsp`

- 118 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `key`, `type`, `materialcode`, `materialname`, `quantity`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menutabledetailcenterpos.jsp`

## `WEB-INF/jsp/posfrontbarcode/testbarcode.jsp`

- 94 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfrontbarcode/testbarcode2.jsp`

- ชื่อ/หัวข้อ: New Document · 50 บรรทัด
- เรียกหน้าอื่น: `testbarcode.jsp`

