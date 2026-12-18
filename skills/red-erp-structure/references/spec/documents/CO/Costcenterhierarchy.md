# Costcenterhierarchy — CO-CostCenterHierarchy / โครงสร้างศูนย์ต้นทุน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CostcenterhierarchyFacade |
| โมดูล | CO |
| ตารางหลัก | `costcenterhierarchycostcenterhierarchy` (UAT ~10 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costcenterhierarchycostcenterhierarchy` (UAT ~10 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| is_terminate | Boolean | char(1) | NO | N |  | ใช้เป็นระดับสุดท้าย / is_terminate | labelTextL | Y |  |
| assign_allocation | Boolean | char(1) | NO | N |  | แจกแจงการปันส่วน / assign_allocation | boolean |  |  |
| property_value | String | varchar(64) | NO |  |  | ค่าคุณสมบัติสินค้า / property_value | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| costcenterkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterkeyCode | String | varchar(64) | NO |  |  | รูปแบบการจำแนก CostCenter / costcenterkey | text | Y |  |
| costcenterkeyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติสินค้า / property | text |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | รหัสCostCenterView / costcenterviewCode | labelTextL | Y |  |
| costcenterviewName | String | varchar(64) | NO |  |  | ชื่อCostCenterView / costcenterviewName | labelTextL | Y |  |
| costcenterhierarchy_parentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy_parentCode | String | varchar(64) | NO |  |  | กลุ่ม CostCenter ต้นสังกัด / costcenterhierarchy_parent | text |  |  |
| costcenterhierarchy_parentName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | text |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | กลุ่มผู้ขาย / vendorgroup | text |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE costcenterhierarchycostcenterhierarchy_UIL(CODE
)

### BranchItem — `costcenterhierarchycostcenterhierarchybranchitem` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTCENTERHIERARCHY_UIL(COSTCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTCENTERHIERARCHYID
,DETAILORDERNO
)

### DepartmentItem — `costcenterhierarchycostcenterhierarchydepartmentitem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTCENTERHIERARCHY_UIL(COSTCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTCENTERHIERARCHYID
,DETAILORDERNO
)

### HierarchyItem — `costcenterhierarchycostcenterhierarchyhierarchyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_ratio | Double | decimal(21,5) | NO | 0.00000 |  | อัตราปันส่วน / distribute_ratio | eba_labelNumber2pR |  |  |
| centerhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerhierarchyCode | String | varchar(64) | NO |  |  | CenterHierarchy / centerhierarchy | labelText |  |  |
| centerhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTCENTERHIERARCHY_UIL(COSTCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTCENTERHIERARCHYID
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
business-documents type=Costcenterhierarchy
  standard
    states
    task-list
  business-document name=Costcenterhierarchy type=Costcenterhierarchy version=1
    validation enable=true end-date=unbound start-date=04/02/2016 suspend=false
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
      attribute-member data-type=red.inf.costcenterhierarchy.costcenterhierarchy.CostcenterhierarchyModel
        attribute hiddentype=hide name=is_terminate
        attribute hiddentype=hide name=assign_allocation
        attribute hiddentype=hide name=property_value
        attributes class-name=red.inf.costcenterhierarchy.costcenterhierarchy.CostcenterhierarchyHierarchyItemModel name=HierarchyItem
    init-attribute
      init-attribute-member data-type=red.inf.costcenterhierarchy.costcenterhierarchy.CostcenterhierarchyModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_COSTCENTERHIERARCHY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_COSTCENTERHIERARCHY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

