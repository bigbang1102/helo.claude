# Businessunit — businessunit / หน่วยธุรกิจ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BusinessunitFacade |
| โมดูล | CR |
| ตารางหลัก | `businessunitbusinessunit` (UAT ~8 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `businessunitbusinessunit` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสหน่วยธุรกิจ / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อหน่วยธุรกิจ / usagestatus | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / businessunitgroup | labelTextL |  | opt: usagestatus |
| profitcenter_config_type | String | varchar(64) | YES |  |  | รูปแบบการกำหนดศูนย์กำไร / usagestatus | select |  | opt: profitcenter_config_type |
| costcenter_config_type | String | varchar(64) | YES |  |  | รูปแบบการกำหนดศูนย์ต้นทุน / description | select |  | opt: costcenter_config_type |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| businessunitgroupID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| businessunitgroupCode | String | varchar(64) | YES |  |  | รหัสBusinessUnit View / usagestatusCode | labelTextL |  |  |
| businessunitgroupName | String | varchar(64) | YES |  |  | ชื่อBusinessUnit View / usagestatusName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `PROFITCENTERID` decimal(10,0), `PROFITCENTERCODE` varchar(64), `PROFITCENTERNAME` varchar(64), `PROFITCENTERHIERARCHYID` decimal(10,0), `PROFITCENTERHIERARCHYCODE` varchar(64), `PROFITCENTERHIERARCHYNAME` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(64), `COSTCENTERNAME` varchar(64), `COSTCENTERHIERARCHYID` decimal(10,0), `COSTCENTERHIERARCHYCODE` varchar(64), `COSTCENTERHIERARCHYNAME` varchar(64), `USE_PROFITCENTER_CONFIG` char(1), `USE_COSTCENTER_CONFIG` char(1), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE businessunitbusinessunit_UIL(CODE
)

### ProfitcenterHierarchyItem — `businessunitbusinessunitprofitcenterhierarchyitem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| profitcenterhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterhierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างศูนย์กำไร / profitcenterhierarchy | labelText | Y |  |
| profitcenterhierarchyName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
,DETAILORDERNO
)

### ProfitcenterItem — `businessunitbusinessunitprofitcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ศูนย์กำไร / profitcenter | labelText | Y |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
,DETAILORDERNO
)

### CostcenterHierarchyItem — `businessunitbusinessunitcostcenterhierarchyitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| costcenterhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterhierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างศูนย์ต้นทุน / costcenterhierarchy | labelText | Y |  |
| costcenterhierarchyName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
,DETAILORDERNO
)

### CostcenterItem — `businessunitbusinessunitcostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterCode | String | varchar(64) | NO |  |  | ศูนย์ต้นทน / costcenter | labelText | Y |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
,DETAILORDERNO
)

### ProfitcenterMaterialGroupItem — `businessunitbusinessunitprofitcentermaterialgroupitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
,DETAILORDERNO
)

### CostcenterMaterialGroupItem — `businessunitbusinessunitcostcentermaterialgroupitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSUNITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSUNIT_UIL(BUSINESSUNITID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSUNITID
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
business-documents type=Businessunit
  standard
    states
    task-list
  business-document name=Businessunit type=Businessunit version=1
    states
    validation enable=true end-date=unbound start-date=03/02/2017 suspend=false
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
      init-attribute-member data-type=red.inf.businessunit.businessunit.BusinessunitModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_BUSINESSUNIT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_BUSINESSUNIT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

