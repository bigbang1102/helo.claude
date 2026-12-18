# Postgltxcostcenter — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | backend |
| controller (EJB facade) | PostgltxcostcenterFacade |
| โมดูล | AC |
| ตารางหลัก | `postgltxcostcenterpostgltxcostcenter` (UAT ~- แถว) |
| ใช้ใน BP | Special_Create_GLC_GLP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `postgltxcostcenterpostgltxcostcenter` (UAT ~ไม่มีตาราง แถว)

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
| depstatus | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glctxtype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glctxno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glctxdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| detailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccount | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenter | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterview | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15 | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businessentity | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, None2Begin, None2Begin, None2Begin, MonthEnd, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, post_None2Begin, repost_None2Begin, unpost_None2Begin, monthEnd

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Postgltxcostcenter
  standard
    states
    task-list
  business-document name=Postgltxcostcenter type=Postgltxcostcenter version=1
    states
    validation enable=true end-date=unbound start-date=19/02/2016 suspend=false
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

