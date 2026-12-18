# Jobassign — jobassign / ใบสั่งงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobassignFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobassignjobassign` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JR,Jobassign |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobassignjobassign` (UAT ~0 แถว)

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
| subject | String | varchar(64) | YES |  |  | เรื่อง | labelTextL | Y |  |
| require_date | Date | date | NO |  |  | วันที่ต้องการ | textDate |  |  |
| description | String | text | NO |  |  | รายละเอียด | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารหลัก | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารหลัก | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้สั่งงาน | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิที่รับผิดชอบงาน | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL | Y |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL | Y |  |
| tasksubjectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tasksubjectCode | String | varchar(64) | NO |  |  | รหัสหัวข้องานบริการ / Code | labelTextL | Y |  |
| tasksubjectName | String | varchar(64) | NO |  |  | ชื่อหัวข้องานบริการ / Name | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้ขอใช้บริการ / Code | labelTextL | Y |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้ขอใช้บริการ / Name | labelTextL | Y |  |
| assign_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assign_toCode | String | varchar(64) | NO |  |  | รหัสผู้ให้บริการ / Code | labelTextL |  |  |
| assign_toName | String | varchar(64) | NO |  |  | ชื่อผู้ให้บริการ / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobassignjobassign_UIL(TXNO
)

### AttachItem — `jobassignjobassignattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | YES |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBASSIGNID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBASSIGN_UIL(JOBASSIGNID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBASSIGNID
,DETAILORDERNO
)

### ReminderItem — `jobassignjobassignreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | เรื่อง | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelTextL |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBASSIGNID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBASSIGN_UIL(JOBASSIGNID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBASSIGNID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Jobassignflow_refdocno(){_setValue_From_Field('flow_refdocno', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

function Jobassigndescription(){_setValue_From_Field('description', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormWitholdingTaxItem')));}

function Jobassignflow_refdoctype(){_setValue_From_Field('flow_refdoctype', _get_Round_Number(_get_Summation_Field('pay_amount_before_vat','DeleteItemFormWitholdingTaxItem')));}

function recal(field) {if(field=='all'){try {Jobassigndescription(); }catch(Exception){}try {Jobassignflow_refdoctype(); }catch(Exception){}try {Jobassignflow_refdocno(); }catch(Exception){}}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_amount'){Jobassignflow_refdocno();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){Jobassignflow_refdoctype();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount'){Jobassigndescription();} 
 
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
business-documents type=Jobassign
  standard
    states
    task-list
  business-document name=Jobassign type=Jobassign version=1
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.jobassign.jobassign.JobassignModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobAssign_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.jobassign.jobassign.JobassignModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attributes class-name=red.inf.jobassign.jobassign.JobassignAttachItemModel name=AttachItem
  business-document name=JR type=JR version=1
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.jobassign.jobassign.JobassignModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobAssign_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.jobassign.jobassign.JobassignModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_JobAssign_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.jobassign.jobassign.JobassignModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attributes class-name=red.inf.jobassign.jobassign.JobassignAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobassign.jobassign.JobassignReminderItemModel name=ReminderItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=recipientID
          attribute hiddentype=hide name=recipientCode
          attribute hiddentype=hide name=recipientName
    init-value
      init-attribute-member
        attributes class-name=red.inf.jobassign.jobassign.JobassignAttachItemModel name=AttachItem
        attributes class-name=red.inf.jobassign.jobassign.JobassignReminderItemModel name=ReminderItem
          attribute data-type=java.lang.String name=status process-expression=new
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_TRACK_P_JobAssign_Initial_From_CUSFORM`, `CRM_TRACK_P_JobAssign_Update_Destination_Owner`, `CRM_TRACK_P_JobAssign_Update_Reminder_Status`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

