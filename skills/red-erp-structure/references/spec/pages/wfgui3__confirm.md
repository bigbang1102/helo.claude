# หน้า JSP: `wfgui3/confirm`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/confirm/confirm-displayInfo-gui3.jsp`

- ชื่อ/หัวข้อ: Menu · 261 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/wfgui3/confirm/confirm-gui3.jsp`

- 349 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `isViewHistory`, `myWorkType`, `txType`, `txNo`, `callFromConfirmViewPage`
- เขียนตาราง: `insert wfreleasemyworkvisit`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- include: `../../tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `-controller.jsp`, `/jsp/util/core/company/company-controller.jsp`, `/jsp/wfgui3/wf-confirm-undo.jsp`, `wf-popupgui3.jsp`, `/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`, `wf-confirm-action.jsp`

## `WEB-INF/jsp/wfgui3/confirm/confirm-view-gui3.jsp`

- ชื่อ/หัวข้อ: Confirm confirm-view-gui3.jsp · 64 บรรทัด
- พารามิเตอร์: `confirmKey`, `createTime`, `screenName`, `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `isViewHistory`, `myWorkType`, `txType`, `txNo`
- เรียกหน้าอื่น: `/jsp/util/approval/approve/confirm-displayInfo.jsp`, `/jsp/wfgui3/confirm/confirm-displayInfo-gui3.jsp`, `/jsp/wfgui3/confirm/confirm-gui3.jsp`

## `WEB-INF/jsp/wfgui3/confirm/wf-popupgui3.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 33 บรรทัด
- พารามิเตอร์: `url`, `isEdit`
- เรียกหน้าอื่น: `/red/jsp/ctrl_page.jsp`, `/red/jsp/util/display/treeview/ctrl_main_working_tree.jsp`, `/jsp/scheme/share/ctrl/ctrl_main_working.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_main.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_menu.jsp`, `/jsp/util/display/seckey4script.jsp`, `/jsp/util/display/ctl_generic_control.jsp`

