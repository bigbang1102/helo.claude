# Setcourse — setcourse / แบบฟอร์มกำหนดหลักสูตรการฝึกอบรม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SetcourseFacade |
| โมดูล | HR |
| ตารางหลัก | `setcoursesetcourse` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `setcoursesetcourse` (UAT ~0 แถว)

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
| course | String | varchar(64) | NO |  |  | หลักสูตรอบรม / course | labelTextL |  |  |
| training_plan | String | varchar(64) | NO |  |  | แผนหลักสูตร / training_plan | radio |  | opt: training_plan |
| training_type | String | varchar(64) | NO |  |  | ประเภทการอบรม / training_type | radio |  | opt: training_type |
| training_objective | String | varchar(64) | NO |  |  | วัตถุประสงค์การฝึกอบรม / training_objective | text |  |  |
| trianee_qualification | String | varchar(64) | NO |  |  | คุณสมบัติผู้ฝึกอบรม / trianee_qualification | text |  |  |
| training_subject | String | varchar(64) | NO |  |  | หัวข้อการฝึกอบรม / training_subject | text |  |  |
| training_content | String | varchar(64) | NO |  |  | เนื้อหาการฝึกอบรม / training_content | text |  |  |
| training_year | Integer | decimal(10,0) | NO | 0 |  | ประจำปี / training_year | textNumber |  |  |
| number_of_batch | Integer | decimal(10,0) | NO | 0 |  | จำนวนรุ่น / number_of_batch | textNumber |  |  |
| trainee_per_batch | Integer | decimal(10,0) | NO | 0 |  | จำนวนผู้เข้าอบรมต่อรุ่น / trainee_per_batch | textNumber |  |  |
| training_hour | Integer | decimal(10,0) | NO | 0 |  | จำนวนชั่วโมงฝึกอบรมทั้งหมด / training_hour | textNumber |  |  |
| requester_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| requester_positionCode | String | varchar(64) | NO |  |  | รหัสตำแหน่ง / requester_positionCode | labelTextL |  |  |
| requester_positionName | String | varchar(64) | NO |  |  | ชื่อตำแหน่ง / requester_positionName | labelTextL |  |  |
| requesterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| requesterCode | String | varchar(64) | NO |  |  | รหัสผู้ขออนุมัติ / requesterCode | labelTextL |  |  |
| requesterName | String | varchar(64) | NO |  |  | ชื่อผู้ขออนุมัติ / requesterName | labelTextL |  |  |
| lecturerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| lecturerCode | String | varchar(64) | NO |  |  | วิทยากร / lecturer | text |  |  |
| lecturerName | String | varchar(64) | NO |  |  |  |  |  |  |
| requester_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| requester_departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / requester_departmentCode | labelTextL |  |  |
| requester_departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / requester_departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COURSE_NO` varchar(64), `COURSE_NAME` varchar(64), `COURSE_NAME_EN` varchar(64), `EMPLOYEE_LEVEL` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE setcoursesetcourse_UIL(TXNO
)

### ScheduleItem — `setcoursesetcoursescheduleitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| batch | String | varchar(64) | NO |  |  | รุ่น / batch | labelText |  |  |
| plan_trainee_count | Integer | decimal(10,0) | NO | 0 |  | ประมาณการจำนวนผู้เข้าร่วมอบรม / plan_trainee_count | eba_labelNumberR |  |  |
| plan_year | Integer | decimal(10,0) | NO | 0 |  | กำหนดการจัดอบรม (ปี) / plan_year | eba_labelNumberR |  |  |
| plan_month | Integer | decimal(10,0) | NO | 0 |  | กำหนดการจัดอบรม (เดือน) / plan_month | select |  | opt: plan_month |
| training_place | String | varchar(64) | NO |  |  | สถานที่ผึกอบรม / training_place | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETCOURSEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETCOURSEID
,DETAILORDERNO
) · UNIQUE SETCOURSE_UIL(SETCOURSEID
,DETAILORDERNO
)

### ExpenseItem — `setcoursesetcourseexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| batch | String | varchar(64) | NO |  |  | รุ่น / batch | labelText |  |  |
| plan_lecturer | Double | decimal(21,5) | NO | 0.00000 |  | ค่าวิทยากร (ประมาณการ) / plan_lecturer | eba_labelNumber2pR |  |  |
| plan_place | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสถานที่ฝึกอบรม (ประมาณการ) / plan_place | eba_labelNumber2pR |  |  |
| plan_accommodation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าที่พัก (ประมาณการ) / plan_accommodation | eba_labelNumber2pR |  |  |
| plan_food | Double | decimal(21,5) | NO | 0.00000 |  | ค่าอาหาร (ประมาณการ) / plan_food | eba_labelNumber2pR |  |  |
| plan_travel | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเดินทาง (ประมาณการ) / plan_travel | eba_labelNumber2pR |  |  |
| plan_miscellaneous | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบ็ดเตล็ด (ประมาณการ) / plan_miscellaneous | eba_labelNumber2pR |  |  |
| plan_total | Double | decimal(21,5) | NO | 0.00000 |  | รวมจำนวนเงินทั้งหมด (ประมาณการ) / plan_total | eba_labelNumber2pR |  |  |
| plan_per_head | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / คน (ประมาณการ) / plan_per_head | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETCOURSEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETCOURSEID
,DETAILORDERNO
) · UNIQUE SETCOURSE_UIL(SETCOURSEID
,DETAILORDERNO
)

### EvaluateItem — `setcoursesetcourseevaluateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| courseevaluateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| courseevaluateCode | String | varchar(64) | NO |  |  | หัวข้อประเมินการฝึกอบรม / courseevaluate | labelText |  |  |
| courseevaluateName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETCOURSEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETCOURSEID
,DETAILORDERNO
) · UNIQUE SETCOURSE_UIL(SETCOURSEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function SetcourseExpenseItemSetcourseExpenseItemplan_total(){_setValue_From_Field('plan_total', (_getValue_From_Field('plan_lecturer')*1.0)+(_getValue_From_Field('plan_place')*1.0)+(_getValue_From_Field('plan_accommodation')*1.0)+(_getValue_From_Field('plan_food')*1.0)+(_getValue_From_Field('plan_travel')*1.0)+(_getValue_From_Field('plan_miscellaneous')*1.0));}

function recal(field) {if(field=='all'){try {SetcourseExpenseItemSetcourseExpenseItemplan_total(); }catch(Exception){}}if(field == 'DeleteItemFormExpenseItem.plan_miscellaneous'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'DeleteItemFormExpenseItem.plan_travel'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'DeleteItemFormExpenseItem.plan_place'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'DeleteItemFormExpenseItem.plan_lecturer'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'DeleteItemFormExpenseItem.plan_food'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'DeleteItemFormExpenseItem.plan_accommodation'){SetcourseExpenseItemSetcourseExpenseItemplan_total();} 
 
 try { flushAllField('DeleteItemFormExpenseItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormExpenseItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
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

function recal(field) {if(field=='all'){try {SetcourseExpenseItemSetcourseExpenseItemplan_total(); }catch(Exception){}}if(field == 'updateMaster.plan_place'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'updateMaster.plan_lecturer'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'updateMaster.plan_miscellaneous'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'updateMaster.plan_food'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'updateMaster.plan_accommodation'){SetcourseExpenseItemSetcourseExpenseItemplan_total();}if(field == 'updateMaster.plan_travel'){SetcourseExpenseItemSetcourseExpenseItemplan_total();} 
 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Setcourse
  standard
    states
    task-list
  business-document name=Setcourse type=Setcourse version=1
    states
    validation enable=true end-date=unbound start-date=05/02/2014 suspend=false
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

