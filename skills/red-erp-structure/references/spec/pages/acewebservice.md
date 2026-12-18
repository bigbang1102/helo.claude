# หน้า JSP: `acewebservice`

30 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/_ace_freecond.jsp`

- 404 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`

## `acewebservice/_ace_icstkpos.jsp`

- 226 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outletoutlet`

## `acewebservice/_ace_outletview.jsp`

- 222 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outletoutlet`

## `acewebservice/_ace_prcsale.jsp`

- 451 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `btncpricelistbtncpricelist`
- เขียนตาราง: `insert btncpricelistbtncpricelist`, `update btncpricelistbtncpricelist`

## `acewebservice/_ace_prmaster.jsp`

- 97 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `employeeemployee`, `salepersonsaleperson`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/_ace_productview.jsp`

- 175 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- Facade: `MaterialFacade`, `CharacteristicFacade`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`

## `acewebservice/_ace_t_inbound.jsp`

- 361 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `inbounddeliveryinbounddelivery`, `inbounddeliveryinbounddeliverymaterialitem`
- เขียนตาราง: `insert inbounddeliveryinbounddelivery`, `insert inbounddeliveryinbounddeliverymaterialitem`

## `acewebservice/_ace_t_outbound.jsp`

- 585 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `outbounddeliveryoutbounddelivery`
- เขียนตาราง: `insert outbounddeliveryoutbounddelivery`, `insert outbounddeliveryoutbounddeliverymaterialitem`, `insert outbounddeliveryoutbounddeliverypaymentitem`

## `acewebservice/_ace_t_saleorder.jsp`

- 373 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `saleordersaleorder`, `saleordersaleordermaterialitem`
- เขียนตาราง: `insert saleordersaleorder`, `insert saleordersaleordermaterialitem`

## `acewebservice/_ace_t_sop.jsp`

- 349 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `sopsop`, `sopsopmaterialitem`
- เขียนตาราง: `insert sopsop`, `insert sopsopmaterialitem`

## `acewebservice/_ace_tmpdisc.jsp`

- 458 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`

## `acewebservice/_ace_trendcard.jsp`

- 558 บรรทัด · ตอบ JSON
- พารามิเตอร์: `type`
- อ่านตาราง: `membermember`
- เขียนตาราง: `insert membermember`, `update membermember`

## `acewebservice/_form_trendcard.jsp`

- ชื่อ/หัวข้อ: JSP Page · 80 บรรทัด
- URL ภายนอก: `http://192.168.24.201:8080/red/acewebservice/_save_trendcard_perrecord.jsp`, `http://192.168.24.201:8080/red/acewebservice/_form_trendcard.jsp`

## `acewebservice/_form_trendcard_setdata.jsp`

- ชื่อ/หัวข้อ: JSP Page · 79 บรรทัด
- URL ภายนอก: `http://192.168.24.201:8080/red/acewebservice/_save_trendcard_manyrecord.jsp`

## `acewebservice/_get_from_php.jsp`

- 55 บรรทัด · ตอบ JSON
- URL ภายนอก: `http://58.137.124.125/erp/sv_content.php`

## `acewebservice/_get_trendcard.jsp`

- 50 บรรทัด · ตอบ JSON
- URL ภายนอก: `http://192.168.24.201:8080/red/acewebservice/_list_trendcard.jsp`

## `acewebservice/_list_trendcard.jsp`

- 81 บรรทัด · ตอบ JSON

## `acewebservice/_monitor_ace.jsp`

- ชื่อ/หัวข้อ: Monitor ACE · 107 บรรทัด

## `acewebservice/_monitor_customer.jsp`

- ชื่อ/หัวข้อ: Monitor Customer · 107 บรรทัด

## `acewebservice/_save_disctmp_to_jsp.jsp`

- 111 บรรทัด · ตอบ JSON
- พารามิเตอร์: `jsonData`

## `acewebservice/_save_trendcard.jsp`

- 61 บรรทัด · ตอบ JSON

## `acewebservice/_save_trendcard_manyrecord.jsp`

- 177 บรรทัด · ตอบ JSON
- พารามิเตอร์: `jsonData`

## `acewebservice/_save_trendcard_perrecord.jsp`

- 128 บรรทัด · ตอบ JSON
- พารามิเตอร์: `jsonData`

## `acewebservice/_trendcard_receive.jsp`

- 230 บรรทัด · ตอบ JSON
- พารามิเตอร์: `jsonData`

## `acewebservice/_trendcard_send.jsp`

- 104 บรรทัด · ตอบ JSON

## `acewebservice/center_trendcard_from_btnc.jsp`

- 33 บรรทัด
- URL ภายนอก: `http://58.137.124.125/webservice/BTNCPOS/service_icprdctl.php?wsdl`, `http://localhost:8080/hello-servlet/Hello`, `http://192.168.24.14/hello-servlet/Hello.xml?wsdl`, `http://tempuri.org/CelsiusToFahrenheit`

## `acewebservice/clientcall.jsp`

- 56 บรรทัด · ตอบ JSON
- URL ภายนอก: `http://localhost:8080/hello-servlet/Hello`

## `acewebservice/clientcall2.jsp`

- 33 บรรทัด
- URL ภายนอก: `http://58.137.124.125/webservice/BTNCPOS/service_icprdctl.php?wsdl`, `http://localhost:8080/hello-servlet/Hello`, `http://192.168.24.14/hello-servlet/Hello.xml?wsdl`, `http://tempuri.org/CelsiusToFahrenheit`

## `acewebservice/clientcall3.jsp`

- 44 บรรทัด
- URL ภายนอก: `http://192.168.24.200/aceservice/phpservice.php?wsdl`, `http://58.137.124.125/webservice/BTNCPOS/service_icprdctl.php?wsdl`, `http://localhost:8080/hello-servlet/Hello`, `http://tempuri.org/CelsiusToFahrenheit`

## `acewebservice/upload_process_inc_ac.jsp`

- 43 บรรทัด

