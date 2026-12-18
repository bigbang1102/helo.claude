# Costcentertype — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CostcentertypeFacade |
| โมดูล | CR |
| ตารางหลัก | `costcentertypecostcentertype` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costcentertypecostcentertype` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส / code | labelTextLH |  | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| costcentergroup_rootID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcentergroup_rootCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่ม CostCenter หลัก / costcentergroup_root | text |  |  |
| costcentergroup_rootName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Costcentertype
  standard
    states
    task-list
  business-document name=Costcentertype type=Costcentertype version=1
    states
    validation enable=true end-date=unbound start-date=11/12/2015 suspend=false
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
```

