# Position — HR-Position / ตำแหน่งงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PositionFacade |
| โมดูล | HR |
| ตารางหลัก | `positionposition` (UAT ~24 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `positionposition` (UAT ~24 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสตำแหน่ง / code | labelTextLH | Y | opt: code |
| name | String | varchar(50) | YES |  |  | ชื่อตำแหน่ง / usagestatus | labelTextL | Y |  |
| usagestatus | String | varchar(50) | YES |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(50) | YES |  |  | คำอธิบาย / description | text |  |  |
| employee_level | String | varchar(64) | NO |  |  | พนักงานระดับ / employee_level | select |  | opt: employee_level |
| competency_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนคุณลักษณะส่วนบุคคล / competency_ratio | textNumber2p |  |  |
| kpi_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนผลการทำงาน / kpi_ratio | textNumber2p |  |  |
| attendace_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนสถิติการมาทำงาน / attendace_ratio | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| comander_position1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| comander_position1Code | String | varchar(64) | NO |  |  | ผู้บังคับบัญชาโดยตรง / comander_position1 | text |  |  |
| comander_position1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| comander_position2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| comander_position2Code | String | varchar(64) | NO |  |  | ผู้บังคับบัญชาระดับสูง / comander_position2 | text |  |  |
| comander_position2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานสังกัด / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `MINIMUMSALARY` decimal(21,5), `MAXIMUMSALARY` decimal(21,5), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(64), `TXTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE positionposition_UIL(CODE
)

### WelfareItem — `positionpositionwelfareitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| welfare_condition | String | varchar(64) | NO |  |  | เงื่อนไขการเบิก / welfare_condition | labelText |  |  |
| max_per_year | Double | decimal(21,5) | NO | 0.00000 |  | อัตราสวัสดิการที่ได้รับไม่เกิน/ปี / max_per_year | eba_labelNumber2pR |  |  |
| max_per_month | Double | decimal(21,5) | NO | 0.00000 |  | อัตราสวัสดิการที่ได้รับไม่เกิน/เดือน / max_per_month | eba_labelNumber2pR |  |  |
| max_per_time | Double | decimal(21,5) | NO | 0.00000 |  | อัตราสวัสดิการที่ได้รับไม่เกิน/ครั้ง / max_per_time | eba_labelNumber2pR |  |  |
| time_per_year | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนครั้งที่สามารถเบิกได้ต่อปี / time_per_year | eba_labelNumber2pR |  |  |
| welfareID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| welfareCode | String | varchar(64) | NO |  |  | สวัสดิการที่ได้รับ / welfare | labelText |  |  |
| welfareName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSITION_UIL(POSITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSITIONID
,DETAILORDERNO
)

### CompetencyItem — `positionpositioncompetencyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| competencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| competencyCode | String | varchar(64) | NO |  |  | คุณลักษณะ / competency | labelText |  |  |
| competencyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSITION_UIL(POSITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSITIONID
,DETAILORDERNO
)

### KpilevelItem — `positionpositionkpilevelitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| level_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนน้ำหนักประเมิน / level_ratio | eba_labelNumber2pR |  |  |
| kpilevelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpilevelCode | String | varchar(64) | NO |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSITION_UIL(POSITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSITIONID
,DETAILORDERNO
)

### KpitopicItem — `positionpositionkpitopicitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| kpilevelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpilevelCode | String | varchar(64) | NO |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | varchar(64) | NO |  |  |  |  |  |  |
| kpitopicID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpitopicCode | String | varchar(64) | NO |  |  | หัวข้อการประเมิน / kpitopic | labelText |  |  |
| kpitopicName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSITION_UIL(POSITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSITIONID
,DETAILORDERNO
)

### RolepositionItem — `positionpositionrolepositionitem` (UAT ~423 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| rolepositionname | String | varchar(64) | NO |  |  | ชื่อตำแหน่งงาน / rolepositionname | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSITIONID` decimal(10,0), `DESCRIPTION` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSITION_UIL(POSITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSITIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Position
  standard
    states
    task-list
  business-document name=Position type=Position version=1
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
      init-attribute-member data-type=red.inf.position.position.PositionModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_POSITION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_POSITION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/position/form/position/position/positionposition_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.DESCRIPTION FROM  positionposition A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/position/form/position/position/positionposition_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/position/form/position/position/positionposition_L.jrxml`

### `WEB-INF/jsp/position/report/position/position/positionposition_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/position/form/position/position/positionposition_L.jrxml`

### `WEB-INF/jsp/position/report/position/position/positionposition_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/position/form/position/position/positionposition_L.jrxml`

