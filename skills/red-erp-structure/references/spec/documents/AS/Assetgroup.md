# Assetgroup — assetgroup / assetgroup

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AssetgroupFacade |
| โมดูล | AS |
| ตารางหลัก | `assetgroupassetgroup` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `assetgroupassetgroup` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสกลุ่มสินทรัพย์ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | กลุ่มสินทรัพย์ / name | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| preventivegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| preventivegroupCode | String | varchar(64) | NO |  |  | กลุ่มบำรุงรักษา / preventivegroup | text |  |  |
| preventivegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | text |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| problemgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| problemgroupCode | String | varchar(64) | NO |  |  | กลุ่มการซ่อม / problemgroup | text |  |  |
| problemgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `BUSINESSENTITYID` decimal(10,0), `BUSINESSENTITYNAME` varchar(250), `BUSINESSENTITYCODE` varchar(250)

index: UNIQUE PRIMARY(ID
) · UNIQUE assetgroupassetgroup_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Assetgroup
  standard
    states
    task-list
  business-document name=Assetgroup type=Assetgroup version=1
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

### `WEB-INF/jsp/assetgroup/form/assetgroup/assetgroup/assetgroupassetgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  assetgroupassetgroup A , problemgroupproblemgroup D, materialgroupmaterialgroup B, preventivegrouppreventivegroup C WHERE  A.PROBLEMGROUPID = D.ID AND  A.PREVENTIVEGROUPID = C.ID AND  A.MATERIALGROUPID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/assetgroup/form/assetgroup/assetgroup/assetgroupassetgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetgroup/form/assetgroup/assetgroup/assetgroupassetgroup_L.jrxml`

### `WEB-INF/jsp/assetgroup/report/assetgroup/assetgroup/assetgroupassetgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetgroup/form/assetgroup/assetgroup/assetgroupassetgroup_L.jrxml`

### `WEB-INF/jsp/assetgroup/report/assetgroup/assetgroup/assetgroupassetgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetgroup/form/assetgroup/assetgroup/assetgroupassetgroup_L.jrxml`

