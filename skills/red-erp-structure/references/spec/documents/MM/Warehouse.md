# Warehouse — Warehouse / Warehouse

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | WarehouseFacade |
| โมดูล | MM |
| ตารางหลัก | `warehousewarehouse` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `warehousewarehouse` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสคลังสินค้า / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อคลังสินค้า / name | labelTextL | Y |  |
| capacity | String | (ไม่มีคอลัมน์) |  |  |  | ขนาดจุ / capacity | text |  |  |
| address | String | (ไม่มีคอลัมน์) |  |  |  | ที่อยู่ / address | text |  |  |
| road | String | (ไม่มีคอลัมน์) |  |  |  | ถนน / road | text |  |  |
| subdistrict | String | (ไม่มีคอลัมน์) |  |  |  | แขวง/ตำบล / subdistrict | text |  |  |
| district | String | (ไม่มีคอลัมน์) |  |  |  | เขต/อำเภอ / district | text |  |  |
| city | String | (ไม่มีคอลัมน์) |  |  |  | จังหวัด / city | text |  |  |
| zipcode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / country | text |  |  |
| tel | String | (ไม่มีคอลัมน์) |  |  |  | เบอร์โทรศัพท์ / tel | text |  |  |
| fax | String | (ไม่มีคอลัมน์) |  |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Warehouse
  standard
    states
    task-list
  business-document name=Warehouse type=Warehouse version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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

### `WEB-INF/jsp/warehouse/form/warehouse/warehouse/warehousewarehouse_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CAPACITY, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.CAPACITY,A.ADDRESS_NO,A.ADDRESS_MOO,A.ADDRESS_TROKSOI,A.ADDRESS_ROAD,A.ADDRESS_SUBDISTRICT,A.ADDRESS_DISTRICT,A.ADDRESS_PROVINCE,A.ADDRESS_POSTALCODE,A.ADDRESS_COUNTRY,A.ROAD,A.SUBDISTRICT,A.DISTRICT,A.CITY,A.ZIPCODE,A.COUNTRY,A.TEL,A.FAX,A.DESCRIPTION FROM  warehousewarehouse A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/warehouse/form/warehouse/warehouse/warehousewarehouse_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CAPACITY, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/warehouse/form/warehouse/warehouse/warehousewarehouse_L.jrxml`

### `WEB-INF/jsp/warehouse/report/warehouse/warehouse/warehousewarehouse_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CAPACITY, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/warehouse/form/warehouse/warehouse/warehousewarehouse_L.jrxml`

### `WEB-INF/jsp/warehouse/report/warehouse/warehouse/warehousewarehouse_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CAPACITY, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/warehouse/form/warehouse/warehouse/warehousewarehouse_L.jrxml`

