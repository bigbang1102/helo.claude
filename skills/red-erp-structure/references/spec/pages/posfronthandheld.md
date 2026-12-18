# หน้า JSP: `posfronthandheld`

16 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/posfronthandheld/changetable.jsp`

- 153 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfronthandheld/checkbillpos.jsp`

- 136 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/control/workflow?action=doRequest&bp_Name=TakeOrder&pi_ID=1001022&bp_FlowID=3&count=1&txNo=Saleorder:1011-0083&txType=Saleorder&sourceMode=single&item0=Saleorder:1011-0083&itemType0=Saleorder`

## `WEB-INF/jsp/posfronthandheld/createlistsoupdate.jsp`

- 283 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfronthandheld/createso.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 85 บรรทัด
- พารามิเตอร์: `actions`, `tablename`, `numguest`
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`, `so.jsp`

## `WEB-INF/jsp/posfronthandheld/createsoupdate.jsp`

- ชื่อ/หัวข้อ: RED SYSTEM · 92 บรรทัด
- พารามิเตอร์: `actions`, `tablename`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menudetailcenterpos.jsp`

## `WEB-INF/jsp/posfronthandheld/editbill.jsp`

- 281 บรรทัด
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfronthandheld/mainmenupos.jsp`

- 23 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/top.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menutabledetailcenterpos.jsp`, `/jsp/posfront/menudetailrightpos.jsp`

## `WEB-INF/jsp/posfronthandheld/mainpanelpagepos.jsp`

- 501 บรรทัด
- include: `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`, `opentable.jsp`, `createlistsoupdate.jsp`, `menudetailcenterpos.jsp`, `menutabledetailcenterpos.jsp`, `changetable.jsp`, `checkbillpos.jsp`, `paymentbillpos.jsp`

## `WEB-INF/jsp/posfronthandheld/mainpanelpos.jsp`

- 152 บรรทัด
- Facade: `SaleorderFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `createlistsoupdate.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `createlistsoupdate.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfronthandheld/menudetailcenterpos.jsp`

- 210 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfronthandheld/menudetailrightpos.jsp`

- ชื่อ/หัวข้อ: left pane · 123 บรรทัด
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/posfront/so.jsp`, `/jsp/posfront/menudetailcenterpos.jsp`, `/jsp/posfront/checkbillpos.jsp`

## `WEB-INF/jsp/posfronthandheld/menutabledetailcenterpos.jsp`

- 296 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfronthandheld/opentable.jsp`

- 161 บรรทัด
- Facade: `SaleorderFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`
- URL ภายนอก: `http://10.4.4.69:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=TakeOrder&bp_FlowID=1&externalinitialparameter=refDocNo|string|yyyyyy`

## `WEB-INF/jsp/posfronthandheld/paymentbillpos.jsp`

- 514 บรรทัด
- Facade: `RvFacade`
- เรียกหน้าอื่น: `/jsp/wf/wf-autoselectsource-xml.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfronthandheld/printorder.jsp`

- 185 บรรทัด
- พารามิเตอร์: `saleorderupdateTxno`, `repage`, `txno_pdo`
- Facade: `PdoFacade`, `KitchenFacade`, `SaleorderFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`

## `WEB-INF/jsp/posfronthandheld/so.jsp`

- 118 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `key`, `type`, `materialcode`, `materialname`, `quantity`
- Facade: `SaleorderupdateFacade`
- เรียกหน้าอื่น: `menutabledetailcenterpos.jsp`

