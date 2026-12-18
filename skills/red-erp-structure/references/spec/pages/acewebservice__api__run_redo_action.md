# หน้า JSP: `acewebservice/api/run_redo_action`

11 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/api/run_redo_action/_ace_maincontroller_run_redo.jsp`

- 109 บรรทัด
- พารามิเตอร์: `limit`, `isDoProcessClear`, `processyear`, `processmonth`, `processyearto`, `processmonthto`, `doctype`, `actionType`
- Facade: `PostgltxFacade`, `PostspecialledgerFacade`, `PostapsubledgerFacade`, `PostarsubledgerFacade`
- เรียกหน้าอื่น: `/generate/generator.jsp`, `/acewebservice/api/run_redo_action/_ace_process_clear.jsp`, `/acewebservice/api/run_redo_action/_ace_monthend.jsp`, `/acewebservice/api/run_redo_action/_ace_process_redo_action.jsp`
- URL ภายนอก: `http://192.168.24.xxx:8080/red/acewebservice/api/run_redo_action/_ace_maincontroller_run_redo.jsp?actionType=do_action_maincontroller_run_redo&processyear=2021&processmonth=1&processyearto=2021&processmonthto=3&limit=10`

## `acewebservice/api/run_redo_action/_ace_mainmenu_from_to.jsp`

- 118 บรรทัด
- พารามิเตอร์: `dateMM`, `dateYY`, `monthto`, `yearto`, `limit`
- เรียกหน้าอื่น: `/acewebservice/api/run_redo_action/_ace_maincontroller_run_redo.jsp`, `/acewebservice/api/run_redo_action/_ace_setup_master.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_mainmenu_from_to.jsp`

## `acewebservice/api/run_redo_action/_ace_mainmenu_redo_action.jsp`

- 100 บรรทัด
- พารามิเตอร์: `dateMM`, `dateYY`
- เรียกหน้าอื่น: `/acewebservice/api/run_redo_action/_ace_setup_master.jsp`, `/acewebservice/api/run_redo_action/_ace_process_clear.jsp`, `/acewebservice/api/run_redo_action/_ace_process_monthend.jsp`, `/acewebservice/api/run_redo_action/_ace_process_redo_action.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_mainmenu_redo_action.jsp`

## `acewebservice/api/run_redo_action/_ace_mainmenu_redo_action_new.jsp`

- 168 บรรทัด
- พารามิเตอร์: `dateMM`, `dateYY`, `todateMM`, `todateYY`
- เรียกหน้าอื่น: `/acewebservice/api/run_redo_action/_ace_setup_master.jsp`, `/acewebservice/api/run_redo_action/_ace_process_clear.jsp`, `/acewebservice/api/run_redo_action/_ace_maincontroller_run_redo.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_mainmenu_redo_action.jsp`

## `acewebservice/api/run_redo_action/_ace_monthend.jsp`

- 74 บรรทัด
- พารามิเตอร์: `monthendtypelist`, `processyear`, `processmonth`, `actionType`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `acewebservice/api/run_redo_action/_ace_process_clear.jsp`

- 264 บรรทัด · ตอบ JSON
- พารามิเตอร์: `postinggroup`, `processyear`, `processmonth`, `processyearto`, `processmonthto`, `actionType`
- อ่านตาราง: `gltxgltx`, `postgltxpostgltxmovement`, `postgltxpostgltxsummary`, `wfdi`, `wfpi`, `wfpiwfdilink`, `wfredocleardatapostingconf`, `wfredopostinglog`, `wfworklist`
- เขียนตาราง: `delete wfdi`, `delete wfpi`, `delete wfpiwfdilink`, `delete wfredopostinglog`, `delete wfworklist`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear.jsp?actionType=do_action_cleardata&postinggroup=postgltx&processyear=2020&processmonth=1&processyearto=2020&processmonthto=1`, `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear.jsp?actionType=do_action_cleardata&postinggroup=postgltx&processyear=2020&processmonth=1&processyearto=2022&processmonthto=12`

## `acewebservice/api/run_redo_action/_ace_process_clear_subledger.jsp`

- 258 บรรทัด · ตอบ JSON
- พารามิเตอร์: `postinggroup`, `processyear`, `processmonth`, `processyearto`, `processmonthto`, `actionType`
- อ่านตาราง: `gltxgltx`, `postgltxpostgltxmovement`, `postgltxpostgltxsummary`, `wfdi`, `wfpi`, `wfpiwfdilink`, `wfredocleardatapostingconf`, `wfworklist`
- เขียนตาราง: `delete wfdi`, `delete wfpi`, `delete wfpiwfdilink`, `delete wfworklist`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear.jsp?actionType=do_action_cleardata&postinggroup=postsubledger&processyear=2020&processmonth=1&processyearto=2020&processmonthto=1`, `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear.jsp?actionType=do_action_cleardata&postinggroup=postsubledger&processyear=2020&processmonth=1&processyearto=2022&processmonthto=12`

## `acewebservice/api/run_redo_action/_ace_process_clear_transaction.jsp`

- 270 บรรทัด · ตอบ JSON
- พารามิเตอร์: `postinggroup`, `processyear`, `processmonth`, `processyearto`, `processmonthto`, `actionType`
- อ่านตาราง: `gltxgltx`, `postgltxpostgltxmovement`, `postgltxpostgltxsummary`, `wfdi`, `wfpi`, `wfpiwfdilink`, `wfredocleardatapostingconf_transaction`, `wfredopostinglog`, `wfworklist`
- เขียนตาราง: `delete wfdi`, `delete wfpi`, `delete wfpiwfdilink`, `delete wfredopostinglog`, `delete wfworklist`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear_transaction.jsp?actionType=do_action_cleardata&postinggroup=postgltx&processyear=2020&processmonth=1&processyearto=2020&processmonthto=1`, `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_clear_transaction.jsp?actionType=do_action_cleardata&postinggroup=postgltx&processyear=2020&processmonth=1&processyearto=2022&processmonthto=12`

## `acewebservice/api/run_redo_action/_ace_process_monthend.jsp`

- 71 บรรทัด
- พารามิเตอร์: `dateMM`, `dateYY`
- Facade: `PostgltxFacade`, `PostspecialledgerFacade`, `PostapsubledgerFacade`, `PostarsubledgerFacade`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_monthend.jsp`

## `acewebservice/api/run_redo_action/_ace_process_redo_action.jsp`

- 407 บรรทัด · ตอบ JSON
- พารามิเตอร์: `limit`, `postinggroup`, `processyear`, `processmonth`, `doctype`, `actionType`
- อ่านตาราง: `wfpiwfdilink`, `wfredopostingconf`
- เขียนตาราง: `insert wfredopostinglog`
- Facade: `WFControllerFacade`, `ArFacade`
- BP ที่อ้าง: `GEN_FI_005_AR3`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.168:8080/red/acewebservice/api/run_redo_action/_ace_process_redo_action.jsp?actionType=do_action_redo_process&postinggroup=postgltx&processyear=2020&processmonth=1`

## `acewebservice/api/run_redo_action/_ace_setup_master.jsp`

- 179 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionType`
- อ่านตาราง: `materialmaterial`, `wfworklistautoactionschedule`
- เขียนตาราง: `delete wfworklistautoactionschedule`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`
- URL ภายนอก: `http://192.168.24.xxx:8080/red/acewebservice/api/run_redo_action/_ace_setup_master.jsp?actionType=do_setup_before_run`, `http://192.168.24.xxx:8080/red/acewebservice/api/run_redo_action/_ace_setup_master.jsp?actionType=do_setup_after_run`

