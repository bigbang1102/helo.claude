# Kyccustomer — KYC Customer / KYC Customer

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | KyccustomerFacade |
| โมดูล | CRM |
| ตารางหลัก | `kyccustomerkyccustomer` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | KC,Kyccustomer |
| ใช้ใน BP | CR_001_KycCustomer |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `kyccustomerkyccustomer` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| taxinvoiceinfo_code | String | varchar(64) | NO |  |  | รหัสลูกค้า / taxinvoiceinfo_code | text |  |  |
| taxinvoiceinfo_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / taxinvoiceinfo_name | text |  |  |
| reportname | String | varchar(64) | NO |  |  | ชื่อในรายงาน / reportname | text |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| sex | String | varchar(64) | NO |  |  | เพศ / sex | select |  | opt: sex |
| birthDate | Date | date | NO |  |  | วันเกิด / birthDate | textDate |  |  |
| age | Integer | decimal(10,0) | NO | 0 |  | อายุ / age | textNumber |  |  |
| occupation | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| income | String | varchar(64) | NO |  |  | รายได้ / income | select |  | opt: income |
| idcard_image | String | varchar(64) | NO |  |  | อัพโหลดรูปบัตรประชาชน / idcard_image | upload |  |  |
| downloadidcard_image | String | varchar(64) | NO |  |  | downloadอัพโหลดรูปบัตรประชาชน / downloadidcard_image | downloadfromupload |  | opt: downloadidcard_image |
| agreement_message | String | text | NO |  |  | ข้อความตกลง / agreement_message | textarea |  |  |
| kyc_sign | String | text | NO |  |  | ลายเซ็นต์ลูกค้า / kyc_sign | textarea |  |  |
| current_address | String | text | NO |  |  | ที่อยู่ปัจจุบัน / current_address | textarea |  |  |
| workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงาน / workplace_address | textarea |  |  |
| workplace_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| attached_picture | String | varchar(64) | NO |  |  | attached_picture | upload |  |  |
| downloadattached_picture | String | varchar(64) | NO |  |  | download / downloadattached_picture | downloadfromupload |  | opt: downloadattached_picture |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / document_categoryCode | labelTextL |  |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทงานเอกสาร / document_categoryName | labelTextL |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  |  | ลูกค้า / taxinvoiceinfo | text |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `OCCUPATIONID` decimal(10,0), `OCCUPATIONCODE` varchar(64), `OCCUPATIONNAME` varchar(64)

index: UNIQUE PRIMARY(id
) · UNIQUE kyccustomerkyccustomer_UIL(TXNO
)

### AttachItem — `kyccustomerkyccustomerattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `KYCCUSTOMERID` decimal(10,0)

index: UNIQUE KYCCUSTOMER_UIL(KYCCUSTOMERID
,DETAILORDERNO
) · UNIQUE PRIMARY(KYCCUSTOMERID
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
business-documents type=Kyccustomer
  standard
    states
    task-list
  business-document name=Kyccustomer type=Kyccustomer version=1
    states
    validation enable=true end-date=unbound start-date=05/04/2024 suspend=false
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
  business-document name=KC type=KC version=1
    states
    validation enable=true end-date=unbound start-date=05/04/2024 suspend=false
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
```

