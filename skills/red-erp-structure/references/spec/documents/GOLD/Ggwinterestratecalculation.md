# Ggwinterestratecalculation — เอกสารคำนวณดอกเบี้ย / เอกสารคำนวณดอกเบี้ย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgwinterestratecalculationFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggwinterestratecalculationggwinterestratecalculation` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | Ggwinterestratecalculation,IRC |
| ใช้ใน BP | GEN_GGW_InterestRateCalculation |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggwinterestratecalculationggwinterestratecalculation` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE ggwinterestratecalculationggwinterestratecalculation_UIL(TXNO
)

### SOItem — `ggwinterestratecalculationggwinterestratecalculationsoitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | eba_labelNumberR |  |  |
| interestrate_amount | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยผิดนัด(บาท) / interestrate_amount | eba_labelNumber2pR |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / interest_rate | eba_labelNumber2pR | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWINTERESTRATECALCULATIONID` decimal(10,0)

index: UNIQUE GGWINTERESTRATECALCULATION_UIL(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
)

### SODetailItem — `ggwinterestratecalculationggwinterestratecalculationsodetailitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | eba_labelNumberR |  |  |
| interestrate_amount | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยผิดนัด(บาท) / interestrate_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / flow_refdoctype | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | labelDate |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / interest_rate | eba_labelNumber2pR | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWINTERESTRATECALCULATIONID` decimal(10,0)

index: UNIQUE GGWINTERESTRATECALCULATION_UIL(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
)

### POItem — `ggwinterestratecalculationggwinterestratecalculationpoitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | eba_labelNumberR |  |  |
| interestrate_amount | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยผิดนัด(บาท) / interestrate_amount | eba_labelNumber2pR |  |  |
| interest_rate | Double | decimal(21,5) | YES | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / interest_rate | eba_labelNumber2pR | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWINTERESTRATECALCULATIONID` decimal(10,0)

index: UNIQUE GGWINTERESTRATECALCULATION_UIL(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
)

### PODetailItem — `ggwinterestratecalculationggwinterestratecalculationpodetailitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | eba_labelNumberR |  |  |
| interestrate_amount | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยผิดนัด(บาท) / interestrate_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / flow_refdoctype | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | labelDate |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / interest_rate | eba_labelNumber2pR | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWINTERESTRATECALCULATIONID` decimal(10,0)

index: UNIQUE GGWINTERESTRATECALCULATION_UIL(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
)

### AttachItem — `ggwinterestratecalculationggwinterestratecalculationattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWINTERESTRATECALCULATIONID` decimal(10,0)

index: UNIQUE GGWINTERESTRATECALCULATION_UIL(GGWINTERESTRATECALCULATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWINTERESTRATECALCULATIONID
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
business-documents type=Ggwinterestratecalculation
  standard
    states
    task-list
  business-document name=Ggwinterestratecalculation type=Ggwinterestratecalculation version=1
    states
    validation enable=true end-date=unbound start-date=17/04/2024 suspend=false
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
  business-document name=IRC type=IRC version=1
    states
    validation enable=true end-date=unbound start-date=17/04/2024 suspend=false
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

