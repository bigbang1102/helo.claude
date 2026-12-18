# Timeattendanceconfig — Timeattendanceconfig / Timeattendanceconfig

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TimeattendanceconfigFacade |
| โมดูล | HR |
| ตารางหลัก | `timeattendanceconfigtimeattendanceconfig` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `timeattendanceconfigtimeattendanceconfig` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / Timeattendanceconfig | labelTextL |  |  |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | text |  |  |
| checkintime1 | Time | time | NO |  |  | บันทึกเข้าก่อนได้ | textTimeHMS |  |  |
| checkintime2 | Time | time | NO |  |  | บันทึกเข้าช้าได้ | textTimeHMS |  |  |
| checkouttime1 | Time | time | NO |  |  | บันทึกออกก่อนได้ | textTimeHMS |  |  |
| checkouttime2 | Time | time | NO |  |  | บันทึกออกช้าได้ | textTimeHMS |  |  |
| late | Integer | decimal(10,0) | NO | 0 |  | อนุญาตให้เข้าช้าได้(นาที) | textNumber |  |  |
| late_hour | Integer | decimal(10,0) | NO | 0 |  | สายได้ไม่เกิน(นาที) | textNumber |  |  |
| late_time | Integer | decimal(10,0) | NO | 0 |  | สายได้ไม่เกิน(ครั้ง) | textNumber |  |  |
| early | Integer | decimal(10,0) | NO | 0 |  | อนุญาตให้ออกก่อนได้(นาที) | textNumber |  |  |
| early_hour | Integer | decimal(10,0) | NO | 0 |  | ออกก่อนไม่เกิน(เวลา) | textNumber |  |  |
| early_time | Integer | decimal(10,0) | NO | 0 |  | ออกก่อนไม่เกิน(ครั้ง) | textNumber |  |  |
| withoutpay_method | String | varchar(64) | NO |  |  | วิธีการหักเงิน | select |  | opt: withoutpay_method |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text | Y |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE timeattendanceconfigtimeattendanceconfig_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Timeattendanceconfig
  standard
    states
    task-list
  business-document name=Timeattendanceconfig type=Timeattendanceconfig version=1
    states
    validation enable=true end-date=unbound start-date=13/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.timeattendanceconfig.timeattendanceconfig.TimeattendanceconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_TIMEATTENDANCECONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_TIMEATTENDANCECONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

