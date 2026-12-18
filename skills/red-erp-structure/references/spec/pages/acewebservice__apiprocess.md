# หน้า JSP: `acewebservice/apiprocess`

53 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/apiprocess/_ace_api_inc.jsp`

- 1355 บรรทัด
- อ่านตาราง: `btncsynchronizedprocess`, `syscounter`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert syscounter`, `update btncsynchronizedprocess`, `update syscounter`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`

## `acewebservice/apiprocess/api_before_save_inc.jsp`

- 889 บรรทัด
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `GoldtradeFunction.checkUndoMatching_byRefdocno`, `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `api_before_save_inc_po.jsp`
- เรียกหน้าอื่น: `api_before_save_inc_po.jsp`

## `acewebservice/apiprocess/api_before_save_inc_mm.jsp`

- 1261 บรรทัด
- อ่านตาราง: `gigi`, `gigimaterialitem`, `grgr`, `materialmaterial`, `workinprocessworkinprocess`

## `acewebservice/apiprocess/api_before_save_inc_napp.jsp`

- 187 บรรทัด
- Facade: `WFControllerFacade`, `ReceivemethodFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`

## `acewebservice/apiprocess/api_before_save_inc_po.jsp`

- 186 บรรทัด

## `acewebservice/apiprocess/api_inc.jsp`

- 1148 บรรทัด
- อ่านตาราง: `wfpiwfdilink`
- Facade: `WFControllerFacade`

## `acewebservice/apiprocess/api_process.jsp`

- 762 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `filename`, `doctype`, `pattern_data`, `apiCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `api_before_save_inc.jsp`, `api_before_save_inc_mm.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `api_before_save_inc.jsp`, `api_before_save_inc_mm.jsp`, `_ace_api_inc.jsp`, `upload_success_page.jsp`

## `acewebservice/apiprocess/api_process_change_interface.jsp`

- 418 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `arar`, `ararreferenceitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddelivery`, `pvpv`, `pvpvmaterialitem`, `rvrv`, `rvrvmaterialitem`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`, `_ace_t_posoutbound_gold.jsp`, `upload_success_page.jsp`

## `acewebservice/apiprocess/api_process_gireward.jsp`

- 563 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `auto_create_gireward`, `auto_create_girewarditem`, `auto_create_memberpoint_error`, `auto_create_memberpoint_success`, `poststockpoststockmovement`, `stockupdatestockupdate`
- เขียนตาราง: `delete auto_create_gireward`, `delete auto_create_girewarditem`, `insert auto_create_gireward_error`, `insert auto_create_gireward_success`, `insert auto_create_girewarditem_error`, `insert auto_create_girewarditem_success`, `update auto_create_gireward`, `update auto_create_girewarditem`, `update auto_create_memberpoint`, `update gigi`
- Facade: `WFControllerFacade`, `MemberFacade`, `GiFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getSystemParameter`, `APIRestfulConnector.processAPICalloutMS`, `APIRestfulConnector.processAPICallout`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`

## `acewebservice/apiprocess/api_process_inc.jsp`

- 1491 บรรทัด
- อ่านตาราง: `employeeemployee`, `redapivariable`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `upload_process_inc_ac.jsp`, `upload_process_inc_fi.jsp`, `upload_process_inc_stx.jsp`, `upload_process_inc_pc.jsp`, `upload_process_inc_sd.jsp`, `upload_process_inc_mm.jsp`, `upload_process_inc_pv.jsp`, `upload_process_inc_rv.jsp`, `upload_process_inc_hotel.jsp`, `api_process_inc_sd.jsp`, `api_process_inc_pc.jsp`, `api_process_inc_pc_ap7.jsp`, `api_process_inc_ob.jsp`, `api_process_inc_netsell.jsp`, `api_process_inc_netbuy.jsp` … (+9)
- เรียกหน้าอื่น: `upload_process_inc_ac.jsp`, `upload_process_inc_fi.jsp`, `upload_process_inc_stx.jsp`, `upload_process_inc_pc.jsp`, `upload_process_inc_sd.jsp`, `upload_process_inc_mm.jsp`, `upload_process_inc_pv.jsp`, `upload_process_inc_rv.jsp`, `upload_process_inc_hotel.jsp`, `api_process_inc_sd.jsp`, `api_process_inc_pc.jsp`, `api_process_inc_pc_ap7.jsp`, `api_process_inc_ob.jsp`, `api_process_inc_netsell.jsp`, `api_process_inc_netbuy.jsp`, `api_process_inc_smorder.jsp`, `api_process_inc_pmorder.jsp`, `api_process_inc_o2o.jsp`, `api_process_inc_o2o_po.jsp`, `api_process_inc_o2o_so.jsp` … (+4)

## `acewebservice/apiprocess/api_process_inc_napp.jsp`

- 718 บรรทัด
- อ่านตาราง: `employeeemployee`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`
- include: `napp_api_process_inc_rv.jsp`, `napp_api_process_inc_ob.jsp`, `napp_api_process_inc_ob5.jsp`, `napp_api_process_inc_fi.jsp`, `napp_api_process_inc_pv.jsp`
- เรียกหน้าอื่น: `napp_api_process_inc_rv.jsp`, `napp_api_process_inc_ob.jsp`, `napp_api_process_inc_ob5.jsp`, `napp_api_process_inc_fi.jsp`, `napp_api_process_inc_pv.jsp`, `api_process_inc.jsp`

## `acewebservice/apiprocess/api_process_inc_netbuy.jsp`

- 378 บรรทัด
- Facade: `ArFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- เรียกหน้าอื่น: `upload_process_inc_netbuy.jsp`

## `acewebservice/apiprocess/api_process_inc_netsell.jsp`

- 288 บรรทัด
- Facade: `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- เรียกหน้าอื่น: `upload_process_inc_netsell.jsp`

## `acewebservice/apiprocess/api_process_inc_o2o.jsp`

- 156 บรรทัด
- อ่านตาราง: `branchbranch`, `branchbranchdeliveryplaceitem`, `materialmaterial`, `outletoutlet`, `storagelocationstoragelocation`
- Facade: `StoragelocationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- เรียกหน้าอื่น: `setPoMatchOrder.jsp`, `api_process_inc_pmorder.jsp`

## `acewebservice/apiprocess/api_process_inc_o2o_po.jsp`

- 150 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `employeeemployee`, `materialmaterial`, `outletoutlet`, `storagelocationstoragelocation`
- Facade: `StoragelocationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- เรียกหน้าอื่น: `setPoMatchOrder.jsp`, `api_process_inc_pmorder.jsp`

## `acewebservice/apiprocess/api_process_inc_o2o_so.jsp`

- 152 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `employeeemployee`, `materialmaterial`, `outletoutlet`, `storagelocationstoragelocation`
- Facade: `StoragelocationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`
- เรียกหน้าอื่น: `setPoMatchOrder.jsp`, `api_process_inc_pmorder.jsp`

## `acewebservice/apiprocess/api_process_inc_ob.jsp`

- 263 บรรทัด
- Facade: `SaleorderFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`
- เรียกหน้าอื่น: `upload_process_inc_ob.jsp`

## `acewebservice/apiprocess/api_process_inc_pc.jsp`

- 327 บรรทัด
- Facade: `BusinesspartnerFacade`, `HolidayyearFacade`, `GdFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`
- เรียกหน้าอื่น: `upload_process_inc_pc.jsp`

## `acewebservice/apiprocess/api_process_inc_pc_ap7.jsp`

- 300 บรรทัด
- Facade: `SaleorderFacade`, `BusinesspartnerFacade`, `HolidayyearFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`
- เรียกหน้าอื่น: `upload_process_inc_pc.jsp`

## `acewebservice/apiprocess/api_process_inc_pmorder.jsp`

- 450 บรรทัด
- อ่านตาราง: `apap`, `popo`
- Facade: `BusinesspartnerFacade`, `HolidayyearFacade`, `GdFacade`, `SaleorderFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`
- เรียกหน้าอื่น: `setPoMatchOrder.jsp`, `api_process_inc_pc.jsp`, `setPoMatchOrder_cancel.jsp`

## `acewebservice/apiprocess/api_process_inc_sd.jsp`

- 296 บรรทัด
- Facade: `BusinesspartnerFacade`, `SaleorderFacade`, `HolidayyearFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`
- เรียกหน้าอื่น: `upload_process_inc_sd.jsp`

## `acewebservice/apiprocess/api_process_inc_smorder.jsp`

- 378 บรรทัด
- อ่านตาราง: `arar`, `saleordersaleorder`
- Facade: `BusinesspartnerFacade`, `SaleorderFacade`, `HolidayyearFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`
- เรียกหน้าอื่น: `setSaleorderMatchOrder.jsp`, `api_process_inc_sd.jsp`, `setSaleorderMatchOrder_cancel.jsp`

## `acewebservice/apiprocess/api_process_interface.jsp`

- 383 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `systemparametersystemparameterparamitem`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`, `_ace_t_posoutbound_gold.jsp`, `_ace_t_posoutbound_retail.jsp`, `_ace_t_posso10.jsp`, `_ace_t_posob17.jsp`, `_ace_t_posinbound.jsp`, `_ace_t_posinbound_increase.jsp`, `_ace_t_posinbound_decrease.jsp`, `_ace_t_posibu.jsp`, `_ace_t_posinbound_close.jsp`, `_ace_t_posinbound_gold.jsp`, `_ace_t_gi_forfeit.jsp`, `_ace_t_rv_specialfrugal.jsp`, `upload_success_page.jsp`

## `acewebservice/apiprocess/api_process_member.jsp`

- 477 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `customergroupcustomergroup`, `employeeemployee`, `membertypemembertype`
- Facade: `WFControllerFacade`, `MemberFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- URL ภายนอก: `http://127.0.0.1:8080/red/acewebservice/posapiprocess/pos_manage_maincustomerkey.jsp`

## `acewebservice/apiprocess/api_process_memberpoint.jsp`

- 580 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `auto_create_memberpoint`, `membermember`, `membermembermembertypehistoryitem`, `membermemberpointearnitem`, `memberpointupdatememberpointupdate`, `membertypemembertype`, `postmemberpointpostmemberpointmovement`, `postmemberpointpostmemberpointsummary`
- เขียนตาราง: `insert auto_create_memberpoint_success`, `insert membermembermembertypehistoryitem`, `insert membermemberpointearnitem`, `update membermember`, `update membermemberpointearnitem`, `update memberpointmemberpoint`
- Facade: `WFControllerFacade`, `MemberpointFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`
- BP ที่อ้าง: `GEN_SD_009_Memberpoint`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.181:9101/coinreward/membercoin?membercode=M-2022-000120`

## `acewebservice/apiprocess/api_process_napp.jsp`

- 727 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `api_inc.jsp`, `api_process_inc_napp.jsp`, `api_before_save_inc_napp.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc_napp.jsp`, `api_before_save_inc_napp.jsp`, `_ace_api_inc.jsp`, `api_process.jsp`, `upload_success_page.jsp`

## `acewebservice/apiprocess/api_process_std.jsp`

- 461 บรรทัด
- Facade: `HolidayyearFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`, `CoreFunction.getIsSettlement`

## `acewebservice/apiprocess/api_process_update_material.jsp`

- 158 บรรทัด · ตอบ JSON
- เขียนตาราง: `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialFacade`
- include: `../posapiprocess/pos_apifunction.jsp`
- เรียกหน้าอื่น: `../posapiprocess/pos_apifunction.jsp`, `pos_apifunction.jsp`

## `acewebservice/apiprocess/api_process_usecoupon.jsp`

- 147 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `auto_update_member_usecoupon`, `membermember`, `membermemberavailablecouponitem`, `membermemberusedcouponitem`
- เขียนตาราง: `delete auto_update_member_usecoupon`, `delete membermemberavailablecouponitem`, `insert auto_update_member_usecoupon_error`, `insert auto_update_member_usecoupon_success`, `insert membermemberusedcouponitem`
- Facade: `WFControllerFacade`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`

## `acewebservice/apiprocess/api_process_validate_coupon_expired.jsp`

- 153 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `membermember`, `membermemberavailablecouponitem`, `membermemberexpiredcouponitem`, `poststockpoststocksummary`, `storagelocationstoragelocation`
- เขียนตาราง: `delete membermemberavailablecouponitem`, `insert membermemberexpiredcouponitem`, `update materialmaterial`
- Facade: `WFControllerFacade`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`

## `acewebservice/apiprocess/api_process_validate_membertype.jsp`

- 130 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `membermember`, `membertypemembertype`, `postmemberpointpostmemberpointsummary`
- เขียนตาราง: `update membermember`
- Facade: `WFControllerFacade`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`

## `acewebservice/apiprocess/api_process_validate_pointandmembertype.jsp`

- 312 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `templateCallTime`, `apiCode`, `type`
- อ่านตาราง: `membermember`, `membermembermembertypehistoryitem`, `membermemberpointearnitem`, `membertypemembertype`
- เขียนตาราง: `insert membermembermembertypehistoryitem`, `update membermember`, `update membermemberpointearnitem`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`, `CoreFunction.getSystemParameter`, `APIRestfulConnector.processAPICalloutMS`, `APIRestfulConnector.processAPICallout`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `_ace_api_inc.jsp`

## `acewebservice/apiprocess/api_update_inc.jsp`

- 770 บรรทัด
- เรียกหน้าอื่น: `api_inc.jsp`

## `acewebservice/apiprocess/api_update_process.jsp`

- 516 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `filename`, `doctype`, `pattern_data`, `apiCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `api_inc.jsp`, `api_process_inc.jsp`, `api_before_save_inc.jsp`, `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `api_inc.jsp`, `api_process_inc.jsp`, `api_before_save_inc.jsp`, `_ace_api_inc.jsp`, `api_process.jsp`, `upload_success_page.jsp`

## `acewebservice/apiprocess/line.jsp`

- 111 บรรทัด
- URL ภายนอก: `http://192.168.24.206:8080/red/jsp/wfgui3/admin/monitorsystem/mainpage.jsp?todate=2090-12-31&isApi=true&fromdate=${date.getFullYear(`, `https://notify-api.line.me/api/notify`

## `acewebservice/apiprocess/napp_api_process_inc_fi.jsp`

- 480 บรรทัด
- Facade: `BranchFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.CALCULATE_ADJUST_VAT_FI`, `CoreFunction.CALCULATE_ADJUST_VAT`
- เรียกหน้าอื่น: `upload_process_inc_fi.jsp`, `napp_api_process_inc_ar.jsp`, `setModelAPIPostProcessAR3.jsp`, `napp_api_process_inc_ob.jsp`

## `acewebservice/apiprocess/napp_api_process_inc_goldx.jsp`

- 3001 บรรทัด
- อ่านตาราง: `apap`, `arar`, `ararmaterialitem`, `branchbranch`, `branchbranchdeliveryplacetem`, `ggwkyccorporationggwkyccorporation`, `ggwoverdueorderggwoverdueorder`, `ggwoverdueorderggwoverdueordermaterialitem`, `outletoutlet`, `popo`, `redapivariable`, `rvrv`, `rvrvmaterialitem`, `saleordersaleorder`, `traderpartnertraderpartner`
- Facade: `BranchFacade`, `OutletFacade`, `BusinesspartnerFacade`, `HolidayyearFacade`, `SaleorderFacade`, `PoFacade`, `StoragelocationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F15_01_convertUnit`, `CoreFunction.getCostingModel`
- เรียกหน้าอื่น: `setModelAPIPostProcessGolxNetting.jsp.jsp`, `setModelAPIPostProcessGolxNetting.jsp`, `setGoldXPoCustomerSell.jsp`

## `acewebservice/apiprocess/napp_api_process_inc_ob.jsp`

- 70 บรรทัด

## `acewebservice/apiprocess/napp_api_process_inc_ob5.jsp`

- 69 บรรทัด
- เรียกหน้าอื่น: `napp_api_process_inc_ob.jsp`

## `acewebservice/apiprocess/napp_api_process_inc_pv.jsp`

- 120 บรรทัด
- เรียกหน้าอื่น: `napp_api_process_inc_rv.jsp`

## `acewebservice/apiprocess/napp_api_process_inc_rv.jsp`

- 137 บรรทัด

## `acewebservice/apiprocess/napp_api_process_inc_sellstock.jsp`

- 1541 บรรทัด
- พารามิเตอร์: `refTxNo`
- อ่านตาราง: `apap`, `gigi`, `outbounddeliveryoutbounddelivery`, `popo`, `popomaterialitem`, `saleordersaleorder`, `traderpartnertraderpartner`
- Facade: `GoldavastockFacade`, `GoldpaidstockFacade`, `GiFacade`, `BranchFacade`, `BusinesspartnerFacade`, `PoFacade`, `SaleorderFacade`, `OutbounddeliveryFacade`, `HolidayyearFacade`, `InbounddeliveryFacade`, `StoragelocationFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_convertUnit`, `CalculateFunction.calculateAndSetItemStandard`, `CoreFunction.getSystemParameter`
- BP ที่อ้าง: `GEN_GOLDX_001_GAS`, `GEN_GOLDX_001_GPS`, `GEN_MM_002_GI`, `GEN_SD_002_Outbound`, `GEN_PC_005`
- เรียกหน้าอื่น: `napp_api_process_inc_sellstock.jsp.jsp`

## `acewebservice/apiprocess/napp_api_process_inc_trade.jsp`

- 551 บรรทัด
- Facade: `BusinesspartnerFacade`, `HolidayyearFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CalculateFunction.calculateAndSetItemStandard`

## `acewebservice/apiprocess/upload_process_inc_ac.jsp`

- 43 บรรทัด

## `acewebservice/apiprocess/upload_process_inc_fi.jsp`

- 710 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.findDetailordernoMaterialForReferenceItem`

## `acewebservice/apiprocess/upload_process_inc_hotel.jsp`

- 1553 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`
- Facade: `OutletFacade`, `BranchFacade`, `MaterialFacade`, `MaterialgroupFacade`, `ArFacade`, `SalestaxinvoiceFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.findDocByRefdocno`
- เรียกหน้าอื่น: `upload_process_inc_Hotel.jsp`, `upload_process_inc_rv.jsp`, `upload_process_inc_RV.jsp`

## `acewebservice/apiprocess/upload_process_inc_mm.jsp`

- 1296 บรรทัด
- อ่านตาราง: `gigi`, `grgr`, `materialmaterial_property`, `movementtypemovementtype`, `redapivariable`, `redretailvariable`, `storagelocationstoragelocation`, `systemparametersystemparameterparamitem`, `workinprocessworkinprocess`, `workinprocessworkinprocessissueitem`, `workinprocessworkinprocessreceiveitem`
- Facade: `WorkinprocessFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getCostingModel`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F15_01_convertUnit`, `REDScriptCalculate.toSQLMasterFilter`
- BP ที่อ้าง: `GEN_MM_002_GI`, `GEN_MM_001_GR`
- เรียกหน้าอื่น: `upload_process_inc_MM.jsp`

## `acewebservice/apiprocess/upload_process_inc_pc.jsp`

- 99 บรรทัด

## `acewebservice/apiprocess/upload_process_inc_pv.jsp`

- 121 บรรทัด
- เรียกหน้าอื่น: `upload_process_inc_PV.jsp`

## `acewebservice/apiprocess/upload_process_inc_rv.jsp`

- 143 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.findDocByRefdocno`
- เรียกหน้าอื่น: `upload_process_inc_RV.jsp`

## `acewebservice/apiprocess/upload_process_inc_sd.jsp`

- 180 บรรทัด

## `acewebservice/apiprocess/upload_process_inc_stx.jsp`

- 86 บรรทัด
- เรียกหน้าอื่น: `setModelUploadPostProcessSTX.jsp`

## `acewebservice/apiprocess/upload_success_page.jsp`

- 14 บรรทัด
- พารามิเตอร์: `message`

