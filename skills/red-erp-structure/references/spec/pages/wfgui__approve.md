# หน้า JSP: `wfgui/approve`

12 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui/approve/approve-display-gui.jsp`

- ชื่อ/หัวข้อ: Approve · 31 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`
- เรียกหน้าอื่น: `/jsp/wfgui/approve/approve-displayInfo-gui.jsp`

## `WEB-INF/jsp/wfgui/approve/approve-displayInfo-gui.jsp`

- ชื่อ/หัวข้อ: Menu · 505 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`, `/jsp/wfgui/approve/check-file-ready.jsp`, `/jsp/wfgui/approve/approve_comment.jsp`, `/jsp/util/approval/approve/att_leaveform.jsp`

## `WEB-INF/jsp/wfgui/approve/approve-globalvalue-gui.jsp`

- 4 บรรทัด

## `WEB-INF/jsp/wfgui/approve/approve-gui.jsp`

- 743 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../tools.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`
- URL ภายนอก: `http://static.thomasjbradley.ca/lab/signature-pad/flashcanvas.js`

## `WEB-INF/jsp/wfgui/approve/approve-screen-gui.jsp`

- ชื่อ/หัวข้อ: Screen for Approve · 30 บรรทัด

## `WEB-INF/jsp/wfgui/approve/approve-view-gui.jsp`

- ชื่อ/หัวข้อ: Approve · 48 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`, `screenName`
- เรียกหน้าอื่น: `/jsp/wfgui/approve/approve-screen-gui.jsp`, `/jsp/wfgui/approve/approve-display-gui.jsp`, `/jsp/wfgui/approve/approve-displayInfo-gui.jsp`, `/jsp/wfgui/approve/approve-gui.jsp`, `/jsp/wfgui/approve/wf-verify-approve-gui.jsp`

## `WEB-INF/jsp/wfgui/approve/approve_attach.jsp`

- 11 บรรทัด

## `WEB-INF/jsp/wfgui/approve/approve_comment.jsp`

- 126 บรรทัด
- พารามิเตอร์: `approveTxNo`
- อ่านตาราง: `employeeemployee`, `users`
- Facade: `ApproveFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/wfgui/approve/approvedisplayinfo-gui.jsp`

- ชื่อ/หัวข้อ: Approve · 92 บรรทัด
- พารามิเตอร์: `approveFileName`

## `WEB-INF/jsp/wfgui/approve/check-file-ready.jsp`

- 23 บรรทัด
- พารามิเตอร์: `imageFilePath`

## `WEB-INF/jsp/wfgui/approve/demo.jsp`

- ชื่อ/หัวข้อ: jQuery special event API on hammerjs · 55 บรรทัด

## `WEB-INF/jsp/wfgui/approve/wf-verify-approve-gui.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify Approve · 82 บรรทัด
- Facade: `WFControllerFacade`, `ApproveFacade`
- เรียกหน้าอื่น: `/jsp/wfgui/wf-main-approve.jsp`

