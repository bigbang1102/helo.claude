# Termofpaymentkey — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TermofpaymentkeyFacade |
| โมดูล | CR |
| ตารางหลัก | `termofpaymentkeytermofpaymentkey` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `termofpaymentkeytermofpaymentkey` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(100) | NO |  |  | รูปแบบเทอมการชำระ / code | labelTextLH | Y | opt: code |
| name | String | varchar(100) | NO |  |  | คำอธิบาย / name | labelTextL | Y |  |
| businessdocument | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการซื้อ / ขาย / businessdocument | text |  |  |
| materialgroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialgroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มสินค้า / materialgroup | text |  |  |
| materialgroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customergroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customergroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorgroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorgroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มผู้ขาย / vendorgroup | text |  |  |
| vendorgroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Termofpaymentkey
  standard
    states
    task-list
  business-document name=Termofpaymentkey type=Termofpaymentkey version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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

### `WEB-INF/jsp/termofpaymentkey/form/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BUSINESSDOCUMENT, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME

```sql
SELECT A.ID ,A.CODE,A.NAME,A.BUSINESSDOCUMENT,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,D.CODE AS DCODE,D.NAME AS DNAME FROM  termofpaymentkeytermofpaymentkey A , materialgroupmaterialgroup B, vendorgroupvendorgroup D, customergroupcustomergroup C WHERE  A.VENDORGROUPID = D.ID AND  A.CUSTOMERGROUPID = C.ID AND  A.MATERIALGROUPID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/termofpaymentkey/form/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BUSINESSDOCUMENT, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/termofpaymentkey/form/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_L.jrxml`

### `WEB-INF/jsp/termofpaymentkey/report/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BUSINESSDOCUMENT, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/termofpaymentkey/form/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_L.jrxml`

### `WEB-INF/jsp/termofpaymentkey/report/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BUSINESSDOCUMENT, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/termofpaymentkey/form/termofpaymentkey/termofpaymentkey/termofpaymentkeytermofpaymentkey_L.jrxml`

