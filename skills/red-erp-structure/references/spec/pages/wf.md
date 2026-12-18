# หน้า JSP: `wf`

79 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wf/alert.jsp`

- ชื่อ/หัวข้อ: Customize · 101 บรรทัด
- พารามิเตอร์: `description`
- เรียกหน้าอื่น: `delfile.jsp`

## `WEB-INF/jsp/wf/diffModel.jsp`

- 501 บรรทัด
- Facade: `PrFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/wf/set_acknowledge.jsp`

- 138 บรรทัด
- พารามิเตอร์: `piid`, `stDataFlowID`, `stDataSubject`, `stDataDetail`, `stDataPriority`, `stDataBPname`, `stDataIsacknowledge`, `checkPageRe`
- เขียนตาราง: `update wfmonitoring`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/showHistory.jsp`

- 538 บรรทัด
- พารามิเตอร์: `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`
- อ่านตาราง: `wfdi`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-confirm-action.jsp`, `wf-confirmUndo-action.jsp`

## `WEB-INF/jsp/wf/showHistorySpecify.jsp`

- 249 บรรทัด
- พารามิเตอร์: `piid`
- อ่านตาราง: `wfdi`
- include: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/wf/showUndo.jsp`

- 556 บรรทัด
- พารามิเตอร์: `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`
- อ่านตาราง: `wfdi`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-confirm-action.jsp`, `wf-confirmUndo-action.jsp`

## `WEB-INF/jsp/wf/show_printformview.jsp`

- 100 บรรทัด
- พารามิเตอร์: `flowid`, `txno`, `txtype`, `bpname`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `../tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `../tools.jsp`

## `WEB-INF/jsp/wf/testModel.jsp`

- 20 บรรทัด
- Facade: `PrFacade`

## `WEB-INF/jsp/wf/wf-activate-predefine.jsp`

- ชื่อ/หัวข้อ: WorkFlow Activate Predefine · 34 บรรทัด
- พารามิเตอร์: `name`
- ฟังก์ชันที่เรียก: `PredefineXMLUtil.activatePredefineXml`

## `WEB-INF/jsp/wf/wf-autoselectsource-xml.jsp`

- 64 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `bytype`, `xmltype`, `datatype`, `fieldlist`, `modulename`, `key`, `datatypemode`, `listdetail`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-autoselectsource.jsp`

- 86 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `bytype`, `xmltype`, `datatype`, `fieldlist`, `modulename`, `key`, `datatypemode`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/wf-autotrigger.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/wf/wf-batchprocessing.jsp`

- 501 บรรทัด
- พารามิเตอร์: `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wf/wf-bp-import.jsp`

- ชื่อ/หัวข้อ: WF-BP-Import · 143 บรรทัด
- พารามิเตอร์: `pi_ID`, `bp_Name`, `source_bp_Name`, `bp_FlowID`, `state`
- Facade: `CompanyFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `/jsp/util/core/company/company-controller.jsp`

## `WEB-INF/jsp/wf/wf-bp-m.jsp`

- ชื่อ/หัวข้อ: WorkflowMenu · 62 บรรทัด
- Facade: `BusinessProcessFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/wf/wf-bpi-m.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `/jsp/wf/wf-worklist-m.jsp`

## `WEB-INF/jsp/wf/wf-bpi-m.jsp`

- 30 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `pi_ID`
- เรียกหน้าอื่น: `/jsp/wf/wf_successPage.jsp`

## `WEB-INF/jsp/wf/wf-bpi-v.jsp`

- 36 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`
- เรียกหน้าอื่น: `/jsp/wf/wf_successPage.jsp`

## `WEB-INF/jsp/wf/wf-calculate.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify Approve · 121 บรรทัด
- พารามิเตอร์: `$G`, `$P`, `$R`, `$RS`, `___return`
- Facade: `WFControllerFacade`, `SoFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getList`

## `WEB-INF/jsp/wf/wf-call-autoaction-all.jsp`

- 196 บรรทัด
- พารามิเตอร์: `jobName`
- อ่านตาราง: `wfsynchronizedprocess`
- include: `<%=`
- เรียกหน้าอื่น: `../../../acewebservice/api/_ace_auto_processing_controller.jsp`, `wf-notification-call.jsp`, `wf-batchprocessing.jsp`, `wf-verify-approvetime.jsp`, `wf-control-autoaction.jsp`, `../../../acewebservice/api/_ace_api_callout_controller.jsp`, `../../../acewebservice/api/_ace_api_import_export_controller.jsp`, `../../../acewebservice/api/_ace_auto_activate_controller.jsp`

## `WEB-INF/jsp/wf/wf-call-job-worklist-controller.jsp`

- 35 บรรทัด
- พารามิเตอร์: `jobName`
- เรียกหน้าอื่น: `wf-call-job-worklist.jsp`

## `WEB-INF/jsp/wf/wf-call-job-worklist-controller2.jsp`

- 78 บรรทัด
- พารามิเตอร์: `jobName`
- อ่านตาราง: `wfworklistautoactionschedule`
- include: `<%=`
- เรียกหน้าอื่น: `wf-call-job-worklist-j_new.jsp`

## `WEB-INF/jsp/wf/wf-call-job-worklist-j_new.jsp`

- 448 บรรทัด · ใช้ transaction (autocommit=false)
- พารามิเตอร์: `jobName`, `partition`, `nameSpace`
- อ่านตาราง: `wfsynchronizedprocess`, `wfworklist`, `wfworklistautoactionschedule`, `wfworklisterror`, `wfworklistjobgroup`
- เขียนตาราง: `delete wfworklist`, `insert wfworklisterror`, `update wfworklistautoactionschedule`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_MM_002_GI`, `GEN_MM_001_GR`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `wf-call-job-worklist.jsp`, `j_new.jsp`

## `WEB-INF/jsp/wf/wf-call-job-worklist-j_new_sequence.jsp`

- 571 บรรทัด · ใช้ transaction (autocommit=false)
- พารามิเตอร์: `jobName`, `partition`, `nameSpace`
- อ่านตาราง: `wfsynchronizedprocess`, `wfworklist`, `wfworklistautoactionschedule`, `wfworklisterror`, `wfworklistjobgroup`
- เขียนตาราง: `delete wfworklist`, `insert wfworklisterror`, `update wfworklistautoactionschedule`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- BP ที่อ้าง: `GEN_MM_002_GI`, `GEN_FI_011_ARUpdate`, `GEN_AC_005`, `GEN_SD_001`, `GEN_FI_005_AR1`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `wf-call-job-worklist.jsp`

## `WEB-INF/jsp/wf/wf-call-job-worklist.jsp`

- 451 บรรทัด
- พารามิเตอร์: `jobName`, `nameSpace`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfsynchronizedprocess`, `wfworklist`, `wfworklisterror`, `wfworklistjobgroup`
- เขียนตาราง: `delete wfworklist`, `insert wfworklisterror`, `update wfsynchronizedprocess`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wf/wf-call-onstartserver.jsp`

- 327 บรรทัด
- Facade: `BusinessProcessFacade`, `DocumentTypeFacade`
- BP ที่อ้าง: `CLT_001_GLTX`, `CLT_001_TSR`, `CLT_002_TSR`, `CLT_003_TSO`, `CLT_004_IB`, `CLT_005_OB`, `CLT_006_AR_TO_STX`, `CLT_007_IB_TO_PRC`, `CLT_008_AR4`, `CLT_009_AR5`, `CLT_010_OB5`, `CLT_011_OB5_TO_AR5_CREATE`, `CLT_012_OB_TO_AR4_CREATE`, `CLT_013_STX_PRINT`, `CLT_014_IB5`, `CLT_015_STX_PRINT_2`, `CO_QP`, `CO_QR`, `GEN_AC_001`, `GEN_AC_002` … (+119)

## `WEB-INF/jsp/wf/wf-call-preautoaction-all.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/wf/wf-check-newtask.jsp`

- 62 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wf/wf-confirm-action.jsp`

- ชื่อ/หัวข้อ: Customize · 505 บรรทัด
- พารามิเตอร์: `actionURL`, `wfActionType`, `wfActionName`, `aPiid`, `flowID`, `actionPage`, `bp_Name`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `wf-errorflow.jsp`, `/red/jsp/wf/wf-moreinfomultisource-m.jsp`, `wf-popup.jsp`, `/red/jsp/wf/wf-moreinfo-confirm-m.jsp`, `wf-confirm-action_unlock.jsp`, `wf-confirm-action_unlock_addvance.jsp`
- URL ภายนอก: `http://lh5.ggpht.com/_W-5oCUN3-sQ/TNUfmAY_mFI/AAAAAAAADwc/Dav33v1iBlY/s144/Professional%20JavaScript%20for%20Web%20Developers.jpg`

## `WEB-INF/jsp/wf/wf-confirm-action_unlock.jsp`

- 37 บรรทัด
- พารามิเตอร์: `wfPiid`, `flowID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-confirmUndo-action.jsp`

- 176 บรรทัด
- พารามิเตอร์: `bpname`, `piid`, `flowid`, `txtype`, `txno`, `state`, `action`, `flowdescription`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/wf-control-autoaction.jsp`

- 268 บรรทัด
- พารามิเตอร์: `jobName`, `nameSpace`
- อ่านตาราง: `wfsynchronizedprocess`, `wfti`, `wfworklist`
- เขียนตาราง: `update wfdi`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wf/wf-doperform-handler.jsp`

- 42 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`
- เรียกหน้าอื่น: `/jsp/wf/wf_successPage.jsp`

## `WEB-INF/jsp/wf/wf-doprintform-handler.jsp`

- 39 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`, `toType`, `fromTxNo`, `bp_FlowID`
- เรียกหน้าอื่น: `/jsp/wf/wf_successPage.jsp`

## `WEB-INF/jsp/wf/wf-dorequest-handler.jsp`

- 4 บรรทัด
- include: `/WEB-INF/jsp/generic/maincontroller.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/generic/maincontroller.jsp`

## `WEB-INF/jsp/wf/wf-errorflow.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify Approve Time · 52 บรรทัด
- พารามิเตอร์: `bpName`, `piID`, `flowID`, `errorType`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-init-from-select-bd.jsp`

- ชื่อ/หัวข้อ: WF Init From BD · 148 บรรทัด
- พารามิเตอร์: `pi_ID`, `bp_Name`, `source_bd_Name`, `bp_FlowID`, `state`
- Facade: `CompanyFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `/jsp/util/core/company/company-controller.jsp`, `wf-confirm-action.jsp`

## `WEB-INF/jsp/wf/wf-init-from-select-bp.jsp`

- ชื่อ/หัวข้อ: WF Init From BP · 136 บรรทัด
- พารามิเตอร์: `pi_ID`, `bp_Name`, `source_bd_Name`, `bp_FlowID`, `state`
- Facade: `CompanyFacade`, `BusinessProcessFacade`
- เรียกหน้าอื่น: `/jsp/util/core/company/company-controller.jsp`, `wf-init-from-select-bd.jsp`

## `WEB-INF/jsp/wf/wf-list-newtask.jsp`

- 220 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-popup.jsp`

## `WEB-INF/jsp/wf/wf-loadwfworklist-bypiid.jsp`

- ชื่อ/หัวข้อ: loadCurrentWFWorkListByPIIDB · 18405 บรรทัด
- พารามิเตอร์: `piID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-logBeanshall.jsp`

- ชื่อ/หัวข้อ: New Document · 21 บรรทัด

## `WEB-INF/jsp/wf/wf-logBeanshell.jsp`

- ชื่อ/หัวข้อ: LOG WF  BEANSHELL · 114 บรรทัด
- พารามิเตอร์: `action`

## `WEB-INF/jsp/wf/wf-moreinfo-confirm-m.jsp`

- ชื่อ/หัวข้อ: WF-More-Info · 244 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/util/core/company/company-controller.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `wf-confirm-action.jsp`, `wf-popup.jsp`

## `WEB-INF/jsp/wf/wf-moreinfo-m.jsp`

- ชื่อ/หัวข้อ: WF-More-Info · 1668 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `firstLoad`, `action`, `itemName`, `next`, `page`, `parameterList`, `___return`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`, `DocumentTypeFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getJavaIF`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-moreinfomultisource-m.jsp`, `wf-confirm-action.jsp`, `/jsp/wf/wf-sort-moreinfo.jsp`

## `WEB-INF/jsp/wf/wf-moreinfomultisource-m.jsp`

- ชื่อ/หัวข้อ: WF-More-Info · 2357 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `firstLoad`, `action`, `itemName`, `next`, `page`, `searchKey1`, `searchKey2`, `parameterList`, `paymenttype`, `totype`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`, `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/reportdefault/date-function.js`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-moreinfo-m.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf_UpdateWFDIData.jsp`, `/jsp/wf/wf_UpdateWFDIDataMore.jsp`, `wf-confirm-action.jsp`, `/jsp/wf/wf-sort-moreinfo.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/wf/wf-newbpi-doflow.jsp`

- 53 บรรทัด
- พารามิเตอร์: `bp_Name`, `bp_FlowID`, `externalinitialparameter`, `fromType`, `bytype`, `xmltype`, `datatype`, `fieldlist`, `modulename`, `key`
- Facade: `WFControllerFacade`
- เรียกหน้าอื่น: `wf-popup.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=repair_room&bp_FlowID=1&externalinitialparameter=roomCode|string|code-0001`

## `WEB-INF/jsp/wf/wf-newbpi-doflow2.jsp`

- 44 บรรทัด
- พารามิเตอร์: `bp_Name`, `bp_FlowID`, `externalinitialparameter`, `fromType`, `bytype`, `xmltype`, `datatype`, `fieldlist`, `modulename`, `key`
- Facade: `WFControllerFacade`
- URL ภายนอก: `http://localhost:8080/red/jsp/wf/wf-newbpi-doflow.jsp?bp_Name=repair_room&bp_FlowID=1&externalinitialparameter=roomCode|string|code-0001`

## `WEB-INF/jsp/wf/wf-newbpi-handler.jsp`

- ชื่อ/หัวข้อ: New Business Process Success · 68 บรรทัด
- พารามิเตอร์: `pi_ID`

## `WEB-INF/jsp/wf/wf-newbpi-handlerauto.jsp`

- 18 บรรทัด
- พารามิเตอร์: `pi_ID`, `bp_Name`, `bp_FlowID`, `externalinitialparameter`, `fromType`
- เรียกหน้าอื่น: `wf-popup.jsp`

## `WEB-INF/jsp/wf/wf-notification-call.jsp`

- 318 บรรทัด
- อ่านตาราง: `notificationnotification`, `wfpiwfdilink`
- เขียนตาราง: `update notificationnotification`
- Facade: `WFUtilityFacade`, `WFControllerFacade`, `NotificationFacade`
- URL ภายนอก: `http://10.4.4.75:9501/`

## `WEB-INF/jsp/wf/wf-popup.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 33 บรรทัด
- พารามิเตอร์: `url`, `isEdit`
- เรียกหน้าอื่น: `/red/jsp/ctrl_page.jsp`, `/red/jsp/util/display/treeview/ctrl_main_working_tree.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_main_working.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_main.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_menu.jsp`, `/red/jsp/util/display/seckey4script.jsp`, `/red/jsp/util/display/ctl_generic_control.jsp`, `/red/jsp/detail.jsp`

## `WEB-INF/jsp/wf/wf-selectPR.jsp`

- ชื่อ/หัวข้อ: WF-More-Info · 499 บรรทัด
- พารามิเตอร์: `sortField`, `change_img`, `field_sort`, `field_sort_old`
- อ่านตาราง: `employeeemployee`, `materialmaterial`, `prpr`, `prprmaterialitem`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/wf/wf-vendorSelecttion.jsp`

## `WEB-INF/jsp/wf/wf-sort-moreinfo.jsp`

- ชื่อ/หัวข้อ: New Document · 237 บรรทัด
- พารามิเตอร์: `key`, `typeSort`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/wf-test-security.jsp`

- 25 บรรทัด
- พารามิเตอร์: `bp_Name`
- Facade: `WorkFlowSecurityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wf/wf-test.jsp`

- 64 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `bytype`, `xmltype`, `datatype`, `fieldlist`, `modulename`, `key`, `datatypemode`, `listdetail`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-update-all-bpxml2db.jsp`

- ชื่อ/หัวข้อ: Customize · 303 บรรทัด
- Facade: `EJBFacade`, `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-update-all-wfsecurityxml2db.jsp`

- ชื่อ/หัวข้อ: Customize · 303 บรรทัด
- Facade: `EJBFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `wf-update-all-bpxml2db.jsp`

## `WEB-INF/jsp/wf/wf-update-bpxml2db.jsp`

- ชื่อ/หัวข้อ: Customize · 304 บรรทัด
- Facade: `EJBFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `wf-update-all-bpxml2db.jsp`

## `WEB-INF/jsp/wf/wf-update-wfsecurityxml2db-fix-xml.jsp`

- ชื่อ/หัวข้อ: Customize · 304 บรรทัด
- Facade: `EJBFacade`, `WFControllerFacade`
- เรียกหน้าอื่น: `wf-update-all-bpxml2db.jsp`

## `WEB-INF/jsp/wf/wf-update-worklist-list.jsp`

- ชื่อ/หัวข้อ: WorkFlow updateWorkListByPIID · 59 บรรทัด
- พารามิเตอร์: `fromID`, `toID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-update-worklist.jsp`

- ชื่อ/หัวข้อ: WorkFlow updateWorkListByPIID · 42 บรรทัด
- พารามิเตอร์: `piID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-updatewfworklist-bypiid.jsp`

- ชื่อ/หัวข้อ: loadCurrentWFWorkListByPIIDB · 18409 บรรทัด
- พารามิเตอร์: `piID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-updateworklist-bypiid-list.jsp`

- ชื่อ/หัวข้อ: WorkFlow updateWorkListByPIID · 61 บรรทัด
- พารามิเตอร์: `actionType`, `refPIList`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-vendorSelecttion.jsp`

- ชื่อ/หัวข้อ: WF-More-Info · 2245 บรรทัด
- พารามิเตอร์: `rePage`, `tmp_numArrO`, `externalinitialparameter`, `txtype_pr`, `checkboxTxno_`, `st_get_materialid_`, `st_get_materialcode_`, `st_get_materialname_`, `st_get_base_cost_unitid_`, `st_get_base_cost_unitcode_`, `st_get_base_cost_unitname_`, `st_get_order_unitid_`, `st_get_order_unitcode_`, `st_get_order_unitname_`, `st_get_txnocontract_`, `st_get_txtypecontract_`, `st_get_detailordernocontract_`, `dou_get_price_`, `dou_get_price_con_`, `st_get_txno_`, `st_get_detailorderno_`, `st_get_quantity_`, `ArrPR`, `selectTxno_`, `txtypePR_`
- อ่านตาราง: `businesspartnerbusinesspartner`, `contractcontract`, `contractcontractmaterialitem`, `inforecordinforecordmovement`, `marketpricemarketprice`, `marketpricemarketpricepricelistitem`, `materialmaterial`, `prpr`, `prprmaterialitem`, `sourcelistsourcelist`, `sourcelistsourcelistvendorlistitem`, `unitofmeasureunitofmeasure`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/wf-verify-approve.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify Approve · 85 บรรทัด
- Facade: `WFControllerFacade`, `ApproveFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wf/wf-verify-approvetime.jsp`

- 121 บรรทัด
- Facade: `WFControllerFacade`, `ApproveFacade`

## `WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify WFMonitoring · 223 บรรทัด
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-worklist-accesskey-check.jsp`

- 126 บรรทัด
- พารามิเตอร์: `action`, `aPiid`, `flowid`, `bp_Name`, `pincode`, `st_position`
- อ่านตาราง: `users`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/wf/wf-worklist-accesskey-m.jsp`

- ชื่อ/หัวข้อ: Customize · 302 บรรทัด
- พารามิเตอร์: `actionURL`, `wfActionType`, `wfActionName`, `method`, `action`, `wfPiid`, `flowID`, `bp_Name`, `maxerror`
- Facade: `BusinessProcessFacade`
- เรียกหน้าอื่น: `wf-worklist-accesskey-check.jsp`, `wf-errorflow.jsp`, `/red/jsp/wf/wf-moreinfomultisource-m.jsp`, `wf-popup.jsp`, `/red/jsp/wf/wf-moreinfo-confirm-m.jsp`

## `WEB-INF/jsp/wf/wf-worklist-auto-bypi-gl.jsp`

- 607 บรรทัด
- พารามิเตอร์: `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/jsp/wf/wf-update-worklist.jsp`
- URL ภายนอก: `http://googel.com`

## `WEB-INF/jsp/wf/wf-worklist-auto-viewbypi-gl.jsp`

- 543 บรรทัด
- พารามิเตอร์: `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/jsp/wf/wf-update-worklist.jsp`

## `WEB-INF/jsp/wf/wf-worklist-auto.jsp`

- 708 บรรทัด
- พารามิเตอร์: `jobName`, `nameSpace`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfworklist`, `wfworklisterror`, `wfworklistjobgroup`
- เขียนตาราง: `delete wfworklist`, `insert wfworklisterror`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wf/wf-worklist-by-pi.jsp`

- 45 บรรทัด
- พารามิเตอร์: `piID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf-worklist-m-setbatch.jsp`

- 32 บรรทัด
- พารามิเตอร์: `piID`, `flow_id`, `status_batch`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/wf/wf-worklist-m.jsp`

- ชื่อ/หัวข้อ: WorkflowMenu · 1469 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `users`, `wfmonitoring`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`, `/jsp/util/display/setup.jsp`, `/jsp/wf/showHistory.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `/jsp/wf/showUndo.jsp`, `wf-moreinfomultisource-m.jsp`, `wf-confirm-action.jsp`, `set_acknowledge.jsp`, `showHistorySpecify.jsp`, `manager_report.jsp`, `user_report.jsp`

## `WEB-INF/jsp/wf/wf-worklist-terminal-check.jsp`

- 147 บรรทัด
- พารามิเตอร์: `action`, `aPiid`, `flowid`, `bp_Name`, `processorID`, `usbID`, `cookieID`
- อ่านตาราง: `redsystemterminal`, `redsystemterminalgroup`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/wf/wf_UpdateWFDIData.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 49 บรรทัด
- พารามิเตอร์: `txno`, `txtype`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wf/wf_UpdateWFDIDataMore.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 213 บรรทัด
- พารามิเตอร์: `action`, `fromtxtype`, `status`, `fromTxDateSQL`, `toTxDateSQL`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/reportdefault/date-function.js`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/wf/wf_successPage.jsp`

- 291 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`, `successFormat`, `paraInfo`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `wf-confirm-action.jsp`, `showHistorySpecify.jsp`

