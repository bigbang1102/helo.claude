# หน้า JSP: `wfgui3/admin/terminal`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/terminal/register.jsp`

- 179 บรรทัด · ตอบ JSON
- เรียกหน้าอื่น: `login-posgoldgui.jsp`, `posgoldgui.jsp`, `register_delete.jsp`, `register_save.jsp`, `registerclose.jsp`, `/jsp/wfgui3/logout_pos.jsp`

## `WEB-INF/jsp/wfgui3/admin/terminal/register_auto.jsp`

- 178 บรรทัด · ตอบ JSON
- เรียกหน้าอื่น: `login-posgoldgui.jsp`, `posgoldgui.jsp`, `register_delete.jsp`, `register_save.jsp`, `registerclose.jsp`, `/jsp/wfgui3/logout_pos.jsp`

## `WEB-INF/jsp/wfgui3/admin/terminal/register_delete.jsp`

- 51 บรรทัด
- พารามิเตอร์: `deleteTerminalIDvalue`
- อ่านตาราง: `redposterminalmap`
- เขียนตาราง: `delete redposterminalmap`
- เรียกหน้าอื่น: `register.jsp`

## `WEB-INF/jsp/wfgui3/admin/terminal/register_save.jsp`

- 112 บรรทัด
- พารามิเตอร์: `oldTerminalIDvalue`, `newTerminalID`, `newComputerID`, `description`
- อ่านตาราง: `posterminalposterminal`, `redposterminalmap`
- เขียนตาราง: `delete redposterminalmap`, `insert redposterminalmap`
- เรียกหน้าอื่น: `register.jsp`

## `WEB-INF/jsp/wfgui3/admin/terminal/registerclose.jsp`

- ชื่อ/หัวข้อ: LogOut · 11 บรรทัด

