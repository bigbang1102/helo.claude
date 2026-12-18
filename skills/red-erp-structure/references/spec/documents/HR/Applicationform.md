# Applicationform — applicationform / แบบฟอร์มใบสมัครงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ApplicationformFacade |
| โมดูล | HR |
| ตารางหลัก | `applicationformapplicationform` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `applicationformapplicationform` (UAT ~0 แถว)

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
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| candidate_name | String | varchar(64) | NO |  |  | ชื่อผู้สมัคร / candidate_name | labelTextL |  |  |
| applicationform | String | varchar(64) | NO |  |  | แบบฟอร์มใบสมัคร / applicationform | upload |  |  |
| downloadapplicationform | String | varchar(64) | YES |  |  | downloadแบบฟอร์มใบสมัคร / applicationform | downloadfromupload |  | opt: downloadapplicationform |
| identificationcard | String | varchar(64) | NO |  |  | บัตรประชาชน / identificationcard | upload |  |  |
| downloadidentificationcard | String | varchar(64) | YES |  |  | downloadบัตรประชาชน / downloadidentificationcard | downloadfromupload |  | opt: downloadidentificationcard |
| census_registration | String | varchar(64) | NO |  |  | ทะเบียนบ้าน / census_registration | upload |  |  |
| downloadcensus_registration | String | varchar(64) | YES |  |  | downloadทะเบียนบ้าน / downloadcensus_registration | downloadfromupload |  | opt: downloadcensus_registration |
| education | String | varchar(64) | NO |  |  | วุฒิการศึกษา / education | upload |  |  |
| downloadeducation | String | varchar(64) | YES |  |  | downloadวุฒิการศึกษา / downloadeducation | downloadfromupload |  | opt: downloadeducation |
| transcript | String | varchar(64) | NO |  |  | ใบประมวลผลการศึกษา / transcript | upload |  |  |
| downloadtranscript | String | varchar(64) | YES |  |  | downloadใบประมวลผลการศึกษา / downloadtranscript | downloadfromupload |  | opt: downloadtranscript |
| other_document | String | varchar(64) | NO |  |  | สำเนาเอกสารอื่นๆ / other_document | upload |  |  |
| downloadother_document | String | varchar(64) | YES |  |  | downloadสำเนาเอกสารอื่นๆ / downloadother_document | downloadfromupload |  | opt: downloadother_document |
| hr_total_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนรวม / hr_total_score | textNumber2p |  |  |
| hr_average_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนเฉลี่ย / hr_average_score | textNumber2p |  |  |
| hr_strengths | String | varchar(64) | NO |  |  | คุณลักษณะเด่น / hr_strengths | text |  |  |
| hr_short_commings | String | varchar(64) | NO |  |  | คุณลักษณะที่เป็นข้อจำกัด / hr_short_commings | text |  |  |
| hr_general_comments | String | varchar(64) | NO |  |  | ความเห็นทั่วไป / hr_general_comments | text |  |  |
| hr_interview_result | String | varchar(64) | NO |  |  | ผลการสัมภาษณ์กับฝ่ายบุคคล / hr_interview_result | radio |  | opt: hr_interview_result |
| oa_total_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนรวม / oa_total_score | textNumber2p |  |  |
| oa_average_score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนเฉลี่ย / oa_average_score | textNumber2p |  |  |
| oa_strengths | String | varchar(64) | NO |  |  | คุณลักษณะเด่น / oa_strengths | text |  |  |
| oa_short_commings | String | varchar(64) | NO |  |  | คุณลักษณะที่เป็นข้อจำกัด / oa_short_commings | text |  |  |
| oa_general_comments | String | varchar(64) | NO |  |  | ความเห็นทั่วไป / oa_general_comments | text |  |  |
| oa_interview_result | String | varchar(64) | NO |  |  | ผลการสัมภาษณ์กับหน่วยงานต้นสังกัด / oa_interview_result | radio |  | opt: oa_interview_result |
| oa_comment | String | varchar(64) | NO |  |  | ความคิดเห็นเกี่ยวกับการรับผู้สมัครเข้าทำงาน / oa_comment | text |  |  |
| hr_interviewerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_interviewerCode | String | varchar(64) | NO |  |  | ฝ่ายบุคคลผู้สัมภาษณ์ / hr_interviewer | text |  |  |
| hr_interviewerName | String | varchar(64) | NO |  |  |  |  |  |  |
| oa_interviewerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_interviewerCode | String | varchar(64) | NO |  |  | หน่วยงานต้นสังกัดผู้สัมภาษณ์ / oa_interviewer | text |  |  |
| oa_interviewerName | String | varchar(64) | NO |  |  |  |  |  |  |
| apply_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| apply_positionCode | String | varchar(64) | NO |  |  | รหัสตำแหน่งที่สมัคร / apply_positionCode | labelTextL |  |  |
| apply_positionName | String | varchar(64) | NO |  |  | ชื่อตำแหน่งที่สมัคร / apply_positionName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE applicationformapplicationform_UIL(TXNO
)

### HREvaluationItem — `applicationformapplicationformhrevaluationitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| score | String | varchar(64) | NO |  |  | คะแนน / score | labelText |  |  |
| description | String | varchar(64) | NO |  |  | ความเห็นเพิ่มเติม / description | labelText |  |  |
| interviewevaluateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| interviewevaluateCode | String | varchar(64) | NO |  |  | หัวข้อประเมิน / interviewevaluate | labelText |  |  |
| interviewevaluateName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APPLICATIONFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE APPLICATIONFORM_UIL(APPLICATIONFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(APPLICATIONFORMID
,DETAILORDERNO
)

### OAEvaluationItem — `applicationformapplicationformoaevaluationitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| score | String | varchar(64) | NO |  |  | คะแนน / score | labelText |  |  |
| description | String | varchar(64) | NO |  |  | ความเห็นเพิ่มเติม / description | labelText |  |  |
| interviewevaluateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| interviewevaluateCode | String | varchar(64) | NO |  |  | หัวข้อประเมิน / interviewevaluate | labelText |  |  |
| interviewevaluateName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APPLICATIONFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE APPLICATIONFORM_UIL(APPLICATIONFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(APPLICATIONFORMID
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
business-documents type=Applicationform
  standard
    states
    task-list
  business-document name=Applicationform type=Applicationform version=1
    states
    validation enable=true end-date=unbound start-date=30/01/2014 suspend=false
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

