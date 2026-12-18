# หน้า JSP: `acewebservice/sendcompanypriceprocess/kpi`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/sendcompanypriceprocess/kpi/class_kpi_companyprice.jsp`

- 1227 บรรทัด · ตอบ JSON
- อ่านตาราง: `genid`
- เขียนตาราง: `insert companypricecompanyprice`, `insert companypricecompanypricematerialgrouppriceitem`, `insert companypricecompanypricematerialtypepriceitem`

## `acewebservice/sendcompanypriceprocess/kpi/send_kpi_update_companyprice_callout_process.jsp`

- 398 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `fromdate`, `todate`
- อ่านตาราง: `btncsynchronizedprocess`, `stdcompanypriceupdatelog`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert stdcompanypriceupdatelog`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_kpi_companyprice.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_kpi_companyprice.jsp`, `send_std_update_companyprice_callout_process.jsp`

