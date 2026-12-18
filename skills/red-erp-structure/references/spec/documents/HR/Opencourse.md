# Opencourse — opencourse / แบบฟอร์มเปิดหลักสูตรการฝึกอบรม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | OpencourseFacade |
| โมดูล | HR |
| ตารางหลัก | `opencourseopencourse` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `opencourseopencourse` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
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
| batch | String | varchar(64) | NO |  |  | รุ่น / batch | text |  |  |
| apply_from_date | Date | date | NO |  |  | วันที่เริ่มรับสมัคร / apply_from_date | textDate |  |  |
| apply_to_date | Date | date | NO |  |  | วันที่สิ้นสุดการรับสมัคร / apply_to_date | labelDate |  |  |
| start_date | Date | date | NO |  |  | วันที่เริ่มการอบรม / start_date | labelDate |  |  |
| finish_date | Date | date | NO |  |  | วันที่สิ้นสุดการอบรม / finish_date | labelDate |  |  |
| training_plan | String | varchar(64) | NO |  |  | แผนหลักสูตร / training_plan | radio |  | opt: training_plan |
| training_type | String | varchar(64) | NO |  |  | ประเภทการอบรม / training_type | radio |  | opt: training_type |
| employee_level | String | varchar(64) | NO |  |  | ระดับหลักสูตร / employee_level | select |  | opt: employee_level |
| training_objective | String | varchar(64) | NO |  |  | วัตถุประสงค์การฝึกอบรม / training_objective | text |  |  |
| trianee_qualification | String | varchar(64) | NO |  |  | คุณสมบัติผู้ฝึกอบรม / trianee_qualification | text |  |  |
| training_subject | String | varchar(64) | NO |  |  | หัวข้อการฝึกอบรม / training_subject | text |  |  |
| training_content | String | varchar(64) | NO |  |  | เนื้อหาการฝึกอบรม / training_content | text |  |  |
| trainee_count | Integer | decimal(10,0) | NO | 0 |  | จำนวนที่รับ / trainee_count | textNumber |  |  |
| training_hour | Integer | decimal(10,0) | NO | 0 |  | จำนวนชั่วโมงฝึกอบรมทั้งหมด / training_hour | textNumber |  |  |
| training_place | String | varchar(64) | NO |  |  | สถานที่อบรม / training_place | text |  |  |
| plan_lecturer | Double | decimal(21,5) | NO | 0.00000 |  | ค่าวิทยากร (ประมาณการ) / plan_lecturer | textNumber2p |  |  |
| plan_place | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสถานที่ฝึกอบรม (ประมาณการ) / plan_place | textNumber2p |  |  |
| plan_accommodation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าที่พัก (ประมาณการ) / plan_accommodation | textNumber2p |  |  |
| plan_food | Double | decimal(21,5) | NO | 0.00000 |  | ค่าอาหาร (ประมาณการ) / plan_food | textNumber2p |  |  |
| plan_travel | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเดินทาง (ประมาณการ) / plan_travel | textNumber2p |  |  |
| plan_miscellaneous | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบ็ดเตล็ด (ประมาณการ) / plan_miscellaneous | textNumber2p |  |  |
| plan_total | Double | decimal(21,5) | NO | 0.00000 |  | รวมจำนวนเงินทั้งหมด (ประมาณการ) / plan_total | textNumber2p |  |  |
| plan_per_head | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / คน (ประมาณการ) / plan_per_head | textNumber2p |  |  |
| actual_lecturer | Double | decimal(21,5) | NO | 0.00000 |  | ค่าวิทยากร (ตามจริง) / actual_lecturer | textNumber2p |  |  |
| actual_place | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสถานที่ฝึกอบรม (ตามจริง) / actual_place | textNumber2p |  |  |
| actual_accommodation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าที่พัก (ตามจริง) / actual_accommodation | textNumber2p |  |  |
| actual_food | Double | decimal(21,5) | NO | 0.00000 |  | ค่าอาหาร (ตามจริง) / actual_food | textNumber2p |  |  |
| actual_travel | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเดินทาง (ตามจริง) / actual_travel | textNumber2p |  |  |
| actual_miscellaneous | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบ็ดเตล็ด (ตามจริง) / actual_miscellaneous | textNumber2p |  |  |
| actual_total | Double | decimal(21,5) | NO | 0.00000 |  | รวมจำนวนเงินทั้งหมด (ตามจริง) / actual_total | textNumber2p |  |  |
| actual_per_head | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / คน (ตามจริง) / actual_per_head | textNumber2p |  |  |
| lecturerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| lecturerCode | String | varchar(64) | NO |  |  | วิทยากร / lecturer | text |  |  |
| lecturerName | String | varchar(64) | NO |  |  |  |  |  |  |
| courseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| courseCode | String | varchar(64) | NO |  |  | หลักสูตรการฝึกอบรม / course | text |  |  |
| courseName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE opencourseopencourse_UIL(TXNO
)

### ScheduleItem — `opencourseopencoursescheduleitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| episode | String | varchar(64) | NO |  |  | ครั้งที่ / episode | labelText |  |  |
| start_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่เริ่มการอบรม / start_date | labelDate |  |  |
| finish_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่สิ้นสุดการอบรม / finish_date | labelDate |  |  |
| hour_duration | Integer | decimal(10,0) | NO | 0 |  | ระยะเวลา (นาที) / hour_duration | eba_labelNumberR |  |  |
| course_content | String | varchar(64) | NO |  |  | เนิ้อหาการอบรม / course_content | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OPENCOURSEID` decimal(10,0)

index: UNIQUE OPENCOURSE_UIL(OPENCOURSEID
,DETAILORDERNO
) · UNIQUE PRIMARY(OPENCOURSEID
,DETAILORDERNO
)

### CandidateItem — `opencourseopencoursecandidateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employee_level | String | varchar(64) | NO |  |  | ระดับหลักสูตร / employee_level | select |  | opt: employee_level |
| apply_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่สมัคร / apply_date | eba_textDateTimeHMS |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| candidateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| candidateCode | String | varchar(64) | NO |  |  | ผู้สมัคร / candidate | labelText |  |  |
| candidateName | String | varchar(64) | NO |  |  |  |  |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / position | labelText |  |  |
| positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | labelText |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OPENCOURSEID` decimal(10,0)

index: UNIQUE OPENCOURSE_UIL(OPENCOURSEID
,DETAILORDERNO
) · UNIQUE PRIMARY(OPENCOURSEID
,DETAILORDERNO
)

### EvaluateItem — `opencourseopencourseevaluateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนน / score | eba_labelNumber2pR |  |  |
| suggestion | String | varchar(64) | NO |  |  | ข้อเสนอแนะ / suggestion | labelText |  |  |
| courseevaluateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| courseevaluateCode | String | varchar(64) | NO |  |  | หัวข้อประเมินการฝึกอบรม / courseevaluate | labelText |  |  |
| courseevaluateName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OPENCOURSEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OPENCOURSE_UIL(OPENCOURSEID
,DETAILORDERNO
) · UNIQUE PRIMARY(OPENCOURSEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Opencourseactual_total(){_setValue_From_Field('actual_total', (_getValue_From_Field('actual_lecturer')*1.0)+(_getValue_From_Field('actual_place')*1.0)+(_getValue_From_Field('actual_accommodation')*1.0)+(_getValue_From_Field('actual_food')*1.0)+(_getValue_From_Field('actual_travel')*1.0)+(_getValue_From_Field('actual_miscellaneous')*1.0));}

function Opencourseplan_total(){_setValue_From_Field('plan_total', (_getValue_From_Field('plan_lecturer')*1.0)+(_getValue_From_Field('plan_place')*1.0)+(_getValue_From_Field('plan_accommodation')*1.0)+(_getValue_From_Field('plan_food')*1.0)+(_getValue_From_Field('plan_travel')*1.0)+(_getValue_From_Field('plan_miscellaneous')*1.0));}

function recal(field) {if(field=='all'){try {Opencourseplan_total(); }catch(Exception){}try {null(); }catch(Exception){}}if(field == 'updateMaster.plan_place'){Opencourseplan_total();}if(field == 'updateMaster.actual_lecturer'){Opencourseactual_total();}if(field == 'updateMaster.actual_travel'){Opencourseactual_total();}if(field == 'updateMaster.actual_food'){Opencourseactual_total();}if(field == 'updateMaster.plan_lecturer'){Opencourseplan_total();}if(field == 'updateMaster.actual_miscellaneous'){Opencourseactual_total();}if(field == 'updateMaster.plan_miscellaneous'){Opencourseplan_total();}if(field == 'updateMaster.plan_food'){Opencourseplan_total();}if(field == 'updateMaster.plan_accommodation'){Opencourseplan_total();}if(field == 'updateMaster.actual_accommodation'){Opencourseactual_total();}if(field == 'updateMaster.actual_place'){Opencourseactual_total();}if(field == 'updateMaster.plan_travel'){Opencourseplan_total();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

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
business-documents type=Opencourse
  standard
    states
    task-list
  business-document name=Opencourse type=Opencourse version=1
    states
    validation enable=true end-date=unbound start-date=06/02/2014 suspend=false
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

