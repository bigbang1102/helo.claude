# หน้า JSP: `acewebservice/automonthend`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/automonthend/auto_monthend_callout_process.jsp`

- 199 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`
- อ่านตาราง: `btncsynchronizedprocess`
- Facade: `PoststockFacade`, `PoststockcompanyFacade`, `MacostFacade`, `MacostcompanyFacade`, `PostgltxFacade`, `PostspecialledgerFacade`, `PostapsubledgerFacade`, `PostarsubledgerFacade`, `PostmemberpointFacade`, `PostgoldsavingFacade`, `PostgoldsavingcompanyFacade`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration/monthend.jsp`, `../../WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration/monthend_serial.jsp`

## `acewebservice/automonthend/monthend_check_mysql8.jsp`

- 373 บรรทัด
- พารามิเตอร์: `dateMM`, `dateYY`, `actionType`

## `acewebservice/automonthend/monthend_process_mysql8.jsp`

- 1027 บรรทัด · ใช้ transaction (autocommit=false)
- พารามิเตอร์: `dateMM`, `dateYY`, `actionType`

