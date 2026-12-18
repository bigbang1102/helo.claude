# Holidaygroup — CR-กลุ่มวันหยุด(Holidaygroup) / รูปแบบวันหยุด

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | HolidaygroupFacade |
| โมดูล | HR |
| ตารางหลัก | `holidaygroupholidaygroup` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `holidaygroupholidaygroup` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสปฏิทิน / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | holidaygroup / Holidaygroup | labelTextL | Y |  |
| calendaryear | String | varchar(64) | NO |  |  | ปีปฏิทิน / description | labelTextL |  |  |
| type | String | varchar(45) | NO |  |  | ประเภทการหยุด / description | labelTextL |  | opt: type |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | textarea |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / remark | select |  | opt: usagestatus |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE holidaygroupholidaygroup_UIL(CODE
)

### HolidayItem — `holidaygroupholidaygroupholidayitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | textarea |  |  |
| holidayitemnameID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| holidayitemnameCode | String | varchar(64) | NO |  |  | วันหยุด / holidayitemname | labelText |  |  |
| holidayitemnameName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `HOLIDAYGROUPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE HOLIDAYGROUP_UIL(HOLIDAYGROUPID
,DETAILORDERNO
) · UNIQUE PRIMARY(HOLIDAYGROUPID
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
business-documents type=Holidaygroup
  standard
    states
    task-list
  business-document name=Holidaygroup type=Holidaygroup version=1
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
      init-attribute-member data-type=red.inf.holidaygroup.holidaygroup.HolidaygroupModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_HOLIDAYGROUP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_HOLIDAYGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CALENDARYEAR, TYPE, DESCRIPTION, REMARK

```sql
SELECT A.ID ,A.CODE,A.CALENDARYEAR,A.TYPE,A.DESCRIPTION,A.REMARK FROM  holidaygroupholidaygroup A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CALENDARYEAR, TYPE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroup_L.jrxml`

### `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.holidaygroupID  FROM  holidaygroupholidaygroupholidayitem A , holidaycalendarholidaycalendar B WHERE  A.HOLIDAYITEMNAMEID = B.ID AND HOLIDAYGROUPID=$P{masterid}
```

### `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_L.jrxml`

### `WEB-INF/jsp/holidaygroup/report/holidaygroup/holidaygroup/holidaygroupholidaygroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CALENDARYEAR, TYPE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroup_L.jrxml`

### `WEB-INF/jsp/holidaygroup/report/holidaygroup/holidaygroup/holidaygroupholidaygroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CALENDARYEAR, TYPE, DESCRIPTION, REMARK
- query: เหมือน `WEB-INF/jsp/holidaygroup/form/holidaygroup/holidaygroup/holidaygroupholidaygroup_L.jrxml`

### `WEB-INF/jsp/holidaygroup/report/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.HOLIDAYGROUPID  FROM  holidaygroupholidaygroupholidayitem A , holidaycalendarholidaycalendar B WHERE  A.HOLIDAYITEMNAMEID = B.ID AND HOLIDAYGROUPID=$P{masterid}
```

### `WEB-INF/jsp/holidaygroup/report/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/holidaygroup/report/holidaygroup/holidaygroup/holidaygroupholidaygroupholidayitem_L.jrxml`

