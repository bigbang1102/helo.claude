# หน้า JSP: `acewebservice/apiservice`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/apiservice/_api_load.jsp`

- 713 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionname`, `actionpasskey`, `jsonData`, `actiontype`
- อ่านตาราง: `goldassociationpricegoldassociationprice`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`
- เรียกหน้าอื่น: `_gold_api.jsp`
- URL ภายนอก: `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=new_customer&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=add_customer&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=receive&actionpasskey=@gold12345ace@&actionname=load_market_price&jsonData=`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=receive&actionpasskey=@gold12345ace@&actionname=load_outstanding&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=post_saleorder&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=post_outbound&jsonData=[{`

## `acewebservice/apiservice/api_load.jsp`

- 744 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `token`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `materialmaterial`, `materialmaterial_property`, `materialmaterialassembleitem`, `projecttaskprojecttask`, `wfdownloadexcel`, `wfdownloadexceldatatype`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `download_excel_file.jsp`
- URL ภายนอก: `http://118.172.229.221:4223/red/acewebservice/apiservice/api_load.jsp?token=@ngggold12345ace@&api_name=load_materialcode_by_property&data_send={`, `http://118.172.229.221:4223/red/acewebservice/apiservice/api_load.jsp?token=@ngggold12345ace@&api_name=load_gold_labor_info&data_send=`, `http://192.168.24.224:8080/red/acewebservice/apiservice/api_load.jsp?api_name=load_ob_sale_detail&token=@ngggold12345ace@&data_send={`

## `acewebservice/apiservice/api_load_190724.jsp`

- 337 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `token`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `materialmaterial`, `materialmaterial_property`, `projecttaskprojecttask`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `apiservice/api_load.jsp`
- URL ภายนอก: `http://118.172.229.221:4223/red/acewebservice/apiservice/api_load.jsp?token=@ngggold12345ace@&api_name=load_materialcode_by_property&data_send={`, `http://118.172.229.221:4223/red/acewebservice/apiservice/api_load.jsp?token=@ngggold12345ace@&api_name=load_gold_labor_info&data_send=`

## `acewebservice/apiservice/test_call_api.jsp`

- 96 บรรทัด · ตอบ JSON
- พารามิเตอร์: `submitType`, `actiontype`, `token`, `api_name`, `jsonData`
- เรียกหน้าอื่น: `/red/acewebservice/apiservice/api_load.jsp`

