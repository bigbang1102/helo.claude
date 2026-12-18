# หน้า JSP: `wfgui3/admin/config_txno`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/config_txno/config_txno_pattern.jsp`

- ชื่อ/หัวข้อ: Upload · 186 บรรทัด
- อ่านตาราง: `redsystemtxnopattern`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `editconfig_txno_patternform.jsp`

## `WEB-INF/jsp/wfgui3/admin/config_txno/editconfig_txno_patternform.jsp`

- ชื่อ/หัวข้อ: Upload · 264 บรรทัด
- พารามิเตอร์: `query`, `bdname`, `txnopattern`
- อ่านตาราง: `redsystemtxnopattern`
- เขียนตาราง: `delete redsystemtxnopattern`, `insert redsystemtxnopattern`, `update redsystemtxnopattern`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `editconfig_txno_patternform1.jsp`, `config_txno_pattern.jsp`

## `WEB-INF/jsp/wfgui3/admin/config_txno/editconfig_txno_patternform1.jsp`

- 87 บรรทัด
- พารามิเตอร์: `querysql`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `printmanager.jsp`, `config_txno_pattern.jsp`

