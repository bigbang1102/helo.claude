# Postreceivecosting — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | backend |
| controller (EJB facade) | PostreceivecostingFacade |
| โมดูล | AC |
| ตารางหลัก | `postreceivecostingpostreceivecosting` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `postreceivecostingpostreceivecosting` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| processtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| lockstatus | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txtype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| detailorderno | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| valuationclassID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| valuationareaID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialtypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| totalquantity | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| remainquantity | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| usequantity | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| state | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| price | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cost_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cost_amount | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cost_per_unit_after_adjust | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cost_amount_after_adjust | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, None2Begin, None2Begin, None2Begin, MonthEnd, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, post_None2Begin, repost_None2Begin, unpost_None2Begin, monthEnd

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Postreceivecosting
  standard
    states
    task-list
  business-document name=Postreceivecosting type=Postreceivecosting version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      action name=post_None2Begin
        tasks
      action name=repost_None2Begin
        tasks
      action name=unpost_None2Begin
        tasks
      action name=monthEnd
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
```

