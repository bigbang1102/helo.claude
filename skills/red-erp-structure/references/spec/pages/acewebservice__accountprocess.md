# หน้า JSP: `acewebservice/accountprocess`

9 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/accountprocess/account_create_chequemanagement.jsp`

- 96 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ChequemanagementFacade`
- BP ที่อ้าง: `GEN_AC_012_CHEQUE_MANAGEMENT`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/accountprocess/create_gltx.jsp`

- 1659 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`
- อ่านตาราง: `apap`, `apapdeposititem`, `apapmaterialitem`, `apappaymentitem`, `arar`, `arardeposititem`, `ararmaterialitem`, `ararpaymentitem`, `attributenameattributename`, `businessdocumentattributebusinessdocumentattribute`, `businessdocumentattributebusinessdocumentattributeattributeitem`, `businesspartnerbusinesspartner`, `departmentdepartment`, `gigi`, `gigimaterialitem`, `glaccountglaccount`, `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `gltxgltx`, `gltypegltype`, `grgr`, `grgrmaterialitem`, `inbounddeliveryinbounddelivery`, `journaljournal`, `log_create_gltx`, `materialgroupmaterialgroup`, `materialmaterial`, `outbounddeliveryoutbounddelivery` … (+23)
- เขียนตาราง: `insert log_create_gltx`, `update log_create_gltx`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `GltxFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F14_02_getPostingPeroid`
- include: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`

## `acewebservice/accountprocess/create_gltx_bydate.jsp`

- 1655 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `txdate`
- อ่านตาราง: `apap`, `apapdeposititem`, `apapmaterialitem`, `apappaymentitem`, `arar`, `arardeposititem`, `ararmaterialitem`, `ararpaymentitem`, `attributenameattributename`, `businessdocumentattributebusinessdocumentattribute`, `businessdocumentattributebusinessdocumentattributeattributeitem`, `businesspartnerbusinesspartner`, `departmentdepartment`, `gigi`, `gigimaterialitem`, `glaccountglaccount`, `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `gltxgltx`, `gltypegltype`, `grgr`, `grgrmaterialitem`, `inbounddeliveryinbounddelivery`, `journaljournal`, `log_create_gltx`, `materialgroupmaterialgroup`, `materialmaterial`, `outbounddeliveryoutbounddelivery` … (+23)
- เขียนตาราง: `insert log_create_gltx`, `update log_create_gltx`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `GltxFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F14_02_getPostingPeroid`
- include: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`, `create_gltx.jsp`
- URL ภายนอก: `https://uatgwerp.goldgateway.co.th/red/acewebservice/accountprocess/create_gltx_bydate.jsp?txdate=2025-09-23&type=send`

## `acewebservice/accountprocess/glprocessformatGetData.jsp`

- 1688 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `apikey`, `movementtypecode`, `txtype`, `itemcategorycode`, `document_categorycode`, `prev_list`, `glaccountcode`
- อ่านตาราง: `materialgroupmaterialgroup`, `movementtypemovementtype`, `movementtypemovementtypetxtypeitem`, `temp_movementtype_glformat`, `temp_movementtype_glformat_drcrvalue`, `temp_movementtype_glformat_glitem`, `temp_movementtype_glformat_gltypeitem`, `temp_movementtype_glformat_materialtypeitem`, `temp_movementtype_glformat_ruleitem`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `glprocessformatGetData.jsp.jsp`
- URL ภายนอก: `https://xxxx/red/acewebservice/accountprocess/glprocessformatGetData.jsp?endpoint=xxx&nameSpace=&apikey=`

## `acewebservice/accountprocess/initial_glformatrules.jsp`

- 1726 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `nameSpace`, `iscreatemain`, `isGlformat`, `iscreatetemp_glitem`, `ischeckerror_glitem`, `ischeckerror_all`
- อ่านตาราง: `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `materialgroupmaterialgroup`, `materialtypematerialtype`, `movementtypemovementtype`, `movementtypemovementtypematerialtypeitem`, `movementtypemovementtypetxtypeitem`, `movementtyperulemovementtyperule`, `movementtyperulemovementtyperulemovementtyperuleitem`, `temp_movementtype_glformat`, `temp_movementtype_glformat_drcrvalue`, `temp_movementtype_glformat_glitem`, `temp_movementtype_glformat_glitem_error`, `temp_movementtype_glformat_gltypeitem`, `temp_movementtype_glformat_materialtypeitem`, `temp_movementtype_glformat_ruleitem`
- เขียนตาราง: `delete temp_movementtype_glformat_gltypeitem`, `insert temp_movementtype_glformat`, `insert temp_movementtype_glformat_glitem`, `insert temp_movementtype_glformat_gltypeitem`, `insert temp_movementtype_glformat_materialtypeitem`, `insert temp_movementtype_glformat_ruleitem`, `update temp_movementtype_glformat`, `update temp_movementtype_glformat_glitem`
- include: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52013/red/acewebservice/accountprocess/initial_glformatrules.jsp?actionType=receive&nameSpace=`

## `acewebservice/accountprocess/initial_glformatrules_manual.jsp`

- 1726 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `nameSpace`, `iscreatemain`, `isGlformat`, `iscreatetemp_glitem`, `ischeckerror_glitem`, `ischeckerror_all`
- อ่านตาราง: `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `materialgroupmaterialgroup`, `materialtypematerialtype`, `movementtypemovementtype`, `movementtypemovementtypematerialtypeitem`, `movementtypemovementtypetxtypeitem`, `movementtyperulemovementtyperule`, `movementtyperulemovementtyperulemovementtyperuleitem`, `temp_movementtype_glformat`, `temp_movementtype_glformat_drcrvalue`, `temp_movementtype_glformat_glitem`, `temp_movementtype_glformat_glitem_error`, `temp_movementtype_glformat_gltypeitem`, `temp_movementtype_glformat_materialtypeitem`, `temp_movementtype_glformat_ruleitem`
- เขียนตาราง: `insert temp_movementtype_glformat`, `insert temp_movementtype_glformat_glitem`, `insert temp_movementtype_glformat_gltypeitem`, `insert temp_movementtype_glformat_materialtypeitem`, `insert temp_movementtype_glformat_ruleitem`, `update temp_movementtype_glformat`, `update temp_movementtype_glformat_glitem`
- include: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52013/red/acewebseravice/accountprocess/initial_glformatrules.jsp?actionType=receive&nameSpace=`

## `acewebservice/accountprocess/pos_apifunction.jsp`

- 663 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

## `acewebservice/accountprocess/quick_simulate_postgl.jsp`

- 827 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `AccountingformularFacade`, `MaterialFacade`, `MaterialgroupFacade`, `PaymentmethodFacade`, `ReceivemethodFacade`, `GlaccountFacade`
- include: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/acewebservice/dealerapiprocess/_ace_api_inc.jsp`

## `acewebservice/accountprocess/updateMovementtypeMaterialtypeitem.jsp`

- 193 บรรทัด · ตอบ JSON
- อ่านตาราง: `movementtypemovementtype`, `movementtypemovementtypematerialtypeitem`
- เขียนตาราง: `delete movementtypemovementtypematerialtypeitem`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `updateMovementtypeMaterialtypeitemmm.jsp`

