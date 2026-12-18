# หน้า JSP: `acewebservice/cienapiprocess`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/cienapiprocess/managewip.jsp`

- 916 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `endpoint`, `apikey`, `refdocno`, `external_refdocno`, `status`, `txno`, `pagesize`, `page`
- อ่านตาราง: `gigi`, `grgr`, `wfpiwfdilink`, `workinprocessworkinprocess`
- เขียนตาราง: `update grgr`, `update wfdi`, `update workinprocessworkinprocess`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `GiFacade`, `GrFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `goldx_get_tran_se.jsp`

## `acewebservice/cienapiprocess/pos_apifunction.jsp`

- 703 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

