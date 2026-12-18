# หน้า JSP: `acewebservice/sendcompanypriceprocess/tradex`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/sendcompanypriceprocess/tradex/class_companyprice_plus_tradex.jsp`

- 1396 บรรทัด · ตอบ JSON
- อ่านตาราง: `genid`
- เขียนตาราง: `insert companypricecompanyprice`, `insert companypricecompanypricematerialgrouppriceitem`, `insert companypricecompanypricematerialtypepriceitem`

## `acewebservice/sendcompanypriceprocess/tradex/send_std_update_companyprice_callout_process.jsp`

- 410 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`
- อ่านตาราง: `btncsynchronizedprocess`, `stdcompanypriceupdatelog`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert stdcompanypriceupdatelog`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice_plus_tradex.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice_plus_tradex.jsp`
- URL ภายนอก: `http://192.168.24.206:8080/red/acewebservice/sendcompanypriceprocess/send_std_update_companyprice_callout_process.jsp`, `https://uatgolderp.acecloud.co.th/red/acewebservice/posapiprocess/goldpriceassociation.jsp?nameSpace=`, `https://thg-api.nggonline.com/latest`

