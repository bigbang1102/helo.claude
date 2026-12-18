# หน้า JSP: `wfgui3/customizeinterface/customize4/rv`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/creatervprocess.jsp`

- 1146 บรรทัด
- พารามิเตอร์: `dispTab`, `statementType`, `mediumTxNo`, `mediumTxType`, `fiTxNo`, `fiTxType`, `fiDetailOrderNo`, `bankbookCode`, `bankbook_trans`, `tans_feeCode`, `trans_fee_amount`, `rec_pay_methodCode`, `vat_businesspartnerCode`, `glaccountCode`, `glaccountBankbookCode`, `remark`, `txdate_bankstatement`, `transactiontype`, `txType`, `txNo`, `detailOrderNo`, `fiscalyears`, `period`, `countitem`, `countitem_share`, `countitem_other`, `periodend`, `matitem`, `cnitem`, `payitem`, `refdocno`, `receive_date`, `payer_businesspartnercode`, `branchcode`, `rv_positive_adjust`, `rv_negative_adjust`, `rv_positive_adjust_exchange`, `rv_negative_adjust_exchangerate`, `rv_positive_adjust_other`, `rv_negative_other` … (+36)
- อ่านตาราง: `arar`, `ararinvoiceitem`, `businesspartnerbusinesspartner`, `materialmaterial`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `salestaxinvoicesalestaxinvoice`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `WFControllerFacade`, `SystemparameterFacade`, `EmployeeFacade`, `RvFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/displayreportxml.jsp`

- 234 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `dateDD`, `dateMM`, `dateYY`, `businesspartner`
- อ่านตาราง: `arar`, `ararmaterialitem`, `movementtypemovementtype`, `movementtypemovementtypesettleruleitem`, `rvrv`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFUtilityFacade`, `WFControllerFacade`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/infopage_rv.jsp`

- 1060 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/jsp/wfgui3/customizeinterface/customize4/rv/displayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/mainpage_rv.jsp`

- 1473 บรรทัด
- Facade: `EmployeeFacade`, `BusinesspartnerFacade`, `ReceivemethodFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/infopage_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/viewpage_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/previewpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/rv/displayreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/previewpage.jsp`

- 2390 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize4/rv/viewpage_rv.jsp`

- 860 บรรทัด
- include: `/reporttemplate/template2/report-function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/myplugincorefunction.js`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`

