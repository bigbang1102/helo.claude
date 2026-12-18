# Specialledgercostcenterupdate — AC-SpecialLedger CostCenter / ใบบันทึกรายการแยกประเภทศูนย์ต้นทุนย่อยย่อย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SpecialledgercostcenterupdateFacade |
| โมดูล | CO |
| ตารางหลัก | `specialledgercostcenterupdatespecialledgercostcenterupdate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | SLC,Specialledgercostcenterupdate |
| ใช้ใน BP | GEN_CO_009_SpecialLedger_CostCenter |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `specialledgercostcenterupdatespecialledgercostcenterupdate` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปีภาษี / accountfiscalyear | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | textNumber |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE specialledgercostcenterupdatespecialledgercostcenterupdate_UIL(TXNO
)

### GLAccountItem — `specialledgercostcenterupdatespecialledgercostcenterupdateglaccountitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | (ไม่มีคอลัมน์) |  |  |  | DR / dr | labelText |  |  |
| cr | String | (ไม่มีคอลัมน์) |  |  |  | CR / cr | labelText |  |  |
| specialledgerview | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบายรายการ / description | text |  |  |
| glaccountID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขรายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerCode | String | (ไม่มีคอลัมน์) |  |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 2 / costcenterhierarchy2 | labelText |  |  |
| costcenterhierarchy2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 3 / costcenterhierarchy3 | labelText |  |  |
| costcenterhierarchy3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 4 / costcenterhierarchy4 | labelText |  |  |
| costcenterhierarchy4Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 5 / costcenterhierarchy5 | labelText |  |  |
| costcenterhierarchy5Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 6 / costcenterhierarchy6 | labelText |  |  |
| costcenterhierarchy6Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 7 / costcenterhierarchy7 | labelText |  |  |
| costcenterhierarchy7Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 8 / costcenterhierarchy8 | labelText |  |  |
| costcenterhierarchy8Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 9 / costcenterhierarchy9 | labelText |  |  |
| costcenterhierarchy9Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 10 / costcenterhierarchy10 | labelText |  |  |
| costcenterhierarchy10Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 11 / costcenterhierarchy11 | labelText |  |  |
| costcenterhierarchy11Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 12 / costcenterhierarchy12 | labelText |  |  |
| costcenterhierarchy12Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 13 / costcenterhierarchy13 | labelText |  |  |
| costcenterhierarchy13Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 14 / costcenterhierarchy14 | labelText |  |  |
| costcenterhierarchy14Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 15 / costcenterhierarchy15 | labelText |  |  |
| costcenterhierarchy15Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
business-documents type=Specialledgercostcenterupdate
  standard
    states
    task-list
  business-document name=Specialledgercostcenterupdate type=Specialledgercostcenterupdate version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2016 suspend=false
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
  business-document name=SLC type=SLC version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2016 suspend=false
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

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_50_01_01_CreateSLC_From_GLC`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

