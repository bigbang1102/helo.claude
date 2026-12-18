# หน้า JSP: `wfgui3`

112 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/ace_save_positionitem.jsp`

- 47 บรรทัด
- พารามิเตอร์: `positionid`, `index`
- อ่านตาราง: `positionpositionrolepositionitem`, `wfbprolelistposition`
- เขียนตาราง: `delete positionpositionrolepositionitem`, `insert positionpositionrolepositionitem`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/ace_save_role_position.jsp`

- 39 บรรทัด
- พารามิเตอร์: `positionid`, `index`, `bpname_`, `flowid_`, `rolename_`
- อ่านตาราง: `wfbprolelistposition`
- เขียนตาราง: `delete wfbprolelistposition`, `insert wfbprolelistposition`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/ace_set_role_position.jsp`

- ชื่อ/หัวข้อ: 		 · 540 บรรทัด
- พารามิเตอร์: `positionid`, `roletype_select`, `bpname_select`, `module_select`
- อ่านตาราง: `positionposition`, `wfbprolelist`, `wfbprolelistposition`
- Facade: `WFUtilityFacade`, `BusinessProcessFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `admin/adminconfig_form/config_report_byposition.jsp`, `/jsp/wfgui3/ace_save_role_position.jsp`, `/jsp/wfgui3/ace_save_positionitem.jsp`, `/jsp/wfgui3/admin/adminconfig/manageuser.jsp`, `/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`

## `WEB-INF/jsp/wfgui3/attributeutilgui3.jsp`

- 9 บรรทัด
- พารามิเตอร์: `callAction`, `callValue`, `callKey`

## `WEB-INF/jsp/wfgui3/cH-clear-subtab-cache.jsp`

- 37 บรรทัด

## `WEB-INF/jsp/wfgui3/calendar.jsp`

- ชื่อ/หัวข้อ: เวลา · 898 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`
- อ่านตาราง: `employeeemployee`, `reminderreminder`
- Facade: `WFUtilityFacade`
- include: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../tools.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `wfgui3displayreportxml.jsp`, `pm_Calendar_detail.jsp`, `/jsp/wfgui3/customizeinterface/util/wfgui3displayreportxml.jsp`, `editprintform.jsp`, `/jsp/wfgui3/reminderprocess.jsp`
- URL ภายนอก: `http://www.fontsquirrel.com`

## `WEB-INF/jsp/wfgui3/cannot_access_system.jsp`

- ชื่อ/หัวข้อ: LogOut · 112 บรรทัด
- พารามิเตอร์: `loginmainpageformName`
- อ่านตาราง: `employeeemployee`, `users`
- เขียนตาราง: `insert wflogintracking`
- เรียกหน้าอื่น: `/login/quick.jsp`, `/login/plus.jsp`, `plus.jsp`

## `WEB-INF/jsp/wfgui3/check_load_bp.jsp`

- 67 บรรทัด
- Facade: `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`

## `WEB-INF/jsp/wfgui3/check_load_bp2.jsp`

- 213 บรรทัด
- Facade: `BusinessProcessFacade`
- BP ที่อ้าง: `CLT_001_GLTX`, `CLT_001_TSR`, `CLT_002_TSR`, `CLT_003_TSO`, `CLT_004_IB`, `CLT_005_OB`, `CLT_006_AR_TO_STX`, `CLT_007_IB_TO_PRC`, `CLT_008_AR4`, `CLT_009_AR5`, `CLT_010_OB5`, `CLT_011_OB5_TO_AR5_CREATE`, `CLT_012_OB_TO_AR4_CREATE`, `CLT_013_STX_PRINT`, `CLT_014_IB5`, `CLT_015_STX_PRINT_2`, `CO_QP`, `CO_QR`, `GEN_AC_001`, `GEN_AC_002` … (+119)

## `WEB-INF/jsp/wfgui3/check_load_bp_list.jsp`

- 205 บรรทัด
- Facade: `BusinessProcessFacade`
- BP ที่อ้าง: `CLT_001_GLTX`, `CLT_001_TSR`, `CLT_002_TSR`, `CLT_003_TSO`, `CLT_004_IB`, `CLT_005_OB`, `CLT_006_AR_TO_STX`, `CLT_007_IB_TO_PRC`, `CLT_008_AR4`, `CLT_009_AR5`, `CLT_010_OB5`, `CLT_011_OB5_TO_AR5_CREATE`, `CLT_012_OB_TO_AR4_CREATE`, `CLT_013_STX_PRINT`, `CLT_014_IB5`, `CLT_015_STX_PRINT_2`, `CO_QP`, `CO_QR`, `GEN_AC_001`, `GEN_AC_002` … (+119)

## `WEB-INF/jsp/wfgui3/checkload_all_bd.jsp`

- 113 บรรทัด
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/checkload_all_bd2.jsp`

- 121 บรรทัด
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/count_worklist_creategui3.jsp`

- 67 บรรทัด
- พารามิเตอร์: `bp_Name`
- อ่านตาราง: `wfpi`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui3/count_worklist_multiplegui3.jsp`

- 90 บรรทัด
- พารามิเตอร์: `actionsearch`, `keys1`, `keystype1`, `keys2`, `keystype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfcountworklist`

## `WEB-INF/jsp/wfgui3/count_worklist_processdata.jsp`

- 372 บรรทัด
- พารามิเตอร์: `actionsearch`, `keys1`, `keystype1`, `keys2`, `keystype2`, `pageSize`, `pageNo`, `pUserID`
- อ่านตาราง: `usermenu`, `wfcheckuserworklist`, `wfcountworklist`, `wfpi`, `wfworklist`
- เขียนตาราง: `delete wfcountworklist`, `insert wfcheckuserworklist`, `insert wfcountworklist`, `update wfcheckuserworklist`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `BusinessProcessFacade`

## `WEB-INF/jsp/wfgui3/count_worklistgui3.jsp`

- 63 บรรทัด
- พารามิเตอร์: `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- อ่านตาราง: `wfmonitoring`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui3/create_serial.jsp`

- 385 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterial_property`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `serialnumberconfigserialnumberconfig`, `serialnumberserialnumber`, `serialnumberserialnumbersummary`, `serialnumberserialnumbertrackingitem`, `storagelocationstoragelocation`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/ctrl_load_datagui3.jsp`

- 53 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/count_worklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/customHeader-bp-condition.jsp`

- 113 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfmoreinfocondition`
- BP ที่อ้าง: `GEN_FI_005_AR2`, `GEN_FI_004_Purchase_TaxInvoice`

## `WEB-INF/jsp/wfgui3/customHeader-ref-list.jsp`

- 1015 บรรทัด · ตอบ JSON
- พารามิเตอร์: `limit`, `bdList`, `bp_Name`
- อ่านตาราง: `branchbranch`, `businesspartnerbusinesspartner`, `movementtypemovementtype`, `wfdi`, `wfpi`, `wfpiwfdilink`
- Facade: `BusinessProcessFacade`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `wf-moreinfofunction-mgui3.jsp`, `wf-moreinfoselected-check.jsp`, `wf-moreinfoselectsource-mgui3.jsp`

## `WEB-INF/jsp/wfgui3/dashboard.jsp`

- 1609 บรรทัด
- อ่านตาราง: `apap`, `arar`, `businesspartnerbusinesspartner`, `popo`, `postarsubledgerpostarsubledgermovement`, `pvpv`, `rvrv`, `saleordersaleorder`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`

## `WEB-INF/jsp/wfgui3/dashboard_v2.jsp`

- ชื่อ/หัวข้อ: Dashboard · 117 บรรทัด

## `WEB-INF/jsp/wfgui3/dashboard_v2_api.jsp`

- 1058 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `asof`, `from`, `role`, `ids`, `json`
- อ่านตาราง: `approve`, `businesspartnerbusinesspartner`, `clrclr`, `dsh_role_config`, `dsh_user_pref`, `materialmaterial`, `poststockpoststocksummary`, `pvpvmaterialitem`, `rvrv`, `rvrvmaterialitem`, `rvrvpaymentitem`, `saleordersaleorder`, `usermenu`, `userrole`, `v_dsh_ap_doc`, `v_dsh_ap_open`, `v_dsh_ar_doc`, `v_dsh_ar_open`, `v_dsh_cst_item`, `v_dsh_deposit_open`, `v_dsh_ib_received`, `v_dsh_mm_cost`, `v_dsh_mm_doc`, `v_dsh_ob_doc`, `v_dsh_po_approved`, `v_dsh_po_item`, `v_dsh_pr_pending`, `v_dsh_pv_paid`, `v_dsh_rv_done`, `v_dsh_sales_doc` … (+8)
- เขียนตาราง: `delete dsh_role_config`, `delete dsh_user_pref`, `insert dsh_role_config`, `insert dsh_user_pref`

## `WEB-INF/jsp/wfgui3/detailCancellationgui3.jsp`

- 30 บรรทัด

## `WEB-INF/jsp/wfgui3/detailFlowgui3.jsp`

- 661 บรรทัด
- อ่านตาราง: `usermenu`, `users`
- เรียกหน้าอื่น: `/control/index.jsp`, `/jsp/wfgui3/count_worklist_multiplegui3.jsp`, `/jsp/wfgui3/count_worklistgui3.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/detailMastergui3.jsp`

- 29 บรรทัด

## `WEB-INF/jsp/wfgui3/detailReportgui3.jsp`

- 30 บรรทัด

## `WEB-INF/jsp/wfgui3/detailTransactiongui3.jsp`

- 28 บรรทัด

## `WEB-INF/jsp/wfgui3/detailWorklistgui3.jsp`

- 758 บรรทัด · ตอบ JSON
- อ่านตาราง: `usermenu`, `users`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/control/index.jsp`, `/jsp/wfgui3/count_worklist_multiplegui3.jsp`, `/jsp/wfgui3/count_worklistgui3.jsp`, `/jsp/wfgui3/findurlwfgui3.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/findserialerror.jsp`

- 312 บรรทัด
- อ่านตาราง: `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `serialnumberserialnumber`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/findurlwf.jsp`

- 87 บรรทัด
- พารามิเตอร์: `bp_Name`
- อ่านตาราง: `wfworklist`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/wf/wf-confirm-action.jsp`

## `WEB-INF/jsp/wfgui3/findurlwfgui3.jsp`

- 100 บรรทัด
- พารามิเตอร์: `bp_Name`, `bdList`, `bypassSelectDoc`, `actionInitType`, `initFromTxNo`, `initFromTxType`
- อ่านตาราง: `wfworklist`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/jsp/wfgui3/wf-confirm-actiongui3.jsp`

## `WEB-INF/jsp/wfgui3/flow.jsp`

- 129 บรรทัด
- พารามิเตอร์: `bpName`, `flowID`, `showFlow`
- Facade: `BusinessProcessFacade`

## `WEB-INF/jsp/wfgui3/formcustomer.jsp`

- 123 บรรทัด
- Facade: `EmployeeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`

## `WEB-INF/jsp/wfgui3/getcaptionlangauge.jsp`

- 14 บรรทัด
- พารามิเตอร์: `captionlang`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`

## `WEB-INF/jsp/wfgui3/login-select-page.jsp`

- 11 บรรทัด

## `WEB-INF/jsp/wfgui3/logout.jsp`

- ชื่อ/หัวข้อ: LogOut · 120 บรรทัด
- พารามิเตอร์: `cHNext`, `loginmainpageformName`
- อ่านตาราง: `employeeemployee`, `users`
- เขียนตาราง: `insert wflogintracking`
- เรียกหน้าอื่น: `WEB-INF/jsp/cH-edition-entry-guard.jsp`, `/login/quick.jsp`, `/login/plus.jsp`, `plus.jsp`

## `WEB-INF/jsp/wfgui3/logout_pos.jsp`

- ชื่อ/หัวข้อ: LogOut · 105 บรรทัด
- พารามิเตอร์: `loginmainpageformName`, `loginfile`, `logoutfile`
- อ่านตาราง: `employeeemployee`, `users`
- เขียนตาราง: `insert wflogintracking`

## `WEB-INF/jsp/wfgui3/mainmenugui.jsp`

- 2507 บรรทัด · ตอบ JSON
- อ่านตาราง: `employeeemployee`, `usermenu`, `users`, `usersdetail_superuser`, `wfreleasemywork`
- เขียนตาราง: `insert wflogintracking`
- ฟังก์ชันที่เรียก: `SystemCoreFunction.getSystemParameter`, `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/version.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/version.jsp`, `logout.jsp`, `/control/index.jsp`, `/jsp/wfgui3/wf-login-initdata.jsp`, `/jsp/wfgui3/customizeinterface/util/check_client_version.jsp`, `/jsp/wfgui3/count_worklist_processdata.jsp`, `/jsp/wfgui3/customizeinterface/util/check_login_status.jsp`, `/jsp/wfgui3/customizeinterface/util/check_shutdown_server.jsp`, `/jsp/wfgui3/customizeinterface/util/check_loginmessage.jsp`, `dashboard.jsp`, `/jsp/wfgui3/attributeutilgui3.jsp`, `/myreport/filter_myreport.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp`, `customizeinterface/customize1/kpi/mainmenukpi.jsp`, `customizeinterface/customize1/kpi/mainmenukpi2.jsp`, `/jsp/wfgui3/report_filter.jsp`, `/jsp/wfgui3/report_list.jsp`, `/red/jsp/wfgui3/wf-list-approve-taskgui3.jsp` … (+5)
- URL ภายนอก: `https://help.acecloud.co.th/aceplus/`, `http://118.172.229.221:4202/acecloud/`, `https://help.acecloud.co.th:8083/help/standard/index.html`, `https://nioitservice.atlassian.net/servicedesk/customer/portals`, `http://192.168.24.167:8080/red/login/gui3.jsp`

## `WEB-INF/jsp/wfgui3/mainmenugui3.jsp`

- 5976 บรรทัด · ตอบ JSON
- พารามิเตอร์: `detailurl`
- อ่านตาราง: `employeeemployee`, `usermenu`, `users`, `usersdetail_superuser`, `wfreleasemywork`
- เขียนตาราง: `insert wflogintracking`
- ฟังก์ชันที่เรียก: `SystemCoreFunction.getSystemParameter`, `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/version.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/version.jsp`, `logout.jsp`, `/control/index.jsp`, `/login/quick.jsp`, `/login/plus.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/jsp/wfgui3/wf-login-initdata.jsp`, `/jsp/wfgui3/customizeinterface/util/check_client_version.jsp`, `/jsp/wfgui3/count_worklist_processdata.jsp`, `/jsp/wfgui3/customizeinterface/util/check_login_status.jsp`, `/jsp/wfgui3/customizeinterface/util/check_shutdown_server.jsp`, `/jsp/wfgui3/customizeinterface/util/check_loginmessage.jsp`, `dashboard_v2.jsp`, `mainmenuworkgui3.jsp`, `/jsp/wfgui3/mainmenuworkgui3.jsp`, `/jsp/wfgui3/attributeutilgui3.jsp`, `/myreport/filter_myreport.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp` … (+307)
- URL ภายนอก: `https://help.acecloud.co.th/aceplus/`, `http://118.172.229.221:4202/acecloud/`, `https://help.acecloud.co.th:8083/help/standard/index.html`, `https://nioitservice.atlassian.net/servicedesk/customer/portals`, `http://192.168.24.167:8080/red/login/gui3.jsp`

## `WEB-INF/jsp/wfgui3/mainmenuindexgui3.jsp`

- 5 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/mainmenugui3.jsp`

## `WEB-INF/jsp/wfgui3/mainmenuworkgui3.jsp`

- 83 บรรทัด
- พารามิเตอร์: `cHTarget`
- เรียกหน้าอื่น: `dashboard_v2.jsp`, `/jsp/wfgui3/dashboard_v2.jsp`, `/jsp/ctrl_page.jsp`, `/jsp/util/display/treeview/ctrl_main_working_tree.jsp`, `/jsp/scheme/share/ctrl/ctrl_main_working.jsp`, `/jsp/scheme/share/ctrl/ctrl_main.jsp`, `/jsp/scheme/share/ctrl/ctrl_menu.jsp`, `/jsp/util/display/seckey4script.jsp`, `/jsp/wfgui3/ctrl_load_datagui3.jsp`, `/jsp/util/display/ctl_generic_control.jsp`, `/jsp/wfgui3/menugroupgui3.jsp`, `/jsp/wfgui3/menuselectgui3.jsp`, `/jsp/wfgui3/menugui3.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/menugroupgui3.jsp`

- ชื่อ/หัวข้อ: left pane · 629 บรรทัด
- พารามิเตอร์: `s_position`, `caption`
- อ่านตาราง: `usermenu`, `users`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/control/index.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`, `/jsp/wfgui2/findurlwf.jsp`, `/jsp/wfgui2/menuworklistgui2.jsp`, `/jsp/wfgui3/menuworklistgui3.jsp`, `/jsp/wfgui3/count_worklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/menugui3.jsp`

- ชื่อ/หัวข้อ: Menu · 187 บรรทัด
- พารามิเตอร์: `menugroup`, `user_role`
- include: `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`

## `WEB-INF/jsp/wfgui3/menuselectgui3.jsp`

- 43 บรรทัด
- include: `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`

## `WEB-INF/jsp/wfgui3/menuworklistgui3-gui1.jsp`

- ชื่อ/หัวข้อ: WorkflowMenu · 1857 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `key3`, `keytype3`, `pageSize`, `pageNo`, `init_bpName`, `wfWorkListTemplate`, `searchkey`
- อ่านตาราง: `users`, `wfmonitoring`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`, `/jsp/wfgui3/flow.jsp`, `menuworklistgui2.jsp`, `/jsp/wf/showHistory.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `/jsp/wf/showUndo.jsp`, `/jsp/wfgui3/findurlwfgui3.jsp`, `wf-confirm-actiongui3.jsp`, `wf-confirm-action.jsp`, `set_acknowledge.jsp`, `showHistorySpecify-gui2.jsp`, `/jsp/wfgui3/showHistorySpecify-gui2.jsp`, `manager_report.jsp`, `user_report.jsp`

## `WEB-INF/jsp/wfgui3/menuworklistgui3.jsp`

- ชื่อ/หัวข้อ: WorkflowMenu · 1664 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `key3`, `keytype3`, `pageSize`, `pageNo`, `init_bpName`, `wfWorkListTemplate`, `searchkey`
- อ่านตาราง: `users`, `wfmonitoring`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`, `<%=`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wf/wf-verify-wfmonitoring.jsp`, `/WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`, `/jsp/wfgui3/flow.jsp`, `menuworklistgui2.jsp`, `/jsp/wf/showHistory.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `/jsp/wfgui3/findurlwfgui3.jsp`, `wf-confirm-actiongui3.jsp`, `wf-confirm-action.jsp`, `set_acknowledge.jsp`, `showHistorySpecify-gui2.jsp`, `/jsp/wfgui3/showHistorySpecify-gui2.jsp`, `manager_report.jsp`, `user_report.jsp`

## `WEB-INF/jsp/wfgui3/reminderprocess.jsp`

- 318 บรรทัด
- พารามิเตอร์: `reminderTxNo`, `reminderTxType`, `reminderAction`, `c_remind_date`, `c_remind_time`, `c_remind_hour`, `c_remind_min`, `c_subject`, `c_description`, `recipientCode`
- Facade: `ReminderFacade`, `QpFacade`, `QrFacade`, `OdFacade`, `WFControllerFacade`
- BP ที่อ้าง: `GEN_Reminder`, `CO_QP`, `CO_QR`
- เรียกหน้าอื่น: `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/report_filter.jsp`

- 893 บรรทัด
- เรียกหน้าอื่น: `login-gui3.jsp`, `filter_pr_listing.jsp`

## `WEB-INF/jsp/wfgui3/runserial.jsp`

- 696 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `wfpiwfdilink`
- เขียนตาราง: `update gigi`, `update grgr`
- Facade: `WFControllerFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `SerialNumberFunction.checkCreateSerial`, `SerialNumberFunction.checkMovementSerial`, `SerialNumberFunction.updateSerialnumber`, `SerialNumberFunction.undoSerialnumber`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/runserial_open.jsp`

- 1105 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `serialnumberconfigserialnumberconfig`, `wfpiwfdilink`
- Facade: `WFControllerFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `SerialNumberFunction.getSerialnumberConf`, `SerialNumberFunction.updateSerialnumberPosting`, `SerialNumberFunction.monthEndSerialnumber`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/save_to_draftgui3.jsp`

- 89 บรรทัด
- พารามิเตอร์: `docType`
- Facade: `WFControllerFacade`
- เรียกหน้าอื่น: `save_to_draft.jsp`

## `WEB-INF/jsp/wfgui3/savenewlangauge.jsp`

- 35 บรรทัด
- พารามิเตอร์: `newlang`
- เขียนตาราง: `update users`

## `WEB-INF/jsp/wfgui3/savenewpassword.jsp`

- 62 บรรทัด
- พารามิเตอร์: `newpassword`
- เขียนตาราง: `update users`

## `WEB-INF/jsp/wfgui3/shortcut.jsp`

- 82 บรรทัด
- อ่านตาราง: `users`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/myreport/filter_myreport.jsp`

## `WEB-INF/jsp/wfgui3/showHistorySpecifygui3.jsp`

- 271 บรรทัด
- พารามิเตอร์: `piid`
- อ่านตาราง: `wfdi`
- include: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/wfgui3/test1.jsp`

- ชื่อ/หัวข้อ: left pane · 536 บรรทัด
- พารามิเตอร์: `s_position`, `caption`
- อ่านตาราง: `usermenu`, `users`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/control/index.jsp`, `/jsp/wfgui2/menuworklistgui2.jsp`, `/jsp/wfgui2/findurlwf.jsp`, `/jsp/wfgui3/count_worklistgui3.jsp`

## `WEB-INF/jsp/wfgui3/test2.jsp`

- 16 บรรทัด
- เรียกหน้าอื่น: `detailFlowgui3.jsp`

## `WEB-INF/jsp/wfgui3/test3.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/wfgui3/test_checkstock.jsp`

- 76 บรรทัด
- พารามิเตอร์: `material`
- อ่านตาราง: `materialmaterial`, `poststockpoststockmovement`, `poststockpoststocksummary`, `storagelocationstoragelocation`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/testobject.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/wfgui3/topgui3.jsp`

- 79 บรรทัด

## `WEB-INF/jsp/wfgui3/update_cost_STXbymaterial.jsp`

- 194 บรรทัด
- พารามิเตอร์: `action_form`, `from_date`, `doctype`, `refTxNoList`
- อ่านตาราง: `macostcompanymacostcompanysummary`, `poststockcompanypoststockcompanysummary`
- Facade: `WFUtilityFacade`, `SalestaxinvoiceFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.191:8080/red/jsp/wfgui3/util/update_cost_STXbymaterial.jsp`

## `WEB-INF/jsp/wfgui3/update_cost_transaction.jsp`

- 404 บรรทัด
- พารามิเตอร์: `action_form`, `from_date`, `to_date`, `doctype`
- อ่านตาราง: `arar`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`, `pricechangepricechange`, `salestaxinvoicesalestaxinvoice`, `transferstocktransferstock`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/update_macost.jsp`

- 285 บรรทัด
- พารามิเตอร์: `action_form`, `processyear`, `processmonth`, `stockstatus`, `count_idx`, `matid_`, `stockstatus_`, `dr_`, `cr_`
- อ่านตาราง: `gigi`, `macostcompanymacostcompanysummary`, `materialmaterial`, `poststockcompanypoststockcompanysummary`, `standardcoststandardcost`
- เขียนตาราง: `insert wfupdatecostlog`, `update macostcompanymacostcompanysummary`
- Facade: `WFUtilityFacade`, `MacostcompanyFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/update_serial_by_txno.jsp`

- 401 บรรทัด
- อ่านตาราง: `businesspartnerbusinesspartner`, `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `wfpiwfdilink`
- เขียนตาราง: `update gigi`, `update grgr`
- Facade: `WFControllerFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `SerialNumberFunction.checkCreateSerial`, `SerialNumberFunction.checkMovementSerial`, `SerialNumberFunction.updateSerialnumber`, `SerialNumberFunction.undoSerialnumber`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/updatetermcon.jsp`

- 95 บรรทัด
- พารามิเตอร์: `agreementCode`
- เขียนตาราง: `update users`
- Facade: `UseragreementregisterFacade`

## `WEB-INF/jsp/wfgui3/version.jsp`

- 139 บรรทัด · ตอบ JSON

## `WEB-INF/jsp/wfgui3/wf-bpi-mgui3.jsp`

- 24 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `pi_ID`
- เรียกหน้าอื่น: `/jsp/wfgui3/wf_successPagegui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-cancel-description-docgui3.jsp`

- 63 บรรทัด
- พารามิเตอร์: `TxNo`, `TxType`, `CancelDesc`
- อ่านตาราง: `pos_obpay_report`
- เขียนตาราง: `delete pos_obpay_report`, `insert wfcanceldescription`
- include: `/reporttemplate/report-tools.jsp`
- เรียกหน้าอื่น: `/reporttemplate/report-tools.jsp`

## `WEB-INF/jsp/wfgui3/wf-cancel-docgui3.jsp`

- 58 บรรทัด
- พารามิเตอร์: `pi_ID`, `refTxNo`, `refTxType`, `state`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/wf-confirm-action_unlockgui3.jsp`

- 45 บรรทัด
- พารามิเตอร์: `wfPiid`, `flowID`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui3/wf-confirm-actiongui3-check.jsp`

- 228 บรรทัด
- พารามิเตอร์: `actionURL`, `wfActionType`, `wfActionName`, `pi_ID`, `flowID`, `actionPage`, `bp_Name`, `useViewConfirmPage`, `actionInitType`, `initFromTxNo`, `initFromTxType`, `txType`, `txNo`
- Facade: `WFControllerFacade`
- BP ที่อ้าง: `GEN_SD_002_Outbound`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/wfgui3/wf-confirm-actiongui3.jsp`

- ชื่อ/หัวข้อ: Customize · 350 บรรทัด
- พารามิเตอร์: `bypassSelectDoc`, `actionURL`, `wfActionType`, `wfActionName`, `aPiid`, `flowID`, `actionPage`, `bp_Name`, `useViewConfirmPage`, `actionInitType`, `initFromTxNo`, `initFromTxType`, `txType`, `txNo`
- Facade: `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `wf-errorflow.jsp`, `/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`, `wf-popupgui3.jsp`, `/jsp/wfgui3/wf-moreinfo-confirm-mgui3.jsp`, `/jsp/wfgui3/confirm/confirm-view-gui3.jsp`, `/red/jsp/wfgui3/wf-confirm-actiongui3-check.jsp`

## `WEB-INF/jsp/wfgui3/wf-confirm-undo-pos.jsp`

- 252 บรรทัด
- พารามิเตอร์: `bpname`, `piid`, `flowid`, `txtype`, `txno`, `state`, `action`, `flowdescription`, `callFromMyWork`
- อ่านตาราง: `wfdi`
- Facade: `WFControllerFacade`
- เรียกหน้าอื่น: `/jsp/wfgui3/wf-confirm-undo.jsp`

## `WEB-INF/jsp/wfgui3/wf-confirm-undo.jsp`

- 453 บรรทัด
- พารามิเตอร์: `bpname`, `piid`, `flowid`, `txtype`, `txno`, `state`, `action`, `flowdescription`, `callFromMyWork`, `checkCancel`, `cancel_desc`
- อ่านตาราง: `wfdi`, `wfpi`
- Facade: `DocumentTypeFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `-controller.jsp`

## `WEB-INF/jsp/wfgui3/wf-createdoc-listgui3.jsp`

- 148 บรรทัด
- พารามิเตอร์: `requestName`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/wf-createfrom-draftgui3.jsp`

- 110 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `main_txtype`, `draft_txtype`, `draft_txno`
- Facade: `WFControllerFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/generic/maincontroller.jsp`

## `WEB-INF/jsp/wfgui3/wf-docprint-listgui3.jsp`

- 187 บรรทัด
- พารามิเตอร์: `txNo`, `txType`, `status`
- อ่านตาราง: `wfdi`, `wfmanageprintform`, `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/wfgui3/wf-docworklist-bt-listgui3.jsp`

- ชื่อ/หัวข้อ: พิมพ์ · 244 บรรทัด
- พารามิเตอร์: `txType`, `txNo`, `status`
- อ่านตาราง: `wfdi`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `wf-docworklist-listgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-docworklist-listgui3.jsp`

- 134 บรรทัด
- พารามิเตอร์: `txType`, `txNo`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/wf-doperform-handlergui3.jsp`

- 42 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`
- เรียกหน้าอื่น: `/jsp/wfgui3/wf_successPagegui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-dorequest-handlergui3.jsp`

- 4 บรรทัด
- include: `/WEB-INF/jsp/generic/maincontroller.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/generic/maincontroller.jsp`

## `WEB-INF/jsp/wfgui3/wf-draft-listgui3.jsp`

- 106 บรรทัด
- พารามิเตอร์: `requestName`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/wfgui3/wf-iscando-action.jsp`

- 62 บรรทัด
- พารามิเตอร์: `txType`, `txNo`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui3/wf-ismatch-wfbusiness-processkey.jsp`

- 31 บรรทัด
- พารามิเตอร์: `checkBeforeSaveWFBusinessProcessKey`

## `WEB-INF/jsp/wfgui3/wf-list-approve-taskgui3-mail.jsp`

- ชื่อ/หัวข้อ: Approve Page · 745 บรรทัด
- พารามิเตอร์: `myWorkType`, `myWorkID`, `myWorkDisplayName`, `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `key3`, `keytype3`, `pageSize`, `pageNo`, `searchkeyjobtype`, `listType`, `searchkeyv3`, `searchkeysubject`, `searchkey`, `approveKey`, `createTime`, `txType`, `txNo`
- อ่านตาราง: `wfworklist`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/wfgui3/wf-list-approve-theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/wfgui3/wf-list-approve-theme.jsp`, `wf-list-approve-tackgui3-mail.jsp`, `/jsp/util/approval/approve/approve-view.jsp`, `/jsp/wfgui3/approve/approve-view-gui3.jsp`, `wf-popupgui3.jsp`, `wf-viewhistory-actiongui3.jsp`, `wf-confirm-actiongui3.jsp`, `wf-list-approve-taskgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-list-approve-taskgui3.jsp`

- ชื่อ/หัวข้อ: Approve Page · 745 บรรทัด
- พารามิเตอร์: `action`, `facadeName`, `actionsearch`, `key1`, `keytype1`, `key2`, `keytype2`, `key3`, `keytype3`, `pageSize`, `pageNo`, `searchkeyjobtype`, `listType`, `myWorkDisplayName`, `searchkey`, `myWorkID`, `approveKey`, `createTime`, `txType`, `txNo`
- อ่านตาราง: `wfworklist`
- Facade: `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/wfgui3/wf-list-approve-theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/wfgui3/wf-list-approve-theme.jsp`, `/jsp/util/approval/approve/approve-view.jsp`, `/jsp/wfgui3/approve/approve-view-gui3.jsp`, `wf-popupgui3.jsp`, `wf-confirm-actiongui3.jsp`, `wf-viewhistory-actiongui3.jsp`, `wf-list-approve-taskgui3-mail.jsp`

## `WEB-INF/jsp/wfgui3/wf-list-approve-theme.jsp`

- 276 บรรทัด
- เรียกหน้าอื่น: `wf-list-approve-taskgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-login-initdata.jsp`

- 474 บรรทัด
- พารามิเตอร์: `actiontype`
- อ่านตาราง: `employeeemployee`, `employeeemployeesubpositionitem`, `position`, `purchasegrouppurchasegroup`, `salepersonsaleperson`, `salepersonsalepersonsalegroupitem`, `temp_empcode_branch`, `temp_empcode_outlet`, `temp_empcode_storage`, `temp_username_branch`, `temp_username_outlet`, `temp_username_position`, `temp_username_purchasegroup`, `temp_username_saleperson`, `temp_username_storagelocation`, `users`, `usersdetail`
- เขียนตาราง: `delete temp_empcode_branch`, `delete temp_empcode_outlet`, `delete temp_empcode_storage`, `delete temp_username_branch`, `delete temp_username_outlet`, `delete temp_username_position`, `delete temp_username_purchasegroup`, `delete temp_username_saleperson`, `delete temp_username_storagelocation`, `insert temp_empcode_branch`, `insert temp_empcode_outlet`, `insert temp_empcode_storage`, `insert temp_username_branch`, `insert temp_username_outlet`, `insert temp_username_position`, `insert temp_username_purchasegroup`, `insert temp_username_saleperson`, `insert temp_username_storagelocation`

## `WEB-INF/jsp/wfgui3/wf-moreinfo-checkall.jsp`

- 91 บรรทัด
- พารามิเตอร์: `doctype`, `movementtype_forcheck`, `movementtype_choose`, `type_to`, `typecheck`
- อ่านตาราง: `movementtyperulemovementtyperule`
- Facade: `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/wf-moreinfo-clear-cache.jsp`

- 9 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfo-confirm-mgui3.jsp`

- 869 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`, `DocumentTypeFacade`, `OutbounddeliveryFacade`
- BP ที่อ้าง: `GEN_SD_002_Outbound`, `GEN_MM_002_GI`, `GEN_MM_003_AdjustStock`, `GEN_MM_006_TransferStock`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/red/WEB-INF/jsp/ob/ob/ob/ob-controller.jsp`, `-controller.jsp`, `/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`, `/jsp/wfgui3/customizeinterface/util/wf-confirm-checkroles_authen.jsp`, `/jsp/wfgui3/customizeinterface/util/wf-checkcondition.jsp`, `wf-popupgui3.jsp`, `/jsp/wfgui3/wf-confirm-actiongui3-check.jsp`, `/jsp/util/display/user_inputerror_message_customize_info.jsp`, `/jsp/util/display/user_inputerror_message_info.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfo-lock.jsp`

- 112 บรรทัด
- เรียกหน้าอื่น: `wf-moreinfo-unlock.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfo-unlock.jsp`

- 304 บรรทัด
- พารามิเตอร์: `unlockType`, `p_unlock_user_name`, `p_unlock_password`
- อ่านตาราง: `users`, `wfdi`

## `WEB-INF/jsp/wfgui3/wf-moreinfobypass-selectdoc-mgui3.jsp`

- 72 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `initFromTxNo`, `initFromTxType`, `actionInitType`
- include: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`

- 2122 บรรทัด
- พารามิเตอร์: `find_field_`, `find_field_item_`, `paymenttype`, `bp_Name`, `pi_ID`, `bp_FlowID`, `___return`
- อ่านตาราง: `wfmoreinfocondition`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`, `BusinessProcessFacade`, `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getJavaIF`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`
- เรียกหน้าอื่น: `wf-moreinfoselectsource-mgui3.jsp`
- URL ภายนอก: `http://192.168.24.200:8080/red/jsp/wfgui3/wf-moreinfothisdoc-mgui3.jsp?bp_Name=Purchase_Sinv&pi_ID=1012259&bp_FlowID=7&initFromTxNo=Sinv501:1407-0003`

## `WEB-INF/jsp/wfgui3/wf-moreinfomultisource-mgui3-clear-cache.jsp`

- 9 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`

- 2101 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `firstLoad`, `action`, `itemName`, `next`, `load_iframe_selectsource`, `di_limit_perpage`, `pageNumber`, `_pageNo`, `searchKey1`, `searchKey2`, `reportCode`, `reportName`, `parameterList`, `page`, `bypassSelectDoc`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- BP ที่อ้าง: `CLT_003_TSO`, `CLT_013_STX_PRINT`, `CLT_016_AR1_PRINT`, `CLT_017_AR2_PRINT`, `CLT_018_AR3_PRINT`, `CLT_019_AP1_PRINT`, `CLT_020_AP2_PRINT`, `CLT_021_AP3_PRINT`, `CLT_022_RV_PRINT`, `CLT_023_PV_PRINT`, `CLT_024_WHT_PRINT`, `CLT_006_AR_TO_STX`, `CLT_007_IB_TO_PRC`, `CLT_012_OB_TO_AR4_CREATE`, `CLT_011_OB5_TO_AR5_CREATE`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/reportdefault/date-function.js`, `<%=reportTemplatePath+`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/report_parameter.jsp`, `wf-moreinfo-lock.jsp`, `/form/tso/tso_print_list.jsp`, `/form/salestaxinvoice/stx_list_print/stx_print_list.jsp`, `/jsp/wfgui3/wf-moreinfoselectsource-mgui3.jsp`, `/jsp/wfgui3/wf-moreinfoselected-check.jsp`, `/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`, `/jsp/wfgui3/wf_UpdateWFDIData.jsp`, `/jsp/wfgui3/wf_UpdateWFDIDataMore.jsp`, `wf-moreinfoselectsource-mgui3.jsp`, `wf-confirm-action.jsp`, `/jsp/wfgui3/wf-sort-moreinfo.jsp`

## `WEB-INF/jsp/wfgui3/wf-moreinfoselected-check.jsp`

- 253 บรรทัด
- พารามิเตอร์: `txno`, `bp_flowID`, `txtype`, `bp_name`, `mode`
- อ่านตาราง: `wfdi`, `wfmoreinfoselected`, `wfmoreinfoselected_conf`, `wfmoreinfoselected_mass`
- เขียนตาราง: `delete wfmoreinfoselected`, `delete wfmoreinfoselected_mass`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/wfgui3/wf-moreinfoselectsource-mgui3.jsp`

- 3273 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `bp_FlowID`, `user_Info`, `firstLoad`, `action`, `itemName`, `next`, `di_limit_perpage`, `pageNumber`, `_pageNo`, `selectPageNo`, `searchKey1`, `searchKey2`, `moreinfoAction`, `page`, `parameterList`, `totype`, `fromtxtype`, `fromtxno`, `find_field_`, `find_field_item_`
- Facade: `BusinessProcessFacade`, `WFControllerFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/reportdefault/date-function.js`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `wf-moreinfomultisource-mgui3.jsp`, `/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`, `/jsp/wfgui3/wf-clearsession-wfbusinessprocesskeygui3.jsp`, `/jsp/wfgui3/wf_UpdateWFDIData.jsp`, `/jsp/wfgui3/wf_UpdateWFDIDataMore.jsp`, `wf-confirm-action.jsp`, `/jsp/util/display/user_inputerror_message_moreinfo_info.jsp`, `/jsp/wfgui3/wf-moreinfo-checkall.jsp`, `/jsp/wfgui3/wf-sort-moreinfo.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/wfgui3/wf-popupgui3.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 38 บรรทัด
- พารามิเตอร์: `url`, `infoActionTxNo`, `infoActionBPName`, `isEdit`
- เรียกหน้าอื่น: `/red/jsp/ctrl_page.jsp`, `/red/jsp/util/display/treeview/ctrl_main_working_tree.jsp`, `/jsp/scheme/share/ctrl/ctrl_main_working.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_main.jsp`, `/red/jsp/scheme/share/ctrl/ctrl_menu.jsp`, `/jsp/util/display/seckey4script.jsp`, `/jsp/util/display/ctl_generic_control.jsp`

## `WEB-INF/jsp/wfgui3/wf-processdata-link.jsp`

- 43 บรรทัด
- เรียกหน้าอื่น: `count_worklist_processdata.jsp`, `customizeinterface/customize1/kpi/processdata/workchartprocessdata1.jsp`, `customizeinterface/customize1/kpi/processdata/kpiprocessdata1.jsp`, `/jsp/wfgui3/admin/monitorsystem/mainpage.jsp`

## `WEB-INF/jsp/wfgui3/wf-success-approvegui3.jsp`

- ชื่อ/หัวข้อ: Success Approve · 150 บรรทัด
- พารามิเตอร์: `docTxNoList`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/user_error_message_info.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf_successPagegui3.jsp`, `/jsp/wfgui3/wf-list-approve-taskgui3.jsp`, `/jsp/wfgui3/wf-list-approve-taskgui3-mail.jsp`, `/WEB-INF/jsp/util/display/user_error_message_info.jsp`

## `WEB-INF/jsp/wfgui3/wf-verify-approvegui3.jsp`

- ชื่อ/หัวข้อ: WorkFlow Verify Approve · 81 บรรทัด
- Facade: `WFControllerFacade`, `ApproveFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `wf-verify-approve-gui3.jsp`, `/jsp/wfgui3/wf-success-approvegui3.jsp`

## `WEB-INF/jsp/wfgui3/wf-view-autoworklistgui3.jsp`

- 139 บรรทัด
- พารามิเตอร์: `key1`, `keytype1`, `key2`, `keytype2`, `pageSize`, `pageNo`
- Facade: `WFControllerFacade`
- เรียกหน้าอื่น: `wf-worklist-auto.jsp`

## `WEB-INF/jsp/wfgui3/wf-viewhistory-actiongui3.jsp`

- ชื่อ/หัวข้อ: Customize · 184 บรรทัด
- พารามิเตอร์: `actionURL`, `myWorkType`, `wfActionType`, `wfActionName`, `aPiid`, `flowID`, `actionPage`, `bp_Name`, `useViewConfirmPage`, `txType`, `txNo`
- Facade: `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `wf-confirm-actiongui3.jsp`, `/jsp/wfgui3/wf-moreinfomultisource-mgui3.jsp`, `wf-popupgui3.jsp`, `/jsp/wfgui3/wf-moreinfo-confirm-mgui3.jsp`, `/jsp/wfgui3/confirm/confirm-view-gui3.jsp`

## `WEB-INF/jsp/wfgui3/wf_successPagegui3.jsp`

- 899 บรรทัด
- พารามิเตอร์: `bp_Name`, `pi_ID`, `user_Info`, `successFormat`, `paraInfo`
- Facade: `WFControllerFacade`, `BusinessProcessFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf_success_modal_trigger.jsp`, `/WEB-INF/jsp/util/display/user_error_message_info.jsp`, `<%=customizeInterface%>`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf_success_modal_trigger.jsp`, `/jsp/wf/wf-bpi-v.jsp`, `/jsp/wf/wf-moreinfo-m.jsp`, `/jsp/wf/wf-init-from-select-bp.jsp`, `/jsp/wf/wf-verify-approve.jsp`, `-controller.jsp`, `wf-confirm-action.jsp`, `wf-confirm-actiongui3.jsp`, `showHistorySpecifygui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `wf_successPage.jsp`, `/jsp/wfgui3/wf-list-approve-taskgui3-mail.jsp`, `/WEB-INF/jsp/util/display/user_error_message_info.jsp`

## `WEB-INF/jsp/wfgui3/wf_success_modal_trigger.jsp`

- 449 บรรทัด
- พารามิเตอร์: `bp_Name`, `paraInfo`
- เรียกหน้าอื่น: `-controller.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/findurlwfgui3.jsp`

## `WEB-INF/jsp/wfgui3/x.jsp`

- 74 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/calendar.jsp`

## `WEB-INF/jsp/wfgui3/y.jsp`

- 398 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `pm_Calendar_detail.jsp`
- URL ภายนอก: `http://www.fontsquirrel.com`

