# Evaluateform — evaluateform / แบบฟอร์มประเมินผลการปฏิบัติงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | EvaluateformFacade |
| โมดูล | HR |
| ตารางหลัก | `evaluateformevaluateform` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `evaluateformevaluateform` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| employee_level | String | varchar(64) | NO |  |  | ระดับพนักงาน / employee_level | labelTextL |  | opt: employee_level |
| start_date | Date | date | NO |  |  | ผลการปฏิบัติงานตั้งแต่วันที่ / start_date | textDate |  |  |
| end_date | Date | date | NO |  |  | ผลการปฏิบัติงานถึงวันที่ / end_date | textDate |  |  |
| competency_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนคุณลักษณะส่วนบุคคล / competency_ratio | textNumber2p |  |  |
| kpi_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนผลการทำงาน / kpi_ratio | textNumber2p |  |  |
| attendace_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนสถิติการทำงาน / attendace_ratio | textNumber2p |  |  |
| late_time | Integer | decimal(10,0) | NO | 0 |  | จำนวนครั้ง/สาย / late_time | textNumber |  |  |
| late_minute | Integer | decimal(10,0) | NO | 0 |  | จำนวนนาทีสาย / late_minute | textNumber |  |  |
| sick_day | Integer | decimal(10,0) | NO | 0 |  | จำนวนลาป่วย(วัน) / sick_day | textNumber |  |  |
| sick_withoutpay_day | Integer | decimal(10,0) | NO | 0 |  | จำนวนลาป่วยไม่จ่ายค่าจ้าง(วัน) / sick_withoutpay_day | textNumber |  |  |
| leave_day | Integer | decimal(10,0) | NO | 0 |  | จำนวนลากิจ(วัน) / leave_day | textNumber |  |  |
| leave_withoutpay_day | Integer | decimal(10,0) | NO | 0 |  | จำนวนลากิจไม่จ่ายค่าจ้าง(วัน) / leave_withoutpay_day | textNumber |  |  |
| attendace_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนจากสถิติการทำงาน / attendace_score | textNumber2p |  |  |
| competency_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนจากคุณลักษณะส่วนตัว / competency_score | textNumber2p |  |  |
| kpi_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนจากผลการปฏิบัติงาน / kpi_score | textNumber2p |  |  |
| total_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนรวม / total_score | textNumber2p |  |  |
| commander_comment | String | varchar(64) | NO |  |  | ความเห็นจากผู้บังคับบัญชา / commander_comment | text |  |  |
| hr_comment | String | varchar(64) | NO |  |  | ความเห็นจากฝ่ายบุคคล / hr_comment | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| payrollareaID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payrollareaCode | String | varchar(64) | NO |  |  | รหัสPayRoll Area / payrollareaCode | labelTextL |  |  |
| payrollareaName | String | varchar(64) | NO |  |  | ชื่อPayRoll Area / payrollareaName | labelTextL |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | รหัสประเภทการจ้างงาน / employeetypeCode | labelTextL |  |  |
| employeetypeName | String | varchar(64) | NO |  |  | ชื่อประเภทการจ้างงาน / employeetypeName | labelTextL |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | รหัสตำแหน่งงาน / positionCode | labelTextL |  |  |
| positionName | String | varchar(64) | NO |  |  | ชื่อตำแหน่งงาน / positionName | labelTextL |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงานผู้ถูกประเมิน / employeeCode | labelTextL |  |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อพนักงานผู้ถูกประเมิน / employeeName | labelTextL |  |  |
| commanderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| commanderCode | String | varchar(64) | NO |  |  | ผู้บังคับบัญชา / commander | text |  |  |
| commanderName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_officerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_officerCode | String | varchar(64) | NO |  |  | พนักงานฝ่ายบุคคล / hr_officer | text |  |  |
| hr_officerName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE evaluateformevaluateform_UIL(TXNO
)

### CompetencyItem — `evaluateformevaluateformcompetencyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| scoring_criteria | String | varchar(64) | NO |  |  | เกณฑ์การให้คะแนน / description | labelText |  |  |
| self_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนประเมินตนเอง / self_score | eba_labelNumber2pR |  |  |
| self_comment | Double | decimal(21,5) | NO | 0.00000 |  | ความเห็นของพนักงานผู้ถูกประเมิน / self_comment | eba_labelNumber2pR |  |  |
| commander_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนผู้บังคับบัญชาประเมิน / commander_score | eba_labelNumber2pR |  |  |
| commander_comment | String | varchar(64) | NO |  |  | ความเห็นจากผู้บังคับบัญชา / commander_comment | text |  |  |
| competencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| competencyCode | String | varchar(64) | NO |  |  | คุณลักษณะ / kpilevel | labelText |  |  |
| competencyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EVALUATEFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EVALUATEFORM_UIL(EVALUATEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(EVALUATEFORMID
,DETAILORDERNO
)

### KpilevelItem — `evaluateformevaluateformkpilevelitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| level_ratio | Double | decimal(21,5) | NO | 0.00000 |  | สัดส่วนน้ำหนักประเมิน / level_ratio | eba_labelNumber2pR |  |  |
| kpilevelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpilevelCode | String | varchar(64) | NO |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EVALUATEFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EVALUATEFORM_UIL(EVALUATEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(EVALUATEFORMID
,DETAILORDERNO
)

### KpitopicItem — `evaluateformevaluateformkpitopicitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| scoring_criteria | String | varchar(64) | NO |  |  | เกณฑ์การให้คะแนน / description | labelText |  |  |
| self_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนประเมินตนเอง / self_score | eba_labelNumber2pR |  |  |
| self_comment | Double | decimal(21,5) | NO | 0.00000 |  | ความเห็นของพนักงานผู้ถูกประเมิน / self_comment | eba_labelNumber2pR |  |  |
| commander_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนผู้บังคับบัญชาประเมิน / commander_score | eba_labelNumber2pR |  |  |
| commander_comment | String | varchar(64) | NO |  |  | ความเห็นจากผู้บังคับบัญชา / commander_comment | text |  |  |
| kpilevelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpilevelCode | String | varchar(64) | NO |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | varchar(64) | NO |  |  |  |  |  |  |
| kpitopicID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kpitopicCode | String | varchar(64) | NO |  |  | หัวข้อการประเมิน / kpitopic | labelText |  |  |
| kpitopicName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EVALUATEFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EVALUATEFORM_UIL(EVALUATEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(EVALUATEFORMID
,DETAILORDERNO
)

### DocumentItem — `evaluateformevaluateformdocumentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| document | String | varchar(64) | NO |  |  | เอกสาร / document | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EVALUATEFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EVALUATEFORM_UIL(EVALUATEFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(EVALUATEFORMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Evaluateform
  standard
    states
    task-list
  business-document name=Evaluateform type=Evaluateform version=1
    states
    validation enable=true end-date=unbound start-date=07/02/2014 suspend=false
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

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AutoCreateEvaluateformByEvaluateprofile`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

