# Jobsubmit — jobsubmit / jobsubmit

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobsubmitFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobsubmitjobsubmit` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JS,Jobsubmit |
| ใช้ใน BP | GEN_MW_JobTrack, GEN_MW_JobTrack2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobsubmitjobsubmit` (UAT ~0 แถว)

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
| duedate | Date | date | NO |  |  | กำหนดแล้วเสร็จ | labelDate | Y |  |
| start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงาน | textDateTimeHMS |  |  |
| plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| actual_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | แล้วเสร็จจริง | labelTextL |  |  |
| actual_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาที่ใช้ทำงานจริง (ชม.) | textNumber2p |  |  |
| leadtime | Double | decimal(21,5) | YES |  |  | ระยะเวลาที่ใช้ | textNumber2p |  |  |
| unit_leadtime | String | varchar(64) | NO |  |  |  | selectsmall |  | opt: unit_leadtime |
| calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) | textNumber2p |  |  |
| mail_to | String | varchar(64) | NO |  |  | ส่งอีเมลให้ | textreferenceconcat |  | opt: referenceconcat_mail_to |
| subject | String | varchar(64) | NO |  |  | เรื่อง | text |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| new_start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงานขั้นตอนถัดไป | textDateTimeHMS |  |  |
| new_plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการแล้วเสร็จขั้นตอนถัดไป (เวลา) | textDateTimeHMS |  |  |
| jq_leadtime | Double | decimal(21,5) | YES |  |  | ระยะเวลา | textNumber2p |  |  |
| jq_unit_leadtime | String | varchar(64) | NO |  |  |  | selectsmall |  | opt: jq_unit_leadtime |
| jq_calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) | textNumber2p |  |  |
| jq_duedate | Date | date | NO |  |  | วันที่ต้องการ | textDate |  |  |
| jq_mail_to | String | varchar(64) | NO |  |  | ส่งอีเมลให้ | textreferenceconcat |  | opt: referenceconcat_jq_mail_to |
| jq_subject | String | varchar(64) | NO |  |  | เรื่อง | text |  |  |
| jq_description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| jq_start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงาน (เวลา) | textDateTimeHMS |  |  |
| jq_plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| jq_actual_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | แล้วเสร็จจริง | textDateTimeHMS |  |  |
| jq_actual_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาที่ใช้ทำงานจริง (ชม.) | textNumber2p |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สร้างเอกสารเมื่อ | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้ส่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้ส่งงาน | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิที่รับงาน | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสใช้งานผู้รับงาน | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภททะเบียนโปรเจค | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขทะเบียนโปรเจค | text |  |  |
| jq_taskrequestID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| jq_taskrequestCode | String | varchar(64) | NO |  |  | หัวข้องานบริการ | text |  |  |
| jq_taskrequestName | String | varchar(64) | NO |  |  |  |  |  |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้เปลี่ยน / Code | labelTextL | Y |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้เปลี่ยน / Name | labelTextL | Y |  |
| send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| send_toCode | String | varchar(64) | NO |  |  | ส่งให้ | text |  |  |
| send_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| jq_send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| jq_send_toCode | String | varchar(64) | NO |  |  | ส่งให้ | text |  |  |
| jq_send_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL | Y |  |
| current_jobstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| current_jobstatusCode | String | varchar(64) | NO |  |  | รหัสสถานะปัจจุบัน / Code | labelTextL | Y |  |
| current_jobstatusName | String | varchar(64) | NO |  |  | ชื่อสถานะปัจจุบัน / Name | labelTextL | Y |  |
| new_jobstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| new_jobstatusCode | String | varchar(64) | NO |  |  | รหัสสถานะงานใหม่ / Code | labelTextL | Y |  |
| new_jobstatusName | String | varchar(64) | NO |  |  | ชื่อสถานะงานใหม่ / Name | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobsubmitjobsubmit_UIL(TXNO
)

### AttachItem — `jobsubmitjobsubmitattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์ | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBSUBMIT_UIL(JOBSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBSUBMITID
,DETAILORDERNO
)

### ReminderItem — `jobsubmitjobsubmitreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | เรื่อง | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBSUBMIT_UIL(JOBSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBSUBMITID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*function*/function Jobsubmitjq_plan_finish_timestamp(){_setValue_From_Field('jq_plan_finish_timestamp', MW_004_FINDFINISHPLAN(_getValue_From_Field('jq_send_toCode'),_getValue_From_Field('jq_start_timestamp'),(_getValue_From_Field('jq_calculate_leadtime')*1.0)));}

/*function*/function Jobsubmitjq_start_timestampconstrain(){if(checkStarttimeMW(_getValue_From_Field('jq_send_toCode'),_getValue_From_Field('jq_start_timestamp')) /*MW_CHECKSTARTTIME*/){removeConstrainError('jq_start_timestamp','checkStarttimeMW($jq_send_toCode$,$jq_start_timestamp$) /*MW_CHECKSTARTTIME*/');}else{addConstrainError('jq_start_timestamp','checkStarttimeMW($jq_send_toCode$,$jq_start_timestamp$) /*MW_CHECKSTARTTIME*/');}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Jobsubmitjq_plan_finish_timestamp(); }catch(Exception){}}if(field == 'updateMaster.jq_send_toCode'){Jobsubmitjq_plan_finish_timestamp();}if(field == 'updateMaster.jq_calculate_leadtime'){Jobsubmitjq_plan_finish_timestamp();}if(field == 'updateMaster.jq_start_timestamp'){Jobsubmitjq_plan_finish_timestamp();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.jq_start_timestamp') {
Jobsubmitjq_start_timestampconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Jobsubmitjq_start_timestampconstrain();/*validate_jq_start_timestampconstrain*/}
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
business-documents type=Jobsubmit
  standard
    states
    task-list
  business-document name=Jobsubmit type=Jobsubmit version=1
    states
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
  business-document name=JS type=JS version=1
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
      init-attribute-member businessdocument-from=JB data-type=red.inf.jobsubmit.jobsubmit.JobsubmitModel documenttype-from=Jobform inittype=one2many item-from=Master
        attribute data-from=job_start_timestamp data-to=start_timestamp data-type=java.sql.Timestamp isGroup=false
        attribute data-from=job_plan_finish_timestamp data-to=plan_finish_timestamp data-type=java.sql.Timestamp isGroup=false
        attribute data-to=actual_finish_timestamp data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=jq_plan_finish_timestamp data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=jq_actual_finish_timestamp data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=new_start_timestamp data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=new_plan_finish_timestamp data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        attribute data-from=jobstatusCode data-to=current_jobstatusCode data-type=java.lang.String isGroup=false
        attribute data-from=jobstatusName data-to=current_jobstatusName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_JobSubmit_Initial_From_JobForm
    states
    hidden
      attribute-member data-type=red.inf.jobsubmit.jobsubmit.JobsubmitModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=calculate_leadtime
        attribute hiddentype=hide name=duedate
        attribute hiddentype=hide name=start_timestamp
        attribute hiddentype=hide name=plan_finish_timestamp
        attribute hiddentype=hide name=actual_finish_timestamp
        attribute hiddentype=hide name=actual_leadtime
        attribute hiddentype=hide name=subject
        attribute hiddentype=hide name=jq_calculate_leadtime
        attribute hiddentype=hide name=jq_duedate
        attribute hiddentype=hide name=jq_subject
        attribute hiddentype=hide name=jq_actual_finish_timestamp
        attribute hiddentype=hide name=jq_actual_leadtime
        attribute hiddentype=hide name=createtime
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attributes class-name=red.inf.jobsubmit.jobsubmit.JobsubmitAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobsubmit.jobsubmit.JobsubmitReminderItemModel name=ReminderItem
          attribute hiddentype=hide name=recipientID
          attribute hiddentype=hide name=recipientCode
          attribute hiddentype=hide name=recipientName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_JobSubmit_Initial_From_JobForm`, `GEN_MW_P_JobSubmit_Update_AfterCreate`, `GEN_MW_P_JobSubmit_Update_Destination_Owner`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

