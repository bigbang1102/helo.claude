# หน้า JSP: `wfgui3/customizeinterface/customizedisplaymultilan`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_clear_multi_language_session.jsp`

- 12 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language(java).jsp`

- 242 บรรทัด
- พารามิเตอร์: `txType`
- อ่านตาราง: `users`, `wfdisplaymultilang`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language.jsp`

- 214 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`, `language`, `bdname`, `displaypage`, `displaytype`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `get_lan.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_java.jsp`

- 190 บรรทัด
- อ่านตาราง: `users`, `wfdisplaymultilang`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_display_multi_language_new.jsp`

- 202 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bdname`, `displaypage`, `displaytype`
- อ่านตาราง: `wfdisplaymultilang`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizedisplaymultilan/pos_set_multi_language.jsp`

- 13 บรรทัด
- พารามิเตอร์: `language`
- เขียนตาราง: `update users`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

