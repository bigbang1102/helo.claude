# Leaveform — Leave Form / ใบลา

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | LeaveformFacade |
| โมดูล | HR |
| ตารางหลัก | `leaveformleaveform` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | LF,Leaveform |
| ใช้ใน BP | GEN_PMS_003_Leaveform |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `leaveformleaveform` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / Description | textarea |  |  |
| hr_comments | String | varchar(64) | NO |  |  | ความเห็น / hr_comments | text |  |  |
| oa_comment | String | varchar(64) | NO |  |  | ความเห็น / oa_comment | text |  |  |
| leavetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| leavetypeCode | String | varchar(64) | NO |  |  | รหัสประเภทการลา / Leave TypeCode | labelTextL |  |  |
| leavetypeName | String | varchar(64) | NO |  |  | ชื่อประเภทการลา / Leave TypeName | labelTextL |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงาน / Employee Code | labelTextL |  |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อพนักงาน / Employee Name | labelTextL |  |  |
| hr_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_employeeCode | String | varchar(64) | NO |  |  | ฝ่ายบุคคล / hr_employee | text |  |  |
| hr_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| oa_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_employeeCode | String | varchar(64) | NO |  |  | หน่วยงานต้นสังกัด / oa_employee | text |  |  |
| oa_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DOCUMENTFORM1` varchar(64), `DOWNLOADDOCUMENTFORM1` varchar(64), `DOCUMENTFORM2` varchar(64), `DOWNLOADDOCUMENTFORM2` varchar(64), `DOCUMENTFORM3` varchar(64), `DOWNLOADDOCUMENTFORM3` varchar(64), `DOCUMENTFORM4` varchar(64), `DOWNLOADDOCUMENTFORM4` varchar(64), `DOCUMENTFORM5` varchar(64), `DOWNLOADDOCUMENTFORM5` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE leaveformleaveform_UIL(TXNO
)

### Detail — `leaveformleaveformdetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| leavedate | Date | date | NO |  |  | วันที่ลา / Leave Date | labelDate |  |  |
| starttime | Timestamp | time | NO |  |  | เวลาเริ่มต้นลา / Starttime | eba_textDateTimeHMS |  |  |
| endtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาสิ้นสุดการลา / Endtime | eba_textDateTimeHMS |  |  |
| starttimestamp | Date | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มต้นลา / Starttime | labelDate |  |  |
| endtimestamp | Date | timestamp | NO | CURRENT_TIMESTAMP |  | สิ้นสุดการลา / Endtime | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| publicholidayID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| publicholidayCode | String | varchar(64) | NO |  |  | publicholiday / PublicHoliday | labelText |  |  |
| publicholidayName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LEAVEFORMID` decimal(10,0)

index: UNIQUE LEAVEFORM_UIL(LEAVEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(LEAVEFORMID
,DETAILORDERNO
)

### AttachItem — `leaveformleaveformattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / Description | textarea |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LEAVEFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE LEAVEFORM_UIL(LEAVEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(LEAVEFORMID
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
business-documents type=Leaveform
  standard
    states
    task-list
  business-document name=Leaveform type=Leaveform version=1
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
  business-document name=LF type=LF version=1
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
      init-attribute-member data-type=red.inf.leaveform.leaveform.LeaveformModel
        attribute data-to=txType data-type=java.lang.String isGroup=false process-expression="LF"
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveform_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  leaveformleaveform A , employeeemployee B, leavetypeleavetype C WHERE  A.LEAVETYPEID = C.ID AND  A.EMPLOYEEID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveform_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveform_L.jrxml`

### `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveformdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.leaveformID  FROM  leaveformleaveformdetail A , holidaycalendarholidaycalendar B WHERE  A.PUBLICHOLIDAYID = B.ID AND LEAVEFORMID=$P{masterid}
```

### `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveformdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveformdetail_L.jrxml`

### `WEB-INF/jsp/leaveform/report/leaveform/leaveform/leaveformleaveform_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveform_L.jrxml`

### `WEB-INF/jsp/leaveform/report/leaveform/leaveform/leaveformleaveform_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/leaveform/form/leaveform/leaveform/leaveformleaveform_L.jrxml`

### `WEB-INF/jsp/leaveform/report/leaveform/leaveform/leaveformleaveformdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.LEAVEFORMID  FROM  leaveformleaveformdetail A , holidaycalendarholidaycalendar B WHERE  A.PUBLICHOLIDAYID = B.ID AND LEAVEFORMID=$P{masterid}
```

### `WEB-INF/jsp/leaveform/report/leaveform/leaveform/leaveformleaveformdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/leaveform/report/leaveform/leaveform/leaveformleaveformdetail_L.jrxml`

