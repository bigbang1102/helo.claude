# หน้า JSP: `acewebservice/apiprocess/posfunction`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/apiprocess/posfunction/confirm_kyc.jsp`

- 114 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `KyccustomerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/apiprocess/posfunction/confirm_pdpa.jsp`

- 114 บรรทัด · ตอบ JSON
- Facade: `WFControllerFacade`, `PdpacustomerFacade`
- include: `pos_apifunction.jsp`
- เรียกหน้าอื่น: `pos_apifunction.jsp`, `dealer_create_lead.jsp`, `dealer_create_businesspartner.jsp`

## `acewebservice/apiprocess/posfunction/pos_apifunction.jsp`

- 612 บรรทัด · ตอบ JSON
- อ่านตาราง: `activitygroupactivitygroup`, `businesspartnerbusinesspartner`, `leadlead`, `leadleadactivitystatusitem`, `materialgroupmaterialgroup`, `propertyproperty`, `propertypropertypropertyitem`, `systemparametersystemparameterparamitem`, `wfpiwfdilink`
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `post_create_productcatalog.jsp`, `pos_apifunction.jsp.jsp`, `api_process_inc.jsp`

