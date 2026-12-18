# หน้า JSP: `util/kpi`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/util/kpi/getdatadict.jsp`

- ชื่อ/หัวข้อ: GET DATADICTIONARY · 286 บรรทัด
- พารามิเตอร์: `fieldID`, `userid`
- อ่านตาราง: `users`

## `WEB-INF/jsp/util/kpi/kpi_Edit.jsp`

- ชื่อ/หัวข้อ: Edit Key Performance Indicator · 677 บรรทัด
- พารามิเตอร์: `directoryTarget`, `action`, `xmlFile`, `userid`, `screen_title`, `screen_name`, `maxParameter`, `name_`, `caption_`, `condition_`, `description_`, `level1_`, `level2_`, `erroraccept_`, `value_`
- เรียกหน้าอื่น: `approveinfo_View.jsp`, `/genwf/main/comp/getformula.jsp`, `/jsp/util/kpi/getdatadict.jsp`

## `WEB-INF/jsp/util/kpi/kpi_Show.jsp`

- ชื่อ/หัวข้อ: Key Performance Indicator · 531 บรรทัด
- พารามิเตอร์: `approveFileName`, `___return`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

