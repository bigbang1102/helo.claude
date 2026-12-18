# Leavetype — ข้อมูลประเภทวันลา / ประเภทวันลา

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | LeavetypeFacade |
| โมดูล | HR |
| ตารางหลัก | `leavetypeleavetype` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `leavetypeleavetype` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสการลา / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อการลา / Notice | labelTextL | Y |  |
| notice | Double | decimal(21,5) | NO | 0.00000 |  | แจ้งล่วงหน้า / description | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย | textarea |  |  |
| withoutpay | String | varchar(64) | NO |  |  | การจ่ายเงิน / remark | radio |  | opt: withoutpay |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE leavetypeleavetype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Leavetype
  standard
    states
    task-list
  business-document name=Leavetype type=Leavetype version=1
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
    init-attribute
      init-attribute-member data-type=red.inf.leavetype.leavetype.LeavetypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_LEAVETYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_LEAVETYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, NOTICE, DESCRIPTION, REMARK

```sql
SELECT A.ID ,A.CODE,A.NAME,A.NOTICE,A.DESCRIPTION,A.REMARK FROM  leavetypeleavetype A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, NOTICE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetype_L.jrxml`

### `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetypeconditionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.leavetypeID  FROM  leavetypeleavetypeconditionitem A , positionposition B WHERE  A.POSITIONID = B.ID AND LEAVETYPEID=$P{masterid}
```

### `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetypeconditionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetypeconditionitem_L.jrxml`

### `WEB-INF/jsp/leavetype/report/leavetype/leavetype/leavetypeleavetype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, NOTICE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetype_L.jrxml`

### `WEB-INF/jsp/leavetype/report/leavetype/leavetype/leavetypeleavetype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, NOTICE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/leavetype/form/leavetype/leavetype/leavetypeleavetype_L.jrxml`

### `WEB-INF/jsp/leavetype/report/leavetype/leavetype/leavetypeleavetypeconditionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.LEAVETYPEID  FROM  leavetypeleavetypeconditionitem A , positionposition B WHERE  A.POSITIONID = B.ID AND LEAVETYPEID=$P{masterid}
```

### `WEB-INF/jsp/leavetype/report/leavetype/leavetype/leavetypeleavetypeconditionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/leavetype/report/leavetype/leavetype/leavetypeleavetypeconditionitem_L.jrxml`

