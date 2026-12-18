# หน้า JSP: `acewebservice/apitrade`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/apitrade/api_create_interestRateCalculation.jsp`

- 577 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `arar`, `ararmaterialitem`, `ggwinterestratecalculationggwinterestratecalculation`, `ggwoverdueorderggwoverdueorder`, `inbounddeliveryinbounddelivery`, `popo`, `popomaterialitem`, `saleordersaleorder`, `traderpartnertraderpartner`
- Facade: `WFControllerFacade`, `GgwinterestratecalculationFacade`, `GgwoverdueorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_GGW_OverdueOrder`, `GEN_GGW_InterestRateCalculation`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

## `acewebservice/apitrade/api_create_interestRateCalculation_AP7.jsp`

- 573 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `apap`, `apapmaterialitem`, `ggwinterestratecalculationggwinterestratecalculation`, `ggwoverdueorderggwoverdueorder`, `outbounddeliveryoutbounddelivery`, `popo`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `traderpartnertraderpartner`
- Facade: `WFControllerFacade`, `GgwinterestratecalculationFacade`, `GgwoverdueorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_GGW_OverdueOrder_AP7`, `GEN_GGW_InterestRateCalculation`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`, `api_create_interestRateCalculation.jsp`

## `acewebservice/apitrade/apitrade.jsp`

- 11 บรรทัด
- พารามิเตอร์: `AuthorizationKey`, `nameSpace`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizeTrade/tradeinterfacereportjson.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizeTrade/tradeinterfacereportjson.jsp`

## `acewebservice/apitrade/tradex_call_webhook.jsp`

- 235 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `temp_api_export_webhook_goldx`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `APIRestfulConnector.processAPICallout_post`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

## `acewebservice/apitrade/tradex_confirm_GI46.jsp`

- 221 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txdate`, `nameSpace`
- อ่านตาราง: `gigi`, `gigimaterialitem`
- Facade: `WFControllerFacade`, `GiFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `MMFunction.checkStockdetail`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

## `acewebservice/apitrade/tradex_sendmail_process.jsp`

- 565 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `ggwkyccorporationggwkyccorporation`, `popo`, `saleordersaleorder`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `<%=st_URL%>`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `wf-sendmail-pdf.jsp`, `sendmail_process.jsp`

