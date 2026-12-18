# Txitem2 — txitem2 / txitem2

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | Txitem2Facade |
| โมดูล | HR |
| ตารางหลัก | `txitem2txitem2` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `txitem2txitem2` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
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
| processyear | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| period | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| startdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| enddate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### item1 — `txitem2txitem2item1` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_int | Double | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| i1_string | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_date | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_list | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_refID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_refCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i1_refName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### item2 — `txitem2txitem2item2` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_int | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_string | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_date | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_list | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_refID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_refCode | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i2_refName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Txitem2
  standard
    states
    task-list
  business-document name=Txitem2 type=Txitem2 version=1
    states
    validation enable=true end-date=unbound start-date=27/01/2014 suspend=false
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

