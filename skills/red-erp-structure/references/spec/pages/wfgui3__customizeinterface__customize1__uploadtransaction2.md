# หน้า JSP: `wfgui3/customizeinterface/customize1/uploadtransaction2`

34 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/dealer_genMaterialCode.jsp`

- 178 บรรทัด · ตอบ JSON
- อ่านตาราง: `materialmaterial`, `redconfigautorunmastercode`
- เขียนตาราง: `update syscounterincrement`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `AAFunction.getAutoGenerateCode`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `post_create_productcatalog.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/dealer_gen_materialkey.jsp`

- 187 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `actionType`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `materialmaterial`, `materialmaterialcharacteristicitem`
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`
- URL ภายนอก: `http://192.168.24.142:8080/red/acewebservice/dealerapiprocess/dealer_gen_materialkey.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/errorpage.jsp`

- 181 บรรทัด
- อ่านตาราง: `wfuploadtransactionconf`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `viewerrorpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/excel_process.jsp`

- 525 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `filename`, `doctype`, `pattern_data`, `uploadCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `upload_success_page.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/infopage.jsp`

- 631 บรรทัด
- อ่านตาราง: `wfuploadtransactionconf`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `upload_success_page.jsp`, `excel_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/mainpage_upload.jsp`

- 144 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/infopage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/mainviewpage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/errorpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/mainviewpage.jsp`

- 88 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `viewpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/pos_create_material.jsp`

- 1281 บรรทัด · ตอบ JSON
- อ่านตาราง: `propertyproperty`, `propertypropertypropertyitem`
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialtypeFacade`, `StoragelocationFacade`, `BranchFacade`, `DeliveryplaceFacade`, `BusinesspartnerFacade`, `MaterialgroupFacade`, `SerialnumberFacade`, `CharacteristicFacade`, `PropertyFacade`, `MaterialFacade`, `StandardcostFacade`, `BusinessPartnerFacade`, `InbounddeliveryFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateItemProcess`
- BP ที่อ้าง: `GEN_PC_005`
- include: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_create_material_dealer.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload.jsp`

- 2291 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `browse`, `paramName`, `confUploadCode`, `uploadType`, `filetype`, `namefile`
- อ่านตาราง: `materialmaterial`, `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `com.jsp`, `/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/excel_process.jsp`, `upload_success_page.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc.jsp`

- 439 บรรทัด
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_po.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ib.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ob.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_cst.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_po.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ib.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ob.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_cst.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_cst.jsp`

- 74 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ib.jsp`

- 126 บรรทัด
- Facade: `MaterialFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_ob.jsp`

- 1075 บรรทัด
- อ่านตาราง: `arar`, `ararreferenceitem`, `gigi`, `gigimaterialitem`, `materialgroupmaterialgroup`, `materialmaterial`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `upload_history_log_error`
- เขียนตาราง: `update outbounddeliveryoutbounddeliverymaterialitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_po.jsp`

- 186 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc_wip.jsp`

- 86 บรรทัด
- Facade: `MaterialFacade`
- เรียกหน้าอื่น: `upload_before_save_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_excel.jsp`

- 228 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `wfuploadtransactionconf`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`

- 846 บรรทัด
- อ่านตาราง: `upload_history_log_error`, `wfuploadtransactionconf`, `wfuploadtransactionconffieldmapitem`, `wfuploadtransactionconfitem`
- เขียนตาราง: `delete upload_history_log_error`, `insert upload_history_log_error`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc.jsp`

- 1021 บรรทัด
- อ่านตาราง: `employeeemployee`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_stx.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_hotel.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_dealer.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_stx.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_hotel.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_dealer.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_ac.jsp`

- 43 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_dealer.jsp`

- 1537 บรรทัด
- อ่านตาราง: `arar`, `ararreferenceitem`, `gigi`, `gigimaterialitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `movementtypemovementtype`, `movementtypemovementtypesettleruleitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `redapivariable`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `storagelocationstoragelocation`
- เขียนตาราง: `update materialmaterial`, `update outbounddeliveryoutbounddeliverymaterialitem`, `update standardcoststandardcost`
- Facade: `EmployeeFacade`, `BranchFacade`, `MaterialFacade`, `MaterialgroupFacade`, `StandardcostFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `REDScriptCalculate.toSQLMasterFilter`, `CalculateFunction.calculateAndSetItemStandard`, `CoreFunction.F15_01_convertUnit`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `setModelUploadPostProcessDealer_OB5.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_fi.jsp`

- 552 บรรทัด
- Facade: `BranchFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.findDetailordernoMaterialForReferenceItem`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_hotel.jsp`

- 1342 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`
- Facade: `OutletFacade`, `BranchFacade`, `MaterialFacade`, `MaterialgroupFacade`, `ArFacade`, `SalestaxinvoiceFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.findDocByRefdocno`
- เรียกหน้าอื่น: `upload_process_inc_Hotel.jsp`, `upload_process_inc_rv.jsp`, `upload_process_inc_RV.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_mm.jsp`

- 797 บรรทัด
- อ่านตาราง: `branchbranch`, `branchbranchdeliveryplaceitem`, `materialgroupmaterialgroup`, `materialmaterial`, `movementtypemovementtype`, `outletoutlet`, `outletoutletreceivemethoditem`, `redretailvariable`, `storagelocationstoragelocation`
- Facade: `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`, `REDScriptCalculate.toSQLMasterFilter`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pc.jsp`

- 186 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_pv.jsp`

- 170 บรรทัด
- เรียกหน้าอื่น: `upload_process_inc_PV.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_rv.jsp`

- 166 บรรทัด
- เรียกหน้าอื่น: `upload_process_inc_RV.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_sd.jsp`

- 276 บรรทัด
- Facade: `BranchFacade`, `MaterialFacade`, `MaterialgroupFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_stx.jsp`

- 162 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`
- เรียกหน้าอื่น: `setModelUploadPostProcessSTX.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc_wip.jsp`

- 261 บรรทัด
- อ่านตาราง: `redapivariable`, `storagelocationstoragelocation`
- Facade: `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- เรียกหน้าอื่น: `setModelUploadPostProcessWIP.jsp`, `upload_process_inc_mm.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_success_page.jsp`

- 14 บรรทัด
- พารามิเตอร์: `message`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/uploadreportxml.jsp`

- 199 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `uploadcode`, `reporttype`, `reportcode`
- อ่านตาราง: `wfuploadtransactionconf`
- Facade: `WFUtilityFacade`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/viewerrorpage.jsp`

- 281 บรรทัด
- พารามิเตอร์: `upload_code`
- อ่านตาราง: `wfuploadtransactionconf`, `wfuploadtransactionconfreportitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/viewpage - Copy.jsp`

- 649 บรรทัด
- อ่านตาราง: `employeeemployee`, `glaccountglaccount`, `storagelocationstoragelocation`, `wfuploadtransactionconf`, `wfuploadtransactionconfreportitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/templatedrilldown/drilldown.jsp`
- URL ภายนอก: `http://192.168.24.228:8080/red/reporttemplate/templatedrilldown/drilldown.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/viewpage.jsp`

- 751 บรรทัด
- อ่านตาราง: `employeeemployee`, `glaccountglaccount`, `storagelocationstoragelocation`, `wfuploadtransactionconf`, `wfuploadtransactionconfreportitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/templatedrilldown/drilldown.jsp`
- URL ภายนอก: `http://192.168.24.228:8080/red/reporttemplate/templatedrilldown/drilldown.jsp`

