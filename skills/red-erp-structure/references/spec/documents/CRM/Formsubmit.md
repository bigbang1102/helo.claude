# Formsubmit — formsubmit / ส่งมอบงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FormsubmitFacade |
| โมดูล | CRM |
| ตารางหลัก | `formsubmitformsubmit` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CD,CUS_SUBMIT,Formsubmit |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formsubmitformsubmit` (UAT ~0 แถว)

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
| subject | String | varchar(64) | NO |  |  | หัวข้อ / subject | text | Y |  |
| description | String | text | NO |  |  | รายละเอียด / description | textareamid |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้แจ้ง / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้แจ้ง / role_owner | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | หน่วยงานที่ดำเนินงานถัดไป / role_destination | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customerinterCode | labelTextL | Y |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customerinterName | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้ส่งงาน / issue_byCode | labelTextL |  |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้ส่งงาน / issue_byName | labelTextL |  |  |
| cus_csID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| cus_csCode | String | varchar(64) | NO |  |  | รหัสผู้รับผิดชอบขั้นตอนถัดไป / cus_csCode | labelTextL | Y |  |
| cus_csName | String | varchar(64) | NO |  |  | ชื่อผู้รับผิดชอบขั้นตอนถัดไป / cus_csName | labelTextL | Y |  |
| nextstepID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| nextstepCode | String | varchar(64) | NO |  |  | รหัสขั้นตอนถัดไป / nextstepCode | labelTextL | Y |  |
| nextstepName | String | varchar(64) | NO |  |  | ชื่อขั้นตอนถัดไป / nextstepName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE formsubmitformsubmit_UIL(TXNO
)

### attachItem — `formsubmitformsubmitattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| document | String | varchar(64) | NO |  |  | รายการเอกสาร | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textareamid |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMSUBMIT_UIL(FORMSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMSUBMITID
,DETAILORDERNO
)

### reminderItem — `formsubmitformsubmitreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | varchar(64) | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | varchar(64) | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | หัวข้อ / subject | text | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textareamid |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ห้วข้อแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMSUBMIT_UIL(FORMSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMSUBMITID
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
business-documents type=Formsubmit
  standard
    states
    task-list
  business-document name=Formsubmit type=Formsubmit version=1
    states
    validation enable=true end-date=unbound start-date=15/10/2014 suspend=false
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
  business-document name=CUS_SUBMIT type=CUS_SUBMIT version=1
    validation enable=true end-date=unbound start-date=15/10/2014 suspend=false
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
      attribute-member data-type=red.inf.formsubmit.formsubmit.FormsubmitModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=customerinterID
        attribute hiddentype=hide name=customerinterCode
        attribute hiddentype=hide name=customerinterName
        attribute hiddentype=hide name=issue_byID
        attribute hiddentype=hide name=issue_byCode
        attribute hiddentype=hide name=issue_byName
        attributes class-name=red.inf.formsubmit.formsubmit.FormsubmitAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formsubmit.formsubmit.FormsubmitModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSUPDATE_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
  business-document name=CD type=CD version=1
    validation enable=true end-date=unbound start-date=15/10/2014 suspend=false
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formsubmit.formsubmit.FormsubmitModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.formsubmit.formsubmit.FormsubmitModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formsubmit.formsubmit.FormsubmitModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=issue_byID
        attribute hiddentype=hide name=issue_byCode
        attribute hiddentype=hide name=issue_byName
        attributes class-name=red.inf.formsubmit.formsubmit.FormsubmitattachItemModel name=attachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.formsubmit.formsubmit.FormsubmitattachItemModel name=attachItem
        attributes class-name=red.inf.formsubmit.formsubmit.FormsubmitreminderItemModel name=reminderItem
          attribute data-type=java.lang.String name=status process-expression=new
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM`, `CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner`, `CRM_TRACK_P_Formsubmit_Update_Reminder_Status`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

