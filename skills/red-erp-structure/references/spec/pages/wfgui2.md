# หน้า JSP: `wfgui2`

12 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui2/count_worklistgui2.jsp`

- 72 บรรทัด
- พารามิเตอร์: `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfmonitoring`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui2/findurlwf.jsp`

- 89 บรรทัด
- พารามิเตอร์: `bp_Name`
- อ่านตาราง: `wfworklist`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/wf/wf-confirm-action.jsp`

## `WEB-INF/jsp/wfgui2/flow.jsp`

- 129 บรรทัด
- พารามิเตอร์: `bpName`, `flowID`, `showFlow`
- Facade: `BusinessProcessFacade`

## `WEB-INF/jsp/wfgui2/initflow.jsp`

- 41 บรรทัด
- เรียกหน้าอื่น: `/jsp/wf/wf-newbpi-doflow2.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

## `WEB-INF/jsp/wfgui2/logout.jsp`

- ชื่อ/หัวข้อ: LogOut · 12 บรรทัด

## `WEB-INF/jsp/wfgui2/mainmenugui2.jsp`

- 26 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui2/topgui2.jsp`, `/jsp/wfgui2/menugroupgui2.jsp`, `/jsp/wfgui2/menuselectgui2.jsp`, `/jsp/wfgui2/menugui2.jsp`, `/jsp/wfgui2/menuworklistgui2.jsp`

## `WEB-INF/jsp/wfgui2/menugroupgui2.jsp`

- ชื่อ/หัวข้อ: left pane · 575 บรรทัด
- อ่านตาราง: `usermenu`, `users`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/control/index.jsp`, `/jsp/wfgui2/findurlwf.jsp`, `/jsp/wfgui2/menuworklistgui2.jsp`, `/jsp/wfgui2/count_worklistgui2.jsp`

## `WEB-INF/jsp/wfgui2/menugui2.jsp`

- ชื่อ/หัวข้อ: Menu · 166 บรรทัด
- พารามิเตอร์: `menugroup`, `user_role`

## `WEB-INF/jsp/wfgui2/menuselectgui2.jsp`

- 42 บรรทัด

## `WEB-INF/jsp/wfgui2/menuworklistgui2.jsp`

- ชื่อ/หัวข้อ: WorkflowMenu · 1570 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `key3`, `keytype3`, `pageSize`, `pageNo`, `init_bpName`
- อ่านตาราง: `users`, `wfmonitoring`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`, `/jsp/wfgui2/flow.jsp`, `/jsp/wf/showHistory.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `/jsp/wf/showUndo.jsp`, `/jsp/wfgui2/findurlwf.jsp`, `wf-confirm-action.jsp`, `set_acknowledge.jsp`, `showHistorySpecify-gui2.jsp`, `/jsp/wfgui2/showHistorySpecify-gui2.jsp`, `manager_report.jsp`, `user_report.jsp`

## `WEB-INF/jsp/wfgui2/showHistorySpecify-gui2.jsp`

- 293 บรรทัด
- พารามิเตอร์: `piid`
- อ่านตาราง: `wfdi`
- include: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/wfgui2/topgui2.jsp`

- ชื่อ/หัวข้อ: Top Frame · 251 บรรทัด
- อ่านตาราง: `users`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `logout.jsp`

