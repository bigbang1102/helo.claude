# Insurance — ประกันภัย / รายการประกันภัย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InsuranceFacade |
| โมดูล | CRM |
| ตารางหลัก | `insuranceinsurance` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `insuranceinsurance` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| insurance_capital | Double | decimal(21,5) | NO | 0.00000 |  | ทุนประกันภัย / insurance_capital | textNumber2p |  |  |
| commercial_insurance | String | varchar(64) | YES |  |  | ประกันเชิงพาณิชย์ / commercial_insurance | radio | Y | opt: commercial_insurance |
| commercial_detail | String | text | NO |  |  | รายละเอียดเชิงพาณิชย์ / commercial_detail | textarea |  |  |
| notified_number | String | varchar(64) | NO |  |  | เลขที่รับแจ้ง / notified_number | text |  |  |
| insurance_startdate | Date | date | NO |  |  | วันที่คุ้มครองเริ่มต้น / insurance_startdate | labelDate |  |  |
| insurance_enddate | Date | date | NO |  |  | วันที่คุ้มครองสิ้นสุด / insurance_enddate | labelDate |  |  |
| special_condition | String | varchar(64) | NO |  |  | เงื่อนไขพิเศษ / special_condition | labelTextL |  |  |
| general_insurance_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยประกันภัยกรณีทั่วไป / general_insurance_amount | textNumber2p |  |  |
| commercial_insurance_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยประกันภัยกรณีเชิงพาณิชย์ / commercial_insurance_amount | textNumber2p |  |  |
| act_policy_number | String | varchar(64) | NO |  |  | เลขที่กรมธรรม์ พรบ. / act_policy_number | text |  |  |
| act_startdate | Date | date | NO |  |  | วันที่คุ้มครองเริ่มต้น / act_startdate | textDate |  |  |
| act_enddate | Date | date | NO |  |  | วันที่คุ้มครองสิ้นสุด / act_enddate | textDate |  |  |
| act_insurance_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยประกันภัย พรบ. / act_insurance_amount | textNumber2p |  |  |
| insurance_notitypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| insurance_notitypeCode | String | varchar(64) | NO |  |  | ประเภทการแจ้งประกันภัย / insurance_notitype | text |  |  |
| insurance_notitypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| act_notitypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| act_notitypeCode | String | varchar(64) | NO |  |  | ประเภทการแจ้งประกันภัย / act_notitype | text |  |  |
| act_notitypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| insurance_planID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| insurance_planCode | String | varchar(64) | NO |  |  | แผนประกัน / insurance_plan | text |  |  |
| insurance_planName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| insurance_companyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| insurance_companyCode | String | varchar(64) | NO |  |  | ชื่อบริษัทประกันภัย / insurance_company | text |  |  |
| insurance_companyName | String | varchar(64) | NO |  |  |  |  |  |  |
| act_insurance_companyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| act_insurance_companyCode | String | varchar(64) | NO |  |  | ชื่อบริษัทประกันภัย / act_insurance_company | text |  |  |
| act_insurance_companyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE insuranceinsurance_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Insurance
  standard
    states
    task-list
  business-document name=Insurance type=Insurance version=1
    states
    validation enable=true end-date=unbound start-date=13/09/2022 suspend=false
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

