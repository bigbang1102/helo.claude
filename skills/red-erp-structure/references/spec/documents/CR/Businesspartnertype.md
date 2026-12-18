# Businesspartnertype — BusinessPartnerType / ประเภทบริษัท

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BusinesspartnertypeFacade |
| โมดูล | CR |
| ตารางหลัก | `businesspartnertypebusinesspartnertype` (UAT ~34 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `businesspartnertypebusinesspartnertype` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสบริษัท / code | labelTextLH | Y | opt: code |
| name | String | varchar(50) | YES |  |  | ประเภทบริษัท / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| prename | String | varchar(50) | NO |  |  | คำขึ้นต้น / prename | text |  |  |
| postname | String | varchar(50) | NO |  |  | คำลงท้าย / postname | text |  |  |
| description | String | text | YES |  |  | รายละเอียด / description | textarea | Y |  |
| taxform | String | varchar(64) | NO |  |  | แบบยื่นรายการภาษี / witholdingtax_glaccount | select |  | opt: taxform |
| partnertype | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / partnertype | select |  | opt: partnertype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| witholdingtax_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี (ภาษี) / partnertype | text |  |  |
| witholdingtax_glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TAXGLACCOUNTID` varchar(50), `TAXFORMTYPE` varchar(50), `TXTYPE` varchar(64), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE businesspartnertypebusinesspartnertype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Businesspartnertype
  standard
    states
    task-list
  business-document name=Businesspartnertype type=Businesspartnertype version=1
    validation enable=true end-date=unbound start-date=01/11/2013 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.businesspartnertype.businesspartnertype.BusinesspartnertypeModel
    init-attribute
      init-attribute-member data-type=red.inf.businesspartnertype.businesspartnertype.BusinesspartnertypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_BUSINESSPARTERTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_BUSINESSPARTERTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/businesspartnertype/form/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PRENAME, POSTNAME, TAXGLACCOUNTID, TAXFORMTYPE, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.PRENAME,A.POSTNAME,A.TAXGLACCOUNTID,A.TAXFORMTYPE,A.DESCRIPTION FROM  businesspartnertypebusinesspartnertype A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/businesspartnertype/form/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PRENAME, POSTNAME, TAXGLACCOUNTID, TAXFORMTYPE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/businesspartnertype/form/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_L.jrxml`

### `WEB-INF/jsp/businesspartnertype/report/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PRENAME, POSTNAME, TAXGLACCOUNTID, TAXFORMTYPE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/businesspartnertype/form/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_L.jrxml`

### `WEB-INF/jsp/businesspartnertype/report/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PRENAME, POSTNAME, TAXGLACCOUNTID, TAXFORMTYPE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/businesspartnertype/form/businesspartnertype/businesspartnertype/businesspartnertypebusinesspartnertype_L.jrxml`

