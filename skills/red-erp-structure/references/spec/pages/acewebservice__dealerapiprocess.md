# หน้า JSP: `acewebservice/dealerapiprocess`

53 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/dealerapiprocess/_ace_api_inc.jsp`

- 1005 บรรทัด
- อ่านตาราง: `btncsynchronizedprocess`, `syscounter`
- เขียนตาราง: `insert syscounter`, `update btncsynchronizedprocess`, `update syscounter`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`

## `acewebservice/dealerapiprocess/_api_update_crm.jsp`

- 717 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `prospectprospect`, `prospectprospectsocialitem`, `users`
- Facade: `WFControllerFacade`, `ContactactivityFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`, `update_crm.jsp`

## `acewebservice/dealerapiprocess/dealer_api_process_comfirm_saleoerder.jsp`

- 220 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `saleordersaleorder`, `wfpi`, `wfpiwfdilink`
- Facade: `WFControllerFacade`, `SaleorderFacade`
- BP ที่อ้าง: `GEN_SD_001`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`, `api_process_change_interface.jsp`, `upload_success_page.jsp`

## `acewebservice/dealerapiprocess/dealer_cancel_stx_sun.jsp`

- 83 บรรทัด · ตอบ JSON
- อ่านตาราง: `api_cancel_stx`
- เขียนตาราง: `update api_cancel_stx`
- Facade: `WFControllerFacade`, `SalestaxinvoiceFacadeFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_check_serialnumber.jsp`

- 261 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `InbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `SerialNumberFunction.checkSerial_post_h`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_campaignsocial.jsp`

- 115 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `CampaignsocialFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_contactactivity.jsp`

- 250 บรรทัด · ตอบ JSON
- อ่านตาราง: `leadlead`, `leadleadactivitystatusitem`
- Facade: `WFControllerFacade`, `ContactactivityFacade`, `ScheduleFacade`, `LeadFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_create_contactactivity.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_contactactivity_newLEAD.jsp`

- 140 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ContactactivityFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_confirm_contactactivity.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_lead.jsp`

- 114 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `LeadFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_ob.jsp`

- 189 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkStockdetail`, `SerialNumberFunction.checkMovementSerial`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_pv_sun.jsp`

- 100 บรรทัด · ตอบ JSON
- อ่านตาราง: `api_confirm_pv`
- เขียนตาราง: `update api_confirm_pv`
- Facade: `WFControllerFacade`, `PvFacade`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_rv.jsp`

- 90 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `RvFacade`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_rv_sun.jsp`

- 101 บรรทัด · ตอบ JSON
- อ่านตาราง: `api_confirm_rv`
- เขียนตาราง: `update api_confirm_rv`
- Facade: `WFControllerFacade`, `RvFacade`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_confirm_surveyinstall.jsp`

- 117 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `SurveyinstallFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_create_ap7_expense.jsp`

- 117 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_FI_001_AP7`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_ar1_payfor.jsp`

- 173 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ArFacade`, `BranchFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_FI_005_AR1`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_businesspartner.jsp`

- 242 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `CreatebusinesspartnerFacade`, `BusinesspartnerFacade`, `ProspectFacade`, `EmployeeFacade`
- BP ที่อ้าง: `GEN_GGW_002_CREATEBUSINESSPARTNER`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `createBusinesspaerner.jsp`

## `acewebservice/dealerapiprocess/dealer_create_campaignsocial.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `CampaignsocialFacade`
- BP ที่อ้าง: `CRM_FormLoan`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_contactactivity.jsp`

- 271 บรรทัด · ตอบ JSON
- อ่านตาราง: `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`
- Facade: `WFControllerFacade`, `ContactactivityFacade`, `LeadFacade`, `ScheduleFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_create_contactactivity_newLEAD.jsp`

- 477 บรรทัด · ตอบ JSON
- อ่านตาราง: `leadlead`, `leadleadactivitystatusitem`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`
- Facade: `WFControllerFacade`, `ContactactivityFacade`, `LeadFacade`, `ScheduleFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_create_contactactivity.jsp`, `dealer_create_businesspartner.jsp`, `createBusinesspaerner.jsp`

## `acewebservice/dealerapiprocess/dealer_create_estimateprice.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `EstimatepriceFacade`
- BP ที่อ้าง: `CRM_FormLoan`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_formintent.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `FormIntentFacade`
- BP ที่อ้าง: `CRM_FormIntent`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_formintent_redo.jsp`

- 89 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `FormIntentFacade`
- BP ที่อ้าง: `CRM_FormIntent`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead_redo.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/dealerapiprocess/dealer_create_lead_redo.jsp`

## `acewebservice/dealerapiprocess/dealer_create_formloan.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `FormLoanFacade`
- BP ที่อ้าง: `CRM_FormLoan`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_formloan_redo.jsp`

- 89 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `FormIntentFacade`
- BP ที่อ้าง: `CRM_FormLoan`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead_redo.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/dealerapiprocess/dealer_create_lead_redo.jsp`

## `acewebservice/dealerapiprocess/dealer_create_formsun.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `FormsunFacade`
- BP ที่อ้าง: `GEN_SUN_002_Loanform`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_ib_tradecar.jsp`

- 101 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `InbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_PC_005`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_lead.jsp`

- 121 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `LeadFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/dealerapiprocess/dealer_create_lead_redo.jsp`

- 89 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `LeadFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/dealerapiprocess/dealer_create_lead_redo.jsp`

## `acewebservice/dealerapiprocess/dealer_create_loanagreement.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `LoanAgreementFacade`
- BP ที่อ้าง: `CRM_LoanAgreement`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_ob.jsp`

- 261 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`, `CalculateFunction.calculateAndSetItemStandard`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_preloanapprove.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PreLoanApproveFacade`
- BP ที่อ้าง: `CRM_PreLoanApprove`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_propertycontract.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PropertyContractFacade`
- BP ที่อ้าง: `CRM_PropertyContract`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_servicecontract.jsp`

## `acewebservice/dealerapiprocess/dealer_create_pv_13.jsp`

- 363 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PvFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `FIFunction.getWHT_Bookno`, `APIService.resultSetToModels`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `pos_apifunction.jsp.jsp`

## `acewebservice/dealerapiprocess/dealer_create_pv_paytocustomer.jsp`

- 148 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PvFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_quotation.jsp`

- 171 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `QuotationFacade`, `ProspectFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_GGW_001_QUOTATION`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_rv.jsp`

- 289 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `RvFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_servicecontract.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ServiceContractFacade`
- BP ที่อ้าง: `CRM_ServiceContract`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_so_deposit.jsp`

- 256 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `SaleorderFacade`, `OutletFacade`, `StoragelocationFacade`, `QuotationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_SD_001`, `GEN_GGW_001_QUOTATION`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_create_surveyinstall.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `SurveyinstallFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/dealerapiprocess/dealer_genMaterialCode.jsp`

- 195 บรรทัด · ตอบ JSON
- อ่านตาราง: `materialmaterial`, `redconfigautorunmastercode`, `syscounterincrement`
- เขียนตาราง: `update syscounterincrement`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `AAFunction.getAutoGenerateCode`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `post_create_productcatalog.jsp`

## `acewebservice/dealerapiprocess/dealer_gen_materialkey.jsp`

- 183 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `actionType`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `materialmaterial`, `materialmaterialcharacteristicitem`
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`
- URL ภายนอก: `http://192.168.24.142:8080/red/acewebservice/dealerapiprocess/dealer_gen_materialkey.jsp`

## `acewebservice/dealerapiprocess/dealer_process_createTask_byRV.jsp`

- 481 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `leadleadactivitystatusitem`, `rvrv`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `LeadFacade`, `ScheduleFacade`
- include: `pos_apifunction.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `_ace_api_inc.jsp`, `delaer_process_createTask_byRV.jsp`, `createBusinesspaerner.jsp`

## `acewebservice/dealerapiprocess/dealer_transfer_lead_response.jsp`

- 167 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `LeadFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `pos_create_material.jsp`

## `acewebservice/dealerapiprocess/delaer_process_createTask_Birthdate.jsp`

- 524 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `log_crm_create_task_birthdate`, `prospectprospect`, `saleordersaleorder`, `saleordersaleordermaterialpackageitem`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`
- เขียนตาราง: `insert log_crm_create_task_birthdate`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `ScheduleFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `pos_apifunction.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `_ace_api_inc.jsp`, `pos_manage_maincustomerkey.jsp`, `sendmail_process.jsp`, `delaer_process_noti_expired_contract.jsp`, `api_process_callout.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52331/line-noti/webhook`

## `acewebservice/dealerapiprocess/delaer_process_createTask_byRV.jsp`

- 448 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `leadleadactivitystatusitem`, `rvrv`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `LeadFacade`, `ScheduleFacade`
- include: `pos_apifunction.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `_ace_api_inc.jsp`, `createBusinesspaerner.jsp`

## `acewebservice/dealerapiprocess/delaer_process_createtask_afterOB.jsp`

- 420 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `leadleadactivitystatusitem`, `outbounddeliveryoutbounddelivery`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `LeadFacade`, `ScheduleFacade`
- include: `pos_apifunction.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `_ace_api_inc.jsp`, `delaer_process_createtask_afterOBBBB.jsp`, `createBusinesspaerner.jsp`, `sendmail_process.jsp`, `delaer_process_createTask_byRV.jsp`

## `acewebservice/dealerapiprocess/delaer_process_noti_expired_contract.jsp`

- 493 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `leadlead`, `saleordersaleorder`, `saleordersaleordermaterialpackageitem`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert scheduleschedule`
- Facade: `WFControllerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `pos_apifunction.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `_ace_api_inc.jsp`, `sendmail_process.jsp`, `api_process_callout.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52331/line-noti/webhook`

## `acewebservice/dealerapiprocess/pos_apifunction.jsp`

- 663 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

## `acewebservice/dealerapiprocess/pos_create_material.jsp`

- 1276 บรรทัด · ตอบ JSON
- อ่านตาราง: `propertyproperty`, `propertypropertypropertyitem`
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialtypeFacade`, `StoragelocationFacade`, `BranchFacade`, `DeliveryplaceFacade`, `BusinesspartnerFacade`, `MaterialgroupFacade`, `SerialnumberFacade`, `CharacteristicFacade`, `PropertyFacade`, `MaterialFacade`, `StandardcostFacade`, `BusinessPartnerFacade`, `InbounddeliveryFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateItemProcess`
- BP ที่อ้าง: `GEN_PC_005`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_create_material_dealer.jsp`

## `acewebservice/dealerapiprocess/sendline_callout_process_campaignsocial.jsp`

- 671 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `campaignsocialcampaignsocial`, `detailcampaignsocial`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `temp_api_campaign_email`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `_api_line_campaignsocial.jsp`, `sendline_callout_process_dealer.jsp`, `sendline_callout_process.jsp`, `upload_inc.jsp`, `sendmail_process.jsp`, `api_process_callout.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52331/line-noti/webhook`, `https://acedemo.acecloud.co.th:52331/line-noti/line_oa`

## `acewebservice/dealerapiprocess/sendmail_callout_process_campaignsocial.jsp`

- 461 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `temp_api_campaign_email`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `_api_email_campaignsocial.jsp`, `sendmail_callout_process_dealer.jsp`, `sendmail_callout_process.jsp`, `upload_inc.jsp`, `sendmail_process.jsp`

## `acewebservice/dealerapiprocess/sendsms_callout_process_campaignsocial.jsp`

- 510 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `temp_api_campaign_email`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `_api_sms_campaignsocial.jsp`, `sendsms_callout_process_dealer.jsp`, `sendmail_callout_process_dealer.jsp`, `sendsms_callout_process.jsp`, `api_process_callout.jsp`, `upload_inc.jsp`, `sendmail_process.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52331/sms-noti/sms_noti?apikey=`

