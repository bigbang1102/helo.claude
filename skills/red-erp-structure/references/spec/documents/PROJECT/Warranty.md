# Warranty — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | WarrantyFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `warrantywarranty` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `warrantywarranty` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อ / name | labelTextL | Y |  |
| default_warranty_type | String | (ไม่มีคอลัมน์) |  |  |  | ชนิดการรับประกัน / status | select |  | opt: default_warranty_type |
| default_fromdate | Date | (ไม่มีคอลัมน์) |  |  |  | ประกันจากวันที่ / fromdate | textDate |  |  |
| default_todate | Date | (ไม่มีคอลัมน์) |  |  |  | ประกันถึงวันที่ / todate | textDate |  |  |
| default_usage_value | Double | (ไม่มีคอลัมน์) |  |  |  | ประกันจำนวนการใช้งาน / usage_value | textNumber2p |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| technicalobjectID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| technicalobjectCode | String | (ไม่มีคอลัมน์) |  |  |  | อุปกรณ์ทางเทคนิค / technicalobject | text |  |  |
| technicalobjectName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| default_usage_value_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| default_usage_value_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยจำนวนการใช้งาน / usage_value_unit | text |  |  |
| default_usage_value_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| supplierID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| supplierCode | String | (ไม่มีคอลัมน์) |  |  |  | บริษัทผู้ดูแล / supplier | text |  |  |
| supplierName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### PartServiceItem — `warrantywarrantypartserviceitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| part_name | String | (ไม่มีคอลัมน์) |  |  |  | หัวข้อ / part_name | labelText |  |  |
| inclusive_exclusive | String | (ไม่มีคอลัมน์) |  |  |  | ครอบคลุมในประกันหรือไม่ / inclusive_exclusive | select |  | opt: inclusive_exclusive |
| use_default_condition | String | (ไม่มีคอลัมน์) |  |  |  | ใช้เงื่อนไขรับประกันรวม / use_default_condition | select |  | opt: use_default_condition |
| specific_warrnaty_type | String | (ไม่มีคอลัมน์) |  |  |  | ชนิดการรับประกัน / specific_warrnaty_type | select |  | opt: specific_warrnaty_type |
| specific_fromdate | Date | (ไม่มีคอลัมน์) |  |  |  | ประกันจากวันที่ / specific_fromdate | labelDate |  |  |
| specific_todate | Date | (ไม่มีคอลัมน์) |  |  |  | ประกันถึงวันที่ / specific_todate | labelDate |  |  |
| specific_usage_value | Double | (ไม่มีคอลัมน์) |  |  |  | ประกันจำนวนการใช้งาน / specific_usage_value | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| specific_usage_value_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specific_usage_value_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยจำนวนการใช้งาน / specific_usage_value_unit | labelText |  |  |
| specific_usage_value_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Warranty
  standard
    states
    task-list
  business-document name=Warranty type=Warranty version=1
    states
    validation enable=true end-date=unbound start-date=29/09/2010 suspend=false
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

