# Giftvoucher — Giftvoucher / SD-บัตรกำนัล

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GiftvoucherFacade |
| โมดูล | POS |
| ตารางหลัก | `giftvouchergiftvoucher` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `giftvouchergiftvoucher` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | เลขที่สมาชิก / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อสมาชิก / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| valid_from | Date | date | NO |  |  | วันเริ่มใช้งาน / valid_from | labelDate |  |  |
| valid_to | Date | date | NO |  |  | วันหมดอายุ / valid_to | labelDate |  |  |
| voucher_status | String | varchar(64) | NO |  |  | สถานะบัตรกำนัล / voucher_status | select |  | opt: voucher_status |
| for_membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| for_membertypeCode | String | varchar(64) | NO |  |  | รหัสสำหรับประเภทสมาชิก / for_membertypeCode | labelTextL |  |  |
| for_membertypeName | String | varchar(64) | NO |  |  | ชื่อสำหรับประเภทสมาชิก / for_membertypeName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| for_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| for_customerCode | String | varchar(64) | NO |  |  | สำหรับลูกค้า / for_customer | text |  |  |
| for_customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| for_memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| for_memberCode | String | varchar(64) | NO |  |  | สำหรับสมาชิก / for_member | text |  |  |
| for_memberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE giftvouchergiftvoucher_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Giftvoucher
  standard
    states
    task-list
  business-document name=Giftvoucher type=Giftvoucher version=1
    states
    validation enable=true end-date=unbound start-date=04/11/2015 suspend=false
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
      init-attribute-member data-type=red.inf.giftvoucher.giftvoucher.GiftvoucherModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_GIFTVOUCHER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_GIFTVOUCHER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

