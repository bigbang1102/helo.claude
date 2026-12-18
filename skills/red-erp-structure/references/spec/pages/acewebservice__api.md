# หน้า JSP: `acewebservice/api`

122 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/api/_ace_add_standardcost.jsp`

- 190 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `materialmaterial`, `standardcoststandardcost`, `unitofmeasureunitofmeasure`
- เขียนตาราง: `update genid`, `update geniddetail`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_admin.jsp`

- 902 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `PromotionFacade`, `MemberFacade`, `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `SpecialconditionFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_api_call_to_btnc_controller.jsp`

- 144 บรรทัด · ตอบ JSON
- พารามิเตอร์: `serviceName`
- URL ภายนอก: `http://58.137.124.125/webservice/BTNCPOS/service_icprdctl.php?wsdl`, `http://192.168.24.200/aceservice/btnc_loadall_icprdctl_from_ace.php`, `http://58.137.122.227/webservice/erp/service_icprdctl.php`, `http://192.168.24.200/aceservice/btnc/service_icstkpos.php?wsdl`, `http://58.137.124.125/btnchosterp/index.php?k=btnc2aceErp16HjiBCMaga`

## `acewebservice/api/_ace_api_call_to_btnc_service.jsp`

- 111 บรรทัด · ตอบ JSON
- พารามิเตอร์: `serviceName`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://58.137.124.125/btnchosterp/index.php?k=btnc2aceErp16HjiBCMaga`

## `acewebservice/api/_ace_api_callout_controller.jsp`

- 232 บรรทัด
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_api_call_to_btnc_controller.jsp`, `_ace_api_call_to_btnc_service.jsp`

## `acewebservice/api/_ace_api_import_export_controller.jsp`

- 433 บรรทัด
- ฟังก์ชันที่เรียก: `APIFunction.trustAllCertsHostnameVerifier`
- เรียกหน้าอื่น: `../sendmkpprocess/sendmkp_callout_master_standard.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/upload_importmaterial_process.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/importprospect/upload_importprospect_process.jsp`, `../sendcompanypriceprocess/send_std_update_companyprice_callout_process.jsp`, `../sendcompanypriceprocess/ngg/ngg_update_companyprice_callout_process.jsp`, `../sendcompanypriceprocess/tradex/send_std_update_companyprice_callout_process.jsp`, `../automonthend/auto_monthend_callout_process.jsp`, `_ace_material_coupon.jsp`, `../apiprocess/api_process.jsp`, `../apiprocess/api_process_napp.jsp`, `../apiprocess/api_process_interface.jsp`, `../apiprocess/api_process_change_interface.jsp`, `../apiprocess/api_process_memberpoint.jsp`, `../apiprocess/api_process_gireward.jsp`, `../apiprocess/api_process_validate_coupon_expired.jsp`, `../apiprocess/api_process_usecoupon.jsp`, `../apiprocess/api_process_validate_pointandmembertype.jsp`, `../apiprocess/api_process_member.jsp`, `../apiprocess/api_process_validate_membertype.jsp`, `_ace_t_cancel_transaction.jsp` … (+62)

## `acewebservice/api/_ace_api_inc.jsp`

- 1076 บรรทัด
- อ่านตาราง: `btncsynchronizedprocess`, `syscounter`
- เขียนตาราง: `insert syscounter`, `update btncsynchronizedprocess`, `update syscounter`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`

## `acewebservice/api/_ace_auto_activate_controller.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `auto_activate_db_connect.jsp`

## `acewebservice/api/_ace_auto_processing_controller.jsp`

- 16 บรรทัด
- เรียกหน้าอื่น: `_ace_kpiprocessdata.jsp`, `_ace_workchartprocessdata.jsp`

## `acewebservice/api/_ace_clear_carry.jsp`

- 38 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `poststockpoststocksummary_carry`
- เขียนตาราง: `delete poststockpoststocksummary_carry`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_clear_wf_daily.jsp`

- 68 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `wfworklist`, `wfworklistautoactionschedule`
- เขียนตาราง: `delete wfworklist`, `delete wfworklistautoactionschedule`, `update wfdi`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_costcenterhierarchy.jsp`

- 100 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `branchbranch`, `costcenterhierarchycostcenterhierarchy`, `costcenterhierarchycostcenterhierarchybranchitem`, `costcenterhierarchycostcenterhierarchydepartmentitem`, `costcenterhierarchyindexmap`, `costcenterkeycostcenterkey`, `costcenterviewcostcenterview`, `departmentdepartment`
- เขียนตาราง: `delete costcenterhierarchyindexmap`, `insert costcenterhierarchyindexmap`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_customer_shipping.jsp`

- 163 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `CustomershippingFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_customerview.jsp`

- 140 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outletoutlet`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_discount.jsp`

- 187 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `PromotionFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_etl_etp_ob.jsp`

- 476 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterial_property`, `materialtypematerialtype`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `outbounddeliveryoutbounddeliveryserialnumberitem`, `taxinvoiceinfotaxinvoiceinfo`
- ฟังก์ชันที่เรียก: `APIService.loadEtpOb`
- include: `_ace_api_inc.jsp`, `_ace_etl_service.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_etl_service.jsp`

## `acewebservice/api/_ace_etl_etp_posob.jsp`

- 498 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterial_property`, `materialtypematerialtype`, `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `posoutbounddeliveryposoutbounddeliveryserialnumberitem`, `taxinvoiceinfotaxinvoiceinfo`
- ฟังก์ชันที่เรียก: `APIService.loadEtpPosOb`
- include: `_ace_api_inc.jsp`, `_ace_etl_service.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_etl_service.jsp`

## `acewebservice/api/_ace_etl_service.jsp`

- 182 บรรทัด · ตอบ JSON
- URL ภายนอก: `https://ngg-eservice.com`, `https://dev-brand-api-3.chococrm.com`

## `acewebservice/api/_ace_expenseview.jsp`

- 309 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `apap`, `branchbranch`, `businesspartnerbusinesspartner`, `businesspartnergroupbusinesspartnergroup`, `costcentercostcenter`, `costcenterhierarchycostcenterhierarchy`, `costcenterkeycostcenterkey`, `costcenterviewcostcenterview`, `departmentdepartment`, `glaccountglaccount`, `gltxcostcentergltxcostcenter`, `gltxgltx`, `postgltxcostcenterpostgltxcostcentermovement`
- ฟังก์ชันที่เรียก: `APIService.loadExpenseView`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_factorysubmitview.jsp`

- 235 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `btncmaterialinbound`, `materialmaterial`, `outletoutlet`
- เขียนตาราง: `insert btncmaterialinbound`
- ฟังก์ชันที่เรียก: `APIService.loadFactorySubmitView`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_icprdctl.jsp`

- 198 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_icstkpos.jsp`

- 157 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outletoutlet`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_inventorymovementview.jsp`

- 311 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `poststockpoststockmovement`
- ฟังก์ชันที่เรียก: `APIService.loadInventorymovementView`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_inventoryview.jsp`

- 462 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `btnc_update_inventory_view`, `materialmaterial`, `poststockpoststocksummary`, `storagelocationstoragelocation`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`, `tso_incoming`, `tso_outgoing`
- เขียนตาราง: `delete tso_incoming`, `delete tso_outgoing`, `insert tso_incoming`, `insert tso_outgoing`
- ฟังก์ชันที่เรียก: `APIService.updateTempStockUpdate`, `APIService.loadInventoryView`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_itemcode_receive.jsp`

- 266 บรรทัด
- พารามิเตอร์: `type`
- อ่านตาราง: `conditiondataconditiondata`
- Facade: `MaterialgroupFacade`, `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_itemcode_receive_update_price.jsp`

- 220 บรรทัด
- พารามิเตอร์: `type`
- อ่านตาราง: `conditiondataconditiondata`
- Facade: `MaterialgroupFacade`, `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_itemcode_receive.jsp`

## `acewebservice/api/_ace_itemcode_receive_update_saleprice.jsp`

- 185 บรรทัด
- พารามิเตอร์: `type`
- อ่านตาราง: `conditiondataconditiondata`
- Facade: `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_itemcode_received_update_price.jsp`

## `acewebservice/api/_ace_kpiprocessdata.jsp`

- 30 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/kpi/processdata/kpiprocessdata1.jsp`

## `acewebservice/api/_ace_line_notify.jsp`

- 53 บรรทัด
- URL ภายนอก: `https://notify-api.line.me/api/notify?message=`

## `acewebservice/api/_ace_material_coupon.jsp`

- 116 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `coupon`, `coupontypecoupontype`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterialcustomertypeitem`, `materialmaterialmembertypeitem`, `materialtypematerialtype`
- เขียนตาราง: `delete coupon`, `insert coupon`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_material_property.jsp`

- 287 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `materialmaterial_property`
- เขียนตาราง: `delete materialmaterial_property`, `insert materialmaterial_property`, `update materialmaterial`
- Facade: `MaterialFacade`, `CharacteristicFacade`, `CharacteristicclassFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_material_property_json.jsp`

- 618 บรรทัด
- พารามิเตอร์: `type`
- อ่านตาราง: `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`
- เขียนตาราง: `insert materialmaterial_property`
- Facade: `MaterialFacade`, `CharacteristicFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_outletview.jsp`

- 197 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outletoutlet`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_prcsale.jsp`

- 472 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `businesspartnerviewbusinesspartnerview`, `businesspartnerviewbusinesspartnerviewbusinesspartneritem`, `conditiondataconditiondata`, `conditiondataconditiondatabusinesspartneritem`, `conditiondataconditiondataoutletitem`, `conditiondataconditiondatapriceitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialviewmaterialview`, `materialviewmaterialviewmaterialitem`, `prc_sale_conditiondata`, `prc_sale_conditiondata_outlet`, `prc_sale_conditiondata_partner`, `prc_sale_partner`
- เขียนตาราง: `insert prc_sale_conditiondata`, `insert prc_sale_conditiondata_outlet`, `insert prc_sale_conditiondata_partner`, `insert prc_sale_partner`, `update businesspartnerviewbusinesspartnerview`, `update conditiondataconditiondata`, `update materialviewmaterialview`
- ฟังก์ชันที่เรียก: `APIService.loadModifiedSalePriceList`, `CoreFunction.F02_01_getIdeaPriceAndUnit`, `APIService.loadModifiedSalePriceListBusiness`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_prcsale_conditiondata.jsp`

- 147 บรรทัด · ตอบ JSON
- อ่านตาราง: `conditiondataconditiondata`, `conditiondataconditiondataoutletitem`, `conditiondataconditiondatapriceitem`, `materialmaterial`, `materialviewmaterialview`, `materialviewmaterialviewmaterialitem`, `prc_sale_conditiondata`
- เขียนตาราง: `insert prc_sale_conditiondata`
- ฟังก์ชันที่เรียก: `APIService.loadModifiedConditiondataList`, `APIService.loadModifiedSalePriceList`, `CoreFunction.F02_01_getIdeaPriceAndUnit`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_prmaster.jsp`

- 93 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `EmployeeFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_productview.jsp`

- 197 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `MaterialFacade`, `CharacteristicFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://58.137.122.228/imgprd/2017K/KJ6BT01P00X21002100103.jp`

## `acewebservice/api/_ace_profitcenterhierarchy.jsp`

- 115 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `branchbranch`, `businessplacebusinessplace`, `distributionchanneldistributionchannel`, `divisiondivision`, `materialgroupmaterialgroup`, `outletoutlet`, `profitcenterhierarchyindexmap`, `profitcenterhierarchyprofitcenterhierarchy`, `profitcenterhierarchyprofitcenterhierarchybranchitem`, `profitcenterhierarchyprofitcenterhierarchybusinessplaceitem`, `profitcenterhierarchyprofitcenterhierarchychannelitem`, `profitcenterhierarchyprofitcenterhierarchydivisionitem`, `profitcenterhierarchyprofitcenterhierarchymaterialgroupitem`, `profitcenterhierarchyprofitcenterhierarchyoutletitem`, `profitcenterhierarchyprofitcenterhierarchysaleorganizationitem`, `profitcenterkeyprofitcenterkey`, `profitcenterviewprofitcenterview`, `saleorganizationsaleorganization`
- เขียนตาราง: `delete profitcenterhierarchyindexmap`, `insert profitcenterhierarchyindexmap`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_property.jsp`

- 214 บรรทัด · ตอบ JSON
- Facade: `PropertyFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_redo_adjuststock.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_003_AdjustStock`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_adjuststock.jsp?actionType=receive&refTxNo=xxxx`

## `acewebservice/api/_ace_redo_aj.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_003_AdjustStock`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_aj.jsp?actionType=receive&refTxNo=xxx`

## `acewebservice/api/_ace_redo_ap3.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_001_AP3`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ap3.jsp?actionType=receive&refTxNo=xxTSO:M02-1710-00661`

## `acewebservice/api/_ace_redo_ap5.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_001_AP5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ap5.jsp?actionType=receive&refTxNo=xxTSO:M02-1710-00661`

## `acewebservice/api/_ace_redo_ap7.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_001_AP7`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ap3.jsp?actionType=receive&refTxNo=xxTSO:M02-1710-00661`

## `acewebservice/api/_ace_redo_api_ib.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_api_ib.jsp?actionType=receive&refTxNo=OB:xxx-xxx`

## `acewebservice/api/_ace_redo_api_ob.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_api_ob.jsp?actionType=receive&refTxNo=OB:xxx-xxx`

## `acewebservice/api/_ace_redo_ar.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_005_AR4`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ar.jsp?actionType=receive&refTxNo=TSO:M02-1710-00661`

## `acewebservice/api/_ace_redo_ar3.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_005_AR3`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ar3.jsp?actionType=receive&refTxNo=xxTSO:M02-1710-00661`

## `acewebservice/api/_ace_redo_ar3_stx.jsp`

- 48 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_020_CREATE_STX`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_ar4_list.jsp`, `http://52.187.124.207/red/acewebservice/api/_ace_redo_ar4_list.jsp`

## `acewebservice/api/_ace_redo_ar4.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_005_AR4`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ar4.jsp?actionType=receive&refTxNo=AR4:xxx-xxxx-xxxxx`

## `acewebservice/api/_ace_redo_ar4_list.jsp`

- 48 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_005_AR4`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_ar4_list.jsp`, `http://52.187.124.207/red/acewebservice/api/_ace_redo_ar4_list.jsp`

## `acewebservice/api/_ace_redo_ar5_list.jsp`

- 48 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_005_AR5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_ar5_list.jsp`, `http://52.187.124.207/red/acewebservice/api/_ace_redo_ar5_list.jsp`

## `acewebservice/api/_ace_redo_arm_list.jsp`

- 47 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_014_Armedium`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_arm_list.jsp`

## `acewebservice/api/_ace_redo_aru_list.jsp`

- 45 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_011_ARUpdate`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_redo_frombranch_save_process.jsp`

- 79 บรรทัด
- พารามิเตอร์: `actionType`, `txNo`
- Facade: `TransferstockFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/api/_ace_redo_gi.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_gi.jsp?actionType=receive&refTxNo=GI:M14-1710-01476`

## `acewebservice/api/_ace_redo_glp.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_CO_004_GLProfitCenter`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_glp.jsp?actionType=receive&refTxNo=xxx`

## `acewebservice/api/_ace_redo_gltx.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_AC_005`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_gltx.jsp?actionType=receive&refTxNo=xxx`

## `acewebservice/api/_ace_redo_gltx_list.jsp`

- 45 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_AC_005`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_redo_gr.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_001_GR`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_gr.jsp?actionType=receive&refTxNo=xxxx`

## `acewebservice/api/_ace_redo_ib.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_PC_005`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ob.jsp?actionType=receive&refTxNo=xxx-1710-00002`

## `acewebservice/api/_ace_redo_ib_API_PC_002_INB2.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ib_API_PC_002_INB2.jsp?actionType=receive&refTxNo=xxx-1710-00002`

## `acewebservice/api/_ace_redo_laf_list.jsp`

- 45 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_SUN_002_Loanform`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_redo_lead_list.jsp`

- 47 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_lead_list.jsp`

## `acewebservice/api/_ace_redo_ob.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_SD_002_Outbound`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ob.jsp?actionType=receive&refTxNo=xxx-1710-00002`

## `acewebservice/api/_ace_redo_ob5.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_SD_006`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ob5.jsp?actionType=receive&refTxNo=OB5:M07D00O57GG-1710-00002`

## `acewebservice/api/_ace_redo_ob_pos.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ob_pos.jsp?actionType=receive&refTxNo=xxx-1710-00002`

## `acewebservice/api/_ace_redo_ob_pos2.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_ob_pos2.jsp?actionType=receive&refTxNo=xxx-1710-00002`

## `acewebservice/api/_ace_redo_po.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_PC_003`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_tso.jsp?actionType=receive&refTxNo=XXTSO:M02-1710-0066X`

## `acewebservice/api/_ace_redo_pos_decrease_pawn.jsp`

- 377 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- อ่านตาราง: `apap`, `doccontroldoccontrol`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `posinbounddeliveryposinbounddelivery`, `redposvariable`, `wfpiwfdilink`
- เขียนตาราง: `update wfdi`
- Facade: `EmployeeFacade`, `InbounddeliveryFacade`, `GiFacade`, `ApFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_FI_001_AP5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_pos_decrease_pawn.jsp?actionType=receive`

## `acewebservice/api/_ace_redo_pos_increase_pawn.jsp`

- 377 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- อ่านตาราง: `apap`, `doccontroldoccontrol`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `posinbounddeliveryposinbounddelivery`, `redposvariable`, `wfpiwfdilink`
- เขียนตาราง: `update wfdi`
- Facade: `EmployeeFacade`, `InbounddeliveryFacade`, `GiFacade`, `ApFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_FI_001_AP5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_pos_decrease_pawn.jsp?actionType=receive`

## `acewebservice/api/_ace_redo_posdayend.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_SD_008_POSDayend`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_tso.jsp?actionType=receive&refTxNo=XXTSO:M02-1710-0066X`

## `acewebservice/api/_ace_redo_posoutbounddelivery.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_POS_001_POSOB`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_tso.jsp?actionType=receive&refTxNo=XXTSO:M02-1710-0066X`

## `acewebservice/api/_ace_redo_ptx_list.jsp`

- 47 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- BP ที่อ้าง: `GEN_FI_004_Purchase_TaxInvoice`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/acewebservice/api/_ace_redo_ptx_list.jsp`

## `acewebservice/api/_ace_redo_pv.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_pv.jsp?actionType=receive&refTxNo=xxx`

## `acewebservice/api/_ace_redo_rv.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_006_RV`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_rv.jsp?actionType=receive&refTxNo=xxx`

## `acewebservice/api/_ace_redo_saleorder.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_SD_001`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_saleorder.jsp?actionType=receive&refTxNo=SO:M13-2312-00492`

## `acewebservice/api/_ace_redo_stx.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_FI_008_Sales_TaxInvoice`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_stx.jsp?actionType=receive&refTxNo=xxSTX:M02-1710-00661`

## `acewebservice/api/_ace_redo_tso.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_tso.jsp?actionType=receive&refTxNo=XXTSO:M02-1710-0066X`

## `acewebservice/api/_ace_redo_tsr2.jsp`

- 34 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- BP ที่อ้าง: `GEN_MM_013_MovingRequest`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://xx.xx.xx.xxx/red/acewebservice/api/_ace_redo_tsr2.jsp?actionType=receive&refTxNo=TSR2:xxx-xxx`

## `acewebservice/api/_ace_salepersonview.jsp`

- 142 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_sellinview.jsp`

- 242 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `arar`, `ararreferenceitem`, `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `materialmaterial`, `materialmaterialcharacteristicitem`, `outbounddeliveryoutbounddelivery`, `outletoutlet`, `propertypropertypropertyitem`, `transferstockrequesttransferstockrequest`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_system_monitoring.jsp`

- 80 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `grgr`, `outbounddeliveryoutbounddelivery`, `wfpibpkey`, `wfpiflowkey`, `wfworklist`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `https://linenotify.com/notify.php/?token=kdUtQQJuztrA6GZVamkMZiLpzBeAJguB9GfCy2jWQcB&message=`

## `acewebservice/api/_ace_t_cancel_transaction.jsp`

- 106 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_delete_cancel.jsp`

- 84 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_gi_forfeit.jsp`

- 1039 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`
- Facade: `GiFacade`, `BusinesspartnerFacade`, `EmployeeFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_t_posinbound_close.jsp`

## `acewebservice/api/_ace_t_inbound.jsp`

- 508 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `btncmaterialinbound`
- เขียนตาราง: `insert btncmaterialinbound`
- Facade: `InbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`, `EmployeeFacade`, `MaterialFacade`, `UnitofmeasureFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_ob_late.jsp`

- 114 บรรทัด · ตอบ JSON
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_outbound.jsp`

- 1400 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `macostcompanymacostcompanysummary`, `poststockcompanypoststockcompanysummary`, `poststockpoststocksummary`, `poststockpoststocksummary_carry`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `PromotionFacade`, `MemberFacade`, `OutbounddeliveryFacade`, `BusinesspartnerFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `SalepersonFacade`, `EmployeeFacade`, `SpecialconditionFacade`, `MaterialFacade`, `PoststockFacade`, `PoststockcompanyFacade`, `MacostcompanyFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`, `MMFunction.isUseCheckStock`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_outbound_redo_ob.jsp`

- 33 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNo`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_outbound_sellin.jsp`

- 650 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `MemberFacade`, `PromotionFacade`, `SpecialconditionFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_outbound_stk_cr2.jsp`

- 1147 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `poststockpoststocksummary_carry_stk_cr2`
- เขียนตาราง: `delete poststockpoststocksummary_carry_stk_cr2`, `insert poststockpoststocksummary_carry_stk_cr2`
- Facade: `PromotionFacade`, `MemberFacade`, `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `SpecialconditionFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_payroll_expense.jsp`

- 265 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `ApFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posibu.jsp`

- 176 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variableGroup`, `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryupdateposinbounddeliveryupdate`
- Facade: `PosinbounddeliveryupdateFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/api/_ace_t_posinbound.jsp`

- 1068 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`
- Facade: `InbounddeliveryFacade`, `BusinesspartnerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posinbound_close.jsp`

- 1068 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`
- Facade: `InbounddeliveryFacade`, `BusinesspartnerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posinbound_decrease.jsp`

- 1352 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `grgr`, `inbounddeliveryinbounddelivery`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`, `redposvariable`
- Facade: `EmployeeFacade`, `InbounddeliveryFacade`, `BusinesspartnerFacade`, `GrFacade`, `GiFacade`, `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_MM_002_GI`, `GEN_FI_001_AP5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_t_posinbound.jsp`

## `acewebservice/api/_ace_t_posinbound_gold.jsp`

- 1071 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`
- Facade: `InbounddeliveryFacade`, `BusinesspartnerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posinbound_increase.jsp`

- 1350 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `grgr`, `inbounddeliveryinbounddelivery`, `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`, `redposvariable`
- Facade: `EmployeeFacade`, `InbounddeliveryFacade`, `BusinesspartnerFacade`, `GrFacade`, `GiFacade`, `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_MM_002_GI`, `GEN_FI_001_AP5`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_t_posinbound.jsp`

## `acewebservice/api/_ace_t_posinbound_retail.jsp`

- 1052 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posinbounddeliveryposinbounddelivery`, `posinbounddeliveryposinbounddeliverymaterialitem`, `posinbounddeliveryposinbounddeliverypaymentitem`, `posinbounddeliveryposinbounddeliveryreceiveitem`, `posinbounddeliveryposinbounddeliveryserialnumberitem`
- Facade: `InbounddeliveryFacade`, `BusinesspartnerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posob17.jsp`

- 176 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variableGroup`, `type`, `posobtxnolist`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`
- Facade: `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/api/_ace_t_posoutbound.jsp`

- 1960 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `posoutbounddeliveryposoutbounddeliveryreturnpaymentitem`, `posoutbounddeliveryposoutbounddeliveryserialnumberitem`, `poststockpoststocksummary_carry`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `MemberFacade`, `PromotionFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CalculateFunction.CHECK_PRORATE_EXTRADISCOUNT`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posoutbound_delete_draft.jsp`

- 97 บรรทัด · ตอบ JSON
- พารามิเตอร์: `posobtxnolist`
- อ่านตาราง: `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliveryattachitem`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`
- เขียนตาราง: `delete posoutbounddeliveryposoutbounddelivery`, `delete posoutbounddeliveryposoutbounddeliveryattachitem`, `delete posoutbounddeliveryposoutbounddeliverymaterialitem`, `delete posoutbounddeliveryposoutbounddeliverypaymentitem`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_posoutbound_gold.jsp`

- 2365 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `arar`, `ararreferenceitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `posoutbounddeliveryposoutbounddeliveryreturnpaymentitem`, `posoutbounddeliveryposoutbounddeliveryserialnumberitem`, `poststockpoststocksummary_carry`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `PromotionFacade`, `MemberFacade`, `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `api_process_interface.jsp`, `_ace_t_posoutbound.jsp`

## `acewebservice/api/_ace_t_posoutbound_new_for_return.jsp`

- 1946 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `posoutbounddeliveryposoutbounddeliveryreturnpaymentitem`, `posoutbounddeliveryposoutbounddeliveryserialnumberitem`, `poststockpoststocksummary_carry`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `MemberFacade`, `PromotionFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CalculateFunction.CHECK_PRORATE_EXTRADISCOUNT`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `_ace_t_posoutbound.jsp`

## `acewebservice/api/_ace_t_posoutbound_retail.jsp`

- 2413 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`, `posobtxnolist`
- อ่านตาราง: `arar`, `ararreferenceitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `posoutbounddeliveryposoutbounddeliveryreturnpaymentitem`, `posoutbounddeliveryposoutbounddeliveryserialnumberitem`, `poststockpoststocksummary_carry`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `delete poststockpoststocksummary_carry`, `insert poststockpoststocksummary_carry`
- Facade: `PromotionFacade`, `MemberFacade`, `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `ReceivemethodFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.F14_01_checkLockPostingPeroid`, `CoreFunction.F16_01_CheckStockStaus`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `api_process_interface.jsp`

## `acewebservice/api/_ace_t_posso10.jsp`

- 176 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variableGroup`, `type`, `posobtxnolist`
- อ่านตาราง: `saleordersaleorder`
- Facade: `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/api/_ace_t_rv_specialfrugal.jsp`

- 175 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variableGroup`, `type`, `posobtxnolist`
- อ่านตาราง: `rvrv`
- Facade: `RvFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/api/_ace_t_saleorder.jsp`

- 576 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `SaleorderFacade`, `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`, `CustomershippingFacade`, `SalepersonFacade`, `EmployeeFacade`, `MaterialFacade`, `UnitofmeasureFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_saleorder_ar2.jsp`

- 833 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `saleordersaleorder`, `saleordersaleorderpaymentitem`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `update saleordersaleorderpaymentitem`
- Facade: `ArFacade`, `BranchFacade`, `EmployeeFacade`, `MaterialFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getMovementTypeTo`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.findDetailordernoMaterialForReferenceItem`
- BP ที่อ้าง: `GEN_FI_005_AR2`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `wf-sendmail-pdf.jsp`, `sendmail_process.jsp`

## `acewebservice/api/_ace_t_salestaxinvoice.jsp`

- 377 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `arar`, `ararmaterialitem`, `ararreferenceitem`, `customershippingcustomershipping`, `outbounddeliveryoutbounddelivery`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `SalestaxinvoiceFacade`, `OutletFacade`, `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_saletransaction.jsp`

- 369 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`
- Facade: `OutbounddeliveryFacade`, `OutletFacade`, `MaterialFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_sop.jsp`

- 306 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `PromotionFacade`, `MemberFacade`, `SopFacade`, `BusinesspartnerFacade`, `OutletFacade`, `MaterialFacade`, `UnitofmeasureFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_t_sop2.jsp`

- 313 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `SopFacade`, `BusinesspartnerFacade`, `OutletFacade`, `MaterialFacade`, `UnitofmeasureFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_trendcard.jsp`

- 237 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `MemberFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/_ace_workchartprocessdata.jsp`

- 30 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/kpi/processdata/workchartprocessdata1.jsp`

## `acewebservice/api/aceapi_example.jsp`

- 43 บรรทัด · ตอบ JSON
- Facade: `MaterialFacade`, `CharacteristicFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/api/acemap_list.jsp`

- 21 บรรทัด
- เรียกหน้าอื่น: `_ace_freecond.jsp`, `_ace_icstkpos.jsp`, `_ace_itemcode_receive.jsp`

## `acewebservice/api/ap3_groupMaterialItem_list.jsp`

- 359 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- อ่านตาราง: `apapmaterialitem`, `apapreferenceitem`
- เขียนตาราง: `delete apapmaterialitem`, `insert apapmaterialitem_recal`, `insert apapreferenceitem_recal`
- Facade: `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.F03_03_getVendorPaymentToleranceCondition`, `CoreFunction.calculateItem`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52013/red/acewebservice/api/ap3_groupMaterialItem_list.jsp`

## `acewebservice/api/ar5_groupMaterialItem_list.jsp`

- 320 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `refTxNoList`
- อ่านตาราง: `ararmaterialitem`, `ararreferenceitem`
- เขียนตาราง: `delete ararmaterialitem`
- Facade: `ArFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.calculateItem`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52013/red/acewebservice/api/ap3_groupMaterialItem_list.jsp`

## `acewebservice/api/auto_activate_db_connect.jsp`

- 81 บรรทัด
- พารามิเตอร์: `synchronizedKey`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `view_activate_connect.jsp`

## `acewebservice/api/initial_maincustomerkey.jsp`

- 619 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`, `mastername`, `nameSpace`
- อ่านตาราง: `businesspartnerbusinesspartner`, `employeeemployee`, `maincustomerkeymaincustomerkey`, `membermember`, `prospectprospect`, `taxinvoiceinfotaxinvoiceinfo`
- Facade: `MaincustomerkeyFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`
- URL ภายนอก: `http://127.0.0.1:8080/red/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`, `https://acedemo.acecloud.co.th:52013/red/acewebservice/api/initial_maincustomerkey.jsp?actionType=receive&mastername=prospect&nameSpace=`

