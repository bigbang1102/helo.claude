# Formupload — formupload / แจ้งชำระเงิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FormuploadFacade |
| โมดูล | CRM |
| ตารางหลัก | `formuploadformupload` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CI,CUS_UPLOAD,Formupload |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formuploadformupload` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง / DocumentrefDocNo | text |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง / DocumentrefDocDate | textDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| subject | String | varchar(64) | YES |  |  | หัวข้อ / subject | text | Y |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ชำระ / pay_amount | labelNumber2pR |  |  |
| pay_date | Date | date | NO |  |  | วันที่ชำระเงิน / pay_date | labelDate |  |  |
| description | String | text | NO |  |  | รายละเอียด / description | textareamid |  |  |
| receive_date | Date | date | YES |  |  | วันที่ได้รับเงิน / receive_date | textDate |  |  |
| receive_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ได้รับ / receive_amount | textNumber2p |  |  |
| verify_date | Date | date | YES |  |  | วันที่บันทึกผลการตรวจสอบ / verify_date | textDate |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้แจ้ง / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้แจ้ง / role_owner | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customerinterCode | labelTextL | Y |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customerinterName | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้แจ้ง / issue_byCode | labelTextL |  |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้แจ้ง / issue_byName | labelTextL |  |  |
| verify_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| verify_byCode | String | varchar(64) | NO |  |  | ผู้ตรวจสอบ / verify_by | text |  |  |
| verify_byName | String | varchar(64) | NO |  |  |  |  |  |  |
| servicefeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| servicefeeCode | String | varchar(64) | NO |  |  | รหัสประเภทค่าบริการที่เรียกเก็บ / servicefeeCode | labelTextL |  |  |
| servicefeeName | String | varchar(64) | NO |  |  | ชื่อประเภทค่าบริการที่เรียกเก็บ / servicefeeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE formuploadformupload_UIL(TXNO
)

### attachItem — `formuploadformuploadattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| document | String | varchar(64) | NO |  |  | รายการเอกสาร | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textareamid |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMUPLOADID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMUPLOAD_UIL(FORMUPLOADID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMUPLOADID
,DETAILORDERNO
)

### ReminderItem — `formuploadformuploadreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน / remind_date | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน / remind_time | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | หัวข้อ / subject | text | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textareamid |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน / recipient | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMUPLOADID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMUPLOAD_UIL(FORMUPLOADID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMUPLOADID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Formuploadpay_amountconstrain(){if((_getValue_From_Field('pay_amount')*1.0)>0 /*identify_servicefee_payamount*/){removeConstrainError('pay_amount','($pay_amount$*1.0)>0 /*identify_servicefee_payamount*/');}else{addConstrainError('pay_amount','($pay_amount$*1.0)>0 /*identify_servicefee_payamount*/');}}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
Formuploadpay_amountconstrain();}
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
business-documents type=Formupload
  standard
    states
    task-list
  business-document name=Formupload type=Formupload version=1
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
      attribute-member data-type=red.inf.formupload.formupload.FormuploadModel
        attributes class-name=red.inf.formupload.formupload.FormuploadattachItemModel name=attachItem
  business-document name=CUS_UPLOAD type=CUS_UPLOAD version=1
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formupload.formupload.FormuploadModel documenttype-from=Formcustomer inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formupload.formupload.FormuploadModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attributes class-name=red.inf.formupload.formupload.FormuploadattachItemModel name=attachItem
  business-document name=CI type=CI version=1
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formupload.formupload.FormuploadModel documenttype-from=Formcustomer inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.formupload.formupload.FormuploadModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=issue_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=issue_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formupload.formupload.FormuploadModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attributes class-name=red.inf.formupload.formupload.FormuploadattachItemModel name=attachItem
        attributes class-name=red.inf.formupload.formupload.FormuploadReminderItemModel name=ReminderItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM`, `CRM_TRACK_P_CUSUPLOAD_Update_Verify`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

