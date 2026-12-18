# Fistatement — Fistatement / Fistatement

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | FistatementFacade |
| โมดูล | AC |
| ตารางหลัก | `fistatementfistatement` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `fistatementfistatement` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสงบ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่องบ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| centerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerCode | String | varchar(64) | NO |  |  | รหัสข้อมูล Center / centerCode | labelTextL |  |  |
| centerName | String | varchar(64) | NO |  |  | ชื่อข้อมูล Center / centerName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE fistatementfistatement_UIL(CODE
)

### RevenueItem — `fistatementfistatementrevenueitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| line_group_no | Integer | decimal(10,0) | NO | 0 |  | กลุ่มลำดับบรรทัด / line_group_no | eba_labelNumberR |  |  |
| line_no | Integer | decimal(10,0) | NO | 0 |  | ลำดับบรรทัด / line_no | eba_labelNumberR |  |  |
| line_sign | Integer | decimal(10,0) | NO | 0 |  | เครื่องหมาย / line_sign | eba_labelNumberR |  |  |
| line_format | String | varchar(64) | NO |  |  | รูปแบบ / line_format | select |  | opt: line_format |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISTATEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISTATEMENT_UIL(FISTATEMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISTATEMENTID
,DETAILORDERNO
)

### VariablecostItem — `fistatementfistatementvariablecostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| line_group_no | Integer | decimal(10,0) | NO | 0 |  | กลุ่มลำดับบรรทัด / line_group_no | eba_labelNumberR |  |  |
| line_no | Integer | decimal(10,0) | NO | 0 |  | ลำดับบรรทัด / line_no | eba_labelNumberR |  |  |
| line_sign | Integer | decimal(10,0) | NO | 0 |  | เครื่องหมาย / line_sign | eba_labelNumberR |  |  |
| line_format | String | varchar(64) | NO |  |  | รูปแบบ / line_format | select |  | opt: line_format |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISTATEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISTATEMENT_UIL(FISTATEMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISTATEMENTID
,DETAILORDERNO
)

### FixcostItem — `fistatementfistatementfixcostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| line_group_no | Integer | decimal(10,0) | NO | 0 |  | กลุ่มลำดับบรรทัด / line_group_no | eba_labelNumberR |  |  |
| line_no | Integer | decimal(10,0) | NO | 0 |  | ลำดับบรรทัด / line_no | eba_labelNumberR |  |  |
| line_sign | Integer | decimal(10,0) | NO | 0 |  | เครื่องหมาย / line_sign | eba_labelNumberR |  |  |
| line_format | String | varchar(64) | NO |  |  | รูปแบบ / line_format | select |  | opt: line_format |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISTATEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISTATEMENT_UIL(FISTATEMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISTATEMENTID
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
business-documents type=Fistatement
  standard
    states
    task-list
  business-document name=Fistatement type=Fistatement version=1
    states
    validation enable=true end-date=unbound start-date=28/07/2014 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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

