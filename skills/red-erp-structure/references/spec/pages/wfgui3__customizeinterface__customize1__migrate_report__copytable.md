# หน้า JSP: `wfgui3/customizeinterface/customize1/migrate_report/copytable`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/run_destination.jsp`

- ชื่อ/หัวข้อ: Migrate Report · 303 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `ipconfig`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `viewmasterdata.jsp`, `run_scriptdestination.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/run_scriptdestination.jsp`

- ชื่อ/หัวข้อ: Migrate Report · 347 บรรทัด · ตอบ JSON
- อ่านตาราง: `ipconfig`, `wfallmigratetable`, `wftabledescription`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `run_scriptdestination_final.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/run_scriptdestination_final.jsp`

- 534 บรรทัด · ตอบ JSON
- พารามิเตอร์: `from`, `to`
- อ่านตาราง: `ipconfig`, `wftabledescription`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/run_scriptsource.jsp`

- 416 บรรทัด · ตอบ JSON
- พารามิเตอร์: `from`, `to`
- อ่านตาราง: `ipconfig`, `wftabledescription`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/run_source.jsp`

- ชื่อ/หัวข้อ: Migrate Report · 257 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `ipconfig`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `viewmasterdata.jsp`, `run_scriptsource.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate_report/copytable/viewmasterdata.jsp`

- ชื่อ/หัวข้อ: View Master Data · 238 บรรทัด
- อ่านตาราง: `wfallmigratetable`, `wftabledescription`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `run_source.jsp`, `run_destination.jsp`, `run_scriptdestination.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

