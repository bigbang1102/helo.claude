# Costallocation — CostAllocation / CostAllocation

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CostallocationFacade |
| โมดูล | CO |
| ตารางหลัก | `costallocationcostallocation` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costallocationcostallocation` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | textNumber |  |  |
| allocation_type | String | varchar(64) | YES |  |  | ประเภทการปันส่วน / allocation_type | labelTextL | Y |  |
| version | String | varchar(64) | NO |  |  | version / version | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE costallocationcostallocation_UIL(CODE
)

### CostcenterformItem — `costallocationcostallocationcostcenterformitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| centerhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerhierarchyCode | String | varchar(64) | NO |  |  | CostCenter / centerhierarchy | labelText |  |  |
| centerhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATION_UIL(COSTALLOCATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONID
,DETAILORDERNO
)

### CostcentertoItem — `costallocationcostallocationcostcentertoitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| statistical_key | Double | decimal(21,5) | NO | 0.00000 |  | Statistical key figure / statistical_key | eba_labelNumber2pR |  |  |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | Percent / percent | eba_labelNumber2pR |  |  |
| centerhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerhierarchyCode | String | varchar(64) | NO |  |  | CostCenter / centerhierarchy | labelText |  |  |
| centerhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATION_UIL(COSTALLOCATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONID
,DETAILORDERNO
)

### IntercompanyItem — `costallocationcostallocationintercompanyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ap_costcenter | String | varchar(64) | NO |  |  | CostCenter / ap_costcenter | labelText |  |  |
| statistical_key | Double | decimal(21,5) unsigned | NO | 0.00000 |  | Statistical key figure / statistical_key | eba_labelNumber2pR |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTALLOCATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTALLOCATION_UIL(COSTALLOCATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTALLOCATIONID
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
business-documents type=Costallocation
  standard
    states
    task-list
  business-document name=Costallocation type=Costallocation version=1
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
      init-attribute-member data-type=red.inf.costallocation.costallocation.CostallocationModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_COSTALLOCATION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_COSTALLOCATION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

