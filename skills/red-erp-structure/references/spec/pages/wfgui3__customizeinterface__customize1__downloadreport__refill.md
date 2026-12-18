# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/refill`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/refill/download_refill_file.jsp`

- 220 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_fromStorageCode`, `p_materialgroupCodeList`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `poststockpoststocksummary`, `storagelocationstoragelocation`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/refill/refill_filter.jsp`

- 168 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to-refill.jsp`, `/reference-data-no-adv.jsp`, `download_refill_file.jsp`

