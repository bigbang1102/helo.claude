# หน้า JSP: `wfgui3/customizeinterface/customize1/fi_upload`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/fi_upload/_ace_api_inc.jsp`

- 1053 บรรทัด
- อ่านตาราง: `btncsynchronizedprocess`
- เขียนตาราง: `update btncsynchronizedprocess`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/fi_upload/_ace_t_outbound_sellin.jsp`

- 608 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `OutbounddeliveryFacade`, `OutletFacade`, `BranchFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `MemberFacade`, `PromotionFacade`, `SpecialconditionFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/fi_upload/upload_ap.jsp`

- 809 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txtype`, `type`
- Facade: `ApFacade`, `BusinesspartnerFacade`, `EmployeeFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.findDetailordernoMaterialForReferenceItem`
- BP ที่อ้าง: `GEN_FI_001_AP1`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/fi_upload/upload_ar.jsp`

- 868 บรรทัด · ตอบ JSON
- พารามิเตอร์: `txtype`, `type`
- Facade: `ArFacade`, `BusinesspartnerFacade`, `SalepersonFacade`, `EmployeeFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.sumGroupByMainMaterial`, `CoreFunction.findDetailordernoMaterialForReferenceItem`, `CoreFunction.F18_07_GetMaterialStandardCostPrice`, `CoreFunction.F17_06_GetMovingAverageCostCompany`, `CoreFunction.getCostingModel`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `upload_AR.jsp`

