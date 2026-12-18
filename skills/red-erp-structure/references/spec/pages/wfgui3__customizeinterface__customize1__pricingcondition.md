# หน้า JSP: `wfgui3/customizeinterface/customize1/pricingcondition`

11 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/infopage.jsp`

- 1575 บรรทัด
- พารามิเตอร์: `settingtype`, `itemname`, `conditionmasterCode`
- Facade: `MaterialFacade`
- เรียกหน้าอื่น: `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/mainpage.jsp`

- 160 บรรทัด
- พารามิเตอร์: `itemname`, `taskname`, `conditionmasterCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/infopage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricepage.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/viewresultpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricepage.jsp`

- 1685 บรรทัด
- พารามิเตอร์: `settingtype`, `itemname`, `conditionmasterCode`, `taskname`
- Facade: `CharacteristicClassFacade`, `SpecialconditionFacade`, `MaterialviewFacade`, `CustomergroupFacade`, `SaleorganizationFacade`, `DistributionchannelFacade`, `DivisionFacade`, `UnitofmeasureFacade`, `MaterialgroupFacade`
- เรียกหน้าอื่น: `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`, `/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`, `/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing-tools.jsp`

- 57 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_materialview.jsp`

- 107 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `name`, `usagestatus`, `itemname`, `countitem`, `ia_`
- Facade: `WFControllerFacade`, `MaterialviewFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_save_process.jsp`

- 238 บรรทัด
- พารามิเตอร์: `itemname`, `code`, `newcode`, `name`, `usagestatus`, `valid_to`, `calculation_type`, `check_condition`, `description`, `vat_type`, `conditiontypeCode`, `uomCode`, `conditiongroupCode`, `fix_discount`, `conditionmasterCode`, `valid_from`, `have_valid_to`, `countheader`, `fix_amount_`, `initial_value_`, `percent_`, `reference_code_`, `scale_base_value_`, `base_value_min_`, `base_value_max_`, `condition_initial1_`, `condition_initial2_`, `condition_function_`, `condition_value_min_`, `condition_value_max_`, `materialviewCode_`, `special_conditionCode_`, `countitem_`, `ia_t_`, `ia_`, `branchCount`, `branch_`, `outletCount`, `outlet_`, `custCount` … (+1)
- Facade: `WFControllerFacade`, `ConditiondataFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricing_success_page.jsp`

- ชื่อ/หัวข้อ: transaction_success · 40 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/pricingdisplayreportxml.jsp`

- 562 บรรทัด
- พารามิเตอร์: `charClassCode`, `propCode`, `branchCode`, `branchName`, `filterCust`, `filterCustGroup`, `filterVendor`, `filterVendorGroup`, `filterOutlet`, `saleorganization`, `distributionchannel`, `division`, `arcustomer`, `artxType`, `artxDate`, `artxNo`, `arDetailOrderNo`, `armaterial`, `arnetamount`, `arremainamount`, `stx_clr_txno`, `apvendor`, `aptxType`, `aptxDate`, `aptxNo`, `apDetailOrderNo`, `apmaterial`, `apnetamount`, `apremainamount`, `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `classCount`, `product`, `specialSearch`, `selecttype`, `charclasscode_`, `propcode_` … (+2)
- อ่านตาราง: `apap`, `apapmaterialitem`, `arar`, `ararmaterialitem`, `branchbranch`, `businesspartnerbusinesspartner`, `characteristicclasscharacteristicclass`, `clrclr`, `clrclrinvoiceitem`, `materialmaterial`, `outletoutlet`, `propertyproperty`, `salestaxinvoicesalestaxinvoice`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/reference-data.jsp`

- 153 บรรทัด
- พารามิเตอร์: `templateCallTime`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `pricing-tools.jsp`
- เรียกหน้าอื่น: `pricing-tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/selectprice.jsp`

- 147 บรรทัด
- พารามิเตอร์: `titlename`, `conditionmasterCode`, `settingtype`, `taskname`, `itemname`
- เรียกหน้าอื่น: `/mainpage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/pricingcondition/viewresultpage.jsp`

- 105 บรรทัด

