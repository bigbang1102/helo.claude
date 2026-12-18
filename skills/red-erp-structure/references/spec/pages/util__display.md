# หน้า JSP: `util/display`

116 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/util/display/BPDataAcces.jsp`

- 201 บรรทัด
- Facade: `WorkFlowSecurityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/util/display/EBAFromProperties.jsp`

- 137 บรรทัด
- พารามิเตอร์: `valueComboTotal`, `displayKey`, `row`, `col`, `nameKey`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/format.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/format.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/util/display/EBAGrid.jsp`

- 2784 บรรทัด
- พารามิเตอร์: `requestName`, `facadename`, `orderNo`, `pageNo`, `itemNo`, `action`, `txType`
- อ่านตาราง: `wfdisplay_displayattributebdconf`, `wfdisplayitemdisplaytab`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/eba/EBA.jsp`, `/jsp/eba/lookup_autocomplete.jsp`, `/jsp/util/display/EBAFromProperties.jsp`, `/jsp/util/display/lookup.jsp`, `/jsp/eba/savehandler.jsp`, `/jsp/eba/gethandler.jsp`, `displayFunction.jsp`
- URL ภายนอก: `https://...:52333`

## `WEB-INF/jsp/util/display/EBAGrid_before_nitobi.jsp`

- 1591 บรรทัด
- พารามิเตอร์: `requestName`, `facadename`, `orderNo`, `pageNo`, `itemNo`, `action`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `checkall.js`, `displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/eba/EBA.jsp`, `/jsp/util/display/EBAFromProperties.jsp`, `/jsp/util/display/lookup.jsp`, `/jsp/eba/lookup.jsp`, `/jsp/util/display/holiday.jsp`, `/jsp/eba/savehandler.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/ThinletGrid.jsp`

- 403 บรรทัด
- include: `checkall.js`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/thinlet/callCenterThinlet.jsp`, `/jsp/thinlet/loadCombo.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/alertConstrain.jsp`

- ชื่อ/หัวข้อ: Customize · 124 บรรทัด
- พารามิเตอร์: `txt`

## `WEB-INF/jsp/util/display/alertIsRequire.jsp`

- ชื่อ/หัวข้อ: Customize · 94 บรรทัด
- พารามิเตอร์: `txt`

## `WEB-INF/jsp/util/display/alertSavePage.jsp`

- ชื่อ/หัวข้อ: Customize · 78 บรรทัด

## `WEB-INF/jsp/util/display/alertUndo.jsp`

- ชื่อ/หัวข้อ: Customize · 78 บรรทัด

## `WEB-INF/jsp/util/display/autotest.jsp`

- 733 บรรทัด
- พารามิเตอร์: `numArr`, `fieldname`, `rowactive`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `lookup.jsp`

## `WEB-INF/jsp/util/display/barchart.jsp`

- 150 บรรทัด
- พารามิเตอร์: `title`, `id`, `xlabel`, `ylabel`, `gradient`, `showlegend `, `showlegend`, `width`, `height`, `facadeName`, `action`
- Facade: `CurrencyExchangeFacade`
- include: `chartFunction.jsp`
- เรียกหน้าอื่น: `chartFunction.jsp`

## `WEB-INF/jsp/util/display/basket.jsp`

- 163 บรรทัด
- พารามิเตอร์: `action`, `requestName`, `vcs`, `pageNo`, `key`, `count`, `item`

## `WEB-INF/jsp/util/display/chartFunction.jsp`

- 979 บรรทัด
- Facade: `StorageFacade`, `WarehouseFacade`

## `WEB-INF/jsp/util/display/check.jsp`

- 1564 บรรทัด
- พารามิเตอร์: `bp_dataAccessName`, `isRestorePage`, `requestName`, `fromSuccessPage`, `action`, `subAction`, `pageNo`, `key`, `value`, `field`, `selectfildname`, `oCount`, `oProperty`, `oAscDesc`, `oAscDesc0`, `oProperty0`, `pathinfo`, `divTarget`, `sum_findNum`, `find_num_`, `find_field_`, `callFromType`, `sum_filterNum`, `filter_num_`, `filter_field_`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `display_displaymain.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displaymain.jsp`, `/jsp/displaymain.jsp`, `/jsp/util/display/displamain.jsp`, `/jsp/generic/maincontroller.jsp`, `/jsp/util/display/displaycancel2.jsp`, `/jsp/util/display/gotoPage.jsp`, `displayFunction.jsp`, `/jsp/wfgui3/wf-docworklist-listgui3.jsp`, `/jsp/wfgui3/wf-confirm-actiongui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/util/display/clearTabCache.jsp`

- ชื่อ/หัวข้อ: Clear Tab Cache · 55 บรรทัด

## `WEB-INF/jsp/util/display/controlpath.jsp`

- 287 บรรทัด

## `WEB-INF/jsp/util/display/createfilter.jsp`

- 267 บรรทัด
- พารามิเตอร์: `action`, `subAction`, `pageNo`, `key`, `value`, `field`
- include: `displayFunction.jsp`
- เรียกหน้าอื่น: `/jsp/util/display/gotoPage.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/ctl_generic_control.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 86 บรรทัด

## `WEB-INF/jsp/util/display/customCacheVersion.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `header_master.jsp`

## `WEB-INF/jsp/util/display/display1level.jsp`

- 267 บรรทัด
- include: `checkall.js`, `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/display2level.jsp`

- 408 บรรทัด
- include: `checkall.js`, `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displayConfigGencode.jsp`

- 120 บรรทัด
- พารามิเตอร์: `mastername`, `addon`, `namegen`
- อ่านตาราง: `redconfigautorunmastercode`, `users`
- Facade: `WFControllerFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `AAFunction.getAutoGenerateCode`
- เรียกหน้าอื่น: `displayMultilanguage.jsp`

## `WEB-INF/jsp/util/display/displayFunction.jsp`

- 2218 บรรทัด
- พารามิเตอร์: `sum_findNum`, `st_fieldList`, `find_field_`, `find_value_`, `pageNo`
- อ่านตาราง: `pos_wfdisplaymap`, `wfdisplayfieldattribute`, `wfdisplayitemcategory`, `wfdisplayitemmode`, `wfdisplayitemsubtab`, `wfdisplaymap`, `wfreferencesvcfilter`, `wfreferencesvcfilterexpression`
- Facade: `StorageFacade`, `WarehouseFacade`, `CoupontypeFacade`, `DocumentTypeFacade`, `WFUtilityFacade`

## `WEB-INF/jsp/util/display/displayGotoPage.jsp`

- 127 บรรทัด
- พารามิเตอร์: `requestName`, `bp_dataAccessName`, `key`, `pageNo`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displayGotoPage_master.jsp`

- 145 บรรทัด
- พารามิเตอร์: `key`, `pageNo`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/displayMaster.jsp`

- 4044 บรรทัด
- พารามิเตอร์: `callPage`, `action`, `txNo`, `facadename`, `orderNo`, `pageNo`, `requestName`, `displayType`, `bp_FlowID`, `bp_Name`
- อ่านตาราง: `redconfigautorunmastercode`, `wfdisplay_displayattributebdconf`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/piechart.jsp`, `/WEB-INF/jsp/util/display/vbarchart.jsp`, `displayFunction.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/util/display/lookup.jsp`
- URL ภายนอก: `http://www.macromedia.com/go/getflashplayer`

## `WEB-INF/jsp/util/display/displayMaster2.jsp`

- 1838 บรรทัด
- พารามิเตอร์: `callPage`, `action`, `txNo`, `displayType`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `displayFunction.jsp`, `DisplayMaster.jsp`, `/WEB-INF/jsp/util/display/piechart.jsp`, `/WEB-INF/jsp/util/display/vbarchart.jsp`, `/jsp/util/display/lookup.jsp`
- URL ภายนอก: `http://www.macromedia.com/go/getflashplayer`

## `WEB-INF/jsp/util/display/displayMasterNew.jsp`

- 2925 บรรทัด
- พารามิเตอร์: `callPage`, `action`, `txNo`, `facadename`, `orderNo`, `pageNo`, `displayType`, `requestName`, `bp_Name`, `bp_FlowID`, `pi_ID`
- อ่านตาราง: `redconfigautorunmastercode`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `displayMaster.jsp`, `/WEB-INF/jsp/util/display/piechart.jsp`, `/WEB-INF/jsp/util/display/vbarchart.jsp`, `displayFunction.jsp`, `.displayMaster.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/util/display/lookup.jsp`, `/jsp/util/display/displayMaster.jsp`, `displayMultilanguage.jsp`
- URL ภายนอก: `http://www.macromedia.com/go/getflashplayer`

## `WEB-INF/jsp/util/display/displayMultilanguage.jsp`

- 956 บรรทัด
- พารามิเตอร์: `txType`, `clearTabCache`, `requestName`
- อ่านตาราง: `users`, `wfdisplay_displaymasterconf`, `wfdisplay_displayoptionconf`, `wfdisplay_displaytabconf`, `wfdisplaymultilang`
- Facade: `WFUtilityFacade`, `DocumentTypeFacade`

## `WEB-INF/jsp/util/display/displayMultilanguageTest.jsp`

- 156 บรรทัด
- อ่านตาราง: `users`, `wfdisplaymultilang`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `displayMultilanguage.jsp`

## `WEB-INF/jsp/util/display/displaySysparameter.jsp`

- 53 บรรทัด

## `WEB-INF/jsp/util/display/displayTxPath.jsp`

- ชื่อ/หัวข้อ: ข้อมูลเอกสารที่เกี่ยวข้อง · 473 บรรทัด
- พารามิเตอร์: `txType`, `txNo`
- อ่านตาราง: `wfdocumenttypeinfodetail`, `wfdocumenttypereference`, `wfdocumenttyperule`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `-controller.jsp`

## `WEB-INF/jsp/util/display/displaycancel.jsp`

- 394 บรรทัด
- พารามิเตอร์: `callPage`, `action`, `count`, `vcs`, `vcskey`, `item`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displaycancel2.jsp`

- 272 บรรทัด
- พารามิเตอร์: `action`, `requestName`, `subAction`, `urlAction`, `callPage`, `count`, `vcs`, `vcskey`, `item`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/jsp/saveerror.jsp`, `/jsp/util/display/displaycancel2action.jsp`

## `WEB-INF/jsp/util/display/displaycancel2action.jsp`

- ชื่อ/หัวข้อ: Master_success · 120 บรรทัด
- พารามิเตอร์: `bp_dataAccessName`, `actionType`, `urlAction`, `item0`, `facadeName`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/red/jsp/saveerror.jsp`

## `WEB-INF/jsp/util/display/displaycancel_dataaccess.jsp`

- 290 บรรทัด
- พารามิเตอร์: `action`, `count`, `vcs`, `vcskey`, `item`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/red/jsp/material/material/material/material-controller.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displaycancelsub.jsp`

- 168 บรรทัด
- พารามิเตอร์: `action`, `count`, `vcs`, `vcskey`, `key`, `code`, `item`
- include: `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displayconfirmitem.jsp`

- 195 บรรทัด
- พารามิเตอร์: `item`
- include: `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displaymain.jsp`

- 1880 บรรทัด
- พารามิเตอร์: `bp_dataAccessName`, `isRestorePage`, `requestName`, `fromSuccessPage`, `action`, `subAction`, `pageNo`, `key`, `value`, `field`, `selectfildname`, `oCount`, `oProperty`, `oAscDesc`, `oAscDesc0`, `oProperty0`, `pathinfo`, `divTarget`, `sum_findNum`, `find_num_`, `find_field_`, `callFromType`, `sum_filterNum`, `filter_num_`, `filter_field_`
- อ่านตาราง: `wfdisplay_displaymainconf`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `display_displaymain.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `/jsp/util/display/displamain.jsp`, `/jsp/generic/maincontroller.jsp`, `displayMain.jsp`, `/jsp/util/display/displaycancel2.jsp`, `/jsp/util/display/gotoPage.jsp`, `displayFunction.jsp`, `/jsp/wfgui3/wf-docworklist-listgui3.jsp`, `/jsp/wfgui3/wf-confirm-actiongui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

## `WEB-INF/jsp/util/display/displaymore.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/util/display/displayprint.jsp`

- 3 บรรทัด

## `WEB-INF/jsp/util/display/displayscript.jsp`

- 111 บรรทัด
- พารามิเตอร์: `action`, `txNo`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/displaysearch.jsp`

- 305 บรรทัด
- พารามิเตอร์: `requestName`, `callPage`, `action`, `bp_dataAccessName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displaysort.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/util/display/displayspace.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/util/display/displaysubmain.jsp`

- 200 บรรทัด
- พารามิเตอร์: `action`, `pageNo`, `key`, `code`
- include: `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/displaytree.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/util/display/downloadImgLink.jsp`

- 104 บรรทัด
- พารามิเตอร์: `downloadpath`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `downloadfile.jsp`

## `WEB-INF/jsp/util/display/downloadPage.jsp`

- ชื่อ/หัวข้อ: Download File · 72 บรรทัด
- พารามิเตอร์: `fliedownload`
- เรียกหน้าอื่น: `delfile.jsp`

## `WEB-INF/jsp/util/display/downloadViewPage.jsp`

- ชื่อ/หัวข้อ: View Download Page · 43 บรรทัด
- พารามิเตอร์: `fliedownload`

## `WEB-INF/jsp/util/display/ebaUpdateUpload.jsp`

- 106 บรรทัด
- พารามิเตอร์: `filenamelist`, `requestName`, `attachfile`, `txNo`, `detailOrderNo`
- อ่านตาราง: `employeeemployee`

## `WEB-INF/jsp/util/display/failure.jsp`

- ชื่อ/หัวข้อ: Error · 71 บรรทัด
- พารามิเตอร์: `count`, `info`, `field`, `type`

## `WEB-INF/jsp/util/display/find.jsp`

- 584 บรรทัด
- พารามิเตอร์: `bp_dataAccessName`, `isRestorePage`, `action`, `subAction`, `pageNo`, `key`, `value`, `field`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displaymain.jsp`, `...province-controller.jsp`, `-controller.jsp`

## `WEB-INF/jsp/util/display/find_master.jsp`

- 164 บรรทัด
- พารามิเตอร์: `action`, `subAction`, `pageNo`, `key`, `value`, `field`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/finder.jsp`

- 480 บรรทัด
- พารามิเตอร์: `callPage`, `requestName`, `action`, `title`, `formName`, `objectName`, `findType`, `infoName`, `hiddenInfoName`, `infoName2`, `value`, `sKey`, `ebaGridID`, `row`, `column`, `doctype`, `___return`
- Facade: `WFControllerFacade`, `CoupontypeFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toReferenceKeyS`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.getJavaIF`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/findernew.jsp`

- 289 บรรทัด
- พารามิเตอร์: `callPage`, `requestName`, `action`, `title`, `formName`, `objectName`, `findType`, `infoName`, `hiddenInfoName`, `infoName2`, `value`, `sKey`, `ebaGridID`, `row`, `column`, `doctype`, `___return`
- Facade: `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toReferenceKeyS`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.getJavaIF`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/findnew.jsp`

- 238 บรรทัด
- พารามิเตอร์: `action`, `subAction`, `pageNo`, `key`, `value`, `field`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/format.jsp`

- 353 บรรทัด

## `WEB-INF/jsp/util/display/formattype.jsp`

- 44 บรรทัด

## `WEB-INF/jsp/util/display/frame-scrollbar-style.jsp`

- 28 บรรทัด

## `WEB-INF/jsp/util/display/getDataFromHttpURLGet.jsp`

- 8 บรรทัด
- พารามิเตอร์: `urlGet`
- URL ภายนอก: `http://google.com`

## `WEB-INF/jsp/util/display/getDuedate.jsp`

- 159 บรรทัด
- พารามิเตอร์: `txdate`, `credit_term`
- Facade: `WFControllerFacade`, `HolidayyearFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/util/display/getSystemVariable.jsp`

- 28 บรรทัด
- พารามิเตอร์: `keyname`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`

## `WEB-INF/jsp/util/display/gotoPage.jsp`

- 7 บรรทัด
- พารามิเตอร์: `url`, `pageNo`

## `WEB-INF/jsp/util/display/hbarchart.jsp`

- 172 บรรทัด
- พารามิเตอร์: `title`, `id`, `is3d`, `xlabel`, `ylabel`, `gradient`, `showlegend`, `facadeName`, `action`, `width`, `height`, `datasource`
- Facade: `CurrencyExchangeFacade`
- include: `chartFunction.jsp`
- เรียกหน้าอื่น: `chartFunction.jsp`
- URL ภายนอก: `http://www.hotmail.com`

## `WEB-INF/jsp/util/display/header.jsp`

- 718 บรรทัด
- พารามิเตอร์: `bp_dataAccessName`, `requestName`, `facadename`, `key`, `orderNo`, `pageNo`, `callPage`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/WEB-INF/jsp/util/display/BPDataAcces.jsp`, `displayFunction.jsp`, `mainmenugui3.jsp`, `-controller.jsp`, `/jsp/wfgui3/wf-createfrom-draftgui3.jsp`, `/jsp/wfgui3/findurlwfgui3.jsp`, `/jsp/wfgui3/wf-draft-listgui3.jsp`, `/jsp/wfgui3/wf-createdoc-listgui3.jsp`

## `WEB-INF/jsp/util/display/header_master.jsp`

- 1851 บรรทัด
- พารามิเตอร์: `requestName`, `isdisplaynavigator`, `action`, `facadename`, `key`, `orderNo`, `pageNo`, `callPage`, `action_From_Draft`, `toType`, `bp_Name`, `pi_ID`, `bp_FlowID`, `code`, `txNo`, `txType`
- อ่านตาราง: `wferrormessagenexttime`
- Facade: `BusinessprocessFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/customCacheVersion.jsp`, `/jsp/wfgui3/save_to_draftgui3.jsp`, `/jsp/wfgui3/wf-docworklist-bt-listgui3.jsp`, `/jsp/util/display/alertConstrain.jsp`, `/jsp/util/display/user_inputerror_message_customize_info.jsp`, `/jsp/util/display/user_inputerror_message_info.jsp`, `/jsp/util/display/user_inputerror_message_confirm_info.jsp`, `/jsp/util/display/util_save_process.jsp`, `/jsp/wfgui3/wf-cancel-docgui3.jsp`, `/jsp/wfgui3/wf-cancel-description-docgui3.jsp`, `/jsp/wfgui3/wf-docprint-listgui3.jsp`, `/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`, `/jsp/wfgui3/wf-confirm-undo.jsp`, `/jsp/wfgui3/customizeinterface/util/wf-checkcondition-undo.jsp`

## `WEB-INF/jsp/util/display/header_master_eba.jsp`

- 151 บรรทัด
- พารามิเตอร์: `callPage`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`
- URL ภายนอก: `http://www.google.com`

## `WEB-INF/jsp/util/display/headertitle.jsp`

- 57 บรรทัด
- พารามิเตอร์: `menuname`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/headertitle_head_master.jsp`

- 41 บรรทัด
- พารามิเตอร์: `callPage`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/headertitle_master.jsp`

- 92 บรรทัด
- พารามิเตอร์: `menuname`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/holiday.jsp`

- ชื่อ/หัวข้อ: Maintenance Holiday · 474 บรรทัด
- พารามิเตอร์: `formname`, `isreport`, `fieldname`, `append`, `ebaGridID`, `row`, `col`

## `WEB-INF/jsp/util/display/info1.jsp`

- 79 บรรทัด
- include: `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/initBeanshell.jsp`

## `WEB-INF/jsp/util/display/infoAllAttach.jsp`

- ชื่อ/หัวข้อ: ข้อมูลเอกสารแนบทั้งหมด · 216 บรรทัด
- พารามิเตอร์: `txNo`, `requestName`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../../tools.jsp`

## `WEB-INF/jsp/util/display/infoAttachFile.jsp`

- ชื่อ/หัวข้อ: ข้อมูลเอกสารแนบ · 334 บรรทัด
- พารามิเตอร์: `txNo`, `requestName`
- include: `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `../../tools.jsp`

## `WEB-INF/jsp/util/display/infoPrintForm.jsp`

- ชื่อ/หัวข้อ: ประวัติการพิมพ์ · 73 บรรทัด
- พารามิเตอร์: `txNo`, `txType`
- อ่านตาราง: `wfmanageprintformhistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`

## `WEB-INF/jsp/util/display/infoRelease.jsp`

- ชื่อ/หัวข้อ: วันที่/เวลา Release · 118 บรรทัด
- พารามิเตอร์: `txNo`, `txType`
- อ่านตาราง: `employeeemployee`, `users`, `wfcanceldescription`, `wfpiwfdilink`, `wfti`, `wfworklisthistory`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../../tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `/WEB-INF/jsp/util/display/userhiddenfield.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `../../tools.jsp`

## `WEB-INF/jsp/util/display/infoUpdateHistory.jsp`

- ชื่อ/หัวข้อ: Update History · 73 บรรทัด
- พารามิเตอร์: `txNo`, `txType`
- อ่านตาราง: `wfupdatedatalog`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`

## `WEB-INF/jsp/util/display/initBeanshell.jsp`

- 1126 บรรทัด
- พารามิเตอร์: `sendData`, `sendDataValues`, `sendDataValuesOther`, `___return`
- อ่านตาราง: `wffilterdisplaymain`, `wfsearchinitdisplaymain`
- Facade: `WFControllerFacade`, `GlprocessformatFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- เรียกหน้าอื่น: `lookup.jsp`

## `WEB-INF/jsp/util/display/inputautofill.jsp`

- 172 บรรทัด
- พารามิเตอร์: `requestName`
- อ่านตาราง: `wflookupautofillconf`
- เรียกหน้าอื่น: `/jsp/util/display/lookup.jsp`

## `WEB-INF/jsp/util/display/inputvalidation.jsp`

- 1625 บรรทัด
- พารามิเตอร์: `requestName`, `callPage`, `action`, `txNo`, `txType`
- อ่านตาราง: `wfdisplay_displayattributeconf`, `wfdisplayitemcategory`, `wfinputvalidation`, `wfinputvalidationitemrelate`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/util/display/itemheader.jsp`

- 70 บรรทัด

## `WEB-INF/jsp/util/display/itemjava.jsp`

- 63 บรรทัด

## `WEB-INF/jsp/util/display/linechart.jsp`

- 183 บรรทัด
- พารามิเตอร์: `title`, `id`, `xlabel`, `ylabel`, `gradient`, `showlegend`, `facadeName`, `action`, `width`, `height`, `datasource`
- Facade: `CurrencyExchangeFacade`
- include: `chartFunction.jsp`
- เรียกหน้าอื่น: `chartFunction.jsp`

## `WEB-INF/jsp/util/display/lookup.jsp`

- 510 บรรทัด
- พารามิเตอร์: `autocompleteFormat`, `showNotFound`, `numArr`, `fieldname`, `focusBack`, `callBackInputValidation`, `rowactive`, `customizeType`, `sendData`, `sendDataValuesOther`, `sendDataValues`
- include: `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/initBeanshell.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/util/display/lookupM.jsp`

- 216 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `dataViewtype`, `bdName`, `fieldName`, `itemName`, `lookupDataType`, `lookupDataValue`, `pageNo`, `keyWord`, `lookupDependOnValue`, `lookupActionType`, `param_`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLLookUpFilter`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`

## `WEB-INF/jsp/util/display/lookupMD.jsp`

- 23 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`

## `WEB-INF/jsp/util/display/mainheader.jsp`

- 34 บรรทัด

## `WEB-INF/jsp/util/display/piechart.jsp`

- 169 บรรทัด
- พารามิเตอร์: `title`, `id`, `is3d`, `gradient`, `showlegend`, `facadeName`, `action`, `width`, `height`, `datasource`
- Facade: `CurrencyExchangeFacade`
- include: `chartFunction.jsp`
- เรียกหน้าอื่น: `chartFunction.jsp`
- URL ภายนอก: `http://localhost:8080/red/jsp/util/display/piechart.jsp?datasource=`

## `WEB-INF/jsp/util/display/popup.jsp`

- ชื่อ/หัวข้อ: Untitled Document · 35 บรรทัด
- พารามิเตอร์: `url`, `isEdit`
- เรียกหน้าอื่น: `/jsp/ctrl_page.jsp`, `/jsp/util/display/treeview/ctrl_main_working_tree.jsp`, `/jsp/scheme/share/ctrl/ctrl_main_working.jsp`, `/jsp/scheme/share/ctrl/ctrl_main.jsp`, `/jsp/scheme/share/ctrl/ctrl_menu.jsp`, `/jsp/util/display/seckey4script.jsp`, `/jsp/util/display/ctl_generic_control.jsp`, `../../generic/mforwarder.jsp`, `/jsp/detail.jsp`

## `WEB-INF/jsp/util/display/savehandler2.jsp`

- 45 บรรทัด
- พารามิเตอร์: `pathURL`

## `WEB-INF/jsp/util/display/seckey4script.jsp`

- 20 บรรทัด

## `WEB-INF/jsp/util/display/setup.jsp`

- 79 บรรทัด
- พารามิเตอร์: `action`, `lang`, `value`, `name`

## `WEB-INF/jsp/util/display/stack.jsp`

- 2 บรรทัด

## `WEB-INF/jsp/util/display/testbeanShell.jsp`

- 29 บรรทัด
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/initBeanshell.jsp`

## `WEB-INF/jsp/util/display/testemail.jsp`

- 161 บรรทัด
- Facade: `EmployeeFacade`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/scheme/theme1/en/controlhead_menu.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/scheme/theme1/en/controlhead_menu.jsp`, `/red/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/util/display/testmodel.jsp`

- 34 บรรทัด
- Facade: `ApFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/util/display/theme.jsp`

- 142 บรรทัด
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/scheme/theme1/en/controlhead_menu.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/scheme/theme1/en/controlhead_menu.jsp`

## `WEB-INF/jsp/util/display/transaction_createSuccess.jsp`

- 229 บรรทัด
- พารามิเตอร์: `txNo`, `newCode`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/postprocess/wf-mainprocess-post.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/postprocess/wf-mainprocess-post.jsp`

## `WEB-INF/jsp/util/display/transaction_deleteSuccess.jsp`

- 93 บรรทัด
- พารามิเตอร์: `item0`, `txNo`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/transaction_editSuccess.jsp`

- 168 บรรทัด
- พารามิเตอร์: `txNo`, `newCode`, `requestName`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/postprocess/wf-mainprocess-post.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/postprocess/wf-mainprocess-post.jsp`

## `WEB-INF/jsp/util/display/transaction_success.jsp`

- 95 บรรทัด
- พารามิเตอร์: `txNo`
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/util/display/uomfunction.jsp`

- 89 บรรทัด
- Facade: `ProductUOMFacade`

## `WEB-INF/jsp/util/display/upload-2.jsp`

- 242 บรรทัด
- include: `/WEB-INF/jsp/util/display/displaySysparameter.jsp`
- เรียกหน้าอื่น: `com.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`

## `WEB-INF/jsp/util/display/upload.jsp`

- ชื่อ/หัวข้อ: แนบไฟล์ · 121 บรรทัด
- พารามิเตอร์: `nameWork`, `textName`, `isEBA`, `row`, `column`, `requestName`
- เรียกหน้าอื่น: `upload-2.jsp`

## `WEB-INF/jsp/util/display/uploadcheck-2.jsp`

- 241 บรรทัด
- include: `/WEB-INF/jsp/util/display/displaySysparameter.jsp`
- เรียกหน้าอื่น: `com.jsp`, `/WEB-INF/jsp/util/display/displaySysparameter.jsp`, `upload-2.jsp`

## `WEB-INF/jsp/util/display/user_error_message_info.jsp`

- 78 บรรทัด

## `WEB-INF/jsp/util/display/user_inputerror_message_confirm_info.jsp`

- 113 บรรทัด
- พารามิเตอร์: `errorMessage`
- เรียกหน้าอื่น: `user_inputerror_message_info.jsp`

## `WEB-INF/jsp/util/display/user_inputerror_message_customize_info.jsp`

- 105 บรรทัด
- พารามิเตอร์: `txtype`, `errorMessage`, `errortype`
- อ่านตาราง: `wferrormessagenexttime_reserve`

## `WEB-INF/jsp/util/display/user_inputerror_message_info.jsp`

- 107 บรรทัด
- พารามิเตอร์: `txtype`, `errorMessage`
- อ่านตาราง: `wferrormessagenexttime_reserve`

## `WEB-INF/jsp/util/display/user_inputerror_message_moreinfo_info.jsp`

- 55 บรรทัด
- พารามิเตอร์: `errorMessage`
- เรียกหน้าอื่น: `user_inputerror_message_info.jsp`

## `WEB-INF/jsp/util/display/userhiddenfield.jsp`

- 31 บรรทัด
- พารามิเตอร์: `hidField`, `requestName`

## `WEB-INF/jsp/util/display/util_save_process.jsp`

- 83 บรรทัด
- พารามิเตอร์: `actionName`, `txtype`, `error_type`, `error_code`, `error_message`
- อ่านตาราง: `wferrormessagenexttime`
- เขียนตาราง: `delete wferrormessagenexttime`, `insert wferrormessagenexttime`

## `WEB-INF/jsp/util/display/validate.jsp`

- 38 บรรทัด

## `WEB-INF/jsp/util/display/validate1level.jsp`

- 77 บรรทัด
- include: `displayFunction.jsp`
- เรียกหน้าอื่น: `displayFunction.jsp`

## `WEB-INF/jsp/util/display/vbarchart.jsp`

- 176 บรรทัด
- พารามิเตอร์: `title`, `id`, `is3d`, `xlabel`, `ylabel`, `gradient`, `showlegend`, `facadeName`, `action`, `width`, `height`, `datasource`
- Facade: `CurrencyExchangeFacade`
- include: `chartFunction.jsp`
- เรียกหน้าอื่น: `chartFunction.jsp`

