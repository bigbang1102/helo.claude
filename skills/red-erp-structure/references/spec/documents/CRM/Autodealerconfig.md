# Autodealerconfig — AutoDealerConfig / AutoDealerConfig

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AutodealerconfigFacade |
| โมดูล | CRM |
| ตารางหลัก | `autodealerconfigautodealerconfig` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `autodealerconfigautodealerconfig` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสกำหนดคุณสมบัติ / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อกำหนดคุณสมบัติ / name | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | text | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| effectivedate | Date | date | NO |  |  | วันที่มีผล / effectivedate | labelDate |  |  |
| value | String | varchar(64) | YES |  |  | ค่าข้อมูล / value | text | Y |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE autodealerconfigautodealerconfig_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Autodealerconfig
  standard
    states
    task-list
  business-document name=Autodealerconfig type=Autodealerconfig version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2022 suspend=false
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
      init-attribute-member data-type=red.inf.autodealerconfig.autodealerconfig.AutodealerconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_AUTODEALERCONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_AUTODEALERCONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

