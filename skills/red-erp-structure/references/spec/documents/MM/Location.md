# Location — Location / Location

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | LocationFacade |
| โมดูล | MM |
| ตารางหลัก | `locationlocation` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `locationlocation` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสสถานที่ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสถานที่ / name | labelTextL | Y |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / address | text |  |  |
| road | String | varchar(64) | NO |  |  | ถนน / road | text |  |  |
| subdistrict | String | varchar(64) | NO |  |  | แขวง/ตำบล / subdistrict | text |  |  |
| district | String | varchar(64) | NO |  |  | เขต/อำเภอ / district | text |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE locationlocation_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Location
  standard
    states
    task-list
  business-document name=Location type=Location version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/location/form/location/location/locationlocation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.ADDRESS_NO,A.ADDRESS_MOO,A.ADDRESS_TROKSOI,A.ADDRESS_ROAD,A.ADDRESS_SUBDISTRICT,A.ADDRESS_DISTRICT,A.ADDRESS_PROVINCE,A.ADDRESS_POSTALCODE,A.ADDRESS_COUNTRY,A.ROAD,A.SUBDISTRICT,A.DISTRICT,A.CITY,A.ZIPCODE,A.COUNTRY,A.TEL,A.FAX,A.DESCRIPTION FROM  locationlocation A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/location/form/location/location/locationlocation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/location/form/location/location/locationlocation_L.jrxml`

### `WEB-INF/jsp/location/report/location/location/locationlocation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/location/form/location/location/locationlocation_L.jrxml`

### `WEB-INF/jsp/location/report/location/location/locationlocation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/location/form/location/location/locationlocation_L.jrxml`

