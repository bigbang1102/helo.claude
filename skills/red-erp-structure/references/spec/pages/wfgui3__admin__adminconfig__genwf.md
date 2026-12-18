# หน้า JSP: `wfgui3/admin/adminconfig/genwf`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/genwf/config_bpdescription.jsp`

- 347 บรรทัด
- พารามิเตอร์: `action`, `docid`, `doctype`, `docid_data`, `detailText`, `titleText`
- Facade: `DocumentTypeFacade`
- include: `../tools.jsp`, `main/config.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `main/config.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/genwf/wf_bpdescription.jsp`

- ชื่อ/หัวข้อ: New Document · 5661 บรรทัด
- พารามิเตอร์: `state`, `nameFileXML`, `newNameFileXML`, `actionFile`, `directoryTarget`, `action`, `hidden_node_redField_`, `hidden_node_redField_facade_`
- Facade: `EJBFacade`
- include: `../tools.jsp`, `main/config.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `main/config.jsp`, `writeXMLwf.jsp`, `config_bpdescription.jsp`, `getfield_wf_permit.jsp`, `selectDocType.jsp`, `wf.jsp`, `addflow.jsp`, `main/comp/framesetcodition.jsp`, `main/comp/flow.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/genwf/wf_printbpdescription.jsp`

- ชื่อ/หัวข้อ: New Document · 2020 บรรทัด
- พารามิเตอร์: `state`, `nameFileXML`, `newNameFileXML`, `actionFile`, `directoryTarget`, `action`, `hidden_node_redField_`, `hidden_node_redField_facade_`
- อ่านตาราง: `wfbpdescription`
- เขียนตาราง: `delete wfbpdescription`, `insert wfbpdescription`
- include: `/jsp/tools.jsp`, `main/config.jsp`
- เรียกหน้าอื่น: `/jsp/tools.jsp`, `main/config.jsp`, `wf_showbpdescription.jsp`, `writeXMLwf.jsp`, `wf_bpdescription.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/genwf/wf_showbpdescription.jsp`

- ชื่อ/หัวข้อ: New Document · 5773 บรรทัด
- พารามิเตอร์: `state`, `nameFileXML`, `newNameFileXML`, `actionFile`, `directoryTarget`, `action`, `hidden_node_redField_`, `hidden_node_redField_facade_`
- อ่านตาราง: `wfbpdescription`
- เขียนตาราง: `delete wfbpdescription`, `insert wfbpdescription`
- Facade: `EJBFacade`
- include: `../tools.jsp`, `main/config.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `main/config.jsp`, `writeXMLwf.jsp`, `wf_bpdescription.jsp`, `wf_printbpdescription.jsp`, `config_bpdescription.jsp`, `getfield_wf_permit.jsp`, `selectDocType.jsp`, `wf.jsp`, `addflow.jsp`, `main/comp/framesetcodition.jsp`, `main/comp/flow.jsp`

