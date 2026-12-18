# Materialsubgroup — Material SubGroup / ข้อมูลกลุ่มสินค้าย่อย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MaterialsubgroupFacade |
| โมดูล | CR |
| ตารางหลัก | `materialsubgroupmaterialsubgroup` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `materialsubgroupmaterialsubgroup` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสกลุ่มย่อยสินค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่มย่อยสินค้า / usagestatus | labelTextL | Y |  |
| usagestatus | String | varchar(50) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | text |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| mainmaterialID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| mainmaterialCode | String | varchar(64) | NO |  |  | สินค้าหลัก / mainmaterial | text |  |  |
| mainmaterialName | String | varchar(64) | NO |  |  |  |  |  |  |
| kitchenID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kitchenCode | String | varchar(250) | NO |  |  | ครัว / kitchen | text |  |  |
| kitchenName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE materialsubgroupmaterialsubgroup_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Materialsubgroup
  standard
    states
    task-list
  business-document name=Materialsubgroup type=Materialsubgroup version=1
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
      init-attribute-member data-type=red.inf.materialsubgroup.materialsubgroup.MaterialsubgroupModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_MATERIALSUBGROUP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_MATERIALSUBGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  materialsubgroupmaterialsubgroup A , kitchenkitchen C, materialgroupmaterialgroup B WHERE  A.KITCHENID = C.ID AND  A.MATERIALGROUPID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_L.jrxml`

### `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialsubgroupID  FROM  materialsubgroupmaterialsubgroupcondimentitem A , condimentcondiment B WHERE  A.CONDIMENTID = B.ID AND MATERIALSUBGROUPID=$P{masterid}
```

### `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_L.jrxml`

### `WEB-INF/jsp/materialsubgroup/report/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_L.jrxml`

### `WEB-INF/jsp/materialsubgroup/report/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialsubgroup/form/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroup_L.jrxml`

### `WEB-INF/jsp/materialsubgroup/report/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALSUBGROUPID  FROM  materialsubgroupmaterialsubgroupcondimentitem A , condimentcondiment B WHERE  A.CONDIMENTID = B.ID AND MATERIALSUBGROUPID=$P{masterid}
```

### `WEB-INF/jsp/materialsubgroup/report/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/materialsubgroup/report/materialsubgroup/materialsubgroup/materialsubgroupmaterialsubgroupcondimentitem_L.jrxml`

