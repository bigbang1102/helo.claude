# หน้า JSP: `wfgui3/customizeinterface/customize1/migrate/copytable`

15 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/add.jsp`

- 206 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `tablegroup`, `importtype`, `sequence`, `subsequence`, `tablename`, `tabletype`
- อ่านตาราง: `wfallmigratetable`
- เขียนตาราง: `delete wfallmigratetable`, `insert wfallmigratetable`, `insert wfmigratetable`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`, `com.jsp`, `editcopytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/check_materialgroup - Copy.jsp`

- 131 บรรทัด · ตอบ JSON
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/check_materialgroup.jsp`

- 131 บรรทัด · ตอบ JSON
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/check_movementtype.jsp`

- 1113 บรรทัด · ตอบ JSON
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/check_serverlog.jsp`

- ชื่อ/หัวข้อ: Check Serverlog · 29 บรรทัด

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/copytable.jsp`

- ชื่อ/หัวข้อ: Migrate Data · 317 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `wfmigratetable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `editcopytable.jsp`, `viewmasterdata.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/copytableto.jsp`

- 1065 บรรทัด · ตอบ JSON
- พารามิเตอร์: `tablegroup`, `from`, `to`
- อ่านตาราง: `genid`, `wfmigratetable`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/delete.jsp`

- 108 บรรทัด · ตอบ JSON
- พารามิเตอร์: `tablename`
- อ่านตาราง: `wfallmigratetable`, `wfmigratetable`
- เขียนตาราง: `delete wfallmigratetable`, `delete wfmigratetable`
- include: `/reporttemplate/report-tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `editcopytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/editcopytable.jsp`

- ชื่อ/หัวข้อ: Edit Migrate Data · 682 บรรทัด
- พารามิเตอร์: `tableGroupName`
- อ่านตาราง: `wfmigratetable`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `add.jsp`, `update.jsp`, `testcase.jsp`, `copytable.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/union_table.jsp`

- ชื่อ/หัวข้อ: Migrate Data · 311 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `wfmigratetable`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `viewmasterdata.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/union_tableto.jsp`

- 1034 บรรทัด · ตอบ JSON
- พารามิเตอร์: `tablegroup`, `from`, `to`
- อ่านตาราง: `genid`, `wfmigratetable`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/update.jsp`

- 199 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action2`, `edittablegroup`, `editimporttype`, `editsequence`, `editsubsequence`, `edittablename`, `edittabletype`
- เขียนตาราง: `update wfallmigratetable`, `update wfmigratetable`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction/upload_inc.jsp`, `com.jsp`, `editcopytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/verify-migrate.jsp`

- 215 บรรทัด · ตอบ JSON
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/verify-migrate_test.jsp`

- 288 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfmigratetable`
- include: `/reporttemplate/report-tools-copytable.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/reporttemplate/report-tools-copytable.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/migrate/copytable/viewmasterdata.jsp`

- ชื่อ/หัวข้อ: View Master Data · 209 บรรทัด
- อ่านตาราง: `wfallmigratetable`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `copytable.jsp`, `/red/jsp/wfgui3/admin/migrateTable.jsp`, `/red/jsp/wfgui3/admin/mergeMenu.jsp`, `union_table.jsp`
- URL ภายนอก: `https://fonts.googleapis.com/css?family=Roboto`, `https://fonts.googleapis.com/icon?family=Material+Icons`

