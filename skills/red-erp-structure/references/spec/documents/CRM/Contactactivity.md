# Contactactivity — Contact Activity / ประวัติการติดต่อ (Contact Activity)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ContactactivityFacade |
| โมดูล | CRM |
| ตารางหลัก | `contactactivitycontactactivity` (UAT ~3 แถว) |
| รุ่นย่อย (businessdocumentextend) | CAC,Contactactivity |
| ใช้ใน BP | AD_005_ContactActivity |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `contactactivitycontactactivity` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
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
| lead_txno | String | varchar(64) | NO |  |  | เลขที่เอกสาร Lead / lead_txno | text |  |  |
| contact_from | String | varchar(64) | NO |  |  | ช่องทางการติดต่อ / contact_from | select |  | opt: contact_from |
| schedule_txno | String | varchar(64) | NO |  |  | เลขที่การนัดหมาย / schedule_txno | text |  |  |
| content | String | text | NO |  |  | รายละเอียด / content | textarea |  |  |
| next_step | String | text | NO |  |  | รายละเอียดขั้นตอนต่อไป / next_step | textarea |  |  |
| priority | String | varchar(64) | NO |  |  | ระดับความสำคัญ / priority | select |  | opt: priority |
| send_sms | String | varchar(64) | NO |  |  | ส่งให้ SMS / send_sms | text |  |  |
| send_email | String | varchar(64) | NO |  |  | ส่งให้ Email / send_email | text |  |  |
| copy_send_email | String | varchar(64) | NO |  |  | สำเนา / copy_send_email | text |  |  |
| topic | String | varchar(64) | NO |  |  | หัวเรื่อง / topic | text |  |  |
| detail | String | text | NO |  |  | ข้อความ / detail | textarea |  |  |
| notifier_name | String | varchar(64) | NO |  |  | ชื่อผู้แจ้ง / notifier_name | text |  |  |
| topic_detail | String | varchar(64) | NO |  |  | หัวข้อ / topic_detail | text |  |  |
| answer_detail | String | text | NO |  |  | คำตอบ / answer_detail | textarea |  |  |
| time_check_in | Timestamp | timestamp | YES |  |  | เวลาเช็คอิน / time_check_in | textDateTimeHMS |  |  |
| time_check_out | Timestamp | timestamp | YES |  |  | เวลาเช็คเอาท์ / time_check_out | textDateTimeHMS |  |  |
| latitude_check_in | String | varchar(64) | YES |  |  | ละติจูด เช็คอิน / latitude_check_in | text |  |  |
| longitude_check_in | String | varchar(64) | YES |  |  | ลองติจูด เช็คอิน / longitude_check_in | text |  |  |
| latitude_check_out | String | varchar(64) | YES |  |  | ละติจูด เช็คเอาท์ / latitude_check_out | text |  |  |
| longitude_check_out | String | varchar(64) | YES |  |  | ลองติจูด เช็คเอาท์ / longitude_check_out | text |  |  |
| est_1 | String | varchar(64) | YES |  |  | เพิ่มเติม 1 / est_1 | text |  |  |
| est_2 | String | varchar(64) | YES |  |  | เพิ่มเติม 2 / est_2 | text |  |  |
| est_3 | String | varchar(64) | YES |  |  | เพิ่มเติม 3 / est_3 | text |  |  |
| est_4 | String | varchar(64) | YES |  |  | เพิ่มเติม 4 / est_4 | text |  |  |
| est_5 | String | varchar(64) | YES |  |  | เพิ่มเติม 5 / est_5 | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| procedureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| procedureCode | String | varchar(64) | NO |  |  | ขั้นตอน / procedure | text |  |  |
| procedureName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| communicationtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| communicationtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทการสื่อสาร / communicationtypeCode | labelTextL |  |  |
| communicationtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทการสื่อสาร / communicationtypeName | labelTextL |  |  |
| contacttypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| contacttypeCode | String | varchar(64) | NO |  |  | ประเภทการติดต่อ / contacttype | text |  |  |
| contacttypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / prospectCode | labelTextL |  |  |
| prospectName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / prospectName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| contact_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| contact_employeeCode | String | varchar(64) | NO |  |  | ผู้ติดต่อ / contact_employee | text |  |  |
| contact_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| assign_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assign_toCode | String | varchar(64) | NO |  |  | พนักงานรับผิดชอบ / assign_to | text |  |  |
| assign_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| statusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| statusCode | String | varchar(64) | NO |  |  | สถานะ / status | text |  |  |
| statusName | String | varchar(64) | NO |  |  |  |  |  |  |
| proceduregroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| proceduregroupCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน / proceduregroup | text |  |  |
| proceduregroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `CONTACTTYPE` varchar(64)

index: UNIQUE PRIMARY(id
) · UNIQUE contactactivitycontactactivity_UIL(TXNO
)

### AttachItem — `contactactivitycontactactivityattachitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfilegroup | String | varchar(64) | NO |  |  | กลุ่มไฟล์แนบ / attachfilegroup | labelText |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText | Y |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTACTACTIVITYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTACTACTIVITY_UIL(CONTACTACTIVITYID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTACTACTIVITYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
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
business-documents type=Contactactivity
  standard
    states
    task-list
  business-document name=Contactactivity type=Contactactivity version=1
    states
    validation enable=true end-date=unbound start-date=17/08/2022 suspend=false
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
  business-document name=CAC type=CAC version=1
    validation enable=true end-date=unbound start-date=17/08/2022 suspend=false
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
      attribute-member data-type=red.inf.contactactivity.contactactivity.ContactactivityModel
        attributes class-name=red.inf.contactactivity.contactactivity.ContactactivityAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.contactactivity.contactactivity.ContactactivityModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_CONTACTACTIVITY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_CONTACTACTIVITY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

