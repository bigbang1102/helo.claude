# Specialledgerprofitcenterupdate — ac-_SpecialLedger_ProfitCenter / ใบบันทึกรายการแยกประเภทศูนย์กำไรย่อยย่อย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SpecialledgerprofitcenterupdateFacade |
| โมดูล | CO |
| ตารางหลัก | `specialledgerprofitcenterupdatespecialledgerprofitcenterupdate` (UAT ~- แถว) |
| รุ่นย่อย (businessdocumentextend) | SLP,Specialledgerprofitcenterupdate |
| ใช้ใน BP | GEN_CO_010_SpecialLedger_ProfitCenter |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `specialledgerprofitcenterupdatespecialledgerprofitcenterupdate` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txType | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txNo | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txDate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| refDocNo | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| refDocDate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isConfirm | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isApprove | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| parent_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| parent_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| user_owner | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| role_owner | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| user_destination | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| role_destination | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| fiscalyears | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| period | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| internal_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| internal_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| document_categoryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| document_categoryCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| document_categoryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### GLAccountItem — `specialledgerprofitcenterupdatespecialledgerprofitcenterupdateglaccountitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dr | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cr | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerview | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterviewID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterviewCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterviewName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy1Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy2Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy3Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy4ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy4Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy4Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy5ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy5Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy5Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy6ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy6Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy6Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy7ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy7Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy7Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy8ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy8Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy8Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy9ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy9Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy9Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy10ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy10Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy10Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy11ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy11Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy11Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy12ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy12Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy12Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy13ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy13Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy13Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy14ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy14Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy14Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy15ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy15Code | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy15Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Specialledgerprofitcenterupdate
  standard
    states
    task-list
  business-document name=Specialledgerprofitcenterupdate type=Specialledgerprofitcenterupdate version=1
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
  business-document name=SLP type=SLP version=1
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

`F_51_01_01_CreateSLP_From_GLP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

