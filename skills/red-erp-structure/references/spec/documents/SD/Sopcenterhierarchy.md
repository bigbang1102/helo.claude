# Sopcenterhierarchy — SOPCenterHierarchy / SOPCenterHierarchy

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SopcenterhierarchyFacade |
| โมดูล | SD |
| ตารางหลัก | `sopcenterhierarchysopcenterhierarchy` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sopcenterhierarchysopcenterhierarchy` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| is_down | Boolean | char(1) | YES | N |  | ใช้เป็นระดับล่างสุด / is_down | labelTextL | Y |  |
| is_top | Boolean | char(1) | NO | N |  | ใช้เป็นระดับบนสุด / is_top | boolean |  |  |
| assign_allocation | Boolean | char(1) | YES | N |  | แจกแจงการปันส่วน / assign_allocation | boolean | Y |  |
| property_value | String | varchar(64) | NO |  |  | ค่าคุณสมบัติสินค้า / property_value | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติสินค้า / property | text |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |
| sopcenterkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sopcenterkeyCode | String | varchar(64) | NO |  |  | รูปแบบการจำแนก SOPCenter / sopcenterkey | text |  |  |
| sopcenterkeyName | String | varchar(64) | NO |  |  |  |  |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | text |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | แผนกการขาย / division | text |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |
| sopcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sopcenterCode | String | varchar(64) | NO |  |  | SOPCenter / sopcenter | text |  |  |
| sopcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| sopcenterhierarchy_parentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sopcenterhierarchy_parentCode | String | varchar(64) | NO |  |  | กลุ่ม SOPCenter ต้นสังกัด / sopcenterhierarchy_parent | text |  |  |
| sopcenterhierarchy_parentName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | สังกัดหน่วยขาย / saleorganization | text |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| sopcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| sopcenterviewCode | String | varchar(64) | NO |  |  | รหัสSOPCenterView / sopcenterviewCode | labelTextL | Y |  |
| sopcenterviewName | String | varchar(64) | NO |  |  | ชื่อSOPCenterView / sopcenterviewName | labelTextL | Y |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างหน่วยงานขาย / saleorghierarchy | text |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | text |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE sopcenterhierarchysopcenterhierarchy_UIL(CODE
)

### HierarchyItem — `sopcenterhierarchysopcenterhierarchyhierarchyitem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SOPCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SOPCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE SOPCENTERHIERARCHY_UIL(SOPCENTERHIERARCHYID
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
business-documents type=Sopcenterhierarchy
  standard
    states
    task-list
  business-document name=Sopcenterhierarchy type=Sopcenterhierarchy version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
      init-attribute-member data-type=red.inf.sopcenterhierarchy.sopcenterhierarchy.SopcenterhierarchyModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SOP_INITIAL_SOPCENTERHIERARCHY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SOP_INITIAL_SOPCENTERHIERARCHY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

