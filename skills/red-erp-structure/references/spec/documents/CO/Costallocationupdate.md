# Costallocationupdate — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CostallocationupdateFacade |
| โมดูล | CO |
| ตารางหลัก | `costallocationupdatecostallocationupdate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CAL,Costallocationupdate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costallocationupdatecostallocationupdate` (UAT ~0 แถว)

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
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | textNumber |  |  |
| allocation_type | String | varchar(64) | NO |  |  | ประเภทการปันส่วน / allocation_type | labelTextL |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL |  |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| flow_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการต้นทาง / flow_movementtype | text |  |  |
| flow_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| internalorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| internalorderCode | String | varchar(64) | NO |  |  | รหัสInternal order / internalorderCode | labelTextL |  |  |
| internalorderName | String | varchar(64) | NO |  |  | ชื่อInternal order / internalorderName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสารต้นทาง / flow_document_category | text |  |  |
| flow_document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| allocation_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| allocation_formularCode | String | varchar(64) | NO |  |  | รหัสสูตรการปันส่วน / allocation_formularCode | labelTextL |  |  |
| allocation_formularName | String | varchar(64) | NO |  |  | ชื่อสูตรการปันส่วน / allocation_formularName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE costallocationupdatecostallocationupdate_UIL(TXNO
)

### CostcenterformItem — `costallocationupdatecostallocationupdatecostcenterformitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr. / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr. / cramount | eba_labelNumber2pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| centerhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerhierarchyCode | String | varchar(64) | NO |  |  | CostCenter / centerhierarchy | labelText |  |  |
| centerhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATIONUPDATE_UIL(COSTALLOCATIONUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONUPDATEID
,DETAILORDERNO
)

### CostcentertoItem — `costallocationupdatecostallocationupdatecostcentertoitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | Percent / percent | eba_labelNumber2pR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr. / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr. / cramount | eba_labelNumber2pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| centerhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerhierarchyCode | String | varchar(64) | NO |  |  | CostCenter / centerhierarchy | labelText |  |  |
| centerhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATIONUPDATE_UIL(COSTALLOCATIONUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONUPDATEID
,DETAILORDERNO
)

### IntercompanyItem — `costallocationupdatecostallocationupdateintercompanyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ap_costcenter | String | varchar(64) | NO |  |  | CostCenter / ap_costcenter | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน / amount | eba_labelNumber2pR |  |  |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | Percent / percent | eba_labelNumber2pR |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| ar_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ar_materialCode | String | varchar(64) | NO |  |  | รายการรายได้ / ar_material | labelText |  |  |
| ar_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| ar_profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ar_profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / ar_profitcenter | labelText |  |  |
| ar_profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| ap_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ap_materialCode | String | varchar(64) | NO |  |  | รายการค่าใช้จ่าย / ap_material | labelText |  |  |
| ap_materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATIONUPDATE_UIL(COSTALLOCATIONUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONUPDATEID
,DETAILORDERNO
)

### AttachItem — `costallocationupdatecostallocationupdateattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATIONUPDATE_UIL(COSTALLOCATIONUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONUPDATEID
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
business-documents type=Costallocationupdate
  standard
    states
    task-list
  business-document name=Costallocationupdate type=Costallocationupdate version=1
    states
    validation enable=true end-date=unbound start-date=30/06/2019 suspend=false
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
  business-document name=CAL type=CAL version=1
    states
    validation enable=true end-date=unbound start-date=30/06/2019 suspend=false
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
      init-attribute-member data-type=red.inf.costallocationupdate.costallocationupdate.CostallocationupdateModel
        attribute data-to=txType data-type=java.lang.String default-value=CAL isGroup=false
```

