# หน้า JSP: `wfgui3/customizeinterface/customize1`

15 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

- 2324 บรรทัด · ตอบ JSON
- พารามิเตอร์: `___return`
- อ่านตาราง: `_mycompanyinfo`, `branchbranch`, `btncpropertyfieldmap`, `btncvariable`, `businesspartnerbusinesspartner`, `businesspartnerbusinesspartnercustomercontactitem`, `businesspartnerbusinesspartnershippingpointitem`, `businessplacebusinessplace`, `employeeemployee`, `materialmaterial`, `outletoutlet`, `redposvariable`, `redretailvariable`, `salepersonsaleperson`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- เขียนตาราง: `insert wfpossavedatalog`, `update wfpossavedatalog`
- Facade: `WFUtilityFacade`, `WFControllerFacade`, `MemberFacade`, `TaxinvoiceinfoFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`, `CoreFunction.F02_02_getMaterialInfo`, `REDScriptCalculate.getAutoGenerateCode`, `REDScriptCalculate.getAutoIncrement`
- เรียกหน้าอื่น: `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/logininclude.jsp`

- 259 บรรทัด
- อ่านตาราง: `employeeemployee`, `users`
- เขียนตาราง: `insert wflogintracking`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/util/check_login_status.jsp`, `/jsp/wfgui3/customizeinterface/util/check_shutdown_server.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/maincustomize1.jsp`

- ชื่อ/หัวข้อ: MainCustomize · 122 บรรทัด
- พารามิเตอร์: `titlename`, `conditionmasterCode`, `taskname`, `itemname`, `settingtype`
- อ่านตาราง: `employeeemployee`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/selectprice.jsp`, `/jsp/wfgui3/customizeinterface/customize1/importbrand/upload_importbrand.jsp`, `/jsp/wfgui3/customizeinterface/customize1/importmaterial/upload_importmaterial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/stockupdate/download_stock_filter.jsp`, `/jsp/wfgui3/customizeinterface/customize1/stockupdate/upload_stockupdate.jsp`, `/jsp/wfgui3/customizeinterface/customize1/consigment/selectconsigment.jsp`, `/jsp/wfgui3/customizeinterface/customize1/settlement/mainpage_settlement.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/maincustomize2.jsp`

- ชื่อ/หัวข้อ: SHOP FLOOR · 416 บรรทัด · ตอบ JSON
- พารามิเตอร์: `titlename`, `taskname`, `subtaskname`, `reportname`, `language`
- อ่านตาราง: `employeeemployee`, `users`
- Facade: `OutletFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/version_shop_floor.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/login/logininclude.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/version_shop_floor.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/login/logininclude.jsp`, `/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/mainmenuguiposdetail.jsp`, `/jsp/wfgui3/logout_pos.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_set_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_clear_multi_language_session.jsp`
- URL ภายนอก: `https://help.acecloud.co.th/shopfloor/`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/maincustomize2menu.jsp`

- ชื่อ/หัวข้อ: MainCustomize · 459 บรรทัด · ตอบ JSON
- พารามิเตอร์: `titlename`, `taskname`, `subtaskname`, `actiontype`, `checkposinterface`, `mainpageposoutletcode`
- อ่านตาราง: `employeeemployee`
- Facade: `OutletFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/version.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/login/logininclude.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/version.jsp`, `logout.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/login/logininclude.jsp`, `/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/mainmenuguiposdetail.jsp`, `/jsp/wfgui3/customizeinterface/customize1/maincustomize2.jsp`, `/jsp/wfgui3/logout.jsp`, `../../../logout.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/mainmenucustomize1.jsp`

- 87 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/run_update_extra_ob.jsp`

- 615 บรรทัด
- อ่านตาราง: `outbounddeliveryoutbounddelivery`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `customize_interface_function.jsp`
- เรียกหน้าอื่น: `customize_interface_function.jsp`, `bankreconcileoricess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/run_update_extra_pos.jsp`

- 58 บรรทัด
- อ่านตาราง: `posoutbounddeliveryposoutbounddelivery`
- Facade: `PosoutbounddeliveryFacade`, `WFUtilityFacade`
- include: `customize_interface_function.jsp`
- เรียกหน้าอื่น: `customize_interface_function.jsp`, `bankreconcileoricess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/run_update_ob_new.jsp`

- 180 บรรทัด
- พารามิเตอร์: `txno`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`
- Facade: `OutbounddeliveryFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`, `CoreFunction.F02_02_getMaterialInfo`
- include: `customize_interface_function.jsp`
- เรียกหน้าอื่น: `customize_interface_function.jsp`, `bankreconcileoricess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/run_update_reforderkey_serial.jsp`

- 172 บรรทัด
- พารามิเตอร์: `task`, `txno`
- อ่านตาราง: `grgr`
- Facade: `OutbounddeliveryFacade`, `GiFacade`, `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `SerialNumberFunction.Update_RefOrderKey_Serialnumber`, `CoreFunction.F02_02_getMaterialInfo`
- include: `customize_interface_function.jsp`
- เรียกหน้าอื่น: `customize_interface_function.jsp`, `bankreconcileoricess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/test.jsp`

- 22 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.F18_07_GetMaterialStandardCostPrice`
- include: `customize_interface_function.jsp`
- เรียกหน้าอื่น: `customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/testnewui_2.jsp`

- ชื่อ/หัวข้อ: Shop floor · 125 บรรทัด · ตอบ JSON
- พารามิเตอร์: `titlename`, `taskname`, `subtaskname`
- อ่านตาราง: `employeeemployee`
- Facade: `OutletFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/version.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/testnewui-menu.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/version.jsp`, `maincustomize2menu.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/testnewui-menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/version_shop_floor.jsp`

- 23 บรรทัด
- เรียกหน้าอื่น: `/red/jsp/wfgui3/customizeinterface/customize1/version_shop_floor_detail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/version_shop_floor_detail.jsp`

- 15 บรรทัด
- พารามิเตอร์: `version`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/viewpage.jsp`

- 1260 บรรทัด

