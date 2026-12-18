# หน้า JSP: `acewebservice/api/initdata`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/api/initdata/_ace_gen_data.jsp`

- 61 บรรทัด · ตอบ JSON
- เขียนตาราง: `insert prprmaterialitem`

## `acewebservice/api/initdata/_ace_initoutlet.jsp`

- 92 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/initdata/_ace_initpoststock.jsp`

- 116 บรรทัด · ตอบ JSON
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`
- Facade: `PoststockFacade`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/initdata/_ace_initpr_employee.jsp`

- 73 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_ace_initoutlet.jsp`

## `acewebservice/api/initdata/_ace_t_create_flow.jsp`

- 17 บรรทัด · ตอบ JSON
- Facade: `OutbounddeliveryFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

