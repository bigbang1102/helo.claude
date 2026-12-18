# หน้า JSP: `tabview`

9 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/tabview/attachDeleteDirect.jsp`

- 150 บรรทัด
- พารามิเตอร์: `txNo`, `requestName`, `filePath`, `removeFile`

## `WEB-INF/jsp/tabview/attachInsertDirect.jsp`

- 220 บรรทัด
- พารามิเตอร์: `txNo`, `requestName`, `filePath`, `description`, `displayName`
- Facade: `SaleorderFacade`

## `WEB-INF/jsp/tabview/attchment.jsp`

- ชื่อ/หัวข้อ: �������͡���Ṻ · 410 บรรทัด
- พารามิเตอร์: `txNo`, `requestName`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../tools.jsp`

## `WEB-INF/jsp/tabview/gl.jsp`

- 301 บรรทัด
- พารามิเตอร์: `txNo`, `txType`
- อ่านตาราง: `gltxgltx`, `gltxgltxglaccountitem`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../tools.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/tabview/history.jsp`

- 270 บรรทัด
- พารามิเตอร์: `txNo`, `txType`
- อ่านตาราง: `employeeemployee`, `users`, `wfcanceldescription`, `wfdi`, `wfpiwfdilink`, `wfti`, `wfupdatedatalog`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`

## `WEB-INF/jsp/tabview/info.jsp`

- 503 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `requestName`, `bpCode`
- อ่านตาราง: `erp_display_transaction_infotab`, `erp_display_transaction_infotab_expression`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`, `/jsp/tabview/info_detail.jsp`

## `WEB-INF/jsp/tabview/info_detail.jsp`

- 180 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `requestName`, `infotabid`, `bpCode`
- อ่านตาราง: `erp_display_transaction_infotab`, `erp_display_transaction_infotab_expression`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`

## `WEB-INF/jsp/tabview/uploadBase64.jsp`

- 186 บรรทัด
- พารามิเตอร์: `requestName`, `base64`, `filename`

## `WEB-INF/jsp/tabview/workflow.jsp`

- ชื่อ/หัวข้อ: �������͡��๗������Ǣ�ͧ · 1025 บรรทัด
- พารามิเตอร์: `txType`, `txNo`
- อ่านตาราง: `wfdocumenttypeinfodetail`, `wfdocumenttypereference`, `wfdocumenttyperule`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `displayTxPath.jsp`, `-controller.jsp`, `/jsp/wfgui3/mainmenugui3.jsp`

