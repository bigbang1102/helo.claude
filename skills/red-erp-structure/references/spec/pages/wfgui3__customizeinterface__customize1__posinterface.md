# หน้า JSP: `wfgui3/customizeinterface/customize1/posinterface`

111 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/adjustfrom_save_process.jsp`

- 587 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `fromorto`, `countitem`, `countinbound`, `detailorderno_`, `productcode_`, `frombranchcode_`, `tobranchcode_`, `fromstoragelocationcode_`, `tostoragelocationcode_`, `orderunitcode_`, `diff_`, `stockstatus_`
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`
- Facade: `WFControllerFacade`, `GrFacade`, `GiFacade`, `TransferstockFacade`, `OutletFacade`, `BusinesspartnerFacade`
- BP ที่อ้าง: `GEN_MM_001_GR`, `GEN_MM_002_GI`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/adjuststock.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3541 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `countingstock.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjuststock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/adjuststock_save_process.jsp`

- 321 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `movementtypeCode`, `document_categoryCode`, `itemcategoryCode`, `branchCode`, `storageCode`, `remark`, `countpoststock`, `materialcode_`, `stockstatus_`, `qtytrue_`, `qty2_`, `baseunitcode_`, `orderunitcode2_`, `costing_model_`, `ma_cost_per_unit_`, `st_cost_per_unit_`, `cost_per_unit_`, `labors_cost_`, `serialnumber_`
- อ่านตาราง: `conditiondataconditiondatapriceitem`, `materialmaterial`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `EmployeeFacade`, `AdjuststockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_convertUnit`, `CoreFunction.F02_02_getMaterialInfo`, `MMFunction.checkMaterialGoldfee`, `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.getSystemParameter`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`
- BP ที่อ้าง: `GEN_GS_001_Goldsaving`, `GEN_MM_003_AdjustStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/adjuststockgold.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3302 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`, `MaterialgroupdFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `countingstock.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjuststock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/adjusttransfer_save_process.jsp`

- 622 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txNo`, `stocktypechk`, `countindex`, `adjust_transfer_txdate_by_souce`, `branchcode`, `storagelocationcode`, `detailorderno_`, `materialcode_`, `orderunitcode_`, `orderunitcode2_`, `quantity_`, `quantity2_`, `status_serial_`, `serialnumber_`
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `transferstocktransferstock`, `transferstocktransferstockmaterialitem`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `TransferstockFacade`, `GrFacade`, `GiFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`
- BP ที่อ้าง: `GEN_MM_001_GR`, `GEN_MM_002_GI`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/checkserial.jsp`

- 121 บรรทัด
- พารามิเตอร์: `param`, `tsotxNo`
- Facade: `WFControllerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/checkstock.jsp`

- 148 บรรทัด
- พารามิเตอร์: `param`, `tsotxNo`
- Facade: `WFControllerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStausByModels`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/checktransferstock.jsp`

- 83 บรรทัด
- พารามิเตอร์: `param`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStaus`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/checkwarehouse.jsp`

- 83 บรรทัด
- พารามิเตอร์: `param`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStaus`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/confirm_countingstock_save_process.jsp`

- 846 บรรทัด
- พารามิเตอร์: `remark`, `txNo`, `txType`, `checksuccess`, `countpoststock`, `qtytrue_`, `detailorderno_`, `diff_`, `materialcode_`, `stockstatus_`, `serialnumber_`, `batchnumber_`, `do_serial_`, `detailorderno_serial_`
- อ่านตาราง: `actualstockdataactualstockdata`, `actualstockdataactualstockdatamaterialitem`, `actualstockdataactualstockdataserialnumberitem`, `countstockdatacountstockdata`, `countstockdatacountstockdatamaterialitem`, `countstockdatacountstockdataserialnumberitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`, `unitofmeasureunitofmeasure`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `CountstockdataFacade`, `WFUtilityFacade`, `AdjuststockFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.getCostingModel`
- BP ที่อ้าง: `GEN_MM_014_CountStock`, `GEN_MM_017_ActualCountStock`, `GEN_MM_003_AdjustStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/confirmcountingstock.jsp`

- 3013 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `countingstock.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/confirm_countingstock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/confirmcountingstocknan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2809 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `countingstock.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/confirm_countingstock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstock.jsp`

- 3408 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`, `MaterialFacade`
- เรียกหน้าอื่น: `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstock_save_process.jsp`

- 397 บรรทัด · ตอบ JSON
- พารามิเตอร์: `remark`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `employeecode`, `barnchCode`, `warehouseCode`, `materialgroupCode`, `materialsubgroupCode`, `flow_refdocno`, `flow_refdoctype`, `countpoststock`, `materialcode_`, `stockstatus_`, `do_serial_`, `serialnumber_`, `qtytrue_`, `qtytrue2_`
- Facade: `WFControllerFacade`, `ActualstockdataFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`
- BP ที่อ้าง: `GEN_MM_017_ActualCountStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `api_update.jsp`, `api_load.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstocknan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3162 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `countingstock.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstock_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countstock.jsp`

- 2219 บรรทัด · ตอบ JSON
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/countstock_save_process.jsp`, `/projectmanagement/api_load3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countstock_save_process.jsp`

- 411 บรรทัด · ตอบ JSON
- พารามิเตอร์: `data_send`, `disp_remark`, `trans_fee_amount`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `employeecode`, `disp_barnchCode`, `disp_warehouseCode`, `disp_materialgroupCode`, `disp_materialsubgroupCode`, `qty_onh_`, `countpoststock`, `materialcode_`, `stockstatus_`, `do_serial_`, `serialcode_`
- Facade: `WFControllerFacade`, `CountstockdataFacade`, `WFUtilityFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `MMFunction.sqlLoadpoststockpoststocksummary_serial`, `MMFunction.checkMaterialGoldfee`
- BP ที่อ้าง: `GEN_MM_014_CountStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`, `tobranch_save_process.jsp`, `api_update.jsp`, `api_load.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countstocknan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2245 บรรทัด · ตอบ JSON
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/countstock_save_process.jsp`, `/projectmanagement/api_load3.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchoutlet.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createPO.jsp`

- 1628 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/create_temp_inventorystatus.jsp`

- 55 บรรทัด
- พารามิเตอร์: `processmonth`, `processyear`, `stockstatus`
- อ่านตาราง: `macostmacostsummary`, `poststockpoststocksummary`
- เขียนตาราง: `insert macostmacostsummary_report`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategi.jsp`

- 2205 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/creategi_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategi_save_process.jsp`

- 365 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `discountStatus`, `warehousecode`, `branchcode`, `supplierCode`, `outletcode`, `shippingpoint`, `txdate`, `countoutbound`, `productcode`, `unitcode`, `qty`, `fixprice`, `discount`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategr.jsp`

- 2584 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/creategr_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategr_save_process.jsp`

- 320 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `warehousecode`, `branchcode`, `supplierCode`, `txdate`, `countgr`, `productcode`, `unitcode`, `qty`, `fixprice`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_MM_001_GR`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategrnan.jsp`

- ชื่อ/หัวข้อ: การคิดภาษี · 2670 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/creategr_save_process.jsp`, `creategr.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo.jsp`

- 2598 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_save_process.jsp`

- 329 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `warehousecode`, `branchcode`, `suppliercode`, `businesspartnercode`, `txdate`, `countinbound`, `materialcode`, `qty`, `netamountbeforevat`, `netamountaftervat`, `orderunitcode`, `normalqty`, `price_per_unit`, `discount_value`, `vat_value`, `approve_group`, `request_departmentcode`, `amount`, `discount_amount`, `netamount_before_vat`, `vat_amount`, `flow_refdetailorderno`
- Facade: `WFControllerFacade`, `PoFacade`, `BusinesspartnerFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`
- BP ที่อ้าง: `GEN_PC_005`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `pos_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_serial.jsp`

- 3474 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_serial_save_process.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_serial_save_process.jsp`

- 679 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `warehousecode`, `branchcode`, `suppliercode`, `businesspartnercode`, `txdate`, `countinbound`, `materialcode`, `serialnumber`, `qty`, `qty2_`, `netamountbeforevat`, `netamountaftervat`, `orderunitcode`, `orderunitcode2_`, `normalqty`, `price_per_unit`, `discount_value`, `vat_value`, `approve_group`, `request_departmentcode`, `amount`, `flow_refdetailorderno`
- Facade: `WFControllerFacade`, `PoFacade`, `BranchFacade`, `BusinesspartnerFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getMovementTypeTo`, `CoreFunction.getDocumentCategoryTo`, `CoreFunction.calculateItem`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3305 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `createibbypo_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createibbypo_serial_save_process.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound.jsp`

- 2219 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_noprice.jsp`

- 2195 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_noprice_save_process.jsp`

- 320 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `warehousecode`, `branchcode`, `supplierCode`, `txdate`, `countinbound`, `productcode`, `unitcode`, `qty`, `fixprice`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_PC_005`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_save_process.jsp`

- 320 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `warehousecode`, `branchcode`, `supplierCode`, `txdate`, `countinbound`, `productcode`, `unitcode`, `qty`, `fixprice`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_PC_005`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_serial.jsp`

- 2712 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_serial_save_process.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_serial_save_process.jsp`

- 689 บรรทัด
- พารามิเตอร์: `retail_gropuname`, `subtaskname`, `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `attachfile`, `warehousecode`, `branchcode`, `supplierCode`, `txdate`, `countinbound`, `productcode`, `serialnumber`, `unitcode`, `qty`, `unitcode2_`, `qty2_`, `fixprice`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `MMFunction.checkMaterialGoldfee`, `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2777 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`, `MarketlistFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createob_gold.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2842 บรรทัด · ตอบ JSON
- พารามิเตอร์: `titlename`, `subtaskname`, `tid`
- Facade: `BusinesspartnerFacade`, `MaterialgroupdFacade`, `MaterialFacade`, `OutletFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.getSystemParameterAdmin`, `GoldFunction.getGoldAssociationPriceGoldBar`, `GoldFunction.getGoldAssociationPriceGoldSMT36`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serial_save_process.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/wf-docprint-listgui4.jsp`, `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52011/api_support/dbd_api?tid=`, `https://unpkg.com/primeicons/primeicons.css`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso.jsp`

- 2368 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_save_process.jsp`

- 316 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `outletcode`, `shippingpoint_name`, `deliveryplaceCode`, `countitem`, `warehousecode`, `branchcode`, `suppliercode`, `businesspartnercode`, `txdate`, `countoutbound`, `materialcode`, `qty`, `netamountbeforevat`, `netamountaftervat`, `orderunitcode`, `normalqty`, `price_per_unit`, `discount_value`, `vat_value`, `approve_group`, `request_departmentcode`, `amount`, `discount_amount`, `netamount_before_vat`, `vat_amount`, `flow_refdetailorderno`
- Facade: `WFControllerFacade`, `SaleorderFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`, `TransferstockFacade`
- BP ที่อ้าง: `GEN_SD_002_Outbound`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`, `pos_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_serial.jsp`

- 3636 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_serial_save_process.jsp`

- 542 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `outletcode`, `shippingpoint_name`, `deliveryplaceCode`, `attachfile`, `countitem`, `warehousecode`, `branchcode`, `suppliercode`, `businesspartnercode`, `txdate`, `countoutbound`, `materialcode`, `serialnumber`, `qty`, `qty2_`, `netamountbeforevat`, `netamountaftervat`, `orderunitcode`, `orderunitcode2_`, `normalqty`, `price_per_unit`, `discount_value`, `vat_value`, `approve_group`, `request_departmentcode`, `amount`, `discount_amount`, `netamount_before_vat`, `vat_amount`, `flow_refdetailorderno`
- Facade: `WFControllerFacade`, `SaleorderFacade`, `MaterialFacade`, `MaterialgroupFacade`, `MaterialtypeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.calculateItem`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3451 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `createobbyso_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createobbyso_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound.jsp`

- 2409 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_save_process.jsp`, `/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_save_process.jsp`

- 424 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `discountStatus`, `warehousecode`, `branchcode`, `supplierCode`, `outletcode`, `shippingpoint`, `txdate`, `countoutbound`, `productcode`, `unitcode`, `qty`, `fixprice`, `discount`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_SD_002_Outbound`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serial.jsp`

- 3240 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serial_save_process.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serial_save_process.jsp`

- 673 บรรทัด
- พารามิเตอร์: `retail_gropuname`, `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `attachfile`, `discountStatus`, `company_price_goldbar_buy`, `company_price_goldbar_sell`, `createGR09`, `txdate`, `branchcode`, `supplierCode`, `warehousecode`, `countoutbound`, `productcode`, `serialnumber`, `unitcode`, `qty`, `unitcode2_`, `qty2_`, `fixprice`, `outletcode`, `shippingpoint`, `discount`, `discountAmount_`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BusinesspartnerFacade`, `GrFacade`, `BranchFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT`
- BP ที่อ้าง: `GEN_MM_001_GR`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3067 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `createoutbound_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createposoutbound.jsp`

- 2131 บรรทัด
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F03_01_getDeliveryToleranceCondition`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createoutbound_save_process.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createposoutbound_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createposoutbound_save_process.jsp`

- 352 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `discountStatus`, `branchCodeDiscount`, `productCodeDiscount`, `outletCodeDiscount`, `businessCodeDiscount`, `warehousecode`, `branchcode`, `supplierCode`, `outletcode`, `shippingpoint`, `txdate`, `countoutbound`, `productcode`, `unitcode`, `qty`, `fixprice`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`, `CoreFunction.F03_01_getDeliveryToleranceCondition`
- BP ที่อ้าง: `GEN_POS_002_Outbound`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createso.jsp`

- 2192 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_save_process.jsp`

- 360 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `discountStatus`, `warehousecode`, `branchcode`, `supplierCode`, `outletcode`, `shippingpoint`, `txdate`, `countso`, `productcode`, `unitcode`, `qty`, `fixprice`, `discount`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`
- BP ที่อ้าง: `GEN_SD_001`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_serial.jsp`

- 2672 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_serial_save_process.jsp`

- 447 บรรทัด
- พารามิเตอร์: `remark`, `txType`, `txNo`, `detailOrderNo`, `vattype`, `countitem`, `discountStatus`, `warehousecode`, `branchcode`, `supplierCode`, `outletcode`, `shippingpoint`, `txdate`, `attachfile`, `countso`, `productcode`, `unitcode`, `qty`, `unitcode2_`, `qty2_`, `fixprice`, `discount`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- Facade: `EmployeeFacade`, `WFControllerFacade`, `BranchFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.CALCULATE_ADJUST_VAT`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 2633 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/createso_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendNewCheck.jsp`

- 70 บรรทัด
- พารามิเตอร์: `date`, `outlet`
- อ่านตาราง: `dayendtransactiondayendtransaction`, `outletoutlet`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendSuccessCheck.jsp`

- 70 บรรทัด
- พารามิเตอร์: `date`, `outlet`
- อ่านตาราง: `dayendtransactiondayendtransaction`, `outletoutlet`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/dayend_save_process.jsp`

- 416 บรรทัด
- พารามิเตอร์: `remark`, `txType`, `txNo`, `detailOrderNo`, `outletCode`, `branchCode`, `countitem`, `countcloseday`, `txno_`, `countmaterial`, `materialcode_`, `price_`, `receivemethodCode_`, `countdeposit`, `remarkcash`, `amount`, `remark_voucher`, `disp_txdate`, `disp_totalCash`, `pos_cash`, `pos_creditcard`, `pos_voucher`, `remarkinfo`, `dayclose_date`, `totalvouchure`, `totalvouchureqty`, `remarkitem`, `totalpricematerial`, `totalpricematerial_creditcard`, `totalpricematerial_cash`, `totalAmountVouchure`, `accountno`, `receivemethod`, `totalcreditcardaccount`, `totalcreditcard`, `amount_`, `receivecode_`, `countcreditaccount`, `priceaccountcredit_`, `bankbookcode_` … (+8)
- อ่านตาราง: `armediumarmedium`, `receivemethodreceivemethod`, `rvrv`, `rvrvmaterialitem`, `rvrvpaymentitem`
- Facade: `WFControllerFacade`, `QrFacade`
- BP ที่อ้าง: `GEN_SD_007_Dayend`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendtransaction.jsp`

- 1874 บรรทัด
- อ่านตาราง: `receivemethodreceivemethod`
- Facade: `OutletFacade`, `BranchFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayend_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendSuccessCheck.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendNewCheck.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process.jsp`

- 183 บรรทัด
- พารามิเตอร์: `txNo`, `trans_fee_amount`, `remark`, `txType`, `detailOrderNo`, `countitem`, `countinbound`, `detailorderno_`, `categorycode_`, `productcode_`, `stockcode_`, `fromunit_`
- Facade: `WFControllerFacade`, `TransferstockFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `formbarnch_save_process.jsp`, `pos_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_nogi_serial.jsp`

- 150 บรรทัด
- พารามิเตอร์: `remark`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_serial.jsp`

- 325 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `countinbound`, `detailorderno_`, `serialnumber`, `materialcode`, `issue_quantity_`, `orderunitcode2_`, `fromunit_`, `fromunit2_`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/index1.jsp`

- 2166 บรรทัด
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/line.jsp`

- 53 บรรทัด
- URL ภายนอก: `https://notify-api.line.me/api/notify?message=`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/listingpage.jsp`

- 1112 บรรทัด
- Facade: `BranchFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/branch/branch/branch/branch-controller.jsp`, `/jsp/util/display/gotoPage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/loadGIGRByWIP.jsp`

- 89 บรรทัด
- พารามิเตอร์: `txNo`, `type`
- อ่านตาราง: `gigi`, `workinprocessworkinprocess`, `workinprocessworkinprocessactualreceiveitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/mainmenuguiposdetail.jsp`

- 2175 บรรทัด
- พารามิเตอร์: `checkposinterface`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/mainpage.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 2020 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- อ่านตาราง: `users`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `logout.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/index1.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferstockstatus.jsp`, `nan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranchadj_serialnan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/dayendtransaction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countstocknan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/countingstocknan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/confirmcountingstocknan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_save_process.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferspecial.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createposoutbound.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/createinbound_noprice.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategrnan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/creategi.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rmnan.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fgnan.jsp` … (+14)

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_change_product.jsp`

- 912 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`
- URL ภายนอก: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQndvX95OWJTga4yPpptS7T-1eFOzlxJdEAFp25lCEZTUuc4Ad1`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include.jsp`

- 7 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include_interface.jsp`

- 25 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include_revenue_expense.jsp`

- ชื่อ/หัวข้อ: เพิ่มรายการ · 617 บรรทัด
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include_webcam.jsp`

- 368 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/upload/uploadstream.jsp`
- URL ภายนอก: `http://127.0.0.1:5080/smartcard/data`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_save_process.jsp`

- 459 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `countinbound`, `detailorderno_`, `categorycode_`, `productcode_`, `stockcode_`, `serialnumbercode_`, `batchnumber_`, `orderunitcode_`, `priceperunit_`, `qty_`, `diff_`, `normalqty_`, `qcqty_`, `blockqty_`
- Facade: `WFControllerFacade`, `InbounddeliveryFacade`
- BP ที่อ้าง: `GEN_PC_005`, `GEN_PC_006`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_standard.jsp`

- 436 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`

- 455 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `pageNo`, `listingname`
- อ่านตาราง: `adjuststockadjuststock`, `countstockdatacountstockdata`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`, `saleordersaleorder`, `transferstockrequesttransferstockrequest`, `transferstocktransferstock`
- Facade: `WFUtilityFacade`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/posgui3index.jsp`

- 5 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`

- 2549 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `countdoctype`, `taxId`, `companyName`, `address`, `zipCode`, `city`, `branchNo`, `branchName`, `isVatRegistration`, `businessPartnerTypeId`, `customerGroupId`, `vendorGroupId`, `businessPartnerId`, `CharClassPropvalue`, `codeproduct`, `barcode`, `marketlistCode`, `tsotxno`, `tsrtxno`, `movementtypeCode`, `itemcategoryCode`, `storagelocationCode`, `stockstatusCode`, `batchnumber`, `barnchcode`, `suppliercode`, `vattype`, `outletcode`, `inboundtxno`, `txno`, `outboundtxno`, `sotxno`, `gitxno`, `transferbtxno`, `receivemethodcode` … (+28)
- อ่านตาราง: `actualstockdataactualstockdata`, `actualstockdataactualstockdatamaterialitem`, `actualstockdataactualstockdataserialnumberitem`, `bankbookbankbook`, `businesspartnerbusinesspartner`, `businesspartnertypebusinesspartnertype`, `conditiondataconditiondatapriceitem`, `countstockdatacountstockdata`, `countstockdatacountstockdatamaterialitem`, `countstockdatacountstockdataserialnumberitem`, `creditcardcreditcard`, `creditcardcreditcardcreditcarditem`, `customergroupcustomergroup`, `customertypecustomertype`, `employeeemployee`, `employeeemployeebranchitem`, `genid`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`, `itemcategoryitemcategory`, `marketlistmarketlist`, `marketlistmarketlistmateriallistitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterial_property`, `materialsubgroupmaterialsubgroup`, `materialtypematerialtype`, `movementtypemovementtype` … (+35)
- เขียนตาราง: `insert businesspartnerbusinesspartner`, `insert poststockpoststocksummary_carry`, `update businesspartnerbusinesspartner`, `update genid`, `update geniddetail`
- Facade: `WFUtilityFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.toSQLMasterFilter`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `MMFunction.checkMaterialGoldfee`, `CoreFunction.F16_01_CheckStockStaus`, `CoreFunction.F02_02_getPriceConditionData`, `MMFunction.sqlLoadpoststockpoststocksummary_serial`, `SerialNumberFunction.checkSerialProfileType`, `SerialNumberFunction.checkSerialExist`, `SerialNumberFunction.checkSerialExistByStorage`, `SerialNumberFunction.checkSerialNumberRule`, `CoreFunction.getSystemParameterAdmin`, `CoreFunction.F19_02_CheckConfigGIGRNonStock`, `CoreFunction.getMovementTypeTo`, `MMFunction.checkStockdetail`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `_ace_t_posoutbound.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/searchoutlet.jsp`

- 54 บรรทัด
- พารามิเตอร์: `outlet`
- อ่านตาราง: `outletoutlet`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`

- 54 บรรทัด
- พารามิเตอร์: `warehouse`
- อ่านตาราง: `outletoutlet`, `storagelocationstoragelocation`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_re_confirm.jsp`

- 70 บรรทัด
- พารามิเตอร์: `txType`, `txNo`
- Facade: `TransferstockFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process.jsp`

- 292 บรรทัด
- พารามิเตอร์: `txNo`, `trans_fee_amount`, `remark`, `txType`, `detailOrderNo`, `countitem`, `countinbound`, `productcode_`, `stockstatusfrom_`, `stockstatusto_`, `orderunitcode_`, `detailorderno_`, `frombranchcode_`, `tobranchcode_`, `tounit_`
- Facade: `TransferstockFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process_serial.jsp`

- 342 บรรทัด
- พารามิเตอร์: `txNo`, `remark`, `refdocno`, `txType`, `detailOrderNo`, `attachfile`, `countitem`, `countinbound`, `productcode_`, `serialnumber`, `stockstatusfrom_`, `stockstatusto_`, `orderunitcode_`, `orderunitcode2_`, `detailorderno_`, `frombranchcode_`, `tobranchcode_`, `receive_quantity_`, `tounit_`, `tounit2_`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transfer_save_process.jsp`

- 201 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `remark_item`, `serialnoCode`, `batchnoCode`, `warehouseCode`, `remarkinfo`, `branch`, `unitname`, `counttransfer`, `productcode_`, `unitcode_`, `unit_`, `old_product_`, `new_product_`
- Facade: `WFControllerFacade`, `TransferstockFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranch.jsp`

- 3856 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranch_serial.jsp`

- 5036 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_nogi_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranch_serialnan.jsp`

- ชื่อ/หัวข้อ: สาขาต้นทาง · 4597 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`, `variablegroup`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_nogi_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/frombranch_save_process_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process_serial.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranchadj.jsp`

- 2320 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjustfrom_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranchadj_new.jsp`

- 2517 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjustfrom_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranchadj_serial.jsp`

- 4370 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjusttransfer_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferbranchadj_serialnan.jsp`

- ชื่อ/หัวข้อ: สาขาต้นทาง · 4268 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`, `TransferstockFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/adjusttransfer_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest.jsp`

- 3069 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/tobranch_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchoutlet.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_save_process.jsp`

- 244 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `movementtype`, `remark`, `warehousecode`, `outletcode`, `warehousetocode`, `branchtocode`, `branchcode`, `txdate`, `countbarcodearr`, `productcode`, `unitcode`, `fromunit`, `stockstatus`
- Facade: `WFControllerFacade`
- BP ที่อ้าง: `GEN_MM_013_MovingRequest`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `transfer_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_serial.jsp`

- 3490 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchoutlet.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_serial_save_process.jsp`

- 350 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `movementtype`, `remark`, `refdocno`, `warehousecode`, `outletcode`, `warehousetocode`, `branchtocode`, `deliveryplaceCode`, `deliveryplace_toCode`, `branchcode`, `txdate`, `countbarcodearr`, `productcode`, `serialnumber`, `unitcode`, `fromunit`, `stockstatus`, `fromunit2_`, `orderunitcode2_`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `MMFunction.checkMaterialGoldfee`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `createibbypo_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_serialnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 3196 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`, `variablegroup`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameterAdmin`, `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include_interface.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/pos_include_interface.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `transferrequest_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequest_serial_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchwarehouse.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/searchoutlet.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequestspecial_save_process.jsp`

- 289 บรรทัด
- พารามิเตอร์: `txNo`, `trans_fee_amount`, `remark`, `txType`, `detailOrderNo`, `attachfile`, `countitem`, `countinbound`, `detailorderno_`, `transferrequestqty_`
- Facade: `TransferstockFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `frombranch_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferspecial.jsp`

- 2031 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/transferrequestspecial_save_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferstockstatus.jsp`

- 1951 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `BusinesspartnerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/transfer_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/transferstockstatusnan.jsp`

- 371 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload/upload.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`

- 163 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`, `system`
- อ่านตาราง: `wfdi`, `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui4.jsp`

- ชื่อ/หัวข้อ: ชื่อฟอร์ม · 139 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txNo`, `displaytype`, `displaypage`, `internal_refdocno`, `license`
- อ่านตาราง: `wfmanageprintform`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-moreinfoselected-gigrcheck.jsp`

- 137 บรรทัด
- พารามิเตอร์: `txno`, `txtype`, `stocktype`
- อ่านตาราง: `gigi`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-moreinfoselected-poscheck.jsp`

- 191 บรรทัด
- พารามิเตอร์: `txno`, `txtype`, `stocktype`
- อ่านตาราง: `gigi`, `grgr`, `wfmoreinfoselected_pos`
- เขียนตาราง: `delete wfmoreinfoselected_pos`, `insert wfmoreinfoselected_pos`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

- 1050 บรรทัด
- พารามิเตอร์: `txNo`, `txtypechk`, `stocktypechk`, `countoutbound`, `productcode`, `paramcheckstock`, `txdate`, `txdate_retro`, `txtype`, `stocktype`
- อ่านตาราง: `gigi`, `grgr`, `movementtypemovementtype`, `movementtyperulemovementtyperule`, `movementtyperulemovementtyperulemovementtyperuleitem`, `wfmoreinfoselected_pos`, `wfmoreinfoselected_pos_item`
- เขียนตาราง: `delete wfmoreinfoselected_pos`, `delete wfmoreinfoselected_pos_item`, `insert wfmoreinfoselected_pos`, `insert wfmoreinfoselected_pos_item`
- Facade: `WFControllerFacade`, `TransferstockFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.F16_01_CheckStockStausByModels`, `MMFunction.checkStockdetail`, `MMFunction.disPlayErrorStock`, `SerialNumberFunction.checkSerial_post_h`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fg.jsp`

- 4166 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fg_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/loadGIGRByWIP.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fg_save_process.jsp`

- 522 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `branchcode`, `storagecode`, `storageTocode`, `storageTocode_wip`, `txdate`, `countinbound`, `mode_`, `price_`, `materialcode`, `orderunitcode_`, `businesspartnercode_`, `fromunit_`, `amount_`, `vat_rate_`, `orderunitcode2_`, `stockstatus_`, `stocktypecode_`, `fromunit2_`
- Facade: `WFControllerFacade`, `WorkinprocessFacade`, `DoccontrolFacade`
- BP ที่อ้าง: `GEN_MM_016_Work_In_Process_standard`, `GEN_MM_016_Work_In_Process_standard_FG`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fgnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 4242 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_fg_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/loadGIGRByWIP.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rm.jsp`

- 3968 บรรทัด
- พารามิเตอร์: `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rm_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/loadGIGRByWIP.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rm_save_process.jsp`

- 394 บรรทัด
- พารามิเตอร์: `remark`, `refdocno`, `txType`, `txNo`, `detailOrderNo`, `attachfile`, `countitem`, `branchcode`, `storagecode`, `storageTocode`, `txdate`, `countinbound`, `materialcode`, `fromunit_`, `fromunit2_`, `tounit_`, `tounit2_`, `orderunitcode_`, `orderunitcode2_`, `stockstatus_`, `stocktypecode_`, `detailorderno_`, `serialnumber`, `issue_quantity_`
- Facade: `WFControllerFacade`, `WorkinprocessFacade`
- BP ที่อ้าง: `GEN_MM_016_Work_In_Process_standard`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rmnan.jsp`

- ชื่อ/หัวข้อ: Back to previous · 4068 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- Facade: `MaterialFacade`, `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `upload/upload.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posinterfacereportxml.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/posdocreportxml.jsp`, `/jsp/wfgui3/wf-confirm-undo-pos.jsp`, `transferbranch_serial.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/util/check_datainterface.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wip_rm_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/loadGIGRByWIP.jsp`, `/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

