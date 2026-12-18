# หน้า JSP: `wfgui3/customizeinterface/util`

120 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/cal_function_json.jsp`

- 154 บรรทัด · ตอบ JSON
- พารามิเตอร์: `fieldlist`, `reportname`, `materialCode`, `input_quantity`, `input_unitofmeasureCode`, `output_unitofmeasureCode`, `price_type`, `price_strategy`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F15_01_convertUnit`, `GoldFunction.getGoldAssociationPrice`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkAP7_settleByAP1.jsp`

- 216 บรรทัด
- พารามิเตอร์: `po_txnolist`, `ptx_txnolist`, `txtype`
- อ่านตาราง: `apap`, `arar`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `popo`, `popopaymentitem`, `purchasetaxinvoicepurchasetaxinvoice`, `saleordersaleorder`, `saleordersaleorderpaymentitem`, `salestaxinvoicesalestaxinvoice`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkAndcreateStandardCost.jsp`

- 142 บรรทัด
- พารามิเตอร์: `type`, `materialtypeCode`, `cost_price`, `code`, `name`
- เขียนตาราง: `update standardcoststandardcost`
- Facade: `WFControllerFacade`, `MaterialtypeFacade`, `StandardcostFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_create_material.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkAutoRVList.jsp`

- 116 บรรทัด
- พารามิเตอร์: `field1`, `field2`
- อ่านตาราง: `arar`, `ararmaterialitem`, `ararreferenceitem`, `ararreferencetaxinvoiceitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkBusinesspartnerCode.jsp`

- 60 บรรทัด
- พารามิเตอร์: `businesspartnerCode`
- อ่านตาราง: `businesspartnerbusinesspartner`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkCodeFunction.jsp`

- 59 บรรทัด
- พารามิเตอร์: `mastername`, `code`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkCustomerMargin.jsp`

- 105 บรรทัด
- พารามิเตอร์: `movementtypeCode`, `flow_refdocno`, `type`, `txNo`, `currencyCode`
- อ่านตาราง: `ggwcustomermarginggwcustomermargin`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkDuplicateRefdocno.jsp`

- 61 บรรทัด
- พารามิเตอร์: `txType`, `refDocNo`
- อ่านตาราง: `apap`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkIsCash.jsp`

- 44 บรรทัด
- พารามิเตอร์: `listRecPay`, `itemName`
- อ่านตาราง: `paymentmethodpaymentmethod`, `receivemethodreceivemethod`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkMatSkuItem.jsp`

- 66 บรรทัด
- พารามิเตอร์: `countMat`, `countSku`, `mat_materialCode_`, `mat_quantity_`, `sku_materialCode_`, `sky_quantity_`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `GoldtradeFunction.checkOBMaterialItem_SkuItem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkMaterialtype_PVRV.jsp`

- 60 บรรทัด
- พารามิเตอร์: `materialCode`, `vg_mattype`
- อ่านตาราง: `materialmaterial`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkMoneyWallet.jsp`

- 76 บรรทัด
- พารามิเตอร์: `payercode`, `sum_pay_receive`
- อ่านตาราง: `traderpartnertraderpartner`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkOrderUnit2ByMatcode.jsp`

- 83 บรรทัด
- พารามิเตอร์: `tableitemname`, `materialCode`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkOutstandingSO.jsp`

- 307 บรรทัด
- พารามิเตอร์: `concat_check`, `txtype`, `txno`, `movementtypecode`
- อ่านตาราง: `apap`, `arar`, `ggwnettingtradeggwnettingtrade`, `ggwnettingtradeggwnettingtradebuytradeitem`, `ggwnettingtradeggwnettingtradeselltradeitem`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `popo`, `popomaterialitem`, `pvpv`, `pvpvmaterialitem`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkPVconfirmIB.jsp`

- 148 บรรทัด · ตอบ JSON
- พารามิเตอร์: `po_txno`, `po_txno1`
- อ่านตาราง: `apap`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `popo`, `popomaterialitem`, `pvpv`, `pvpvmaterialitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkRVAR1_usedQTY.jsp`

- 197 บรรทัด · ตอบ JSON
- พารามิเตอร์: `po_txno`, `rv_txno`, `concat_po1`, `movementtypecode`
- อ่านตาราง: `arar`, `ggwnettingtradeggwnettingtrade`, `ggwnettingtradeggwnettingtradebuytradeitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkSOconfirmRV.jsp`

- 71 บรรทัด
- พารามิเตอร์: `so_txno`
- อ่านตาราง: `arar`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkSOcreateAR1.jsp`

- 109 บรรทัด
- พารามิเตอร์: `so_txnolist`
- อ่านตาราง: `arar`, `ararmaterialitem`
- Facade: `SaleorderFacade`, `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkStockReturnMat.jsp`

- 106 บรรทัด
- พารามิเตอร์: `txNo`
- Facade: `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F16_01_CheckStockStaus`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkSubLedgerAndSPL.jsp`

- 114 บรรทัด
- พารามิเตอร์: `glaccountCode`, `checkType`, `txtype`
- อ่านตาราง: `apsubledgerapsubledger`, `apsubledgerapsubledgerglaccountitem`, `arsubledgerarsubledger`, `arsubledgerarsubledgerglaccountitem`, `glspecialledgerglspecialledger`, `glspecialledgerglspecialledgerbankbookitem`, `glspecialledgerglspecialledgerbranchitem`, `glspecialledgerglspecialledgerbusinesspartneritem`, `glspecialledgerglspecialledgercustomergroupitem`, `glspecialledgerglspecialledgercustomertypeitem`, `glspecialledgerglspecialledgerdepartmentitem`, `glspecialledgerglspecialledgerdepartmenttypeitem`, `glspecialledgerglspecialledgerdistributionchannelitem`, `glspecialledgerglspecialledgerdivisionitem`, `glspecialledgerglspecialledgerglaccountitem`, `glspecialledgerglspecialledgermaterialgroupitem`, `glspecialledgerglspecialledgermaterialitem`, `glspecialledgerglspecialledgermaterialtypeitem`, `glspecialledgerglspecialledgeroutletitem`, `glspecialledgerglspecialledgerpaymentmethoditem`, `glspecialledgerglspecialledgerreceivemethoditem`, `glspecialledgerglspecialledgersaleorganizationitem`, `glspecialledgerglspecialledgersaleorghierarchyitem`, `glspecialledgerglspecialledgervendorgroupitem`, `glspecialledgerglspecialledgervendortypeitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkSubLedgerAndSPL_FI.jsp`

- 160 บรรทัด
- พารามิเตอร์: `paymentmethodCode`, `checkType`, `txtype`, `vg`
- อ่านตาราง: `apsubledgerapsubledger`, `apsubledgerapsubledgerglaccountitem`, `arsubledgerarsubledger`, `arsubledgerarsubledgerglaccountitem`, `glaccountglaccount`, `glspecialledgerglspecialledger`, `glspecialledgerglspecialledgerbankbookitem`, `glspecialledgerglspecialledgerbranchitem`, `glspecialledgerglspecialledgerbusinesspartneritem`, `glspecialledgerglspecialledgercustomergroupitem`, `glspecialledgerglspecialledgercustomertypeitem`, `glspecialledgerglspecialledgerdepartmentitem`, `glspecialledgerglspecialledgerdepartmenttypeitem`, `glspecialledgerglspecialledgerdistributionchannelitem`, `glspecialledgerglspecialledgerdivisionitem`, `glspecialledgerglspecialledgerglaccountitem`, `glspecialledgerglspecialledgermaterialgroupitem`, `glspecialledgerglspecialledgermaterialitem`, `glspecialledgerglspecialledgermaterialtypeitem`, `glspecialledgerglspecialledgeroutletitem`, `glspecialledgerglspecialledgerpaymentmethoditem`, `glspecialledgerglspecialledgerreceivemethoditem`, `glspecialledgerglspecialledgersaleorganizationitem`, `glspecialledgerglspecialledgersaleorghierarchyitem`, `glspecialledgerglspecialledgervendorgroupitem`, `glspecialledgerglspecialledgervendortypeitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkTraderPartner.jsp`

- 59 บรรทัด
- พารามิเตอร์: `businesspartner`
- อ่านตาราง: `traderpartnertraderpartner`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkUndoMatching_parentDoc.jsp`

- 70 บรรทัด
- พารามิเตอร์: `docname`, `parent_table`, `refdocno`, `flow_refdocno`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkUsernameEmployee.jsp`

- 91 บรรทัด
- พารามิเตอร์: `username`
- อ่านตาราง: `employeeemployee`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_GGWBranchByERP.jsp`

- 88 บรรทัด
- พารามิเตอร์: `sellingagent_branch`, `kyc_type`, `first_name_thai`, `last_name_thai`, `juristic_name`
- เรียกหน้าอื่น: `check_RegisterByKey.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_RegisterByBusinessPartner.jsp`

- 71 บรรทัด
- พารามิเตอร์: `phone`, `email`
- อ่านตาราง: `businesspartnerbusinesspartner`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_RegisterByKey.jsp`

- 56 บรรทัด
- พารามิเตอร์: `txType`, `mobile_no`, `email`, `kyc_type`, `kyc_juristic_contact_tel`, `kyc_juristic_contact_email`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_RegisterByTaxid.jsp`

- 87 บรรทัด
- พารามิเตอร์: `tax_id`, `juristic_tax_id`, `kyc_type`, `txno`
- อ่านตาราง: `ggwkyccorporationggwkyccorporation`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_RegisterByTraderPartner.jsp`

- 79 บรรทัด
- พารามิเตอร์: `phone`, `email`
- อ่านตาราง: `businesspartnerbusinesspartner`, `traderpartnertraderpartner`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_client_version.jsp`

- 64 บรรทัด
- พารามิเตอร์: `browser_version`
- อ่านตาราง: `wfclientvalidation`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_createdoc_notOverquantity.jsp`

- 163 บรรทัด
- พารามิเตอร์: `parent_table`, `tableitemname`, `flow_refdocno`, `flow_refdetailorderno`, `qty`, `txno`, `txtype`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`

- 114 บรรทัด · ตอบ JSON
- พารามิเตอร์: `facadename`, `txno`, `txtype`, `txdate`
- Facade: `PosoutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_expend_po_ib.jsp`

- 93 บรรทัด
- อ่านตาราง: `popomaterialitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_glaccountType.jsp`

- 50 บรรทัด
- พารามิเตอร์: `glaccountCode`, `glaccountType`
- อ่านตาราง: `glaccountglaccount`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_gltx.jsp`

- 150 บรรทัด
- พารามิเตอร์: `functionName`, `glaccountCode`, `txDate`
- อ่านตาราง: `apsubledgerapsubledger`, `apsubledgerapsubledgerglaccountitem`, `arsubledgerarsubledger`, `arsubledgerarsubledgerglaccountitem`, `fiscalyearsfiscalyears`, `fiscalyearsfiscalyearsperioditem`, `glaccountglaccount`, `glspecialledgerglspecialledger`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_login_status.jsp`

- 84 บรรทัด
- อ่านตาราง: `wflogintracking`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_loginmessage.jsp`

- 60 บรรทัด
- อ่านตาราง: `wfloginmessage`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `check_shutdown_server.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_shutdown_server.jsp`

- 102 บรรทัด
- อ่านตาราง: `wfjobscheduling`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/check_tradex_fnc.jsp`

- 295 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionName`, `materialCode`, `businesspartnerCode`, `goldtype`, `productunitcode`, `gold_qty`
- อ่านตาราง: `businesspartnerbusinesspartner`, `materialmaterial`, `traderpartnertraderpartner`, `unitofmeasureunitofmeasure`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `TradexFunction.getDepositByBusinessCode`, `TradexFunction.getDepositCostByMaterialCode`, `TradexFunction.getGoldAvaCostByMaterialCode`, `CoreFunction.getSystemParameter`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkduplicateCN.jsp`

- 91 บรรทัด
- พารามิเตอร์: `doctype`, `tableitemname`, `field1`, `field2`, `txno`, `vatBusiness`, `cn_qty`
- อ่านตาราง: `apap`, `arar`, `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkduplicateCN_new.jsp`

- 138 บรรทัด
- พารามิเตอร์: `tableitemname`, `field1`, `txno`, `inittype`, `txtype`
- ฟังก์ชันที่เรียก: `CoreFunction.checkInvoiceforCN_IB5OB5_AP5AR5`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkduplicateDeposit.jsp`

- 78 บรรทัด
- พารามิเตอร์: `doctype`, `tableitemname`, `field1`, `field2`, `txno`, `vatBusiness`
- อ่านตาราง: `apap`, `arar`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkduplicatefield.jsp`

- 94 บรรทัด
- พารามิเตอร์: `doctype`, `tableitemname`, `fieldname`, `value`, `txno`, `returnField`, `vatBusiness`, `bookno`, `pv_txno`
- อ่านตาราง: `gltxgltxwitholdingtaxitem`, `pvpvwitholdingtaxitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/checkduplicatefielditem.jsp`

- 66 บรรทัด
- พารามิเตอร์: `doctype`, `tableitemname`, `fieldname`, `value`, `txno`, `returnField`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/confirmAdjuststock.jsp`

- 97 บรรทัด
- อ่านตาราง: `adjuststockadjuststock`, `wfpiwfdilink`
- Facade: `WFUtilityFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_MM_003_AdjustStock`
- เรียกหน้าอื่น: `undoBankstatementByMatchID.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/create_incoming.jsp`

- 66 บรรทัด
- อ่านตาราง: `transferstockrequesttransferstockrequest`, `transferstockrequesttransferstockrequestmaterialitem`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`, `tso_incoming`, `tso_outgoing`
- เขียนตาราง: `delete tso_incoming`, `delete tso_outgoing`, `insert tso_incoming`, `insert tso_outgoing`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/create_temp_productavailablemovement.jsp`

- 134 บรรทัด
- พารามิเตอร์: `processmonth`, `processyear`, `stockstatus`, `after_date`, `before_date`
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `popo`, `popomaterialitem`, `poststockpoststockmovement`, `poststockpoststocksummary`, `productavailablemovement_report`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `transferstockrequesttransferstockrequest`, `transferstockrequesttransferstockrequestmaterialitem`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`
- เขียนตาราง: `delete productavailablemovement_report`, `insert productavailablemovement_report`
- Facade: `TransferstockrequestFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/create_temp_productavailabletransection.jsp`

- 127 บรรทัด
- พารามิเตอร์: `processmonth`, `processyear`, `stockstatus`, `after_date`
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `popo`, `popomaterialitem`, `poststockpoststocksummary`, `productavailabletransection_report`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `transferstockrequesttransferstockrequest`, `transferstockrequesttransferstockrequestmaterialitem`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`
- เขียนตาราง: `delete productavailabletransection_report`, `insert productavailabletransection_report`
- Facade: `TransferstockrequestFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc.jsp`

- 77 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_adj.jsp`

- 50 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_ap.jsp`

- 1023 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_ar.jsp`

- 544 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_clearing.jsp`

- 59 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_gd.jsp`

- 69 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_gltx.jsp`

- 291 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_gr.jsp`

- 69 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_ib.jsp`

- 416 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_ob.jsp`

- 460 บรรทัด
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_otx.jsp`

- 52 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_po.jsp`

- 168 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_prc.jsp`

- 60 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_pri.jsp`

- 63 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_pv.jsp`

- 564 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_rv.jsp`

- 316 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_so.jsp`

- 172 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_sop.jsp`

- 215 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_stx.jsp`

- 116 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_tso.jsp`

- 59 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_default_inc_tsr.jsp`

- 51 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`

- 182 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inputerror_message_info.jsp`

- 55 บรรทัด
- พารามิเตอร์: `errorMessage`
- เรียกหน้าอื่น: `user_inputerror_message_info.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/customize_interfacereportxml.jsp`

- 2144 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `item_count`, `ap_branchcode`, `ap_departmentcode`, `netamount_before_vat`, `branchcode`, `departmentcode`, `gltx_vat_businesspartnercode`, `glaccountcode`, `dr`, `cr`, `gltx_branchcode`, `gltx_outletcode`, `gltx_departmentcode`, `fiscalyears`, `period`, `gltx_txdate`, `materialgroup_count`, `total_amount`, `materialgroupcode`, `matgroup_glcode`, `amount`, `user_owner`, `txtype`, `createtime`, `txdate`, `movementtypecode`, `document_categorycode`, `outletcode`, `vat_businesspartnercode`, `distribute_cost`, `internalorder`, `projectno`, `init_type`, `discount_amount`, `extra_discount_amount` … (+87)
- อ่านตาราง: `apap`, `apsubledgerapsubledger`, `apsubledgerapsubledgerglaccountitem`, `arar`, `arsubledgerarsubledger`, `arsubledgerarsubledgerglaccountitem`, `branchbranch`, `businessdocumentattributebusinessdocumentattribute`, `businessdocumentattributebusinessdocumentattributeattributeitem`, `businesspartnerbusinesspartner`, `costcentercostcenter`, `costcenterhierarchycostcenterhierarchy`, `costcenterhierarchyindexmap`, `costcenterviewcostcenterview`, `customergroupcustomergroup`, `department`, `departmentdepartment`, `distributionchanneldistributionchannel`, `documentcategorydocumentcategory`, `glaccountglaccount`, `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `glspecialledgerglspecialledger`, `glspecialledgerglspecialledgerbranchitem`, `glspecialledgerglspecialledgerbusinesspartneritem`, `glspecialledgerglspecialledgercustomergroupitem`, `glspecialledgerglspecialledgercustomertypeitem`, `glspecialledgerglspecialledgerdepartmentitem` … (+46)
- เขียนตาราง: `delete simulate_fidoc`, `delete simulate_fidoccreditnoteitem`, `delete simulate_fidocdeposititem`, `delete simulate_fidocinvoiceitem`, `delete simulate_fidocmaterialitem`, `delete simulate_fidocpaymentitem`, `delete simulate_fidocprepaiditem`, `delete simulate_fidocwitholdingtaxitem`, `delete simulate_gltxgltxmaterialitem`, `insert simulate_fidoc`, `insert simulate_fidoccreditnoteitem`, `insert simulate_fidocdeposititem`, `insert simulate_fidocmaterialitem`, `insert simulate_fidocpaymentitem`, `insert simulate_fidocprepaiditem`, `insert simulate_fidocwitholdingtaxitem`, `insert simulate_gltxgltxmaterialitem`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CenterUtilFunction.convertToDistributecostcenterItem`, `CoreFunction.F14_02_getPostingPeroid`, `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/findCost_byMaterial.jsp`

- 133 บรรทัด
- พารามิเตอร์: `txdate`, `movementtypeCode`, `storagelocationCode`, `stockstatusCode`, `materialCode`, `qty`, `order_unitCode`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/genPasswordAndPin_KYCRegister.jsp`

- 67 บรรทัด · ตอบ JSON
- พารามิเตอร์: `kyc_type`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getBaseUnit_forHandingQty.jsp`

- 75 บรรทัด
- พารามิเตอร์: `doctype`, `tableitemname`, `field1`, `field2`, `field3`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_convertUnit`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getCalculateOld_beforeSTXCN.jsp`

- 51 บรรทัด
- พารามิเตอร์: `list_flowrefdocno`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.setCalculateOld_beforeSTXModel`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getConfigLimitAdjust.jsp`

- 64 บรรทัด
- พารามิเตอร์: `txType`, `getType`
- อ่านตาราง: `masterconfiglimitadjustmasterconfiglimitadjust`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getMaterialFromPOSO.jsp`

- 70 บรรทัด
- พารามิเตอร์: `aptxno`, `txtype`
- อ่านตาราง: `apap`, `arar`, `popo`, `popomaterialitem`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getOrderunit2_func.jsp`

- 70 บรรทัด · ตอบ JSON
- พารามิเตอร์: `materialCode`, `quantity`, `order_unitCode`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_convertUnit`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getSerialProfile.jsp`

- 62 บรรทัด
- พารามิเตอร์: `materialgroupCode`
- อ่านตาราง: `materialgroupmaterialgroup`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/getvaluefunction.jsp`

- 43 บรรทัด
- พารามิเตอร์: `field1`, `field2`, `field3`, `field4`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_convertUnit`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/init_ob5_tsr_check_before_save.jsp`

- 395 บรรทัด
- พารามิเตอร์: `listData`, `obTxNo`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `TransferstockrequestFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/plugincorefunction.jsp`

- 227 บรรทัด
- พารามิเตอร์: `functionName`, `key_name`, `txdate`, `bdName`, `vat_businesspartnerCode`, `materialCode`, `fiscalyears`, `period`, `materialcode`, `serial`, `storagecode`, `movementtypecode`, `fieldname`, `txno`, `detailorderno`, `qty`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F05_04_checkProhibitSourceList`, `CoreFunction.F13_01_checkBlockVendor`, `CoreFunction.F14_03_checkPeroidEnd_AssetDepreciation`, `CoreFunction.F14_04_checkPeroidEnd_InventoryCost`, `CoreFunction.F14_05_checkPeroidEnd_ARSubledger`, `CoreFunction.F14_06_checkPeroidEnd_APSubledger`, `CoreFunction.F14_07_checkPeroidEnd_SpecialLedger`, `CoreFunction.F14_08_checkPeroidEnd_CostCenter`, `CoreFunction.F14_09_checkPeroidEnd_ProfitCenter`, `SerialNumberFunction.checkSerialProfileType`, `SerialNumberFunction.checkSerialExist`, `SerialNumberFunction.checkSerialExistByStorage`, `SerialNumberFunction.checkSerialNumberRule`, `CoreFunction.F02_02_getMaterialInfo`, `GoldtradeFunction.checkBalanceGDDetail`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/ref_document_list.jsp`

- 163 บรรทัด
- พารามิเตอร์: `loadData`, `txTypeStatusList`, `boxID`, `indexID`, `itemName`, `showFieldRef`, `setFieldRef`
- อ่านตาราง: `invoiceinvoice`, `pvpv`, `rvrv`, `sinvsinv`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/sendmail.jsp`

- 93 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/util/test_stx_ob5.jsp`

- 357 บรรทัด
- พารามิเตอร์: `materialList`
- อ่านตาราง: `materialmaterial`, `movementtypemovementtype`, `movementtypemovementtypesettleruleitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/test_upload_stx_ob5.jsp`

- 357 บรรทัด
- พารามิเตอร์: `materialList`
- อ่านตาราง: `materialmaterial`, `movementtypemovementtype`, `movementtypemovementtypesettleruleitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`

- 181 บรรทัด
- อ่านตาราง: `wfxmlsecurity`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/updateMaterialFromIBByVG.jsp`

- 144 บรรทัด
- พารามิเตอร์: `materiallist`, `vg_updatecost`, `vg_mattype`
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/updateStatustoO2O.jsp`

- 98 บรรทัด · ตอบ JSON
- พารามิเตอร์: `code`
- อ่านตาราง: `traderpartnertraderpartner`
- เขียนตาราง: `update traderpartnertraderpartner`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_businesspartner.jsp`

- 134 บรรทัด · ตอบ JSON
- พารามิเตอร์: `businesspartner_code`
- อ่านตาราง: `traderpartnertraderpartner`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `https://uatgwapis.goldgateway.co.th/stddata/getcustomerstatusapi`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_ggwkyccooperate.jsp`

- 56 บรรทัด · ตอบ JSON
- พารามิเตอร์: `code`
- เขียนตาราง: `update ggwkyccorporationggwkyccorporation`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_maincustomerkey.jsp`

- 251 บรรทัด · ตอบ JSON
- พารามิเตอร์: `name`, `taxid`, `phone`, `prospect`, `member`, `taxinvoiceinfo`, `businesspartner`, `branchno`, `branchname`, `begindate`, `issueDate`, `expireDate`, `sex`, `birthDate`, `occupation`, `income`, `age`, `fax`, `email`, `facebook`, `lineid`, `twitter`, `instagram`, `address`, `district`, `city`, `country`, `zipcode`, `image`, `channel`
- อ่านตาราง: `employeeemployee`, `maincustomerkeymaincustomerkey`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52213/red/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`, `http://127.0.0.1:8080`, `https://uatgwerp.goldgateway.co.th/red/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`, `http://127.0.0.1:8080/red/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_traderpartner.jsp`

- 57 บรรทัด · ตอบ JSON
- พารามิเตอร์: `code`
- เขียนตาราง: `update traderpartnertraderpartner`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_ar_from_ob.jsp`

- 72 บรรทัด
- อ่านตาราง: `ararreferenceitem`
- เขียนตาราง: `update ararmaterialitem`, `update ararreferenceitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_ar_from_stm.jsp`

- 128 บรรทัด
- พารามิเตอร์: `value`
- อ่านตาราง: `ararmaterialitem`, `ararreferenceitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_ob_from_stm.jsp`

- 122 บรรทัด
- พารามิเตอร์: `value`
- อ่านตาราง: `outbounddeliveryoutbounddeliverymaterialitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_outbound.jsp`

- 66 บรรทัด
- อ่านตาราง: `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`
- เขียนตาราง: `update outbounddeliveryoutbounddeliverymaterialitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_stx_from_ob.jsp`

- 71 บรรทัด
- อ่านตาราง: `salestaxinvoicesalestaxinvoicematerialitem`
- เขียนตาราง: `update salestaxinvoicesalestaxinvoicematerialitem`, `update salestaxinvoicesalestaxinvoicereferenceitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/update_vat_stx_from_stm.jsp`

- 126 บรรทัด
- พารามิเตอร์: `value`
- อ่านตาราง: `salestaxinvoicesalestaxinvoicematerialitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/validate_product.jsp`

- 100 บรรทัด
- พารามิเตอร์: `pos_movementtype`, `count`, `product_code`
- อ่านตาราง: `materialmaterial`, `movementtypemovementtype`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ac.jsp`

- 30 บรรทัด
- Facade: `GltxFacade`
- BP ที่อ้าง: `GEN_AC_005`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-approve.jsp`

- 127 บรรทัด
- พารามิเตอร์: `sub_action`, `sub_action_value`, `bpName`, `bpFlowID`, `txNo`, `txType`
- อ่านตาราง: `pvpv`, `taxtxtaxtx`
- Facade: `WFControllerFacade`, `PvFacade`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-dc.jsp`

- 184 บรรทัด
- Facade: `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CheckFunction.checkSTXforOB5`, `CheckFunction.checkTSRforOB5`, `CheckFunction.checkMatItemsCount`, `CoreFunction.loadDoccontrolConfInit`, `CoreFunction.loadStateByTxNo`
- BP ที่อ้าง: `CLT_005_OB`, `CLT_010_OB5`
- เรียกหน้าอื่น: `wf-checkcondition.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-fi.jsp`

- 867 บรรทัด
- อ่านตาราง: `apap`, `popo`, `popopaymentitem`, `pvpv`, `traderpartnertraderpartner`
- Facade: `ApFacade`, `ArFacade`, `PvFacade`, `RvFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.checkInvoiceforCN_IB5OB5_AP5AR5`, `CoreFunction.checkNotCreateChild`, `CoreFunction.checkOutstanding_afterVat_ByModels`, `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_FI_001_AP7`, `GEN_FI_001_AP6`, `GEN_FI_001_AP5`, `GEN_FI_005_AR5`, `GEN_FI_005_AR6`, `GEN_FI_002_PV`, `GEN_FI_006_RV`, `GEN_FI_014_Armedium`, `GEN_FI_013_Apmedium`, `GEN_CO_008_QR`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ib_ib5.jsp`

- 677 บรรทัด
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliveryexpenditem`, `inbounddeliveryinbounddeliverymaterialitem`, `popo`, `popoexpenditem`, `popomaterialitem`
- เขียนตาราง: `delete inbounddeliveryinbounddeliveryexpenditem`, `update inbounddeliveryinbounddeliveryexpenditem`
- Facade: `InbounddeliveryFacade`, `PoFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkTradingNonStock`, `CoreFunction.F16_01_CheckOutstandingByModels`, `CoreFunction.getSystemParameter`, `SerialNumberFunction.checkCreateSerial`, `SerialNumberFunction.checkMovementSerial`, `SerialNumberFunction.checkSerial_post_h`, `MMFunction.disPlayErrorStock`, `GoldtradeFunction.checkIBMaterialItem_SkuItem`, `MMFunction.checkStockdetail`, `CoreFunction.checkInvoiceforCN_IB5OB5_AP5AR5`, `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_PC_005`, `GEN_PC_006`, `CLT_014_IB5`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-mm.jsp`

- 954 บรรทัด
- Facade: `TransferstockFacade`, `TransferstockrequestFacade`, `GrFacade`, `GiFacade`, `AdjuststockFacade`, `PricechangeFacade`, `SerialnumberupdateFacade`, `GdFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkStockdetail`, `MMFunction.disPlayErrorStock`, `SerialNumberFunction.checkSerial_post_h`, `CoreFunction.getdiscount_value`, `SerialNumberFunction.checkCreateSerial`, `SerialNumberFunction.checkMovementSerial`, `CoreFunction.F16_01_CheckStockStausByModels`, `CoreFunction.checkConfirmPricechange`, `SerialNumberFunction.checkExistSerialByModels`, `GoldtradeFunction.checkBalanceGD`, `GoldtradeFunction.checkBalanceGDDetail`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`, `GEN_MM_013_MovingRequest`, `GEN_MM_001_GR`, `GEN_MM_002_GI`, `GEN_MM_003_AdjustStock`, `GEN_MM_004_PriceChange`, `GEN_MM_015_SerialUpdate`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ob_ob5.jsp`

- 656 บรรทัด
- อ่านตาราง: `outletoutlet`
- Facade: `OutbounddeliveryFacade`, `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`, `MMFunction.checkStockdetail`, `MMFunction.disPlayErrorStock`, `SerialNumberFunction.checkMovementSerial`, `CoreFunction.F16_01_CheckStockStausByModels`, `MMFunction.checkTradingNonStock`, `GoldtradeFunction.checkOBMaterialItem_SkuItem`, `CoreFunction.querydata`, `CoreFunction.F16_01_CheckOutstandingByModels`, `CoreFunction.getSystemParameter`, `CoreFunction.F16_01_CheckDeliveryUnit`, `CheckFunction.checkSTXforOB5`, `CoreFunction.checkInvoiceforCN_IB5OB5_AP5AR5`, `CheckFunction.checkTSRforOB5`
- BP ที่อ้าง: `GEN_SD_002_Outbound`, `GEN_SD_006`
- เรียกหน้าอื่น: `wf-checkcondition.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-pc.jsp`

- 72 บรรทัด
- Facade: `PoFacade`
- ฟังก์ชันที่เรียก: `PCFunction.getPRMaterialItemStatus_0_By_POTxNo`
- BP ที่อ้าง: `GEN_PC_003`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-register.jsp`

- 496 บรรทัด · ตอบ JSON
- อ่านตาราง: `ggwnettingtradeggwnettingtrade`, `ggwnettingtradeggwnettingtradebuytradeitem`, `ggwnettingtradeggwnettingtradeselltradeitem`, `popo`, `popomaterialitem`, `pvpv`, `pvpvmaterialitem`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`, `saleordersaleordermaterialitem`
- Facade: `GgwcustomermarginFacade`, `GgwkyccorporationFacade`, `TransferstockFacade`, `GgwnettingtradeFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `TradexFunction.getDepositCostByMaterialCode`, `MMFunction.disPlayErrorStock`
- BP ที่อ้าง: `GEN_GGW_CUSTOMERMargin`, `GEN_GGW_CUSTOMERMargin_Special`, `GEN_GGW_KYCCorporaTion`, `GEN_GGW_KYCCorporaTion_2level`, `GEN_GOLDX_002_TransferStock`, `GEN_GGW_NettingTrade`
- เรียกหน้าอื่น: `wf-checkcondition.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-sd.jsp`

- 65 บรรทัด
- Facade: `DayendtransactionFacade`, `PosdayendFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.checkConfirmDE`
- BP ที่อ้าง: `GEN_SD_007_Dayend`, `GEN_SD_008_POSDayend`
- เรียกหน้าอื่น: `wf-checkcondition.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-undo.jsp`

- 2268 บรรทัด
- พารามิเตอร์: `bpName`, `piId`, `bpFlowID`, `txNo`, `txType`, `state`
- อ่านตาราง: `arar`, `arardeposititem`, `ararreferencetaxinvoiceitem`, `gigi`, `gltxgltx`, `grgr`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem`, `outputtaxoutputtax`, `outputtaxoutputtaxoutputtaxitem`, `qrqr`, `rvrv`, `rvrvcreditnoteitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `traderpartnertraderpartner`, `transferstocktransferstock`, `wfdocumenttypereference`, `wfdocumenttyperule`
- Facade: `ArFacade`, `RvFacade`, `PvFacade`, `ClearingFacade`, `SettelementFacade`, `ApmediumFacade`, `ArmediumFacade`, `ApFacade`, `GltxFacade`, `ArsubledgerupdateFacade`, `ApsubledgerupdateFacade`, `SpecialledgerupdateFacade`, `GltxcostcenterFacade`, `GltxprofitcenterFacade`, `QpFacade`, `QrFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade`, `TransferstockFacade` … (+16)
- ฟังก์ชันที่เรียก: `AAFunction.checkUndoASP`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.getSystemParameter`, `MMFunction.checkStockdetail`, `MMFunction.disPlayErrorStock`, `CoreFunction.F16_01_CheckStockStausByModels`, `SerialNumberFunction.checkMovementSerial`
- BP ที่อ้าง: `GEN_PC_005`, `GEN_PC_006`, `GEN_MM_016_Work_In_Process_customize`, `GEN_SD_002_Outbound`, `GEN_MM_001_GR`, `GEN_MM_002_GI`, `GEN_SD_006`, `GEN_SD_008_POSDayend`, `GEN_MM_006_TransferStock`, `GEN_MM_004_PriceChange`, `GEN_FI_011_ARUpdate`, `GEN_FI_012_APUpdate`, `GEN_FI_021_APSpecialUpdate`, `GEN_FI_022_ARSpecialUpdate`, `GEN_MM_003_AdjustStock`, `GEN_SD_001`, `GEN_PC_003`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `displayTxPath.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-wip.jsp`

- 181 บรรทัด
- อ่านตาราง: `gigi`, `grgr`, `workinprocessworkinprocess`
- Facade: `WorkinprocessFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`
- BP ที่อ้าง: `GEN_MM_016_Work_In_Process_customize`, `GEN_MM_016_Work_In_Process_standard`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition.jsp`

- 190 บรรทัด
- พารามิเตอร์: `bpName`, `bpFlowID`, `txNo`, `txType`, `mmType`
- Facade: `WFControllerFacade`, `ArFacade`, `RvFacade`, `PvFacade`, `ClearingFacade`, `SettelementFacade`, `ApmediumFacade`, `ArmediumFacade`, `ApFacade`, `GltxFacade`, `ArsubledgerupdateFacade`, `ApsubledgerupdateFacade`, `SpecialledgerupdateFacade`, `GltxcostcenterFacade`, `GltxprofitcenterFacade`, `QpFacade`, `QrFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade` … (+4)
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ob_ob5.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ib_ib5.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-dc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-register.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ob_ob5.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ib_ib5.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-dc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition-register.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkcondition_test.jsp`

- 109 บรรทัด
- อ่านตาราง: `outletoutlet`
- Facade: `WFControllerFacade`, `TransferstockrequestFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getQueryData`, `CoreFunction.F02_02_getPriceConditionData`
- BP ที่อ้าง: `GEN_MM_013_MovingRequest`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-checkfunction.jsp`

- 195 บรรทัด
- Facade: `WFControllerFacade`, `GrFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`, `CoreFunction.F16_01_CheckStockStaus`
- เรียกหน้าอื่น: `_ace_t_outbound.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-test-checkcondition-ib.jsp`

- 205 บรรทัด
- พารามิเตอร์: `actionType`, `refTxNoList`
- Facade: `WFControllerFacade`, `InbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`, `CoreFunction.F16_01_CheckStockStaus`
- เรียกหน้าอื่น: `wf-test-checkcondition.jsp`, `_ace_t_outbound.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-test-checkcondition.jsp`

- 205 บรรทัด
- พารามิเตอร์: `actionType`, `refTxNoList`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`, `CoreFunction.F16_01_CheckStockStaus`
- เรียกหน้าอื่น: `_ace_t_outbound.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wf-wfcheckconstrain.jsp`

- 104 บรรทัด
- พารามิเตอร์: `movementtypeCode`, `datareport`, `countitem`, `stockstatusCode_`, `materialCode_`, `from_stockstatusCode_`, `to_stockstatusCode_`
- ฟังก์ชันที่เรียก: `MMFunction.loadWfdocconstrainByMovementtypeCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/util/wfgui3displayreportxml.jsp`

- 1785 บรรทัด
- พารามิเตอร์: `dateDD`, `dateMM`, `dateYY`, `interval_date`, `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `statementType`, `fromdate`, `todate`, `fieldsearchvalue`, `piid`, `txno`, `detailOrderNo`, `matchid`, `bankbookCode`, `fieldsearchqp1`, `fieldsearchqp2`, `fieldsearchqp3`, `fieldsearchqp4`, `fieldsearchqr1`, `fieldsearchqr2`, `fieldsearchqr3`, `fieldsearchqr4`, `fieldsearchapm1`, `fieldsearchapm2`, `fieldsearchapm3`, `fieldsearchapm4`, `fieldsearcharm1`, `fieldsearcharm2`, `fieldsearcharm3`, `fieldsearcharm4`, `diff_amount`, `bank_amount`, `amount`, `isbank`, `search_adv_amount`, `outletADV_Code` … (+17)
- อ่านตาราง: `apmediumapmedium`, `arar`, `armediumarmedium`, `bankbookbankbook`, `bankreconcileconfigbankreconcileconfig`, `bankstatementbankstatement`, `employeeemployee`, `gltxgltx`, `outbounddeliveryoutbounddelivery`, `posdayendposdayend`, `posdayendposdayendpaymentitem`, `posoutbounddeliveryposoutbounddelivery`, `purchasetaxinvoicepurchasetaxinvoice`, `pvpv`, `pvpvreferencetaxinvoiceitem`, `qpqp`, `qpqpwithdrawitem`, `qrqr`, `qrqrdeposititem`, `redretailvariable`, `reminderreminder`, `rvrv`, `rvrvreferencetaxinvoiceitem`, `salestaxinvoicesalestaxinvoice`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `-controller.jsp`

