# หน้า JSP: `wfgui3/customizeinterface/customize1/uploadtransaction`

22 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/excel_process.jsp`

- 531 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `filename`, `doctype`, `pattern_data`, `uploadCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `upload_excel.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload.jsp`

- 1036 บรรทัด
- พารามิเตอร์: `action`, `browse`, `paramName`, `confUploadCode`, `filetype`, `namefile`
- อ่านตาราง: `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`, `com.jsp`, `upload_excel.jsp`, `/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/excel_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc.jsp`

- 422 บรรทัด
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F14_01_checkLockPostingPeroid`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_po.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_ap.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_so.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_po.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_ap.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_so.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_ap.jsp`

- 146 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_po.jsp`

- 193 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_pv.jsp`

- 92 บรรทัด
- เรียกหน้าอื่น: `upload_before_save_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_so.jsp`

- 132 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_before_save_inc_wip.jsp`

- 86 บรรทัด
- Facade: `MaterialFacade`
- เรียกหน้าอื่น: `upload_before_save_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_excel.jsp`

- 228 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `wfuploadtransactionconf`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`

- 785 บรรทัด
- อ่านตาราง: `wfuploadtransactionconf`, `wfuploadtransactionconffieldmapitem`, `wfuploadtransactionconfitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc.jsp`

- 999 บรรทัด
- อ่านตาราง: `employeeemployee`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CalculateFunction.calculateAndSetItemStandard`, `CalculateFunction.calculateAndSetStandard`, `CoreFunction.CALCULATE_ADJUST_VAT_By_Model`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_stx.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_vot.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_poso_trade.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_ac.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_fi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_stx.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_sd.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_mm.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_rv.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_wip.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_vot.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_poso_trade.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_ac.jsp`

- 43 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_fi.jsp`

- 558 บรรทัด
- Facade: `BranchFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.CALCULATE_ADJUST_VAT`, `CoreFunction.findDetailordernoMaterialForReferenceItem`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_mm.jsp`

- 478 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `movementtypemovementtype`, `redretailvariable`, `storagelocationstoragelocation`
- Facade: `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`, `REDScriptCalculate.toSQLMasterFilter`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pc.jsp`

- 257 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`
- ฟังก์ชันที่เรียก: `CoreFunction.getIsSettlement`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_poso_trade.jsp`

- 302 บรรทัด
- Facade: `HolidayyearFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_pv.jsp`

- 268 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `upload_process_inc_PV.jsp`, `upload_process_inc_pvInvoice.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_rv.jsp`

- 179 บรรทัด
- เรียกหน้าอื่น: `upload_process_inc_RV.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_sd.jsp`

- 217 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.getIsSettlement`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_stx.jsp`

- 165 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.CALCULATE_ADJUST_VAT`
- เรียกหน้าอื่น: `setModelUploadPostProcessSTX.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_vot.jsp`

- 172 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `witholdingtaxformatwitholdingtaxformat`, `witholdingtaxformatwitholdingtaxformattaxformatitem`, `witholdingtaxwitholdingtax`
- เรียกหน้าอื่น: `setModelUploadPostProcessVOT.jsp`, `setModelUploadPostProcessWIP.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_process_inc_wip.jsp`

- 261 บรรทัด
- อ่านตาราง: `redapivariable`, `storagelocationstoragelocation`
- Facade: `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- เรียกหน้าอื่น: `setModelUploadPostProcessWIP.jsp`, `upload_process_inc_mm.jsp`

