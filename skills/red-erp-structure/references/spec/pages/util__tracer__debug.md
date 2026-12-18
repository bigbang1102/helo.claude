# หน้า JSP: `util/tracer/debug`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/util/tracer/debug/admin_setup.jsp`

- ชื่อ/หัวข้อ: Config · 407 บรรทัด
- พารามิเตอร์: `action`, `xmlCacheOff`, `logLog`, `logGeneral`, `logDebug`, `logInfo`, `logParameter`, `logAttribute`, `logSession`, `logSQL`, `logWarning`, `logError`, `logScript`, `logModelToString`, `systemout`, `debugKey`
- Facade: `BusinessProcessFacade`
- ฟังก์ชันที่เรียก: `REDControllerUtil.lookupEnv`
- เรียกหน้าอื่น: `/jsp/util/tracer/debug/reloadConf.jsp`, `/jsp/wf/wf-logBeanshell.jsp`, `/jsp/util/reload/reload.jsp`, `/jsp/util/tracer/debug/updateBPXml.jsp`, `/jsp/wf/wf-update-all-wfsecurityxml2db.jsp`, `/jsp/wf/wf-update-all-bpxml2db.jsp`, `/jsp/wf/wf-update-worklist-list.jsp`

## `WEB-INF/jsp/util/tracer/debug/leloadBusinessDoc.jsp`

- ชื่อ/หัวข้อ: WorkFlow  Reload · 54 บรรทัด
- include: `../../../../jsp/tools.jsp`
- เรียกหน้าอื่น: `../../../../jsp/tools.jsp`

## `WEB-INF/jsp/util/tracer/debug/reload.jsp`

- ชื่อ/หัวข้อ: WorkFlow  Reload · 147 บรรทัด
- พารามิเตอร์: `facadeName`
- Facade: `BusinessProcessFacade`
- include: `../../../../jsp/tools.jsp`
- เรียกหน้าอื่น: `../../../../jsp/tools.jsp`

## `WEB-INF/jsp/util/tracer/debug/reloadConf.jsp`

- ชื่อ/หัวข้อ: Reload · 53 บรรทัด
- พารามิเตอร์: `condition`, `predefinename`
- Facade: `BusinessProcessFacade`, `DocumentTypeFacade`
- ฟังก์ชันที่เรียก: `PredefineXMLUtil.activatePredefineXml`, `Model2ModelXMLUtil.activatePredefineXml`

## `WEB-INF/jsp/util/tracer/debug/updateBPXml.jsp`

- 34 บรรทัด
- พารามิเตอร์: `bpName`
- Facade: `WFControllerFacade`

## `WEB-INF/jsp/util/tracer/debug/updateworklist.jsp`

- ชื่อ/หัวข้อ: Config · 202 บรรทัด
- พารามิเตอร์: `action`, `xmlCacheOff`, `logLog`, `logGeneral`, `logDebug`, `logInfo`, `logParameter`, `logAttribute`, `logSession`, `logSQL`, `logWarning`, `logError`, `logScript`, `logModelToString`, `systemout`, `debugKey`
- เรียกหน้าอื่น: `/jsp/util/tracer/debug/reloadConf.jsp`, `/jsp/wf/wf-logBeanshell.jsp`, `/jsp/util/reload/reload.jsp`, `/jsp/util/tracer/debug/updateBPXml.jsp`, `/jsp/wf/wf-update-all-wfsecurityxml2db.jsp`, `/jsp/wf/wf-update-all-bpxml2db.jsp`, `/jsp/wf/wf-update-worklist-list.jsp`

