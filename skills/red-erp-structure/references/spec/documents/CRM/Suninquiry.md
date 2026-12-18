# Suninquiry — สอบถามข้อมูลทรัพย์ / สอบถามข้อมูลทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SuninquiryFacade |
| โมดูล | CRM |
| ตารางหลัก | `suninquirysuninquiry` (UAT ~6 แถว) |
| รุ่นย่อย (businessdocumentextend) | SIQ,Suninquiry |
| ใช้ใน BP | GEN_SUN_004_SunInquiry |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `suninquirysuninquiry` (UAT ~6 แถว)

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
| country | String | varchar(250) | NO |  |  | ประเทศ / country | text |  |  |
| contact_time | String | varchar(250) | YES |  |  | วันเวลาสะดวกให้ติดต่อ / convenient_time | text |  |  |
| customertel | String | varchar(250) | NO |  |  | เบอร์โทร / customertel | text |  |  |
| prospect_line | String | varchar(250) | NO |  |  | ID Line / prospect_line | text |  |  |
| prospect_facebook | String | varchar(250) | NO |  |  | Facebook / prospect_facebook | text |  |  |
| prospect_email | String | varchar(250) | NO |  |  | Email / prospect_email | text |  |  |
| note | String | text | NO |  |  | รายละเอียด / note | textarea |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| nameID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| nameCode | String | varchar(250) | NO |  |  | ชื่อลูกค้า / name | text |  |  |
| nameName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(250) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(250) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| property_consignmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| property_consignmentCode | String | varchar(250) | NO |  |  | ทรัพย์ที่สนใจ / property_consignment | text |  |  |
| property_consignmentName | String | varchar(250) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `ATTACHFILE` varchar(250), `DOWNLOADATTACHFILE` varchar(250), `DESCRIPTION` varchar(250), `REF_PROPERTY_CONSIGNMENTID` decimal(10,0), `REF_PROPERTY_CONSIGNMENTCODE` varchar(250), `REF_PROPERTY_CONSIGNMENTNAME` varchar(250), `ATTACHFILETYPEID` decimal(10,0), `ATTACHFILETYPECODE` varchar(250), `ATTACHFILETYPENAME` varchar(250)

index: UNIQUE PRIMARY(ID
) · UNIQUE suninquirysuninquiry_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Suninquiry
  standard
    states
    task-list
  business-document name=Suninquiry type=Suninquiry version=1
    states
    validation enable=true end-date=unbound start-date=26/11/2025 suspend=false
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
  business-document name=SIQ type=SIQ version=1
    states
    validation enable=true end-date=unbound start-date=26/11/2025 suspend=false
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
      init-attribute-member data-type=red.inf.suninquiry.suninquiry.SuninquiryModel
        predefine-mappings
          predefine-mapping ⇒ GEN_INITIAL_SUNINQUIRY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_INITIAL_SUNINQUIRY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

