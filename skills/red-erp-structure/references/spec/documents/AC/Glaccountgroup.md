# Glaccountgroup — GLAccountGroup / GLAccountGroup

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GlaccountgroupFacade |
| โมดูล | AC |
| ตารางหลัก | `glaccountgroupglaccountgroup` (UAT ~48 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `glaccountgroupglaccountgroup` (UAT ~48 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสกลุ่มบัญชี / name | labelTextLH | Y | opt: code |
| name | String | varchar(50) | YES |  |  | ชื่อกลุ่มบัญชี / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| description | String | varchar(50) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(64), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE glaccountgroupglaccountgroup_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Glaccountgroup
  standard
    states
    task-list
  business-document name=Glaccountgroup type=Glaccountgroup version=1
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
      init-attribute-member data-type=red.inf.glaccountgroup.glaccountgroup.GlaccountgroupModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_GLACCOUNTGROUP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_GLACCOUNTGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/glaccountgroup/form/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.DESCRIPTION FROM  glaccountgroupglaccountgroup A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/glaccountgroup/form/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/glaccountgroup/form/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_L.jrxml`

### `WEB-INF/jsp/glaccountgroup/report/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/glaccountgroup/form/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_L.jrxml`

### `WEB-INF/jsp/glaccountgroup/report/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/glaccountgroup/form/glaccountgroup/glaccountgroup/glaccountgroupglaccountgroup_L.jrxml`

