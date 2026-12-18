# หน้า JSP: `generic`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/generic/maincontroller.jsp`

- ชื่อ/หัวข้อ: ACE · 6093 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `action`, `bp_dataAccessName`, `bytype`, `callPage`, `user_Info`, `datatype`, `toType`, `divTarget`, `requestName`, `customize_worklist`, `callFromType`, `txType`, `pageName`, `txNo`, `code`, `facadename`
- อ่านตาราง: `wfdisplay_displayattributebdconf`, `wfdisplay_displaymasterconf`, `wfdisplay_displayoptionconf`, `wfdisplayitemdisplaytab`, `wferrormessagenexttime`
- Facade: `DocumentTypeFacade`, `SaleorderFacade`
- include: `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/format.jsp`, `<%=forwardFile%>`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `/WEB-INF/jsp/util/display/failure.jsp`, `/WEB-INF/jsp/util/displayxml/displayMasterXml.jsp`, `/WEB-INF/jsp/util/displayxml/displaymodelsxml.jsp`, `/WEB-INF/jsp/util/displayxml/displaymodelxml.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/format.jsp`, `/jsp/util/display/upload-2.jsp`, `/jsp/wfgui3/customizeinterface/util/upload/uploadcheck.jsp`, `/jsp/util/display/getDataFromHttpURLGet.jsp`, `/jsp/saveerror.jsp`, `/display/stack.jsp`, `header_master.jsp`, `displayMaster.jsp`, `../../../tabview/workflow.jsp`, `inputvalidation.jsp`, `/WEB-INF/jsp/wfgui3/wf-bpi-mgui3.jsp`, `/jsp/util/display/lookup.jsp` … (+6)
- URL ภายนอก: `http://192.168.24.200:8080/red/jsp/util/display/upload-2.jsp`, `http://192.168.24.200:8080/red/jsp/util/display/getpathupload.jsp?`, `https://acedemo.acecloud.co.th:52011/AR(SO`, `http://192.168.24.200:8080/red`

## `WEB-INF/jsp/generic/maincontroller2.jsp`

- 528 บรรทัด
- พารามิเตอร์: `bytype`, `callPage`, `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `divTarget`
- include: `/WEB-INF/jsp/wf/wf-bpi-m.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/failure.jsp`, `/WEB-INF/jsp/wf/wf-bpi-m.jsp`, `2.jsp`

## `WEB-INF/jsp/generic/maingenericxml-controller.jsp`

- 9 บรรทัด
- include: `/WEB-INF/jsp/generic/maincontroller.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/generic/maincontroller.jsp`

## `WEB-INF/jsp/generic/mforwarder.jsp`

- 32 บรรทัด
- พารามิเตอร์: `activeFrameName`, `activeFormName`, `url`
- เรียกหน้าอื่น: `/red/jsp/detail.jsp`

