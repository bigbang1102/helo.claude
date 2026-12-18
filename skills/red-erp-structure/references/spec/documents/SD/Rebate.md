# Rebate — Rebate / SD-Rebate

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RebateFacade |
| โมดูล | SD |
| ตารางหลัก | `rebaterebate` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `rebaterebate` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสการคำนวณคะแนน / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | รูปแบบการคำนวณคะแนนสะสม / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | textDate |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / agreementtype | textDate |  |  |
| minimun_amount | Integer | decimal(10,0) | NO | 0 |  | ยอดเงินขั้นต่ำ / minimun_amount | textNumber |  |  |
| step_amount | Integer | decimal(10,0) | NO | 0 |  | ยอดเงินที่คำนวณ / step_amount | textNumber |  |  |
| point_count | Integer | decimal(10,0) | NO | 0 |  | คะแนนที่ได้รับ / point_count | textNumber |  |  |
| limit_maximum | String | varchar(64) | NO |  |  | จำกัดยอดเงินสูงสุด / limit_maximum | select |  | opt: limit_maximum |
| maximum_amount | Integer | decimal(10,0) | NO | 0 |  | ยอดเงินสูงสุด / maximum_amount | textNumber |  |  |
| round_method | String | varchar(64) | NO |  |  | วิธีการปัดเศษ / round_method | select |  | opt: round_method |
| agreementgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementgroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มโปรโมชั่นส่งเสริมการขาย / agreementmasterCode | labelTextL |  |  |
| agreementgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มโปรโมชั่นส่งเสริมการขาย / agreementmasterName | labelTextL |  |  |
| agreementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทโปรโมชั่นส่งเสริมการขาย / agreementgroupCode | labelTextL |  |  |
| agreementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทโปรโมชั่นส่งเสริมการขาย / agreementgroupName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| agreementmasterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementmasterCode | String | varchar(64) | NO |  |  | รหัสหลักเกณฑ์โปรโมชั่นส่งเสริมการขาย / agreementmasterCode | labelTextL |  |  |
| agreementmasterName | String | varchar(64) | NO |  |  | ชื่อหลักเกณฑ์โปรโมชั่นส่งเสริมการขาย / agreementmasterName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `REBATE_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE rebaterebate_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Rebate
  standard
    states
    task-list
  business-document name=Rebate type=Rebate version=1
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
      init-attribute-member data-type=red.inf.rebate.rebate.RebateModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_REBATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_REBATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

