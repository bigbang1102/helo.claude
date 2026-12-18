# Shifttime — กะการทำงาน / รอบการทำงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ShifttimeFacade |
| โมดูล | HR |
| ตารางหลัก | `shifttimeshifttime` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `shifttimeshifttime` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| worktype | String | varchar(64) | NO |  |  | ประเภทเวลา / worktype | select |  | opt: worktype |
| starttime | Time | time | NO |  |  | เวลาเริ่มต้น / starttime | textTimeHMS |  |  |
| endtime | Time | time | NO |  |  | เวลาสิ้นสุด / endtime | textTimeHMS |  |  |
| checkintime1 | Time | time | NO |  |  | บันทึกเข้าก่อนได้ / checkintime1 | textTimeHMS |  |  |
| checkintime2 | Time | time | NO |  |  | บันทึกเข้าช้าได้ / checkintime2 | textTimeHMS |  |  |
| checkouttime1 | Time | time | NO |  |  | บันทึกออกก่อนได้ / checkouttime1 | textTimeHMS |  |  |
| checkouttime2 | Time | time | NO |  |  | บันทึกออกช้าได้ / checkouttime2 | textTimeHMS |  |  |
| late_in | Time | time | NO |  |  | สายได้ไม่เกิน / late_in | textTimeHMS |  |  |
| early_out | Time | time | NO |  |  | ออกก่อนได้ไม่เกิน / early_out | textTimeHMS |  |  |
| checkin | Boolean | char(1) | NO | N |  | ลงเวลาเข้า / checkin | boolean |  |  |
| checkout | Boolean | char(1) | NO | N |  | ลงเวลาออก / checkout | boolean |  |  |
| startbreak_time | Time | time | NO |  |  | เวลาเริ่มต้นพัก / startbreak_time | textTimeHMS |  |  |
| endbreak_time | Time | time | NO |  |  | เวลาสิ้นสุดพัก / endbreak_time | textTimeHMS |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE shifttimeshifttime_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Shifttime
  standard
    states
    task-list
  business-document name=Shifttime type=Shifttime version=1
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
      init-attribute-member data-type=red.inf.shifttime.shifttime.ShifttimeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_SHIFTTIME
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_SHIFTTIME`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/shifttime/form/shifttime/shifttime/shifttimeshifttime_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, WORKTYPE, STARTTIME, ENDTIME

```sql
SELECT A.ID ,A.CODE,A.NAME,A.WORKTYPE,A.STARTTIME,A.ENDTIME FROM  shifttimeshifttime A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/shifttime/form/shifttime/shifttime/shifttimeshifttime_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, WORKTYPE, STARTTIME, ENDTIME
- query: เหมือน `WEB-INF/jsp/shifttime/form/shifttime/shifttime/shifttimeshifttime_L.jrxml`

### `WEB-INF/jsp/shifttime/report/shifttime/shifttime/shifttimeshifttime_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, WORKTYPE, STARTTIME, ENDTIME
- query: เหมือน `WEB-INF/jsp/shifttime/form/shifttime/shifttime/shifttimeshifttime_L.jrxml`

### `WEB-INF/jsp/shifttime/report/shifttime/shifttime/shifttimeshifttime_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, WORKTYPE, STARTTIME, ENDTIME
- query: เหมือน `WEB-INF/jsp/shifttime/form/shifttime/shifttime/shifttimeshifttime_L.jrxml`

