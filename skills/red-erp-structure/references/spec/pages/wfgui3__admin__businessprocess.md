# หน้า JSP: `wfgui3/admin/businessprocess`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/businessprocessconf.jsp`

- 95 บรรทัด
- อ่านตาราง: `lwfbusinessprocess`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `change.jsp`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/businessprocessmerge.jsp`

- 174 บรรทัด
- อ่านตาราง: `systemparametersystemparameterparamitem_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/change.jsp`

- 276 บรรทัด
- พารามิเตอร์: `show`
- อ่านตาราง: `lwfbusinessprocess`, `lwfbusinessprocessconfitem`
- Facade: `WFUtilityFacade`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `editbusinessprocess.jsp`, `editconfig_patternform.jsp`, `businessprocessconf.jsp`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/editbusinessprocess.jsp`

- ชื่อ/หัวข้อ: Upload · 297 บรรทัด
- พารามิเตอร์: `query`, `code`, `bp_name`, `bp_flowid`, `bp_flow_description`, `facade_name`, `documenttype`, `bd_name`, `bd_status`, `actiontype`, `condition_function`, `process_function_list1`, `process_description1`, `process_function_list2`, `process_function_list3`, `process_function_list4`, `process_function_list5`
- อ่านตาราง: `lwfbusinessprocess`, `lwfbusinessprocessconfitem`
- เขียนตาราง: `insert lwfbusinessprocessconfitem`, `update lwfbusinessprocessconfitem`
- Facade: `WFUtilityFacade`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `change.jsp`, `businessprocessconf.jsp`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/editconfig_patternform.jsp`

- ชื่อ/หัวข้อ: Upload · 610 บรรทัด
- พารามิเตอร์: `query`, `bp_name`, `bp_flowid`
- อ่านตาราง: `lwfbusinessprocessconfitem`
- เขียนตาราง: `update lwfbusinessprocessconfitem`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `editconfig_patternform1.jsp`, `change.jsp`

## `WEB-INF/jsp/wfgui3/admin/businessprocess/editconfig_patternform1.jsp`

- 89 บรรทัด
- พารามิเตอร์: `querysql`, `bp_name`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `businessprocessconf.jsp`, `change.jsp`

