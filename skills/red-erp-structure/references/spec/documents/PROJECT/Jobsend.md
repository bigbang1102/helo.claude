# Jobsend — jobsend / ใบส่งมอบงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobsendFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobsendjobsend` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JO,Jobsend |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobsendjobsend` (UAT ~0 แถว)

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
| subject | String | varchar(64) | NO |  |  | เรื่อง | labelTextL |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| memo | String | text | NO |  |  | Note ส่วนตัว | textarealarge |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารหลัก | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารหลัก | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้สั่งงาน | text |  |  |
| user_sender | String | varchar(64) | NO |  |  | รหัสใช้งานผู้ส่งมอบงาน | text |  |  |
| role_sender | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้ส่งมอบงาน | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL | Y |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL | Y |  |
| tasksubjectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| tasksubjectCode | String | varchar(64) | NO |  |  | รหัสหัวข้องาน / Code | labelTextL |  |  |
| tasksubjectName | String | varchar(64) | NO |  |  | ชื่อหัวข้องาน / Name | labelTextL |  |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้สั่งงาน / Code | labelTextL | Y |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้สั่งงาน / Name | labelTextL | Y |  |
| send_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| send_byCode | String | varchar(64) | NO |  |  | รหัสผู้ให้บริการ / Code | labelTextL | Y |  |
| send_byName | String | varchar(64) | NO |  |  | ชื่อผู้ให้บริการ / Name | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `SUBJECTID` decimal(10,0), `SUBJECTCODE` varchar(64), `SUBJECTNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobsendjobsend_UIL(TXNO
)

### AttachItem — `jobsendjobsendattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBSENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBSEND_UIL(JOBSENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBSENDID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Jobsendmemo(){_setValue_From_Field('memo', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormWitholdingTaxItem')));}

function Jobsendflow_refdocno(){_setValue_From_Field('flow_refdocno', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

function Jobsendflow_refdoctype(){_setValue_From_Field('flow_refdoctype', _get_Round_Number(_get_Summation_Field('pay_amount_before_vat','DeleteItemFormWitholdingTaxItem')));}

function recal(field) {if(field=='all'){try {Jobsendflow_refdoctype(); }catch(Exception){}try {Jobsendflow_refdocno(); }catch(Exception){}try {Jobsendmemo(); }catch(Exception){}}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_amount'){Jobsendflow_refdocno();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){Jobsendflow_refdoctype();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount'){Jobsendmemo();} 
 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Jobsend
  standard
    states
    task-list
  business-document name=Jobsend type=Jobsend version=1
    validation enable=true end-date=unbound start-date=03/11/2014 suspend=false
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
      init-attribute-member businessdocument-from=Jobassign data-type=red.inf.jobsend.jobsend.JobsendModel documenttype-from=Jobassign inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=customerinterCode data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=customerinterName data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobSend_Initial_From_JobAssign
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerinterName
    states
    hidden
      attribute-member data-type=red.inf.jobsend.jobsend.JobsendModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_sender
        attribute hiddentype=hide name=role_sender
        attributes class-name=red.inf.jobsend.jobsend.JobsendAttachItemModel name=AttachItem
  business-document name=JO type=JO version=1
    validation enable=true end-date=unbound start-date=03/11/2014 suspend=false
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
      init-attribute-member businessdocument-from=Jobassign data-type=red.inf.jobsend.jobsend.JobsendModel documenttype-from=Jobassign inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=customerinterCode data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=customerinterName data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobSend_Initial_From_JobAssign
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerinterName
    states
    hidden
      attribute-member data-type=red.inf.jobsend.jobsend.JobsendModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_sender
        attribute hiddentype=hide name=role_sender
        attributes class-name=red.inf.jobsend.jobsend.JobsendAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=JR data-type=red.inf.jobsend.jobsend.JobsendModel documenttype-from=Jobassign inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_sender data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=send_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=send_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobSend_Initial_From_JobAssign
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customerinterName
          attribute caption=ผู้ขอใช้บริการ fieldname=issue_byName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_TRACK_P_JobSend_Initial_From_JobAssign`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

