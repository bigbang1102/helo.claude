# หน้า JSP: `wfgui3/admin/display_status`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/display_status/display_status.jsp`

- ชื่อ/หัวข้อ: Upload · 191 บรรทัด
- อ่านตาราง: `wfdisplaymap`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `editdisplayform.jsp`

## `WEB-INF/jsp/wfgui3/admin/display_status/editdisplayform.jsp`

- ชื่อ/หัวข้อ: Upload · 276 บรรทัด
- พารามิเตอร์: `query`, `doctype`, `value`
- อ่านตาราง: `wfdisplaymap`
- เขียนตาราง: `delete wfdisplaymap`, `insert wfdisplaymap`, `update wfdisplaymap`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `editdisplayform1.jsp`, `display_status.jsp`

## `WEB-INF/jsp/wfgui3/admin/display_status/editdisplayform1.jsp`

- 87 บรรทัด
- พารามิเตอร์: `querysql`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `printmanager.jsp`, `display_status.jsp`

