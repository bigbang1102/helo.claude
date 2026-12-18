# Activityconfig — Activity Config / Activity Config

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ActivityconfigFacade |
| โมดูล | CRM |
| ตารางหลัก | `activityconfigactivityconfig` (UAT ~5 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `activityconfigactivityconfig` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสขั้นตอน (Config) / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อขั้นตอน (Config) / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| activityinappID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activityinappCode | String | varchar(250) | NO |  |  | รหัสสถานะในแอพ / activityinappCode | labelTextL |  |  |
| activityinappName | String | varchar(250) | NO |  |  | ชื่อสถานะในแอพ / activityinappName | labelTextL |  |  |
| activitygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitygroupCode | String | varchar(250) | NO |  |  | รหัสกลุ่มขั้นตอน / activitygroupCode | labelTextL |  |  |
| activitygroupName | String | varchar(250) | NO |  |  | ชื่อกลุ่มขั้นตอน / activitygroupName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE activityconfigactivityconfig_UIL(CODE
)

### ConfigItem — `activityconfigactivityconfigconfigitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| activitygroup_fromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitygroup_fromCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน (from) / activitygroup_from | labelText |  |  |
| activitygroup_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| activitystep_fromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitystep_fromCode | String | varchar(64) | NO |  |  | ขั้นตอน (from) / activitystep_from | labelText |  |  |
| activitystep_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| activitygroup_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitygroup_toCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน (to) / activitygroup_to | labelText |  |  |
| activitygroup_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| activitystep_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitystep_toCode | String | varchar(64) | NO |  |  | ขั้นตอน (to) / activitystep_to | labelText |  |  |
| activitystep_toName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ACTIVITYCONFIGID` decimal(10,0)

index: UNIQUE ACTIVITYCONFIG_UIL(ACTIVITYCONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(ACTIVITYCONFIGID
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
business-documents type=Activityconfig
  standard
    states
    task-list
  business-document name=Activityconfig type=Activityconfig version=1
    states
    validation enable=true end-date=unbound start-date=20/03/2024 suspend=false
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
      init-attribute-member data-type=red.inf.activityconfig.activityconfig.ActivityconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_ACTIVITYCONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_ACTIVITYCONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

