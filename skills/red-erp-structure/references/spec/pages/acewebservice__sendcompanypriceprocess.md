# หน้า JSP: `acewebservice/sendcompanypriceprocess`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/sendcompanypriceprocess/class_companyprice.jsp`

- 1147 บรรทัด · ตอบ JSON
- อ่านตาราง: `genid`
- เขียนตาราง: `insert companypricecompanyprice`, `insert companypricecompanypricematerialgrouppriceitem`, `insert companypricecompanypricematerialtypepriceitem`

## `acewebservice/sendcompanypriceprocess/send_std_update_companyprice_callout_process.jsp`

- 398 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`
- อ่านตาราง: `btncsynchronizedprocess`, `stdcompanypriceupdatelog`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert stdcompanypriceupdatelog`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice.jsp`
- URL ภายนอก: `https://uatgolderp.acecloud.co.th/red/acewebservice/posapiprocess/goldpriceassociation.jsp?nameSpace=`

## `acewebservice/sendcompanypriceprocess/send_update_companyprice_by_apiget_callout_process.jsp`

- 1260 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`
- อ่านตาราง: `btncsynchronizedprocess`, `companypriceupdatelog`
- เขียนตาราง: `insert companypricecompanyprice`, `insert companypricecompanypricematerialtypepriceitem`, `insert companypriceupdatelog`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- URL ภายนอก: `https://thg-api.nggonline.com/latest`, `https://api.nggonline.com/ngg_api/public/api/v1/goldprice`

