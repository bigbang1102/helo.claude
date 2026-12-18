# หน้า JSP: `wfgui3/customizeinterface/customize1/consigment`

28 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/consigmentprocess.jsp`

- 4645 บรรทัด
- พารามิเตอร์: `statementType`, `mediumTxNo`, `mediumTxType`, `fiTxNo`, `fiTxType`, `fiDetailOrderNo`, `bankbookCode`, `bankbook_trans`, `tans_feeCode`, `trans_fee_amount`, `rec_pay_methodCode`, `vat_businesspartnerCode`, `glaccountCode`, `glaccountBankbookCode`, `remark`, `txdate_bankstatement`, `transactiontype`, `txType`, `txNo`, `detailOrderNo`, `fiscalyears`, `period`, `countitem`, `countitem_share`, `countitem_other`, `dispTab`, `periodend`, `stx_txno`, `stx_detailorderno`, `quantity`, `amount`, `inDate`, `outDate`, `fromDate`, `toDate`, `storagelocation`, `businesspartner`, `outletHeaderCode`, `storagelocationHeaderCode`, `countmatch_item` … (+138)
- อ่านตาราง: `arar`, `ararreferenceitem`, `businesspartnerbusinesspartner`, `consigmentlog`, `consigmentlog_detail`, `materialmaterial`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `paymentmethodpaymentmethod`, `purchasetaxinvoicepurchasetaxinvoicematerialitem`, `receivemethodreceivemethod`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `settlementsettlement`, `settlementsettlementarconsignitem`, `storagelocationstoragelocation`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- เขียนตาราง: `insert consigmentlog`, `insert consigmentlog_detail`, `update consigmentlog`, `update consigmentlog_detail`
- Facade: `WFControllerFacade`, `SystemparameterFacade`, `EmployeeFacade`, `SettlementFacade`, `WFUtilityFacade`, `ArFacade`, `ApFacade`, `ClrFacade`, `SalestaxinvoiceFacade`, `OutbounddeliveryFacade`, `ARFacade`, `RVFacade`, `PvFacade`, `RvFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- BP ที่อ้าง: `GEN_FI_010_Settlement`, `GEN_FI_005_AR5`, `GEN_FI_001_AP7`, `GEN_FI_007_CLR`, `GEN_FI_005_AR7`, `GEN_FI_006_RV`, `GEN_FI_002_PV`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`

- 8333 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `dateDD`, `dateMM`, `dateYY`, `outletCode`, `txno`, `storagelocation`, `businesspartner`, `gp`, `subbrand`, `discount`, `from_date`, `to_date`, `material`, `quantity`, `price`, `use_ob`, `customergroup`, `disp_gp`, `fromdate`, `todate`, `materialList`, `outletList`, `ob5TxNo`, `indexOB5`, `ob5TxNo_`, `stm_txno`, `materialgroup`, `disp_discount`, `stmTxNo`, `customergroupCode`, `obTxNo_`
- อ่านตาราง: `apap`, `arar`, `ararreferenceitem`, `businesspartnerbusinesspartner`, `clrclr`, `clrclrsettlementitem`, `consigmentlog`, `materialgroupmaterialgroup`, `materialmaterial`, `materialsubgroupmaterialsubgroup`, `materialtypematerialtype`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `outbounddeliveryoutbounddeliverypromotionitem`, `promotionpromotion`, `purchasetaxinvoicepurchasetaxinvoice`, `rvrv`, `rvrvmaterialitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `settlementconfigsettlementconfig`, `settlementsettlement`, `specialconditionspecialcondition`, `storagelocationstoragelocation`
- Facade: `WFUtilityFacade`, `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage.jsp`

- 1473 บรรทัด
- พารามิเตอร์: `pattern`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_ap4.jsp`

- 1401 บรรทัด
- พารามิเตอร์: `pattern`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_clr.jsp`

- 1275 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `/reference-data-no-adv.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_rv.jsp`

- 701 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage.jsp`

- 1452 บรรทัด
- Facade: `CharacteristicClassFacade`, `MaterialviewFacade`, `OutletFacade`, `StoragelocationFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewresultpage.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `pricing_success_page.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_ap4.jsp`

- 1449 บรรทัด
- Facade: `CharacteristicClassFacade`, `MaterialviewFacade`, `OutletFacade`, `StoragelocationFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_ap4.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_ap4.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage_ap4.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewresultpage_ap4.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `pricing_success_page.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_clr.jsp`

- 1592 บรรทัด
- Facade: `EmployeeFacade`, `CharacteristicClassFacade`, `MaterialviewFacade`, `OutletFacade`, `StoragelocationFacade`, `MaterialgroupFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_clr.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_clr.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `pricing_success_page.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_rv.jsp`

- 1492 บรรทัด
- Facade: `EmployeeFacade`, `BusinesspartnerFacade`, `CustomergroupFacade`, `ReceivemethodFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/infopage_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage.jsp`

- 2390 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/previewpage_ap4.jsp`

- 2849 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/pricing-tools.jsp`

- 57 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/pricing_save_materialview.jsp`

- 106 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `name`, `usagestatus`, `countitem`, `ia_`
- Facade: `WFControllerFacade`, `MaterialviewFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/pricing_save_process.jsp`

- 208 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `name`, `usagestatus`, `valid_to`, `calculation_type`, `check_condition`, `description`, `vat_type`, `conditiontypeCode`, `uomCode`, `conditiongroupCode`, `fix_discount`, `conditionmasterCode`, `valid_from`, `have_valid_to`, `countheader`, `fix_amount_`, `initial_value_`, `percent_`, `reference_code_`, `scale_base_value_`, `base_value_min_`, `base_value_max_`, `condition_initial1_`, `condition_initial2_`, `condition_function_`, `condition_value_min_`, `condition_value_max_`, `materialviewCode_`, `special_conditionCode_`, `countitem_`, `ia_`, `branchCount`, `branch_`, `outletCount`, `outlet_`, `custCount`, `cust_`
- Facade: `WFControllerFacade`, `ConditiondataFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/pricing_success_page.jsp`

- ชื่อ/หัวข้อ: transaction_success · 40 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/pricingdisplayreportxml.jsp`

- 261 บรรทัด
- พารามิเตอร์: `charClassCode`, `propCode`, `branchCode`, `branchName`, `filterCust`, `filterCustGroup`, `filterOutlet`, `saleorganization`, `distributionchannel`, `division`, `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `branchbranch`, `businesspartnerbusinesspartner`, `characteristicclasscharacteristicclass`, `materialmaterial`, `outletoutlet`, `propertyproperty`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/reference-data.jsp`

- 153 บรรทัด
- พารามิเตอร์: `templateCallTime`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `pricing-tools.jsp`
- เรียกหน้าอื่น: `pricing-tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/selectconsigment.jsp`

- 105 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_clr.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_rv.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage_ap4.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/selectprice.jsp`

- 66 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/consigment/mainpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/test.jsp`

- 3032 บรรทัด
- พารามิเตอร์: `statementType`, `mediumTxNo`, `mediumTxType`, `fiTxNo`, `fiTxType`, `fiDetailOrderNo`, `bankbookCode`, `bankbook_trans`, `tans_feeCode`, `trans_fee_amount`, `rec_pay_methodCode`, `vat_businesspartnerCode`, `glaccountCode`, `glaccountBankbookCode`, `remark`, `txdate_bankstatement`, `transactiontype`, `txType`, `txNo`, `detailOrderNo`, `fiscalyears`, `period`, `countitem`, `countitem_share`, `countitem_other`, `amount`, `fee_amount`, `dispTab`, `fromDate`, `toDate`, `storagelocation`, `businesspartner`, `material_`, `vat_type`, `businesspartnercode`, `payer_businesspartnercode`, `vat_businesspartnercode`, `businesspartner_taxid`, `businesspartner_vatbranch`, `businesspartner_address` … (+127)
- อ่านตาราง: `arar`, `consigmentlog`, `materialmaterial`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `salestaxinvoicesalestaxinvoice`, `wfpiwfdilink`
- เขียนตาราง: `insert consigmentlog`, `insert consigmentlog_detail`, `update consigmentlog`, `update consigmentlog_detail`
- Facade: `WFControllerFacade`, `SystemparameterFacade`, `EmployeeFacade`, `ArFacade`, `SettlementFacade`, `ApFacade`, `ClrFacade`, `SalestaxinvoiceFacade`, `OutbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- BP ที่อ้าง: `GEN_FI_005_AR5`, `GEN_FI_010_Settlement`, `GEN_FI_001_AP7`, `GEN_FI_007_CLR`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage.jsp`

- 3549 บรรทัด
- Facade: `MaterialFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_ap4.jsp`

- 3520 บรรทัด
- Facade: `MaterialFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_clr.jsp`

- 2785 บรรทัด
- Facade: `MaterialFacade`
- include: `/reporttemplate/template2/report-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpage_rv.jsp`

- 1209 บรรทัด
- พารามิเตอร์: `pattern`
- include: `/reporttemplate/template2/report-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewpagexxxxxxxx.jsp`

- 2826 บรรทัด
- Facade: `MaterialFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewresultpage.jsp`

- 370 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/consigmentprocess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/consigment/viewresultpage_ap4.jsp`

- 362 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/consigment/displayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/consigmentprocess.jsp`

