# Jobform — jobform / ทะเบียนคุมโปรเจค

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobformFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobformjobform` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JB,Jobform |
| ใช้ใน BP | GEN_MW_JobTrack, GEN_MW_JobTrack2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobformjobform` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| project_name | String | varchar(64) | YES |  |  | ชื่อโปรเจค | labelTextL | Y |  |
| project_leadtime | Double | decimal(21,5) | YES |  |  | ระยะเวลาโปรเจค | labelNumber2pR | Y |  |
| project_unit_leadtime | String | varchar(64) | NO |  |  |  | selectsmall |  | opt: project_unit_leadtime |
| project_calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) | textNumber2p |  |  |
| received_date | Date | date | NO |  |  | วันที่เริ่มงาน | textDate |  |  |
| project_start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มโปรเจค | textDateTimeHMS |  |  |
| notify_count | Integer | decimal(10,0) | NO | 0 |  | จำนวนครั้งการแจ้งเตือน | textNumber |  |  |
| project_plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการโปรเจคแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| project_actual_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่โปรเจคแล้วเสร็จ(จริง) | textDateTimeHMS |  |  |
| project_actual_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาที่ใช้ทำงานจริง  | textNumber2p |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| job_leadtime | Double | decimal(21,5) | YES |  |  | ระยะเวลาที่ใช้ (วัน) | textNumber2p |  |  |
| job_unit_leadtime | String | varchar(64) | NO |  |  |  | selectsmall |  | opt: job_unit_leadtime |
| job_calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) | textNumber2p |  |  |
| job_start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงาน | textDateTimeHMS |  |  |
| job_duedate | Date | date | NO |  |  | กำหนดแล้วเสร็จ | textDate |  |  |
| job_plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการงานแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สร้างเอกสารเมื่อ | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้สั่งงาน | text |  |  |
| received_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| received_byCode | String | varchar(64) | NO |  |  | ผู้รับงาน | text | Y |  |
| received_byName | String | varchar(64) | NO |  |  |  |  | Y |  |
| responsible_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| responsible_byCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบงาน | text |  |  |
| responsible_byName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL | Y |  |
| jobstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| jobstatusCode | String | varchar(64) | NO |  |  | สถานะโปรเจค | text |  |  |
| jobstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| jobtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| jobtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทโปรเจค / Code | labelTextL | Y |  |
| jobtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทโปรเจค / Name | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `PROJECT_DUEDATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobformjobform_UIL(TXNO
)

### AttachItem — `jobformjobformattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์ | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBFORM_UIL(JOBFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBFORMID
,DETAILORDERNO
)

### ReminderItem — `jobformjobformreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | ห้วข้อแจ้งเตือน | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBFORM_UIL(JOBFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBFORMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*function*/function Jobformproject_plan_finish_timestamp(){_setValue_From_Field('project_plan_finish_timestamp', MW_004_FINDFINISHPLAN('',_getValue_From_Field('project_start_timestamp'),(_getValue_From_Field('project_calculate_leadtime')*1.0)));}

/*function*/function Jobformproject_start_timestampconstrain(){
  try {
  var chkArr = checkStarttimeMW('',_getValue_From_Field('project_start_timestamp')) /*MW_CHECKSTARTTIME*/
;
  var chkCode = chkArr['code'];
  removeConstrainErrorByField('project_start_timestamp');
  if( chkCode == 'pass' ) {
  } else {
    addConstrainError('project_start_timestamp', '/*'+chkCode+'*/');
    chkConstrain();
    showErrorConstrain();
  }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Jobformproject_plan_finish_timestamp(); }catch(Exception){}try {null(); }catch(Exception){}}if(field == 'updateMaster.project_start_timestamp'){Jobformproject_plan_finish_timestamp();Jobformproject_start_timestampconstrain();}if(field == 'updateMaster.project_calculate_leadtime'){Jobformproject_plan_finish_timestamp();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.project_start_timestamp') {
Jobformproject_start_timestampconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Jobformproject_start_timestampconstrain();/*validate_project_start_timestampconstrain*/}
 function viewConstrain() {
}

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
business-documents type=Jobform
  standard
    states
    task-list
  business-document name=Jobform type=Jobform version=1
    validation enable=true end-date=unbound start-date=17/03/2015 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
    states
    hidden
      attribute-member data-type=red.inf.jobform.jobform.JobformModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=project_actual_finish_date
        attribute hiddentype=hide name=job_received_date
        attribute hiddentype=hide name=job_leadtime
        attribute hiddentype=hide name=job_duedate
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attributes class-name=red.inf.jobform.jobform.JobformAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobform.jobform.JobformReminderItemModel name=ReminderItem
  business-document name=JB type=JB version=1
    validation enable=true end-date=unbound start-date=17/03/2015 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
      init-attribute-member data-type=red.inf.jobform.jobform.JobformModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=received_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=received_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        attribute data-to=responsible_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=responsible_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_JobForm_Initial
    states
    hidden
      attribute-member data-type=red.inf.jobform.jobform.JobformModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=project_calculate_leadtime
        attribute hiddentype=hide name=received_date
        attribute hiddentype=hide name=notify_count
        attribute hiddentype=hide name=project_actual_finish_timestamp
        attribute hiddentype=hide name=project_actual_leadtime
        attribute hiddentype=hide name=job_calculate_leadtime
        attribute hiddentype=hide name=job_start_timestamp
        attribute hiddentype=hide name=job_duedate
        attribute hiddentype=hide name=job_plan_finish_timestamp
        attribute hiddentype=hide name=createtime
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attributes class-name=red.inf.jobform.jobform.JobformAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobform.jobform.JobformReminderItemModel name=ReminderItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=recipientID
          attribute hiddentype=hide name=recipientCode
          attribute hiddentype=hide name=recipientName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_JobForm_Close`, `GEN_MW_P_JobForm_Initial`, `GEN_MW_P_JobForm_Update_From_JobSubmit`, `GEN_MW_P_JobForm_Update_NotifyCount`, `GEN_MW_P_JobForm_Update_RoleOwner`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

