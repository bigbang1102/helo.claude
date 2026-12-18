# หน้า JSP: `wfgui3/customizeinterface/customize1/datamigration_zip`

35 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/clear_data_material.jsp`

- 552 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `upload.jsp`, `com.jsp`, `/jsp/wfgui3/customizeinterface/customize1/datamigration/excel_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/download_data_excel.jsp`

- 199 บรรทัด
- อ่านตาราง: `datamigrationdatamigration`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/datamigration/excel_process.jsp`
- URL ภายนอก: `http://www.google.co.th`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/excel_process.jsp`

- 1702 บรรทัด
- พารามิเตอร์: `action`, `code`, `filename`, `doctype`, `pattern_data`, `reference`, `materialtypeCode`
- อ่านตาราง: `geniddetail`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`
- เขียนตาราง: `update genid`, `update geniddetail`
- Facade: `WFControllerFacade`, `DatamigrationFacade`, `DocumentTypeFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.writeExcel`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/excel_process_validate.jsp`

- 2188 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `filename`, `doctype`, `sheetIndex`, `migrationID`
- อ่านตาราง: `datamigrationdatamigration`, `datamigrationdatamigrationlistitem`, `datamigrationdatamigrationvalidate`, `datamigrationdatamigrationvalidateitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialtypematerialtype`
- เขียนตาราง: `insert datamigrationdatamigrationimporterror`, `insert datamigrationdatamigrationvalidateerror`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/monthend.jsp`

- 63 บรรทัด
- พารามิเตอร์: `monthendtype`, `processyear`, `processmonth`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/monthend_serial.jsp`

- 38 บรรทัด
- พารามิเตอร์: `processyear`, `processmonth`
- ฟังก์ชันที่เรียก: `SerialNumberFunction.monthEndSerialnumberProcess`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_assets.jsp`

- 129 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `temp_assets`
- Facade: `WFControllerFacade`, `SerialprofileFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_bankbook.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `BankbookFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_branch.jsp`

- 133 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `BranchFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_businesspartner.jsp`

- 134 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_businessplace.jsp`

- 138 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `BusinessplaceFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_businessunit.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `BusinessunitFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_costcenterhierarchy.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `CostcenterhierarchyFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_customershipping.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `CustomershippingFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_deliveryplace.jsp`

- 141 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `DeliveryplaceFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_department.jsp`

- 129 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `DepartmentFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_employee.jsp`

- 131 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_glaccount.jsp`

- 136 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `GlaccountFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_material.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `MaterialFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_materialgroup.jsp`

- 131 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `MaterialgroupFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_outlet.jsp`

- 132 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `OutletFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_profitcenterhierarchy.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `ProfitcenterhierarchyFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_purchaseperson.jsp`

- 128 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `PurchasepersonFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_salegroup.jsp`

- 128 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SalegroupFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_saleorganization.jsp`

- 129 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SaleorganizationFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_saleorghierarchy.jsp`

- 129 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SaleorghierarchyFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_saleperson.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SalepersonFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_serialnumber.jsp`

- 129 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SerialnumberFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_serialprofile.jsp`

- 130 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `SerialprofileFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_code_name_storagelocation.jsp`

- 133 บรรทัด
- พารามิเตอร์: `action`
- Facade: `WFControllerFacade`, `StoragelocationFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/update_data_reftable.jsp`

- 147 บรรทัด · ตอบ JSON
- พารามิเตอร์: `facadeName`, `tableName`, `actionType`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `logout.jsp`
- URL ภายนอก: `http://192.168.24.209:8080/red/jsp/test/testloginuser.jsp?facadeName=BusinesspartnerFacade&tableName=businesspartnerbusinesspartner&actionType=updateDataModel`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/upload.jsp`

- 841 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `datamigrationdatamigrationconf`, `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `com.jsp`, `/jsp/wfgui3/customizeinterface/customize1/datamigration/excel_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/upload_excel.jsp`

- 163 บรรทัด
- พารามิเตอร์: `action`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload_with_validation.jsp`, `upload_stockupdate.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/upload_with_validation.jsp`

- 997 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `datamigrationdatamigrationvalidate`, `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `upload.jsp`, `com.jsp`, `/jsp/wfgui3/customizeinterface/customize1/datamigration/excel_process.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration_zip/upload_zip.jsp`

- 162 บรรทัด
- พารามิเตอร์: `action`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload_with_validation.jsp`, `upload_stockupdate.jsp`

