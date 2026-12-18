# Campaignsocial — สร้าง Campaign Social / สร้าง Campaign Social

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CampaignsocialFacade |
| โมดูล | CRM |
| ตารางหลัก | `campaignsocialcampaignsocial` (UAT ~23 แถว) |
| รุ่นย่อย (businessdocumentextend) | CPS,Campaignsocial |
| ใช้ใน BP | AD_009_CampaignSocial |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `campaignsocialcampaignsocial` (UAT ~23 แถว)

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
| confirmTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| is_sms | String | varchar(250) | NO |  |  | ระบุการส่ง SMS / is_sms | select |  | opt: is_sms |
| is_email | String | varchar(250) | NO |  |  | ระบุการส่ง Email / is_email | select |  | opt: is_email |
| is_line | String | varchar(250) | NO |  |  | ระบุการส่ง Line / is_line | select |  | opt: is_line |
| user_owner | String | varchar(250) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(250) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(250) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(250) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| code | String | varchar(250) | NO |  |  | รหัส campaign / code | text |  |  |
| name | String | varchar(250) | NO |  |  | campaignsocial / Campaignsocial | labelTextL |  |  |
| detailid | String | varchar(250) | NO |  |  | id detail / detailid | text |  |  |
| transaction_date | Date | date | NO |  |  | วันที่รายการ / transaction_date | textDate |  |  |
| transaction_type | String | varchar(250) | NO |  |  | ประเภทการส่งรายการ / transaction_type | select |  | opt: transaction_type |
| transaction_date_timing | Date | date | NO |  |  | วันที่ส่ง / transaction_date_timing | textDate |  |  |
| transaction_time_timing | Time | time | NO |  |  | เวลาที่ส่ง / transaction_time_timing | textTimeHMS |  |  |
| flow_refdoctype | String | varchar(250) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(250) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(250) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(250) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(250) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(250) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(250) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(250) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(ID
) · UNIQUE campaignsocialcampaignsocial_UIL(TXNO
)

### ProspectItem — `campaignsocialcampaignsocialprospectitem` (UAT ~31 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cust_sms_mobile_no | String | varchar(64) | NO |  |  | เบอร์โทรมือถือ / cust_sms_mobile_no | labelText |  |  |
| cust_email | String | varchar(64) | NO |  |  | อีเมล์ / model | labelText |  |  |
| cust_line_id | String | varchar(64) | NO |  |  | ไลน์ไอดี / cust_line_id | labelText |  |  |
| cust_line_key | String | varchar(64) | NO |  |  | ไลน์ไอดี OA / cust_line_key | labelText |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prospectCode | String | varchar(64) | NO |  |  | ลูกค้า / prospect | labelText | Y |  |
| prospectName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CAMPAIGNSOCIALID` decimal(10,0)

index: UNIQUE CAMPAIGNSOCIAL_UIL(CAMPAIGNSOCIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(CAMPAIGNSOCIALID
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
business-documents type=Campaignsocial
  standard
    states
    task-list
  business-document name=Campaignsocial type=Campaignsocial version=1
    states
    validation enable=true end-date=unbound start-date=08/11/2023 suspend=false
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
  business-document name=CPS type=CPS version=1
    states
    validation enable=true end-date=unbound start-date=08/11/2023 suspend=false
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
      init-attribute-member data-type=red.inf.campaignsocial.campaignsocial.CampaignsocialModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_CAMPAIGNSOCIAL
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AD_009_CampaignSocial_P_001_createSocial`, `AD_009_CampaignSocial_P_002_cancelSocial`, `GEN_AD_INITIAL_CAMPAIGNSOCIAL`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

