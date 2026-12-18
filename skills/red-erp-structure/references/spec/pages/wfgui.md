# หน้า JSP: `wfgui`

10 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui/detailmenugui.jsp`

- ชื่อ/หัวข้อ: Menu · 368 บรรทัด
- พารามิเตอร์: `menugroup`
- อ่านตาราง: `usermenu`, `userrole`
- เรียกหน้าอื่น: `/control/index.jsp`, `/jsp/wfgui/wf-worklist-m-gui.jsp`

## `WEB-INF/jsp/wfgui/footer.jsp`

- ชื่อ/หัวข้อ: left pane · 310 บรรทัด
- อ่านตาราง: `usermenu`, `userrole`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/control/index.jsp`, `/jsp/wfgui/detailmenugui.jsp`

## `WEB-INF/jsp/wfgui/mainmenugui.jsp`

- ชื่อ/หัวข้อ: Welcome to RED Main · 99 บรรทัด
- พารามิเตอร์: `menugroup`
- include: `top.jsp`, `footer.jsp`
- เรียกหน้าอื่น: `top.jsp`, `footer.jsp`

## `WEB-INF/jsp/wfgui/top.jsp`

- ชื่อ/หัวข้อ: Top Frame · 194 บรรทัด
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `logout.jsp`

## `WEB-INF/jsp/wfgui/wf-forward-approve.jsp`

- 78 บรรทัด
- พารามิเตอร์: `key1`
- เรียกหน้าอื่น: `/wf-list-approve-task.jsp`

## `WEB-INF/jsp/wfgui/wf-list-approve-history.jsp`

- ชื่อ/หัวข้อ: Approve Page · 384 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/util/approval/approve/approve-displayInfo.jsp`, `/jsp/wfgui/wf-main-approve.jsp`, `/jsp/wf/wf-popup.jsp`

## `WEB-INF/jsp/wfgui/wf-list-approve-task.jsp`

- ชื่อ/หัวข้อ: Approve Page · 767 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfmonitoring`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/util/approval/approve/approve-view.jsp`, `/jsp/wfgui/approve/approve-view-gui.jsp`

## `WEB-INF/jsp/wfgui/wf-main-approve.jsp`

- ชื่อ/หัวข้อ: Welcome to RED Main · 137 บรรทัด
- พารามิเตอร์: `menugroup`, `numData`

## `WEB-INF/jsp/wfgui/wf-popup-gui.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 15 บรรทัด
- พารามิเตอร์: `url`

## `WEB-INF/jsp/wfgui/wf-worklist-m-gui.jsp`

- ชื่อ/หัวข้อ: WorkflowMenuGui · 409 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfmonitoring`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `wf-moreinfomultisource-m.jsp`, `wf-confirm-action.jsp`, `/jsp/wf/wf-confirm-action.jsp`, `/jsp/wf/showHistorySpecify.jsp`

