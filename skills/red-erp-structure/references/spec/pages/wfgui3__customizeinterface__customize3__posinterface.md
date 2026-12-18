# หน้า JSP: `wfgui3/customizeinterface/customize3/posinterface`

111 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/checkCoupon.jsp`

- 52 บรรทัด · ตอบ JSON
- พารามิเตอร์: `membercode`, `promotioncode`, `barcode`
- อ่านตาราง: `materialmaterial`, `membermember`, `membermemberavailablecouponitem`, `promotionpromotion`, `promotionpromotionconditionitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/dayendNewCheck.jsp`

- 70 บรรทัด
- พารามิเตอร์: `date`, `outlet`
- อ่านตาราง: `dayendtransactiondayendtransaction`, `outletoutlet`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/dayendSuccessCheck.jsp`

- 70 บรรทัด
- พารามิเตอร์: `date`, `outlet`
- อ่านตาราง: `dayendtransactiondayendtransaction`, `outletoutlet`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/dayend_save_process.jsp`

- 382 บรรทัด
- พารามิเตอร์: `remark`, `txType`, `txNo`, `detailOrderNo`, `outletCode`, `branchCode`, `countitem`, `countcloseday`, `txno_`, `countmaterial`, `materialcode_`, `price_`, `receivemethodCode_`, `countdeposit`, `remarkcash`, `amount`, `remark_voucher`, `disp_txdate`, `disp_totalCash`, `pos_cash`, `pos_creditcard`, `pos_voucher`, `remarkinfo`, `dayclose_date`, `totalvouchure`, `totalvouchureqty`, `remarkitem`, `totalpricematerial`, `totalpricematerial_creditcard`, `totalpricematerial_cash`, `totalAmountVouchure`, `accountno`, `receivemethod`, `totalcreditcardaccount`, `totalcreditcard`, `countcreditaccount`, `priceaccountcredit_`, `bankbookcode_`, `countcredit`, `countcredititem` … (+6)
- อ่านตาราง: `armediumarmedium`, `receivemethodreceivemethod`, `rvrv`, `rvrvmaterialitem`, `rvrvpaymentitem`
- Facade: `WFControllerFacade`
- BP ที่อ้าง: `GEN_SD_007_Dayend`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/dayendtransaction.jsp`

- 1986 บรรทัด
- อ่านตาราง: `receivemethodreceivemethod`
- Facade: `OutletFacade`, `BranchFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayend_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendSuccessCheck.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendNewCheck.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/gen_tel_customer.jsp`

- 47 บรรทัด
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/mainmenuguiposdetail.jsp`

- 875 บรรทัด · ตอบ JSON
- อ่านตาราง: `employeeemployee`, `users`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `posgui5.jsp`, `/jsp/wfgui3/logout_pos.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2.jsp`, `/login/ssoguiaction.jsp`, `/jsp/wfgui3/customizeinterface/customize2/maincustomize2.jsp`, `/jsp/wfgui3/customizeinterface/customize1/maincustomize2.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/mainmenuguiposdetail_set_param.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/mainmenuguiposdetail_set_param.jsp`

- 8 บรรทัด
- พารามิเตอร์: `mainmenuguiposdetail_current_menu_id`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/mainmenuguiposdetailnan.jsp`

- 1484 บรรทัด · ตอบ JSON
- อ่านตาราง: `employeeemployee`, `outletoutlet`, `users`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `posgui5.jsp`, `/jsp/wfgui3/logout_pos.jsp`, `/login/loginreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2.jsp`, `/login/ssoguiaction.jsp`, `/jsp/wfgui3/customizeinterface/customize2/maincustomize2.jsp`, `/jsp/wfgui3/customizeinterface/customize1/maincustomize2.jsp`, `mainmenuguiposdetail.jsp`, `/acewebservice/posapiprocess/mainapi/pos_menudetail.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/mainmenuguiposdetail_set_param.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`
- URL ภายนอก: `http://bomarketpl.goldgateway.co.th:4164/ace/loginsso`, `http://192.168.24.164:8081/ace/loginsso?token=[REDACTED]&ssousername=admin&ssopassword=[REDACTED]&ssocompanyid=1004400006&pageurl=%2Fshopadmin%2Findex.face%3FprojectId%3D1%26ssomainservercontext%3D`, `http://192.168.24.164:8081`, `http://192.168.24.197:8080`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/mainpage.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 599 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- อ่านตาราง: `redposvariable`, `users`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `pos_createposoutbound.jsp`, `pos_createposinbound.jsp`, `pos_change_gold.jsp`, `pos_change_product_20220615.jsp`, `pos_change_product.jsp`, `pos_createibu_from_ib.jsp`, `pos_contract_close_pawn.jsp`, `pos_forfeit_pawn.jsp`, `pos_increase_decrease_pawn.jsp`, `pos_return_gewelry.jsp`, `pos_repair_gold.jsp`, `pos_printinvoice.jsp`, `pos_saleinvoice.jsp`, `pos_voidposoutbound.jsp`, `pos_checktransaction.jsp`, `pos_datainterface.jsp` … (+38)

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/oct_update_ob.jsp`

- 379 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txno_list`
- อ่านตาราง: `poststockpoststocksummary_carry`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/api/_ace_api_inc.jsp`, `_ace_t_posoutbound.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/oct_updatepos_extrad_item.jsp`

- 118 บรรทัด
- พารามิเตอร์: `actionType`, `txno_list`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `PosoutbounddeliveryFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- URL ภายนอก: `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=create&key_code=OLDCODE&code=C0001&name=1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`, `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=update&key_code=C0001&code=C0001U&name=U1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/outlet_page.jsp`

- 111 บรรทัด
- เรียกหน้าอื่น: `/login/loginreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/outlet_page_submit.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Kanit`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/outlet_page_submit.jsp`

- 79 บรรทัด
- พารามิเตอร์: `outlet`, `actiontype`, `checkposinterface`, `mainpageposoutletcode`
- Facade: `OutletFacade`
- เรียกหน้าอื่น: `customize2/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_change_old_new.jsp`

- ชื่อ/หัวข้อ: Save · 1377 บรรทัด
- Facade: `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/util/display/downloadImgLink.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_change_product.jsp`

- ชื่อ/หัวข้อ: Save · 1260 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `redposvariable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_receive_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_checkroles_authen.jsp`

- 78 บรรทัด
- พารามิเตอร์: `userName`, `passWord`, `actionType`
- อ่านตาราง: `redposvariable`, `users`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_checktransaction.jsp`

- ชื่อ/หัวข้อ: เลือก · 555 บรรทัด
- พารามิเตอร์: `variablegroup`
- Facade: `PosoutbounddeliveryFacade`, `PosinbounddeliveryFacade`, `PosinbounddeliveryupdateFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `_ace_t_posoutbound_gold.jsp`, `_ace_t_posinbound_gold.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_internal_refdocno.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_checktransaction_ib.jsp`

- ชื่อ/หัวข้อ: Save · 271 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_checktransaction_ob.jsp`

- ชื่อ/หัวข้อ: Save · 195 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_contract_close_pawn.jsp`

- ชื่อ/หัวข้อ: เลือก · 672 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_create_chageproduct_save_process.jsp`

- 2118 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `auto_datainterface`, `action_status`, `pos_status`, `load_txno`, `memberCode`, `add_point`, `redeem_point`, `point_discount`, `all_point`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `promotion_addpoint`, `promotion_redeempoint`, `gs_businesspartnerCode`, `paymenmethod_goldwithdraw`, `subtract_point`, `promotion_subtractpoint`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_amount_change`, `pos_pay_back`, `pos_pay_more`, `pos_new_amount`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type` … (+116)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `posoutbounddeliveryposoutbounddelivery`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosoutbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`, `ReceivemethodFacade`, `MemberpointFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`, `SDFunction.updateImportstatusSaleOrderByOB`, `SDFunction.updateImportstatusSaleOrder`
- BP ที่อ้าง: `GEN_POS_003_POSOB5`, `GEN_SD_009_Memberpoint`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createdayend_shift.jsp`

- 123 บรรทัด
- พารามิเตอร์: `principle_id`, `actiontype`, `principle_date`, `principle_outletcode`, `principle_branchcode`, `principle_employeecode`, `principle_capital_cash`, `principle_receive_cash`, `principle_return_cash`, `principle_remain_cash`, `principle_pay_cash`, `principle_dayend_employeecode`, `principle_dayend_txno`
- อ่านตาราง: `pos_dayend_shift`
- เขียนตาราง: `insert pos_dayend_shift`, `update pos_dayend_shift`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createfrugalbusinesspartner_save_process.jsp`

- 187 บรรทัด
- พารามิเตอร์: `actiontype`, `memberCode`, `facade_Name`, `customer_code`, `customertype_code`, `customergroup_code`, `businesspartner_code`, `businesspartner_name`, `businesspartner_tel`, `businesspartner_taxid`, `businesspartner_address`, `businesspartner_province`, `businesspartner_zipcode`, `businesspartner_country`, `businesspartner_email`, `businesspartner_facebook`, `businesspartner_instagram`, `businesspartner_twitter`, `businesspartner_line`, `businesspartner_gender`, `businesspartner_business`, `businesspartner_birthdate`, `businesspartner_income`, `businesspartner_img`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `PosoutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createibu_from_ib.jsp`

- ชื่อ/หัวข้อ: เลือก · 428 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createkyc_save_process.jsp`

- 144 บรรทัด
- พารามิเตอร์: `pos_facadename`, `pos_initial_state`, `txdate`, `txno`, `txtype`, `pos_ob_movementtypecode`, `pos_ob_documentcategorycode`, `pos_taxinvoiceinfo_id`, `pos_taxinvoiceinfo_code`, `pos_taxinvoiceinfo_name`, `pos_taxinvoiceinfo_phone`, `pos_taxinvoiceinfo_taxid`, `pos_taxinvoiceinfo_address`, `pos_taxinvoiceinfo_province`, `pos_taxinvoiceinfo_zipcode`, `pos_taxinvoiceinfo_country`, `pos_taxinvoiceinfo_email`, `pos_taxinvoiceinfo_facebook`, `pos_taxinvoiceinfo_instagram`, `pos_taxinvoiceinfo_twitter`, `pos_taxinvoiceinfo_line`, `pos_taxinvoiceinfo_gender`, `pos_taxinvoiceinfo_occupation`, `pos_taxinvoiceinfo_income`, `pos_taxinvoiceinfo_kyc_address`, `pos_taxinvoiceinfo_kyc_addresswork_name`, `pos_taxinvoiceinfo_kyc_occupation`, `pos_taxinvoiceinfo_kyc_work_address`
- Facade: `KyccustomerFacade`, `EmployeeFacade`, `TaxinvoiceinfoFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createob5.jsp`

- 201 บรรทัด
- พารามิเตอร์: `variablegroup`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createob5_no_doc.jsp`

- 75 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createob_from_ar_paying.jsp`

- ชื่อ/หัวข้อ: Save · 1877 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `redposvariable`
- Facade: `RvFacade`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervpaypaying_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_receive_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_updateposoutbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervspecialfrugal_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createpvspecialfrugal_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createob_from_so.jsp`

- ชื่อ/หัวข้อ: Save · 380 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createob_from_so_receive.jsp`

- ชื่อ/หัวข้อ: Save · 708 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `redposvariable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_receive_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createpdpa_save_process.jsp`

- 123 บรรทัด
- พารามิเตอร์: `pos_facadename`, `pos_initial_state`, `txdate`, `txno`, `txtype`, `pos_ob_movementtypecode`, `pos_ob_documentcategorycode`, `pos_taxinvoiceinfo_id`, `pos_taxinvoiceinfo_code`, `pos_taxinvoiceinfo_name`, `pos_taxinvoiceinfo_phone`, `pos_taxinvoiceinfo_taxid`, `pos_taxinvoiceinfo_address`, `pos_taxinvoiceinfo_province`, `pos_taxinvoiceinfo_zipcode`, `pos_taxinvoiceinfo_country`, `pos_taxinvoiceinfo_email`, `pos_taxinvoiceinfo_facebook`, `pos_taxinvoiceinfo_instagram`, `pos_taxinvoiceinfo_twitter`, `pos_taxinvoiceinfo_line`, `pos_taxinvoiceinfo_gender`, `pos_taxinvoiceinfo_occupation`, `pos_taxinvoiceinfo_income`
- Facade: `PdpacustomerFacade`, `EmployeeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound.jsp`

- ชื่อ/หัวข้อ: Save · 548 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_forfeit_save_process.jsp`

- 1679 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `pawn_paymentmethodcode`, `refdocno`, `sumFixPrice`, `start_deposit_date`, `end_deposit_date`, `param_pos_no_cal_vat`, `attachfile`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `extra_discount_value`, `extra_discount_name`, `headerPromotioncode`, `currencyCode`, `vat_businesspartner_code`, `vat_businesspartner_name`, `vat_businesspartner_taxid`, `vat_businesspartner_address`, `vat_businesspartner_country` … (+77)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `posinbounddeliveryposinbounddelivery`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosinbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_pawn_gold_end_process.jsp`

- 152 บรรทัด
- พารามิเตอร์: `load_txno`, `pos_variable_group`, `internal_refdocno`, `installment_discount`, `payamount`
- Facade: `WFControllerFacade`, `PosinbounddeliveryFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_pawn_gold_save_process.jsp`

- 1675 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `pawn_paymentmethodcode`, `refdocno`, `sumFixPrice`, `start_deposit_date`, `end_deposit_date`, `param_pos_no_cal_vat`, `attachfile`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `extra_discount_value`, `extra_discount_name`, `headerPromotioncode`, `currencyCode`, `vat_businesspartner_code`, `vat_businesspartner_name`, `vat_businesspartner_taxid` … (+80)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `posinbounddeliveryposinbounddelivery`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosinbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_save_process.jsp`

- 1662 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `action_status`, `pos_status`, `load_txno`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `salepersonCode`, `referralCode`, `auto_datainterface`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `refdocno`, `start_deposit_date`, `end_deposit_date`, `param_pos_no_cal_vat`, `datepanalty`, `attachfile`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `txdate_retro`, `extra_discount_value`, `extra_discount_name`, `headerPromotioncode` … (+71)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`, `PosinbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinboundupdate_save_process.jsp`

- 1863 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `action_status`, `pos_status`, `load_txno`, `salepersonCode`, `referralCode`, `auto_datainterface`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `pos_close_refdoc`, `param_pos_no_cal_vat`, `refdocno`, `flow_refdocno_0`, `start_deposit_date`, `end_deposit_date`, `datepanalty`, `attachfile`, `interest_rate_current`, `is_advance_interest2`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `txdate_retro`, `extra_discount_value` … (+71)
- อ่านตาราง: `consignmentgoldconfigconsignmentgoldconfig`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `posinbounddeliveryposinbounddelivery`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosinbounddeliveryFacade`, `WFUtilityFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`, `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound.jsp`

- ชื่อ/หัวข้อ: Save · 311 บรรทัด
- พารามิเตอร์: `variablegroup`
- Facade: `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_receive_save_process.jsp`

- 1192 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `load_txno`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `plan_delivery_date`, `collection_type`, `attachfile`, `countoutbound`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `extra_discount_value`, `extra_discount_name`, `headerPromotioncode`, `currencyCode`, `vat_businesspartner_code`, `vat_businesspartner_name`, `vat_businesspartner_taxid`, `vat_businesspartner_address`, `vat_businesspartner_country`, `vat_businesspartner_tel` … (+49)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `redposvariable`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update outbounddeliveryoutbounddelivery`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosoutbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`, `ReceivemethodFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`, `SDFunction.updateImportstatusSaleOrderByOB`, `SDFunction.updateCheckOrderOBSaleorder`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_save_process.jsp`

- 2876 บรรทัด · ตอบ JSON
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `auto_datainterface`, `action_status`, `pos_status`, `load_txno`, `memberCode`, `add_point`, `redeem_point`, `point_discount`, `all_point`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `promotion_addpoint`, `promotion_redeempoint`, `gs_businesspartnerCode`, `paymenmethod_goldwithdraw`, `payment_fee_amount`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_use_member`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `plan_delivery_date`, `duration_delivery_date`, `end_plan_delivery_date` … (+94)
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `redposvariable`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `PosoutbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`, `ReceivemethodFacade`, `GoldsavingFacade`, `OutletFacade`, `MemberpointFacade`, `PosinbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getMaterialInfo`, `GoldFunction.getGoldAssociationPrice`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`, `GoldSavingFunction.calculateCostGoldsaving`, `GoldSavingFunction.calculateCostGoldsavingCompany`, `GoldSavingFunction.updateFlowRefdocno`, `SDFunction.updateImportstatusSaleOrderByOB`, `SDFunction.updateImportstatusSaleOrder`, `CoreFunction.F15_01_convertUnit`, `CoreFunction.F15_01_07_getUnitofmeasureDimension`, `APIRestfulConnector.processAPICallout`
- BP ที่อ้าง: `GEN_GS_001_Goldsaving`, `GEN_SD_009_Memberpoint`, `GEN_POS_006_POSIB`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `/red/acewebservice/posgoldapiprocess/sendgoldsavingnotifynio.jsp`
- URL ภายนอก: `http://127.0.0.1:8080/red/acewebservice/posapiprocess/crm_api_create_contactactivity.jsp`, `http://192.168.24.181:9101/coinreward/reducecoin`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createpvspecialfrugal_save_process.jsp`

- 560 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `auto_datainterface`, `action_status`, `pos_status`, `load_txno`, `memberCode`, `add_point`, `redeem_point`, `point_discount`, `all_point`, `promotion_addpoint`, `promotion_redeempoint`, `gs_businesspartnerCode`, `pos_initial_state`, `trans_fee_amount`, `attachfile`, `pos_ob_vattype`, `branchcode`, `outletcode`, `currencyCode`, `remark`, `customerCode`, `countoutbound`, `p_flow_refdocno`, `p_flow_refdoctype`, `itemtype`, `productcode`, `unitcode`, `qty`, `price_goldsaving`, `total_net`, `flow_refdocno_`, `flow_refdoctype_`, `flow_refdetailorderno_`, `vat_businesspartner_code` … (+25)
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PvFacade`, `BusinesspartnerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createrv_from_so_paying.jsp`

- ชื่อ/หัวข้อ: Save · 167 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervpaypaying_save_process.jsp`

- 510 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `auto_datainterface`, `action_status`, `pos_status`, `load_txno`, `so_txno`, `ar_txno`, `memberCode`, `add_point`, `redeem_point`, `point_discount`, `all_point`, `promotion_addpoint`, `promotion_redeempoint`, `gs_businesspartnerCode`, `pos_initial_state`, `trans_fee_amount`, `attachfile`, `pos_ob_movementtypecode`, `pos_ob_documentcategorycode`, `pos_ob_bp_name`, `pos_ob_txtype`, `pos_facadename`, `p_flow_refdocno`, `p_flow_refdoctype`, `p_parent_refdocno`, `p_parent_refdoctype`, `pos_ob_vattype`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `extra_discount_value` … (+19)
- อ่านตาราง: `salestaxinvoicesalestaxinvoice`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `ArFacade`, `BranchFacade`, `BusinesspartnerFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervspecialfrugal_save_process.jsp`

- 554 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `referralCode`, `refdocno`, `isDraft`, `auto_datainterface`, `action_status`, `pos_status`, `load_txno`, `memberCode`, `add_point`, `redeem_point`, `point_discount`, `all_point`, `promotion_addpoint`, `promotion_redeempoint`, `gs_businesspartnerCode`, `pos_initial_state`, `trans_fee_amount`, `attachfile`, `pos_ob_vattype`, `branchcode`, `outletcode`, `currencyCode`, `remark`, `customerCode`, `countoutbound`, `p_flow_refdocno`, `p_flow_refdoctype`, `itemtype`, `productcode`, `unitcode`, `qty`, `fixprice`, `fixprice_exclude`, `price_goldsaving`, `sub_total`, `total_net`, `flow_refdocno_` … (+28)
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `RvFacade`, `BusinesspartnerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createtaxinvoiceinfo_save_process.jsp`

- 326 บรรทัด
- พารามิเตอร์: `actiontype`, `member_code`, `facade_Name`, `customer_code`, `member_name`, `member_tel`, `member_taxid`, `member_address`, `member_province`, `member_zipcode`, `member_country`, `member_email`, `member_facebook`, `member_instagram`, `member_twitter`, `member_line`, `member_gender`, `member_business`, `member_birthdate`, `member_income`, `member_img`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`, `MemberFacade`, `PosoutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_customer_info_listing.jsp`

- ชื่อ/หัวข้อ: ข้อมูลลูกค้า · 1039 บรรทัด
- พารามิเตอร์: `variablegroup`
- Facade: `BusinesspartnerFacade`, `MemberFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createtaxinvoiceinfo_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_datainterface.jsp`

- ชื่อ/หัวข้อ: เลือก · 641 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `_ace_t_posoutbound_gold.jsp`, `_ace_t_posinbound_gold.jsp`, `_ace_t_posinbound.jsp`, `_ace_t_posinbound_close.jsp`, `_ace_t_posinbound_increase.jsp`, `_ace_t_posinbound_decrease.jsp`, `_ace_t_posso10.jsp`, `_ace_t_posob17.jsp`, `_ace_t_posibu.jsp`, `_ace_t_gi_forfeit.jsp`, `_ace_t_rv_specialfrugal.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_datainterface_by_dayend.jsp`

- 259 บรรทัด
- พารามิเตอร์: `txno`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`, `posdayendposdayend`, `posdayendposdayendpaymentitem`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryupdateposinbounddeliveryupdate`, `posoutbounddeliveryposoutbounddelivery`, `saleordersaleorder`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `_ace_t_posoutbound_gold.jsp`, `_ace_t_posoutbound.jsp`, `_ace_t_posso10.jsp`, `_ace_t_posob17.jsp`, `_ace_t_posinbound_gold.jsp`, `_ace_t_posinbound.jsp`, `_ace_t_posinbound_close.jsp`, `_ace_t_posinbound_increase.jsp`, `_ace_t_posinbound_decrease.jsp`, `_ace_t_posibu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_dayend_config_principle.jsp`

- ชื่อ/หัวข้อ: Outlet · 458 บรรทัด
- อ่านตาราง: `employeeemployee`, `outletoutlet`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createdayend_shift.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_dayend_save_process.jsp`

- 1093 บรรทัด
- พารามิเตอร์: `internal_refdocno`, `remark`, `txType`, `txNo`, `detailOrderNo`, `outletCode`, `branchCode`, `countitem`, `countcloseday`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_movementtypecode`, `pos_ob_bp_name`, `total_sum_creditcardaccount`, `disp_totalCash`, `pos_cash_initial`, `totalposCash`, `totalnegCash`, `totalsumCash`, `totalremainCash`, `totaldiffCash`, `totaldepositCash`, `disp_totalTransfer`, `totalposTransfer`, `totalnegTransfer`, `disp_totalOther`, `totalposOther`, `totalnegOther`, `countdeposit`, `remarkcash`, `departmentCode`, `vat_type`, `amount`, `remarktransfer`, `remark_other`, `disp_txdate`, `pos_cash`, `pos_creditcard`, `pos_voucher`, `remarkinfo` … (+52)
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`, `posdayendposdayendpaymentitem`, `posdayendposdayendreturnpaymentitem`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryupdateposinbounddeliveryupdate`, `posoutbounddeliveryposoutbounddelivery`, `pvpv`, `redposvariable`, `rvrv`, `saleordersaleorder`
- Facade: `WFControllerFacade`, `PosdayendFacade`, `PosoutbounddeliveryFacade`, `SaleorderFacade`, `OutbounddeliveryFacade`, `PosinbounddeliveryFacade`, `PosinbounddeliveryupdateFacade`, `RvFacade`, `PaymentmethodFacade`, `PvFacade`, `ReceivemethodFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_dayendtransaction-new.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2441 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- อ่านตาราง: `redposvariable`
- Facade: `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_datainterface_by_dayend.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/pos_dayendSuccessCheck.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/pos_dayendNewCheck.jsp`, `/jsp/wfgui3/customizeinterface/util/upload/uploadcheck.jsp`, `/jsp/util/display/downloadImgLink.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_dayendtransaction.jsp`

- ชื่อ/หัวข้อ: Start Camera · 4131 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- อ่านตาราง: `employeeemployee`, `redposvariable`
- Facade: `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`, `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_datainterface_by_dayend.jsp`, `upload/upload_multifiles.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/pos_dayendSuccessCheck.jsp`, `/jsp/wfgui3/customizeinterface/customize2/posinterface/pos_dayendNewCheck.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_dayend_save_process.jsp`, `/jsp/wfgui3/customizeinterface/util/upload/uploadcheck.jsp`, `/jsp/util/display/downloadImgLink.jsp`, `/jsp/wfgui3/upload/uploadstream.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createdayend_shift.jsp`, `/jsp/wfgui3/customizeinterface/util/upload/uploadcheckmultifiles.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_forfeit_pawn.jsp`

- ชื่อ/หัวข้อ: เลือก · 1141 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `outletoutlet`, `posinbounddeliveryposinbounddeliveryconsignmentitem`, `posinbounddeliveryposinbounddeliverymaterialitem`, `redposvariable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_forfeit_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold.jsp`

- ชื่อ/หัวข้อ: Save · 39 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold_app.jsp`

- ชื่อ/หัวข้อ: Save · 126 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold_app_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold_app_cancel_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold_app_cancel_process.jsp`

- 184 บรรทัด
- พารามิเตอร์: `load_txno`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosoutbounddeliveryFacade`, `MaterialFacade`, `GoldsavingFacade`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`, `CoreFunction.F15_01_convertUnit`
- BP ที่อ้าง: `GEN_POS_001_POSOB`, `GEN_GS_001_Goldsaving`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_frugal_gold_app_save_process.jsp`

- 184 บรรทัด
- พารามิเตอร์: `load_txno`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosoutbounddeliveryFacade`, `MaterialFacade`, `GoldsavingFacade`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`, `CoreFunction.F15_01_convertUnit`
- BP ที่อ้าง: `GEN_POS_001_POSOB`, `GEN_GS_001_Goldsaving`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_history_gold.jsp`

- ชื่อ/หัวข้อ: Gold Customer · 495 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_history_paying_gold.jsp`

- ชื่อ/หัวข้อ: Customer · 507 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include.jsp`

- ชื่อ/หัวข้อ: เลือก · 8756 บรรทัด
- พารามิเตอร์: `subtaskname`, `variablegroup`
- อ่านตาราง: `exchangerateexchangerate`
- Facade: `WFUtilityFacade`, `MaterialtypeFacade`, `MaterialgroupdFacade`, `MaterialFacade`, `SalepersonFacade`, `BusinesspartnerFacade`, `CreditcardtypeFacade`, `MemberFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.getSystemParameterAdmin`, `GoldFunction.getGoldAssociationPriceGoldSMT36`, `GoldFunction.getGoldAssociationPriceByMattype`, `GoldFunction.getGoldAssociationPriceGoldBar`, `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/myplugincorefunction.js`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/idcardreader/pos_include_id_card_reader.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/finance/pos_include_financial_method.jsp`, `posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`, `/jsp/util/display/downloadImgLink.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createtaxinvoiceinfo_save_process.jsp`, `/jsp/wfgui3/upload/uploadstream.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp`, `/acewebservice/api/_ace_t_posoutbound_delete_draft.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/gen_tel_customer.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include2.jsp`

- 7 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_ib_save.jsp`

- ชื่อ/หัวข้อ: บันทึกเอกสารสำเร็จ · 3863 บรรทัด
- พารามิเตอร์: `variablegroup`, `subtaskname`
- อ่านตาราง: `redposvariable`, `users`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.getSystemParameterAdmin`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinboundupdate_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_pawn_gold_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_pawn_gold_end_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_forfeit_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui4.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3-consign.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_partial_depost.jsp`

- 268 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_product_img.jsp`

- ชื่อ/หัวข้อ: Take Photo · 455 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/upload/uploadstream.jsp`
- URL ภายนอก: `http://127.0.0.1:5080/smartcard/data`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_revenue_expense.jsp`

- ชื่อ/หัวข้อ: Add Product List · 389 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_revenue_expense_methodcode.jsp`

- ชื่อ/หัวข้อ: Add Product List · 532 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_include_save.jsp`

- ชื่อ/หัวข้อ: บันทึกเอกสารสำเร็จ · 4640 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `redposvariable`, `users`
- Facade: `GRFacade`, `GIFacade`, `PosoutbounddeliveryFacade`, `PosinbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`, `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_MM_001_GR`, `GEN_MM_002_GI`, `GEN_POS_001_POSOB`, `GEN_POS_006_POSIB`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposoutbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_updateposoutbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervspecialfrugal_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createpvspecialfrugal_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui4.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3-so.jsp`, `wf-display-printgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creategr_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_create_chageproduct_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createposinbound_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_creatervpaypaying_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_increase_decrease_pawn.jsp`

- ชื่อ/หัวข้อ: เลือก · 497 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_oldpurchase_book.jsp`

- 491 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_posib_purchasebook_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_printinvoice.jsp`

- ชื่อ/หัวข้อ: Search · 918 บรรทัด
- Facade: `PosoutbounddeliveryFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_printinvoice_save_process.jsp`, `/acewebservice/api/_ace_t_posoutbound_gold.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_internal_refdocno.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_printinvoice_save_process.jsp`

- 292 บรรทัด
- พารามิเตอร์: `internal_refdocno`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `posob_txno`, `pos_invoice_customercode`, `pos_vat_businesspartner_vatbranch`, `pos_invoice_customer_name`, `pos_invoice_customer_id`, `pos_invoice_customer_address`, `pos_invoice_customer_zipcode`, `pos_invoice_customer_country`, `pos_invoice_customer_phone`, `pos_invoice_customer_email`, `pos_invoice_customer_city`, `pos_invoice_branchcode`, `pos_invoice_outletcode`, `pos_invoice_posidcode`, `pos_invoice_businessplace_for_txno`
- อ่านตาราง: `posoutbounddeliveryposoutbounddelivery`, `redposvariable`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `ChangeposoutbounddeliveryFacade`
- BP ที่อ้าง: `GEN_POS_004_changePOSOB`, `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_reward_gold.jsp`

- ชื่อ/หัวข้อ: Save · 254 บรรทัด
- พารามิเตอร์: `variablegroup`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_saleinvoice.jsp`

- ชื่อ/หัวข้อ: Save · 131 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_special_frugal_gold.jsp`

- ชื่อ/หัวข้อ: Save · 103 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`, `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_special_history_gold.jsp`

- ชื่อ/หัวข้อ: Gold Customer · 407 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/reportdefault/POSG/501/clear_temp_txno_bp.jsp`, `/reportdefault/POSG/501/create_temp_txno_bp.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_special_withdraw_gold.jsp`

- ชื่อ/หัวข้อ: Save · 149 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard.jsp`

- ชื่อ/หัวข้อ: Choose Outlet · 1593 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_change_product.jsp`

- ชื่อ/หัวข้อ: Start Camera · 868 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_consign.jsp`

- ชื่อ/หัวข้อ: Start Camera · 1838 บรรทัด
- พารามิเตอร์: `variablegroup`, `subtaskname`, `titlename`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload_consign.jsp`, `/jsp/util/display/downloadImgLink.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_frugal.jsp`

- ชื่อ/หัวข้อ: Start Camera · 2879 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_api_member.jsp`, `/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_create_businesspartner.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_update_businesspartner2.jsp`
- URL ภายนอก: `https://aps.amlo.go.th/aps/public/`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_increase_decrease_consign.jsp`

- ชื่อ/หัวข้อ: Back to previous · 1143 บรรทัด
- พารามิเตอร์: `variablegroup`, `subtaskname`, `titlename`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`, `upload/upload_consign.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_pay_paying_gold.jsp`

- ชื่อ/หัวข้อ: Start Camera · 742 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_pay_receive_gold.jsp`

- ชื่อ/หัวข้อ: Choose Outlet · 1254 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_receive.jsp`

- ชื่อ/หัวข้อ: Start Camera · 946 บรรทัด
- พารามิเตอร์: `variablegroup`, `subtaskname`, `titlename`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`, `upload/upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_standard_saving.jsp`

- ชื่อ/หัวข้อ: Choose Outlet · 1135 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`, `upload/upload.jsp`
- URL ภายนอก: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQndvX95OWJTga4yPpptS7T-1eFOzlxJdEAFp25lCEZTUuc4Ad1`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp`

- 198 บรรทัด
- พารามิเตอร์: `actionType`, `key_code`, `code`, `name`, `taxid`, `address`, `country`, `zipcode`, `mobile`, `phone`, `email`, `city`, `facebook`, `twitter`, `lineid`, `instagram`, `gender`, `business`, `birthdate`, `income`, `image`, `businesspartnertypeCode`, `branchno`, `is_vatregistration`, `customertypeCode`, `customergroupCode`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `TaxinvoiceinfoFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- URL ภายนอก: `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=create&key_code=OLDCODE&code=C0001&name=1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`, `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=update&key_code=C0001&code=C0001U&name=U1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_customer.jsp`

- ชื่อ/หัวข้อ: ข้อมูลลูกค้า · 836 บรรทัด
- พารามิเตอร์: `variablegroup`
- Facade: `BusinesspartnerFacade`, `MemberFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_createtaxinvoiceinfo_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_internal_refdocno - Copy.jsp`

- 114 บรรทัด
- พารามิเตอร์: `facade_name`, `list_txno`, `depstatus`, `full_invoice`, `status`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `GoldFunction.copyPOSToOutletVat`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_internal_refdocno.jsp`

- 114 บรรทัด
- พารามิเตอร์: `facade_name`, `list_txno`, `depstatus`, `full_invoice`, `status`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `GoldFunction.copyPOSToOutletVat`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_internal_refdocno_inbound_09.jsp`

- 549 บรรทัด
- พารามิเตอร์: `facade_name`, `list_txno`, `depstatus`, `full_invoice`, `status`
- เขียนตาราง: `update posinbounddeliveryposinbounddelivery`
- Facade: `WFControllerFacade`, `PosterminalFacade`, `OutletFacade`, `PosoutbounddeliveryFacade`, `PosinbounddeliveryupdateFacade`, `PosinbounddeliveryFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_posib_purchasebook_save_process.jsp`

- 114 บรรทัด
- พารามิเตอร์: `list_txno`, `sold_whom`, `sold_price`, `sold_date`, `sold_remark`
- Facade: `WFControllerFacade`, `PosinbounddeliveryFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- URL ภายนอก: `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=create&key_code=OLDCODE&code=C0001&name=1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`, `http://192.168.24.204:8080/red/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_update_businesspartner_save_process.jsp?actionType=update&key_code=C0001&code=C0001U&name=U1&taxid=2&address=3&country=4&zipcode=5&mobile=6&phone=7&email=8&city=9&businesspartnertypeCode=SA1-15&branchno=00000&is_vatregistration=Y&customertypeCode=SCT40&customergroupCode=CG-GEN`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_updateposoutbound_save_process.jsp`

- 1427 บรรทัด
- พารามิเตอร์: `pos_variable_group`, `internal_refdocno`, `salepersonCode`, `refdocno`, `isDraft`, `load_txno`, `auto_datainterface`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `pos_consign_status`, `plan_delivery_date`, `collection_type`, `attachfile`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `warehousecode`, `branchcode`, `customerCode`, `outletcode`, `shippingpoint`, `txdate`, `extra_discount_value`, `extra_discount_name`, `headerPromotioncode`, `currencyCode`, `vat_businesspartner_code`, `vat_businesspartner_name`, `vat_businesspartner_taxid`, `vat_businesspartner_address` … (+67)
- อ่านตาราง: `ararmaterialitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `outbounddeliveryoutbounddeliverymaterialitem`, `redposvariable`, `saleordersaleorder`, `saleordersaleordermaterialitem`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `PosterminalFacade`, `OutbounddeliveryFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SaleorderFacade`, `ReceivemethodFacade`, `PosoutbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`, `SDFunction.updateImportstatusSaleOrderByOB`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_void_save_process.jsp`

- 933 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variablegroupValue`, `internal_refdocno`, `trans_fee_amount`, `remark`, `pos_ob_documentcategorycode`, `pos_ob_txtype`, `pos_ob_stocktypecode`, `pos_ob_movementtypecode`, `pos_ob_stockstatuscode`, `pos_ob_vattype`, `pos_ob_bp_name`, `pos_ob_itemcategorycode`, `pos_facadename`, `pos_initial_state`, `pos_payment_item_type`, `void_remark`, `void_table_name`, `void_txno`, `void_status`, `void_import_status`, `report_check`, `listUndoTxNo`, `listIBUTxno`, `listCancelTxno`
- อ่านตาราง: `goldsavinggoldsaving`, `memberpointmemberpoint`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliveryconsignmenthistoryitem`, `posinbounddeliveryposinbounddeliveryconsignmentitem`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryupdateposinbounddeliveryupdate`, `posinbounddeliveryupdateposinbounddeliveryupdateconsignmentitem`, `redposvariable`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `wfdi`, `wfpi`, `wfpiwfdilink`, `wfti`
- เขียนตาราง: `delete posinbounddeliveryposinbounddeliveryconsignmenthistoryitem`, `update posinbounddeliveryposinbounddeliveryconsignmentitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_voidposoutbound.jsp`

- ชื่อ/หัวข้อ: Void · 671 บรรทัด
- พารามิเตอร์: `variablegroup`
- อ่านตาราง: `redposvariable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_void_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/pos_withdraw_gold.jsp`

- ชื่อ/หัวข้อ: Save · 63 บรรทัด
- พารามิเตอร์: `variablegroup`
- ฟังก์ชันที่เรียก: `GoldFunction.getGoldAssociationPriceGoldBar`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/posdocreportxml.jsp`

- 4643 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `find_field_type`, `checkall`, `pageNo`, `listingname`, `listingbill`, `loginUserRoles_str`, `txdate`, `movementtypecode`, `outletcode`, `st_fieldList`, `find_value_`, `date`, `branch_code`, `outlet_code`, `businesspartnerid`, `fromdate`, `todate`, `gstype`, `selectby`, `businesspartnercode`, `receivemethodcode`, `taxinvoiceinfocode`, `taxinvoiceinfoCode`, `fromTxdate`, `toTxdate`, `type`, `businesspartnerCode`, `txno`, `peroid`, `notinperoid`
- อ่านตาราง: `arar`, `ararmaterialitem`, `businesspartnerbusinesspartner`, `consignmentgoldconfigconsignmentgoldconfig`, `goldsavinggoldsaving`, `goldsavinggoldsavinggoldsavingitem`, `goldsavingupdategoldsavingupdate`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `inbounddeliveryinbounddeliverypaymentitem`, `maincustomerkeymaincustomerkey`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `membermember`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `outletoutlet`, `pos_dayend_shift`, `pos_menu`, `pos_menu_detail`, `pos_menu_sub`, `posdayendposdayend`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliveryattachitem`, `posinbounddeliveryposinbounddeliveryconsignmentitem`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`, `posinbounddeliveryupdateposinbounddeliveryupdate` … (+23)
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.F14_01_checkLockPostingPeroid`, `MMFunction.calculateConsignOutStandingInterest`, `GoldFunction.getGoldAssociationPrice`, `GoldFunction.getGoldAssociationPriceGoldBar`, `MMFunction.querydata`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/posdocreportapixml.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/posdocreportapixml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/posgui4index.jsp`

- 5 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereport2xml.jsp`

- 277 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `materialCode`, `serialNumber`, `storagelocationCode`, `movementtypeCode`, `actionType`, `itemcategoryCode`
- อ่านตาราง: `companypricecompanyprice`, `companypricecompanypricematerialgrouppriceitem`, `companypricecompanypricematerialtypepriceitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `outbounddeliveryoutbounddelivery`, `posoutbounddeliveryposoutbounddelivery`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getMovementTypeTo`, `SerialNumberFunction.serial_Storage_Status_Current`, `SerialNumberFunction.checkSerialNumberStauts`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `posinterfacereportsxml.jsp`, `posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportjson.jsp`

- 605 บรรทัด · ตอบ JSON
- พารามิเตอร์: `fieldlist`, `reportname`, `nameSpace`, `barcode`, `branchcode`, `outletcode`, `suppliercode`, `vattype`, `pos_ob_movementtypecode`, `pos_ob_txtype`, `parent_materialcode`, `weight`, `unit_weight`, `weightunitcode`, `timeprice`
- อ่านตาราง: `conditiondataconditiondatapriceitem`, `materialmaterial`, `materialsubgroupmaterialsubgroup`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`, `CompanypriceFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_convertUnit`, `CoreFunction.getSystemParameterAdmin`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F02_02_getMaterialInfo`, `GoldFunction.getGoldAssociationPrice`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

- 7261 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `countdoctype`, `codeproduct`, `barcode`, `branchcode`, `outletcode`, `suppliercode`, `vattype`, `pos_ob_movementtypecode`, `pos_ob_txtype`, `parent_materialcode`, `weight`, `unit_weight`, `weightunitcode`, `timeprice`, `materialcode`, `businesspartnerid`, `specialMattype`, `paramcheckstock`, `txdate`, `movementtypeCode`, `paymentcard`, `bank_issue_creditcard`, `creditcarttype`, `outletCode`, `pos_receivemethodCode`, `customertype`, `bankCode`, `paymenttypeCode`, `creditcardtypeCode`, `tablename`, `txNo`, `vat_type`, `movementtypecode`, `CharClassPropvalue`, `tsotxno` … (+70)
- อ่านตาราง: `arar`, `ararmaterialitem`, `bankbank`, `bankbookbankbook`, `businesspartnerbusinesspartner`, `conditiondataconditiondatapriceitem`, `consignmentgoldconfigconsignmentgoldconfig`, `consignmentgoldconfigconsignmentgoldconfiginterestfractionitem`, `consignmentgoldconfigconsignmentgoldconfiginterestitem`, `countstockdatacountstockdata`, `countstockdatacountstockdatamaterialitem`, `creditcardcreditcard`, `creditcardcreditcardcreditcarditem`, `creditcardtypecreditcardtype`, `employeeemployee`, `employeeemployeebranchitem`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `itemcategoryitemcategory`, `maincustomerkeymaincustomerkey`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterial_property`, `materialmaterialassembleitem`, `materialsubgroupmaterialsubgroup`, `materialtypematerialtype`, `materialviewmaterialview`, `materialviewmaterialviewmaterialitem`, `membermember`, `membertypemembertype` … (+72)
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.F15_01_convertUnit`, `CoreFunction.getSystemParameterAdmin`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F02_02_getMaterialInfo`, `GoldFunction.getGoldAssociationPrice`, `CoreFunction.F19_02_CheckConfigGIGRNonStock`, `CoreFunction.getMovementTypeTo`, `MMFunction.checkStockdetail`, `GoldSavingFunction.F16_01_CheckGoldsavingStaus`, `CoreFunction.getSystemParameter`, `SerialNumberFunction.checkSerialProfileType`, `SerialNumberFunction.checkSerialExist`, `SerialNumberFunction.checkSerialExistByStorage`, `SerialNumberFunction.checkSerialNumberRule`, `MMFunction.calculateConsignOutStandingInterest`, `PromotionFunction.getConditiondataByCode`, `SerialNumberFunction.serial_Storage_Status_Current`, `SerialNumberFunction.checkSerialNumberStauts`, `SerialNumberFunction.checkCreateSerialItem`, `REDScriptCalculate.getAutoIncrement`, `GoldFunction.getGoldAssociationPriceGoldSMT36`, `GoldFunction.getGoldAssociationPriceGoldBar`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `MMFunction.querydata`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/test.jsp`

- 43 บรรทัด
- Facade: `WFControllerFacade`, `MaincustomerkeyFacade`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `pos_apifunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/test_api2.jsp`

- ชื่อ/หัวข้อ: Document · 318 บรรทัด
- พารามิเตอร์: `taskname`, `item_count`, `material`, `qty`, `price`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/test_namespace.jsp`

- 14 บรรทัด
- Facade: `EmployeeFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/test_script.jsp`

- ชื่อ/หัวข้อ: Document · 30 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3-consign.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 234 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`, `license`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3-ob.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 222 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`, `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3-so.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 243 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`
- อ่านตาราง: `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui3.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 180 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`, `system`, `license`
- อ่านตาราง: `wfdi`, `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui4.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 139 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txNo`, `displaytype`, `displaypage`, `internal_refdocno`, `license`
- อ่านตาราง: `wfmanageprintform`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-moreinfoselected-poscheck.jsp`

- 186 บรรทัด
- พารามิเตอร์: `txno`, `txtype`, `stocktype`
- อ่านตาราง: `gigi`, `grgr`, `wfmoreinfoselected_pos`
- เขียนตาราง: `delete wfmoreinfoselected_pos`, `insert wfmoreinfoselected_pos`

