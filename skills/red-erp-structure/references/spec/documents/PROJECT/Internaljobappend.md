# Internaljobappend — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InternaljobappendFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `internaljobappendinternaljobappend` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | IJA,Internaljobappend |
| ใช้ใน BP | GEN_MW_InternalJobRequest |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `internaljobappendinternaljobappend` (UAT ~0 แถว)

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
| mail_to | String | varchar(64) | NO |  |  | ส่งอีเมลให้ | text |  |  |
| subject | String | varchar(64) | NO |  |  | เรื่อง | labelTextL |  |  |
| description | String | text | NO |  |  | รายละเอียด | textarealarge |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สร้างเมื่อ | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ใช้งานผู้สั่งงาน | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิที่รับผิดชอบงาน | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสใช้งานผู้สั่งงาน | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารหลัก | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารหลัก | text |  |  |
| taskrequestID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taskrequestCode | String | varchar(64) | NO |  |  | รหัสหัวข้องานบริการ / Code | labelTextL | Y |  |
| taskrequestName | String | varchar(64) | NO |  |  | ชื่อหัวข้องานบริการ / Name | labelTextL | Y |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  | รหัสผู้ของาน / Code | labelTextL | Y |  |
| issue_byName | String | varchar(64) | NO |  |  | ชื่อผู้ของาน / Name | labelTextL | Y |  |
| send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| send_toCode | String | varchar(64) | NO |  |  | รหัสส่งให้ / Code | labelTextL | Y |  |
| send_toName | String | varchar(64) | NO |  |  | ชื่อส่งให้ / Name | labelTextL | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ลูกค้า | text |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE internaljobappendinternaljobappend_UIL(TXNO
)

### AttachItem — `internaljobappendinternaljobappendattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfiletypeID | Integer | decimal(10,0) | YES | 0 |  | ประเภทไฟล์แนบ | eba_labelNumberR |  |  |
| attachfiletypeCode | String | varchar(64) | YES |  |  | ประเภทไฟล์แนบ | labelText |  |  |
| attachfiletypeName | String | varchar(64) | YES |  |  | ประเภทไฟล์แนบ | labelText |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | textarealarge |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INTERNALJOBAPPENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INTERNALJOBAPPEND_UIL(INTERNALJOBAPPENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(INTERNALJOBAPPENDID
,DETAILORDERNO
)

### ReminderItem — `internaljobappendinternaljobappendreminderitem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INTERNALJOBAPPENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INTERNALJOBAPPEND_UIL(INTERNALJOBAPPENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(INTERNALJOBAPPENDID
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
business-documents type=Internaljobappend
  standard
    states
    task-list
  business-document name=Internaljobappend type=Internaljobappend version=1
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
  business-document name=IJA type=IJA version=1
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
    states
    hidden
      attribute-member data-type=red.inf.internaljobappend.internaljobappend.InternaljobappendModel
        attribute hiddentype=hide name=createtime
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attributes class-name=red.inf.internaljobappend.internaljobappend.InternaljobappendAttachItemModel name=AttachItem
        attributes class-name=red.inf.internaljobappend.internaljobappend.InternaljobappendReminderItemModel name=ReminderItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

