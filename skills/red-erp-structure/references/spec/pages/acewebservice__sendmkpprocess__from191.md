# หน้า JSP: `acewebservice/sendmkpprocess/from191`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/sendmkpprocess/from191/sendmkp_callout_master_process.jsp`

- 526 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `btncsynchronizedprocess`, `materialmaterial`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `sendnapp_master_callout_process.jsp`, `api_process_callout.jsp`, `sendmail_process.jsp`

## `acewebservice/sendmkpprocess/from191/sendnapp_callout_process.jsp`

- 1407 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`, `apiCode`
- อ่านตาราง: `beforepost_pos_modify_summary`, `beforepost_pos_summary`, `btncsynchronizedprocess`, `conditiondataconditiondata`, `conditiondataconditiondatapriceitem`, `materialgroupmaterialgroup`, `materialmaterial`, `materialmaterialassembleitem`, `materialsellprice_summary`, `materialtypematerialtype`, `outstanding_modify_summary`, `outstanding_summary`, `poststockpoststocksummary`, `storagelocationstoragelocation`, `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `delete beforepost_pos_modify_summary`, `delete materialsellprice_summary`, `delete outstanding_modify_summary`, `insert beforepost_pos_modify_summary`, `insert materialsellprice_summary`, `insert outstanding_modify_summary`
- ฟังก์ชันที่เรียก: `MMFunction.updateOutstanding_summary`, `MMFunction.updateBeforepost_pos_summary`, `CoreFunction.getSystemParameter`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `sendcapp_callout_process.jsp`, `api_process_callout.jsp`, `sendmail_process.jsp`

