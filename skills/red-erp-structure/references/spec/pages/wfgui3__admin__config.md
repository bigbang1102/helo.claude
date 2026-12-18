# หน้า JSP: `wfgui3/admin/config`

11 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidAdd.jsp`

- ชื่อ/หัวข้อ: Upload · 230 บรรทัด
- พารามิเตอร์: `addVexpitem`, `IDvalid`, `ExpID`
- อ่านตาราง: `wfinputvalidationexp`, `wfinputvalidationrefexpitem`
- เขียนตาราง: `delete wfinputvalidationrefexpitem`, `insert wfinputvalidationrefexpitem`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `configInputvalidationEdit1.jsp`, `/jsp/query_expression.jsp`, `/jsp/configInputvalidation.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidation.jsp`

- 1043 บรรทัด
- พารามิเตอร์: `bdName`, `nameInterface`, `nameFacadeInterface`, `selectType`, `pathXMLInterface`
- อ่านตาราง: `wfinputvalidation`, `wfinputvalidationrefexpitem`
- เขียนตาราง: `insert wfinputvalidation`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `configInputvalidationMerge.jsp`, `configWebinterface_select_position.jsp`, `/jsp/wfgui3/admin/config/configInputvalidationEdit.jsp`, `/jsp/wfgui3/admin/config/configInputvalidAdd.jsp`, `/jsp/wfgui3/admin/config/addValidationExpression.jsp`, `/jsp/wfgui3/admin/config/configInputvalidationMerge.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidationAddvalidRefexpitem.jsp`

- ชื่อ/หัวข้อ: Upload · 228 บรรทัด
- พารามิเตอร์: `query`, `ID`
- เขียนตาราง: `insert wfinputvalidationexp`, `insert wfinputvalidationrefexpitem`, `update wffilterdisplaymain`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `configInputvalidationEdit1.jsp`, `/jsp/wfgui3/admin/config/addValidationExpression.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidationEdit.jsp`

- ชื่อ/หัวข้อ: Upload · 941 บรรทัด
- พารามิเตอร์: `bdName`, `fieldName`, `itemTabname`, `selectType`, `Typefield`, `headerTab`, `headerTabName`, `typeItem`, `NTabItem`, `IDvalid`
- อ่านตาราง: `wfinputvalidation`, `wfinputvalidationitem`, `wfinputvalidationitem_customize`
- เขียนตาราง: `insert wfinputvalidationitem`, `insert wfinputvalidationitem_customize`, `update wfinputvalidationitem`, `update wfinputvalidationitem_customize`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `configInputvalidationEdit1.jsp`, `/jsp/wfgui3/admin/config/configInputvalidation.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidationEdit1.jsp`

- 148 บรรทัด
- พารามิเตอร์: `querysql`, `mergeType`
- อ่านตาราง: `wfinputvalidationitem_customize`
- เขียนตาราง: `delete wfinputvalidationitem_customize`, `insert wfinputvalidationitem`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `printmanager.jsp`, `/jsp/configInputvalidation.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configInputvalidationMerge.jsp`

- 278 บรรทัด
- พารามิเตอร์: `querysql`
- อ่านตาราง: `wfinputvalidation`, `wfinputvalidationitem_customize`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `/jsp/wfgui3/admin/mergeMenu.jsp`, `/jsp/wfgui3/admin/config/mergeValidationItem.jsp`, `/jsp/wfgui3/admin/config/configInputvalidation.jsp`, `/jsp/wfgui3/admin/config/configWebinterface.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configWebinterface.jsp`

- 173 บรรทัด
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `/jsp/configWebinterface_select_position.jsp`, `/jsp/wfgui3/admin/config/configWebinterface_select_doctype.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configWebinterface_save_generic.jsp`

- 249 บรรทัด
- พารามิเตอร์: `nameInterface`, `pathXMLInterface`, `Pcount`, `BD`, `G_`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/configWebinterface_select_doctype.jsp`

- 578 บรรทัด
- พารามิเตอร์: `nameInterface`, `nameFacadeInterface`, `pathXMLInterface`, `directoryTarget`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `configWebinterface_select_position.jsp`, `configWebinterface_save_generic.jsp`, `/jsp/wfgui3/admin/config/configWebinterface_select_webinterface.jsp`, `/jsp/wfgui3/admin/config/configWebinterface_select_position.jsp`, `/jsp/wfgui3/admin/config/config_svc_filter.jsp`, `/jsp/wfgui3/admin/config/configInputvalidation.jsp`, `/jsp/wfgui3/admin/config/configCategory.jsp`, `/jsp/wfgui3/admin/config/configSubtab.jsp`, `/jsp/wfgui3/admin/config/configAutofill.jsp`, `/jsp/configWebinterface_save_generic.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/mergeValidationItem.jsp`

- 118 บรรทัด
- พารามิเตอร์: `wfid`, `fieldname`, `header_tabname`, `item_tabname`, `add_button`, `query`, `hidden_condition`, `readonly`, `error_condition`, `description`, `total`, `detailorderno_`, `wfid_`, `fieldname_`, `header_tabname_`, `item_tabname_`, `add_button_`
- อ่านตาราง: `wfinputvalidationitem`, `wfinputvalidationitem_customize`
- เขียนตาราง: `insert wfinputvalidationitem`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/config/tools.jsp`

- 963 บรรทัด
- อ่านตาราง: `syscounter`
- เขียนตาราง: `insert syscounter`, `update syscounter`

