# หน้า JSP: `wfgui3/admin/adminconfig_form/doaction`

28 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/config_category_item.jsp`

- ชื่อ/หัวข้อ: Customize · 580 บรรทัด
- พารามิเตอร์: `position_id`, `st_name`, `stocktype_code`, `itemcategory_code`, `movementtype_code`
- อ่านตาราง: `itemcategoryconfigitemcategoryconfig`, `movementtypemovementtype`
- Facade: `WFUtilityFacade`, `MovementtypeFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `create_category_item.jsp`, `/testjsp/jame/lookauto.jsp`, `/jsp/wfgui3/admin/adminconfig_form/update_report_byposition.jsp`, `/testjsp/jame/update_category_item.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/config_variable_redpos.jsp`

- ชื่อ/หัวข้อ: Configurations · 116 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `redposvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/config_variable_redretail.jsp`

- ชื่อ/หัวข้อ: Pos variable · 110 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `redretailvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/create_category_item.jsp`

- 71 บรรทัด
- พารามิเตอร์: `stocktypecode_test`, `itemcategorycode_test`, `movementtypecode_test`
- อ่านตาราง: `itemcategoryconfigitemcategoryconfigitemcategoryitem`, `movementtypemovementtype`
- เขียนตาราง: `insert itemcategoryconfigitemcategoryconfigitemcategoryitem`, `insert movementtypemovementtype`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/helloauto.jsp`

- 87 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `lookupDataType`, `lookupDataValue`, `pageNo`, `keyWord`, `lookupDependOnValue`, `lookupActionType`
- อ่านตาราง: `itemcategoryconfigitemcategoryconfig`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/lookauto.jsp`

- 201 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `bdName`, `fieldName`, `itemName`, `lookupDataType`, `lookupDataValue`, `pageNo`, `keyWord`, `lookupDependOnValue`, `lookupActionType`, `param_`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLLookUpFilter`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `lookupM.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_check.jsp`

- 52 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `newname`, `usagestatus`
- อ่านตาราง: `movementtypemovementtype`
- Facade: `MovementtypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_copy.jsp`

- 280 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `newname`, `usagestatus`
- อ่านตาราง: `glprocessformatglprocessformat`, `itemcategoryconfigitemcategoryconfigitemcategoryitem`, `movementtypemovementtype`, `movementtypemovementtypedocumentcategoryitem`, `movementtyperulemovementtyperuledocumentcategoryitem`, `movementtyperulemovementtyperulemovementtyperuleitem`, `serialnumberconfigserialnumberconfig`
- เขียนตาราง: `insert itemcategoryconfigitemcategoryconfigitemcategoryitem`, `insert movementtyperulemovementtyperuledocumentcategoryitem`, `insert movementtyperulemovementtyperulemovementtyperuleitem`, `insert serialnumberconfigserialnumberconfig`
- Facade: `MovementtypeFacade`, `WFUtilityFacade`, `GlprocessformatFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_create.jsp`

- 205 บรรทัด
- พารามิเตอร์: `code`
- Facade: `MovementtypeFacade`, `ConditiondataFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `movementtype_page.jsp`, `/testjsp/jame/movementtype_check.jsp`, `/testjsp/jame/movementtype_copy.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_page.jsp`

- ชื่อ/หัวข้อ: Movementtype · 290 บรรทัด
- อ่านตาราง: `movementtypemovementtype`, `movementtypemovementtypedocumentcategoryitem`
- Facade: `WFUtilityFacade`, `MovementtypeFacade`, `DocumentcategoryFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `movementtype_create.jsp`, `/jsp/movementtype/movementtype/movementtype/movementtype-controller.jsp`, `config_category_item.jsp`, `/jsp/glprocessformat/glprocessformat/glprocessformat/glprocessformat-controller.jsp`, `/jsp/movementtyperule/movementtyperule/movementtyperule/movementtyperule-controller.jsp`, `/jsp/documentcategory/documentcategory/documentcategory/documentcategory-controller.jsp`, `/testjsp/jame/movementtype_copy.jsp`, `movementtype_copy.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/test.jsp`

- ชื่อ/หัวข้อ: Pos variable · 142 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `movementtypemovementtype`
- Facade: `WFUtilityFacade`, `MovementtypeFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `movementtype_create.jsp`, `config_category_item.jsp`, `/jsp/movementtype/movementtype/movementtype/movementtype-controller.jsp`, `/testjsp/jame/movementtype_copy.jsp`, `movementtype_copy.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testdb.jsp`

- ชื่อ/หัวข้อ: Customize · 153 บรรทัด
- อ่านตาราง: `conditiondataconditiondata`
- เรียกหน้าอื่น: `testupdatepage.jsp`, `testdbcheckbox.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testdbcheckbox.jsp`

- 159 บรรทัด
- พารามิเตอร์: `param1`, `param2`
- เรียกหน้าอื่น: `testdb.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testdbparameter.jsp`

- 134 บรรทัด
- พารามิเตอร์: `param1`, `param2`
- อ่านตาราง: `popomaterialitem`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testdbupdate.jsp`

- ชื่อ/หัวข้อ: Sign Up Form · 261 บรรทัด
- พารามิเตอร์: `param1`
- เรียกหน้าอื่น: `testupdate.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testfacade.jsp`

- 94 บรรทัด
- พารามิเตอร์: `code`
- Facade: `MovementtypeFacade`, `ConditiondataFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testroleconfig.jsp`

- ชื่อ/หัวข้อ: Customize · 359 บรรทัด
- พารามิเตอร์: `position_id`
- อ่านตาราง: `positionposition`, `usermenu`, `wfreportbyposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/testjsp/jame/testroleconfigupdate.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testroleconfig2.jsp`

- ชื่อ/หัวข้อ: Customize · 392 บรรทัด
- พารามิเตอร์: `position_id`, `position_name`
- อ่านตาราง: `usermenu`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `testroleconfig.jsp`, `/testjsp/jame/testroleconfigupdate.jsp`, `testwfconfig.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testroleconfiglist.jsp`

- ชื่อ/หัวข้อ: Customize · 254 บรรทัด
- พารามิเตอร์: `category`
- อ่านตาราง: `wfreportbyposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `testroleconfig.jsp`, `testwfconfig.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testroleconfigupdate.jsp`

- 39 บรรทัด
- พารามิเตอร์: `position_id`, `position_name`, `index`, `reportid_`, `reportname_`
- อ่านตาราง: `wfreportbyposition`
- เขียนตาราง: `delete wfreportbyposition`, `insert wfreportbyposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testupdate.jsp`

- 109 บรรทัด
- พารามิเตอร์: `id`, `amount`, `txno`, `txdate`, `movecode`, `movename`, `vatb_name`, `vatb_taxid`, `vatb_address`, `vatb_city`, `vatb_zipcode`, `vatb_country`, `vatb_tel`
- เรียกหน้าอื่น: `testupdatepage.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testupdatepage.jsp`

- ชื่อ/หัวข้อ: Customize · 166 บรรทัด
- เรียกหน้าอื่น: `testdbupdate.jsp`, `testdbparameter.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testwfconfigupdate.jsp`

- 41 บรรทัด
- พารามิเตอร์: `index`, `bdname_`, `formcode_`, `state_`, `mmtcode_`
- เขียนตาราง: `update wfmanageprintform`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/testwfupdateconfig.jsp`

- ชื่อ/หัวข้อ: Customize · 168 บรรทัด
- พารามิเตอร์: `enable_form`, `formcode`, `state`, `movementtypecode`, `bdname`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `testdb.jsp`, `testwfconfig.jsp`
- URL ภายนอก: `https://www.w3schools.com/w3css/4/w3.css`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/update_category_item.jsp`

- 41 บรรทัด
- พารามิเตอร์: `itemid`, `index`, `detailorderno_`, `stocktypecode_`, `itemcategorycode_`, `movementtypecode_`, `do_stock_`, `do_ma_cost_`, `do_st_cost_`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/update_variable.jsp`

- 39 บรรทัด
- พารามิเตอร์: `param`, `index`, `group_`, `name_`, `value_`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/update_variable_redpos.jsp`

- 38 บรรทัด
- พารามิเตอร์: `index`, `group_`, `name_`, `value_`
- เขียนตาราง: `update redposvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/doaction/update_variable_redretail.jsp`

- 38 บรรทัด
- พารามิเตอร์: `index`, `group_`, `name_`, `value_`
- เขียนตาราง: `update redretailvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

