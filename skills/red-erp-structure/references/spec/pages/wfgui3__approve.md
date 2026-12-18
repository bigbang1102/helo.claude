# หน้า JSP: `wfgui3/approve`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/approve/approve-displayInfo-gui3.jsp`

- ชื่อ/หัวข้อ: Menu · 505 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`, `/jsp/wfgui/approve/check-file-ready.jsp`, `/jsp/wfgui/approve/approve_comment.jsp`, `/jsp/util/approval/approve/att_leaveform.jsp`

## `WEB-INF/jsp/wfgui3/approve/approve-gui3.jsp`

- 743 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../tools.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`
- URL ภายนอก: `http://static.thomasjbradley.ca/lab/signature-pad/flashcanvas.js`

## `WEB-INF/jsp/wfgui3/approve/approve-view-gui3.jsp`

- ชื่อ/หัวข้อ: Approve · 41 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `status`, `screenName`
- เรียกหน้าอื่น: `/jsp/wfgui/approve/approve-screen-gui.jsp`, `/jsp/wfgui/approve/approve-display-gui.jsp`, `/jsp/wfgui3/approve/approve-displayInfo-gui3.jsp`, `/jsp/wfgui3/approve/approve-gui3.jsp`, `/jsp/wfgui/approve/wf-verify-approve-gui.jsp`

