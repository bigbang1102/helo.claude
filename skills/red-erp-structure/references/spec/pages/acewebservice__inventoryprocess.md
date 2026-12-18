# หน้า JSP: `acewebservice/inventoryprocess`

7 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/inventoryprocess/calculation_cost_resturant.jsp`

- 76 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `MMFunction.calculateCostRawMat`, `MMFunction.calculateFG_To_RawMat`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `inventory_create_inventorycalculate.jsp`

## `acewebservice/inventoryprocess/inventory_create_ap7_expense.jsp`

- 222 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `ApFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CalculateFunction.calculateAndSetItemStandard`, `CoreFunction.CALCULATE_ADJUST_VAT`
- BP ที่อ้าง: `GEN_FI_001_AP7`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/inventoryprocess/inventory_create_gi.jsp`

- 224 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `GiFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`, `CalculateFunction.calculateAndSetItemStandard`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/inventoryprocess/inventory_create_inventorycalculate.jsp`

- 97 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `InventorycalculateFacade`
- BP ที่อ้าง: `GEN_MM_018_PeriodicInventoryCalculate`, `CRM_FormIntent`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/inventoryprocess/inventory_create_ob.jsp`

- 228 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode`, `CoreFunction.F02_02_getMaterialInfo`, `CoreFunction.getCostingModel`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_02_CheckConfigMACostUnitUpdate`, `CoreFunction.getSystemParameter`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.F17_06_GetMovingAverageCostStoragelocation`, `CoreFunction.F15_01_convertUnit`, `CalculateFunction.calculateAndSetItemStandard`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_ob.jsp`

## `acewebservice/inventoryprocess/inventory_create_perpetualcalculate.jsp`

- 97 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PerpetualcalculateFacade`
- BP ที่อ้าง: `GEN_MM_019_PerpetualCalculate`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`

## `acewebservice/inventoryprocess/pos_apifunction.jsp`

- 719 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

