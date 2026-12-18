# หน้า JSP: `acewebservice/posapiprocess`

28 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/posapiprocess/crm_api_create_contactactivity.jsp`

- 186 บรรทัด · ตอบ JSON
- อ่านตาราง: `leadlead`, `maincustomerkeymaincustomerkey`
- Facade: `WFControllerFacade`, `ContactactivityFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52013//red/acewebservice/posapiprocess/crm_api_create_contactactivity.jsp`

## `acewebservice/posapiprocess/gencode_master.jsp`

- 167 บรรทัด · ตอบ JSON
- อ่านตาราง: `redconfigautorunmastercode`
- เขียนตาราง: `insert redconfigautorunmastercode`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `AAFunction.getAutoGenerateCode`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `acewebservice/posapiprocess/goldpriceassociation.jsp`

- 94 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/posapiprocess/goldxCreateNettingERP.jsp`

- 555 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `MovementtypeFacade`, `MaterialFacade`, `UnitofmeasureFacade`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `acewebservice/posapiprocess/goldxGetStandardData.jsp`

- 4250 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `apikey`, `branchid`, `txdate`, `starttime`, `endtime`, `side`, `customerid`, `viewtype`, `pagesize`, `page`, `username`, `app`, `branchcode`, `ggwcustomerid`, `ggwproductcode`, `se_transaction_number`
- อ่านตาราง: `aboutusaboutus`, `apap`, `apapmaterialitem`, `arar`, `ararmaterialitem`, `businesspartnerbusinesspartner`, `contactuscontactus`, `customertypecustomertype`, `faqfaq`, `ggwnettingtradeggwnettingtrade`, `ggwnettingtradeggwnettingtradebuytradeitem`, `ggwnettingtradeggwnettingtradeinterestrateitem`, `ggwnettingtradeggwnettingtradeselltradeitem`, `ggwoverdueorderggwoverdueorder`, `glaccountglaccount`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `popo`, `popomaterialitem`, `position`, `postapsubledgerpostapsubledgermovement`, `postapsubledgerpostapsubledgersummary`, `postarsubledgerpostarsubledgermovement`, `postarsubledgerpostarsubledgersummary`, `pvpv`, `pvpvmaterialitem`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`, `saleordersaleordermaterialitem` … (+7)
- เขียนตาราง: `delete temp_tradex_portfolio_bu`, `delete temp_tradex_portfolio_se`, `insert temp_tradex_portfolio_bu`, `insert temp_tradex_portfolio_se`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `APIFunction.trustAllCertsHostnameVerifier`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `goldxGetStandardData.jsp.jsp`, `goldx_get_tran_se.jsp`, `goldx_get_sum_tran_bu_se.jsp`, `goldx_get_tran_bu.jsp`
- URL ภายนอก: `https://xxxx/red/acewebservice/posapiprocess/goldxGetStandardData.jsp?endpoint=xxx&nameSpace=`, `https://uatgwapis.goldgateway.co.th/oauth/getuserdetailbytoken`

## `acewebservice/posapiprocess/goldxGetStandardData_guess.jsp`

- 480 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `apikey`, `txdate`, `starttime`, `endtime`, `pagesize`, `page`
- อ่านตาราง: `aboutusaboutus`, `contactuscontactus`, `faqfaq`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `goldxGetStandardData_guess.jsp.jsp`, `goldx_get_sum_tran_bu_se.jsp`, `goldx_get_tran_bu.jsp`
- URL ภายนอก: `https://xxxx/red/acewebservice/posapiprocess/goldxGetStandardData_guess.jsp?endpoint=xxx&nameSpace=`

## `acewebservice/posapiprocess/goldx_get_sum_tran_bu_se.jsp`

- 384 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `txdate`, `customerid`
- อ่านตาราง: `apap`, `apsubledgerupdateapsubledgerupdate`, `arar`, `arsubledgerupdatearsubledgerupdate`, `arsubledgerupdatearsubledgerupdateglaccountitem`, `businesspartnerbusinesspartner`, `glaccountglaccount`, `popo`, `popomaterialitem`, `postapsubledgerpostapsubledgermovement`, `postapsubledgerpostapsubledgersummary`, `postarsubledgerpostarsubledgermovement`, `postarsubledgerpostarsubledgersummary`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `traderpartnertraderpartner`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `goldx_get_sum_tran_bu_se.jsp.jsp`
- URL ภายนอก: `https://uatgwerp.goldgateway.co.th/red/acewebservice/posapiprocess/goldx_get_sum_tran_bu_se.jsp?endpoint=gettransactionsumcheckorder&nameSpace=&txdate=2024-01-12&customerid=`

## `acewebservice/posapiprocess/goldx_get_tran_bu.jsp`

- 276 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `txdate`, `customerid`
- อ่านตาราง: `apap`, `arar`, `arsubledgerupdatearsubledgerupdate`, `arsubledgerupdatearsubledgerupdateglaccountitem`, `businesspartnerbusinesspartner`, `glaccountglaccount`, `postarsubledgerpostarsubledgermovement`, `postarsubledgerpostarsubledgersummary`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `traderpartnertraderpartner`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `goldx_get_tran_bu.jsp.jsp`
- URL ภายนอก: `https://uatgwerp.goldgateway.co.th/red/acewebservice/posapiprocess/goldx_get_tran_bu.jsp?endpoint=gettransactioncheckorderbu&nameSpace=&txdate=2024-01-12&customerid=`

## `acewebservice/posapiprocess/goldx_get_tran_se.jsp`

- 276 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `txdate`, `customerid`
- อ่านตาราง: `apap`, `apsubledgerupdateapsubledgerupdate`, `arar`, `businesspartnerbusinesspartner`, `glaccountglaccount`, `popo`, `popomaterialitem`, `postapsubledgerpostapsubledgermovement`, `postapsubledgerpostapsubledgersummary`, `traderpartnertraderpartner`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `goldx_get_tran_se.jsp.jsp`
- URL ภายนอก: `https://uatgwerp.goldgateway.co.th/red/acewebservice/posapiprocess/goldx_get_tran_se.jsp?endpoint=gettransactioncheckorderse&nameSpace=&txdate=2024-01-12&customerid=`

## `acewebservice/posapiprocess/monitoringGetData.jsp`

- 382 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `apikey`, `expression`, `keyvalues`, `txdate`, `starttime`, `endtime`, `pagesize`, `page`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `APIFunction.trustAllCertsHostnameVerifier`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `monitoringGetData.jsp.jsp`, `goldxGetStandardData.jsp`, `send_monitoring_callout_process_customize1.jsp`
- URL ภายนอก: `https://xxxx/red/acewebservice/posapiprocess/monitoringGetData.jsp?endpoint=xxx&nameSpace=`, `https://uatgwapis.goldgateway.co.th/oauth/getuserdetailbytoken`

## `acewebservice/posapiprocess/pos_apifunction.jsp`

- 285 บรรทัด · ตอบ JSON
- อ่านตาราง: `materialgroupmaterialgroup`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`

## `acewebservice/posapiprocess/pos_approve_process.jsp`

- 266 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`
- Facade: `WFControllerFacade`, `ApproveFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_confirm_document.jsp`

- 218 บรรทัด · ตอบ JSON
- อ่านตาราง: `users`
- Facade: `WFControllerFacade`, `AdjuststockFacade`, `WFUtilityFacade`
- BP ที่อ้าง: `GEN_MM_003_AdjustStock`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_create_material.jsp`

- 1452 บรรทัด · ตอบ JSON
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialtypeFacade`, `StoragelocationFacade`, `BranchFacade`, `DeliveryplaceFacade`, `BusinesspartnerFacade`, `MaterialFacade`, `PropertyFacade`, `MaterialgroupFacade`, `CharacteristicFacade`, `StandardcostFacade`, `BusinessPartnerFacade`, `InbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateItemProcess`
- BP ที่อ้าง: `GEN_PC_005`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `acewebservice/posapiprocess/pos_create_material_bfCalculate.jsp`

- 613 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `MaterialtypeFacade`, `BusinesspartnerFacade`, `StoragelocationFacade`, `BranchFacade`, `DeliveryplaceFacade`, `PropertyFacade`, `MaterialgroupFacade`, `CharacteristicFacade`, `MaterialFacade`, `BusinessPartnerFacade`, `InbounddeliveryFacade`
- BP ที่อ้าง: `GEN_PC_005`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_create_material.jsp`

## `acewebservice/posapiprocess/pos_list_matchvariant.jsp`

- 89 บรรทัด · ตอบ JSON
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `materialmaterialcharacteristicitem`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_list_material.jsp`

- 311 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `type`, `group`, `weight`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclasspropertyitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterialcharacteristicitem`, `materialtypematerialtype`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `post_list_material.jsp`

## `acewebservice/posapiprocess/pos_list_material_O2O.jsp`

- 316 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `type`, `group`, `weight`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclasspropertyitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterialcharacteristicitem`, `materialtypematerialtype`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `pos_list_material.jsp`, `post_list_material.jsp`

## `acewebservice/posapiprocess/pos_list_matgroup.jsp`

- 65 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `type`
- อ่านตาราง: `materialgroupmaterialgroup`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_list_mattype.jsp`

- 64 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`
- อ่านตาราง: `materialtypematerialtype`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_list_variantlabel.jsp`

- 68 บรรทัด · ตอบ JSON
- พารามิเตอร์: `group`
- อ่านตาราง: `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `materialgroupmaterialgroup`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `acewebservice/posapiprocess/pos_list_weight.jsp`

- 116 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `group`
- อ่านตาราง: `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `propertyproperty`, `propertypropertypropertyitem`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`

- 1537 บรรทัด · ตอบ JSON
- อ่านตาราง: `maincustomerkeymaincustomerkey`, `maincustomerkeymaincustomerkeyhistoryitem`, `redconfigautorunmastercode`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `syscounterincrement`
- เขียนตาราง: `update syscounterincrement`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `ProspectFacade`, `MemberFacade`, `TaxinvoiceinfoFacade`, `BusinesspartnerFacade`, `MaincustomerkeyFacade`, `LeadFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`, `CoreFunction.getSystemParameter`, `AAFunction.getAutoGenerateCode`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `dealer_genMaterialCode.jsp`, `post_create_productcatalog.jsp`

## `acewebservice/posapiprocess/pos_update_doc_process.jsp`

- 269 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `countapprovelist`, `approveremark`, `detailorderno_`, `checkunapprove_`, `fromunit_`
- Facade: `WFControllerFacade`, `PrFacade`, `PoFacade`, `SaleorderFacade`, `PriFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `pos_save_process.jsp`, `frombranch_save_process.jsp`

## `acewebservice/posapiprocess/reminder_process.jsp`

- 241 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`
- Facade: `ReminderFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_Reminder`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `bankreconcileprocess.jsp`

## `acewebservice/posapiprocess/show_report_form.jsp`

- ชื่อ/หัวข้อ: New Document · 73 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `txno`, `txtype`, `order`, `exportto`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52333/red/jsp/dataUpload/`, `https://acedemo.acecloud.co.th:52014/car1.png`

## `acewebservice/posapiprocess/show_report_kyc.jsp`

- ชื่อ/หัวข้อ: New Document · 37 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `txno`, `txtype`, `order`, `namespace`

## `acewebservice/posapiprocess/show_report_pdpa.jsp`

- ชื่อ/หัวข้อ: New Document · 37 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `txno`, `txtype`, `order`, `namespace`

