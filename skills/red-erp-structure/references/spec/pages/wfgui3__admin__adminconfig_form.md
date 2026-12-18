# หน้า JSP: `wfgui3/admin/adminconfig_form`

32 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/allUpdate.jsp`

- 256 บรรทัด
- พารามิเตอร์: `query1`, `table_merge`, `index`, `total`, `idv_`, `vname_`, `Rname_`, `bdname_`, `bdflowid_`, `sbdname_`, `sbdstatus_`, `wfid_`, `detailorderno_`, `id`, `requestname`, `fieldname_`, `header_tabname_`, `item_tabname_`, `bdname`, `itemrelate`
- อ่านตาราง: `btncvariable`, `btncvariable_customize`, `wffilterdisplaymain`, `wffilterdisplaymain_customize`, `wfinputvalidation`, `wfinputvalidation_customize`, `wfinputvalidationexp`, `wfinputvalidationexp_customize`, `wfinputvalidationexpitem`, `wfinputvalidationexpitem_customize`, `wfinputvalidationitemrelate`, `wfinputvalidationitemrelate_customize`, `wfmoreinfocondition`, `wfmoreinfocondition_customize`, `wfmoreinfoconditionitem`, `wfmoreinfoconditionitem_customize`, `wfmoreinfoselected_conf`, `wfmoreinfoselected_conf_customize`, `wfsearchinitdisplaymain`, `wfsearchinitdisplaymain_customize`
- เขียนตาราง: `insert btncvariable`, `insert wffilterdisplaymain`, `insert wfinputvalidation`, `insert wfinputvalidationexp`, `insert wfinputvalidationexpitem`, `insert wfinputvalidationitemrelate`, `insert wfmoreinfocondition`, `insert wfmoreinfoconditionitem`, `insert wfmoreinfoselected_conf`, `insert wfsearchinitdisplaymain`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/btncvariableMerge.jsp`

- 173 บรรทัด
- อ่านตาราง: `btncvariable_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/btncvariableUpdate.jsp`

- 62 บรรทัด
- พารามิเตอร์: `query1`, `index`, `total`, `idv_`, `vname_`
- อ่านตาราง: `btncvariable`, `btncvariable_customize`
- เขียนตาราง: `insert btncvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/config_category_item.jsp`

- ชื่อ/หัวข้อ: Customize · 579 บรรทัด
- พารามิเตอร์: `position_id`, `st_name`, `stocktype_code`, `itemcategory_code`, `movementtype_code`
- อ่านตาราง: `itemcategoryconfigitemcategoryconfig`, `movementtypemovementtype`
- Facade: `WFUtilityFacade`, `MovementtypeFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `create_category_item.jsp`, `/jsp/wfgui3/admin/adminconfig_form/doaction/lookauto.jsp`, `/jsp/wfgui3/admin/adminconfig_form/update_report_byposition.jsp`, `/jsp/wfgui3/admin/adminconfig_form/doaction/update_category_item.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/config_report_byposition.jsp`

- ชื่อ/หัวข้อ: Customize · 389 บรรทัด
- พารามิเตอร์: `position_id`, `select`
- อ่านตาราง: `positionposition`, `usermenu`, `wfreportbyposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `../../ace_set_role_position.jsp`, `/jsp/wfgui3/admin/adminconfig_form/update_report_byposition.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/config_show_printform.jsp`

- ชื่อ/หัวข้อ: Customize · 240 บรรทัด
- พารามิเตอร์: `category`
- อ่านตาราง: `wfmanageprintform`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `testwfupdateconfig.jsp`, `/jsp/wfgui3/admin/adminconfig_form/update_show_printform.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/config_variable_redpos.jsp`

- ชื่อ/หัวข้อ: Configurations · 131 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `redposvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/config_variable_redretail.jsp`

- ชื่อ/หัวข้อ: Pos variable · 131 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `redretailvariable`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/copyDataToNameSpace.jsp`

- 107 บรรทัด
- พารามิเตอร์: `table`, `database`
- อ่านตาราง: `wfmigratecustomize`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/migratetoTable.jsp`

- 103 บรรทัด
- พารามิเตอร์: `table`, `from`, `to`
- อ่านตาราง: `usermenu`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/movementtype_check.jsp`

- 52 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `newname`, `usagestatus`
- อ่านตาราง: `movementtypemovementtype`
- Facade: `MovementtypeFacade`, `WFUtilityFacade`
- include: `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/movementtype_copy.jsp`

- 280 บรรทัด
- พารามิเตอร์: `code`, `newcode`, `newname`, `usagestatus`
- อ่านตาราง: `glprocessformatglprocessformat`, `itemcategoryconfigitemcategoryconfigitemcategoryitem`, `movementtypemovementtype`, `movementtypemovementtypedocumentcategoryitem`, `movementtyperulemovementtyperuledocumentcategoryitem`, `movementtyperulemovementtyperulemovementtyperuleitem`, `serialnumberconfigserialnumberconfig`
- เขียนตาราง: `insert itemcategoryconfigitemcategoryconfigitemcategoryitem`, `insert movementtyperulemovementtyperuledocumentcategoryitem`, `insert movementtyperulemovementtyperulemovementtyperuleitem`, `insert serialnumberconfigserialnumberconfig`
- Facade: `MovementtypeFacade`, `WFUtilityFacade`, `GlprocessformatFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/movementtype_create.jsp`

- 205 บรรทัด
- พารามิเตอร์: `code`
- Facade: `MovementtypeFacade`, `ConditiondataFacade`, `MaterialFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `movementtype_page.jsp`, `/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_check.jsp`, `/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_copy.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/movementtype_page.jsp`

- ชื่อ/หัวข้อ: Movementtype · 290 บรรทัด
- อ่านตาราง: `movementtypemovementtype`, `movementtypemovementtypedocumentcategoryitem`
- Facade: `WFUtilityFacade`, `MovementtypeFacade`, `DocumentcategoryFacade`
- include: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/include_db.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `movementtype_create.jsp`, `/jsp/movementtype/movementtype/movementtype/movementtype-controller.jsp`, `config_category_item.jsp`, `/jsp/glprocessformat/glprocessformat/glprocessformat/glprocessformat-controller.jsp`, `/jsp/movementtyperule/movementtyperule/movementtyperule/movementtyperule-controller.jsp`, `/jsp/documentcategory/documentcategory/documentcategory/documentcategory-controller.jsp`, `/jsp/wfgui3/admin/adminconfig_form/doaction/movementtype_copy.jsp`, `movementtype_copy.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/redvariableMerge.jsp`

- 200 บรรทัด
- พารามิเตอร์: `table`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/save_user_status.jsp`

- 27 บรรทัด
- พารามิเตอร์: `user_id`, `user_status`
- เขียนตาราง: `update users`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/set_user_status.jsp`

- ชื่อ/หัวข้อ: Customize · 223 บรรทัด
- พารามิเตอร์: `user_status`
- อ่านตาราง: `employeeemployee`, `employeeemployeesubpositionitem`, `positionposition`, `users`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/testjsp/jame/save_user_status.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/unitconvertMerge.jsp`

- 205 บรรทัด
- อ่านตาราง: `unitconvertunitconvertunitofmeasureitem_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/unitconvertUpdate.jsp`

- 63 บรรทัด
- พารามิเตอร์: `query1`, `index`, `total`, `unitid_`, `detailorderno_`
- อ่านตาราง: `unitconvertunitconvertunitofmeasureitem`, `unitconvertunitconvertunitofmeasureitem_customize`
- เขียนตาราง: `insert unitconvertunitconvertunitofmeasureitem`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/update_report_byposition.jsp`

- 37 บรรทัด
- พารามิเตอร์: `position_id`, `position_name`, `index`, `reportid_`, `reportname_`
- อ่านตาราง: `wfreportbyposition`
- เขียนตาราง: `delete wfreportbyposition`, `insert wfreportbyposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/update_show_printform.jsp`

- 41 บรรทัด
- พารามิเตอร์: `index`, `bdname_`, `formcode_`, `state_`, `mmtcode_`
- เขียนตาราง: `update wfmanageprintform`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/update_variable.jsp`

- 162 บรรทัด
- พารามิเตอร์: `param`, `query1`, `index`, `total`, `vgroup_`, `vname_`, `vname2_`, `group_`, `name_`, `value_`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wffilterdisplaymainMerge.jsp`

- 173 บรรทัด
- อ่านตาราง: `wffilterdisplaymain_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfinputvalidationMerge.jsp`

- 206 บรรทัด
- อ่านตาราง: `wfinputvalidation_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfinputvalidationexpMerge.jsp`

- 191 บรรทัด
- อ่านตาราง: `wfinputvalidationexp_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfinputvalidationexpitemMerge.jsp`

- 216 บรรทัด
- อ่านตาราง: `wfinputvalidationexpitem_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfinputvalidationitemrelateMerge.jsp`

- 199 บรรทัด
- อ่านตาราง: `wfinputvalidationitemrelate_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfinputvalidationrefexpitemMerge.jsp`

- 199 บรรทัด
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfmoreinfoconditionMerge.jsp`

- 178 บรรทัด
- อ่านตาราง: `wfmoreinfocondition_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfmoreinfoconditionitemMerge.jsp`

- 178 บรรทัด
- อ่านตาราง: `wfmoreinfoconditionitem_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfmoreinfoselected_confMerge.jsp`

- 185 บรรทัด
- อ่านตาราง: `wfmoreinfoselected_conf_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig_form/wfsearchinitdisplaymainMerge.jsp`

- 210 บรรทัด
- อ่านตาราง: `wfsearchinitdisplaymain_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

