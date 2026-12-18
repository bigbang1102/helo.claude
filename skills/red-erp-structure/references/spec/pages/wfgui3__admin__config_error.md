# หน้า JSP: `wfgui3/admin/config_error`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/config_error/config_Error_Edit.jsp`

- ชื่อ/หัวข้อ: Error Message Edit Detail · 296 บรรทัด
- พารามิเตอร์: `query`, `code`
- อ่านตาราง: `wferrormessagemap`
- เขียนตาราง: `delete wferrormessagemap`, `insert wferrormessagemap`, `update wferrormessagemap`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `config_Error_query.jsp`, `config_Error_Show.jsp`

## `WEB-INF/jsp/wfgui3/admin/config_error/config_Error_Show.jsp`

- ชื่อ/หัวข้อ: Config Error Message · 203 บรรทัด
- อ่านตาราง: `wferrormessagemap`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `config_Error_Edit.jsp`

## `WEB-INF/jsp/wfgui3/admin/config_error/config_Error_query.jsp`

- 86 บรรทัด
- พารามิเตอร์: `querysql`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `config_Error_Show.jsp`

