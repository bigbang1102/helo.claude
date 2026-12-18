# หน้า JSP: `wfgui3/customizeinterface/bankreconciliation`

11 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/auto_undo.jsp`

- 1994 บรรทัด
- พารามิเตอร์: `action`, `txNo`, `deleteAll`, `deleteDate`, `skipDeleteAll`, `skipDeleteDate`, `updateAll`, `updateDate`, `skipUpdateAll`, `skipUpdateDate`, `dateValue`, `browse`, `f_processmonth`, `f_processyear`, `f_bankbook`, `filetype`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `BankstatementFacade`, `BankbookFacade`, `WFControllerFacade`, `WFUtilityFacade`
- BP ที่อ้าง: `GEN_CO_001`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload.jsp`, `/red/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcileprocess.jsp`, `upload_bankstatement.jsp`, `bankreconcileprocess.jsp`, `bankreconcileoricess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcile.jsp`

- 7308 บรรทัด
- พารามิเตอร์: `bankbookCode`, `pageno`, `previousPage`, `processMonth`, `processYear`, `showAction`
- อ่านตาราง: `apmediumapmedium`, `armediumarmedium`, `bankbookbankbook`, `bankreconcileconfigbankreconcileconfig`, `bankstatementbankstatement`, `gltxgltx`, `outletoutlet`, `qpqp`, `qpqpwithdrawitem`, `qrqr`, `qrqrdeposititem`
- Facade: `WFUtilityFacade`, `ReceivemethodFacade`, `PaymentmethodFacade`, `OutletFacade`, `BusinesspartnerFacade`, `GlaccountFacade`, `BankbookFacade`, `MaterialFacade`, `GltxFacade`, `QpFacade`, `QrFacade`, `ArmediumFacade`, `ApmediumFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/util/display/lookupM.jsp`, `/red/jsp/util/display/lookupM.jsp`, `Bankreconcile.jsp`, `bankreconcile_advance.jsp`, `/red/jsp/wfgui3/customizeinterface/util/checkSubLedgerAndSPL.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcile_advance.jsp`

- 2589 บรรทัด
- พารามิเตอร์: `bankbookCode`, `pageno`, `previousPage`, `processMonth`, `processYear`
- อ่านตาราง: `bankbookbankbook`, `bankreconcileconfigbankreconcileconfig`
- Facade: `WFUtilityFacade`, `ReceivemethodFacade`, `PaymentmethodFacade`, `OutletFacade`, `BusinesspartnerFacade`, `GlaccountFacade`, `QpFacade`, `QrFacade`, `ArmediumFacade`, `ApmediumFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/red/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcilemediumlist.jsp`

- 136 บรรทัด
- พารามิเตอร์: `bankbookCode`, `processMonth`, `processYear`
- อ่านตาราง: `apmediumapmedium`, `armediumarmedium`, `qpqp`, `qrqr`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcileprocess.jsp`

- 2269 บรรทัด
- พารามิเตอร์: `statementType`, `mediumTxNo`, `mediumTxType`, `fiTxNo`, `fiTxType`, `fiDetailOrderNo`, `bankbookCode`, `bankbook_trans`, `tans_feeCode`, `checkAdjustGl`, `trans_fee_amount`, `matchAmount`, `rec_pay_methodCode`, `vat_businesspartnerCode`, `glaccountCode`, `glaccountBankbookCode`, `remark`, `txdate_bankstatement`, `transactiontype`, `txType`, `txNo`, `detailOrderNo`, `fiscalyears`, `period`, `countitem`, `amount`, `fee_amount`, `dispTab`, `fee_glaccountCode`, `countGLItem`, `side_gl_`, `amount_`, `mediumTxType_`, `mediumTxNo_`, `fiTxType_`, `fiTxNo_`, `fiDetailOrderNo_`, `rec_pay_methodCode_`, `glaccountCode_`, `amount_cr_` … (+15)
- อ่านตาราง: `bankstatementbankstatement`, `bankstatementbankstatementbankstatementitem`, `bankstatementbankstatementreferenceitem`, `paymentmethodpaymentmethod`, `qpqp`, `qrqr`, `receivemethodreceivemethod`, `wfdi`, `wfpiwfdilink`
- เขียนตาราง: `delete bankstatementbankstatementreferenceitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `QpFacade`, `QrFacade`, `BankstatementFacade`, `GltxFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- BP ที่อ้าง: `GEN_CO_007_QP`, `GEN_CO_008_QR`, `GEN_AC_005`
- เรียกหน้าอื่น: `undoBankstatementByMatchID.jsp`, `bankreconcileoricess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcilex.jsp`

- 4401 บรรทัด
- พารามิเตอร์: `bankbookCode`, `processMonth`, `processYear`, `showAction`
- อ่านตาราง: `apmediumapmedium`, `armediumarmedium`, `bankbookbankbook`, `bankreconcileconfigbankreconcileconfig`, `bankstatementbankstatement`, `gltxgltx`, `qpqp`, `qpqpwithdrawitem`, `qrqr`, `qrqrdeposititem`
- Facade: `WFUtilityFacade`, `BusinesspartnerFacade`, `GlaccountFacade`, `BankbookFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `bankreconcile.jsp`, `bankreconcilemediumlist.jsp`, `/jsp/util/display/lookupM.jsp`, `Bankreconcile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/importdata.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 211 บรรทัด
- พารามิเตอร์: `action`, `count`, `scan_`, `time_`, `name_`
- อ่านตาราง: `importtimeimporttime`
- เขียนตาราง: `insert timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `uploadgui-2.jsp`, `/redtools/generate/alert.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/main_bankstatement.jsp`

- 156 บรรทัด
- พารามิเตอร์: `action`
- Facade: `BankbookFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `bankreconcile.jsp`, `/red/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/new.jsp`

- 3009 บรรทัด
- พารามิเตอร์: `bankbookCode`, `processMonth`, `processYear`, `showAction`
- อ่านตาราง: `apmediumapmedium`, `armediumarmedium`, `bankbookbankbook`, `bankstatementbankstatement`, `gltxgltx`, `qpqp`, `qrqr`
- Facade: `WFUtilityFacade`, `BusinesspartnerFacade`, `GlaccountFacade`, `BankbookFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `bankreconcile.jsp`, `bankreconcilemediumlist.jsp`, `/jsp/util/display/lookupM.jsp`, `Bankreconcile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/upload.jsp`

- 1848 บรรทัด
- พารามิเตอร์: `action`, `txNo`, `deleteAll`, `deleteDate`, `skipDeleteAll`, `skipDeleteDate`, `updateAll`, `updateDate`, `skipUpdateAll`, `skipUpdateDate`, `dateValue`, `browse`, `f_processmonth`, `f_processyear`, `f_bankbook`, `f_timeaction`, `filetype`
- อ่านตาราง: `bankstatement_log`, `bankstatementbankstatement`, `bankstatementbankstatementbankstatementitem`, `bankstatementbankstatementreferenceitem`
- เขียนตาราง: `delete bankstatementbankstatementbankstatementitem`, `delete bankstatementbankstatementreferenceitem`, `insert bankstatement_log`, `insert bankstatement_log_previousitem`, `insert bankstatement_log_updateitem`, `insert bankstatementbankstatementbankstatementitem`, `update bankstatement_log`
- Facade: `BankstatementFacade`, `BankbookFacade`, `WFUtilityFacade`, `QpFacade`, `QrFacade`
- BP ที่อ้าง: `GEN_CO_001`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `/red/jsp/wfgui3/customizeinterface/bankreconciliation/bankreconcileprocess.jsp`, `undoBankstatementByMatchID.jsp`, `XXXundoBankstatementByMatchID.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/bankreconciliation/upload_bankstatement.jsp`

- 766 บรรทัด
- พารามิเตอร์: `action`, `count`, `up_processmonth`, `up_processyear`, `up_bankbookCode`, `col_1_`, `col_2_`, `col_3_`, `col_4_`, `col_5_`, `col_6_`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `BankbookFacade`, `BankstatementFacade`, `WFControllerFacade`, `WFUtilityFacade`
- BP ที่อ้าง: `GEN_CO_001`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `upload.jsp`, `/redtools/generate/alert.jsp`, `bankreconcileprocess.jsp`, `bankreconcileoricess.jsp`

