# Workorder — workorder / workorder

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | WorkorderFacade |
| โมดูล | AS |
| ตารางหลัก | `workorderworkorder` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | WO,WOA,Workorder |
| ใช้ใน BP | PM_Repair_ASSET, PM_Repair_ASSET_TMP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `workorderworkorder` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| caller | String | varchar(64) | NO |  |  | ผู้แจ้ง / caller | labelTextL |  |  |
| callback | String | varchar(64) | NO |  |  | เบอร์ติดต่อกลับ / callback | labelTextL |  |  |
| calldate | Date | date | NO |  |  | วันที่ติดต่อ / calldate | labelDate |  |  |
| calltime | Time | time | NO |  |  | เวลาที่ติดต่อ / calltime | labelTextL |  |  |
| priority_work | Integer | decimal(10,0) | NO | 0 |  | ระดับปัญหา / priority_work | radio |  | opt: priority_work |
| problemlist_remark | String | varchar(64) | NO |  |  | หมายเหตุอาการเสีย / problemlist_remark | text |  |  |
| other_remark | String | varchar(64) | NO |  |  | หมายเหตุเพิ่มเติม / other_remark | text |  |  |
| assign_employee | String | varchar(64) | NO |  |  | ระบุผู้รับผิดชอบ / assign_employee | radio |  | opt: assign_employee |
| problemlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| problemlistCode | String | varchar(64) | NO |  |  | อาการเบื้องต้น / problemlist | text |  |  |
| problemlistName | String | varchar(64) | NO |  |  |  |  |  |  |
| unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitCode | String | varchar(64) | NO |  |  | ยูนิต / unit | text |  |  |
| unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairorderCode | String | varchar(64) | NO |  |  | ผู้รับแจ้ง / employee_repairorder | text |  |  |
| employee_repairorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ที่ติดต่อ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | text |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE workorderworkorder_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Workorder
  standard
    states
    task-list
  business-document name=Workorder type=Workorder version=1
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.workorder.workorder.WorkorderModel
        attribute hiddentype=hide name=assetsID
        attribute hiddentype=hide name=assetsCode
        attribute hiddentype=hide name=assetsName
  business-document name=WO type=WO version=1
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.workorder.workorder.WorkorderModel
        attribute data-to=employee_repairorderID data-type=java.lang.Integer isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("id")
        attribute data-to=employee_repairorderCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=employee_repairorderName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("name")
    states
    hidden
      attribute-member data-type=red.inf.workorder.workorder.WorkorderModel
        attribute hiddentype=hide name=assign_employee
        attribute hiddentype=hide name=assetsID
        attribute hiddentype=hide name=assetsCode
        attribute hiddentype=hide name=assetsName
  business-document name=WOA type=WOA version=1
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.workorder.workorder.WorkorderModel
        attribute data-to=employee_repairorderID data-type=java.lang.Integer isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("id")
        attribute data-to=employee_repairorderCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=employee_repairorderName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade", "username="+$CURRENTUSERNAME}.getProperty("name")
    states
    hidden
      attribute-member data-type=red.inf.workorder.workorder.WorkorderModel
        attribute hiddentype=hide name=assign_employee
        attribute hiddentype=hide name=unitID
        attribute hiddentype=hide name=unitCode
        attribute hiddentype=hide name=unitName
```

