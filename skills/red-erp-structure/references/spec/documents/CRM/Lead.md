# Lead — Lead / โอกาสขาย (Lead)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | LeadFacade |
| โมดูล | CRM |
| ตารางหลัก | `leadlead` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | LD,Lead |
| ใช้ใน BP | AD_003_Lead |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `leadlead` (UAT ~2 แถว)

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
| lead_status | String | varchar(64) | YES |  |  | สถานะ Lead / lead_status | labelTextL | Y | opt: lead_status |
| lead_type | String | varchar(64) | NO |  |  | ประเภท Lead / lead_type | radio |  | opt: lead_type |
| active_status | String | varchar(64) | NO |  |  | ระดับความสนใจ / active_status | labelTextL |  | opt: active_status |
| referral | String | varchar(64) | NO |  |  | ผู้แนะนำ / referral | text |  |  |
| lead_demand | String | text | NO |  |  | ความต้องการ / lead_demand | textarea |  |  |
| target_month | String | varchar(64) | NO |  |  | เป้าเดือน / target_month | select |  | opt: target_month |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| assign_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assign_toCode | String | varchar(64) | NO |  |  | พนักงานขาย / assign_to | text |  |  |
| assign_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  |  | ลูกค้า / prospect | text |  |  |
| prospectName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| employeeID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| target_yearID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| target_yearCode | String | varchar(64) | NO |  |  | เป้าปี / target_year | text |  |  |
| target_yearName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มพนักงานขาย / salegroup | text |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE leadlead_UIL(TXNO
)

### Materialitem — `leadleadmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LEADID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE LEAD_UIL(LEADID
,DETAILORDERNO
) · UNIQUE PRIMARY(LEADID
,DETAILORDERNO
)

### Tradeitem — `leadleadtradeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LEADID` decimal(10,0), `do_ib` char(1), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE LEAD_UIL(LEADID
,DETAILORDERNO
) · UNIQUE PRIMARY(LEADID
,DETAILORDERNO
)

### Activitystatusitem — `leadleadactivitystatusitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| changedate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่เปลี่ยนสถานะ / changedate | eba_textDateTimeHMS |  |  |
| cac_txno | String | varchar(64) | NO |  |  | เลขที่ contact activity / cac_txno | labelText |  |  |
| prev_lead | String | varchar(64) | NO |  |  | ผู้รับผิดชอบคนก่อน / prev_lead | labelText |  |  |
| proceduregroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| proceduregroupCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน / proceduregroup | labelText |  |  |
| proceduregroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| procedureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| procedureCode | String | varchar(64) | NO |  |  | ขั้นตอน / procedure | labelText |  |  |
| procedureName | String | varchar(64) | NO |  |  |  |  |  |  |
| assign_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assign_toCode | String | varchar(64) | NO |  |  | พนักงานขาย / assign_to | text |  |  |
| assign_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| emp_loginID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| emp_loginCode | String | varchar(64) | NO |  |  | ผู้ใช้งาน / emp_login | labelText |  |  |
| emp_loginName | String | varchar(64) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  |  | ลูกค้า / prospect | text |  |  |
| prospectName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LEADID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE LEAD_UIL(LEADID
,DETAILORDERNO
) · UNIQUE PRIMARY(LEADID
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
business-documents type=Lead
  standard
    states
    task-list
  business-document name=Lead type=Lead version=1
    states
    validation enable=true end-date=unbound start-date=11/08/2022 suspend=false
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
  business-document name=LD type=LD version=1
    validation enable=true end-date=unbound start-date=11/08/2022 suspend=false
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
      attribute-member data-type=red.inf.lead.lead.LeadModel
        attributes class-name=red.inf.lead.lead.LeadMaterialitemModel name=Materialitem
        attributes class-name=red.inf.lead.lead.LeadTradeitemModel name=Tradeitem
        attributes class-name=red.inf.lead.lead.LeadActivitystatusitemModel name=Activitystatusitem
    init-attribute
      init-attribute-member data-type=red.inf.lead.lead.LeadModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_LEAD
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_LEAD`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

