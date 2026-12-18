# หน้า JSP: `wfgui3/customizeinterface/customize1/property`

11 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/infopage.jsp`

- 626 บรรทัด
- พารามิเตอร์: `itemname`, `conditionmasterCode`
- Facade: `MaterialFacade`
- เรียกหน้าอื่น: `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/property/pricingdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/mainpage.jsp`

- 129 บรรทัด
- พารามิเตอร์: `itemname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/infopage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricepage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/viewresultpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricepage.jsp`

- 1818 บรรทัด
- พารามิเตอร์: `itemname`
- Facade: `CharacteristicclassFacade`, `MaterialgroupFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/property/propertyprocess.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `pricing_success_page.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricing-tools.jsp`

- 57 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricing_save_materialview.jsp`

- 107 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `name`, `usagestatus`, `itemname`, `countitem`, `ia_`
- Facade: `WFControllerFacade`, `MaterialviewFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricing_save_process.jsp`

- 216 บรรทัด
- พารามิเตอร์: `itemname`, `code`, `newcode`, `name`, `usagestatus`, `valid_to`, `calculation_type`, `check_condition`, `description`, `vat_type`, `conditiontypeCode`, `uomCode`, `conditiongroupCode`, `fix_discount`, `conditionmasterCode`, `valid_from`, `have_valid_to`, `countheader`, `fix_amount_`, `initial_value_`, `percent_`, `reference_code_`, `scale_base_value_`, `base_value_min_`, `base_value_max_`, `condition_initial1_`, `condition_initial2_`, `condition_function_`, `condition_value_min_`, `condition_value_max_`, `materialviewCode_`, `special_conditionCode_`, `countitem_`, `ia_`, `branchCount`, `branch_`, `outletCount`, `outlet_`, `custCount`, `cust_`
- Facade: `WFControllerFacade`, `ConditiondataFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricing_success_page.jsp`

- ชื่อ/หัวข้อ: transaction_success · 40 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/pricingdisplayreportxml.jsp`

- 327 บรรทัด
- พารามิเตอร์: `charClassCode`, `propCode`, `branchCode`, `branchName`, `filterCust`, `filterCustGroup`, `filterOutlet`, `saleorganization`, `distributionchannel`, `division`, `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `classCount`, `product`, `selecttype`, `propcode_`, `propname_`, `propvalue_`
- อ่านตาราง: `branchbranch`, `businesspartnerbusinesspartner`, `characteristicclasscharacteristicclass`, `materialmaterial`, `outletoutlet`, `propertyproperty`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/propertyprocess.jsp`

- 943 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `datatype`, `action_process`, `dateDD`, `dateMM`, `dateYY`, `characteristicclass_list`, `gencode`, `genname`, `code`, `count`, `propertycode_`, `propertyvalue_`, `materialgroupCode`, `characteristicCode_`, `matList`
- อ่านตาราง: `characteristicclasscharacteristicclass`, `materialmaterial`, `propertyproperty`
- Facade: `WFUtilityFacade`, `CharacteristicFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `-controller.jsp`, `pricingdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/reference-data.jsp`

- 153 บรรทัด
- พารามิเตอร์: `templateCallTime`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `pricing-tools.jsp`
- เรียกหน้าอื่น: `pricing-tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/property/viewresultpage.jsp`

- 247 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/property/propertyprocess.jsp`

