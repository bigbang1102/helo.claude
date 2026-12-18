# Postspecialledgercostcenter — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | backend |
| controller (EJB facade) | PostspecialledgercostcenterFacade |
| โมดูล | AC |
| ตารางหลัก | `postspecialledgercostcenterpostspecialledgercostcenter` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `postspecialledgercostcenterpostspecialledgercostcenter` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| processtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| lockstatus | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txtype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| fiscalyears | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| period | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| detailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccount | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledgerview | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| specialledger | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenter | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterview | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15 | Long | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, None2Begin, None2Begin, None2Begin, MonthEnd, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, post_None2Begin, repost_None2Begin, unpost_None2Begin, monthEnd

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Postspecialledgercostcenter
  standard
    states
    task-list
  business-document name=Postspecialledgercostcenter type=Postspecialledgercostcenter version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2016 suspend=false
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

