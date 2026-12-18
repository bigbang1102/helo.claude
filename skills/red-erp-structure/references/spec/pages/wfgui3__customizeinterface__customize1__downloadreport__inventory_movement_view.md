# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/inventory_movement_view`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/inventory_movement_view/download_inventory_file.jsp`

- 240 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_saleDateFrom`, `p_saleDateTo`, `p_storagelocationCodeList`
- อ่านตาราง: `adjuststockadjuststock`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `materialmaterial`, `outbounddeliveryoutbounddelivery`, `poststockpoststockmovement`, `stockupdatestockupdate`, `storagelocationstoragelocation`, `transferstocktransferstock`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/inventory_movement_view/inventory_filter.jsp`

- 119 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `/reference-data-no-adv.jsp`, `download_inventory_file.jsp`

