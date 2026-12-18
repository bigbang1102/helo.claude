# หน้า JSP: `acewebservice/posgoldapiprocess`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/posgoldapiprocess/buy-goldsaving.jsp`

- 1238 บรรทัด · ตอบ JSON
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`
- Facade: `WFControllerFacade`, `PosoutbounddeliveryFacade`, `EmployeeFacade`, `OutletFacade`, `BranchFacade`, `SaleorderFacade`, `GoldsavingFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.getSystemParameter`, `GoldFunction.getGoldAssociationPriceByMattype`, `GoldFunction.getGoldAssociationPrice`, `APIRestfulConnector.processAPICallout`
- BP ที่อ้าง: `GEN_POS_001_POSOB`, `GEN_GS_001_Goldsaving`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `pos_manage_maincustomerkey.jsp`, `/red/acewebservice/posgoldapiprocess/sendgoldsavingnotifynio.jsp`, `api_process_callout.jsp`

## `acewebservice/posgoldapiprocess/getgoldsavingbalance.jsp`

- 166 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `x-api-key`, `page`, `pageSize`, `account_type`, `m`, `businesspartnerCode`
- อ่านตาราง: `kyccustomerkyccustomer`, `taxinvoiceinfotaxinvoiceinfo`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- URL ภายนอก: `https://xxxx/red/acewebservice/accountprocess/glprocessformatGetData.jsp?endpoint=xxx&nameSpace=&apikey=`

## `acewebservice/posgoldapiprocess/getgoldsavinghistory.jsp`

- 196 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `x-api-key`, `page`, `pageSize`, `account_type`, `status`, `m`, `start_date`, `end_date`, `businesspartnerCode`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `acewebservice/posgoldapiprocess/getgoldsavingtransactiondetail.jsp`

- 204 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `doc_no`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `acewebservice/posgoldapiprocess/pos_apifunction.jsp`

- 703 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

## `acewebservice/posgoldapiprocess/sendgoldsavingnotifynio.jsp`

- 44 บรรทัด · ตอบ JSON
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`
- URL ภายนอก: `http://uatgolderp.acecloud.co.th:1080/nioapicall/public/ecommerce-goldsaving-notification/v1/notify-goldsaving-msg`, `https://gs.ngg-eservice.net/ecommerce-goldsaving-notification/v1/notify-goldsaving-msg`, `http://uatgolderp.acecloud.co.th:1081/uatnioapicall/public/ecommerce-goldsaving-notification/v1/notify-goldsaving-msg`, `http://118.172.229.221:10180/nioapicall/public/ecommerce-goldsaving-notification/v1/notify-goldsaving-msg`

