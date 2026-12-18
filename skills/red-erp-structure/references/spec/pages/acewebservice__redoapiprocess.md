# หน้า JSP: `acewebservice/redoapiprocess`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/redoapiprocess/redo_tradex_confirmGI_C.jsp`

- 246 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `gigi`, `gigimaterialitem`
- Facade: `WFControllerFacade`, `GiFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `MMFunction.checkStockdetail`
- BP ที่อ้าง: `GEN_MM_002_GI`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

## `acewebservice/redoapiprocess/redo_wip_confirmgr.jsp`

- 206 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `grgr`, `workinprocessworkinprocess`
- Facade: `WFControllerFacade`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

## `acewebservice/redoapiprocess/redo_wip_process.jsp`

- 306 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `apiCode`, `type`
- อ่านตาราง: `gigi`, `grgr`, `slatermsslaterms`, `slatermsslatermsslatopicitem`, `sunprospectinfosunprospectinfo`, `wfdi`, `wfpiwfdilink`, `workinprocessworkinprocess`
- เขียนตาราง: `update wfdi`
- Facade: `WFControllerFacade`
- include: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`, `/acewebservice/apiprocess/_ace_api_inc.jsp`

