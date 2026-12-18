# Jobdelivery — jobdelivery / jobdelivery

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobdeliveryFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobdeliveryjobdelivery` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JD,JDI,Jobdelivery |
| ใช้ใน BP | GEN_MW_JobRequest, GEN_MW_JobTrack, GEN_MW_JobTrack2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobdeliveryjobdelivery` (UAT ~0 แถว)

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
| mail_to | String | varchar(64) | NO |  |  | ส่งอีเมลให้ | textreferenceconcat |  | opt: referenceconcat_mail_to |
| subject | String | varchar(64) | NO |  |  | เรื่อง | labelTextL |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| start_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มงาน | textDateTimeHMS |  |  |
| plan_finish_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ประมาณการแล้วเสร็จ (เวลา) | textDateTimeHMS |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สร้างเมื่อ | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้ส่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้ส่งงาน | text |  |  |
| user_sender | String | varchar(64) | NO |  |  | รหัสใช้งานผู้ส่งงาน | text |  |  |
| role_sender | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้ส่งงาน | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบของาน | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่ใบของาน | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภททะเบียนโปรเจค | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขทะเบียนโปรเจค | text |  |  |
| taskrequestID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taskrequestCode | String | varchar(64) | NO |  |  | รหัสหัวข้องาน / Code | labelTextL | Y |  |
| taskrequestName | String | varchar(64) | NO |  |  | ชื่อหัวข้องาน / Name | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issue_byCode | String | varchar(64) | NO |  |  | ผู้ของาน | text |  |  |
| issue_byName | String | varchar(64) | NO |  |  |  |  |  |  |
| send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| send_toCode | String | varchar(64) | NO |  |  | รหัสส่งให้ / Code | labelTextL | Y |  |
| send_toName | String | varchar(64) | NO |  |  | ชื่อส่งให้ / Name | labelTextL | Y |  |
| send_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| send_byCode | String | varchar(64) | NO |  |  | รหัสผู้ส่ง / Code | labelTextL | Y |  |
| send_byName | String | varchar(64) | NO |  |  | ชื่อผู้ส่ง / Name | labelTextL | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobdeliveryjobdelivery_UIL(TXNO
)

### AttachItem — `jobdeliveryjobdeliveryattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์ | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBDELIVERY_UIL(JOBDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBDELIVERYID
,DETAILORDERNO
)

### ReminderItem — `jobdeliveryjobdeliveryreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | เรื่อง | labelTextL |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBDELIVERY_UIL(JOBDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBDELIVERYID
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
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Jobdelivery
  standard
    states
    task-list
  business-document name=Jobdelivery type=Jobdelivery version=1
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
  business-document name=JD type=JD version=1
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
      init-attribute-member businessdocument-from=JQ data-type=red.inf.jobdelivery.jobdelivery.JobdeliveryModel documenttype-from=Jobrequest inittype=one2many item-from=Master
        attribute data-from=start_timestamp data-to=start_timestamp data-type=java.sql.Timestamp isGroup=false
        attribute data-from=plan_finish_timestamp data-to=plan_finish_timestamp data-type=java.sql.Timestamp isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=user_sender data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=issue_byCode data-to=send_toCode data-type=java.lang.String isGroup=false
        attribute data-from=issue_byName data-to=send_toName data-type=java.lang.String isGroup=false
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_JobDelivery_Initial_From_JobRequest
    states
    hidden
      attribute-member data-type=red.inf.jobdelivery.jobdelivery.JobdeliveryModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=subject
        attribute hiddentype=hide name=start_timestamp
        attribute hiddentype=hide name=plan_finish_timestamp
        attribute hiddentype=hide name=createtime
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_sender
        attribute hiddentype=hide name=role_sender
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=issue_byID
        attribute hiddentype=hide name=issue_byCode
        attribute hiddentype=hide name=issue_byName
        attributes class-name=red.inf.jobdelivery.jobdelivery.JobdeliveryAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobdelivery.jobdelivery.JobdeliveryReminderItemModel name=ReminderItem
          attribute hiddentype=hide name=recipientID
          attribute hiddentype=hide name=recipientCode
          attribute hiddentype=hide name=recipientName
  business-document name=JDI type=JDI version=1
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
      init-attribute-member businessdocument-from=JQ data-type=red.inf.jobdelivery.jobdelivery.JobdeliveryModel documenttype-from=Jobrequest inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_sender data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=issue_byCode data-to=send_toCode data-type=java.lang.String isGroup=false
        attribute data-from=issue_byName data-to=send_toName data-type=java.lang.String isGroup=false
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_JobDelivery_Initial_From_JobRequest
    init-attribute
      init-attribute-member businessdocument-from=JQI data-type=red.inf.jobdelivery.jobdelivery.JobdeliveryModel documenttype-from=Jobrequest inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=issue_byCode data-to=send_toCode data-type=java.lang.String isGroup=false
        attribute data-from=issue_byName data-to=send_toName data-type=java.lang.String isGroup=false
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MW_P_JobDelivery_Initial_From_JobRequest
    states
    hidden
      attribute-member data-type=red.inf.jobdelivery.jobdelivery.JobdeliveryModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_sender
        attribute hiddentype=hide name=role_sender
        attribute hiddentype=hide name=taskrequestID
        attribute hiddentype=hide name=taskrequestCode
        attribute hiddentype=hide name=taskrequestName
        attribute hiddentype=hide name=customerID
        attribute hiddentype=hide name=customerCode
        attribute hiddentype=hide name=customerName
        attributes class-name=red.inf.jobdelivery.jobdelivery.JobdeliveryAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobdelivery.jobdelivery.JobdeliveryReminderItemModel name=ReminderItem
          attribute hiddentype=hide name=recipientID
          attribute hiddentype=hide name=recipientCode
          attribute hiddentype=hide name=recipientName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_JobDelivery_Initial_From_JobRequest`, `GEN_MW_P_JobDelivery_Update_AfterCreate`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

