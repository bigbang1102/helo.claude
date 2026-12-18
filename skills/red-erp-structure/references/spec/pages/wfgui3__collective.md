# หน้า JSP: `wfgui3/collective`

9 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/collective/check_sumstock.jsp`

- 579 บรรทัด
- พารามิเตอร์: `dcTxNo`
- อ่านตาราง: `batchnumberbatchnumber`, `materialmaterial`, `poststockpoststockmovement`, `poststockpoststocksummary`, `storagelocationstoragelocation`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `MaterialFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CheckFunction.checkSTXforOB5`, `MappingFunction.mappingOB_LIST_TO_AR`, `REDScriptCalculate.getSum`

## `WEB-INF/jsp/wfgui3/collective/init_ap3_to_prc.jsp`

- 151 บรรทัด
- พารามิเตอร์: `itemName`, `dcTxNo`
- Facade: `WFControllerFacade`, `ApFacade`, `BusinesspartnerFacade`, `InbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `MappingFunction.mappingAP_LIST_TO_PRC`

## `WEB-INF/jsp/wfgui3/collective/init_ob5_to_confirm.jsp`

- 330 บรรทัด
- พารามิเตอร์: `dcTxNo`, `obTxNo`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `OutbounddeliveryFacade`

## `WEB-INF/jsp/wfgui3/collective/init_ob_to_ar.jsp`

- 402 บรรทัด
- พารามิเตอร์: `dcTxNo`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `MaterialFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `MappingFunction.mappingOB_LIST_TO_AR`, `REDScriptCalculate.getSum`

## `WEB-INF/jsp/wfgui3/collective/init_ob_to_confirm.jsp`

- 725 บรรทัด
- พารามิเตอร์: `dcTxNo`, `obTxNo`
- อ่านตาราง: `outletoutlet`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `MaterialFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CheckFunction.checkSTXforOB5`, `MappingFunction.mappingOB_LIST_TO_AR`, `REDScriptCalculate.getSum`, `CoreFunction.F16_01_CheckStockStausByModels`, `CoreFunction.querydata`

## `WEB-INF/jsp/wfgui3/collective/init_prc.jsp`

- 214 บรรทัด
- พารามิเตอร์: `itemName`, `dcTxNo`
- Facade: `WFControllerFacade`, `InbounddeliveryFacade`, `BusinesspartnerFacade`, `ArFacade`, `SalestaxinvoiceFacade`
- ฟังก์ชันที่เรียก: `MappingFunction.mappingIB_LIST_TO_PRC`, `REDScriptCalculate.getSum`, `MappingFunction.mappingOB_LIST_TO_Pricechange`

## `WEB-INF/jsp/wfgui3/collective/init_scl_to_smt.jsp`

- 247 บรรทัด
- พารามิเตอร์: `sclTxNo`
- อ่านตาราง: `materialmaterial`
- Facade: `WFControllerFacade`, `SerialcontrolFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `MappingFunction.mappingMAT_LIST_TO_SERIAL`, `REDScriptCalculate.getSum`

## `WEB-INF/jsp/wfgui3/collective/init_stx.jsp`

- 473 บรรทัด
- พารามิเตอร์: `dcTxNo`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `ArFacade`, `MaterialFacade`, `SalestaxinvoiceFacade`
- ฟังก์ชันที่เรียก: `MappingFunction.mappingAR_LIST_TO_STX`, `MappingFunction.mappingOB_LIST_TO_AR`, `REDScriptCalculate.getSum`

## `WEB-INF/jsp/wfgui3/collective/init_stx_to_ob5.jsp`

- 650 บรรทัด
- พารามิเตอร์: `dcTxNo`
- Facade: `WFControllerFacade`, `DoccontrolFacade`, `MaterialFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `MappingFunction.mappingOB_LIST_TO_AR`, `REDScriptCalculate.getSum`

