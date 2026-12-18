# หน้า JSP: `acewebservice/sendcompanypriceprocess/ngg`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/sendcompanypriceprocess/ngg/class_companyprice.jsp`

- 1202 บรรทัด · ตอบ JSON
- อ่านตาราง: `genid`
- เขียนตาราง: `insert companypricecompanyprice`, `insert companypricecompanypricematerialgrouppriceitem`, `insert companypricecompanypricematerialtypepriceitem`

## `acewebservice/sendcompanypriceprocess/ngg/ngg_update_companyprice_callout_process.jsp`

- 528 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`
- อ่านตาราง: `btncsynchronizedprocess`, `nggcompanypriceupdatelog`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert nggcompanypriceupdatelog`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `class_companyprice.jsp`, `send_std_update_companyprice_callout_process.jsp`
- URL ภายนอก: `https://api.nggtrade.com/public/GoldPrice-Api/v1/goldprice/latest`, `http://192.168.24.181:8092/apiutil/ngggoldprice?`, `http://192.168.24.204:8092/apiutil/ngggoldprice?`

