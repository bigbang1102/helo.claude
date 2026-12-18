# Costcenterallocation — การปันส่วนศูนย์ต้นทุน / การปันส่วนศูนย์ต้นทุน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CostcenterallocationFacade |
| โมดูล | CO |
| ตารางหลัก | `costcenterallocationcostcenterallocation` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costcenterallocationcostcenterallocation` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| is_all_costcenter | Boolean | char(1) | NO | N |  | ใช้กับทุก CostCenter / is_all_costcenter | boolean |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | labelDate |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| version | Integer | decimal(10,0) | NO | 0 |  | Version / version | textNumber |  |  |
| effectivedate | Date | date | YES |  |  | วันที่เริ่มใช้ / effectivedate | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| costcenterhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterhierarchyCode | String | varchar(64) | NO |  |  | รหัสสำหรับ CostCenter / costcenterhierarchyCode | labelTextL | Y |  |
| costcenterhierarchyName | String | varchar(64) | NO |  |  | ชื่อสำหรับ CostCenter / costcenterhierarchyName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE costcenterallocationcostcenterallocation_UIL(CODE
)

### GLAccountItem — `costcenterallocationcostcenterallocationglaccountitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_ratio | Double | decimal(21,5) | YES | 0.00000 |  | อัตราปันส่วน / distribute_ratio | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| CenterHierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| CenterHierarchyCode | String | varchar(64) | NO |  |  | CenterHierarchy / CenterHierarchy | labelText |  |  |
| CenterHierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTCENTERALLOCATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTCENTERALLOCATION_UIL(COSTCENTERALLOCATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTCENTERALLOCATIONID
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
business-documents type=Costcenterallocation
  standard
    states
    task-list
  business-document name=Costcenterallocation type=Costcenterallocation version=1
    states
    validation enable=true end-date=unbound start-date=20/06/2016 suspend=false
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
      init-attribute-member data-type=red.inf.costcenterallocation.costcenterallocation.CostcenterallocationModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_COSTCENTERALLOCATION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_COSTCENTERALLOCATION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

