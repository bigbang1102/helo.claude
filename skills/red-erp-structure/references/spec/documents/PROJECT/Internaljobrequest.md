# Internaljobrequest — internaljobrequest / ใบของานอื่น

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InternaljobrequestFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `internaljobrequestinternaljobrequest` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | IJQ,Internaljobrequest |
| ใช้ใน BP | GEN_MW_InternalJobRequest |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `internaljobrequestinternaljobrequest` (UAT ~0 แถว)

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
| leadtime | Double | decimal(21,5) | YES |  |  | ระยะเวลาที่ใช้ (วัน) | textNumber2p |  |  |
| unit_leadtime | String | varchar(64) | NO |  |  |  | selectsmall |  | opt: unit_leadtime |
| calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) | textNumber2p | Y |  |
| duedate | Date | date | NO |  |  | วันที่ต้องการ | textDate |  |  |
| mail_to | String | varchar(64) | NO |  |  | ส่งอีเมลให้ | textreferenceconcat |  | opt: referenceconcat_mail_to |
| subject | String | varchar(64) | NO |  |  | เรื่อง | text |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงาน | textDateTimeHMS |  |  |
| plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| actual_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | แล้วเสร็จจริง | textDateTimeHMS |  |  |
| actual_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาที่ใช้ทำงานจริง (ชม.) | textNumber2p |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สร้างเอกสารเมื่อ | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้สั่งงาน | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิที่รับผิดชอบงาน | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| notify_count | Integer | decimal(10,0) | NO | 0 |  | จำนวนครั้งการแจ้งเตือน | textNumber |  |  |
| taskrequestID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taskrequestCode | String | varchar(64) | NO |  |  | รหัสหัวข้องานบริการ / Code | labelTextL | Y |  |
| taskrequestName | String | varchar(64) | NO |  |  | ชื่อหัวข้องานบริการ / Name | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้ของาน / Code | labelTextL | Y |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้ของาน / Name | labelTextL | Y |  |
| send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| send_toCode | String | varchar(64) | NO |  |  | รหัสส่งให้ / Code | labelTextL |  |  |
| send_toName | String | varchar(64) | NO |  |  | ชื่อส่งให้ / Name | labelTextL |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL |  |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `START_TIME` timestamp, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE internaljobrequestinternaljobrequest_UIL(TXNO
)

### AttachItem — `internaljobrequestinternaljobrequestattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| attachfiletypeID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | YES |  |  | ประเภทไฟล์แนบ | labelText |  |  |
| attachfiletypeName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INTERNALJOBREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INTERNALJOBREQUEST_UIL(INTERNALJOBREQUESTID
,DETAILORDERNO
) · UNIQUE PRIMARY(INTERNALJOBREQUESTID
,DETAILORDERNO
)

### ReminderItem — `internaljobrequestinternaljobrequestreminderitem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INTERNALJOBREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INTERNALJOBREQUEST_UIL(INTERNALJOBREQUESTID
,DETAILORDERNO
) · UNIQUE PRIMARY(INTERNALJOBREQUESTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*function*/function Internaljobrequestplan_finish_timestamp(){_setValue_From_Field('plan_finish_timestamp', MW_004_FINDFINISHPLAN(_getValue_From_Field('send_toCode'),_getValue_From_Field('start_timestamp'),(_getValue_From_Field('calculate_leadtime')*1.0)));}

/*function*/function Internaljobrequeststart_timestampconstrain(){if(checkStarttimeMW(_getValue_From_Field('send_toCode'),_getValue_From_Field('start_timestamp')) /*MW_CHECKSTARTTIME*/){removeConstrainError('start_timestamp','checkStarttimeMW($send_toCode$,$start_timestamp$) /*MW_CHECKSTARTTIME*/');}else{addConstrainError('start_timestamp','checkStarttimeMW($send_toCode$,$start_timestamp$) /*MW_CHECKSTARTTIME*/');}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Internaljobrequestplan_finish_timestamp(); }catch(Exception){}}if(field == 'updateMaster.send_toCode'){Internaljobrequestplan_finish_timestamp();}if(field == 'updateMaster.start_timestamp'){Internaljobrequestplan_finish_timestamp();}if(field == 'updateMaster.calculate_leadtime'){Internaljobrequestplan_finish_timestamp();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.start_timestamp') {
Internaljobrequeststart_timestampconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Internaljobrequeststart_timestampconstrain();/*validate_start_timestampconstrain*/}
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
business-documents type=Internaljobrequest
  standard
    states
    task-list
  business-document name=Internaljobrequest type=Internaljobrequest version=1
    states
    validation enable=true end-date=unbound start-date=03/04/2015 suspend=false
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
  business-document name=IJQ type=IJQ version=1
    validation enable=true end-date=unbound start-date=03/04/2015 suspend=false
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
      init-attribute-member data-type=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_InternalJobRequest_Initial
    states
    hidden
      attribute-member data-type=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=actual_finish_timestamp
        attribute hiddentype=hide name=actual_leadtime
        attribute hiddentype=hide name=createtime
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=notify_count
        attribute hiddentype=hide name=customerID
        attributes class-name=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestAttachItemModel name=AttachItem
        attributes class-name=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestReminderItemModel name=ReminderItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_InternalJobRequest_Initial`, `GEN_MW_P_InternalJobRequest_Update_Destination_Owner`, `GEN_MW_P_InternalJobRequest_Update_From_InternalJobDelivery`, `GEN_MW_P_InternalJobRequest_Update_NotifyCount`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

