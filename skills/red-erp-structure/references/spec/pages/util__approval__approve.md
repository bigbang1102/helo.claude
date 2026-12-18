# หน้า JSP: `util/approval/approve`

9 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/util/approval/approve/approve-controller.jsp`

- 2 บรรทัด
- include: `/WEB-INF/jsp/generic/maincontroller.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/generic/maincontroller.jsp`

## `WEB-INF/jsp/util/approval/approve/approve-displayInfo.jsp`

- ชื่อ/หัวข้อ: Menu · 340 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`, `approveKey`, `createTime`, `unapprovedetailorderno`
- อ่านตาราง: `wfdi`, `wfmanageprintform`
- Facade: `WFUtilityFacade`, `ApproveFacade`, `WFControllerFacade`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/util/approval/approve/approve-screen.jsp`

- ชื่อ/หัวข้อ: Screen for Approve · 39 บรรทัด
- พารามิเตอร์: `txType`, `txNo`

## `WEB-INF/jsp/util/approval/approve/approve-view.jsp`

- ชื่อ/หัวข้อ: Approve · 239 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `screenName`, `isViewHistory`
- include: `/WEB-INF/jsp/util/display/customCacheVersion.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/jsp/util/approval/approve/approve-displayInfo.jsp`, `/jsp/util/approval/approve/approve.jsp`

## `WEB-INF/jsp/util/approval/approve/approve.jsp`

- 1453 บรรทัด
- พารามิเตอร์: `approveKey`, `createTime`, `txType`, `txNo`, `isViewHistory`
- อ่านตาราง: `employeeemployee`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `../../../tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `-controller.jsp`, `/jsp/wfgui3/upload/uploadgui3.jsp`, `/jsp/wfgui3/upload/checkcountfile.jsp`, `/jsp/wfgui3/upload/displayfileupload.jsp`, `/jsp/wfguioas/upload/deletefileupload.jsp`, `approve-view.jsp`, `/jsp/util/display/user_inputerror_message_customize_info.jsp`, `/jsp/wfgui3/wf-confirm-actiongui3-check.jsp`, `/jsp/wfgui3/customizeinterface/util/wf-checkcondition-approve.jsp`, `/jsp/util/approval/approve/update-doc-process.jsp`, `/jsp/wfgui3/mainmenugui3.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`
- URL ภายนอก: `http://static.thomasjbradley.ca/lab/signature-pad/flashcanvas.js`

## `WEB-INF/jsp/util/approval/approve/approvedisplaydefault.jsp`

- ชื่อ/หัวข้อ: Approve · 221 บรรทัด
- พารามิเตอร์: `approveFileName`, `sk`, `approveKey`, `createTime`, `txType`, `txNo`, `___return`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/util/approval/approve/approvedisplayinfo.jsp`

- ชื่อ/หัวข้อ: Approve · 65 บรรทัด
- พารามิเตอร์: `approveFileName`

## `WEB-INF/jsp/util/approval/approve/require-drawn-signature.jsp`

- ชื่อ/หัวข้อ: Require a Drawn Signature &middot; Signature Pad · 38 บรรทัด

## `WEB-INF/jsp/util/approval/approve/update-doc-process.jsp`

- 158 บรรทัด
- พารามิเตอร์: `trans_fee_amount`, `remark`, `txType`, `txNo`, `detailOrderNo`, `countitem`, `countapprovelist`, `approveremark`, `detailorderno_`, `checkunapprove_`, `fromunit_`
- Facade: `WFControllerFacade`, `PrFacade`, `PoFacade`, `SaleorderFacade`, `PriFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `pos_save_process.jsp`, `frombranch_save_process.jsp`

