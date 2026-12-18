# Vendorgroup — PC- ข้อมูลกลุ่มผู้ขาย(Vendorgroup) / กลุ่มผู้ขาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | VendorgroupFacade |
| โมดูล | CR |
| ตารางหลัก | `vendorgroupvendorgroup` (UAT ~20 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `vendorgroupvendorgroup` (UAT ~20 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสผู้ขาย / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่มผู้ขาย / usagestatus | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL | Y | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / vendortype | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| vendortypeID | Integer | decimal(10,0) | YES | 0 |  |  |  | Y |  |
| vendortypeCode | String | varchar(64) | YES |  |  | ประเภทผู้ขาย / vendortype | text | Y |  |
| vendortypeName | String | varchar(64) | YES |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `CREDITTERM` decimal(10,0), `DISCOUNTRATE` decimal(21,5), `CREDIT_TERM` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE vendorgroupvendorgroup_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Vendorgroup
  standard
    states
    task-list
  business-document name=Vendorgroup type=Vendorgroup version=1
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
    init-attribute
      init-attribute-member data-type=red.inf.vendorgroup.vendorgroup.VendorgroupModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_VENDORGROUP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PC_INITIAL_VENDORGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/vendorgroup/form/vendorgroup/vendorgroup/vendorgroupvendorgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CREDITTERM, DISCOUNTRATE, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.CREDITTERM,A.DISCOUNTRATE,A.DESCRIPTION FROM  vendorgroupvendorgroup A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/vendorgroup/form/vendorgroup/vendorgroup/vendorgroupvendorgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CREDITTERM, DISCOUNTRATE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/vendorgroup/form/vendorgroup/vendorgroup/vendorgroupvendorgroup_L.jrxml`

### `WEB-INF/jsp/vendorgroup/report/vendorgroup/vendorgroup/vendorgroupvendorgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CREDITTERM, DISCOUNTRATE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/vendorgroup/form/vendorgroup/vendorgroup/vendorgroupvendorgroup_L.jrxml`

### `WEB-INF/jsp/vendorgroup/report/vendorgroup/vendorgroup/vendorgroupvendorgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CREDITTERM, DISCOUNTRATE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/vendorgroup/form/vendorgroup/vendorgroup/vendorgroupvendorgroup_L.jrxml`

